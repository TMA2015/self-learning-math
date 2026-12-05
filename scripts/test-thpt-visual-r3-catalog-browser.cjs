"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),{chromium,webkit}=require("playwright");
const engine=process.env.SLM_R3_ENGINE||"chromium",base=new URL(process.env.SLM_R3_BASE||"http://127.0.0.1:8765/");
assert(["chromium","webkit"].includes(engine)&&base.hostname==="127.0.0.1");
const ownerUI=process.env.SLM_R3_SCOPE==="owner-ui";
const routes=[["",2],["home/",6],["sgk/",9],["chuyen-de/",22],["thu-vien/",3],["math-lab/",25],["sgk/chuong-iii/",2],["sgk/lop-11/chuong-i/",4],["sgk/lop-12/chuong-v/",7],["thu-vien/bai-mau-tieu-bieu/",2],["thu-vien/tu-luan/",22]];
(async()=>{const browser=await ({chromium,webkit}[engine]).launch({headless:true});try{
for(const width of [390,820,1440]){const ctx=await browser.newContext({viewport:{width,height:900}});await ctx.route("**/*",r=>new URL(r.request().url()).hostname===base.hostname?r.continue():r.abort());const page=await ctx.newPage(),errors=[];page.on("pageerror",e=>errors.push(e.message));
try{
 if(ownerUI){
  const goto=async route=>assert((await page.goto(new URL("thpt-preview/"+route,base).href,{waitUntil:"domcontentloaded"}))?.ok(),route);
  const checkLauncher=async(route,theme)=>{
   const launcher=page.locator("[data-thpt-r4-launcher]");await launcher.waitFor({state:"visible"});assert.equal(await launcher.count(),1);
   const geometry=await launcher.evaluate(n=>{const r=n.getBoundingClientRect(),s=getComputedStyle(n),header=n.closest(".md-header").getBoundingClientRect(),siblings=[...n.parentElement.children].filter(x=>x!==n&&getComputedStyle(x).display!=="none"&&x.getBoundingClientRect().width>0).map(x=>({name:x.className,rect:x.getBoundingClientRect().toJSON()}));return {text:n.querySelector(".roadmap-topic-launcher__count").textContent,color:s.color,bg:s.backgroundColor,w:r.width,h:r.height,left:r.left,right:r.right,top:r.top,bottom:r.bottom,header:header.toJSON(),overlap:siblings.filter(x=>x.rect.left<r.right-2&&x.rect.right>r.left+2&&x.rect.top<r.bottom-2&&x.rect.bottom>r.top+2)}});
   assert(geometry.text==="6 + 1"&&geometry.color!=="rgb(255, 255, 255)"&&geometry.color!==geometry.bg&&geometry.w>=44&&geometry.h>=42&&geometry.left>=0&&geometry.right<=width+1&&geometry.top>=geometry.header.top-1&&geometry.bottom<=geometry.header.bottom+1&&geometry.overlap.length===0,JSON.stringify({route,theme,width,geometry}));
   assert(await page.locator("[data-roadmap-topic-launcher]").isHidden());
   await launcher.click();const dialog=page.locator("[data-thpt-r4-shortcut-dialog]");await dialog.waitFor({state:"visible"});
   const links=await dialog.locator('nav[aria-label="Sáu lối tắt chính Toán THPT"] a').evaluateAll(ns=>ns.map(n=>[n.textContent.trim(),new URL(n.href).pathname]));
   assert.deepEqual(links,[["Trang chủ THPT","/thpt-preview/home/"],["Tiến độ học tập","/thpt-preview/tien-do/"],["Học theo SGK","/thpt-preview/sgk/"],["Chuyên đề","/thpt-preview/chuyen-de/"],["Thư viện bài tập","/thpt-preview/thu-vien/"],["Math Lab · 25 mô hình tương tác","/thpt-preview/math-lab/"]]);
   assert.equal(await dialog.locator("[data-math-program-cover-link]").evaluate(n=>new URL(n.href).pathname),"/");
   await dialog.getByRole("button",{name:/Đóng/}).click();await dialog.waitFor({state:"hidden"});
  };
  const checkHeading=async(n,theme,route)=>{
   await n.waitFor({state:"visible"});const g=await n.evaluate(x=>{const s=getComputedStyle(x),p=getComputedStyle(x.parentElement);const rules=[];for(const sheet of document.styleSheets){try{for(const rule of sheet.cssRules){const visit=r=>{if(r.selectorText&&x.matches(r.selectorText)&&r.style&&(r.style.background||r.style.backgroundImage||r.style.border||r.style.borderLeft))rules.push([r.selectorText,r.style.cssText.slice(0,450)]);if(r.cssRules&&(!r.conditionText||matchMedia(r.conditionText).matches))for(const child of r.cssRules)visit(child)};visit(rule)}}catch(e){}}return {bodyClass:document.body.className,shell:document.body.dataset.slmR3Shell,style:x.getAttribute("style"),rules,tag:x.tagName,id:x.id,classes:x.className,parentClasses:x.parentElement.className,bg:s.backgroundImage,edge:s.borderLeftColor,border:s.borderLeftWidth,size:parseFloat(s.fontSize),parent:parseFloat(p.fontSize),width:x.clientWidth,scroll:x.scrollWidth}});
   assert(g.bg.includes(theme==="slate"?"rgb(40, 59, 97)":"rgb(240, 245, 255)")&&g.edge==="rgb(52, 91, 210)"&&g.border==="4px"&&g.size<=g.parent*1.06+.1&&g.width+2>=g.scroll,JSON.stringify({route,theme,width,g}));
  };
  await goto("chuyen-de/");const cards=page.locator("[data-slm-r3-topic-list] [data-slm-r3-catalog-card]:visible");await cards.first().waitFor();assert.equal(await cards.count(),22);
  for(const theme of ["default","slate"]){await page.locator("body").evaluate((n,t)=>n.setAttribute("data-md-color-scheme",t),theme);
   const geometry=await cards.evaluateAll(ns=>ns.map(n=>{const c=n.getBoundingClientRect(),b=n.querySelector(".slm-r3-catalog-cta").getBoundingClientRect(),s=getComputedStyle(n),foot=n.querySelector(".slm-r3-catalog-foot").getBoundingClientRect();return {id:n.dataset.thptTopic,right:c.right-parseFloat(s.borderRightWidth)-parseFloat(s.paddingRight)-b.right,bottom:c.bottom-parseFloat(s.borderBottomWidth)-parseFloat(s.paddingBottom)-b.bottom,foot:Math.abs(foot.right-b.right),h:b.height}}));
   assert(geometry.every(x=>Math.abs(x.right)<=2&&Math.abs(x.bottom)<=2&&x.foot<=2&&x.h>=42),JSON.stringify({width,theme,geometry}));
   await checkLauncher("chuyen-de/",theme);
  }
  const filter=page.locator("[data-thpt-filter-input=topic]");await filter.fill("chuyên đề 18");assert.equal(await cards.count(),1);await filter.fill("");assert.equal(await cards.count(),22);
  for(const route of ["chuyen-de/cd01/kien-thuc/","chuyen-de/cd02/kien-thuc/","chuyen-de/cd08/kien-thuc/","chuyen-de/cd12/kien-thuc/","chuyen-de/cd18/kien-thuc/","chuyen-de/cd22/kien-thuc/"]){
   await goto(route);const rail=page.locator(".thpt-r4-knowledge-modules");await rail.waitFor({state:"visible"});const module=page.locator(".thpt-r4-knowledge-module-panel:visible");
   const h=module.locator(":scope > h2");await h.waitFor({state:"visible"});
   const sub=module.locator(":scope > h3:visible,.thpt-r4-knowledge-content-panel:visible > h3:visible");
   for(const theme of ["default","slate"]){await page.locator("body").evaluate((n,t)=>n.setAttribute("data-md-color-scheme",t),theme);await checkHeading(h,theme,route);if(await sub.count())await checkHeading(sub.first(),theme,route);if(route.includes("cd01"))await checkLauncher(route,theme);}
   if(await rail.locator("button").count()>1){await rail.locator("button").last().click();await checkHeading(page.locator(".thpt-r4-knowledge-module-panel:visible > h2"),"slate",route)}
  }
  for(const route of ["sgk/chuong-i/bai-1/","sgk/lop-11/chuong-i/bai-1/","sgk/lop-12/chuong-v/bai-14/"]){
   await goto(route);const h2=page.locator(".tabbed-block:visible > h2.thpt-g10-section-heading:visible").first(),h3=page.locator(".tabbed-block:visible > h3:visible").first();
   for(const theme of ["default","slate"]){await page.locator("body").evaluate((n,t)=>n.setAttribute("data-md-color-scheme",t),theme);await checkHeading(h2,theme,route);await checkHeading(h3,theme,route);if(route.includes("chuong-i/bai-1")&&!route.includes("lop-11"))await checkLauncher(route,theme)}
  }
  for(const route of ["home/","chuyen-de/cd02/luyen-tap/","chuyen-de/cd02/tu-kiem-tra/","tien-do/"]){await goto(route);for(const theme of ["default","slate"]){await page.locator("body").evaluate((n,t)=>n.setAttribute("data-md-color-scheme",t),theme);await checkLauncher(route,theme)}}
  assert.deepEqual(errors,[]);console.log("PASS owner UI CTA/heading/6+1 "+engine+" "+width);continue;
 }
 for(const [route,min] of routes){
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