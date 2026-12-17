// GET-only regression audit of the new SSR related-article sections and reciprocal links.
import { readFileSync } from "node:fs";
import { relatedBlogMap } from "../lib/related-blogs.ts";
const base=new URL(process.argv[2]||"http://localhost:3000");
if(!["http:","https:"].includes(base.protocol)||base.username||base.password||base.pathname!=="/"||base.search||base.hash)throw Error("Use a bare HTTP(S) origin.");
const canonical="https://truefoxaiinc.com";
const posts=JSON.parse(readFileSync(new URL("../data/cms.json",import.meta.url),"utf8")).posts.filter(p=>p.status==="published");
const bySlug=new Map(posts.map(p=>[p.slug,p]));
const decode=s=>String(s??"").replace(/&#x([0-9a-f]+);|&#(\d+);|&(amp|quot|apos|lt|gt|nbsp);/gi,(all,hex,dec,name)=>{
 if(hex||dec){const n=parseInt(hex||dec,hex?16:10);return n<=0x10ffff?String.fromCodePoint(n):all;}
 return {amp:"&",quot:'"',apos:"'",lt:"<",gt:">",nbsp:" "}[name.toLowerCase()]||all;
});
const attrs=s=>Object.fromEntries([...s.matchAll(/(?:\s)([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)].map(m=>[m[1].toLowerCase(),decode(m[2]??m[3]??m[4])]));
const tags=(html,name)=>[...html.matchAll(new RegExp("<"+name+"\\b[^>]*>","gi"))].map(m=>attrs(m[0]));
const clean=html=>html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,"").replace(/<!--[\s\S]*?-->/g,"");
const plain=html=>decode(html.replace(/<[^>]*>/g,"")).replace(/\s+/g," ").trim();
const get=path=>fetch(new URL(path,base),{redirect:"manual",signal:AbortSignal.timeout(20000)});
const canonicalOK=(markup,path)=>{const c=tags(markup,"link").filter(l=>l.rel==="canonical");return c.length===1&&c[0].href===canonical+path;};
const indexable=(res,markup)=>!/\bnoindex\b/i.test(res.headers.get("x-robots-tag")||"")&&!tags(markup,"meta").some(m=>["robots","googlebot","bingbot"].includes(m.name)&&/\bnoindex\b/i.test(m.content||""));
const linked=new Set(), validArticles=new Set();let failures=0;
function report(name,ok,details){if(!ok)failures++;console.log(JSON.stringify({name,...details,result:ok?"PASS":"FAIL"}));}
let sitemapPaths=new Set();
try{
 const res=await get("/sitemap.xml"),xml=await res.text();
 sitemapPaths=new Set(Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g),m=>decode(m[1])));
 const missing=[...Object.keys(relatedBlogMap).map(p=>canonical+"/"+p),...posts.map(p=>canonical+"/blog/"+p.slug)].filter(u=>!sitemapPaths.has(u));
 report("sitemap membership",res.status===200&&!missing.length,{status:res.status,missing});
}catch(e){report("sitemap membership",false,{error:String(e)});}
for(const [page,expected] of Object.entries(relatedBlogMap)){
 const path="/"+page;
 try{
  const res=await get(path),markup=clean(await res.text());
  const sections=[...markup.matchAll(/<section\b([^>]*)>([\s\S]*?)<\/section>/gi)].filter(m=>attrs(m[1]).id==="related-blogs");
  const section=sections[0]?.[2]||"";
  const cards=[...section.matchAll(/<article\b([^>]*)>([\s\S]*?)<\/article>/gi)];
  const slugs=cards.map(m=>attrs(m[1]).id);
  const actualLinks=[...new Set(tags(section,"a").map(a=>a.href).filter(h=>h?.startsWith("/blog/")))];
  const expectedLinks=expected.map(s=>"/blog/"+s);
  const matches=JSON.stringify(slugs)===JSON.stringify(expected)&&JSON.stringify(actualLinks)===JSON.stringify(expectedLinks);
  const h2=[...section.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)];
  const h3=[...section.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>/gi)];
  const cardContent=cards.length===expected.length&&cards.every((m,i)=>{
   const post=bySlug.get(expected[i]);if(!post)return false;
   const headings=[...m[2].matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>/gi)];
   const imgs=tags(m[2],"img");
   const image=imgs.some(img=>{
    if(!img.src||img.alt!==post.imageAlt)return false;
    const src=new URL(img.src,base);
    return src.pathname===post.imageUrl||(src.pathname==="/_next/image"&&src.searchParams.get("url")===post.imageUrl);
   });
   // A newer CMS revision may legitimately change title/excerpt; require visible content,
   // exact curated destination and the existing branded cover, not stale article wording.
   return headings.length===1&&Boolean(plain(headings[0][1]))&&Boolean(plain(m[2].match(/<p\b[^>]*>([\s\S]*?)<\/p>/i)?.[1]||""))&&
    tags(m[2],"a").some(a=>a.href==="/blog/"+post.slug)&&image&&tags(m[2],"time").some(t=>Boolean(t.datetime));
  });
  const heading=sections.length===1&&h2.length===1&&plain(h2[0][1])==="Related articles"&&h3.length===expected.length;
  const allArticles=tags(section,"a").some(a=>a.href==="/blog");
  const canon=canonicalOK(markup,path),index=indexable(res,markup);
  const oneH1=(markup.match(/<h1\b/gi)||[]).length===1;
  const ok=res.status===200&&matches&&heading&&cardContent&&allArticles&&canon&&index&&oneH1;
  if(ok)for(const slug of expected)linked.add(slug);
  report(path,ok,{status:res.status,expected,actual:slugs,actualLinks,heading,cardContent,allArticles,canonical:canon,indexable:index,oneH1});
 }catch(e){report(path,false,{error:String(e)});}
}
for(const post of posts){
 const path="/blog/"+post.slug;
 try{
  const res=await get(path),markup=clean(await res.text());
  const article=markup.match(/<article\b[^>]*class="[^"]*blog-post-article[^"]*"[^>]*>([\s\S]*?)<\/article>/i)?.[1]||"";
  const candidates=Object.entries(relatedBlogMap).filter(([,slugs])=>slugs.includes(post.slug)).map(([page])=>"/"+page);
  const reciprocal=tags(article,"a").map(a=>a.href).filter(h=>candidates.includes(h));
  const cover=await get(post.imageUrl),bytes=new Uint8Array(await cover.arrayBuffer());
  const imageOK=cover.status===200&&/^image\/webp\b/i.test(cover.headers.get("content-type")||"")&&String.fromCharCode(...bytes.slice(0,4))==="RIFF"&&String.fromCharCode(...bytes.slice(8,12))==="WEBP";
  const canon=canonicalOK(markup,path),index=indexable(res,markup);
  const ok=res.status===200&&reciprocal.length>0&&imageOK&&canon&&index;
  if(ok)validArticles.add(post.slug);
  report(path,ok,{status:res.status,reciprocal:[...new Set(reciprocal)],imageStatus:cover.status,imageOK,canonical:canon,indexable:index});
 }catch(e){report(path,false,{error:String(e)});}
}
report("all published articles discoverable and reciprocal",posts.every(p=>linked.has(p.slug)&&validArticles.has(p.slug)),{expected:posts.length,linked:linked.size,validArticles:validArticles.size});
console.log(JSON.stringify({servicePages:Object.keys(relatedBlogMap).length,articles:posts.length,failures}));
if(failures)process.exitCode=1;
