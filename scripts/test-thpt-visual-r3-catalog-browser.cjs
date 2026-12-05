"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),{chromium,webkit}=require("playwright");
const engine=process.env.SLM_R3_ENGINE||"chromium",base=new URL(process.env.SLM_R3_BASE||"http://127.0.0.1:8765/");
assert(["chromium","webkit"].includes(engine)&&base.hostname==="127.0.0.1");
const ownerUI=process.env.SLM_R3_SCOPE==="owner-ui",catalogLayout=process.env.SLM_R3_SCOPE==="catalog-layout";
const routes=[["",2],["home/",6],["sgk/",9],["chuyen-de/",22],["thu-vien/",3],["math-lab/",25],["sgk/chuong-iii/",2],["sgk/lop-11/chuong-i/",4],["sgk/lop-12/chuong-v/",7],["thu-vien/bai-mau-tieu-bieu/",2],["thu-vien/tu-luan/",22]];
(async()=>{const browser=await ({chromium,webkit}[engine]).launch({headless:true});try{
for(const width of [390,820,1440]){const ctx=await browser.newContext({viewport:{width,height:900}});await ctx.route("**/*",r=>{const u=new URL(r.request().url());if(u.origin===base.origin)return r.continue();const prefix="/npm/mathjax@3/es5/";if(u.origin==="https://cdn.jsdelivr.net"&&u.pathname.startsWith(prefix)){const rel=u.pathname.slice(prefix.length);if(/^[A-Za-z0-9_./-]+$/.test(rel)&&!rel.split("/").includes("..")){const file=path.resolve("node_modules/mathjax/es5",rel);if(fs.existsSync(file)&&fs.statSync(file).isFile())return r.fulfill({path:file})}}return r.abort()});const page=await ctx.newPage(),errors=[];page.on("pageerror",e=>{errors.push(e.message);if(catalogLayout||process.env.SLM_R3_SCOPE==="exercise-shell")console.error("PAGEERROR",engine,width,page.url(),e.stack||e.message)});if(catalogLayout)page.on("requestfailed",q=>console.error("REQUESTFAILED",engine,width,page.url(),q.url(),q.failure()?.errorText));
try{
 if(process.env.SLM_R3_SCOPE==="exercise-shell"){
  const files=fs.readdirSync("site/thpt-preview",{recursive:true}).map(x=>x.replaceAll("\\","/")).filter(x=>/^(?:sgk\/(?:lop-1[12]\/)?chuong-[ivx]+\/(?:luyen-tap|tu-kiem-tra-chuong)|chuyen-de\/cd(?:0[1-9]|1[0-9]|2[0-2])\/(?:luyen-tap|tu-kiem-tra))\/index\.html$/.test(x)).map(x=>x.replace(/index\.html$/,""));
  assert.equal(files.filter(x=>x.startsWith("sgk/")).length,48);assert.equal(files.filter(x=>x.startsWith("chuyen-de/")).length,44);
  const reps=["sgk/chuong-i/","sgk/chuong-iii/","sgk/chuong-iv/","sgk/lop-11/chuong-i/","sgk/lop-12/chuong-i/","sgk/lop-12/chuong-v/","chuyen-de/cd01/","chuyen-de/cd02/","chuyen-de/cd08/","chuyen-de/cd12/","chuyen-de/cd18/","chuyen-de/cd22/"].flatMap(p=>[p+"luyen-tap/",p+(p.startsWith("sgk/")?"tu-kiem-tra-chuong/":"tu-kiem-tra/")]);
  const selected=engine==="chromium"&&width===820?files:reps;
  for(const route of selected){
   assert((await page.goto(new URL("thpt-preview/"+route,base).href,{waitUntil:"domcontentloaded"}))?.ok(),route);
   const practice=route.endsWith("luyen-tap/"),sg=route.startsWith("sgk/");
   const title=page.locator("[data-slm-r3-exercise-title]"),nav=page.locator("[data-slm-r3-exercise-nav]"),surface=page.locator(practice?"[data-slm-practice-hub]":"[data-slm-r3-end-surface]");
   await title.waitFor({state:"visible"});await surface.waitFor({state:"visible"});
   const raw=await page.locator("#slm-sgk-public-bank,#slm-cd01-public-bank,#slm-topic-public-bank").evaluate(n=>{const r=JSON.parse(n.textContent);return {written:Object.values(r.items||{}).filter(q=>q.exercise_type==="WRITTEN").length+Object.keys(r.written_records||{}).length,writtenIds:[...Object.values(r.items||{}).filter(q=>q.exercise_type==="WRITTEN").map(q=>q.item_id),...Object.keys(r.written_records||{})]}});
   const separate=await page.locator("#slm-r3-practice-written-links").count()?await page.locator("#slm-r3-practice-written-links").evaluate(n=>JSON.parse(n.textContent)):[],writtenCount=raw.written+separate.reduce((a,b)=>a+b.count,0);
   const scope=sg?"Chương "+route.match(/chuong-([ivx]+)/)[1].toUpperCase():"CĐ"+route.match(/cd(\d\d)/)[1];
   assert.equal(await title.textContent(),(practice?"Luyện tập":"Tự kiểm tra")+" · "+scope,route);
   for(const theme of ["default","slate"]){
    await page.locator("body").evaluate((n,t)=>n.setAttribute("data-md-color-scheme",t),theme);
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
    const g=await page.evaluate(({practice})=>{const a=document.querySelector("[data-slm-r3-exercise-page]"),h=a.querySelector("[data-slm-r3-exercise-title]"),nav=a.querySelector("[data-slm-r3-exercise-nav]"),surface=a.querySelector(practice?"[data-slm-practice-hub]":"[data-slm-r3-end-surface]"),r=n=>n.getBoundingClientRect(),shown=n=>n.getClientRects().length>0&&r(n).height>0;
     const rect=n=>{const b=r(n);return {x:b.x,y:b.y,w:b.width,h:b.height,right:b.right,bottom:b.bottom}};
     const cards=[...surface.querySelectorAll("[data-slm-practice-tile]")].map(c=>{const b=c.querySelector("button"),head=c.querySelector(".slm-r3-tile-head"),cs=getComputedStyle(c);return {...rect(c),button:rect(b),padding:cs.paddingTop,radius:cs.borderRadius,head:rect(head),overflow:c.scrollWidth>c.clientWidth+2}});
     const written=a.querySelector("[data-slm-r3-written-entry]"),pager=surface.querySelector("[data-slm-r3-end-pager]"),question=surface.querySelector("[data-slm-r3-end-question]"),actions=surface.querySelector("[data-slm-r3-end-actions]"),submit=actions&&[...actions.querySelectorAll("button")].find(n=>n.textContent.trim()==="Nộp bài");
     return {headings:[...a.querySelectorAll("h1")].filter(shown).map(n=>n.textContent.trim()),title:rect(h),nav:rect(nav),navChildren:[...nav.children].map(n=>({text:n.textContent.trim(),height:r(n).height,href:n.getAttribute("href"),disabled:n.getAttribute("aria-disabled")})),surface:rect(surface),eyebrows:[...a.querySelectorAll(".thpt-r4-eyebrow")].filter(shown).length,legacy:[...a.querySelectorAll("[data-slm-r3-exercise-legacy]")].filter(shown).length,overflow:document.documentElement.scrollWidth>innerWidth+2,cards,written:written?{...rect(written),count:Number(written.dataset.slmR3WrittenCount),title:written.querySelector("h3").textContent}:null,end:pager&&question&&actions&&submit?{pager:rect(pager),question:rect(question),actions:rect(actions),submit:rect(submit),steps:[...actions.querySelectorAll("[data-slm-r3-end-step]")].map(rect),border:getComputedStyle(surface).borderTopWidth,padding:getComputedStyle(surface).paddingTop,questions:surface.querySelectorAll("[data-slm-r3-end-question]").length,badges:question.querySelectorAll("[data-slm-r3-answer-badge]").length,options:question.querySelectorAll("[data-slm-answer-layout]>label").length}:null}
    },{practice});
    const msg=JSON.stringify({engine,width,route,theme,g});
    assert(g.headings.length===1&&g.eyebrows===0&&g.legacy===0&&!g.overflow&&g.title.bottom<=g.nav.y+1&&g.nav.bottom<=g.surface.y+1&&g.navChildren.length===(practice?4:3)&&g.navChildren.every(n=>n.height>=41.5&&(n.href||n.disabled==="true")),msg);
    if(practice){
     assert(g.cards.length>=1,msg);
     const expectedWidth=(g.surface.w-(width>760?14:0))/(width>760?2:1);
     for(const c of g.cards)assert(Math.abs(c.w-expectedWidth)<2&&c.padding==="16px"&&c.radius==="10px"&&!c.overflow&&Math.abs(c.button.h-42)<2&&Math.abs(c.right-c.button.right-17)<2,msg);
     if(writtenCount){assert(g.written&&g.written.count===writtenCount&&g.written.title==="Bài tự luận "+scope&&Math.abs(g.written.w-g.surface.w)<3&&g.written.y>=g.surface.bottom-1,msg)}else assert(!g.written,msg);
    }else{
     assert(g.end&&g.end.questions===1&&g.end.border==="0px"&&g.end.padding==="0px"&&g.end.pager.bottom<=g.end.question.y+1&&g.end.question.bottom<=g.end.actions.y+1&&g.end.steps.length===2&&g.end.submit.y>=Math.max(...g.end.steps.map(n=>n.bottom))-1&&g.end.badges===g.end.options,msg);
    }
   }
   if(reps.includes(route)){
    const before=await page.evaluate(()=>localStorage.getItem(window.RoadmapLearnerEvidence.storageKey));
    if(practice){
     const first=surface.locator("[data-slm-practice-tile] button").first();await first.click();const dialog=page.locator("dialog[open]");await dialog.waitFor({state:"visible"});await dialog.locator("[data-thpt-canonical-item]").first().waitFor({state:"visible"});await dialog.locator("[data-thpt-modal-close]").click();await dialog.waitFor({state:"hidden"});assert(await first.evaluate(n=>document.activeElement===n),route+" focus");
     if(raw.written){const b=page.locator("[data-slm-r3-written-open]");await b.click();await dialog.waitFor({state:"visible"});const item=dialog.locator("[data-thpt-canonical-item]").first();await item.waitFor({state:"visible"});assert(raw.writtenIds.includes(await item.getAttribute("data-thpt-canonical-item")),route+" canonical Written");if(engine==="chromium"&&width===820){const buttons=dialog.locator(".thpt-r4-modal-question-nav button");assert.equal(await buttons.count(),raw.writtenIds.length,route+" Written count");const ids=[];for(let i=0;i<raw.writtenIds.length;i++){await buttons.nth(i).click();ids.push(await item.getAttribute("data-thpt-canonical-item"));}assert.deepEqual(ids.sort(),[...raw.writtenIds].sort(),route+" exact Written set");}await dialog.locator("[data-thpt-modal-close]").click();await dialog.waitFor({state:"hidden"});}
    }else{
     const q=surface.locator("[data-slm-r3-end-question]"),labels=q.locator("[data-slm-answer-layout]>label");
     if(await labels.count()){await labels.first().click();assert(await labels.first().locator("input").evaluate(n=>n.checked));const pager=surface.locator("[data-slm-r3-end-pager]>button");await pager.nth(1).click();await pager.first().click();assert(await labels.first().locator("input").evaluate(n=>n.checked),route+" response retained");}
     await surface.locator("[data-slm-r3-end-actions]>button").filter({hasText:/^Nộp bài$/}).click();assert.equal(await surface.locator("[data-cd01-bank-review]:visible").count(),0,route+" no early review");
    }
    assert.equal(await page.evaluate(()=>localStorage.getItem(window.RoadmapLearnerEvidence.storageKey)),before,route+" no evidence write");
   }
  }
  // Supplementary public routes have distinct activity/station navigation,
  // but must use the same page/title, tile and END surface presentation.
  const suppRoutes=["sgk/lop-11/bo-sung/luyen-tap-trai-nghiem/","sgk/lop-11/bo-sung/luyen-tap-on-tap-cuoi-nam/","sgk/lop-11/bo-sung/tu-kiem-tra-trai-nghiem/","sgk/lop-11/bo-sung/tu-kiem-tra/","sgk/lop-12/bo-sung/luyen-tap-trai-nghiem/","sgk/lop-12/bo-sung/tu-kiem-tra-trai-nghiem/","sgk/lop-12/on-tap-cuoi-nam/luyen-tap/","sgk/lop-12/on-tap-cuoi-nam/tu-kiem-tra/"];
  for(const route of suppRoutes){
   assert((await page.goto(new URL("thpt-preview/"+route,base).href,{waitUntil:"domcontentloaded"}))?.ok(),route);
   const practice=route.includes("/luyen-tap"),title=page.locator("[data-slm-r3-exercise-title]"),surface=page.locator(practice?"[data-slm-r3-supp-grid]:visible":"[data-slm-r3-end-surface]").first();
   await title.waitFor({state:"visible"});await surface.waitFor({state:"visible"});
   for(const theme of ["default","slate"]){
    await page.locator("body").evaluate((n,t)=>n.setAttribute("data-md-color-scheme",t),theme);
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
    const g=await page.evaluate(practice=>{
     const a=document.querySelector("[data-slm-r3-supplement]"),title=a.querySelector("[data-slm-r3-exercise-title]"),nav=a.querySelector("[data-slm-r3-exercise-nav]"),shown=n=>n.getClientRects().length&&n.getBoundingClientRect().height>0,r=n=>n.getBoundingClientRect();
     const grids=[...a.querySelectorAll("[data-slm-r3-supp-grid]")].filter(shown);
     const cards=grids.flatMap(grid=>[...grid.querySelectorAll("[data-slm-practice-tile]")].filter(shown).map(c=>{const b=c.querySelector("button"),cs=getComputedStyle(c);return {w:r(c).width,grid:r(grid).width,written:c.hasAttribute("data-slm-r3-supp-written"),button:r(b).height,padding:cs.paddingTop,right:r(c).right-r(b).right,overflow:c.scrollWidth>c.clientWidth+2}}));
     const end=a.querySelector("[data-slm-r3-end-surface]"),pager=end?.querySelector("[data-slm-r3-end-pager]"),question=end?.querySelector("[data-slm-r3-end-question]"),actions=end?.querySelector("[data-slm-r3-end-actions]"),submit=actions&&[...actions.querySelectorAll("button")].find(b=>b.textContent.trim()==="Nộp bài");
     return {title:title.textContent,headingBottom:r(title).bottom,navTop:r(nav).top,navBottom:r(nav).bottom,navLinks:[...nav.children].map(n=>({height:r(n).height,href:n.href})),headings:[...a.querySelectorAll("h1")].filter(shown).length,eyebrows:[...a.querySelectorAll(".thpt-r4-eyebrow")].filter(shown).length,overflow:document.documentElement.scrollWidth>innerWidth+2,cards,grids:grids.length,end:end&&pager&&question&&actions&&submit?{border:getComputedStyle(end).borderTopWidth,pagerTop:r(pager).top,pagerBottom:r(pager).bottom,questionTop:r(question).top,questionBottom:r(question).bottom,actionsTop:r(actions).top,submitY:r(submit).top,steps:[...actions.querySelectorAll("[data-slm-r3-end-step]")].map(b=>r(b).bottom),badges:question.querySelectorAll("[data-slm-r3-answer-badge]").length,options:question.querySelectorAll("[data-slm-answer-layout]>label").length}:null};
    },practice);
    const msg=JSON.stringify({route,engine,width,theme,g});
    assert(g.headings===1&&g.eyebrows===0&&!g.overflow&&g.headingBottom<=g.navTop+1&&g.navLinks.every(x=>x.href&&x.height>=41.5),msg);
    if(practice){assert(g.grids>0&&g.cards.length>=2,msg);for(const c of g.cards)assert(Math.abs(c.w-(c.written||width<=760?c.grid:(c.grid-14)/2))<2&&c.padding==="16px"&&!c.overflow&&Math.abs(c.button-42)<2&&Math.abs(c.right-17)<2,msg);}
    else assert(g.end&&g.end.border==="0px"&&g.navBottom<=g.end.pagerTop+1&&g.end.pagerBottom<=g.end.questionTop+1&&g.end.questionBottom<=g.end.actionsTop+1&&g.end.steps.length===2&&g.end.submitY>=Math.max(...g.end.steps)-1&&g.end.badges===g.end.options,msg);
   }
   if(engine==="chromium"&&width===820){
    const before=await page.evaluate(()=>localStorage.getItem(window.RoadmapLearnerEvidence.storageKey));
    if(practice){
     const first=surface.locator("[data-slm-practice-tile] button").first();await first.click();const dialog=page.locator("dialog[open]");await dialog.waitFor({state:"visible"});
     await dialog.locator("[data-thpt-canonical-item]:visible,[data-canonical-item]:visible").first().waitFor({state:"visible"});
     await page.keyboard.press("Escape");await dialog.waitFor({state:"hidden"});
     const written=surface.locator("[data-slm-r3-supp-written] button").first();if(await written.count()){await written.click();await dialog.waitFor({state:"visible"});await page.keyboard.press("Escape");await dialog.waitFor({state:"hidden"});}
    }else{
     const q=surface.locator("[data-slm-r3-end-question]"),labels=q.locator("[data-slm-answer-layout]>label"),pager=surface.locator("[data-slm-r3-end-pager]>button");
     if(await labels.count()){await labels.first().click();assert(await labels.first().locator("input").evaluate(n=>n.checked));await pager.nth(1).click();await pager.first().click();assert(await labels.first().locator("input").evaluate(n=>n.checked),route+" response retained");}
     await surface.locator("[data-slm-r3-end-actions]>button").filter({hasText:/^Nộp bài$/}).click();assert.equal(await surface.locator("[data-cd01-bank-review]:visible,.g12-ye-reveal:visible").count(),0,route+" no premature review");
    }
    assert.equal(await page.evaluate(()=>localStorage.getItem(window.RoadmapLearnerEvidence.storageKey)),before,route+" no evidence write");
   }
  }
  console.log("PASS R3 supplementary exercise surfaces "+engine+" "+width+" routes="+suppRoutes.length);
  assert.deepEqual(errors,[]);console.log("PASS R3 complete exercise page "+engine+" "+width+" routes="+selected.length);continue;
 }
 if(process.env.SLM_R3_SCOPE==="lesson-header"){
  const files=fs.readdirSync("site/thpt-preview",{recursive:true}).map(x=>x.replaceAll("\\\\","/")).filter(x=>/^(?:sgk\/(?:lop-1[12]\/)?chuong-[ivx]+\/bai-\d+|chuyen-de\/cd\d{2}\/kien-thuc)\/index\.html$/.test(x)).map(x=>x.replace(/index\.html$/,""));
  assert.equal(files.filter(x=>x.startsWith("sgk/")).length,79);assert.equal(files.filter(x=>x.startsWith("chuyen-de/")).length,22);
  const reps=["sgk/chuong-i/bai-1/","sgk/chuong-iii/bai-5/","sgk/lop-11/chuong-i/bai-1/","sgk/lop-12/chuong-i/bai-1/","chuyen-de/cd01/kien-thuc/","chuyen-de/cd02/kien-thuc/","chuyen-de/cd08/kien-thuc/","chuyen-de/cd12/kien-thuc/","chuyen-de/cd16/kien-thuc/","chuyen-de/cd22/kien-thuc/"];
  const selected=engine==="chromium"&&width===820?files:reps;
  for(const route of selected){
   assert((await page.goto(new URL("thpt-preview/"+route,base).href,{waitUntil:"domcontentloaded"}))?.ok(),route);
   const title=page.locator("[data-slm-r3-lesson-title]"),rail=page.locator('[data-slm-r3-tab-rail="primary"]:visible').first();
   await title.waitFor({state:"visible"});await rail.waitFor({state:"visible"});
   await rail.locator(":scope > [data-slm-r3-lesson-tab]").first().waitFor({state:"visible"});
   for(const theme of ["default","slate"]){
    await page.locator("body").evaluate((n,t)=>n.setAttribute("data-md-color-scheme",t),theme);
    const g=await page.evaluate(()=>{const a=document.querySelector("[data-slm-r3-lesson-header]"),h=a.querySelector("[data-slm-r3-lesson-title]"),nav=a.querySelector("nav[data-sgk-lesson-nav],.topic01-release-nav nav.thpt-sgk-lesson-nav,.topic-w1-release-nav nav.thpt-sgk-lesson-nav"),back=a.querySelector("[data-slm-r3-lesson-back]"),rails=[...a.querySelectorAll("[data-slm-r3-tab-rail]")].filter(n=>n.getClientRects().length&&n.getBoundingClientRect().height>0),rr=n=>n.getBoundingClientRect();return {head:h.textContent.trim(),titleTop:rr(h).top,titleBottom:rr(h).bottom,navTop:rr(nav).top,navBottom:rr(nav).bottom,backTop:rr(back).top,backBottom:rr(back).bottom,backText:back.textContent.trim(),backPath:new URL(back.querySelector("a").href).pathname,headingFont:getComputedStyle(h).fontSize,headings:[...a.querySelectorAll(":scope > h1")].filter(n=>n.getClientRects().length).map(n=>n.textContent.trim()),eyebrows:[...nav.closest(".thpt-r4-screen").querySelectorAll(":scope > .thpt-r4-eyebrow")].filter(n=>n.getClientRects().length).length,nav:[...nav.children].map(n=>({height:rr(n).height,font:getComputedStyle(n).fontSize})),rails:rails.map(n=>({type:n.dataset.slmR3TabRail,top:rr(n).top,height:rr(n).height,padding:getComputedStyle(n).paddingTop,gap:getComputedStyle(n).columnGap,controls:[...n.children].filter(x=>x.matches("label,button")).map(x=>({height:rr(x).height,font:getComputedStyle(x).fontSize,padding:getComputedStyle(x).paddingTop,whiteSpace:getComputedStyle(x).whiteSpace,marked:!!x.dataset.slmR3LessonTab}))}))};});
    const sg=route.startsWith("sgk/"),expectedBack="/thpt-preview/"+(sg?route.replace(/bai-\d+\/$/,""):"chuyen-de/");
    assert(g.headings.length===1&&g.eyebrows===0&&g.titleBottom<=g.navTop+1&&g.navBottom<=g.backTop+1&&g.backBottom<=g.rails[0].top+1&&g.nav.length===4&&g.nav.every(n=>n.height>=41.5)&&g.backPath===expectedBack&&g.backText===(sg?"← Tổng quan chương":"← Tổng quan các Chuyên đề")&&g.rails.length>0&&g.rails.every(n=>n.padding==="4px"&&n.gap==="4px"&&Math.abs(n.height-50)<=1&&n.controls.every(c=>c.marked&&Math.abs(c.height-42)<=.5&&c.font===(n.type==="secondary"?"12px":"13px")&&c.padding==="9px"&&c.whiteSpace==="nowrap")),JSON.stringify({engine,width,route,theme,g}));
   }
   if(reps.includes(route)){const tabs=rail.locator(":scope > label,:scope > button");if(await tabs.count()>1){await tabs.nth(1).click();assert(await tabs.nth(1).evaluate(n=>n.matches("button")?n.getAttribute("aria-selected")==="true":document.getElementById(n.htmlFor)?.checked),route);}}
  }
  assert.deepEqual(errors,[]);console.log("PASS R3 supplement R3 header/42px rail "+engine+" "+width+" routes="+selected.length);continue;
 }
 if(catalogLayout){
  const goto=async route=>{assert((await page.goto(new URL("thpt-preview/"+route,base).href,{waitUntil:"domcontentloaded"}))?.ok(),route);await page.locator("[data-slm-r3-catalog-card]:visible").first().waitFor()};
  const cards=page.locator("[data-slm-r3-catalog-card]:visible"),columns=width<=760?1:2;
  const inspect=async(locator,route,{dense=false}={})=>{
   const geo=await locator.evaluateAll(ns=>ns.map(n=>{
    const r=n.getBoundingClientRect(),s=getComputedStyle(n),head=n.querySelector(".slm-r3-catalog-head").getBoundingClientRect(),num=n.querySelector(".slm-r3-catalog-num").getBoundingClientRect(),copy=n.querySelector(".slm-r3-catalog-copy").getBoundingClientRect(),foot=n.querySelector(".slm-r3-catalog-foot").getBoundingClientRect(),cta=n.querySelector(".slm-r3-catalog-cta").getBoundingClientRect();
    const left=r.left+parseFloat(s.borderLeftWidth)+parseFloat(s.paddingLeft),right=r.right-parseFloat(s.borderRightWidth)-parseFloat(s.paddingRight),bottom=r.bottom-parseFloat(s.borderBottomWidth)-parseFloat(s.paddingBottom);
    return {id:n.dataset.thptTopic||n.dataset.thptChapter||n.href,label:n.querySelector(".slm-r3-catalog-copy strong").textContent.trim(),href:n.href,left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height,headLeft:head.left-left,headRight:right-head.right,numLeft:num.left-left,copyGap:copy.left-num.right,footLeft:foot.left-left,footRight:right-foot.right,ctaRight:right-cta.right,ctaBottom:bottom-cta.bottom,ctaHeight:cta.height,scroll:n.scrollWidth,client:n.clientWidth,textAlign:s.textAlign};
   }));
   assert(geo.length>0,route);
   for(const g of geo){assert(g.label&&g.textAlign==="left"&&g.ctaHeight>=42&&g.scroll<=g.client+2&&[g.headLeft,g.headRight,g.numLeft,g.footLeft,g.footRight,g.ctaRight,g.ctaBottom].every(v=>Math.abs(v)<=2)&&g.copyGap>=0,JSON.stringify({route,width,g}));const u=new URL(g.href);assert.equal(u.origin,base.origin);assert(fs.existsSync(path.join("site",decodeURIComponent(u.pathname).replace(/^\//,""),u.pathname.endsWith("/")?"index.html":"")),g.href)}
   if(dense){
    // DOM order must be visual row-major order; no vacant grid slots,
    // nesting, overlapping cards, or inconsistent gaps at group boundaries.
    const first=geo[0],gap=14;
    for(let i=0;i<geo.length;i++){const g=geo[i],column=i%columns,row=Math.floor(i/columns),prior=row?geo[i-columns]:null;
     assert(Math.abs(g.width-first.width)<=2&&Math.abs(g.left-(first.left+column*(first.width+gap)))<=2,JSON.stringify({route,width,i,g,first}));
     if(column)assert(Math.abs(g.top-geo[i-1].top)<=2&&Math.abs(g.bottom-geo[i-1].bottom)<=2,JSON.stringify({route,width,i,g,previous:geo[i-1]}));
     if(prior)assert(Math.abs(g.top-prior.bottom-gap)<=2,JSON.stringify({route,width,i,g,prior}));
    }
   }
   return geo;
  };
  const themes=async fn=>{for(const theme of ["default","slate"]){await page.locator("body").evaluate((n,t)=>n.setAttribute("data-md-color-scheme",t),theme);await fn(theme)}};
  await goto("chuyen-de/");
  const direct=page.locator("[data-slm-r3-topic-list] > [data-slm-r3-catalog-card]:visible");
  assert.equal(await direct.count(),22);assert.equal(await page.locator("[data-slm-r3-topic-list] details").count(),0);
  await themes(async()=>{const g=await inspect(direct,"Topic all",{dense:true});assert.deepEqual(g.map(x=>Number(x.id)),Array.from({length:22},(_,i)=>i+1));});
  const topicSearch=page.locator("[data-thpt-filter-input=topic]");
  await topicSearch.fill("phương trình");const matched=await inspect(direct,"Topic multi-result",{dense:true});assert(matched.length>1&&matched.length<22);
  await topicSearch.fill("chuyên đề 18");assert.equal(await direct.count(),1);assert.equal((await inspect(direct,"Topic exact",{dense:true}))[0].id,"18");
  await topicSearch.fill("zzzzzz");assert.equal(await direct.count(),0);await topicSearch.fill("");assert.equal(await direct.count(),22);await inspect(direct,"Topic restored",{dense:true});
  await goto("sgk/");const chapterRoutes=[];
  for(const [grade,count] of [[10,9],[11,9],[12,6]]){
   const tab=page.getByRole("tab",{name:"Lớp "+grade,exact:true});await tab.click();assert.equal(await tab.getAttribute("aria-selected"),"true");assert.equal(await cards.count(),count);
   await themes(async theme=>{const g=await inspect(cards,"SGK "+grade,{dense:true});assert.deepEqual(g.map(x=>Number(x.id)),Array.from({length:count},(_,i)=>i+1));if(theme==="default")chapterRoutes.push(...g.map(x=>new URL(x.href).pathname.replace(/^\/thpt-preview\//,"")))});
  }
  assert.equal(new Set(chapterRoutes).size,24);
  const sgkSearch=page.locator("[data-thpt-filter-input=chapter]");await sgkSearch.fill("lớp 12 bài 14");assert.equal(await cards.count(),1);assert.equal(await cards.first().getAttribute("data-thpt-lesson"),"14");await inspect(cards,"SGK lesson search",{dense:true});await sgkSearch.fill("");assert.equal(await cards.count(),6);await inspect(cards,"SGK restored",{dense:true});
  // Every chapter catalog once at the problematic tablet/desktop layout;
  // representative chapter catalogs in all other profiles. No lesson content QA.
  const chapters=engine==="chromium"&&width===820?chapterRoutes:["sgk/chuong-i/","sgk/lop-11/chuong-i/","sgk/lop-12/chuong-v/"];
  for(const route of chapters){await goto(route);await themes(()=>inspect(cards,route,{dense:true}));}
  // The CSS component is shared with these catalog surfaces. Check CTA geometry
  // only, retaining previous unrelated content and browser PASS.
  for(const route of ["","home/","thu-vien/","thu-vien/tu-luan/","thu-vien/bai-mau-tieu-bieu/","math-lab/"]){await goto(route);await themes(()=>inspect(cards,route));}
  assert.deepEqual(errors,[]);console.log("PASS catalog row-major, shared CTA, search and 24 chapter links "+engine+" "+width+" chapter catalogs="+chapters.length);continue;
 }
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