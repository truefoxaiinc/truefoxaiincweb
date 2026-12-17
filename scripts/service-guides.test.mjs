import test from "node:test";
import assert from "node:assert/strict";
import { serviceGuides } from "../data/service-guides.ts";
import { solutions } from "../data/site.ts";

test("all eight capability routes have a unique buyer guide",()=>{
 const routes=solutions.map(s=>s.href?.slice(1)).sort();
 assert.equal(routes.length,8);
 assert.deepEqual(Object.keys(serviceGuides).sort(),routes);
 assert.equal(new Set(Object.values(serviceGuides).map(g=>g.title)).size,8);
});
test("each service has three actionable scenarios, three measurable benefits and four workflow steps",()=>{
 for(const [slug,g] of Object.entries(serviceGuides)){
  assert.equal(g.cases.length,3,slug);assert.equal(g.benefits.length,3,slug);assert.equal(g.flow.length,4,slug);
  for(const c of g.cases)for(const key of ["title","problem","approach","output","measure"])assert.ok(c[key].trim().length>10,slug+" "+key);
  for(const items of [g.benefits,g.flow])for(const [title,desc] of items)assert.ok(title.trim()&&desc.trim(),slug);
  assert.equal(g.inputs.length,4);assert.equal(g.deliverables.length,4);
  for(const key of ["plain","fit","limits","scope"])assert.ok(g[key].trim().length>40,slug+" "+key);
 }
});
test("illustrative examples are unique across services",()=>{
 const titles=Object.values(serviceGuides).flatMap(g=>g.cases.map(c=>c.title.toLowerCase()));
 assert.equal(titles.length,24);assert.equal(new Set(titles).size,24);
});
