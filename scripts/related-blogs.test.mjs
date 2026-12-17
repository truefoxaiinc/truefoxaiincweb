import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { hasRelatedBlogs, relatedBlogMap, relatedBlogIntros, relatedBlogSlugs, selectRelatedBlogs } from "../lib/related-blogs.ts";

const posts=JSON.parse(readFileSync(new URL("../data/cms.json",import.meta.url),"utf8")).posts;
const published=posts.filter(p=>p.status==="published");
const capabilities=["ai-smart-security","biometric-intelligence","private-ai-assistants","agentic-automation","iot-edge-ai","custom-ai-ml","web-mobile-products","research-development"];

test("services, eight core capabilities and two industry routes are covered; no other routes",()=>{
 assert.deepEqual(Object.keys(relatedBlogMap).sort(),["services",...capabilities,"jewellery-retail-intelligence","restaurant-intelligence"].sort());
 assert.deepEqual(Object.keys(relatedBlogIntros).sort(),Object.keys(relatedBlogMap).sort());
 for(const route of ["blog","careers","contact","admin","__proto__","constructor","toString"]){
  assert.equal(hasRelatedBlogs(route),false);
  assert.deepEqual(selectRelatedBlogs(route,published),[]);
 }
});
test("all 13 existing published articles are reachable through valid curated service links",()=>{
 const all=new Set(Object.values(relatedBlogMap).flat());
 assert.equal(published.length,13);
 assert.deepEqual([...all].sort(),published.map(p=>p.slug).sort());
 for(const [page,slugs] of Object.entries(relatedBlogMap)){
  assert.ok(slugs.length>=1&&slugs.length<=3,page);
  assert.equal(new Set(slugs).size,slugs.length,page);
  assert.deepEqual(selectRelatedBlogs(page,published).map(p=>p.slug),slugs,page);
  assert.ok(relatedBlogIntros[page].trim(),page);
 }
});
test("all published articles have at least one reciprocal link to a mapped service",()=>{
 for(const post of published){
  const backLinks=new Set([...(post.relatedLinks||[]).map(link=>link.href),...Array.from(post.content.matchAll(/\[[^\]]+\]\((\/[^)]+)\)/g),m=>m[1])]);
  assert.ok(Object.entries(relatedBlogMap).some(([page,slugs])=>slugs.includes(post.slug)&&backLinks.has("/"+page)),post.slug);
 }
});
test("IoT includes both edge guides and AI Smart Security preserves all three existing resource destinations",()=>{
 assert.deepEqual(relatedBlogSlugs("iot-edge-ai"),["industrial-iot-edge-monitoring","edge-ai-architecture-and-deployment"]);
 assert.deepEqual(relatedBlogSlugs("ai-smart-security"),["ai-cctv-security","computer-vision-feasibility-quality-inspection","industrial-iot-edge-monitoring"]);
});
test("selection uses current CMS content, keeps curated order and deduplicates",()=>{
 const first=published.find(p=>p.slug==="industrial-iot-edge-monitoring");
 const second=published.find(p=>p.slug==="edge-ai-architecture-and-deployment");
 const revised={...first,title:"Updated CMS title",excerpt:"Updated excerpt"};
 const selected=selectRelatedBlogs("iot-edge-ai",[second,revised,first]);
 assert.deepEqual(selected,[revised,second]);
 assert.equal(selected[0].imageUrl,first.imageUrl);
});
test("missing, archived and draft posts never become unrelated or unpublished recommendations",()=>{
 const first=published.find(p=>p.slug==="industrial-iot-edge-monitoring");
 const second=published.find(p=>p.slug==="edge-ai-architecture-and-deployment");
 assert.deepEqual(selectRelatedBlogs("iot-edge-ai",[{...first,status:"draft"},second]),[second]);
 assert.deepEqual(selectRelatedBlogs("iot-edge-ai",[{...first,status:"archived"},...published.filter(p=>p.slug!==first.slug&&p.slug!==second.slug)]),[]);
 assert.deepEqual(selectRelatedBlogs("iot-edge-ai",[]),[]);
});
