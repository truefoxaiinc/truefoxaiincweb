// GET-only industry solution SEO/content discovery audit; run indexable candidate.
const base=new URL(process.argv[2]||"http://127.0.0.1:3115");
if(!["http:","https:"].includes(base.protocol)||base.username||base.password||base.pathname!=="/"||base.search||base.hash)throw Error("Use a bare HTTP(S) origin.");
const paths=["/jewellery-retail-intelligence","/restaurant-intelligence"],origin="https://truefoxaiinc.com";
const get=async path=>{const r=await fetch(new URL(path,base),{redirect:"manual",signal:AbortSignal.timeout(20000)});return {r,html:await r.text()}};
const clean=s=>s.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,"").replace(/<!--[\s\S]*?-->/g,"");
const main=s=>clean(s).match(/<main\b[^>]*id="main-content"[^>]*>([\s\S]*?)<\/main>/i)?.[1]||"";
let failures=0;
function report(name,ok){console.log(JSON.stringify({name,result:ok?"PASS":"FAIL"}));if(!ok)failures++}
try{
 for(const path of ["/","/services","/ai-smart-security"]){const {r,html}=await get(path);report("discovery "+path,r.status===200&&paths.every(p=>main(html).includes('href="'+p+'"')))}
 for(const path of paths){
  const {r,html}=await get(path),m=main(html),markup=clean(html);
  const graph=[...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].flatMap(x=>{const v=JSON.parse(x[1]);return v["@graph"]||[v]});
  const service=graph.find(n=>n["@type"]==="Service"&&n["@id"]===origin+path+"#service");
  const faqs=graph.find(n=>n["@type"]==="FAQPage"&&n["@id"]===origin+path+"#faq");
  report(path+" SEO",r.status===200&&(m.match(/<h1\b/g)||[]).length===1&&markup.includes('rel="canonical" href="'+origin+path+'"')&&!/\bnoindex\b/i.test(r.headers.get("x-robots-tag")||"")&&!/<meta\b[^>]*name="robots"[^>]*noindex/i.test(markup)&&service?.provider?.["@id"]===origin+"/#organization"&&faqs?.mainEntity?.length===6);
  report(path+" content",m.includes('id="industry-insights"')&&m.includes('id="related-blogs"')&&["/ai-smart-security","/services","/request-quote","/kochi","/kitchener"].every(p=>m.includes('href="'+p+'"'))&&(path.includes("jewellery")?["15.0%","8.0%","6.7%","11.9%","7.4%","6.5%"].every(s=>m.includes(s)):["PROPOSED FEATURES","validation required","certified fire alarms"].every(s=>m.toLowerCase().includes(s.toLowerCase()))));
 }
 for(const path of ["/sitemap.xml","/sitemap.txt","/llms.txt","/llms-full.txt"]){const {r,html}=await get(path);report(path,r.status===200&&paths.every(p=>html.includes(origin+p)))}
}catch(error){report(String(error),false)}
console.log(JSON.stringify({industryPages:2,failures}));if(failures)process.exitCode=1;
