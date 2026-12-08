#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const root=path.resolve(__dirname,".."),read=p=>fs.readFileSync(path.join(root,p),"utf8");
const portal=read("docs/index.md"),thcs=read("docs/thcs/index.md"),legacy=read("docs/thpt-preview/index.md");
assert(portal.includes("data-math-program-selector")&&portal.includes('href="thcs/"')&&portal.includes('href="thpt-preview/home/"'));
assert(!portal.includes("data-home-portal"));
// R2 Owner-approved THCS home: two real study paths, six functional
// destinations and both retained study-scene styles, not the retired panels.
assert(thcs.includes("data-home-portal")&&thcs.includes("Hiểu bản chất.")&&thcs.includes("Tiến bộ từng chặng."));
assert(thcs.includes('data-home-mode="standard"')&&thcs.includes('data-home-mode="playful"'));
assert(thcs.includes('class="home-button home-button-primary" href="../kien-thuc/">Học theo Chuyên đề'));
assert(thcs.includes('class="home-button home-button-ghost" href="../hoc-theo-lop/">Học theo SGK'));
const destinations=[...thcs.matchAll(/class="home-quick-path" href="([^"]+)"/g)].map(m=>m[1]);
assert.deepEqual(destinations,["../hoc-theo-lop/","../kien-thuc/","../luyen-tap/","../thpt-preview/math-lab/","../tien-do-hoc-tap/","../huong-dan/"]);
assert(!thcs.includes('class="home-hero-note"')&&!thcs.includes('class="study-scene-hint"')&&!thcs.includes('class="home-stat-strip"'));

const refs=[...thcs.matchAll(/\b(?:src|href|data-awake-src|data-guide-src)=["']([^"']+)["']/g)].map(x=>x[1]);
assert(refs.length>=12,"Missing THCS home link/asset inventory");
for(const url of refs){
 if(/^(?:https?:|mailto:|#|data:)/.test(url))continue;
 assert(url.startsWith("../"),"THCS relative link not rebased: "+url);
 const target=path.resolve(root,"docs/thcs",url.split("?")[0]);
 assert(target.startsWith(path.resolve(root,"docs")+path.sep)&&(fs.existsSync(target)||fs.existsSync(target.replace(/\/$/,"")+".md")||fs.existsSync(path.join(target,"index.md"))),"Missing THCS target: "+url);
}
assert(read("mkdocs.yml").includes("  - Trang chủ: index.md")&&!read("mkdocs.yml").includes("  - Trang chủ THCS: thcs/index.md"),"Golden six-lane learner menu must be preserved");
assert(legacy.includes('href="../thcs/"'));
assert(read("docs/assets/javascripts/sticky-nav-v1.js").includes('["Trang chủ THCS", "thcs/", "⌂"]'));
assert(read("docs/assets/javascripts/route-module-loader-v2.js").includes("const thcsHome"));
for(const target of ["docs/kien-thuc/index.md","docs/hoc-theo-lop/index.md","docs/tien-do-hoc-tap/index.md"])
 assert(fs.existsSync(path.join(root,target)),"Protected THCS route missing: "+target);
console.log("PASS root gateway, Owner-approved R2 THCS Golden home, relative paths and 25-topic route preservation.");
