import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { applyBlogEditorialRevision, blogSeoTitle, blogReadingTime, blogContentBlocks, blogReferences } from "../lib/blog-editorial.ts";
const posts=JSON.parse(readFileSync(new URL("../data/cms.json",import.meta.url),"utf8")).posts;
const published=posts.filter(p=>p.status==="published");
const local=published[0];
const old={...local,seoTitle:undefined,references:undefined,content:"Earlier CMS article",excerpt:"Earlier CMS excerpt",updatedAt:local.publishedAt};
test("newer local editorial revision applies to matching older published CMS record",()=>{
 const merged=applyBlogEditorialRevision(old,local);
 for(const field of ["content","excerpt","seoTitle","references","relatedLinks","updatedAt"])assert.deepEqual(merged[field],local[field]);
 for(const field of ["id","slug","title","author","status","publishedAt","imageUrl","imageAlt"])assert.deepEqual(merged[field],old[field]);
});
test("newer or equal CMS edits and unrelated or unpublished records are not overwritten",()=>{
 for(const post of [{...old,updatedAt:local.updatedAt},{...old,updatedAt:"2099-01-01"},{...old,updatedAt:"invalid"},{...old,id:"other"},{...old,slug:"other"},{...old,status:"draft"},{...old,status:"archived"}]){
  assert.equal(applyBlogEditorialRevision(post,local),post);
 }
 assert.equal(applyBlogEditorialRevision(old,{...local,status:"archived"}),old);
});
test("short search title is optional and falls back to legacy title",()=>{
 assert.equal(blogSeoTitle(local,"Fallback"),local.seoTitle);
 assert.equal(blogSeoTitle({...local,seoTitle:undefined},"Fallback"),"Fallback");
});
test("reading time counts visible markdown link labels and is at least one minute",()=>{
 assert.equal(blogReadingTime(""),"1 min read");
 assert.equal(blogReadingTime(("word ").repeat(201)),"2 min read");
 assert.equal(blogReadingTime("[one](/a-very-long-slug)"),"1 min read");
 for(const post of published)assert.equal(blogReadingTime(post.content),post.readTime,post.slug);
});
test("paragraph and FAQ heading hierarchy",()=>{
 assert.deepEqual(blogContentBlocks("Intro\n\n## FAQ\n### Question?\nAnswer"),[{kind:"p",text:"Intro"},{kind:"h2",text:"FAQ"},{kind:"h3",text:"Question?"},{kind:"p",text:"Answer"}]);
 for(const post of published){
  const blocks=blogContentBlocks(post.content);
  assert.ok(blocks.some(b=>b.kind==="h2"&&b.text==="Frequently asked questions"),post.slug);
  assert.ok(blocks.filter(b=>b.kind==="h3").length>=2,post.slug);
 }
});
test("references accept HTTPS only, reject credentials, duplicates and malformed entries",()=>{
 assert.deepEqual(blogReferences([null,{label:"",href:"https://example.org"},{label:"HTTP",href:"http://example.org"},{label:"bad",href:"javascript:alert(1)"},{label:"bad",href:"https://u:p@example.org"},{label:" Good ",href:"https://example.org"},{label:"Again",href:"https://example.org/"}]),[{label:"Good",href:"https://example.org/"}]);
 for(const post of published)assert.equal(blogReferences(post.references).length,post.references.length,post.slug);
});
