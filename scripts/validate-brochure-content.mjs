// GET-only brochure content checks; no form submissions or backend writes.
const base=new URL(process.argv[2]||"http://127.0.0.1:3113");
if(!["http:","https:"].includes(base.protocol)||base.username||base.password||base.pathname!=="/"||base.search||base.hash)throw Error("Use a bare HTTP(S) origin.");
const checks={
 "/":["AI built for","the way ","you work.","vision systems that spot defects on production lines","private AI assistants that find answers"],
 "/about":["INTELLIGENT SYSTEMS FOR REAL-WORLD IMPACT.","AI-DRIVEN INNOVATION AND SCALABLE DIGITAL TRANSFORMATION.","tel:+15197782078","tel:+919074897768"],
 "/team":["Dr. Anoop T. R.","University of Waterloo","CEO / FOUNDER"],
 "/services":["TECHNOLOGY THAT MOVES BUSINESS FORWARD.","/web-mobile-products","/research-development"],
 "/ai-smart-security":["Example: restricted-area event review","Intrusion detection"],
 "/biometric-intelligence":["Identity and access integration","Access control and HR integration"],
 "/private-ai-assistants":["Approved enterprise knowledge in everyday work","RAG-based knowledge retrieval"],
 "/agentic-automation":["Governed agents for business operations","CRM and ERP integration"],
 "/iot-edge-ai":["Connected devices and intelligent edge computing","Sensor monitoring and edge inference"],
 "/custom-ai-ml":["Model development around the business problem","Model evaluation and MLOps"],
 "/clients-partners":["UNIVERSITY OF WATERLOO","CHEMMANUR INTERNATIONAL GROUP","JNP QATAR","VCARE FLOORING SOLUTIONS","LAYMOON INC.","WOW BRAIDS","TEQNIA INC.","AL RABEAH WATER FACTORY","STONEY LAKE","K&amp;S FOOD INC."],
 "/contact":["tel:+15197782078","tel:+919074897768","mailto:info@truefoxaiinc.com"],
 "/kitchener":["tel:+15197782078","mailto:info@truefoxaiinc.com"],
 "/kochi":["tel:+919074897768","mailto:info@truefoxaiinc.com"]
};
let failures=0;
for(const [path,needles] of Object.entries(checks)){
 try{
  const res=await fetch(new URL(path,base),{redirect:"manual",signal:AbortSignal.timeout(20000)});
  const html=(await res.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,"").replace(/<!--[\s\S]*?-->/g,"");
  const main=html.match(/<main\b[^>]*id="main-content"[^>]*>[\s\S]*?<\/main>/i)?.[0]||"";
  const missing=needles.filter(needle=>!main.includes(needle));
  const footerPhones=html.includes('href="tel:+15197782078"')&&html.includes('href="tel:+919074897768"');
  const pass=res.status===200&&Boolean(main)&&missing.length===0&&footerPhones;
  if(!pass)failures++;
  console.log(JSON.stringify({path,status:res.status,missing,footerPhones,result:pass?"PASS":"FAIL"}));
 }catch(error){failures++;console.log(JSON.stringify({path,error:String(error),result:"FAIL"}))}
}
console.log(JSON.stringify({pages:Object.keys(checks).length,failures}));if(failures)process.exitCode=1;
