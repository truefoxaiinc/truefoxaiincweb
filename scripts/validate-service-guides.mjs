import { serviceGuides } from "../data/service-guides.ts";
const base=new URL(process.argv[2]||"http://127.0.0.1:3114");
if(!["http:","https:"].includes(base.protocol)||base.username||base.password||base.pathname!=="/"||base.search||base.hash)throw Error("Use a bare HTTP(S) origin.");
let failures=0;
for(const [slug,guide] of Object.entries(serviceGuides)){
 const path="/"+slug;
 try{
  const res=await fetch(new URL(path,base),{redirect:"manual",signal:AbortSignal.timeout(20000)});
  const html=(await res.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,"").replace(/<!--[\s\S]*?-->/g,"");
  const main=html.match(/<main\b[^>]*id="main-content"[^>]*>([\s\S]*?)<\/main>/i)?.[1]||"";
  const text=main.replace(/<[^>]*>/g," ").replace(/&amp;/g,"&").replace(/&#x27;|&#39;/g,"'").replace(/&quot;/g,'"').replace(/\s+/g," ");
  const marker=main.includes('data-service-guide="'+slug+'"');
  const examples=(main.match(/data-service-example="/g)||[]).length;
  const anchors=["service-guide","service-benefits","service-use-cases","service-workflow","service-project","service-technical-details"].every(id=>main.includes('id="'+id+'"')&&main.includes('href="#'+id+'"'));
  const content=[guide.title,guide.plain,guide.fit,guide.limits,guide.scope,...guide.cases.flatMap(c=>[c.title,c.problem,c.approach,c.output,c.measure].map(v=>v.trim())),...guide.inputs,...guide.deliverables,...guide.benefits.flat(),...guide.flow.flat()].every(v=>text.includes(v));
  const order=main.indexOf('data-service-guide=')<main.indexOf('id="service-technical-details"');
  const existingRelated=main.includes('id="related-blogs"');
  const h1=(main.match(/<h1\b/g)||[]).length===1;
  const pass=res.status===200&&marker&&examples===3&&anchors&&content&&order&&existingRelated&&h1;
  if(!pass)failures++;
  console.log(JSON.stringify({path,status:res.status,marker,examples,anchors,content,order,existingRelated,h1,result:pass?"PASS":"FAIL"}));
 }catch(error){failures++;console.error(JSON.stringify({path,error:String(error),result:"FAIL"}));}
}
console.log(JSON.stringify({servicePages:Object.keys(serviceGuides).length,expectedExamples:24,failures}));if(failures)process.exitCode=1;
