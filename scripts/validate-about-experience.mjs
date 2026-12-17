// GET-only About-page regression checks. Run on an indexable local candidate.
const base=new URL(process.argv[2]||"http://127.0.0.1:3110");
if(!["http:","https:"].includes(base.protocol)||base.username||base.password||base.pathname!=="/"||base.search||base.hash)throw Error("Use a bare HTTP(S) origin.");
const get=path=>fetch(new URL(path,base),{redirect:"manual",signal:AbortSignal.timeout(20000)});
const tags=(html,name)=>[...html.matchAll(new RegExp("<"+name+"\\b[^>]*>","gi"))].map(m=>Object.fromEntries([...m[0].matchAll(/(?:\s)([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)].map(a=>[a[1].toLowerCase(),a[2]??a[3]??a[4]])));
const paths=["/services","/team","/why-choose-us","/case-studies","/careers","/clients-partners","/blog","/contact","/request-quote","/kitchener","/kochi","/ai-smart-security","/biometric-intelligence","/private-ai-assistants","/agentic-automation","/iot-edge-ai","/custom-ai-ml","/web-mobile-products","/research-development"];
let failures=0;
try{
 const res=await get("/about"),html=await res.text();
 const clean=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,"").replace(/<!--[\s\S]*?-->/g,"");
 const main=clean.match(/<main\b[^>]*id="main-content"[^>]*>([\s\S]*?)<\/main>/i)?.[1]||"";
 const text=main.replace(/<[^>]*>/g," ").replace(/\s+/g," ");
 const links=tags(main,"a").map(a=>a.href),missingLinks=paths.filter(p=>!links.includes(p));
 const ids=new Set(tags(main,"section").map(a=>a.id));
 const anchors=links.filter(h=>h?.startsWith("#"));
 const heads=tags(main,"h2").map(a=>a.id);
 const sections=["about-company-title","about-principles-title","about-offices-title","about-partnership-title","about-explore-title","about-cta-title"];
 const graph=[...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].flatMap(m=>{const v=JSON.parse(m[1]);return Array.isArray(v)?v:v["@graph"]||[v]});
 const can=tags(clean,"link").filter(l=>l.rel==="canonical");
 const poster=await get("/media/video-poster-4k.webp");
 const result={status:res.status,oneH1:tags(clean,"h1").length===1&&tags(main,"h1").length===1,sections:sections.every(h=>heads.includes(h)),jumpLinks:anchors.length===5&&anchors.every(a=>ids.has(a.slice(1))),missingLinks,
 legalEntity:text.includes("Truefox AI Inc."),canadaAddress:["Suite 300","72 Victoria Street South","Kitchener, Ontario N2G 4Y9"].every(s=>text.includes(s)),indiaAddress:["Olangattu Tower","Chittethukara, Kakkanad","Kochi, Kerala 682037"].every(s=>text.includes(s)),twoAddresses:tags(main,"address").length===2,email:links.includes("mailto:info@truefoxaiinc.com"),principles:["MAKE INTELLIGENCE USEFUL.","ONE TEAM, CONNECTED BY THE WORK.","BUILT BEYOND THE DEMO."].every(s=>text.includes(s)),noAutoplay:!tags(main,"video").length,images:tags(main,"img").length>0&&tags(main,"img").every(i=>typeof i.alt==="string"&&i.alt.length>0),poster:poster.status===200&&/^image\/webp\b/i.test(poster.headers.get("content-type")||""),title:clean.includes("<title>About Truefox AI | AI Engineering in Canada</title>"),canonical:can.length===1&&can[0].href==="https://truefoxaiinc.com/about",schema:["Organization","WebSite","WebPage","BreadcrumbList"].every(type=>graph.some(n=>n["@type"]===type)),indexable:!/\bnoindex\b/i.test(res.headers.get("x-robots-tag")||"")&&!tags(clean,"meta").some(m=>["robots","googlebot","bingbot"].includes(m.name)&&/\bnoindex\b/i.test(m.content||""))};
 const ok=res.status===200&&!missingLinks.length&&Object.entries(result).every(([k,v])=>["status","missingLinks"].includes(k)||v===true);
 if(!ok)failures++;
 console.log(JSON.stringify({path:"/about",...result,result:ok?"PASS":"FAIL"}));
}catch(error){failures++;console.error(JSON.stringify({path:"/about",error:String(error),result:"FAIL"}));}
console.log(JSON.stringify({aboutPages:1,failures}));
if(failures)process.exitCode=1;
