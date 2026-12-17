import fs from "node:fs";
const cms=JSON.parse(fs.readFileSync("data/cms.json","utf8"));
const guides=cms.posts.filter(p=>p.id.startsWith("guide-") && p.status==="published");
const errors=[];
if(guides.length!==8)errors.push(`Expected 8 guides, found ${guides.length}`);
const allPublished=cms.posts.filter(p=>p.status==="published");
const site=fs.readFileSync("data/site.ts","utf8");
const registry=site.slice(site.indexOf("export const pages:"));
const validPaths=new Set(["/",...Array.from(registry.matchAll(/^[ \t]+slug:\s*"([a-z0-9-]+)",/gm),m=>"/"+m[1]),...allPublished.map(p=>"/blog/"+p.slug)]);
const seoTitles=new Set(), descriptions=new Set(), paragraphOwners=new Map();
for(const key of ["slug","id"]){const seen=new Set();for(const p of allPublished){if(seen.has(p[key]))errors.push(`Duplicate published ${key}: ${p[key]}`);seen.add(p[key]);}}
for(const p of allPublished){
 if(!p.imageUrl?.startsWith("/images/blog/") || !fs.existsSync("public"+p.imageUrl))errors.push(`${p.slug}: missing image`);
 if(p.imageUrl!==`/images/blog/${p.slug}-cover.webp` || !Number.isInteger(p.imageWidth) || p.imageWidth<1200 || p.imageHeight!==900)errors.push(`${p.slug}: incorrect cover reference or dimensions`);
 if(p.imageUrl && fs.existsSync("public"+p.imageUrl)){
  const bytes=fs.readFileSync("public"+p.imageUrl);
  if(bytes.length<12 || bytes.toString("ascii",0,4)!=="RIFF" || bytes.toString("ascii",8,12)!=="WEBP")errors.push(`${p.slug}: invalid WebP file`);
 }
 if(!p.imageAlt || p.imageAlt.length<45)errors.push(p.slug+": missing descriptive image alt");
 const words=p.content.replace(/\[([^\]]+)\]\([^)]+\)/g,"$1").replace(/^#{2,3}\s+/gm,"").trim().split(/\s+/).length;
 if(words<500)errors.push(p.slug+": editorial content below project review threshold (500 words; not a search engine requirement)");
 if(typeof p.seoTitle!=="string" || !p.seoTitle.trim() || (p.seoTitle+" | Truefox AI").length>75)errors.push(p.slug+": missing or overly long editorial search title");
 for(const [set,value,label] of [[seoTitles,p.seoTitle,"SEO title"],[descriptions,p.excerpt,"excerpt"]]){
  const normalized=String(value||"").trim().toLowerCase();
  if(!normalized || set.has(normalized))errors.push(p.slug+": duplicate or missing "+label);set.add(normalized);
 }
 if(p.excerpt.length<70 || p.excerpt.length>165)errors.push(p.slug+": excerpt outside editorial range");
 if(p.readTime!==Math.max(1,Math.ceil(words/200))+" min read")errors.push(p.slug+": stale read time");
 if(!Number.isFinite(Date.parse(p.publishedAt)) || !Number.isFinite(Date.parse(p.updatedAt)) || Date.parse(p.updatedAt)<Date.parse(p.publishedAt))errors.push(p.slug+": invalid article dates");
 const lines=p.content.split("\n").map(l=>l.trim()).filter(Boolean);
 let section="";
 let faqCount=0;
 for(const line of lines){
  if(line.startsWith("## "))section=line.slice(3);
  if(line.startsWith("### ")){if(!section)errors.push(p.slug+": orphan H3");if(section==="Frequently asked questions")faqCount++;}
  if(!line.startsWith("#") && line.length>=100){
   const key=line.toLowerCase().replace(/\s+/g," ");
   const previous=paragraphOwners.get(key);
   if(previous && previous!==p.slug)errors.push(p.slug+": identical substantive paragraph also in "+previous);
   paragraphOwners.set(key,p.slug);
  }
 }
 if(lines.filter(line=>line.startsWith("## ")).length<6 || faqCount<2)errors.push(p.slug+": missing structured sections or FAQ subheadings");
 const links=[...Array.from(p.content.matchAll(/\[[^\]]+\]\((\/[^)]+)\)/g),m=>m[1]),...(p.relatedLinks||[]).map(l=>l.href)];
 if(!links.some(h=>h.startsWith("/blog/") && h!=="/blog/"+p.slug) || !links.some(h=>h.startsWith("/") && !h.startsWith("/blog/") && !["/","/request-quote","/contact"].includes(h)))errors.push(p.slug+": missing related article or service link");
 for(const href of links)if(!validPaths.has(href))errors.push(p.slug+": unknown internal link "+href);
 const refs=p.references||[];
 if(refs.length<2 || new Set(refs.map(ref=>ref.href)).size!==refs.length)errors.push(p.slug+": insufficient or duplicate references");
 for(const ref of refs){try{const u=new URL(ref.href);if(u.protocol!=="https:" || u.username || u.password || !ref.label?.trim())throw Error("unsafe");}catch{errors.push(p.slug+": invalid reference");}}
 console.log(p.slug+": "+words+" words, "+refs.length+" references");
}
for(const p of guides){
 const words=p.content.trim().split(/\s+/).length;
 if(words<550)errors.push(`${p.slug}: only ${words} words (minimum 550)`);
 if(p.title.length>75)errors.push(`${p.slug}: title >75 chars`);
 if(p.excerpt.length<70 || p.excerpt.length>165)errors.push(`${p.slug}: excerpt outside 70-165 chars`);
 if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug))errors.push(`${p.slug}: invalid slug`);
 if((p.content.match(/^## /gm)||[]).length<9)errors.push(`${p.slug}: insufficient structured headings`);
 if(!p.content.includes("## Frequently asked questions"))errors.push(`${p.slug}: missing FAQ`);
 if((p.relatedLinks||[]).length<2)errors.push(`${p.slug}: insufficient related links`);
 for(const link of p.relatedLinks||[]){if(!link.href.startsWith("/") || link.href.startsWith("//"))errors.push(`${p.slug}: unsafe related link ${link.href}`);}
 if(Number.isNaN(Date.parse(p.publishedAt)) || Number.isNaN(Date.parse(p.updatedAt)))errors.push(`${p.slug}: invalid dates`);
 // The all-published audit above reports counts using visible link labels.
}
if(errors.length){console.error(errors.join("\n"));process.exitCode=1;}else{console.log(`${allPublished.length} published blog editorial and cover checks passed (including eight solution guides).`);}
