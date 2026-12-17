// GET-only homepage structural/SEO regression. Run against the indexable local candidate.
import { readFileSync } from "node:fs";
const base=new URL(process.argv[2]||"http://localhost:3000");
if(!["http:","https:"].includes(base.protocol)||base.username||base.password||base.pathname!=="/"||base.search||base.hash)throw Error("Use a bare HTTP(S) origin.");
const canonical="https://truefoxaiinc.com";
const cms=JSON.parse(readFileSync(new URL("../data/cms.json",import.meta.url),"utf8"));
const published=new Set(cms.posts.filter(p=>p.status==="published").map(p=>p.slug));
const expectedInsights=["how-to-deploy-ai-in-business","private-ai","industrial-iot-edge-monitoring"];
const capabilities=["/ai-smart-security","/biometric-intelligence","/private-ai-assistants","/agentic-automation","/iot-edge-ai","/custom-ai-ml","/web-mobile-products","/research-development"];
const requiredLinks=[...capabilities,"/services","/about","/case-studies","/clients-partners","/attention-minder","/products","/kitchener","/kochi","/contact","/team","/why-choose-us","/blog","/faq","/request-quote","/book-demo",...expectedInsights.map(slug=>"/blog/"+slug)];
const tags=(html,name)=>[...html.matchAll(new RegExp("<"+name+"\\b[^>]*>","gi"))].map(m=>Object.fromEntries([...m[0].matchAll(/(?:\s)([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)].map(a=>[a[1].toLowerCase(),a[2]??a[3]??a[4]])));
const get=path=>fetch(new URL(path,base),{redirect:"manual",signal:AbortSignal.timeout(20000)});
let failures=0;
try{
 const res=await get("/"),html=await res.text();
 const clean=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,"").replace(/<!--[\s\S]*?-->/g,"");
 const main=clean.match(/<main\b[^>]*id="main-content"[^>]*>([\s\S]*?)<\/main>/i)?.[1]||"";
 const links=tags(main,"a").map(a=>a.href);
 const missingLinks=requiredLinks.filter(path=>!links.includes(path));
 const cards=tags(main,"article").filter(a=>a["data-blog-slug"]).map(a=>a["data-blog-slug"]);
 const headings=tags(main,"h2").map(a=>a.id);
 const sections=["home-capabilities-title","home-systems-title","home-industries-title","home-delivery-title","home-product-title","home-global-title","home-insights-title","home-faq-title","home-cta-title"];
 const graph=[...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].flatMap(m=>{const v=JSON.parse(m[1]);return Array.isArray(v)?v:v["@graph"]||[v]});
 const canonicalLinks=tags(clean,"link").filter(l=>l.rel==="canonical");
 const video=[...main.matchAll(/<video\b[^>]*>/gi)];
 const images=tags(main,"img");
 const missingAlt=images.filter(i=>!Object.hasOwn(i,"alt")).length;
 const controls=video.length===1&&/\bcontrols(?:\s|=|>)/i.test(video[0][0])&&/\bpreload="none"/i.test(video[0][0])&&!/\bautoplay\b/i.test(video[0][0]);
 const poster=await get("/media/video-poster-4k.webp");
 const product=await get("/images/products/attention-minder-app-icon.png");
 const premiumLayout=/<main\b[^>]*class="[^"]*\bhome-premium\b/.test(clean)&&main.includes("premium-hero-art")&&main.includes("premium-capability-bento")&&main.includes("premium-systems");
 const premiumCards=tags(main,"article").filter(a=>a.class?.split(/\s+/).includes("premium-capability"));
 const systemCards=tags(main,"article").filter(a=>a.class?.split(/\s+/).includes("premium-system"));
 const results={status:res.status,premiumLayout,premiumCards:premiumCards.length===8,premiumSystems:systemCards.length===4,oneH1:tags(clean,"h1").length===1&&tags(main,"h1").length===1,main:Boolean(main),sections:sections.every(id=>headings.includes(id)),missingLinks,
  capabilityCoverage:capabilities.every(p=>links.includes(p)),publishedInsights:JSON.stringify(cards)===JSON.stringify(expectedInsights)&&cards.every(s=>published.has(s)),
  faqCount:tags(main,"details").length===5,videoUserControlled:controls,missingAlt,poster:poster.status===200&&/^image\/webp\b/i.test(poster.headers.get("content-type")||""),
  productIcon:product.status===200&&/^image\/png\b/i.test(product.headers.get("content-type")||""),canonical:canonicalLinks.length===1&&[canonical,canonical+"/"].includes(canonicalLinks[0].href),
  schema:["Organization","WebSite","WebPage","ItemList"].every(type=>graph.some(n=>n["@type"]===type)),indexable:!/\bnoindex\b/i.test(res.headers.get("x-robots-tag")||"")&&!tags(clean,"meta").some(m=>["robots","googlebot","bingbot"].includes(m.name)&&/\bnoindex\b/i.test(m.content||""))};
 const ok=res.status===200&&!missingLinks.length&&!missingAlt&&Object.entries(results).every(([k,v])=>["status","missingLinks","missingAlt"].includes(k)||v===true);
 if(!ok)failures++;
 console.log(JSON.stringify({path:"/",...results,result:ok?"PASS":"FAIL"}));
}catch(error){failures++;console.error(JSON.stringify({path:"/",error:String(error),result:"FAIL"}));}
console.log(JSON.stringify({homePages:1,failures}));
if(failures)process.exitCode=1;
