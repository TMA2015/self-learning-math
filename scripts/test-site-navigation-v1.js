#!/usr/bin/env node
"use strict";
const fs=require("fs"),path=require("path"),cp=require("child_process"),r=path.resolve(__dirname,"..");
const read=p=>fs.readFileSync(path.join(r,p),"utf8");
const cover=read("docs/index.md"),home=read("docs/thcs/index.md"),library=read("docs/kien-thuc/index.md"),css=read("docs/assets/stylesheets/site-design-system.css"),nav=read("docs/assets/javascripts/sticky-nav-v1.js"),slider=read("docs/assets/javascripts/home-orientation-slider-v1.js"),yaml=read("mkdocs.yml");
const ok=(v,m)=>{if(!v)throw Error(m)}; 
ok(cover.includes("data-math-program-selector")&&cover.includes('href="thcs/"')&&cover.includes('href="thpt-preview/home/"'),"root programme gateway links");
// Current THCS R2 home is checked once by the shared root/navigation contract.
require("./test-root-program-selector-v1.cjs");
ok((library.match(/class="library-cluster"/g)||[]).length===4,"four library clusters");
ok((library.match(/class="library-topic-tile"/g)||[]).length===25,"all 25 topics kept");
ok(!/class="library-topic-tile" href="[^"]+\\.md"/.test(library),"HTML tile links point to built routes, never source Markdown");
ok(library.includes('href="22-dai-luong-dac-trung/"')&&library.includes('href="25-tong-hop-on-thi-10/"'),"original destinations intact");
ok(nav.includes("window.addEventListener(\"scroll\"")&&nav.includes("md-tabs__list")&&nav.includes("aria-label"),"sticky nav and semantics");
ok(nav.includes("addTopicLauncher")&&nav.includes('header.querySelector("[data-roadmap-topic-launcher]")'),"one header launcher, idempotent on navigation");
ok(nav.includes('title.insertAdjacentElement("afterend", button)'),"launcher sits in header, not drawer");
ok(!nav.includes("addMobileShortcuts")&&!nav.includes("wrap.insertBefore")&&!nav.includes("md-nav__list"),"never mutate native mobile navigation tree");
ok((nav.match(/\["\d{2}-[a-z0-9-]+","[0-9]{2}\. /g)||[]).length===25,"25 canonical topic routes");
for(const slug of ["01-ban-do-chuong-trinh","05-7-hang-dang-thuc","23-xac-suat","25-tong-hop-on-thi-10"])
  ok(nav.includes('["'+slug+'"')&&yaml.includes("kien-thuc/"+slug+"/index.md"),"canonical topic route: "+slug);
ok(nav.includes("dialog.showModal()")&&nav.includes("scrollTop = 0"),"accessible chooser starts at top");
ok(nav.includes("main.className=\"roadmap-main-quick\"")&&nav.includes("mainDestinations"),"seven destinations in the independent topic chooser");
ok(nav.includes('["Thư viện bài tập", "luyen-tap/", "✎"]')&&yaml.includes("  - Thư viện bài tập:")&&yaml.includes("Giới thiệu thư viện: luyen-tap/index.md"),"written exercise library is available in quick shortcuts and grouped navigation");
const orderedPrimary=["Trang chủ","Học theo lớp","Học theo chuyên đề","Thư viện bài tập","Tiến độ học tập","Hướng dẫn"];
for(let i=0;i<orderedPrimary.length-1;i++){
  ok(yaml.indexOf("  - "+orderedPrimary[i]+":")<yaml.indexOf("  - "+orderedPrimary[i+1]+":"),"primary navigation order: "+orderedPrimary[i]+" before "+orderedPrimary[i+1]);
}
ok(yaml.includes("Bản đồ kỹ năng: ban-do-ky-nang/index.md")&&yaml.indexOf("Bản đồ kỹ năng: ban-do-ky-nang/index.md")>yaml.indexOf("  - Thư viện bài tập:"),"skill map is grouped under the exercise library");

ok(nav.includes('dialog.append(heading,coverNav,main,hint,list)')&&nav.includes('count.textContent = "7 + 25"'),"main groups and topics share one compact header launcher, with a separate programme-cover link");
ok(nav.includes('coverLink.dataset.mathProgramCoverLink="1"')&&nav.includes('coverLink.href=sitePrefix();'),"THCS launcher links to level-1 programme cover without changing seven primary groups");
ok(nav.includes('["Trang chủ THCS", "thcs/", "⌂"]'),"THCS home remains an explicit level-2 homepage");
ok(css.includes(".roadmap-topic-launcher")&&css.includes(".roadmap-topic-dialog__list"),"independent launcher/modal styles");
ok(css.includes(".roadmap-main-quick__links"),"responsive seven-group grid in the modal");
ok(!css.includes(".roadmap-mobile-shortcuts")&&!css.includes(".md-sidebar--primary > .md-sidebar__scrollwrap"),"remove all injected/sticky drawer styles");
ok(css.includes("overflow:hidden")&&css.includes("flex:1 1 auto"),"modal header does not disappear while topic list scrolls");
ok(css.includes(".roadmap-nav-dock.is-visible")&&css.includes(".library-topic-grid"),"style definitions");
ok(yaml.includes("sticky-nav-v1.js"),"sticky navigation loaded on site");
ok(/route-module-loader-v\d+\.js/.test(yaml)&&!yaml.includes("  - assets/javascripts/home-orientation-slider-v1.js")&&!yaml.includes("  - assets/javascripts/study-scene-v1.js")&&!yaml.includes("  - assets/javascripts/anchor-library-v1.js"),"page-only modules are route-lazy-loaded, not global");
const routeLoaderName=(yaml.match(/^\s*- assets\/javascripts\/(route-module-loader-v\d+\.js)\s*$/m)||[])[1];
ok(routeLoaderName,"versioned route loader configured");
const routeLoader=read("docs/assets/javascripts/"+routeLoaderName);
ok(routeLoader.includes("const thcsHome")&&routeLoader.includes('load("home-orientation-slider-v1.js")')&&routeLoader.includes('load("study-scene-v1.js")')&&routeLoader.includes('load("anchor-library-v1.js")'),"route loader keeps homepage and anchor modules available");
cp.execFileSync(process.execPath,["--check",path.join(r,"docs/assets/javascripts",routeLoaderName)],{stdio:"pipe"});
ok(yaml.indexOf("learner-evidence-v1.js")<yaml.indexOf("topic-workspace-v1.js")&&yaml.indexOf("topic-workspace-v1.js")<yaml.indexOf("https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js"),"Core critical runtime loads before remote MathJax");
console.log("PASS: current R2 homepage, persistent desktop nav, four library clusters, all 25 links.");
