#!/usr/bin/env node
"use strict";
// R2 is a learner-facing information architecture change only.
// Preserve all existing lesson/bank routes and the two canonical exercise sources.
const assert=require("node:assert/strict"),fs=require("node:fs");
const read=p=>fs.readFileSync(p,"utf8");
// Shared current library contract; don't impose historic duplicate entry tiles
// or transitional copy on the current three-destination learner landing.
function verifyLibraryLanding(index){
 const grid=index.match(/<div class="math-library-entry-grid">([\s\S]*?)<\/div>/);
 assert(grid,"learner library entry grid");
 const entries=[...grid[1].matchAll(/<a class="math-library-entry" href="([^"]+)">[\s\S]*?<\/a>/g)].map(m=>m[1]);
 assert.deepEqual(entries,["tu-luan/","bai-mau-tieu-bieu/","../ban-do-ky-nang/"],"one entry per current library destination");
 assert.equal((index.match(/class="math-library-entry"/g)||[]).length,entries.length,"no duplicate entry tiles");
 assert(!index.includes("data-written-exercise-library"),"intro must not contain a live question bank");
 assert(index.includes("written-library-legacy-links-v1.js"),"legacy link redirect loaded");
 assert(index.includes("[Học theo SGK](../hoc-theo-lop/)")&&index.includes("[Học theo Chuyên đề](../kien-thuc/)"),"interactive practice remains in both learning journeys");
 assert(index.includes("không tự cộng điểm Tự kiểm tra"),"library must not promise assessment credit");
}
function verifyWrittenIntro(paper){
 assert.equal((paper.match(/<div data-written-exercise-library>/g)||[]).length,1,"exactly one canonical legacy Written mount");
 assert(paper.includes("?kind=anchor")&&paper.includes("không phải một kho bài tự luận trùng lặp"),"canonical anchor separation");
 assert(!/Pilot v1|Hiện pilot có/.test(paper),"no retired pilot labels");
 assert(paper.includes("<!-- THCS_SGK_WRITTEN_INDEX -->")&&paper.includes("## Theo Chuyên đề"),"SGK and Topic Written entry separation");
 assert(paper.includes("tự giải trên vở trước")&&paper.includes("không tự được tính là điểm Tự kiểm tra độc lập"),"self-marking and assessment boundary");
 assert(paper.includes("[Bản đồ kỹ năng](../ban-do-ky-nang/index.md)"),"skills map route");
}
module.exports={verifyLibraryLanding,verifyWrittenIntro};
if(require.main===module){
const mk=read("mkdocs.yml");
const nav=mk.slice(mk.indexOf("nav:"),mk.indexOf("markdown_extensions:"));
const titles=["Trang chủ","Học theo lớp","Học theo chuyên đề","Thư viện bài tập","Tiến độ học tập","Hướng dẫn"];
const actual=[...nav.matchAll(/^  - ([^:\n]+):/gm)].map(m=>m[1]);
assert.deepEqual(actual,titles,"learner menu has exactly six top-level choices");
for(const blocked of ["Công cụ nội bộ","Beta v","Collaboration Hub","Knowledge Graph v1","Mapping KNTT","Tutor Core Contract","Blueprint 25 chuyên đề"]){
  assert(!nav.includes(blocked),"developer-only tool leaked into learner menu: "+blocked);
}
assert(nav.includes("Bản đồ học tập: roadmap/index.md")&&!nav.includes("Cách sử dụng: huong-dan/index.md"),"single canonical learner guidance page");
assert(nav.includes("Hướng dẫn AI Tutor: ai/index.md"),"AI Help route preserved");
assert((nav.match(/Luyện tập: kien-thuc\/\d\d-[^\n]+\/bai-tap\.md/g)||[]).length===25,"25 topic practice links preserved");
for(const route of ["luyen-tap/index.md","luyen-tap/tu-luan.md","luyen-tap/bai-mau-tieu-bieu.md","ban-do-ky-nang/index.md"]){
  assert(nav.includes(route),"missing library route "+route);
}
const index=read("docs/luyen-tap/index.md");
const paper=read("docs/luyen-tap/tu-luan.md");
const models=read("docs/luyen-tap/bai-mau-tieu-bieu.md");
verifyLibraryLanding(index);
verifyWrittenIntro(paper);
assert(models.includes('data-model-examples-library')&&models.includes("tu-luan.md"),"models and canonical written link");
const script=read("docs/assets/javascripts/written-library-legacy-links-v1.js");
assert(script.includes("window.location.replace")&&script.includes("target.search = window.location.search")&&script.includes("target.hash = window.location.hash"),"legacy filtered/hash route preserved");
const wxjs=read("docs/assets/javascripts/written-exercise-library-v1.js");
const examplesjs=read("docs/assets/javascripts/model-examples-library-v1.js");
assert(wxjs.includes("luyen-tap/tu-luan/?topic="),"topic deep links go to new page");
assert(examplesjs.includes("luyen-tap/tu-luan/?kind=anchor#"),"WX example links go to new page");
assert(read("docs/roadmap/index.md").includes("Học theo SGK"),"Roadmap SGK entry");
assert(read("docs/roadmap/index.md").includes("Học theo Chuyên đề"),"Roadmap Topic entry");
assert(read("docs/roadmap/index.md").includes("Tự kiểm tra")&&read("docs/roadmap/index.md").includes("Tiến độ học tập")&&read("docs/roadmap/index.md").includes("AI Tutor"),"consolidated map provides learning, progress and help");
assert(read("docs/huong-dan/index.md").includes("window.location.replace")&&read("docs/huong-dan/index.md").includes("../roadmap/"),"old guide link redirects to canonical map");
const written=JSON.parse(read("docs/assets/data/written-exercises/written-exercise-library-v1.json"));
const anchors=JSON.parse(read("docs/assets/data/anchors/anchor-catalog-v1.json"));
assert(written.exercises.length>=65&&anchors.anchors.length===11,"preserve 11 A25 anchors and exact 63+2 written count");
assert.deepStrictEqual(written.exercises.slice(63,65).map(x=>x.exercise_id),["WX05-ENT-001","WX06-CH-001"],"approved W3A-WR append only");
console.log("PASS learner menu 6 lanes, three library destinations, legacy routes and preserved historical Written / 11 A25");
}
