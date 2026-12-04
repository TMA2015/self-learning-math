"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),{chromium,webkit}=require("playwright");
const engine=process.env.SLM_R3_ENGINE||"chromium",base=new URL(process.env.SLM_R3_BASE||"http://127.0.0.1:8765/");
assert(["chromium","webkit"].includes(engine)&&base.hostname==="127.0.0.1");
const routes=[["",2],["home/",6],["sgk/",9],["chuyen-de/",22],["thu-vien/",3],["math-lab/",25],["sgk/chuong-iii/",2],["sgk/lop-11/chuong-i/",4],["sgk/lop-12/chuong-v/",7],["thu-vien/bai-mau-tieu-bieu/",2],["thu-vien/tu-luan/",22]];
(async()=>{const browser=await ({chromium,webkit}[engine]).launch({headless:true});try{
for(const width of [390,820,1440]){const ctx=await browser.newContext({viewport:{width,height:900}});await ctx.route("**/*",r=>new URL(r.request().url()).hostname===base.hostname?r.continue():r.abort());const page=await ctx.newPage(),errors=[];page.on("pageerror",e=>errors.push(e.message));
try{for(const [route,min] of routes){
 const url=new URL("thpt-preview/"+route,base);assert((await page.goto(url.href,{waitUntil:"domcontentloaded"}))?.ok(),route);
 const cards=page.locator("[data-slm-r3-catalog-card]:visible");await cards.first().waitFor({state:"visible"});assert(await cards.count()>=min,route+" catalog count");
 assert.equal(await page.locator("body").getAttribute("data-slm-r3-shell"),"1");
 for(const theme of ["default","slate"]){await page.locator("body").evaluate((n,t)=>n.setAttribute("data-md-color-scheme",t),theme);
  assert.equal(await page.locator(".md-header").evaluate(n=>getComputedStyle(n).backgroundColor),theme==="slate"?"rgb(28, 41, 56)":"rgb(255, 255, 255)",route+" header");
  const geometry=await cards.evaluateAll(ns=>ns.map(n=>({href:n.getAttribute("href"),title:n.querySelector(".slm-r3-catalog-copy strong")?.textContent.trim(),w:n.clientWidth,scroll:n.scrollWidth,radius:getComputedStyle(n).borderRadius,cta:n.querySelector(".slm-r3-catalog-cta")?.getBoundingClientRect().height,card:n.getBoundingClientRect().height,bg:getComputedStyle(n).backgroundColor})));
  assert(geometry.every(g=>g.href&&g.title&&g.w+2>=g.scroll&&g.radius==="10px"&&g.cta>=42&&g.card>=156&&g.bg===(theme==="slate"?"rgb(28, 41, 56)":"rgb(255, 255, 255)")),JSON.stringify({route,width,theme,geometry}));
 }
 const urls=await cards.evaluateAll(ns=>ns.map(n=>n.href));
 for(const href of urls){const u=new URL(href);assert.equal(u.origin,base.origin);const p=path.join("site",decodeURIComponent(u.pathname).replace(/^\//,""),u.pathname.endsWith("/")?"index.html":"");assert(fs.existsSync(p),href)}
 if(route==="sgk/"){const tab=page.getByRole("tab",{name:"Lớp 11",exact:true});await tab.click();assert.equal(await tab.getAttribute("aria-selected"),"true");assert(await page.locator('[data-thpt-grade="11"] [data-slm-r3-catalog-card]:visible').count()>=9);const input=page.locator("[data-thpt-filter-input=chapter]");await input.fill("lớp 12 bài 14");await page.locator('a[data-thpt-lesson="14"]:visible').waitFor();assert.equal(await page.locator('a[data-thpt-lesson]:visible').count(),1);await input.fill("");assert.equal(await tab.getAttribute("aria-selected"),"true")}
 if(route==="chuyen-de/"){const input=page.locator("[data-thpt-filter-input=topic]");await input.fill("chuyên đề 18");assert.equal(await cards.count(),1);assert((await cards.first().getAttribute("href")).includes("cd18"));await input.fill("");assert.equal(await cards.count(),22)}
 if(route==="math-lab/"){const input=page.locator("[data-ml-search]");await input.fill("Dấu tam thức bậc hai");assert.equal(await cards.count(),1);await input.fill("");assert.equal(await cards.count(),25)}
 console.log("PASS R3 catalog "+engine+" "+width+" "+route);
 }
 // Verify numbered canonical cards and preserve legacy illustration anchors.
 for(const [route,count,legacy] of [["thu-vien/tu-luan/",8,2],["thu-vien/tu-luan-chuong-iii/",2,0],["thu-vien/tu-luan-g11-chuong-i-b01-b02/",4,0]]){
  assert((await page.goto(new URL("thpt-preview/"+route,base).href,{waitUntil:"domcontentloaded"}))?.ok(),route);
  await page.locator('[data-sgk-bank-ready="1"]').waitFor({state:"attached",timeout:20000});
  const toc=page.locator("[data-slm-r3-written-toc]");assert.equal(await toc.count(),1,route);
  const actual=await page.evaluate(()=>({links:[...document.querySelectorAll("[data-slm-r3-written-toc] a")].map(a=>({label:a.textContent.trim(),anchor:a.getAttribute("href"),target:document.getElementById(a.hash.slice(1))?.dataset.thptWrittenCanonical})),cards:[...document.querySelectorAll("[data-slm-r3-written]")].map(n=>({id:n.dataset.thptWrittenCanonical,anchor:"#"+n.id,label:n.querySelector("h2").textContent.trim()})),extras:[...document.querySelectorAll("[data-thpt-written-canonical]:not([data-slm-r3-written])")].map(n=>({id:n.dataset.thptWrittenCanonical,anchor:n.id}))}));
  assert.equal(actual.cards.length,count,route);assert.equal(actual.extras.length,legacy,route);
  assert.deepEqual(actual.links,actual.cards.map(n=>({label:n.label,anchor:n.anchor,target:n.id})),route);
  assert(actual.cards.every((n,i)=>n.label==="Bài "+(i+1)),route);
  if(legacy)assert.deepEqual(actual.extras,[{id:"HPT-WRI-DEMO-01",anchor:"tu-luan-thuong-demo"},{id:"HPT-WRI-DEMO-ANCHOR-01",anchor:"bai-mo-neo-demo"}]);
  console.log("PASS R3 Written numbered TOC "+engine+" "+width+" "+route);
 }
 // Native sidebar and exact links on actual learner pages; no new nav controller.
 await page.goto(new URL("thpt-preview/sgk/chuong-iii/bai-5/",base).href,{waitUntil:"domcontentloaded"});
 const side=page.locator(".md-sidebar--primary");assert(await side.locator('a[href*="bai-6"]').count()>0);assert(await side.locator('a[href*="luyen-tap"]').count()>0);
 if(width===1440){const link=side.locator("a.md-nav__link--active").first();await link.waitFor({state:"visible"});assert(await link.evaluate(n=>n.getBoundingClientRect().height>=36))}
 for(const route of ["sgk/chuong-i/bai-2/","sgk/lop-11/chuong-i/bai-1/","sgk/lop-12/chuong-v/bai-14/"]){
  assert((await page.goto(new URL("thpt-preview/"+route,base).href,{waitUntil:"domcontentloaded"}))?.ok());
  await page.locator('[data-sgk-bank-ready="1"]').waitFor({state:"attached",timeout:20000});
  await page.locator(".tabbed-labels label").filter({hasText:/^Kiến thức SGK$/}).first().click();
  const cards=page.locator("[data-slm-r3-knowledge]:visible");assert(await cards.count()>0,route);
  assert.equal(await page.locator(".thpt-r4-knowledge-conclusion:visible:not([data-slm-r3-knowledge]),.thpt-r4-key-formula:visible:not([data-slm-r3-knowledge])").count(),0,route+" existing formal cards");
  for(const card of await cards.all()){assert(await card.evaluate(n=>{const h=n.querySelector(".slm-r3-box-head"),a=h.children[0].getBoundingClientRect(),b=h.children[1].getBoundingClientRect();return h.getBoundingClientRect().height>=42&&b.left>=a.right-2&&n.scrollWidth<=n.clientWidth+2}),route+" geometry")}
 }
 for(const route of ["sgk/chuong-iii/tu-kiem-tra-chuong/","chuyen-de/cd01/tu-kiem-tra/","chuyen-de/cd02/tu-kiem-tra/"]){
  assert((await page.goto(new URL("thpt-preview/"+route,base).href,{waitUntil:"domcontentloaded"}))?.ok());
  const pager=page.locator("[data-slm-r3-end-pager]");await pager.waitFor({state:"visible",timeout:20000});
  assert(await pager.locator("button").count()>1);
  assert(await pager.locator("button").first().evaluate(n=>n.getBoundingClientRect().height>=36));
  assert(await page.locator("[data-slm-r3-end-question]").isVisible());
  assert.equal(await page.locator("[data-cd01-bank-review]:visible").count(),0);
 }
 assert.deepEqual(errors,[])}finally{await ctx.close()}}
}finally{await browser.close()}})().catch(e=>{console.error(e.stack||e);process.exitCode=1});