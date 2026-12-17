// GET-only article regression audit. Use an indexable local production-mode build.
import { readFileSync } from "node:fs";
const origin="https://truefoxaiinc.com";
const base=new URL(process.argv[2]||"http://localhost:3000");
if(!["http:","https:"].includes(base.protocol)||base.username||base.password||base.pathname!=="/"||base.search||base.hash)throw Error("Use a bare HTTP(S) origin.");
const posts=JSON.parse(readFileSync(new URL("../data/cms.json",import.meta.url),"utf8")).posts.filter(p=>p.status==="published");
const decode=s=>String(s??"").replace(/&#x([0-9a-f]+);|&#(\d+);|&(amp|quot|apos|lt|gt|nbsp);/gi,(all,hex,dec,name)=>{
 if(hex||dec){const n=parseInt(hex||dec,hex?16:10);return n<=0x10ffff?String.fromCodePoint(n):all;}
 return {amp:"&",quot:'"',apos:"'",lt:"<",gt:">",nbsp:" "}[name.toLowerCase()]||all;
});
const norm=s=>String(s??"").replace(/\s+/g," ").trim();
const plain=s=>norm(decode(s.replace(/<[^>]*>/g,"")));
const attrs=s=>Object.fromEntries([...s.matchAll(/(?:\s)([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)].map(m=>[m[1].toLowerCase(),decode(m[2]??m[3]??m[4])]));
const tags=(html,name)=>[...html.matchAll(new RegExp("<"+name+"\\b[^>]*>","gi"))].map(m=>attrs(m[0]));
const get=path=>fetch(new URL(path,base),{redirect:"manual",signal:AbortSignal.timeout(20000)});
let failures=0;
for(const p of posts){
 const path="/blog/"+p.slug;
 try{
  const res=await get(path),html=await res.text();
  const markup=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,"").replace(/<!--[\s\S]*?-->/g,"");
  const article=markup.match(/<article\b[^>]*class="[^"]*blog-post-article[^"]*"[^>]*>([\s\S]*?)<\/article>/i)?.[1]||"";
  const meta=tags(markup,"meta"),links=tags(markup,"link"),anchors=tags(article,"a").map(a=>a.href);
  const title=[...markup.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)].map(m=>plain(m[1]));
  const h1=[...article.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map(m=>plain(m[1]));
  const actualBlocks=[...article.matchAll(/<(h2|h3|p)\b[^>]*>([\s\S]*?)<\/\1>/gi)].map(m=>[m[1],plain(m[2])]);
  const expectedBlocks=p.content.split("\n").map(s=>s.trim()).filter(Boolean).map(s=>s.startsWith("### ")?["h3",s.slice(4)]:s.startsWith("## ")?["h2",s.slice(3)]:["p",s.replace(/\[([^\]]+)\]\([^)]+\)/g,"$1")]);
  const bodyMatches=expectedBlocks.every(([kind,value])=>actualBlocks.some(([k,v])=>k===kind&&v===norm(value)));
  const requiredLinks=[...p.references.map(r=>new URL(r.href).href),...Array.from(p.content.matchAll(/\[[^\]]+\]\((\/[^)]+)\)/g),m=>m[1]),...(p.relatedLinks||[]).map(l=>l.href)];
  const missingLinks=[...new Set(requiredLinks)].filter(h=>!anchors.includes(h));
  const graph=[...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].flatMap(m=>{const v=JSON.parse(m[1]);return Array.isArray(v)?v:v["@graph"]||[v]});
  const posting=graph.find(n=>n["@type"]==="BlogPosting");
  const schema=posting?.headline===p.title&&posting?.description===p.excerpt&&posting?.datePublished===p.publishedAt&&posting?.dateModified===p.updatedAt&&posting?.image?.url===origin+p.imageUrl&&graph.some(n=>n["@type"]==="BreadcrumbList");
  const image=await get(p.imageUrl),bytes=new Uint8Array(await image.arrayBuffer());
  const cover=image.status===200&&/^image\/webp\b/i.test(image.headers.get("content-type")||"")&&String.fromCharCode(...bytes.slice(0,4))==="RIFF"&&String.fromCharCode(...bytes.slice(8,12))==="WEBP";
  const visibleCover=tags(article,"img").some(img=>{
   if(img.alt!==p.imageAlt||!img.src)return false;
   const src=new URL(img.src,base);
   return src.pathname===p.imageUrl||(src.pathname==="/_next/image"&&src.searchParams.get("url")===p.imageUrl);
  });
  const result={status:res.status,title:title.length===1&&title[0]===p.seoTitle+" | Truefox AI",description:meta.some(m=>m.name==="description"&&m.content===p.excerpt),canonical:links.filter(l=>l.rel==="canonical").length===1&&links.some(l=>l.rel==="canonical"&&l.href===origin+path),h1:h1.length===1&&h1[0]===p.title,bodyMatches,missingLinks,readTime:plain(article).includes(p.readTime),modifiedVisible:tags(article,"time").some(t=>t.datetime===p.updatedAt),schema,cover,visibleCover,indexable:!/\bnoindex\b/i.test(res.headers.get("x-robots-tag")||"")&&!meta.some(m=>["robots","googlebot","bingbot"].includes(m.name)&&/\bnoindex\b/i.test(m.content||""))};
  const pass=res.status===200&&!missingLinks.length&&Object.entries(result).every(([k,v])=>["status","missingLinks"].includes(k)||v===true);
  if(!pass)failures++;
  console.log(JSON.stringify({path,...result,result:pass?"PASS":"FAIL"}));
 }catch(error){failures++;console.error(JSON.stringify({path,result:"FAIL",error:String(error)}));}
}
console.log(JSON.stringify({articles:posts.length,failures}));
if(failures)process.exitCode=1;
