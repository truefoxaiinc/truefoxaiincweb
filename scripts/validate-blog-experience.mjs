// GET-only initial HTML check. Run with existing blog-rendered and SEO foundation validators.
import { readFileSync } from "node:fs";
const base=new URL(process.argv[2]||"http://localhost:3000");
if(!["http:","https:"].includes(base.protocol)||base.username||base.password||base.pathname!=="/"||base.search||base.hash)throw Error("Use a bare HTTP(S) origin.");
const posts=JSON.parse(readFileSync(new URL("../data/cms.json",import.meta.url),"utf8")).posts.filter(p=>p.status==="published");
const clean=html=>html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,"").replace(/<!--[\s\S]*?-->/g,"");
const attrs=s=>Object.fromEntries([...s.matchAll(/(?:\s)([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)].map(m=>[m[1].toLowerCase(),m[2]??m[3]??m[4]]));
const tags=(html,name)=>[...html.matchAll(new RegExp("<"+name+"\\b[^>]*>","gi"))].map(m=>attrs(m[0]));
const get=async path=>{const res=await fetch(new URL(path,base),{redirect:"manual",signal:AbortSignal.timeout(20000)});return {status:res.status,markup:clean(await res.text())}};
let failures=0;
function report(path,status,checks){const ok=status===200&&Object.values(checks).every(Boolean);if(!ok)failures++;console.log(JSON.stringify({path,status,...checks,result:ok?"PASS":"FAIL"}));}
try{
 const {status,markup}=await get("/blog");
 const cards=tags(markup,"article").filter(a=>a["data-blog-slug"]).map(a=>a["data-blog-slug"]);
 const links=new Set(tags(markup,"a").map(a=>a.href));
 const expected=new Set(posts.map(p=>p.slug));
 report("/blog",status,{singleH1:tags(markup,"h1").length===1,allPublished:posts.every(p=>cards.includes(p.slug)&&links.has("/blog/"+p.slug)),uniqueCards:cards.length===new Set(cards).size,featured:cards.includes("how-to-deploy-ai-in-business"),search:tags(markup,"input").some(a=>a.id==="article-search"&&a.type==="search"),topicFilter:tags(markup,"select").some(a=>a.id==="article-topic"),noArchived:!cards.includes("from-ai-demo-to-production-system"),cta:links.has("/request-quote"),expectedCoverage:[...expected].every(slug=>cards.includes(slug))});
}catch(error){failures++;console.error(JSON.stringify({path:"/blog",error:String(error),result:"FAIL"}));}
for(const post of posts){
 const path="/blog/"+post.slug;
 try{
  const {status,markup}=await get(path);
  const article=markup.match(/<article\b[^>]*class="[^"]*blog-post-article[^"]*"[^>]*>([\s\S]*?)<\/article>/i)?.[1]||"";
  const toc=article.match(/<nav\b[^>]*aria-label="On this page"[^>]*>([\s\S]*?)<\/nav>/i)?.[1]||"";
  const targets=tags(toc,"a").map(a=>a.href).filter(h=>h?.startsWith("#"));
  const ids=tags(article,"h2").map(a=>a.id).filter(Boolean);
  const bodyHeadings=ids.filter(id=>id.startsWith("article-section-"));
  const relatedCards=tags(markup,"article").filter(a=>a["data-blog-slug"]).map(a=>a["data-blog-slug"]);
  const links=tags(markup,"a").map(a=>a.href);
  report(path,status,{oneH1:tags(markup,"h1").length===1,article:Boolean(article),tocTargets:targets.length>0&&targets.every(h=>ids.includes(h.slice(1)))&&bodyHeadings.every(id=>targets.includes("#"+id)),uniqueHeadingIds:new Set(ids).size===ids.length,relatedReading:relatedCards.length>=1&&relatedCards.length<=3&&new Set(relatedCards).size===relatedCards.length&&relatedCards.every(slug=>slug!==post.slug&&links.includes("/blog/"+slug)),backToBlog:links.includes("/blog"),cta:links.includes("/request-quote")});
 }catch(error){failures++;console.error(JSON.stringify({path,error:String(error),result:"FAIL"}));}
}
console.log(JSON.stringify({listing:1,articles:posts.length,failures}));
if(failures)process.exitCode=1;
