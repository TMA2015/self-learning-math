"use strict";
const assert=require("node:assert/strict"),{chromium,webkit}=require("playwright"),fs=require("node:fs"),path=require("node:path");
const engine=process.env.SLM_R3_ENGINE||"chromium",base=new URL(process.env.SLM_R3_BASE||"http://127.0.0.1:8765/");
assert(["chromium","webkit"].includes(engine)&&base.hostname==="127.0.0.1");
const routes=[["",2],["home/",6],["sgk/",9],["chuyen-de/",22],["thu-vien/",3],["math-lab/",25],["sgk/chuong-iii/",2],["sgk/lop-11/chuong-i/",4],["sgk/lop-12/chuong-v/",7],["thu-vien/bai-mau-tieu-bieu/",2],["thu-vien/tu-luan/",18]];
(async()=>{const browser=await ({chromium,webkit}[engine]).launch({headless:true});try{
for(const width of [390,820,1440]){const ctx=await browser.newContext({viewport:{width,height:900}});await ctx.route("**/*",r=>{const u=new URL(r.request().url());if(u.origin===base.origin)return r.continue();const prefix="/npm/mathjax@3/es5/";if(u.origin==="https://cdn.jsdelivr.net"&&u.pathname.startsWith(prefix)){const rel=u.pathname.slice(prefix.length);if(/^[A-Za-z0-9_./-]+$/.test(rel)&&!rel.split("/").includes("..")){const file=path.resolve("node_modules/mathjax/es5",rel);if(fs.existsSync(file)&&fs.statSync(file).isFile())return r.fulfill({path:file})}}return r.abort()});const page=await ctx.newPage(),errors=[];page.on("pageerror",e=>errors.push(e.message));
try{for(const [route,min] of routes){
 const url=new URL("thpt-preview/"+route,base);assert((await page.goto(url.href,{waitUntil:"domcontentloaded"}))?.ok(),route);
 const cards=page.locator("[data-slm-r3-catalog-card]:visible");await cards.first().waitFor({state:"visible"});assert(await cards.count()>=min,route+" catalog count");
 for(const theme of ["default","slate"]){await page.locator("body").evaluate((n,t)=>n.setAttribute("data-md-color-scheme",t),theme);
  const geometry=await cards.evaluateAll(ns=>ns.map(n=>({href:n.getAttribute("href"),title:n.querySelector(".slm-r3-catalog-text strong")?.textContent.trim(),w:n.clientWidth,scroll:n.scrollWidth,radius:getComputedStyle(n).borderRadius,cta:n.querySelector(".slm-r3-catalog-cta")?.getBoundingClientRect().height,card:n.getBoundingClientRect().height})));
  assert(geometry.every(g=>g.href&&g.title&&g.w+2>=g.scroll&&g.radius==="10px"&&g.cta>=42&&g.card>=156),JSON.stringify({route,width,theme,geometry}));
 }
 // Every visible catalog link must point to a real built route, not a demo.
 const urls=await cards.evaluateAll(ns=>ns.map(n=>n.href));
 for(const href of urls){const u=new URL(href);assert.equal(u.origin,base.origin);const p=path.join("site",decodeURIComponent(u.pathname).replace(/^\//,""),u.pathname.endsWith("/")?"index.html":"");assert(fs.existsSync(p),href)}
 if(route==="sgk/"){const tab=page.getByRole("tab",{name:"Lớp 11",exact:true});await tab.click();assert.equal(await tab.getAttribute("aria-selected"),"true");assert(await page.locator('[data-thpt-grade="11"] [data-slm-r3-catalog-card]:visible').count()>=9);const input=page.locator("[data-thpt-filter-input=chapter]");await input.fill("lớp 12 bài 14");await page.locator('a[data-thpt-lesson="14"]:visible').waitFor();assert.equal(await page.locator('a[data-thpt-lesson]:visible').count(),1);await input.fill("");assert.equal(await tab.getAttribute("aria-selected"),"true")}
 if(route==="chuyen-de/"){const input=page.locator("[data-thpt-filter-input=topic]");await input.fill("chuyên đề 18");assert.equal(await cards.count(),1);assert((await cards.first().getAttribute("href")).includes("cd18"));await input.fill("")}
 if(route==="math-lab/"){const input=page.locator("[data-ml-search]");await input.fill("Dấu tam thức bậc hai");assert.equal(await cards.count(),1);await input.fill("");assert.equal(await cards.count(),25)}
 if(route==="thu-vien/tu-luan/"){const canonical=page.locator("[data-slm-r3-written]");await canonical.first().waitFor();assert.equal(await canonical.count(),8);const toc=page.locator("[data-slm-r3-written-toc]");assert.equal(await toc.locator("a[href^='#']").count(),8);assert.equal(await page.locator("#tu-luan-thuong-demo, #bai-mo-neo-demo").count(),2);assert.equal(await page.locator("#tu-luan-thuong-demo[data-slm-r3-written], #bai-mo-neo-demo[data-slm-r3-written]").count(),0)}
 console.log("PASS R3 catalog "+engine+" "+width+" "+route);
 }
 // Existing lesson and END consumers are affected by the shared shell.
 for(const route of ["sgk/chuong-iii/bai-5/","sgk/lop-11/chuong-iv/bai-10/","sgk/lop-12/chuong-v/bai-14/","chuyen-de/cd02/kien-thuc/"]){
  assert((await page.goto(new URL("thpt-preview/"+route,base).href,{waitUntil:"domcontentloaded"}))?.ok());
  await page.locator("[data-slm-r3-knowledge]").first().waitFor({state:"attached",timeout:20000});
  assert.equal(await page.locator("body[data-slm-r3-shell]").count(),1);
  assert(await page.locator(".md-header").isVisible());
  for(const theme of ["default","slate"]){await page.locator("body").evaluate((n,t)=>n.setAttribute("data-md-color-scheme",t),theme);await page.evaluate(async()=>{await document.fonts.ready;if(window.MathJax?.startup?.promise)await window.MathJax.startup.promise;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});const g=await page.locator("article.md-typeset").evaluate(n=>({articleWidth:n.clientWidth,articleScroll:n.scrollWidth,viewport:innerWidth,pageScroll:document.documentElement.scrollWidth,wide:[...n.querySelectorAll("*")].filter(x=>x.getClientRects().length&&x.getBoundingClientRect().right>innerWidth+2&&!x.closest(".md-typeset__scrollwrap,mjx-container,.arithmatex,[data-slm-r3-rail],.tabbed-labels")).slice(0,8).map(x=>({tag:x.tagName,cls:x.className?.toString().slice(0,100),right:x.getBoundingClientRect().right}))}));assert(g.pageScroll<=g.viewport+2,route+" viewport overflow "+JSON.stringify(g))}
 }
 for(const route of ["sgk/chuong-iii/tu-kiem-tra-chuong/","sgk/lop-11/chuong-iv/tu-kiem-tra-chuong/","sgk/lop-12/chuong-v/tu-kiem-tra-chuong/","chuyen-de/cd02/tu-kiem-tra/"]){
  assert((await page.goto(new URL("thpt-preview/"+route,base).href,{waitUntil:"domcontentloaded"}))?.ok());
  const pager=page.locator("[data-slm-r3-end-pager]");await pager.waitFor({state:"visible",timeout:20000});
  const buttons=pager.locator("button");assert(await buttons.count()>1);
  assert(await buttons.evaluateAll(ns=>ns.every(n=>n.getBoundingClientRect().height>=36&&n.getBoundingClientRect().width>=36)));
  await buttons.nth(1).click();assert.equal(await buttons.nth(1).getAttribute("aria-current"),"true");assert.equal(await page.locator("[data-cd01-bank-review]").count(),0);
 }
 assert((await page.goto(new URL("thpt-preview/thu-vien/ban-do-ky-nang/",base).href,{waitUntil:"domcontentloaded"}))?.ok());
 const skills=page.locator("[data-slm-r3-progress] details");await skills.first().waitFor({state:"visible"});assert.equal(await page.locator("[data-slm-r3-progress] details[open]").count(),0);await skills.first().locator("summary").click();assert(await skills.first().locator("tbody tr").count()>0);
 assert.deepEqual(errors,[])}finally{await ctx.close()}}
}finally{await browser.close()}})().catch(e=>{console.error(e.stack||e);process.exitCode=1});