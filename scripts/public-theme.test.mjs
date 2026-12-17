import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { THEME_KEY, normalizeTheme, themeBootScript } from "../lib/public-theme.ts";

test("only explicit light preference activates light mode",()=>{
 assert.equal(normalizeTheme("light"),"light");
 for(const v of ["dark","system","LIGHT","",null,undefined,{},1])assert.equal(normalizeTheme(v),"dark");
});
function boot(value, blocked=false){
 const dataset={};
 vm.runInNewContext(themeBootScript,{document:{documentElement:{dataset}},localStorage:{getItem(key){assert.equal(key,THEME_KEY);if(blocked)throw Error("blocked");return value;}}});
 return dataset.publicTheme;
}
test("saved theme is applied before page render",()=>{
 assert.equal(boot("light"),"light");
 assert.equal(boot("dark"),"dark");
});
test("missing, invalid or unavailable storage falls back to dark",()=>{
 assert.equal(boot(null),"dark");assert.equal(boot("invalid"),"dark");assert.equal(boot("light",true),"dark");
});
function luminance(hex){
 const c=hex.match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
 return .2126*c[0]+.7152*c[1]+.0722*c[2];
}
test("selected text/accent and CTA foreground pairs meet 4.5:1 contrast",()=>{
 for(const [fg,bg] of [["18202a","faf8f4"],["505a66","faf8f4"],["a54200","ffffff"],["a54200","f1eee9"],["ff9a3d","0c1016"],["111820","f77a00"]]){
  const l=[luminance(fg),luminance(bg)].sort((a,b)=>b-a);
  assert.ok((l[0]+.05)/(l[1]+.05)>=4.5,fg+" / "+bg);
 }
});
