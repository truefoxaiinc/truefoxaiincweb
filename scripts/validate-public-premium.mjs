// GET-only public premium design coverage. Existing SEO/form regressions remain separate.
import { readFileSync } from "node:fs";
const base=new URL(process.argv[2]||"http://127.0.0.1:3112");
if(!["http:","https:"].includes(base.protocol)||base.username||base.password||base.pathname!=="/"||base.search||base.hash)throw Error("Use a bare HTTP(S) origin.");
const registry=readFileSync(new URL("../data/site.ts",import.meta.url),"utf8").split("export const pages:")[1];
const marketing=[...registry.matchAll(/^[ \t]+slug:\s*"([a-z0-9-]+)"/gm)].map(m=>"/"+m[1]);
const articles=JSON.parse(readFileSync(new URL("../data/cms.json",import.meta.url),"utf8")).posts.filter(p=>p.status==="published").map(p=>"/blog/"+p.slug);
const paths=["/",...marketing,...articles];
const special={"/":"home-premium","/about":"about-redesign","/blog":"editorial-index","/ai-smart-security":"attention-policy-page","/research-development":"attention-policy-page","/attention-minder-privacy-policy":"attention-policy-page"};
const formPaths=new Set(["/contact","/request-quote","/book-demo"]);
let failures=0;
for(const path of paths){
 try{
  const res=await fetch(new URL(path,base),{redirect:"manual",signal:AbortSignal.timeout(20000)}),html=await res.text();
  const clean=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,"").replace(/<!--[\s\S]*?-->/g,"");
  const main=clean.match(/<main\b[^>]*id="main-content"[^>]*>([\s\S]*?)<\/main>/i);
  const expected=special[path]||(path.startsWith("/blog/")?"editorial-post":"premium-standard-page");
  const marker=new RegExp('<main\\b[^>]*class="[^"]*\\b'+expected+'\\b').test(clean);
  const wrapper=/<div\b[^>]*class="[^"]*\bpublic-premium\b/.test(clean);
  const oneH1=(clean.match(/<h1\b/gi)||[]).length===1;
  const forms=!formPaths.has(path)||/<form\b[^>]*class="[^"]*lead-form/.test(main?.[1]||"");
  const noAutoplay=!(main?.[1]||"").match(/<video\b[^>]*\bautoplay\b/i);
  const genericHero=expected!=="premium-standard-page"||main?.[1]?.includes("premium-inner-hero");
  const themeControl=/<button\b[^>]*class="[^"]*\btheme-toggle\b/.test(clean);
  const themeInitializer=/<script\b[^>]*id="public-theme-init"/.test(html);
  const pass=res.status===200&&Boolean(main)&&marker&&wrapper&&oneH1&&forms&&noAutoplay&&genericHero&&themeControl&&themeInitializer;
  if(!pass)failures++;
  console.log(JSON.stringify({path,status:res.status,expected,marker,wrapper,oneH1,forms,noAutoplay,genericHero:Boolean(genericHero),themeControl,themeInitializer,result:pass?"PASS":"FAIL"}));
 }catch(error){failures++;console.error(JSON.stringify({path,error:String(error),result:"FAIL"}));}
}
console.log(JSON.stringify({publicPages:paths.length,marketing:marketing.length+1,articles:articles.length,failures}));
if(failures)process.exitCode=1;
