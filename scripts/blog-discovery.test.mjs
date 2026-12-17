import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { blogSummary, blogCategories, filterBlogSummaries, featuredBlog, blogHeadingId, relatedReading } from "../lib/blog-discovery.ts";
const published=JSON.parse(readFileSync(new URL("../data/cms.json",import.meta.url),"utf8")).posts.filter(p=>p.status==="published");
const summaries=published.map(blogSummary);
test("initial unfiltered library preserves every published article",()=>{
 assert.equal(published.length,13);
 assert.deepEqual(filterBlogSummaries(summaries,"",""),summaries);
 assert.equal(new Set(summaries.map(p=>p.slug)).size,13);
 assert.ok(summaries.every(p=>!Object.hasOwn(p,"content")&&!Object.hasOwn(p,"references")));
});
test("search is case insensitive, whitespace tolerant and combines search terms",()=>{
 assert.ok(filterBlogSummaries(summaries,"  EDGE  AI ","").some(p=>p.slug==="industrial-iot-edge-monitoring"));
 assert.deepEqual(filterBlogSummaries(summaries,"no-such-keyword-xyz",""),[]);
});
test("category filter and search combine; reset restores all",()=>{
 const topics=blogCategories(summaries);
 assert.ok(topics.includes("Edge AI"));
 assert.deepEqual(filterBlogSummaries(summaries,"","Edge AI").map(p=>p.slug).sort(),["edge-ai-architecture-and-deployment","industrial-iot-edge-monitoring"]);
 assert.deepEqual(filterBlogSummaries(summaries,"architecture","Edge AI").map(p=>p.slug),summaries.filter(p=>p.category==="Edge AI"&&[p.title,p.excerpt,p.category,p.author].join(" ").toLowerCase().includes("architecture")).map(p=>p.slug));
 assert.equal(filterBlogSummaries(summaries,"","").length,13);
});
test("featured guide is present once and falls back safely",()=>{
 const feature=featuredBlog(summaries);
 assert.equal(feature.slug,"how-to-deploy-ai-in-business");
 assert.equal(summaries.filter(p=>p.slug!==feature.slug).length,12);
 assert.equal(featuredBlog(summaries.filter(p=>p.slug!==feature.slug)),summaries.find(p=>p.slug!==feature.slug));
 assert.equal(featuredBlog([]),undefined);
});
test("heading IDs are deterministic and unique for repeated heading text",()=>{
 assert.equal(blogHeadingId(0),"article-section-1");
 assert.equal(new Set(Array.from({length:80},(_,i)=>blogHeadingId(i))).size,80);
});
test("related reading prioritizes published peers and excludes current or unrelated posts",()=>{
 for(const p of published){
  const related=relatedReading(p,published);
  assert.ok(related.length>=1&&related.length<=3,p.slug);
  assert.ok(related.every(q=>q.status==="published"&&q.slug!==p.slug));
  assert.equal(new Set(related.map(q=>q.slug)).size,related.length);
  const peer=p.relatedLinks.find(l=>l.href.startsWith("/blog/"));
  assert.equal(related[0].slug,peer.href.slice(6),p.slug);
 }
 const first=published[0], other=published[1];
 assert.deepEqual(relatedReading({...first,relatedLinks:[]},[first,{...other,category:"Other"}]),[]);
 assert.deepEqual(relatedReading({...first,relatedLinks:[{href:"/blog/"+other.slug,label:"Peer"}]},[first,{...other,status:"draft"}]),[]);
});
