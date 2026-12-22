"use strict";
// Current product UI contract: the same real SGK controls across grades,
// Written grade filtering and the compact THCS quick navigation.
// Run on a locally assembled site; disposable browser, no network writes.
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const pw=require("playwright"),engine=process.argv[2],base="http://127.0.0.1:8765/";
assert(["chromium","webkit"].includes(engine),"Explicit browser engine required");
const root=g=>g<=9?"hoc-theo-lop/lop-"+g+"/":g===10?"thpt-preview/sgk/":"thpt-preview/sgk/lop-"+g+"/";
const lesson=g=>root(g)+"chuong-i/bai-1/",practice=g=>root(g)+"chuong-i/luyen-tap/";
const receipts=p=>p.evaluate(()=>Object.keys(JSON.parse(localStorage.getItem("toan-thcs-practice-v1")||"{}").thpt_submission_receipts||{}).length);
const bank=p=>p.locator("#slm-sgk-public-bank").evaluate(n=>JSON.parse(n.textContent));
const visibleCard=p=>p.locator("[data-sgk-first-try][data-slm-public-formative]:visible").first();
// A browser-side promise can outlive Playwright's locator timeout. Give
// each new R5 static-skin page a host-side deadline, including navigation,
// theme switch and locator reads. A hung test must fail, never pass or use
// up the whole release job. The runner cleans up this disposable browser.
async function r5PageDeadline(label,work,timeoutMs=120000){
 console.log("QA_R5_BEGIN",label);
 let phase="start";
 const mark=next=>{phase=next};
 const timer=setTimeout(()=>{console.error("FAIL R5 static-skin deadline",label,phase,timeoutMs+"ms");process.exit(1)},timeoutMs);
 try{await work(mark);console.log("QA_R5_END PASS",label)}
 finally{clearTimeout(timer)}
}
async function revealApplication(page){
 await page.locator("[data-sgk-first-try][data-slm-public-formative]").first().waitFor({state:"attached"});
 if(!await visibleCard(page).count()){
  const tabs=page.locator(".tabbed-set > .tabbed-labels > label:visible");
  for(let i=0;i<await tabs.count();i++){await tabs.nth(i).click();if(await visibleCard(page).count())break}
 }
 const card=visibleCard(page);await card.waitFor();return card;
}
async function controls(card,item){
 return card.evaluate((c,q)=>{
  const button=c.querySelector(".thpt-r4-formative-submit"),actions=[...c.querySelectorAll(".thpt-r4-formative-actions > details > summary,.thpt-r4-formative-actions > a.thpt-r4-remediation-link")],labels=[...c.querySelectorAll("[data-slm-answer-layout]>label")];
  const style=n=>{const s=getComputedStyle(n);return [s.backgroundColor,s.color,s.borderColor,s.borderRadius,s.fontSize,s.fontWeight,s.lineHeight,s.fontFamily,s.paddingTop,s.paddingRight,s.paddingBottom,s.paddingLeft,s.boxSizing,Math.round(n.getBoundingClientRect().height)]};
  return {button:style(button),text:button.textContent,actions:actions.map(style),labels:labels.map(n=>({badge:n.querySelector("[data-slm-r3-answer-badge]")?.textContent||null,id:n.querySelector("input")?.value,type:n.querySelector("input")?.type})),cols:Number(c.querySelector("[data-slm-answer-layout]")?.style.getPropertyValue("--slm-answer-cols")||1),review:c.querySelector(".thpt-r4-remediation-link")?.getAttribute("href")};
 },item)
}
function compareStyle(v){
 assert.equal(v.text,"Nộp đáp án");
 assert(v.actions.length>=2,"Missing solution/remediation controls");
 assert(v.actions.every(a=>JSON.stringify(a)===JSON.stringify(v.actions[0])),"Disclosure/remediation mismatch "+JSON.stringify(v.actions));
 assert.equal(v.actions[0].at(-1),42,"Secondary button height");
 assert([1,2,4].includes(v.cols),"Core/Application choice grid must use 1, 2 or 4 columns");
 assert(v.review,"Remediation destination lost");
}
async function inspectDisclosures(page,card){
 const before=await receipts(page);
 for(const kind of ["hint","solution"]){
  const d=card.locator('details[data-cd01-disclosure="'+kind+'"]');
  if(!await d.count())continue;
  await d.locator("summary").click();
  await d.locator(".thpt-r4-formative-reveal").waitFor();
  assert(await d.evaluate(n=>n.open),"Disclosure not open");
  assert.equal(await receipts(page),before,"Reading disclosure must not write learner evidence");
  await d.locator("summary").click();
 }
}
async function submit(page,card,item){
 const before=await receipts(page);
 assert(item,"Actual canonical public item required");
 if(item.interaction.type==="NUMERIC_INPUT")await card.locator('input[inputmode="decimal"]').fill(String(item.answer_key));
 else{
  const ids=item.interaction.correct_option_ids;
  assert(Array.isArray(ids)&&ids.length>0);
  for(const id of ids){
   const label=card.locator('label:has(input[value="'+id+'"])');await label.click();
   assert(await label.locator("input").isChecked(),"Native choice not selected");
  }
 }
 await card.getByRole("button",{name:"Nộp đáp án",exact:true}).click();
 await card.getByText("Đúng!",{exact:true}).waitFor();
 assert.equal(await receipts(page),before+1,"Exactly one real receipt");
 await card.getByRole("button",{name:"Làm lại",exact:true}).click();
 await card.getByRole("button",{name:"Nộp đáp án",exact:true}).waitFor();
 assert.equal(await receipts(page),before+1,"Retake must not write without submit");
}
(async()=>{
 const browser=await pw[engine].launch({headless:true});
 try{
 for(const width of [390,820,1440]){
  const ctx=await browser.newContext({viewport:{width,height:960},serviceWorkers:"block"});
  await ctx.route("**/*",r=>{const u=new URL(r.request().url());if(u.origin==="http://127.0.0.1:8765")return r.continue();if(u.href.includes("/npm/mathjax@")&&u.pathname.includes("/es5/")){const f=path.resolve("node_modules/mathjax/es5",u.pathname.split("/es5/")[1]);if(fs.existsSync(f))return r.fulfill({path:f})}return r.abort()});
  const p=await ctx.newPage(),errors=[];p.on("pageerror",e=>errors.push({url:p.url(),message:e.message}));
  // Global taxonomy initialization fetches its base and extension in sequence.
  // Complete the real startup contract before navigating away, including
  // after real browser Back and fragment reload. Do not ignore page errors.
  const settled=async()=>{
   const snapshot=await p.evaluate(async()=>{
    const observer=window.RoadmapTaxonomyV2Observer;
    if(!observer)return {installed:false,expected:[...document.scripts].some(s=>s.src.includes("taxonomy-v2-evidence-observer-v1.js"))};
    await observer.ready;
    const d=observer.debugSnapshot();
    return {installed:true,policy_ready:d.policy_ready,policy_error:d.policy_error,extension_error:d.ct09_p1c2_extension_error,extension:Boolean(d.ct09_p1c2_extension)};
   });
   if(snapshot.installed)assert(snapshot.policy_ready&&!snapshot.policy_error&&!snapshot.extension_error&&snapshot.extension,"Taxonomy initialization "+p.url()+" "+JSON.stringify(snapshot));
   else assert(!snapshot.expected,"Missing taxonomy runtime "+p.url());
  };
  const go=async route=>{await settled();assert((await p.goto(base+route,{waitUntil:"domcontentloaded"}))?.ok(),route);await settled();};
  const back=async()=>{await settled();await p.goBack({waitUntil:"domcontentloaded"});await settled();};
  const scheme=async theme=>p.locator("body").evaluate((b,t)=>b.dataset.mdColorScheme=t,theme);
  const fit=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),"Overflow "+p.url());
  // R5 uses the identical ordinary-lesson skin, not an approximation.
  // Check all six theory pages against actual B01 computed CSS, in both themes.
  {
   const routes=["lop-10/bo-sung/ly-thuyet","lop-10/on-tap-cuoi-nam/kien-thuc","lop-11/bo-sung/ly-thuyet","lop-11/bo-sung/on-tap-cuoi-nam/ly-thuyet","lop-12/bo-sung/ly-thuyet","lop-12/on-tap-cuoi-nam/tram-on-tap"];
   const props=["fontFamily","fontSize","fontWeight","lineHeight","color","backgroundColor","backgroundImage","borderLeftWidth","borderLeftStyle","borderLeftColor","borderRadius","paddingTop","paddingRight","paddingBottom","paddingLeft"];
   // This contract measures static CSS, not transition timing. Suppress only
   // CSS transitions in the disposable page, for both B01 and R5; leave every
   // compared property (colors, typography, spacing, borders) unmodified.
   // Avoid rAF/Animation.finished (can wait indefinitely in headless WebKit).
   // Navigation discards this sheet; explicitly remove the final one.
   const staticSkinCSS="html,html *,html *::before,html *::after{transition-property:none!important}";
   let transitionSheet;
   const goR5=async(route,mark)=>{mark("navigate/startup");await go(route);mark("install static CSS");transitionSheet=await p.addStyleTag({content:staticSkinCSS});mark("wait for lesson controls");};
   // A navigation or tab click may leave the mouse over a different element
   // after reflow. Compare the same resting state, never hover/focus vs rest.
   const neutralR5=async()=>{
    await p.mouse.move(0,0);
    await p.evaluate(()=>{const active=document.activeElement;if(active instanceof HTMLElement)active.blur();});
   };
   const skin=async(node,pseudo=null)=>{
    const measured=await node.evaluate((n,[props,pseudo])=>{
     const style=getComputedStyle(n,pseudo);
     return {transition:style.transitionProperty,interactive:n.matches(":hover,:active,:focus-within"),values:Object.fromEntries(props.map(k=>[k,style[k]]))};
    },[props,pseudo]);
    assert.equal(measured.transition,"none","R5 static style measurement still has a CSS transition "+p.url());
    assert.equal(measured.interactive,false,"R5 resting style measurement has hover/active/focus "+p.url());
    return measured.values;
   };
   const article=p.locator("article.md-typeset"),panes=article.locator(".tabbed-block");
   const rail=article.locator("[data-slm-r3-sgk-tabs] .tabbed-labels label");
   const nav=article.locator("nav[data-sgk-lesson-nav]"),backLink=article.locator("[data-slm-r3-lesson-back] a");
   const selectR5Tab=async i=>{await rail.nth(i).click();await neutralR5();};
   const reference={};
   await r5PageDeadline(engine+" "+width+" B01 reference",async mark=>{
    await goR5(lesson(10),mark);await backLink.waitFor();await rail.first().waitFor();
    for(const theme of ["default","slate"]){
     mark(theme+" reference h2/h3");await scheme(theme);await selectR5Tab(0);
     const h2=await skin(panes.nth(0).locator(":scope > h2").first()),h3=await skin(panes.nth(0).locator(":scope > h3").first());
     mark(theme+" reference solution");await selectR5Tab(2);
     const solution=await skin(panes.nth(2).locator(".thpt-g10-example-solution").first());
     mark(theme+" reference error/navigation");await selectR5Tab(3);const error=panes.nth(3).locator("details.tip").first();
     reference[theme]={h2,h3,solution,error:await skin(error),summary:await skin(error.locator("summary")),back:await skin(backLink),button:await skin(nav.locator("a").last())};
    }
   });
   for(const route of routes){
    await r5PageDeadline(engine+" "+width+" "+route,async mark=>{
     await goR5(root(10)+route+"/",mark);await rail.first().waitFor();await backLink.waitFor();
     assert.deepEqual(await rail.allTextContents(),["Khám phá kiến thức","Kiến thức SGK","Ví dụ","Lỗi thường gặp"],route);
     assert.deepEqual(await nav.locator("a").allTextContents(),["Luyện tập","Tự kiểm tra"],route);
     assert.equal(await backLink.innerText(),"← Tổng quan chương",route);
     assert.equal(await backLink.evaluate(n=>n.href),base+root(10)+route.slice(0,route.lastIndexOf("/"))+"/",route);
     assert(await nav.evaluate(n=>n.nextElementSibling?.matches("[data-slm-r3-lesson-back]")),route);
     for(const theme of ["default","slate"]){
      mark(theme+" navigation");await scheme(theme);await neutralR5();const ref=reference[theme];
      assert.deepEqual(await skin(backLink),ref.back,route+" back "+theme);
      assert.deepEqual(await skin(nav.locator("a").last()),ref.button,route+" button "+theme);
      for(let j=0;j<4;j++){
       mark(theme+" tab "+j);await selectR5Tab(j);const pane=panes.nth(j);
       assert(await pane.isVisible(),route+" tab "+j);
       for(const h of await pane.locator(":scope > h2.thpt-g10-section-heading").all())assert.deepEqual(await skin(h),ref.h2,route+" h2 "+theme);
       for(const h of await pane.locator(":scope > h3").all())assert.deepEqual(await skin(h),ref.h3,route+" h3 "+theme);
       if(j===2){
        const solutions=await pane.locator(".thpt-g10-example-solution").all();assert(solutions.length,route+" solutions");
        for(const node of solutions)assert.deepEqual(await skin(node),ref.solution,route+" solution "+theme);
       }
       if(j===3){
        const errors=await pane.locator("details.tip").all();assert(errors.length,route+" errors");
        for(const d of errors){
         assert(!(await d.evaluate(n=>n.open)),route+" initially closed");
         assert.deepEqual(await skin(d),ref.error,route+" error "+theme);
         assert.deepEqual(await skin(d.locator("summary")),ref.summary,route+" summary "+theme);
        }
        await errors[0].locator("summary").click();assert(await errors[0].evaluate(n=>n.open));await errors[0].locator("summary").click();
       }
      }
     }
     mark("restore page");await scheme("default");
     // Remove before leaving this page so no other test uses the override.
     await transitionSheet.evaluate(n=>n.remove());
    });
   }
   console.log("PASS R5 six theory pages match ordinary B01 Golden styles",engine,width);
  }
  // Actual shortcut clicks, not synthetic scrollIntoView or an item URL.
  {
   const routes=[[6,"iii",17],[7,"ii",6],[8,"i",5],[9,"i",3]];
   const win="dialog[open], [role=dialog][aria-modal=true]:visible";
   const land=async (link,grade,chapter,n)=>{
    const route=base+root(grade)+"chuong-"+chapter+"/luyen-tap/#bai-"+n;
    const before=await receipts(p);
    await link.press("Enter");
    await p.waitForURL(route);await settled();
    const target=p.locator("#bai-"+n+'[data-slm-practice-tile="1"]');
    await target.waitFor();
    const section=p.locator(".thpt-r4-practice-lesson").filter({has:target});
    const title=section.locator(".thpt-r4-practice-lesson-header h2");
    await p.waitForFunction(sel=>{
     const box=document.querySelector(sel)?.getBoundingClientRect();
     const top=document.querySelector(".md-header")?.getBoundingClientRect().bottom||0;
     return box&&box.top>=top-1&&box.bottom<=innerHeight;
    },"#bai-"+n);
    assert.equal(await target.locator("button[data-thpt-open-quiz]").getAttribute("data-thpt-open-quiz"),"b"+n+"-core");
    assert.match(await title.textContent(),new RegExp("^Bài "+n+"[.]","u"),route);
    assert.deepEqual(await section.locator("button[data-thpt-open-quiz]").evaluateAll(ns=>ns.map(n=>n.dataset.thptOpenQuiz)),["b"+n+"-core","b"+n+"-practice"]);
    assert.equal(await p.locator(win).count(),0,"Navigating to the cards must not open an exercise");
    assert.equal(await receipts(p),before,"Navigation must not create a receipt");
    await fit();
    return section;
   };
   for(const [grade,chapter,n] of routes){
    await go(root(grade)+"chuong-"+chapter+"/bai-"+n+"/");
    await land(p.locator('[data-sgk-lesson-link="practice"]'),grade,chapter,n);
   }
   await go("kien-thuc/02-so-va-phep-tinh/#32-phep-tinh-voi-so-nguyen");
   const related=p.getByRole("link",{name:"Luyện ước và bội của số nguyên (Toán 6 · SGK)",exact:true});
   const cards=await land(related,6,"iii",17);
   const before=await receipts(p);
   await cards.locator('[data-thpt-open-quiz="b17-practice"]').press("Enter");
   const exercise=p.locator("dialog[data-sgk-bank-dialog][open]");
   await exercise.waitFor();
   await exercise.locator("[data-thpt-canonical-item]").first().waitFor();
   assert.equal((await exercise.locator(".thpt-r4-modal-progress").textContent()).trim(),"Câu 1 / 4");
   await exercise.getByRole("button",{name:"Đóng bài luyện tập",exact:true}).press("Enter");
   await exercise.waitFor({state:"hidden"});
   assert.equal(await receipts(p),before);
   await back();await related.waitFor();
   for(const grade of [6,7,8,9]){
    await go("hoc-theo-lop/?lop="+grade);
    assert.equal(await p.locator(".class-review-entry a:visible").count(),1);
    const review=p.locator('[data-grade-panel="'+grade+'"] > .class-chapter-grid + .class-review-entry')
     .getByRole("link",{name:"Bắt đầu ôn tập tổng hợp lớp "+grade,exact:true});
    const chapterCta=p.locator('[data-grade-panel="'+grade+'"] .class-chapter-grid .slm-r3-catalog-cta:visible').last();
    const style=link=>link.evaluate(node=>{const cs=getComputedStyle(node);return {font:cs.fontFamily,size:cs.fontSize,weight:cs.fontWeight,line:cs.lineHeight,height:Math.round(node.getBoundingClientRect().height),background:cs.backgroundColor,color:cs.color,border:cs.borderTopColor,radius:cs.borderRadius};});
    for(const theme of ["default","slate"]){
     await scheme(theme);
     const reference=await style(chapterCta);
     assert(reference.height>=40,"Chapter control has a sufficient touch target");
     assert.deepEqual(await style(review),reference,"Review must match the adjacent Mở chương button "+grade+" "+theme);
     await fit();
    }
    await scheme("default");
    await review.press("Enter");
    await p.waitForURL(base+"hoc-theo-lop/on-tap-tong-hop-lop-"+grade+"/");
    await settled();await fit();
   }
   console.log("PASS THCS lesson anchors, CĐ02 reuse and grade review entry",engine,width);
  }
  // Class changes preserve the search and direct lesson destination; Written
  // reuses the pre-existing link/dialog and never writes a learner receipt.
  await go("thpt-preview/sgk/");
  const catalogFilterAsset=p.locator('script[src*="thpt-r4-preview.js"]');
  assert.equal(await catalogFilterAsset.count(),1,"One native catalog filter dependency");
  assert.match(await catalogFilterAsset.getAttribute("src"),/thpt-r4-preview\.js\?v=[a-f0-9]{16}$/u,"Catalog search script must not reuse a stale cached version");
  const catalogSearch=p.locator("#thpt-chapter-search"),catalogCount=p.locator("[data-thpt-filter-count]");
  const catalogTab=g=>p.getByRole("tab",{name:"Lớp "+g,exact:true});
  const catalogCards=p.locator("[data-thpt-filter-list=chapter] a[data-thpt-filter-item]:visible");
  await catalogTab(11).click();
  assert.equal(await catalogCount.innerText(),"9 chương");
  await catalogSearch.fill("bài 3");
  assert.equal(await catalogCount.innerText(),"1 kết quả phù hợp");
  assert.deepEqual(await catalogCards.evaluateAll(ns=>ns.map(n=>n.getAttribute("href"))),["lop-11/chuong-i/bai-3/"]);
  assert.equal(await p.locator("[data-thpt-sgk-supplement]:visible").count(),0);
  await catalogTab(11).press("ArrowRight");
  assert.equal(await catalogTab(12).getAttribute("aria-selected"),"true");
  assert.deepEqual(await catalogCards.evaluateAll(ns=>ns.map(n=>n.getAttribute("href"))),["lop-12/chuong-i/bai-3/"]);
  await catalogSearch.fill("lớp 10, bài 3");
  assert.equal(await catalogTab(10).getAttribute("aria-selected"),"true");
  assert.deepEqual(await catalogCards.evaluateAll(ns=>ns.map(n=>n.getAttribute("href"))),["chuong-ii/bai-3/"]);
  await catalogTab(12).click();
  assert.equal(await catalogSearch.inputValue(),"bài 3");
  await catalogSearch.fill("khong-co-bai-nay");
  assert.equal(await catalogCount.innerText(),"0 kết quả phù hợp");
  assert.equal(await catalogCards.count(),0);
  await catalogSearch.fill("");
  assert.equal(await catalogCount.innerText(),"6 chương");await fit();
  if(["1","R5"].includes(process.env.SLM_THPT_EXTENSIONS)){
   const expected={
    10:["lop-10/bo-sung/","lop-10/on-tap-cuoi-nam/"],
    11:["lop-11/bo-sung/","lop-11/bo-sung/on-tap-cuoi-nam/"],
    12:["lop-12/bo-sung/","lop-12/on-tap-cuoi-nam/"]
   };
   const style=el=>el.evaluate(e=>{const s=getComputedStyle(e),a=e.querySelector(".slm-r3-catalog-cta"),v=getComputedStyle(a);return [s.display,s.backgroundColor,s.borderRadius,s.borderTopColor,s.fontFamily,v.backgroundColor,v.color,v.borderRadius,v.minHeight]});
   for(const grade of [10,11,12]){
    await go("thpt-preview/sgk/");
    await catalogTab(grade).click();
    assert.equal(await catalogCount.innerText(),grade===12?"6 chương":"9 chương");
    const section=p.locator("[data-thpt-sgk-supplement]:visible");
    const cards=section.locator("a[data-thpt-sgk-extension-card][data-slm-r3-catalog-card]");
    assert.equal(await section.count(),1,"Only current class has visible extensions");
    assert.equal(await cards.count(),2,"Two extension cards for each class");
    assert.deepEqual(await cards.evaluateAll(ns=>ns.map(n=>n.getAttribute("href"))),expected[grade]);
    assert.deepEqual(await cards.locator(".slm-r3-catalog-cta").allTextContents(),["Mở hoạt động","Mở ôn tập"]);
    assert(await section.evaluate(e=>e.previousElementSibling?.classList.contains("library-topic-grid")),"Extensions must follow chapter list");
    for(const theme of ["default","slate"]){
     await scheme(theme);await fit();
     const sample=await style(catalogCards.first());
     for(const a of await cards.all()){
      assert.deepEqual(await style(a),sample,"Same Golden catalog card as chapter, "+theme);
      assert((await a.locator(".slm-r3-catalog-cta").boundingBox())?.height>=40,"Touch target");
     }
    }
    await scheme("default");
    for(let i=0;i<2;i++){
     const before=await receipts(p);
     await cards.nth(i).press("Enter");
     await p.waitForURL(base+"thpt-preview/sgk/"+expected[grade][i],{waitUntil:"commit"});
     await p.locator("article h1").waitFor();
     await settled();await fit();
     assert.equal(await receipts(p),before,"Opening a supplement must not record learning");
     await back();
     await catalogTab(grade).click();
    }
   }
   // The historical supplement layout stays checked for its own profile.
   // R5 uses four distinct pages; its equivalent opening/format/disclosure
   // checks exercise those actual pages in test-sgk-r5-browser.py.
   if(process.env.SLM_THPT_EXTENSIONS==="1"){
   const g10="thpt-preview/sgk/lop-10/";
   // Opening a reviewed exercise must select its exact item, not merely the
   // first exercise in the chapter's modal. Never submit from this UI test.
   const reused=["THPT-G10-B04-P01","THPT-G10-B19-C01","THPT-G10-B25-P01","THPT-G10-B27-P02"];
   for(const id of reused){
    await go(g10+"on-tap-cuoi-nam/");
    const link=p.locator("article a[href$='?item="+id+"']");
    const count=await receipts(p),href=await link.getAttribute("href");
    const target=new URL(href,p.url());
    await link.press("Enter");
    await p.waitForURL(target.href,{waitUntil:"domcontentloaded"});
    await settled();
    const exercise=p.locator("dialog[open] [data-thpt-canonical-item='"+id+"']");
    await exercise.waitFor();
    assert.equal(await receipts(p),count,"Opening a reused exercise is not a submission");
    await fit();
   }
   // A Written link goes to the exact existing exercise, not an extra
   // intermediate directory; the ordinary self-check action remains private.
   for(const id of ["hpt-g10-chvi-wri-18-01","thpt-g10-chvii-w22-hyperbola-tr01","thpt-g10-chv-w12"]){
    await go(g10+"on-tap-cuoi-nam/");
    const link=p.locator("article a[href$='#"+id+"']");
    const target=new URL(await link.getAttribute("href"),p.url()),count=await receipts(p);
    await link.press("Enter");await p.waitForURL(target.href,{waitUntil:"domcontentloaded"});
    await settled();
    await p.locator("[id='"+id+"']").waitFor({state:"attached"});
    assert.equal(await receipts(p),count);
   }
   await go(g10+"bo-sung/");
   assert.equal(await p.locator("[data-slm-sgk-extension-hub] .thpt-r4-grid a[data-slm-r3-catalog-card]").count(),4);
   for(const path of ["tai-chinh/","mang-xa-hoi/","hinh-hoc/","uoc-tinh-quan-the/"]){
    await go(g10+"bo-sung/");
    await p.locator("article a[href='"+path+"']").press("Enter");
    await p.waitForURL(base+g10+"bo-sung/"+path,{waitUntil:"domcontentloaded"});
    await settled();await fit();
    const disclosure=p.locator("article details.question").filter({has:p.getByText("Đối chiếu",{exact:true})});
    assert.equal(await disclosure.count(),1);
    const count=await receipts(p);
    await disclosure.locator("summary").press("Enter");
    assert.equal(await disclosure.evaluate(d=>d.open),true);
    assert.equal(await receipts(p),count,"Viewing a worked answer must not record a scored result");
   }
   const g11Year="thpt-preview/sgk/lop-11/bo-sung/on-tap-cuoi-nam/";
   await go(g11Year);
   const tr=p.locator("article [data-g11-supp-view=YEAR] [role=tab]");
   await tr.first().waitFor();
   assert.equal(await tr.count(),10);
   assert.equal(await p.locator("article .g11-supp-local-nav").count(),0);
   const current=p.locator("article #g11-supp-trig");
   assert.equal(await current.locator("figure img").count(),1);
   assert.equal(await current.getByRole("heading",{name:"Ví dụ",exact:true}).count(),1);
   const g11Reveal=current.locator("details.question");
   assert.equal(await g11Reveal.locator("p").count(),0);
   const before=await receipts(p);
   await g11Reveal.locator("summary").press("Enter");
   await g11Reveal.locator("p").waitFor();
   assert.equal(await receipts(p),before);
   await tr.first().press("ArrowRight");
   assert.equal(await tr.nth(1).getAttribute("aria-selected"),"true");
   await p.locator("article #g11-supp-sequence table").waitFor();
   await fit();
   const g12Stations="thpt-preview/sgk/lop-12/on-tap-cuoi-nam/tram-on-tap/";
   await go(g12Stations);
   assert.equal(await p.getByRole("heading",{name:"Vận dụng",exact:true}).count(),6);
   assert.equal(await p.locator("article figure img").count(),6);
   for(const summary of await p.locator("article details.question > summary").all())
    assert.equal((await summary.innerText()).trim(),"Đối chiếu");
   assert.equal(await p.locator("article details.question[open]").count(),0);
   await fit();
   }
   console.log("PASS six THPT supplement entries, same Golden card, both schemes, no write",engine,width);
  }
  const writtenNav=p.locator("[data-slm-r3-exercise-nav] [data-slm-r3-written-nav]");
  await go("thpt-preview/sgk/chuong-ii/luyen-tap/");
  await writtenNav.waitFor();
  assert.equal(await writtenNav.getAttribute("href"),"/thpt-preview/thu-vien/tu-luan-chuong-ii/");
  assert.equal(await p.getByRole("link",{name:"Mở bài tự luận",exact:true}).count(),0);
  for(const [route,name] of [["thpt-preview/sgk/lop-12/chuong-i/luyen-tap/","Tự luận Toán 12 Chương I"],["thpt-preview/chuyen-de/cd03/luyen-tap/","Tự luận Chuyên đề 03"]]){
   await go(route);
   await writtenNav.waitFor();assert.equal(await writtenNav.innerText(),"Tự luận");
   const count=await receipts(p);
   await writtenNav.press("Enter");
   const written=p.getByRole("dialog",{name,exact:true});await written.waitFor();
   await written.locator("[data-thpt-canonical-item]").first().waitFor();
   await written.locator("[data-thpt-modal-close]").press("Escape");
   await written.waitFor({state:"hidden"});
   assert(await writtenNav.evaluate(n=>document.activeElement===n),"Written keyboard focus returns to the top action");
   assert.equal(await receipts(p),count,"Opening Written must not record a result");
   await fit();
  }
  console.log("PASS THPT class search and top Written entry",engine,width);
  {
  // Learner-facing entry copy only; test on the rendered site at each width.
  const plainEntry=/\b(?:Mastery|D6|QA|Final Submit|item_id|outcome|rubric|Readiness)\b/u;
  await go("thpt-preview/home/");
  const graphic=p.locator(".thpt-r4-home-illustration");
  await graphic.waitFor({state:"attached"});
  assert.doesNotMatch(await graphic.getAttribute("aria-label"),/24|theo kế hoạch/u);
  assert.doesNotMatch(await graphic.locator("svg").textContent(),/\b24\b/u);
  await fit();
  await go("thpt-preview/huong-dan/");
  const guide=p.locator("article");
  for(const [name,target] of [[/Học theo SGK KNTT/u,"sgk"],[/Học theo Chuyên đề/u,"chuyen-de"]]){
   const path=guide.locator(".math-library-entry-grid").getByRole("link",{name});
   await path.waitFor();
   await path.press("Enter");
   await p.waitForURL(base+"thpt-preview/"+target+"/");
   await go("thpt-preview/huong-dan/");
  }
  assert.match(await guide.innerText(),/tiêu chí tự chấm/u);
  assert.match(await guide.innerText(),/sau khi nộp toàn bài/u);
  await go("thcs/");
  const lab=guide.getByRole("link",{name:"Math Lab THCS",exact:true}).first();
  await lab.waitFor();
  assert.equal(new URL(await lab.getAttribute("href"),p.url()).pathname+new URL(await lab.getAttribute("href"),p.url()).search,"/thpt-preview/math-lab/?cap=thcs");
  for(const route of ["luyen-tap/","thpt-preview/thu-vien/","thpt-preview/sgk/lop-11/bo-sung/","thpt-preview/sgk/lop-12/","thpt-preview/sgk/lop-12/bo-sung/"]){
   await go(route);
   await guide.locator("h1").first().waitFor();
   const text=await guide.innerText();assert.doesNotMatch(text,plainEntry,route);
   if(route==="luyen-tap/"||route==="thpt-preview/thu-vien/")assert.match(text,/tiêu chí tự chấm/u);
   if(route.endsWith("/bo-sung/"))assert(await guide.getByRole("link",{name:/Tự kiểm tra/u}).count()>0,route+" retains assessment links");
   await fit();
  }
  console.log("PASS SLM public learner entry copy and routes",engine,width);
  }
  if(width===390){
   await go("kien-thuc/23-xac-suat/tu-kiem-tra/");
   const supplemental=p.locator('[data-slm-topic-supplemental-check="23"]');
   await supplemental.getByRole("heading",{name:"Không gian mẫu và xác suất lớp 9"}).waitFor();
   // The rendered Golden card replaces the Markdown link's original label.
   const paperLink=p.locator('[data-slm-r3-paper-choice] [data-slm-paper-open]');
   await paperLink.waitFor();
   assert.equal(await paperLink.getAttribute("href"),"../tu-kiem-tra-tu-luan/");
   const before=await receipts(p);
   await supplemental.getByRole("link",{name:"Lớp 9 · Xác suất của biến cố",exact:true}).press("Enter");
   await p.waitForURL(base+"hoc-theo-lop/lop-9/chuong-viii/tu-kiem-tra-chuong/");
   await settled();
   const payload=await bank(p);
   assert.equal(payload.grade,9);
   assert(Object.values(payload.placements).flat().some(row=>row.item_id==="THCS-G9-CHVIII-B26-P05"));
   assert.equal(await receipts(p),before,"Following a topic link does not submit to either path");
   await back();
   assert(await supplemental.isVisible());
   await fit();
   console.log("PASS topic supplemental route, existing paper entry, and no write on navigation",engine,width);
  }
  if(width===390){
   await go("kien-thuc/07-phan-thuc-dai-so/bai-tap/?mode=remediation&focus=tong-phan-thuc-triet-tieu");
   const practiceDialog=p.locator("dialog[data-thcs-cd-practice-dialog][open]");
   await practiceDialog.locator('[data-session-question-ids="RAT07-COV1217-001"]').waitFor();
   await practiceDialog.getByRole("button",{name:"Đóng bài luyện tập",exact:true}).click();
   const prior=await receipts(p);
   await go("hoc-theo-lop/lop-9/chuong-x/tu-luan/?pilotItem=THCS-G9-CHX-B31-W03#thcs-g9-chx-b31-w03");
   const native=p.locator('dialog[data-slm-lower-item-modal="THCS-G9-CHX-B31-W03"][open]');
   await native.waitFor();
   assert.match(await native.innerText(),/vật kín gồm hình trụ/iu);
   assert.equal(await receipts(p),prior,"Opening the existing Written must not write a score");
   await native.getByRole("button",{name:"Đóng bài",exact:true}).click();
   console.log("PASS #1217 focused practice and exact canonical Written",engine,width);
  }
  // Compare the existing actual SGK END skin with the mixed formative review.
  const controlSkin=async n=>n.evaluate(el=>{
   const s=getComputedStyle(el);return Object.fromEntries(["fontSize","fontWeight","fontFamily","lineHeight","minHeight","height","paddingTop","paddingRight","paddingBottom","paddingLeft","borderRadius","borderColor","backgroundColor","color"].map(k=>[k,s[k]]));
  });
  const textSkin=async n=>n.evaluate(el=>getComputedStyle(el).fontSize);
  const answerSkin=async n=>n.evaluate(el=>{const s=getComputedStyle(el);return [s.fontSize,s.minHeight,s.paddingTop,s.paddingRight,s.paddingBottom,s.paddingLeft,s.borderRadius,s.borderColor,s.backgroundColor,s.color]});
  await go("hoc-theo-lop/lop-6/chuong-i/tu-kiem-tra-chuong/");
  const refPager=p.locator("[data-slm-r3-end-pager]>button"),refStep=p.locator("[data-slm-r3-end-step]").last(),refSubmit=p.locator("[data-slm-r3-end-actions]>button").filter({hasText:/^Nộp bài$/}),refStem=p.locator("[data-slm-r3-end-question] .g10sc-rich").first(),refAnswer=p.locator("[data-slm-r3-end-question] [data-slm-answer-layout]>label").first();
  await refPager.first().waitFor();
  await refPager.nth(1).press("Enter");
  assert.equal(await refPager.nth(1).getAttribute("aria-current"),"true");
  assert(await refPager.nth(1).evaluate(b=>document.activeElement===b),"SGK pager keeps keyboard focus");
  assert.match(await p.locator(".g10sc-progress").first().innerText(),/Đã trả lời 0\//u);
  await refPager.first().press("Enter");
  assert(await refPager.first().evaluate(b=>document.activeElement===b),"SGK pager focus on return");
  const refSkins={};
  for(const theme of ["default","slate"]){
   await scheme(theme);
   refSkins[theme]={pager:await controlSkin(refPager.first()),step:await controlSkin(refStep),submit:await controlSkin(refSubmit),text:await textSkin(refStem),answer:await answerSkin(refAnswer)};
  }
  await scheme("default");
  // Actual THPT pages use the same END navigation contract as the THCS reference.
  for(const [route,expected] of [
   ["sgk/chuong-i/tu-kiem-tra-chuong/","Đã trả lời 0/14"],
   ["sgk/lop-11/chuong-i/tu-kiem-tra-chuong/","Đã trả lời 0/20"],
   ["sgk/lop-12/chuong-i/tu-kiem-tra-chuong/","Đã làm 0/12"],
   ["chuyen-de/cd03/tu-kiem-tra/","Đã trả lời 0/12"],
   ["chuyen-de/cd22/tu-kiem-tra/","Đã trả lời 0/39"]
  ]){
   await go("thpt-preview/"+route);
   const rail=p.locator("[data-slm-r3-end-pager]"),jumps=rail.locator("button");
   const surface=p.locator("[data-slm-r3-end='1']").filter({has:rail});
   const progress=surface.locator(".g10sc-progress,.g12-chi-quiz-progress");
   await jumps.nth(1).waitFor();
   assert.equal(await rail.getAttribute("aria-label"),"Chọn câu hỏi",route);
   assert((await progress.innerText()).includes(expected),route);
   const prior=await receipts(p);
   await jumps.nth(1).press("Enter");
   assert.equal(await jumps.nth(1).getAttribute("aria-current"),"true",route);
   assert(await jumps.nth(1).evaluate(b=>document.activeElement===b),route+" keeps focus");
   await p.keyboard.press("Tab");
   assert(await jumps.nth(2).evaluate(b=>document.activeElement===b),route+" continues from selected question");
   await jumps.first().press("Enter");
   const next=surface.locator("[data-slm-r3-end-step]").last(),prev=surface.locator("[data-slm-r3-end-step]").first();
   await next.press("Enter");
   assert(await next.evaluate(b=>document.activeElement===b),route+" next stays focused");
   await prev.press("Enter");
   assert(await jumps.first().evaluate(b=>document.activeElement===b),route+" boundary fallback");
   assert.equal(await surface.locator('[data-cd01-bank-review]:visible,.g10sc-report:visible').count(),0,route);
   assert.equal(await p.locator("[data-floating-ai]").count(),0,route);
   assert.equal(await receipts(p),prior,route+" navigation never creates a receipt");
   await fit();
  }
  console.log("PASS THPT END keyboard parity, truthful progress labels, pre-submit boundary",engine,width);
  await go("hoc-theo-lop/lop-6/chuong-i/tu-kiem-tra-chuong/");
  // Actual paper checks use the same primary skin and keep answers inert.
  const paperRoutes=["01-ban-do-chuong-trinh/tu-kiem-tra","22-dai-luong-dac-trung/tu-kiem-tra","24-bai-toan-thuc-te/tu-kiem-tra","25-tong-hop-on-thi-10/tu-kiem-tra","02-so-va-phep-tinh/tu-kiem-tra-tu-luan","03-ti-le-ti-le-thuc/tu-kiem-tra-tu-luan","21-thong-ke/tu-kiem-tra-tu-luan","23-xac-suat/tu-kiem-tra-tu-luan"];
  const paperEvidence=()=>p.evaluate(()=>Object.keys(localStorage).filter(k=>/^(?:toan-thcs-|slm-|thpt-)/.test(k)&&/practice|assessment|evidence|readiness|mixed/i.test(k)).sort().map(k=>[k,localStorage.getItem(k)]));
  for(const route of paperRoutes){
   await go("kien-thuc/"+route+"/");
   const paper=p.locator("[data-slm-paper-final]"),button=paper.locator("[data-slm-paper-final-submit]"),template=paper.locator("template[data-slm-paper-final-content]"),result=paper.locator("[data-slm-paper-final-result]");
   await button.waitFor();assert.equal(await paper.count(),1);
   const exam=p.locator("[data-slm-r3-paper-exam]");assert.equal(await exam.count(),1,"Shared paper exam "+route);
   if(!route.endsWith("tu-kiem-tra-tu-luan"))await p.locator("article h1[data-slm-r3-exercise-title]").waitFor();
   const number=route.slice(0,2),paperTitle=({"01":"Tự đánh giá cách học","22":"Đề ôn tập tự chọn","25":"Đề tự kiểm tra tổng hợp"}[number]||"Đề ôn tập tổng hợp")+" · CĐ"+number;
   assert.equal(await p.locator("article.md-typeset > h1").innerText(),paperTitle,"Preserve actual learner paper title "+route);
   const expectedQuestions=/^(01|02|03)-/.test(route)?8:/^25-/.test(route)?5:10;
   assert.equal(await exam.locator(/^25-/.test(route)?":scope > h3":".slm-r3-paper-question").count(),expectedQuestions,"Paper question count "+route);
   assert.equal(await button.innerText(),"Đã làm xong – Đối chiếu");
   assert.equal(await p.locator("article.md-typeset .slm-r3-paper-meta").count(),1);
   if(route.endsWith("tu-kiem-tra-tu-luan"))assert.equal(await p.locator('article.md-typeset nav a[href="../tu-kiem-tra/"]').count(),1);
   assert.equal(await p.locator("body[data-slm-r3-shell][data-slm-r3-thcs]").count(),1,"Paper shares R3 shell "+route);
   assert.equal(await template.count(),1,"Answers remain inert "+route);
   assert.equal(await result.evaluate(n=>n.childNodes.length),0,"No reveal before confirmation "+route);
   assert(await button.isEnabled());
   for(const theme of ["default","slate"]){
    await scheme(theme);
    assert.deepEqual(await controlSkin(button),refSkins[theme].submit,"Paper primary control matches SGK "+route+" "+theme);
    assert(await button.evaluate(n=>{const r=n.getBoundingClientRect();return r.width<=n.parentElement.clientWidth+1&&n.scrollWidth<=n.clientWidth+1&&n.scrollHeight<=n.clientHeight+1}),"Paper confirmation fits "+route);await fit();
    assert.equal(await exam.locator(":scope > h2").evaluate(n=>getComputedStyle(n).fontSize),"17px","Compact paper heading "+route);
   }
   await scheme("default");
   const prior=await paperEvidence(),count=await receipts(p);
   if(engine==="chromium"&&width===820&&route.startsWith("25-")){
    const jpeg=await paper.screenshot({type:"jpeg",quality:35,animations:"disabled",scale:"css"});
    if(jpeg.length<=80000){const chunks=jpeg.toString("base64").match(/.{1,4096}/g);console.log("GOLDEN_VISUAL_START paper-confirm "+chunks.length);for(let i=0;i<chunks.length;i++)console.log("GOLDEN_VISUAL_CHUNK paper-confirm "+i+" "+chunks[i]);console.log("GOLDEN_VISUAL_END paper-confirm");}
   }
   await button.click();
   await p.waitForFunction(()=>document.querySelector("[data-slm-paper-final]")?.dataset.paperFinalSubmitted==="1");
   assert(await button.isDisabled());assert.equal(await template.count(),0);
   assert(await result.evaluate(n=>n.childElementCount>0),"Confirmation reveals retained content "+route);
   assert.deepEqual(await paperEvidence(),prior,"Paper does not write learner evidence "+route);
   assert.equal(await receipts(p),count,"Paper does not write scored SGK receipts "+route);
   await go("kien-thuc/"+route+"/");assert.equal(await template.count(),1);assert.equal(await result.evaluate(n=>n.childNodes.length),0);
  }
  console.log("PASS actual eight paper checks: shared layout, Golden primary skin, reveal boundary and no learner writes",engine,width);
  for(const route of ["02-so-va-phep-tinh","03-ti-le-ti-le-thuc","21-thong-ke","23-xac-suat"]){
   await go("kien-thuc/"+route+"/tu-kiem-tra/");
   const choice=p.locator("[data-slm-r3-paper-choice]"),cards=choice.locator("[data-slm-r3-catalog-card]"),attempt=p.locator("[data-slm-r3-paper-attempt]"),start=choice.locator("[data-slm-paper-start]"),paperLink=choice.locator("[data-slm-paper-open]");
   await cards.last().waitFor();assert.equal(await cards.count(),2);
   assert.equal(await attempt.isVisible(),false);assert.equal(await attempt.locator(".readiness-time").count(),0,"No timer before opening "+route);
   assert.equal(await attempt.locator("[data-readiness-check-v1]").getAttribute("data-readiness-initialized"),null,"No initialization before opening "+route);
   assert.equal(await paperLink.getAttribute("href"),"../tu-kiem-tra-tu-luan/");
   assert.match(await start.innerText(),/Chọn đáp án trực tiếp trên trang\./u);
   const prior=await paperEvidence();
   for(const theme of ["default","slate"]){
    await scheme(theme);await fit();
    const rects=await cards.evaluateAll(ns=>ns.map(n=>{const r=n.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height};}));
    assert(Math.abs(rects[0].w-rects[1].w)<=2,"Equal Golden choice card widths "+route);
    if(width>760){assert(Math.abs(rects[0].y-rects[1].y)<=2&&rects[1].x>rects[0].x,"Two cards in one row "+route);}
    else assert(rects[1].y>=rects[0].y+rects[0].h-2,"Stacked mobile cards "+route);
   }
   await scheme("default");
   if(route.startsWith("02-"))assert.equal(await p.locator("[data-slm-cd02-grade7] a").count(),2,"Grade 7 destinations retained");
   await paperLink.click();await p.waitForURL(u=>u.pathname.endsWith("/tu-kiem-tra-tu-luan/"));
   await p.locator("[data-slm-r3-paper-exam]").waitFor();await back();await cards.last().waitFor();
   await start.click();await p.waitForURL(u=>u.searchParams.get("lam-bai")==="1");
   await attempt.locator("[data-slm-r3-end-question]").waitFor();
   assert(await attempt.locator(".readiness-time").isVisible());
   assert.equal(await choice.isVisible(),false);
   assert.equal(await attempt.locator(".readiness-result:visible").count(),0);
   assert.equal(await p.locator("[data-floating-ai]").count(),0);
   assert.deepEqual(await paperEvidence(),prior,"No writes merely choosing/opening "+route);
   await fit();
  }
  // Grade 6 formative review: real manifest and Micro banks, disposable browser.
  {
   const mixedCtx=await browser.newContext({viewport:{width,height:960},serviceWorkers:"block"});
   try{
    await mixedCtx.route("**/*",r=>{const u=new URL(r.request().url());if(u.origin==="http://127.0.0.1:8765")return r.continue();if(u.href.includes("/npm/mathjax@")&&u.pathname.includes("/es5/")){const f=path.resolve("node_modules/mathjax/es5",u.pathname.split("/es5/")[1]);if(fs.existsSync(f))return r.fulfill({path:f})}return r.abort()});
    const m=await mixedCtx.newPage(),mixedErrors=[];m.on("pageerror",e=>mixedErrors.push(e.message));
    const manifest=JSON.parse(fs.readFileSync("site/assets/data/class-mixed/g6-pilot-v1.json","utf8"));
    assert.equal(manifest.selection_groups.length,8);
    const key="toan-thcs-class-mixed-quiz-v1";
    const history=()=>m.evaluate(k=>JSON.parse(localStorage.getItem(k)||'{"attempts":[]}').attempts,key);
    const evidence=()=>m.evaluate(()=>localStorage.getItem("toan-thcs-practice-v1"));
    const settle=()=>m.evaluate(async()=>{if(window.RoadmapTaxonomyV2Observer)await window.RoadmapTaxonomyV2Observer.ready;});
    const settleReviewDestination=async()=>{
     await m.waitForFunction(()=>Boolean(window.RoadmapTaxonomyV2Observer));
     await settle();
     const {policy_ready,policy_error,ct09_p1c2_extension_error}=await m.evaluate(()=>window.RoadmapTaxonomyV2Observer.debugSnapshot());
     assert(policy_ready&&!policy_error&&!ct09_p1c2_extension_error,"Taxonomy on "+m.url()+": "+[policy_error,ct09_p1c2_extension_error].filter(Boolean).join("; "));
    };
    const open=async()=>{await settle();assert((await m.goto(base+"hoc-theo-lop/on-tap-tong-hop-lop-6/",{waitUntil:"domcontentloaded"}))?.ok());await m.locator(".cmg6-choice input").first().waitFor();await settle();};
    const fitReview=async()=>assert(await m.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),"Mixed review overflow");
    await open();
    const root=m.locator("[data-class-mixed-g6-qa]"),start=root.getByRole("button",{name:"Bắt đầu ôn tập",exact:true}),checks=root.locator(".cmg6-choice input");
    const prior=await evidence();
    assert.equal(await checks.count(),8);
    assert.equal(await m.locator('link[href*="class-mixed-g6-pilot-v1.css"]').count(),0,"Do not use the isolated pilot button skin");
    assert(await start.isDisabled());
    assert.equal(await root.locator(".cmg6-note").count(),0);
    assert(!/NotebookLM|Readiness|Mastery|4–4–2/.test(await root.innerText()));
    assert(!/NotebookLM|Readiness|Mastery|4–4–2/.test(await m.locator("article.md-typeset > p").first().innerText()));
    for(const theme of ["default","slate"]){await m.locator("body").evaluate((b,t)=>b.dataset.mdColorScheme=t,theme);assert.deepEqual(await controlSkin(start),refSkins[theme].submit,"Same SGK primary button skin for Start");await fitReview();}
    const first=manifest.selection_groups[0],same=manifest.selection_groups.find(g=>g.topic===first.topic&&g.group_id!==first.group_id),different=manifest.selection_groups.find(g=>g.topic!==first.topic);
    const set=async(g,yes)=>root.locator('input[value="'+g.group_id+'"]').setChecked(yes);
    await set(first,true);await set(same,true);assert(await start.isDisabled(),"Same topic must not enable Start");
    await set(same,false);await set(different,true);assert(await start.isEnabled());
    assert.equal((await history()).length,0);
    const runReview=async(groups,expectedHistory)=>{
     const chosen=new Set(groups.flatMap(g=>g.ids));
     const items=manifest.topic_sources.flatMap(t=>{
      const bank=JSON.parse(fs.readFileSync("site/assets/data/practice/"+t.slug+"-micro-v1.json","utf8"));
      return t.ids.filter(id=>chosen.has(id)).map(id=>{const q=bank.questions.find(q=>q.id===id);assert(q);return q;});
     });
     assert.equal(items.length,chosen.size);
     await start.click();
     await m.mouse.move(0,0);
     const quiz=root.locator(".cmg6-quiz"),submit=quiz.getByRole("button",{name:"Nộp bài",exact:true});
     await submit.waitFor();
     const jump=quiz.locator(".cmg6-jump"),stage=quiz.locator(".cmg6-stage");
     assert.equal(await jump.locator("button").count(),items.length);
     assert.equal(await jump.locator("[aria-current=true]").count(),1);
     assert(await jump.evaluate(n=>n.nextElementSibling?.matches(".cmg6-stage")),"Pager precedes question, as in SGK END");
     for(const theme of ["default","slate"]){
      await m.locator("body").evaluate((b,t)=>b.dataset.mdColorScheme=t,theme);
      assert.deepEqual(await controlSkin(jump.locator("button").first()),refSkins[theme].pager,"Same SGK pager skin");
      assert.deepEqual(await controlSkin(quiz.getByRole("button",{name:"Câu tiếp",exact:true})),refSkins[theme].step,"Same SGK secondary button skin");
      assert.deepEqual(await controlSkin(submit),refSkins[theme].submit,"Same SGK primary button skin");
      assert.equal(await textSkin(stage.locator(".cmg6-question")),refSkins[theme].text,"Same SGK stem text size");
      assert.equal(await stage.locator("[data-slm-r3-answer-badge]").count(),items[0].options.length);
      assert.deepEqual(await answerSkin(stage.locator(".cmg6-answer").first()),refSkins[theme].answer,"Same SGK answer padding, size and color");
      await fitReview();
     }
     await m.locator("body").evaluate(b=>b.dataset.mdColorScheme="default");
     await m.waitForFunction(()=>[1,2,4].includes(Number(document.querySelector(".cmg6-options")?.style.getPropertyValue("--slm-answer-cols"))),"",{timeout:10000});
     if(engine==="chromium"&&width===820&&groups.length===8){
      const jpeg=await quiz.screenshot({type:"jpeg",quality:35,animations:"disabled",scale:"css"});
      if(jpeg.length<=80000){const chunks=jpeg.toString("base64").match(/.{1,4096}/g);console.log("GOLDEN_VISUAL_START mixed-review "+chunks.length);for(let i=0;i<chunks.length;i++)console.log("GOLDEN_VISUAL_CHUNK mixed-review "+i+" "+chunks[i]);console.log("GOLDEN_VISUAL_END mixed-review");}
     }
     assert.equal(await quiz.locator(".cmg6-review").count(),0);
     await submit.click();
     assert((await root.locator(".cmg6-status").innerText()).includes("chưa chọn"));
     assert.equal((await history()).length,expectedHistory-1);
     for(let i=0;i<items.length;i++){
      const q=items[i];await quiz.locator(".cmg6-jump button").nth(i).click();
      await quiz.locator('label:has(input[type="radio"][value="'+q.answer+'"])').click();
      assert(await quiz.locator('input[type="radio"][value="'+q.answer+'"]').isChecked());
      assert.equal(await jump.locator("button").nth(i).getAttribute("data-answered"),"true");
     }
     assert.equal((await history()).length,expectedHistory-1);
     assert.equal(await evidence(),prior);
     await submit.click();
     await quiz.getByText("Kết quả ôn tập: "+items.length+"/"+items.length,{exact:true}).waitFor();
     assert.equal(await quiz.locator(".cmg6-review").count(),items.length);
     const restart=quiz.getByRole("button",{name:"Chọn lại nội dung",exact:true});
     assert.deepEqual(await controlSkin(restart),refSkins.default.submit,"Same SGK primary button skin for restart");
     const attempts=await history(),last=attempts.at(-1);
     assert.equal(attempts.length,expectedHistory);
     assert.deepEqual(last.source_ids,items.map(q=>q.id));
     assert.deepEqual(last.answer_indices,items.map(q=>q.answer));
     assert.equal(last.correct,items.length);assert.equal(last.total,items.length);
     assert.equal(last.role,"formative_class_mixed_not_readiness");
     assert.equal(await evidence(),prior);
     await fitReview();
    };
    await runReview([first,different],1);
    await open();assert.equal((await history()).length,1,"Review history persists on reload");
    if(width===820){for(const g of manifest.selection_groups)await set(g,true);await runReview(manifest.selection_groups,2);await open();assert.equal((await history()).length,2);}
    await settle();
    assert.deepEqual(mixedErrors,[]);
    console.log("PASS actual Grade 6 mixed review selection, submit, isolated history and no Practice write",engine,width);
    const storage=()=>m.evaluate(()=>Object.fromEntries(Object.entries(localStorage).sort(([a],[b])=>a.localeCompare(b))));
    for(const grade of [7,8,9]){
     assert((await m.goto(base+"hoc-theo-lop/",{waitUntil:"domcontentloaded"}))?.ok());
     await settleReviewDestination();
     const tab=m.getByRole("button",{name:"Lớp "+grade,exact:true});await tab.click();
     await m.getByRole("link",{name:"Ôn tập tổng hợp lớp "+grade,exact:true}).click();
     await m.waitForURL(base+"hoc-theo-lop/on-tap-tong-hop-lop-"+grade+"/");
     const choices=m.locator(".cmg6-choice input"),button=m.getByRole("button",{name:"Bắt đầu ôn tập",exact:true});
     await choices.first().waitFor();
     await settle();
     const stored=await storage(),data=JSON.parse(await m.locator("#slm-class-review-data").textContent());
     assert.equal(data.grade,grade);assert.equal(await choices.count(),10);
     for(let n=0;n<10;n++)await choices.nth(n).check();
     assert(await button.isDisabled());assert.match(await m.locator(".cmg6-status").innerText(),/tối đa 10 câu/);
     for(let n=2;n<10;n++)await choices.nth(n).uncheck();
     const selected=data.selection_groups.slice(0,2).flatMap(g=>g.ids.map(id=>data.items[id]));
     await button.click();
     const final=m.getByRole("button",{name:"Nộp bài",exact:true});
     await final.click();
     assert.match(await m.locator(".cmg6-status").innerText(),/chưa chọn/);
     assert.equal(await m.locator(".cmg6-review").count(),0);
     assert.deepEqual(await storage(),stored);
     const pager=m.locator(".cmg6-jump button");
     assert.equal(await pager.count(),selected.length);
     for(let n=0;n<selected.length;n++){
      await pager.nth(n).press("Enter");
      assert(await pager.nth(n).evaluate(b=>document.activeElement===b));
      const q=selected[n];
      await m.locator(".cmg6-options label").nth((q.answer+(n===0?1:0))%4).click();
      await fitReview();
     }
     await final.click();
     await m.getByRole("heading",{name:"Kết quả ôn tập: "+(selected.length-1)+"/"+selected.length,exact:true}).waitFor();
     assert.deepEqual(await storage(),stored,"New class review must not write learner or G6 history");
     await m.locator(".cmg6-review summary").first().click();
     const link=m.getByRole("link",{name:"Ôn bài SGK liên quan",exact:true}).first();
     assert.equal(await link.getAttribute("href"),selected[0].review_url);
     const dest=new URL(selected[0].review_url,m.url()).toString();
     await link.click();await m.waitForURL(dest);
     // Finish the real lesson’s async initialization before leaving it or closing WebKit.
     await settleReviewDestination();
     assert(await m.locator("article h1").first().isVisible(),"Visible SGK lesson at "+dest);
     console.log("PASS current mixed review",grade,engine,width);
    }
    assert.deepEqual(mixedErrors,[]);

   }finally{await mixedCtx.close();}
  }
  // Compare the actual public learning dialog across adapters and programs.
  const frameSignatures={};
  const frameSignature=modal=>modal.evaluate(d=>{
   const head=d.querySelector(".thpt-r4-modal-top,.topic-core-dialog__head"),main=d.querySelector(".thpt-r4-modal-main,.topic-core-dialog__body"),title=head.querySelector("h2"),close=head.querySelector("[data-thpt-modal-close],.topic-core-dialog__close");
   const get=(n,keys)=>keys.map(k=>getComputedStyle(n)[k]);
   return {frame:get(d,["width","maxHeight","borderRadius","borderTopWidth","borderTopColor","backgroundColor","color"]),header:get(head,["backgroundColor","paddingTop","paddingRight","paddingBottom","paddingLeft","borderBottomColor"]),title:get(title,["fontSize","fontWeight","lineHeight","color"]),main:get(main,["backgroundColor","paddingTop","paddingRight","paddingBottom","paddingLeft","overflowY"]),close:get(close,["minHeight","borderRadius","borderColor","backgroundColor","color","fontSize","fontWeight"])};
  });
  const checkFrame=async(modal,theme)=>{const signature=await frameSignature(modal);if(frameSignatures[theme])assert.deepEqual(signature,frameSignatures[theme],"Shared Golden modal "+p.url());else frameSignatures[theme]=signature;};
  // Both representative programmes in each viewport/theme; additional grade
  // adapters at tablet width, with actual public bank records.
  for(const grade of width===820?[6,7,8,9,10,11,12]:[6,10]){
   await go(practice(grade));
   if(grade<=9){const writtenLink=p.locator("[data-slm-r3-exercise-nav] a").filter({hasText:/^Tự luận$/});await writtenLink.waitFor();assert.equal(await writtenLink.count(),1);assert.equal(new URL(await writtenLink.getAttribute("href"),p.url()).pathname,new URL("../tu-luan/",p.url()).pathname);}
   const trigger=p.locator("[data-slm-practice-tile] button").first();await trigger.click();
   const modal=p.locator("dialog[open]"),card=modal.locator("[data-slm-public-formative]").first();await card.waitFor();
   const modalItem=(await bank(p)).items[await card.getAttribute("data-thpt-canonical-item")],signatures={};
   for(const theme of ["default","slate"]){await scheme(theme);const v=await controls(card,modalItem);compareStyle(v);await checkFrame(modal,theme);
    assert(v.labels.every(x=>x.badge===x.id&&x.type==="radio"),"Core native choice badges");signatures[theme]=v;await fit();}
   await inspectDisclosures(p,card);await submit(p,card,modalItem);await p.keyboard.press("Escape");await modal.waitFor({state:"hidden"});
   await go(lesson(grade));
   const app=await revealApplication(p),item=(await bank(p)).items[await app.getAttribute("data-thpt-canonical-item")];
   assert(item,"Application exact bank record");assert.equal(await p.locator("article.md-typeset p>strong").evaluateAll(ns=>ns.filter(n=>/^Vận dụng trên giấy[.:]?$/u.test(n.textContent.trim())).length),0,"Obsolete application label");
   for(const theme of ["default","slate"]){await scheme(theme);const v=await controls(app,item);compareStyle(v);
    assert.deepEqual(v.button,signatures[theme].button,"Core/Application submit style G"+grade);
    assert.deepEqual(v.actions[0],signatures[theme].actions[0],"Core/Application secondary style G"+grade);
    assert(v.labels.every(x=>x.badge===x.id&&x.type==="radio"),"Application native choice badges");await fit();}
   await inspectDisclosures(p,app);await submit(p,app,item);
   console.log("PASS real Core/Application controls and receipts",engine,width,grade);
  }
  // Isolate the existing shared presentation policy on the real page stylesheet.
  // The real canonical bank and scoring checks above remain unchanged.
  if(width===820){
   await p.evaluate(()=>{const g=document.createElement("div");g.id="slm-fit-fixture";g.style.cssText="position:fixed;left:-10000px;top:0;width:420px";for(let i=0;i<4;i++){const n=document.createElement("label");n.style.minWidth="88px";n.textContent=String(i+1);g.append(n)}document.body.append(g);window.SLMTopicPilotAnswerLayout(g);});
   for(const [w,cols] of [[420,4],[220,2],[130,1],[420,4]]){
    await p.locator("#slm-fit-fixture").evaluate((n,w)=>n.style.width=w+"px",w);
    await p.waitForFunction(cols=>document.querySelector("#slm-fit-fixture").style.getPropertyValue("--slm-answer-cols")===String(cols),cols);
    assert.equal(await p.locator("#slm-fit-fixture").evaluate(n=>getComputedStyle(n).gridTemplateColumns.split(" ").length),cols);
   }
   await p.locator("#slm-fit-fixture").evaluate(n=>n.remove());
  }
  // Exercise each actual canonical interaction type, not a mock fixture.
  if(width===820){
   await go(practice(6));const raw=await bank(p);
   for(const type of ["MULTIPLE_CHOICE","NUMERIC_INPUT"]){
    const q=Object.values(raw.items).find(q=>q.interaction.type===type);assert(q,"Missing real "+type);
    await go(practice(6)+"?item="+encodeURIComponent(q.item_id));
    const card=p.locator("dialog[open] [data-slm-public-formative]");await card.waitFor();
    assert.equal(await card.getAttribute("data-thpt-canonical-item"),q.item_id);
    const v=await controls(card,q);compareStyle(v);
    if(type==="MULTIPLE_CHOICE")assert(v.labels.every(x=>x.badge===x.id&&x.type==="checkbox"),"Multiple choice native controls");
    else assert.equal(await card.locator('input[inputmode="decimal"]').count(),1);
    await submit(p,card,q);
   }
  }
  // Actual published error-tab structures across all 151 built lesson pages.
  // Inventory is a DOM scan; browser interaction is representative below.
  if(width===390&&engine==="chromium"){
   const files=fs.readdirSync("site/hoc-theo-lop",{recursive:true}).filter(x=>/^lop-[6-9]\/chuong-[ivx]+\/bai-\d+\/index\.html$/.test(x));
   assert.equal(files.length,151,"THCS lesson inventory");
   let count=0;
   for(let i=0;i<files.length;i+=10){
    const rows=files.slice(i,i+10).map(f=>({f,html:fs.readFileSync(path.join("site/hoc-theo-lop",f),"utf8")}));
    const findings=await p.evaluate(rows=>rows.map(({f,html})=>{
     const doc=new DOMParser().parseFromString(html,"text/html"),set=doc.querySelector("article .tabbed-set");
     const labels=[...(set?.querySelectorAll(":scope > .tabbed-labels > label")||[])],panes=[...(set?.querySelectorAll(":scope > .tabbed-content > .tabbed-block")||[])];
     const pane=panes[3],hs=[...(pane?.querySelectorAll(":scope > h3")||[])],ds=[...(pane?.querySelectorAll(":scope > details.tip > summary")||[])];
     return {f,valid:labels.length===4&&panes.length===4&&labels[3].textContent.trim()==="Lỗi thường gặp",count:hs.length+ds.length,ids:hs.map(h=>h.id),headings:hs.map(h=>h.textContent.trim())};
    }),rows);
    for(const row of findings){assert(row.valid&&row.count>0,"Unexpected mistake-tab shape "+JSON.stringify(row));assert(row.ids.every(Boolean)&&new Set(row.ids).size===row.ids.length,"Unstable error anchors "+row.f);count+=row.count;}
   }
   console.log("PASS all 151 THCS mistake-tab source shapes, "+count+" error headings/disclosures");
  }
  const visualDir="thpt-r4-visual-qa";fs.mkdirSync(visualDir,{recursive:true});
  // Keep complete captures on the disposable runner. For visual inspection
  // return only a few bounded, public-page crops through the normal QA log;
  // never upload to account-shared artifact or cache storage.
  const visualSample=async(name,locator,theme)=>{
   if(engine!=="chromium"||width!==820||theme!=="default")return;
   const jpeg=await locator.screenshot({type:"jpeg",quality:28,animations:"disabled",scale:"css"});
   if(jpeg.length>80000){console.log("GOLDEN_VISUAL_LOCAL_ONLY "+name+" "+jpeg.length);return;}
   const encoded=jpeg.toString("base64"),chunks=encoded.match(/.{1,4096}/g);
   console.log("GOLDEN_VISUAL_START "+name+" "+chunks.length);
   for(let i=0;i<chunks.length;i++)console.log("GOLDEN_VISUAL_CHUNK "+name+" "+i+" "+chunks[i]);
   console.log("GOLDEN_VISUAL_END "+name);
  };
  for(const [route,kind,ready] of [["ban-do-ky-nang/","skills",'[data-skill-map-v2-controlled][data-skill-map-ready="true"]'],["tien-do-hoc-tap/","progress",'[data-thcs-journey-read="progress"][data-journey-ready="true"]']]){
   await go(route);const support=p.locator('article[data-slm-r3-support="'+kind+'"]');await support.locator(ready).waitFor({timeout:30000});
   await support.locator('[data-thcs-journey-read][data-journey-ready="true"]').waitFor();
   assert.equal(await support.locator("details.slm-r3-support-help[open]").count(),0);
   const help=support.locator("details.slm-r3-support-help").first();await help.locator("summary").click();assert(await help.getAttribute("open")!==null);await help.locator("summary").click();
   if(kind==="progress"){
    assert(await support.locator('[data-thcs-journey-read="progress"]').evaluate(n=>Boolean(n.compareDocumentPosition(document.querySelector("[data-math-progress-backup]"))&Node.DOCUMENT_POSITION_FOLLOWING)));
    await support.locator('[data-math-progress-backup][data-backup-ready="true"]').waitFor();
    assert(await support.locator("[data-math-progress-backup]").isVisible());
    const restoreMode=support.locator("[data-math-progress-backup] select");
    assert.deepEqual(await restoreMode.locator("option").evaluateAll(ns=>ns.map(n=>[n.value,n.textContent])),[["missing","Chỉ thêm dữ liệu chưa có"],["replace","Thay thế dữ liệu trùng"]]);
    assert(await support.getByText("Chỉ thêm là cách an toàn nhất: không ghi đè dữ liệu đang có. Nếu chọn Thay thế, em phải tải bản dự phòng dữ liệu hiện tại và xác nhận.",{exact:true}).isVisible(),"Restore guidance stays visible outside the native select");
   }else{
    assert.equal(await support.locator("[data-skill-map-v2-controlled] select").count(),2);
   }
   // Native file and select controls must fit their own containing boxes,
   // including the longest restore mode, not merely the outer viewport.
   // Preserve the full page overflow assertion and log actual offending
   // elements on failure, rather than masking horizontal overflow.
   const checkSupportFit=async()=>{
    const layout=await support.evaluate(root=>{
     const visible=n=>n.getClientRects().length&&getComputedStyle(n).visibility!=="hidden";
     const fields=[...root.querySelectorAll(".mpd-file-label select,.mpd-file-label input[type=file],.skill-map-v2-control select")].filter(visible).map(n=>{
      const rect=n.getBoundingClientRect(),parent=n.parentElement.getBoundingClientRect();
      return {tag:n.tagName,type:n.type,width:rect.width,parentWidth:parent.width,inside:rect.left>=parent.left-1&&rect.right<=parent.right+1};
     });
     const overflow=[...root.querySelectorAll("*")].filter(visible).map(n=>{
      const r=n.getBoundingClientRect();return {tag:n.tagName,cls:typeof n.className==="string"?n.className:"",left:Math.round(r.left),right:Math.round(r.right),width:n.clientWidth,scroll:n.scrollWidth};
     }).filter(x=>x.right>innerWidth+2||x.left< -2||x.scroll>x.width+2&&x.width>0).slice(0,30);
     return {viewport:innerWidth,documentWidth:document.documentElement.scrollWidth,fields,overflow};
    });
    assert(layout.fields.length>=2&&layout.fields.every(x=>x.inside),"Support native fields "+kind+" "+JSON.stringify(layout));
    assert(layout.documentWidth<=layout.viewport+2,"Support overflow "+kind+" "+JSON.stringify(layout));
    await fit();
   };
   for(const theme of ["default","slate"]){
    await scheme(theme);await checkSupportFit();
    if(kind==="progress"){
     const mode=support.locator("[data-math-progress-backup] select");
     await mode.selectOption("replace");await checkSupportFit();
     await mode.selectOption("missing");await checkSupportFit();
     const file=support.locator('[data-math-progress-backup] input[type=file]');
     await file.setInputFiles({name:"long-name-".repeat(12)+".json",mimeType:"application/json",buffer:Buffer.from("not-json")});
     await support.locator(".mpd-status").getByText("Không thể dùng tệp này",{exact:false}).waitFor();
     assert(await support.getByRole("button",{name:"Khôi phục dữ liệu",exact:true}).isDisabled());
     await checkSupportFit();
     await file.setInputFiles([]);
    }
    const card=support.locator(".mpd-journey-columns").first();await visualSample("lower-support-"+kind,card,theme);
   }
   await scheme("default");
  }
  for(const theme of ["default","slate"]){
   await go("thpt-preview/home/");await p.locator("[data-slm-r3-home-illustration] svg").waitFor();await scheme(theme);
   assert.equal(await p.locator("[data-slm-r3-home-illustration] svg").count(),1);
   assert.equal(await p.locator(".thpt-r4-home-hero").count(),0,"Retired hero chrome");
   assert.equal(await p.locator("article [data-slm-r3-catalog-card]").count(),6);
   await fit();await p.screenshot({path:visualDir+"/golden-home-"+engine+"-"+width+"-"+theme+".png"});await visualSample("home",p.locator("[data-slm-r3-home-illustration]"),theme);
   await go("hoc-theo-lop/");await p.locator('[data-class-hub][data-class-ready="1"]').waitFor();await scheme(theme);
   assert.equal(await p.locator("[data-class-hub] button").filter({hasText:"Tổng quan SGK"}).count(),0);
   assert.equal(await p.locator("a[data-class-sgk-chapter]").count(),39);await fit();
   await p.screenshot({path:visualDir+"/golden-overview-"+engine+"-"+width+"-"+theme+".png"});await visualSample("overview",p.locator("[data-class-hub] header"),theme);
   for(const route of ["hoc-theo-lop/lop-6/chuong-i/bai-1/","hoc-theo-lop/lop-6/chuong-viii/bai-35/","hoc-theo-lop/lop-7/chuong-ii/bai-5/"]){
    await go(route);await scheme(theme);
    const pane=p.locator("[data-slm-r3-mistake-pane]");await pane.waitFor({state:"attached"});
    const label=p.locator("article .tabbed-set > .tabbed-labels > label").filter({hasText:"Lỗi thường gặp"});
    await label.click();await pane.waitFor();
    const details=pane.locator(":scope > details[data-slm-r3-mistake]");assert(await details.count()>0,route);
    assert.equal(await pane.locator(":scope > h3").count(),0);
    assert.equal(await pane.locator(":scope > details[open]").count(),0,"Default closed");
    const summary=details.first().locator("summary"),anchor=await summary.getAttribute("id");assert(anchor);
    const before=await receipts(p);await summary.focus();await p.keyboard.press("Enter");
    assert(await details.first().evaluate(d=>d.open),"Keyboard disclosure");await fit();
    await p.keyboard.press("Enter");assert(!await details.first().evaluate(d=>d.open),"Keyboard close");
    assert.equal(await receipts(p),before,"Read-only disclosure");
    await p.screenshot({path:visualDir+"/golden-mistakes-"+route.replaceAll("/","-")+engine+"-"+width+"-"+theme+".png"});
    if(route.includes("lop-7/")){
     await visualSample("mistakes-thcs",pane,theme);
     await summary.click();assert(await details.first().evaluate(d=>d.open));
     await p.screenshot({path:visualDir+"/golden-mistake-open-"+engine+"-"+width+"-"+theme+".png"});
     // A fragment-only navigation has no HTTP response. Test the actual
     // fragment handler and then a separate full document load.
     await summary.click();assert(!await details.first().evaluate(d=>d.open));
     const fragment=route+"#"+encodeURIComponent(anchor);
     await settled();await p.goto(base+fragment,{waitUntil:"domcontentloaded"});await settled();
     await p.locator("details[data-slm-r3-mistake][open]").first().waitFor();
     assert.equal(await p.locator("[data-slm-r3-mistake-pane]:visible").count(),1,"Legacy same-document error link");
     await settled();assert((await p.reload({waitUntil:"domcontentloaded"}))?.ok(),"Reload error deep link");await settled();
     await p.locator("details[data-slm-r3-mistake][open]").first().waitFor();
     assert.equal(await p.locator("[data-slm-r3-mistake-pane]:visible").count(),1,"Legacy error deep link");
    }
   }
   await go("thpt-preview/sgk/chuong-ii/bai-4/");await scheme(theme);
   await p.locator("article .tabbed-labels > label").filter({hasText:"Lỗi thường gặp"}).first().click();
   const reference=p.locator("article .tabbed-block:visible > details.tip");assert(await reference.count()>0);await fit();
   await p.screenshot({path:visualDir+"/golden-mistakes-reference-"+engine+"-"+width+"-"+theme+".png"});await visualSample("mistakes-thpt",p.locator("article .tabbed-block:visible"),theme);
  }
  console.log("PASS Golden THPT illustration, SGK overview, THCS mistake disclosures and legacy hash",engine,width);
  // All actual Written grade cards and links retained, filter exact inventory.
  for(const lower of [false]){
   await go("thpt-preview/thu-vien/tu-luan/");
   const rail=p.locator("[data-slm-written-grade-rail]");await rail.waitFor();
   const grades=lower?[6,7,8,9]:[10,11,12],counts=lower?[9,10,10,10]:[10,11,8];
   const all=p.locator("[data-slm-written-grade]");assert.equal(await all.count(),counts.reduce((a,b)=>a+b,0));
   assert.deepEqual(await rail.locator("button").allTextContents(),grades.map(g=>"Lớp "+g));
   assert.equal(await p.locator("article.md-typeset > p > strong").evaluateAll(ns=>ns.filter(n=>n.textContent.trim()==="Cách làm:").length),0,"Obsolete Written opening on "+p.url());
   if(lower)assert.equal(await p.locator("article.md-typeset > h2").evaluateAll(ns=>ns.filter(n=>n.textContent.trim()==="Theo SGK KNTT").length),0);
   else assert.equal(await p.locator("[data-slm-written-topic-grid] a").count(),22,"Topic Written links must survive");
   for(const theme of ["default","slate"]){await scheme(theme);for(let i=0;i<grades.length;i++){
    const g=grades[i];await rail.getByRole("button",{name:"Lớp "+g,exact:true}).click();
    assert.equal(await p.locator("[data-slm-written-grade]:visible").count(),counts[i]);
    assert.equal(await p.locator('[data-slm-written-grade="'+g+'"]:visible').count(),counts[i]);await fit();
   }}
   const first=p.locator("[data-slm-written-grade]:visible").first();const target=await first.evaluate(a=>a.href);
   assert((await p.request.get(target)).ok(),"Written destination unavailable "+target);
  }
  // New library catalog consumes the exact derived source inventory on both pages.
  for(const models of [false,true]){
   const route="thpt-preview/thu-vien/"+(models?"bai-mau-tieu-bieu/":"tu-luan/");
   await go(route);
   const catalog=p.locator("[data-slm-library-catalog]");await catalog.waitFor();
   const {groups}=await p.locator("#slm-r3-library-projection").evaluate(n=>JSON.parse(n.textContent));
   const items=groups.flatMap(g=>g.items),sgk=groups.filter(g=>g.kind.startsWith("SGK")),topics=groups.filter(g=>g.kind==="Chuyên đề");
   assert.equal(sgk.length,29);assert.equal(topics.length,22);
   assert.equal(new Set(items.filter(q=>!q.legacy).map(q=>q.id)).size,323);
   const unique=new Map(items.map(q=>[q.id,q]));
   assert(items.every(q=>["written","anchor"].includes(q.role)&&q.role===unique.get(q.id).role&&q.model===(q.role==="anchor")),"Exclusive stable THPT role");
   assert.equal([...unique.values()].filter(q=>q.role==="anchor").length,69);
   assert.equal([...unique.values()].filter(q=>q.role==="written").length,256);
   assert.equal(unique.get("HPT-WRI-DEMO-01").role,"written");assert.equal(unique.get("HPT-WRI-DEMO-ANCHOR-01").role,"anchor");
   assert(!items.some(q=>/^THPT-G12-CHI-END-W0[12]$/.test(q.id)||/tu-kiem-tra|readiness|rd1/i.test(q.href)));
   // Whole inventory: real assembled targets, individual model destinations,
   // legacy literal hashes, and canonical payload identity where a query is used.
   if(!models&&engine==="chromium"&&width===390){
    const files=new Map();
    const target=href=>{
     const url=new URL(href,base+route);
     assert(url.origin===new URL(base).origin&&url.pathname.startsWith("/thpt-preview/"),"Foreign destination "+href);
     const file=path.join("site",url.pathname.slice(1),"index.html");
     if(!files.has(file)){assert(fs.existsSync(file),"Missing library target "+file);files.set(file,fs.readFileSync(file,"utf8"))}
     return {url,html:files.get(file)};
    };
    // Independent oracle: read explicit anchor roles from signed source
    // JSON and actual legacy card markup, never from the model filter.
    const refs=JSON.parse(fs.readFileSync("prototypes/thpt/shared-items/exercise-bank/written-references.json","utf8"));
    const anchorSources=new Set(),protectedSources=new Set();
    const collect=o=>{if(!o||typeof o!=="object")return;
     if(typeof o.item_id==="string"&&(o.stem||o.prompt)){
      if(o.anchor_tag===true||o.role==="ANCHOR_TAG")anchorSources.add(o.item_id);
      if(/^CLIENT_SELF_CHECK|SELF_CHECK|RD1/.test(o.role||"")||/SELF_CHECK|RD1/.test(o.placement||""))protectedSources.add(o.item_id);
     }
     Object.values(o).forEach(collect);
    };
    for(const source of new Set(refs.map(q=>q.existing_library_projection?.path).filter(p=>/^docs\/assets\/data\/thpt-.*-public-r\d+\.json$/.test(p||""))))collect(JSON.parse(fs.readFileSync(source,"utf8")));
    for(const g of groups){
     const dest=target(g.route),roleScript=dest.html.match(/id="slm-r3-library-role-map">([\s\S]*?)<\/script>/);
     assert(roleScript,"Missing consumer role map "+g.route);
     const roles=JSON.parse(roleScript[1]);
     for(const [id,role] of Object.entries(roles))if(role==="protected")assert(protectedSources.has(id)&&!unique.has(id),"Unproved exclusion or protected library exposure "+id);
     for(const tag of dest.html.matchAll(/<section\b[^>]*data-thpt-written-canonical="([^"]+)"[^>]*>/g))if(tag[0].includes('data-thpt-kind="anchor"'))anchorSources.add(tag[1]);
     for(const q of g.items){
      assert.equal(roles[q.id],q.role,"Wrong consumer role "+q.id);
      const {url,html}=target(q.href);
      if(q.model)assert(url.hash||url.searchParams.get("item")===q.id,"Model needs individual target "+q.id);
      if(url.pathname.includes("/thu-vien/tu-luan")&&url.hash)assert(html.includes('id="'+decodeURIComponent(url.hash.slice(1))+'"'),"Missing legacy hash "+q.id);
      if(url.searchParams.has("item")){
       assert.equal(url.searchParams.get("item"),q.id);
       const m=html.match(/<script type="application\/json" id="slm-(?:sgk|cd01|topic)-public-bank">([\s\S]*?)<\/script>/);
       assert(m,"Missing public destination payload "+q.id);const raw=JSON.parse(m[1]);
       assert([...Object.values(raw.items||{}),...Object.values(raw.written_records||{})].some(x=>x.item_id===q.id&&x.content_version===q.version&&x.exercise_type==="WRITTEN"),"Wrong destination identity "+q.id);
      }
     }
    }
    for(const q of unique.values()){
     assert(!protectedSources.has(q.id),"Protected source in library "+q.id);
     assert.equal(q.role,anchorSources.has(q.id)?"anchor":"written","Source-derived role "+q.id);
    }
    const supplementary=sgk.filter(g=>g.kind==="SGK · Toán 12"&&["EXP","YEAR"].includes(g.number));
    assert.equal(supplementary.flatMap(g=>g.items).length,26);
    assert(supplementary.every(g=>g.items.every(q=>q.href===g.route&&!q.model)),"G12 supplementary group contract");
    console.log("PASS all library route files, canonical query targets and legacy hashes",files.size);
   }
   const rail=catalog.locator("[data-slm-library-topic-rail]"),pathRail=catalog.locator("[data-slm-library-path-rail]");
   const count=gs=>models?gs.reduce((n,g)=>n+g.items.filter(q=>q.role==="anchor").length,0):gs.filter(g=>g.items.some(q=>q.role==="written")).length;
   for(const theme of ["default","slate"]){
    await scheme(theme);await pathRail.getByRole("button",{name:"SGK",exact:true}).click();
    for(const grade of [10,11,12]){
     await catalog.getByRole("button",{name:"Lớp "+grade,exact:true}).click();
     const selected=sgk.filter(g=>g.kind==="SGK · Toán "+grade);
     assert.equal(await catalog.locator("[data-slm-written-grade]:visible").count(),count(selected));await fit();
     if(models)for(const ch of [...new Set(selected.map(g=>g.number))]){
      await catalog.locator("[data-slm-library-chapter-rail] button[data-value='"+ch+"']").click();
      assert.equal(await catalog.locator("[data-slm-written-grade]:visible").count(),count(selected.filter(g=>g.number===ch)));
     }
    }
    await pathRail.getByRole("button",{name:"Chuyên đề",exact:true}).click();assert(await catalog.locator("[data-slm-written-grade-rail]").isHidden());
    assert.equal(await rail.locator("button").count(),22);
    await rail.getByRole("button",{name:"CĐ01",exact:true}).focus();await p.keyboard.press("End");
    assert.equal(await rail.getByRole("button",{name:"CĐ22",exact:true}).getAttribute("aria-pressed"),"true");
    for(const g of topics){
     await rail.getByRole("button",{name:"CĐ"+g.number,exact:true}).click();
     assert.equal(await catalog.locator("[data-slm-written-topic-grid] a:visible").count(),count([g]));
     await fit();
    }
    await rail.getByRole("button",{name:"CĐ12",exact:true}).click();
    await p.screenshot({path:visualDir+"/library-"+(models?"models":"written")+"-"+engine+"-"+width+"-"+theme+".png"});
    await visualSample(models?"library-models":"library-written",catalog,theme);
   }
   if(models){
    for(const [chapter,topic,id] of [["I","01","THPT-G10-CHI-W02-ANCHOR"],["III","12","THPT-G10-CHIII-W06-ANCHOR"]]){
     await go(route);await catalog.waitFor();
     await catalog.locator("[data-slm-library-chapter-rail] button[data-value='"+chapter+"']").click();
     const link=catalog.locator("[data-slm-library-item='"+id+"']:visible");
     assert.equal(await link.count(),1,"SGK representative "+id);
     const before=await receipts(p);await link.click();
     // The static source card precedes the canonical runtime replacement.
     // Bind to the actual post-initialization disclosure, not the temporary
     // <details> from assembled HTML that may be removed during a click.
     const original=p.locator("[data-thpt-written-canonical='"+id+"']");await original.waitFor();
     assert.equal(await original.count(),1);
     await p.locator('article.md-typeset[data-sgk-bank-ready="1"]').waitFor({state:"attached"});
     const rendered=original.locator("[data-thpt-canonical-item='"+id+"']");
     await rendered.waitFor();assert.equal(await rendered.count(),1);
     const solution=rendered.locator('details[data-cd01-disclosure="solution"]');
     assert.equal(await solution.count(),1,"Canonical solution "+id);
     assert(!await solution.evaluate(n=>n.open),"Default closed "+id);
     await solution.locator("summary").click();
     await solution.locator("[data-cd01-bank-review]").waitFor({state:"visible"});
     assert(await solution.evaluate(n=>n.open),"Actual opened solution "+id);
     assert.equal(await receipts(p),before);
     await go(route);await catalog.waitFor();
     await pathRail.getByRole("button",{name:"Chuyên đề",exact:true}).click();
     await rail.getByRole("button",{name:"CĐ"+topic,exact:true}).click();
     const topicLink=catalog.locator("[data-slm-library-item='"+id+"']:visible");assert.equal(await topicLink.count(),1,"Topic representative "+id);
     await topicLink.click();
     const modal=p.locator("dialog[open]");await modal.waitFor();
     for(const theme of ["default","slate"]){await scheme(theme);await checkFrame(modal,theme);}
     assert.equal(await modal.locator("[data-thpt-canonical-item='"+id+"']").count(),1);
     const details=modal.locator("details").first();if(await details.count())await details.locator("summary").click();
     assert.equal(await receipts(p),before);await p.keyboard.press("Escape");await modal.waitFor({state:"hidden"});
    }
   }else{
    await pathRail.getByRole("button",{name:"SGK",exact:true}).click();
    await catalog.getByRole("button",{name:"Lớp 10",exact:true}).click();
    const chapterVI=catalog.locator('[data-slm-written-grade="10"][data-slm-library-chapter="VI"]:visible');
    assert.equal(await chapterVI.count(),1,"Exactly one visible G10 ChVI group");
    const destination=await chapterVI.evaluate(a=>a.href);
    assert.equal(new URL(destination).hash,"#hpt-g10-chvi-wri-15-01","Preserve original G10 ChVI target");
    await chapterVI.click();
    const original=p.locator("#hpt-g10-chvi-wri-15-01");await original.waitFor();
    assert.equal(await p.locator("[data-thpt-written-canonical]").count(),10);
    assert.equal(await p.locator('[data-slm-written-role="anchor"]:visible').count(),0,"Ordinary native group must not expose models");
    for(const id of ["tu-luan-thuong-demo","bai-mo-neo-demo"]){
     await settled();await p.goto(base+route+"#"+id,{waitUntil:"domcontentloaded"});await settled();await p.locator("#"+id).waitFor();
    }
    // Group entries land on existing public practice and open the native
    // Written tile, never the first record of an unrelated mixed group.
    if(width===820){
     const before=await receipts(p);
     await go(route);await catalog.waitFor();
     await pathRail.getByRole("button",{name:"Chuyên đề",exact:true}).click();
     await rail.getByRole("button",{name:"CĐ12",exact:true}).click();
     const topicGroup=catalog.locator('[data-slm-library-topic="12"]:visible');
     assert.equal(await topicGroup.count(),1);assert.equal(new URL(await topicGroup.evaluate(a=>a.href)).search,"");
     await topicGroup.click();await p.locator("[data-slm-r3-written-open]").click();
     const modal=p.locator("dialog[open]");await modal.waitFor();
     const current=await modal.locator("[data-thpt-canonical-item]").first().getAttribute("data-thpt-canonical-item");
     assert(topics.find(g=>g.number==="12").items.some(q=>q.id===current&&q.role==="written"),"Topic ordinary Written group source");
     await p.keyboard.press("Escape");await modal.waitFor({state:"hidden"});
     const r5=fs.existsSync("prototypes/thpt/shared-items/exercise-bank/items/sgk-six-chapters-r5.json");
     if(r5){
      const g11=sgk.find(g=>g.kind==="SGK · Toán 11"&&g.number==="EXP");
      const model=g11?.items.find(q=>q.id==="THPT-G11-SUPP-E01-W01");
      const written=g11?.items.find(q=>q.id==="THPT-G11-SUPP-E01-W02");
      assert.equal(model?.role,"anchor","Grade 11 library role: worked model");
      assert.equal(written?.role,"written","Grade 11 library role: ordinary Written");
      const libraryUrl=base+"thpt-preview/thu-vien/tu-luan/";
      for(const q of [model,written]){
       const href=new URL(q.href,libraryUrl);
       assert.equal(href.hash,"#"+q.id.toLowerCase(),"Preserve exact Grade 11 library target");
       assert((await p.goto(href.href,{waitUntil:"commit"}))?.ok(),href.href);
       if(q.role==="anchor"){
        await p.waitForURL(u=>u.pathname.endsWith("/lop-11/bo-sung/ly-thuyet/")&&u.hash==="#"+q.id);
        const heading=p.locator('article [id="'+q.id+'"]');
        await heading.waitFor({state:"visible"});
        assert.match(await heading.textContent(),/Bài mẫu/u);
        assert.equal(await modal.count(),0,"Model does not open the ordinary Written modal");
       }else{
        await modal.waitFor();
        const record=modal.locator('[data-thpt-canonical-item="'+q.id+'"]');
        await record.waitFor();
        assert.equal(await modal.locator('[data-thpt-canonical-item="'+model.id+'"]').count(),0);
        await record.locator('details[data-cd01-disclosure="solution"]').waitFor({state:"visible"});
        await p.keyboard.press("Escape");await modal.waitFor({state:"hidden"});
       }
       assert.equal(await receipts(p),before,"Grade 11 library navigation is read-only");
      }
      for(const [chapter,id] of [["EXP","THPT-G12-EXP01-W01"],["YEAR","THPT-G12-YE-W01"]]){
       await go(route);await catalog.waitFor();await catalog.getByRole("button",{name:"Lớp 12",exact:true}).click();
       const group=catalog.locator('[data-slm-written-grade="12"][data-slm-library-chapter="'+chapter+'"]:visible');
       const entry=sgk.find(g=>g.kind==="SGK · Toán 12"&&g.number===chapter)?.items.find(q=>q.id===id);
       assert.equal(entry?.role,"written");
       assert.equal(await group.count(),1);await group.click();
       const bank=await p.locator('#slm-sgk-public-bank[data-slm-bank-profile="SIX_CHAPTERS_R5"]').evaluate(n=>JSON.parse(n.textContent));
       assert.equal(bank.chapter,"R5_"+chapter);
       assert.equal(bank.written_records[id]?.content_version,entry.version);
       assert.equal(bank.written_records[id]?.auto_grade,false);
       const targets=Object.entries(bank.groups).filter(([,ids])=>ids.includes(id));
       assert.equal(targets.length,1,"Exact canonical Written group");
       const [[collection,ids]]=targets, key=collection.split(":").at(-2);
       await p.locator('[data-slm-chapter-group="'+key+'"]').click();await modal.waitFor();
       for(let i=0;i<ids.indexOf(id);i++)await modal.getByRole("button",{name:"Bài tiếp →",exact:true}).click();
       const record=modal.locator('[data-thpt-canonical-item="'+id+'"]');await record.waitFor();
       await record.locator('details[data-cd01-disclosure="solution"]').waitFor({state:"visible"});
       await p.keyboard.press("Escape");await modal.waitFor({state:"hidden"});
       assert.equal(await receipts(p),before,"Grade 12 library navigation is read-only");
      }
     }else{
      await go("thpt-preview/sgk/lop-11/bo-sung/luyen-tap-trai-nghiem/");
      await p.locator('[data-g11-supp-open="E01-SGK_WRITTEN"]').waitFor();
      await p.locator('[data-g11-supp-open="E01-SGK_ANCHOR"]').click();await modal.waitFor();
      assert.equal(await modal.locator("#thpt-g11-supp-e01-w01").count(),1,"G11 model native group");
      assert.equal(await modal.locator("#thpt-g11-supp-e01-w02").count(),0,"G11 model excludes ordinary Written");
      await p.keyboard.press("Escape");await modal.waitFor({state:"hidden"});
      for(const [chapter,button,id] of [["EXP",'[data-g12-xp-open="EXP01-SGK_WRITTEN"]',"THPT-G12-EXP01-W01"],["YEAR",'[data-g12-ye-open="WRITTEN"]',"THPT-G12-YE-W01"]]){
       await go(route);await catalog.waitFor();await catalog.getByRole("button",{name:"Lớp 12",exact:true}).click();
       const group=catalog.locator('[data-slm-written-grade="12"][data-slm-library-chapter="'+chapter+'"]:visible');
       assert.equal(await group.count(),1);await group.click();await p.locator(button).click();
       await modal.waitFor();assert.equal(await modal.locator('[data-thpt-canonical-item="'+id+'"]').count(),1,"Actual supplementary Written");
       await p.keyboard.press("Escape");await modal.waitFor({state:"hidden"});
      }
     }
     assert.equal(await receipts(p),before,"Opening public Written groups must not write receipts");
    }
   }
  }
  console.log("PASS library projection/filter, public Golden model link, legacy Written targets",engine,width);
  // Landing and shared summary icon: test actual built UI, not a mock.
  await go("thpt-preview/thu-vien/");
  const entries=p.locator(".math-library-entry-grid > [data-slm-r3-catalog-card]");await entries.first().waitFor();
  assert.equal(await entries.count(),3);assert.deepEqual(await entries.locator(".slm-r3-catalog-copy strong").allTextContents(),["Bài tập tự luận","Bài mẫu tiêu biểu","Bản đồ kỹ năng"]);
  for(const a of await entries.all())assert((await p.request.get(await a.evaluate(n=>n.href))).ok(),"Library landing link");
  for(const theme of ["default","slate"]){
   await scheme(theme);await fit();await p.screenshot({path:visualDir+"/library-landing-"+engine+"-"+width+"-"+theme+".png"});
   await visualSample("library-landing",p.locator(".math-library-entry-grid"),theme);
  }
  for(const [name,route] of [["skill-map","thpt-preview/thu-vien/ban-do-ky-nang/"],["progress","thpt-preview/tien-do/"]]){
   await go(route);const panel=p.locator("[data-slm-r3-progress]");await panel.waitFor();
   const before=await p.evaluate(()=>localStorage.getItem("toan-thcs-practice-v1"));
   const fold=panel.locator(".slm-r3-progress-fold").first(),summary=fold.locator(":scope > summary");
   const nested=fold.locator(":scope > .slm-r3-progress-tree > .slm-r3-progress-fold").first(),sub=nested.locator(":scope > summary");
   for(const theme of ["default","slate"]){
    await scheme(theme);
    assert.equal(await summary.evaluate(n=>getComputedStyle(n,"::before").content),"none","Leading decorative icon");
    assert(!await fold.evaluate(n=>n.open));await summary.click();assert(await fold.evaluate(n=>n.open));
    await sub.waitFor();assert.equal(await sub.evaluate(n=>getComputedStyle(n,"::before").content),"none","Nested icon");
    assert(!await nested.evaluate(n=>n.open));await sub.focus();await p.keyboard.press("Enter");assert(await nested.evaluate(n=>n.open));
    await fit();await p.screenshot({path:visualDir+"/library-"+name+"-"+engine+"-"+width+"-"+theme+".png"});
    await visualSample("library-"+name,fold,theme);
    await sub.click();assert(!await nested.evaluate(n=>n.open));await summary.click();assert(!await fold.evaluate(n=>n.open));
    assert.equal(await p.evaluate(()=>localStorage.getItem("toan-thcs-practice-v1")),before,"Summary navigation must not mutate evidence");
   }
  }
  console.log("PASS library landing and read-only skill-map/progress folds",engine,width);
  if(width===820){
   // Read back actual R5 membership with isolated, disposable receipt data.
   const key="toan-thcs-practice-v1",original=await p.evaluate(k=>localStorage.getItem(k),key);
   const index=await p.locator("#slm-r3-progress-index").evaluate(n=>JSON.parse(n.textContent));
   const r5=index.sgk.flatMap(g=>g.chapters.filter(c=>c.key.startsWith("R5_")).map(c=>({...c,grade:g.grade})));
   assert.deepEqual(r5.map(c=>[c.grade,c.key,c.ids.length]),[[10,"R5_EXP",13],[10,"R5_YEAR",34],[11,"R5_EXP",27],[11,"R5_YEAR",41],[12,"R5_EXP",39],[12,"R5_YEAR",21]]);
   assert.equal(index.sgk.flatMap(g=>g.chapters).flatMap(c=>c.lessons).length,79);
   const fixture={questions:{},tags:{},observed_signals:[],thpt_submission_receipts:{}};
   const add=(prefix,id,correct,day)=>{
    const q=fixture.questions[id]||={attempted:0,correct:0};q.attempted++;q.correct+=Number(correct);
    fixture.thpt_submission_receipts[prefix+"-"+String(day).padStart(32,"0")]={submitted_at:new Date(Date.UTC(2026,0,day)).toISOString(),items:[{id,correct}]};
   };
   const prefix=c=>"thpt-sgk-g"+c.grade+"-"+c.key.toLowerCase().replace(/_/g,"-");
   for(const [i,c] of r5.entries())add(prefix(c),c.ids[0],true,i+1);
   const legacy=index.sgk.flatMap(g=>g.chapters.filter(c=>c.key.startsWith("SUPPLEMENT_")).map(c=>({...c,grade:g.grade})))[0];
   assert(legacy&&legacy.ids.length);
   add(prefix(legacy),legacy.ids[0],false,1);
   const ordinary=index.sgk.flatMap(g=>g.chapters.filter(c=>c.key.startsWith("CH")).map(c=>({...c,grade:g.grade})));
   const shared=ordinary.flatMap(c=>c.lessons.flatMap(l=>l.ids.filter(id=>c.lessons.filter(x=>x.ids.includes(id)).length===1&&index.topic.some(t=>t.ids.includes(id))).map(id=>({c,id})) ))[0];
   const ordinaryCase=shared||ordinary.flatMap(c=>c.lessons.flatMap(l=>l.ids.filter(id=>c.lessons.filter(x=>x.ids.includes(id)).length===1).map(id=>({c,id}))))[0];
   assert(ordinaryCase,"Existing unambiguous SGK lesson ID");
   const topic=shared?index.topic.find(t=>t.ids.includes(shared.id)):index.topic.find(t=>t.ids.length);
   assert(topic,"Existing Chuyên đề item");
   add(prefix(ordinaryCase.c),ordinaryCase.id,true,2);
   add("thpt-"+topic.key.toLowerCase(),shared?shared.id:topic.ids[0],false,3);
   fixture.questions[ordinaryCase.id].attempted++;
   try{
    await p.evaluate(([k,v])=>localStorage.setItem(k,v),[key,JSON.stringify(fixture)]);
    const saved=await p.evaluate(k=>localStorage.getItem(k),key);
    await go("thpt-preview/tien-do/");
    const readback=p.locator("[data-slm-r3-progress]");await readback.waitFor();
    const sgk=readback.locator('[data-progress-path="sgk"]'),cd=readback.locator('[data-progress-path="topic"]');
    assert.equal(await sgk.locator('[data-progress-metric="units"] strong').textContent(),"1/79");
    assert.equal(await sgk.locator('[data-progress-metric="ratio"] strong').textContent(),"7/8");
    assert.match(await sgk.locator('[data-progress-metric="r5-units"]').textContent(),/6\/6$/);
    assert.equal(await cd.locator('[data-progress-metric="ratio"] strong').textContent(),"0/1");
    assert.equal(await sgk.locator("a").getAttribute("href"),r5.at(-1).route);
    assert((await p.request.get(await sgk.locator("a").evaluate(n=>n.href))).ok(),"R5 latest overview link");
    assert.match(await readback.textContent(),/1 lượt trả lời trước đây chưa xác định được hành trình/);
    assert.match(await readback.textContent(),/trước R5/);
    assert.equal(await p.evaluate(k=>localStorage.getItem(k),key),saved,"Progress must be read-only");
    await go("thpt-preview/thu-vien/ban-do-ky-nang/");
    const skill=p.locator("[data-slm-r3-progress]");await skill.waitFor();
    for(const c of r5){
     const summary=skill.locator("summary").filter({hasText:new RegExp("^Lớp "+c.grade+" · "+c.title+"$")});
     assert.equal(await summary.count(),1);
     const href=await summary.evaluate(n=>n.parentElement.querySelector("a").href);
     assert((await p.request.get(href)).ok(),"R5 skills overview link");
    }
    assert.equal(await p.evaluate(k=>localStorage.getItem(k),key),saved,"Skill map must be read-only");
   }finally{
    await p.evaluate(([k,v])=>v===null?localStorage.removeItem(k):localStorage.setItem(k,v),[key,original]);
   }
   console.log("PASS R5 progress readback, shared ID separation, history and links",engine,width);
  }

  // Actual CĐ Micro item: shared formative controls, original answer,
  // no evidence before submit, assisted and deliberate new attempt.
  await go("kien-thuc/02-so-va-phep-tinh/");
  const micro=p.locator('[data-thcs-cd-application="NUM02MICRO_001"] [data-slm-public-formative]');
  await micro.waitFor({state:"visible"});
  const q=JSON.parse(fs.readFileSync("docs/assets/data/practice/02-so-va-phep-tinh-micro-v1.json","utf8")).questions.find(q=>q.id==="NUM02MICRO_001");
  const count=()=>p.evaluate(id=>JSON.parse(localStorage.getItem("toan-thcs-practice-v1")||"{}").questions?.[id]?.attempted||0,q.id);
  const microProgress=()=>p.evaluate(()=>JSON.parse(localStorage.getItem("toan-thcs-practice-v1")||"{}").thcs_topic_progress?.["02-so-va-phep-tinh"]||{attempted:0,correct:0,recent:[]});
  const beforeMicro=await count(),beforeMicroProgress=await microProgress(),beforeMicroReceipts=await receipts(p);
  const microSubmit=micro.locator(".thpt-r4-formative-submit"),microLabels=micro.locator("[data-slm-answer-layout]>label");
  assert.equal(await microSubmit.textContent(),"Nộp đáp án");assert.equal(await microLabels.count(),4);
  const order=q.options.map((_,i)=>(i+Number(q.id.slice(-3)))%q.options.length);
  await microLabels.nth(order.indexOf(q.answer)).click();assert.equal(await count(),beforeMicro);
  assert.deepEqual(await microProgress(),beforeMicroProgress,"No progress write before submission");
  await microSubmit.click();assert.equal(await count(),beforeMicro+1);
  assert.equal(await micro.locator(".thpt-r4-formative-feedback").textContent(),"Đúng!");
  assert.equal(await microSubmit.textContent(),"Làm lại");
  await microSubmit.click();assert.equal(await count(),beforeMicro+1);
  const solution=micro.locator('details[data-cd01-disclosure="solution"]');
  await solution.locator("summary").click();await solution.locator(".thpt-r4-formative-reveal").waitFor();
  assert.equal(await count(),beforeMicro+1,"Reading solution must not write");
  const wrong=order.findIndex(i=>i!==q.answer);
  await microLabels.nth(wrong).click();await microSubmit.click();assert.equal(await count(),beforeMicro+2);
  assert.equal(await micro.locator(".thpt-r4-formative-feedback").textContent(),"Sai.");
  assert(await p.evaluate(id=>JSON.parse(localStorage.getItem("toan-thcs-practice-v1")).questions[id].full_solution_views>0,q.id));
  const topicProgress=await microProgress();
  assert.equal(topicProgress.attempted,beforeMicroProgress.attempted+2);
  assert.equal(topicProgress.correct,beforeMicroProgress.correct+1);
  assert.equal(topicProgress.latest_wrong.question_id,q.id);
  assert.equal(topicProgress.latest_wrong.part,"knowledge");
  assert.equal(topicProgress.latest_wrong.correct,false);
  assert(Number.isFinite(Date.parse(topicProgress.latest_wrong.at)));
  assert.equal(await receipts(p),beforeMicroReceipts,"CĐ must not emit an SGK receipt");
  console.log("PASS shared CĐ application controls, canonical answer, journey attribution and evidence",engine,width);
  // THCS C3: all real SGK chapters and reviewed legacy Written/CĐ25 sources.
  // Keep the accepted C2 interaction cases and verify complete navigation.
  await go("luyen-tap/tu-luan/");
  const lowerCat=p.locator("[data-slm-library-catalog]");await lowerCat.waitFor();
  const lowerData=await p.locator("#slm-r3-library-projection").evaluate(n=>JSON.parse(n.textContent));
  assert.equal(lowerData.program,"THCS");assert.equal(lowerData.groups.length,64);assert.equal(lowerData.pilot,undefined);
  const lowerRows=lowerData.groups.flatMap(g=>g.items),lowerIds=new Map();
  for(const q of lowerRows){if(lowerIds.has(q.id))assert.deepEqual(q,lowerIds.get(q.id),"Cross-path record drift");lowerIds.set(q.id,q);}
  const r2Written=require("./thcs-written-r2-approved.json").entries,r2Count=r2Written.length,r2Topics=r2Written.reduce((n,e)=>n+e.topics.length,0);
  assert.equal(lowerRows.length,528+r2Count+r2Topics);assert.equal(lowerIds.size,294+r2Count);
  assert.equal([...lowerIds.values()].filter(q=>q.role==="anchor").length,44);
  assert.equal([...lowerIds.values()].filter(q=>q.role==="written").length,250+r2Count);
  const wxSource=JSON.parse(fs.readFileSync("docs/assets/data/written-exercises/written-exercise-library-v1.json","utf8"));
  for(const x of wxSource.exercises)assert.equal(lowerIds.get(x.exercise_id).role,x.exercise_kind==="anchor"?"anchor":"written","Source role "+x.exercise_id);
  // Owner LIVE delta: exercise all 87 approved cards through the real shared
  // renderer. Preserve other links, check the exact topic and an actual built
  // anchor for every redirected Core link; the academic catalog stays locked.
  if(width===820&&engine==="chromium"){
   const rendered=await p.evaluate(async ids=>{
    const rows=[];
    for(const id of ids){
     const host=document.createElement("div");
     const card=await window.SLMWrittenLibraryV1.renderItem(id,host);
     rows.push({id,links:[...card.querySelectorAll(".written-exercise-links a")].map(a=>({href:a.href,label:a.textContent}))});
    }
    return rows;
   },wxSource.exercises.map(x=>x.exercise_id));
   let changed=0;
   for(const {id,links} of rendered){
    const old=wxSource.exercises.find(x=>x.exercise_id===id).remediation_links;
    assert.equal(links.length,old.length);
    for(const [i,l] of old.entries()){
     const target=new URL(links[i].href),previous=new URL(l.href.replace(/^\.\.\//,""),base);
     if(!previous.pathname.endsWith("/core/")){assert.equal(target.href,previous.href,"Unrelated review route "+id);continue;}
     assert.equal(target.pathname,previous.pathname.replace(/core\/$/,""),"Review topic "+id);
     assert(target.hash&&!/Core|Practice Room/.test(links[i].label),"Learner review anchor "+id);
     const html=fs.readFileSync(path.join("site",target.pathname.slice(1),"index.html"),"utf8");
     assert(html.includes('id="'+decodeURIComponent(target.hash.slice(1))+'"'),"Missing reviewed knowledge target "+id+" "+target.hash);
     changed++;
    }
   }
   assert.equal(changed,78);
   console.log("PASS all 78 Written Core review links target existing Knowledge anchors");
  }
  assert(lowerRows.every(q=>q.model===(q.role==="anchor")&&(["written","anchor"].includes(q.role))));
  assert([...lowerIds.values()].filter(q=>q.origin==="anchor25").every(q=>q.role==="anchor"));
  assert([...lowerIds.values()].every(q=>/^[a-f0-9]{64}$/.test(q.digest)));
  assert.equal(lowerData.groups.filter(g=>g.kind==="Chuyên đề").reduce((n,g)=>n+g.items.length,0),294+r2Topics);
  assert.equal(lowerData.groups.filter(g=>g.kind.startsWith("SGK")).reduce((n,g)=>n+g.items.length,0),234+r2Count);
  const lowerBefore=await p.evaluate(()=>localStorage.getItem("toan-thcs-practice-v1"));
  const lowerGrades=lowerCat.locator("[data-slm-written-grade-rail] button");
  assert.deepEqual(await lowerGrades.allTextContents(),["Lớp 6","Lớp 7","Lớp 8","Lớp 9"]);
  await lowerGrades.first().click();assert(await lowerCat.locator("[data-slm-lower-group]:visible").count()>0);
  await lowerGrades.first().focus();await p.keyboard.press("End");assert.equal(await lowerGrades.last().getAttribute("aria-pressed"),"true");
  assert.equal(await lowerCat.locator("[data-slm-library-chapter-rail] button").last().textContent(),"Chương X");
  await lowerGrades.nth(2).click();
  await lowerCat.locator('[data-slm-library-chapter-rail] button[data-value="III"]').click();
  const geomGroup=lowerCat.locator('[data-slm-lower-group="sgk:hbh-dau-hieu"]:visible');assert.equal(await geomGroup.count(),1);
  for(const theme of ["default","slate"]){
   await scheme(theme);await fit();await p.screenshot({path:visualDir+"/lower-pilot-written-"+engine+"-"+width+"-"+theme+".png"});
   await visualSample("lower-c3-catalog",lowerCat,theme);
  }
  await geomGroup.click();const chooser=p.locator("dialog[data-slm-lower-library-chooser][open]");await chooser.waitFor();
  assert.equal(await chooser.locator("[data-slm-library-item]").count(),2);
  const nativeGeom="THCS-G8-CHIII-B12-W01";
  const canonicalNativeHref=q=>{const u=new URL(q.href,base+"luyen-tap/tu-luan/");u.searchParams.delete("pilotItem");return u.href;};
  assert.equal(await chooser.locator('[data-slm-library-item="'+nativeGeom+'"]').evaluate(n=>n.href),canonicalNativeHref(lowerIds.get(nativeGeom)));
  await p.keyboard.press("Escape");await chooser.waitFor({state:"hidden"});assert(await geomGroup.evaluate(n=>document.activeElement===n));
  await lowerCat.locator('[data-slm-library-path-rail] button[data-value="topic"]').click();
  const lowerTopics=lowerCat.locator("[data-slm-library-topic-rail] button");
  assert.deepEqual(await lowerTopics.allTextContents(),Array.from({length:25},(_,i)=>"CĐ"+String(i+1).padStart(2,"0")));
  await lowerTopics.first().click();assert.equal(await lowerCat.locator(".slm-library-status").textContent(),"Chưa có bài tự luận trong mục này.");
  await lowerTopics.first().focus();await p.keyboard.press("End");assert.equal(await lowerTopics.last().getAttribute("aria-pressed"),"true");
  const lowerTopicRail=lowerCat.locator("[data-slm-library-topic-rail]");
  if(width===390)assert(await lowerTopicRail.evaluate(n=>n.scrollWidth>n.clientWidth&&n.scrollLeft>0),"Independent horizontal topic scroll");
  await lowerTopicRail.locator('button[data-value="16"]').click();const topicGeom=lowerCat.locator('[data-slm-lower-group="sgk:hbh-dau-hieu"]:visible');await topicGeom.click();
  await chooser.waitFor();assert.equal(await chooser.locator('[data-slm-library-item="'+nativeGeom+'"]').evaluate(n=>n.href),canonicalNativeHref(lowerIds.get(nativeGeom)));
  await chooser.locator('[data-slm-library-item="'+nativeGeom+'"]').click();
  const writtenModal=p.locator("dialog[data-slm-lower-item-modal][open]");
  const geomCard=writtenModal.locator('[data-thpt-canonical-item="'+nativeGeom+'"]');await geomCard.waitFor();
  assert.equal(new URL(p.url()).hash,"#"+nativeGeom.toLowerCase());
  assert.equal(await geomCard.count(),1);
  assert.equal(await geomCard.getAttribute("data-cd01-bank-version"),lowerIds.get(nativeGeom).version);
  assert.equal(await geomCard.locator(".thpt-r4-formative-submit,input").count(),0);
  const geomSolution=geomCard.locator('[data-cd01-disclosure="solution"]');
  assert(!await geomSolution.evaluate(n=>n.open));await geomSolution.locator("summary").click();
  await geomSolution.locator("[data-cd01-bank-review]").waitFor();assert((await geomSolution.innerText()).includes("Rubric tự đối chiếu"));
  for(const theme of ["default","slate"]){await scheme(theme);await fit();await checkFrame(writtenModal,theme);await visualSample("lower-c3-modal-geometry",geomCard,theme);}
  const chapterPath=new URL(p.url()).pathname;
  await writtenModal.locator("[data-thpt-modal-close]").click();await writtenModal.waitFor({state:"hidden"});
  // The local close event clears the item address; modal invisibility alone
  // can precede that update. Record the actual settled chapter URL.
  await p.waitForURL(u=>u.pathname===chapterPath&&!u.searchParams.has("pilotItem")&&!u.searchParams.has("slmReturn")&&!u.hash,{waitUntil:"commit"});
  const chapterUrl=p.url(),supplement=p.locator('[data-slm-written-uniform] [data-slm-library-item="WX16-QUAD-001"]');
  const supplementHref=await supplement.evaluate(n=>n.href),expectedHref=new URL(lowerIds.get("WX16-QUAD-001").href,base+"luyen-tap/tu-luan/");
  expectedHref.pathname=expectedHref.pathname.replace(/bai-tap\/$/,"tu-luan/");expectedHref.searchParams.set("pilotItem","WX16-QUAD-001");
  assert.equal(supplementHref,expectedHref.href);
  await supplement.click();
  const legacyGeomCard=writtenModal.locator("#wx16-quad-001");await legacyGeomCard.waitFor();
  assert.equal(new URL(p.url()).pathname,expectedHref.pathname);assert.equal(await legacyGeomCard.count(),1);
  assert.equal(await legacyGeomCard.getAttribute("data-thpt-canonical-item"),"WX16-QUAD-001");
  assert(await legacyGeomCard.locator('[data-help-target="hints"]').count(),"Reviewed hint overlay retained");
  await legacyGeomCard.locator('[data-help-target="solution"]').click();await legacyGeomCard.locator('[data-help-panel="solution"]:visible').waitFor();
  assert.equal(await p.evaluate(()=>localStorage.getItem("toan-thcs-practice-v1")),lowerBefore);
  for(const theme of ["default","slate"]){await scheme(theme);await fit();await checkFrame(writtenModal,theme);await visualSample("lower-c3-topic-written",legacyGeomCard,theme);}
  await writtenModal.locator("[data-thpt-modal-close]").click();await p.waitForURL(u=>u.href===chapterUrl,{waitUntil:"commit"});await supplement.waitFor();
  await back();await lowerCat.waitFor();assert.equal(new URL(p.url()).searchParams.get("topic"),"CT16");assert.equal(await lowerCat.locator('[data-slm-library-topic-rail] button[data-value="16"]').getAttribute("aria-pressed"),"true");assert.equal(await p.locator("dialog[data-slm-lower-library-chooser][open]").count(),0);
  const wxGroup=lowerCat.locator('[data-slm-lower-group="'+lowerIds.get("WX16-QUAD-001").groupKey+'"]:visible');
  assert.equal(await wxGroup.count(),1);await wxGroup.click();
  if(lowerData.groups.find(g=>g.kind==="Chuyên đề"&&g.number==="16").items.filter(q=>q.groupKey===lowerIds.get("WX16-QUAD-001").groupKey&&q.role==="written").length>1){await chooser.waitFor();await chooser.locator('[data-slm-library-item="WX16-QUAD-001"]').click();}
  await legacyGeomCard.waitFor();assert.equal(new URL(p.url()).pathname,expectedHref.pathname);
  await back();await lowerCat.waitFor();assert.equal(new URL(p.url()).searchParams.get("topic"),"CT16");
  await go("luyen-tap/bai-mau-tieu-bieu/");const lowerModels=p.locator("[data-slm-library-catalog]");await lowerModels.waitFor();
  assert.equal(await lowerModels.locator("[data-slm-library-topic-rail] button").count(),25);
  await lowerModels.locator('[data-slm-written-grade-rail] button[data-grade="9"]').click();
  const modelLink=lowerModels.locator('[data-slm-library-item="WX09-SYS-003"]:visible');assert.equal(await modelLink.count(),1);
  const modelHref=new URL(lowerIds.get("WX09-SYS-003").href,base+"luyen-tap/tu-luan/");modelHref.pathname=new URL(base+"luyen-tap/bai-mau-tieu-bieu/").pathname;modelHref.searchParams.set("topic","CT09");modelHref.searchParams.set("pilotItem","WX09-SYS-003");
  assert.equal(await modelLink.evaluate(n=>n.href),modelHref.href);
  await lowerModels.locator('[data-slm-library-path-rail] button[data-value="topic"]').click();
  await lowerModels.locator('[data-slm-library-topic-rail] button[data-value="01"]').click();
  assert.equal(await lowerModels.locator(".slm-library-status").textContent(),"Chưa có bài mẫu được tuyển chọn trong mục này.");
  await lowerModels.locator('[data-slm-library-topic-rail] button[data-value="09"]').click();
  assert.equal(await lowerModels.locator('[data-slm-library-item="WX09-SYS-003"]:visible').evaluate(n=>n.href),modelHref.href);
  await lowerModels.locator('[data-slm-library-topic-rail] button[data-value="25"]').click();
  assert.equal(await lowerModels.locator("[data-slm-library-item]:visible").count(),11);
  assert((await lowerModels.locator('[data-slm-library-item="A25-003"]').innerText()).includes("chưa có lời giải sâu"));
  // All 11 canonical A25 items on one representative viewport, deep and
  // overview examples on every engine/width. Actual modal uses source HTML.
  const a25Ids=width===820&&engine==="chromium"?[...lowerIds.values()].filter(q=>q.origin==="anchor25").map(q=>q.id):["A25-003","A25-009"];
  for(const id of a25Ids){
   const item=lowerModels.locator('[data-slm-library-item="'+id+'"]:visible');
   const href=await item.evaluate(n=>n.href),before=p.url(),evidence=await paperEvidence();
   await item.click();
   const modal=p.locator('dialog[data-slm-lower-item-modal="'+id+'"][open]'),card=modal.locator('[data-slm-anchor25="'+id+'"]'),stem=card.locator("[data-slm-tutor-public-stem]");
   await stem.waitFor();assert.equal(p.url(),before);assert((await stem.innerText()).trim().length>10);
   assert.equal(await card.locator("script,form,template").count(),0);
   const sourceInfo=await p.evaluate(async href=>{const u=new URL(href),doc=new DOMParser().parseFromString(await (await fetch(u.href)).text(),"text/html"),src=doc.querySelector("article.md-typeset");let nodes;if(u.hash){const h=doc.getElementById(u.hash.slice(1)).parentElement.nextElementSibling;nodes=[];for(let e=h;e;e=e.nextElementSibling){if(e!==h&&(e.matches("hr,h2")||e.querySelector('a[id^="anchor-25-"]')))break;nodes.push(e);}}else nodes=[...src.children].filter(e=>!e.matches("h1,[data-slm-anchor-source-nav]"));return {heads:nodes.filter(n=>n.matches("h2,h3")).map(n=>n.textContent.trim()),images:nodes.flatMap(n=>[...n.querySelectorAll("img")].map(im=>new URL(im.getAttribute("src"),u).href)),math:nodes.reduce((sum,n)=>sum+n.querySelectorAll(".arithmatex").length+(n.matches(".arithmatex")?1:0),0)}},href);
   assert(sourceInfo.heads.length>0);
   assert.equal(await card.locator("h2,h3").count(),sourceInfo.heads.length,"All source headings retained "+id);
   assert.deepEqual(await card.locator("img").evaluateAll(ns=>ns.map(n=>n.src)),sourceInfo.images);
   if(sourceInfo.math)await card.locator("mjx-container").first().waitFor({timeout:20000});
   for(const img of await card.locator("img").all()){await img.scrollIntoViewIfNeeded();await img.evaluate(n=>n.decode());}
   if(id==="A25-009"){
    // Independent expected stem from the canonical, untypeset A25-009 source.
    const expected=await p.evaluate(async href=>{
     const doc=new DOMParser().parseFromString(await (await fetch(href)).text(),"text/html"),head=doc.getElementById("e-goc"),nodes=[head];
     for(let n=head.nextElementSibling;n&&!n.matches("h2");n=n.nextElementSibling)nodes.push(n);
     return nodes.map(n=>n.textContent.trim()).join(" ").replace(/\s+/g," ").trim();
    },href);
    assert(expected.includes("Trong tam giác nhọn")&&expected.includes("Chứng minh")&&expected.includes("Suy ra"),"Expected actual geometry question");
    assert.equal(await stem.getAttribute("data-slm-tutor-source-text"),expected,"Original math and exact public stem retained");
    await p.evaluate(()=>window.getSelection()?.removeAllRanges());
    const ai=modal.locator("[data-floating-ai]");await ai.locator(".floating-ai-launcher").click();
    assert.equal(await ai.locator(".floating-ai-head small").textContent(),"Đang làm bài · "+expected.slice(0,180).trimEnd(),"Stable actual Tutor label");
    // Exercise the real context builder, intercept only transport. Never send
    // the question or learner information to the external provider in QA.
    await p.evaluate(()=>{
     const original=window.RoadmapTutor;
     window.__a25TutorOriginal=original;
     window.__a25TutorContext=null;
     window.RoadmapTutor={...original,run:async({context})=>{window.__a25TutorContext=context;return {message:"Kiểm tra ngữ cảnh."};}};
    });
    try{
     await ai.locator(".floating-ai-input").fill("Em nên bắt đầu từ đâu?");
     await ai.locator(".floating-ai-send").click();
     await p.waitForFunction(()=>Boolean(window.__a25TutorContext));
     const task=await p.evaluate(()=>window.__a25TutorContext.current_task);
     const title=await modal.locator(".thpt-r4-modal-heading h2").textContent();
     assert.equal(task.question_text,"CÂU HỎI CORE/LUYỆN TẬP CÔNG KHAI ĐANG LÀM\nTrang: "+title.trim()+"\nMục: "+expected.slice(0,180).trimEnd()+"\n\n"+expected.slice(0,1400),"Exact public stem sent, no solution or neighboring model");
     assert.equal(task.reference_solution,null);assert.equal(task.activity,"learning");
     await ai.locator(".floating-ai-send").waitFor();await p.waitForFunction(()=>!document.querySelector("dialog[open] .floating-ai-send")?.disabled);
    }finally{await p.evaluate(()=>{window.RoadmapTutor=window.__a25TutorOriginal;delete window.__a25TutorOriginal;delete window.__a25TutorContext;});}
    await ai.locator(".floating-ai-close").click();
    await modal.locator(".thpt-r4-modal-main").evaluate(n=>n.scrollTop=0);
    for(const theme of ["default","slate"]){await scheme(theme);await fit();await checkFrame(modal,theme);await visualSample("a25-model-modal",modal,theme);}
   }
   await scheme("default");await p.keyboard.press("Escape");await modal.waitFor({state:"hidden"});
   assert.equal(p.url(),before);assert.deepEqual(await paperEvidence(),evidence);
   await p.waitForFunction(id=>document.activeElement?.dataset.slmLibraryItem===id,id);
  }
  if(width===820&&engine==="chromium"){
   const failing=lowerModels.locator('[data-slm-library-item="A25-009"]:visible'),failureUrl=await failing.evaluate(n=>n.href);
   const matches=u=>u.href===failureUrl;await p.route(matches,req=>req.abort());
   try{
    await failing.click();
    const modal=p.locator('dialog[data-slm-lower-item-modal="A25-009"][open]');
    const fallback=modal.getByRole("link",{name:"Mở trang bài mẫu",exact:true});await fallback.waitFor();
    assert.equal(await fallback.evaluate(n=>n.href),failureUrl);assert.equal(await modal.locator("[data-slm-anchor25]").count(),0);
    await p.keyboard.press("Escape");await modal.waitFor({state:"hidden"});
   }finally{await p.unroute(matches);}
   for(const q of [...lowerIds.values()].filter(q=>q.origin==="anchor25")){
    const u=new URL(q.href,base+"luyen-tap/bai-mau-tieu-bieu/");
    // Playwright returns null for same-document fragment navigation, not an
    // HTTP response. Retain go()'s strict response check for real page loads.
    if(u.hash&&p.url().split("#")[0]===u.href.split("#")[0]&&p.url()!==u.href){
     await settled();
     const response=await p.goto(u.href,{waitUntil:"domcontentloaded"});
     if(response)assert(response.ok(),"A25 fragment navigation "+q.id);
     assert.equal(p.url(),u.href,"Exact same-document canonical fragment "+q.id);
     await settled();
    }else await go(u.pathname.slice(1)+u.hash);
    assert.equal(p.url(),u.href,"Exact canonical source URL "+q.id);
    assert.equal(await p.locator("article[data-slm-r3-anchor-source]").count(),1);
    if(u.hash)assert.equal(await p.locator(u.hash).count(),1);else assert((await p.locator("article > h1").innerText()).includes(q.id));
    await fit();
   }
   await go("luyen-tap/bai-mau-tieu-bieu/?topic=CT25");await lowerModels.waitFor();
  }
  for(const theme of ["default","slate"]){await scheme(theme);await fit();await p.screenshot({path:visualDir+"/lower-pilot-models-"+engine+"-"+width+"-"+theme+".png"});await visualSample("lower-c3-models",lowerModels,theme);await visualSample("lower-c3-topic-rail",lowerModels.locator(".slm-library-controls"),theme);}
  await lowerModels.locator('[data-slm-library-topic-rail] button[data-value="09"]').click();
  const modelPage=p.url(),modelTrigger=lowerModels.locator('[data-slm-library-item="WX09-SYS-003"]:visible');
  await modelTrigger.click();
  const anchorModal=p.locator('dialog[data-slm-lower-item-modal="WX09-SYS-003"][open]');await anchorModal.waitFor();
  const anchorCard=anchorModal.locator("#wx09-sys-003"),anchorStem=anchorCard.locator("[data-slm-tutor-public-stem]");
  await anchorStem.waitFor();assert.equal(p.url(),modelPage,"Model must stay on same catalog");assert.equal(await anchorCard.locator(".written-exercise-meta,.written-exercise-head").count(),0);assert.equal(await p.locator("[data-written-exercise-library],[data-model-examples-library]").count(),0);
  const tutor=anchorModal.locator("[data-floating-ai]");await tutor.locator(".floating-ai-launcher").click();
  assert((await tutor.locator(".floating-ai-head small").innerText()).includes((await anchorStem.textContent()).replace(/\s+/g," ").trim().slice(0,180)));
  await tutor.locator(".floating-ai-close").click();
  await anchorCard.locator('[data-help-target="solution"]').click();await anchorCard.locator('[data-help-panel="solution"]:visible').waitFor();
  assert.equal(await p.evaluate(()=>localStorage.getItem("toan-thcs-practice-v1")),lowerBefore);
  await p.keyboard.press("Escape");await anchorModal.waitFor({state:"hidden"});assert.equal(p.url(),modelPage);assert(await lowerModels.isVisible());assert.equal(await lowerModels.locator('[data-slm-library-topic-rail] button[data-value="09"]').getAttribute("aria-pressed"),"true");await p.waitForFunction(()=>document.activeElement?.dataset.slmLibraryItem==="WX09-SYS-003");
  // Owner's real iPhone cases: model in G6 and native G9 ChIII.
  await go("luyen-tap/bai-mau-tieu-bieu/?grade=6");
  const ownerModel=lowerModels.locator('[data-slm-library-item="WX02-NUM-004"]:visible');await ownerModel.waitFor();
  const ownerPage=p.url();await ownerModel.click();const ownerModal=p.locator('dialog[data-slm-lower-item-modal="WX02-NUM-004"][open]');await ownerModal.waitFor();
  const ownerCard=ownerModal.locator('#wx02-num-004');await ownerCard.waitFor();
  assert.equal(await ownerCard.locator(".written-exercise-head,.written-chip").count(),0);
  assert.equal((await ownerModal.locator(".thpt-r4-modal-heading h2").innerText()),lowerIds.get("WX02-NUM-004").title);
  for(const theme of ["default","slate"]){await scheme(theme);await fit();await checkFrame(ownerModal,theme);await p.screenshot({path:visualDir+"/lower-c3-owner-model-"+engine+"-"+width+"-"+theme+".png"});await visualSample("lower-c3-owner-model",ownerModal,theme);}
  await ownerModal.locator("[data-thpt-modal-close]").click();await ownerModal.waitFor({state:"hidden"});
  assert.equal(p.url(),ownerPage);assert(await ownerModel.isVisible());
  const algebraId="THCS-G9-CHIII-B09-W01",algebraUrl=new URL(lowerIds.get(algebraId).href,base+"luyen-tap/tu-luan/");
  await go("luyen-tap/tu-luan/?grade=9&chapter=III");
  const ownerWritten=lowerCat.locator('[data-slm-lower-group="sgk:nhan-chia-can"]:visible');
  await ownerWritten.click();
  const ownerNative=writtenModal.locator('[data-thpt-canonical-item="THCS-G9-CHIII-B08-W01"]');await ownerNative.waitFor();
  assert.equal(new URL(p.url()).hash,"#thcs-g9-chiii-b08-w01");
  assert.equal(await ownerNative.count(),1);
  await back();await lowerCat.waitFor();
  assert.equal(await lowerCat.locator('[data-slm-library-chapter-rail] button[data-value="III"]').getAttribute("aria-pressed"),"true");
  await go(algebraUrl.pathname.slice(1)+algebraUrl.search+algebraUrl.hash);
  const algebraCard=writtenModal.locator('[data-thpt-canonical-item="'+algebraId+'"]'),algebraStem=algebraCard.locator("[data-slm-tutor-public-stem]");
  await algebraStem.locator("mjx-container").first().waitFor({timeout:20000});
  assert.equal(await writtenModal.count(),1);
  assert.equal(await algebraCard.count(),1);
  await algebraCard.locator('[data-cd01-disclosure="solution"] summary').click();
  await algebraCard.locator("[data-cd01-bank-review]").waitFor();
  assert.equal(await p.evaluate(()=>localStorage.getItem("toan-thcs-practice-v1")),lowerBefore);
  for(const theme of ["default","slate"]){await scheme(theme);await fit();await p.screenshot({path:visualDir+"/lower-c3-inline-algebra-"+engine+"-"+width+"-"+theme+".png"});await visualSample("lower-c3-inline-algebra",algebraCard,theme);}
  if(width===820&&engine==="chromium"){
   await go("kien-thuc/");await scheme("default");
   const overview=p.locator("[data-slm-r3-topic-list]"),topicSearch=p.locator("#thcs-topic-search");await overview.waitFor();
   const overviewCards=overview.locator("a[data-thpt-filter-item]");
   assert.equal(await overviewCards.count(),25);
   assert.deepEqual(await overviewCards.evaluateAll(ns=>ns.map(n=>Number(n.dataset.thptTopic))),Array.from({length:25},(_,i)=>i+1));
   await topicSearch.fill("Chuyên đề 14");await p.waitForFunction(()=>document.querySelectorAll("[data-slm-r3-topic-list] a[data-thpt-filter-item]:not([hidden])").length===1);
   assert.equal(await overview.locator("a[data-thpt-filter-item]:visible").first().getAttribute("data-thpt-topic"),"14");
   await visualSample("thcs-topic-overview-search",p.locator(".thpt-r4-screen"),"default");
   await topicSearch.fill("tam giác");await p.waitForFunction(()=>document.querySelector("[data-thpt-topic='14']")?.hidden===false&&document.querySelector("[data-thpt-topic='5']")?.hidden===true);
   await topicSearch.fill("");await p.waitForFunction(()=>document.querySelectorAll("[data-slm-r3-topic-list] a[data-thpt-filter-item]:not([hidden])").length===25);
   await visualSample("thcs-topic-overview-card",overviewCards.first(),"default");await fit();
   // Machine verify every group/count/filter against the exact built projection.
   // Browser exercises the actual shared component, not alternate fixtures.
   for(const models of [false,true]){
    await go("luyen-tap/"+(models?"bai-mau-tieu-bieu/":"tu-luan/"));
    const catalog=p.locator("[data-slm-library-catalog]");await catalog.waitFor();
    // A25 records stay canonical under CT25, with related-topic discovery
    // in Golden. Verify both native and related records, without duplicating
    // the source or permitting a model in an unrelated topic.
    const a25=[...lowerIds.values()].filter(q=>q.origin==="anchor25");
    const expected=(g,filter="")=>{
     const own=g.items.filter(q=>q.role===(models?"anchor":"written"));
     if(!models||!lowerData.a25Consolidated||g.kind!=="Chuyên đề")return own;
     const byId=new Map(own.map(q=>[q.id,q]));
     for(const q of a25)if(q.relatedTopics.includes(g.number))byId.set(q.id,q);
     return [...byId.values()].filter(q=>!filter||(q.origin==="anchor25"&&(filter!=="representative"||q.representative)));
    };
    const checkVisible=async(g,filter="")=>{
     const items=expected(g,filter),visible=catalog.locator(models?"[data-slm-library-item]:visible":"[data-slm-lower-group]:visible");
     if(models){assert.deepEqual((await visible.evaluateAll(ns=>ns.map(n=>n.dataset.slmLibraryItem))).sort(),items.map(q=>q.id).sort(),"Wrong model filter "+g.kind+"/"+g.number+"/"+filter);}
     else{
      const expectedGroups=new Map();for(const q of items)expectedGroups.set(q.groupKey,(expectedGroups.get(q.groupKey)||0)+1);
      const actual=await visible.evaluateAll(ns=>ns.map(n=>[n.dataset.slmLowerGroup,Number(n.dataset.slmLowerGroupCount)]));
      assert.deepEqual(actual.sort(),[...expectedGroups].sort(),"Wrong group coverage "+g.kind+"/"+g.number);
     }
    };
    for(const grade of [6,7,8,9]){
     await catalog.locator('[data-slm-written-grade-rail] button[data-grade="'+grade+'"]').click();
     for(const g of lowerData.groups.filter(g=>g.kind==="SGK · Toán "+grade)){
      await catalog.locator('[data-slm-library-chapter-rail] button[data-value="'+g.number+'"]').click();await checkVisible(g);
     }
    }
    await catalog.locator('[data-slm-library-path-rail] button[data-value="topic"]').click();
    for(const g of lowerData.groups.filter(g=>g.kind==="Chuyên đề")){
     await catalog.locator('[data-slm-library-topic-rail] button[data-value="'+g.number+'"]').click();await checkVisible(g);
     if(models&&lowerData.a25Consolidated&&expected(g).some(q=>q.origin==="anchor25")){
      const rail=catalog.locator("[data-slm-a25-rail]");
      assert(await rail.isVisible(),"A25 filter missing "+g.number);
      for(const filter of ["representative","all",""]){
       await rail.locator('button[data-value="'+filter+'"]').click();await checkVisible(g,filter);
      }
     }
     if(!models&&g.number==="25")assert.equal(await catalog.locator(".slm-library-status").textContent(),"Chưa có bài tự luận trong mục này.");
    }
   }
   for(const q of lowerIds.values()){
    const u=new URL(q.href,base+"luyen-tap/tu-luan/");
    assert.equal(u.origin,new URL(base).origin);assert(!/tu-kiem-tra|readiness|rd1/.test(u.pathname));
    assert(fs.existsSync(path.join("site",u.pathname.slice(1),"index.html")),"Broken pilot destination "+q.id);
   }
   await go("luyen-tap/bai-mau-tieu-bieu/");await p.locator('[data-slm-library-path-rail] button[data-value="topic"]').click();
   await p.locator('[data-slm-library-topic-rail] button[data-value="16"]').click();
   await p.locator('[data-slm-library-item="WX16-QUAD-005"]:visible').click();
   const figure=p.locator('dialog[data-slm-lower-item-modal="WX16-QUAD-005"][open] .written-exercise-figure img');await figure.waitFor();
   await figure.scrollIntoViewIfNeeded();await p.waitForFunction(()=>{const n=document.querySelector('dialog[open] .written-exercise-figure img');return n?.complete&&n.naturalWidth>0;});
   await p.keyboard.press("Escape");
   // Current Golden: legacy model deep links open the exact model in the
   // library, not a model section in Practice. Keep compatibility for the
   // explicitly isolated pre-Golden build.
   const wx09Url=new URL(lowerIds.get("WX09-SYS-003").href,base+"luyen-tap/tu-luan/").href;
   const golden=lowerData.a25Consolidated===true;
   await settled();await p.goto(base+"luyen-tap/tu-luan/?topic=CT09#wx09-sys-003",{waitUntil:"commit"});
   if(golden){
    await p.waitForURL(u=>u.pathname.endsWith("/luyen-tap/bai-mau-tieu-bieu/"));
    await p.locator('dialog[data-slm-lower-item-modal="WX09-SYS-003"][open]').waitFor();
    assert.equal(await p.locator("[data-slm-lower-topic-models],[data-written-exercise-library]").count(),0);
    await p.keyboard.press("Escape");
   }else{
    await p.waitForURL(wx09Url,{waitUntil:"domcontentloaded"});await settled();
    await p.locator('[data-slm-lower-topic-models][data-ready="1"] #wx09-sys-003').waitFor();assert.equal(await p.locator("[data-slm-lower-item-modal],[data-written-exercise-library]").count(),0);
   }
   if(golden){
    await go("luyen-tap/tu-luan/?kind=anchor#wx09-sys-003");
    await p.waitForURL(u=>u.pathname.endsWith("/luyen-tap/bai-mau-tieu-bieu/"));await p.locator('dialog[data-slm-lower-item-modal="WX09-SYS-003"][open]').waitFor();
    await go("luyen-tap/bai-mau-tieu-bieu/?kind=anchor&pilotItem=WX16-QUAD-001");
    await p.waitForURL(u=>u.pathname.endsWith("/kien-thuc/16-tu-giac/tu-luan/"));await p.locator('dialog[data-slm-lower-item-modal="WX16-QUAD-001"][open]').waitFor();
    await p.keyboard.press("Escape");
   }
   // All topic metadata/anchors are checked against actual built pages.
   for(const g of lowerData.groups.filter(g=>g.kind==="Chuyên đề")){
    const files=fs.readdirSync("site/kien-thuc").filter(n=>n.startsWith(g.number+"-")&&fs.existsSync(path.join("site/kien-thuc",n,"bai-tap/index.html")));
    assert.equal(files.length,1);await go("kien-thuc/"+files[0]+"/bai-tap/");
    if(fs.existsSync(path.join("site/kien-thuc",files[0],"tu-luan/index.html"))){
     const ordinary=g.items.filter(q=>q.role==="written"),topicPath="kien-thuc/"+files[0]+"/tu-luan/";
     assert.equal(await p.locator("[data-slm-lower-topic-written]").count(),0,"Practice must not contain Written");
     // All lists are checked; full behavioral assertions on reciprocal examples.
     if(!["05","14"].includes(g.number)){
      await go(topicPath);
      const section=p.locator('[data-slm-lower-topic-written][data-ready="1"]'),grid=section.locator("[data-slm-written-uniform]");
      await section.waitFor({state:"visible"});
      await grid.waitFor({state:"attached"});
      if(ordinary.length)await grid.waitFor({state:"visible"});
      else{
       assert.equal(await grid.locator("[data-slm-library-item]").count(),0,"No invented Written "+g.number);
       await section.getByText("Chưa có bài tự luận.",{exact:true}).waitFor({state:"visible"});
      }
      assert.deepEqual(await grid.locator("[data-slm-library-item]").evaluateAll(ns=>ns.map(n=>n.dataset.slmLibraryItem).sort()),ordinary.map(q=>q.id).sort(),"Written list "+g.number);
      assert.equal(await p.locator("[data-slm-lower-topic-models]").count(),0);
      continue;
     }
     const practiceOpen=p.locator("button[data-thcs-cd-practice-group]").first();await practiceOpen.waitFor();await practiceOpen.click();
     const practiceModal=p.locator("dialog[data-thcs-cd-practice-dialog][open]");await practiceModal.waitFor();
     const skills=practiceModal.locator(".practice-stats-panel > summary");await skills.waitFor();assert.equal(await skills.innerText(),"Xem tiến độ theo kỹ năng");
     const decoration=await skills.evaluate(n=>({before:getComputedStyle(n,"::before").display,after:getComputedStyle(n,"::after").position,mask:getComputedStyle(n,"::after").maskImage}));
     assert.equal(decoration.before,"none","No legacy icon over skill disclosure");
     assert.equal(decoration.after,"static","Chevron participates in layout");assert.equal(decoration.mask,"none");
     await skills.click();assert.equal(await skills.evaluate(n=>n.parentElement.open),true);await skills.click();
     await visualSample("thcs-practice-skill-"+g.number,skills,"default");
     await practiceModal.locator("[data-thpt-modal-close]").click();await practiceModal.waitFor({state:"hidden"});
     await go("kien-thuc/"+files[0]+"/");await scheme("default");
     const title=p.locator("article > h1[data-slm-r3-lesson-title]");await title.waitFor();
     assert.equal(await title.evaluate(n=>n.nextElementSibling?.matches(".topic01-release-nav")),true,"Knowledge header order");
     const sectionHeading=p.locator(".thpt-r4-knowledge-module-panel:not([hidden]) > h2").first();await sectionHeading.waitFor();
     assert((await sectionHeading.evaluate(n=>getComputedStyle(n).backgroundImage)).includes("linear-gradient"),"Golden section heading background");
     await visualSample("thcs-knowledge-heading-"+g.number,sectionHeading,"default");
     await visualSample("thcs-knowledge-header-"+g.number,p.locator(".topic01-release-nav").first(),"default");
     await go("kien-thuc/"+files[0]+"/tu-kiem-tra/");
     const end=p.locator("[data-readiness-check-v1][data-slm-r3-end-surface]");await end.locator("[data-slm-r3-end-question]").waitFor();
     assert.equal(await p.locator("article > h1[data-slm-r3-exercise-title]").evaluate(n=>[...n.childNodes].filter(x=>x.nodeType===3).map(x=>x.textContent).join("").trim()),"Tự kiểm tra · CĐ"+g.number);
     const timer=end.locator(".readiness-time");
     assert(await timer.isVisible(),"Timer visible without repeated intro");
     assert.equal(await timer.getAttribute("aria-live"),null,"Timer must not announce every tick");
     assert.match(await timer.innerText(),/Thời gian tham khảo/u);
     const pager=end.locator("[data-slm-r3-end-pager]>button");
     await pager.nth(1).press("Enter");
     assert.equal(await pager.nth(1).getAttribute("aria-current"),"true");
     assert(await pager.nth(1).evaluate(b=>document.activeElement===b),"CĐ pager keeps keyboard focus");
     await pager.first().press("Enter");
     assert(await pager.first().evaluate(b=>document.activeElement===b),"CĐ pager focus on return");
     assert.equal(await end.locator(".readiness-intro:visible,.readiness-result:visible").count(),0);
     assert.equal(await p.locator("[data-floating-ai],dialog[data-slm-lower-item-modal]").count(),0);
     const endOption=end.locator(".readiness-option").first();await endOption.click();
     assert.equal(await end.locator(".readiness-result:visible").count(),0,"No results before Final Submit");
     assert.equal(await p.evaluate(()=>localStorage.getItem("toan-thcs-practice-v1")),lowerBefore);
     await visualSample("thcs-self-check-"+g.number,end,"default");await fit();
     await go(topicPath);
     const grid=p.locator("[data-slm-written-uniform]");await grid.waitFor();
     assert.deepEqual(await grid.locator("[data-slm-library-item]").evaluateAll(ns=>ns.map(n=>n.dataset.slmLibraryItem).sort()),ordinary.map(q=>q.id).sort());
     const origin=p.url(),own=ordinary.find(q=>q.origin==="legacy"&&q.legacyPlacements?.length),chapterGroup=lowerData.groups.find(h=>h.kind.startsWith("SGK")&&h.items.some(q=>q.id===own?.id)&&h.items.some(q=>q.origin==="sgk"&&q.primaryTopic===g.number));
     const cross=chapterGroup?.items.find(q=>q.origin==="sgk"&&q.primaryTopic===g.number);
     assert(own&&cross&&chapterGroup,"Pilot needs actual reciprocal placement examples");
     const modal=p.locator("dialog[data-slm-lower-item-modal][open]");
     const guard=await p.evaluate(async({own,wrong,anchor})=>{
      const host=document.createElement("div"),renderer=window.SLMWrittenLibraryV1;
      const result=async id=>{try{const card=await renderer.renderItem(id,host);return card.dataset.thptCanonicalItem;}catch(e){return e.message;}};
      return [await result(own),await result(wrong),await result(anchor)];
     },{own:own.id,wrong:lowerRows.find(q=>q.origin==="legacy"&&q.primaryTopic!==g.number&&q.role==="written").id,anchor:g.items.find(q=>q.origin==="legacy"&&q.role==="anchor").id});
     assert.deepEqual(guard,[own.id,"WRITTEN_TOPIC_PLACEMENT","WRITTEN_TOPIC_ROLE"],"Dedicated Written source boundary");
     await scheme("default");
     const sizes=await grid.locator("[data-slm-library-item]").evaluateAll(ns=>ns.map(n=>Math.round(n.getBoundingClientRect().height)));
     assert(sizes.length&&new Set(sizes).size===1,"Equal Written card heights "+sizes);
     const ctaAlignment=await grid.locator(".slm-r3-catalog-cta").evaluateAll(ns=>ns.map(n=>Math.abs(n.getBoundingClientRect().right-n.parentElement.getBoundingClientRect().right)));
     assert(ctaAlignment.length===sizes.length&&ctaAlignment.every(x=>x<=2),"Written CTA aligned with Golden right edge");
     await visualSample("thcs-written-list-"+g.number,grid,"default");
     await grid.locator('[data-slm-library-item="'+own.id+'"] .slm-r3-catalog-cta').click();await modal.waitFor();
     assert.equal(p.url(),origin);
     await modal.locator('[data-thpt-canonical-item="'+own.id+'"]').waitFor();
     const ownStem=modal.locator("[data-slm-tutor-public-stem]");await ownStem.waitFor();
     const ownSize=await ownStem.evaluate(n=>getComputedStyle(n).fontSize);assert.equal(ownSize,"16px");
     assert.equal(await modal.locator('button[data-help-target="solution"]').innerText(),"Lời giải");
     await checkFrame(modal,"default");await fit();await visualSample("thcs-written-own-"+g.number,modal,"default");
     await modal.locator("button[data-thpt-modal-close],button[aria-label='Đóng'],button:has-text('Đóng')").first().click();
     await modal.waitFor({state:"hidden"});assert.equal(p.url(),origin);
     await grid.locator('[data-slm-library-item="'+cross.id+'"]').click();await modal.waitFor();
     assert.notEqual(p.url(),origin);assert.equal(new URL(p.url()).searchParams.get("pilotItem"),cross.id);
     await modal.locator('[data-thpt-canonical-item="'+cross.id+'"]').waitFor();
     const crossStem=modal.locator("[data-cd01-written-stem]");await crossStem.waitFor();
     assert.equal(await crossStem.evaluate(n=>getComputedStyle(n).fontSize),ownSize,"Same stem typography in both paths");
     assert.equal(await modal.locator('[data-cd01-disclosure="solution"] summary').innerText(),"Lời giải");
     await checkFrame(modal,"default");await fit();await visualSample("thcs-written-cross-"+g.number,modal,"default");
     await modal.locator("button[data-thpt-modal-close],button[aria-label='Đóng'],button:has-text('Đóng')").first().click();
     await p.waitForURL(u=>u.href===origin);await grid.waitFor();
     const sgkUrl=new URL(cross.href,base+"luyen-tap/tu-luan/");sgkUrl.search="";sgkUrl.hash="";
     await go(sgkUrl.pathname.slice(1));await grid.waitFor();
     const sgkOrigin=p.url(),reverse=grid.locator('[data-slm-library-item="'+own.id+'"]');
     await reverse.click();await modal.waitFor();assert.equal(new URL(p.url()).searchParams.get("pilotItem"),own.id);
     await modal.locator('[data-thpt-canonical-item="'+own.id+'"]').waitFor();
     await modal.locator("[data-thpt-modal-close]").click();await p.waitForURL(u=>u.href===sgkOrigin);await grid.waitFor();
     await reverse.click();await modal.waitFor();await p.goBack({waitUntil:"domcontentloaded"});await grid.waitFor();assert.equal(p.url(),sgkOrigin);assert.equal(await modal.count(),0);
     await reverse.click();await modal.waitFor();await p.reload({waitUntil:"domcontentloaded"});await modal.waitFor();
     await modal.locator("[data-thpt-modal-close]").click();await modal.waitFor({state:"hidden"});assert.equal(new URL(p.url()).pathname,new URL(origin).pathname,"Reload must close locally");
     assert(!new URL(p.url()).searchParams.has("slmReturn"),"Consumed navigation context must be cleared");
     await go("kien-thuc/"+files[0]+"/bai-tap/#"+own.id.toLowerCase());
     await modal.waitFor();assert.equal(new URL(p.url()).pathname,new URL(origin).pathname);
     await modal.locator('[data-thpt-canonical-item="'+own.id+'"]').waitFor();
     await modal.locator("[data-thpt-modal-close]").click();await modal.waitFor({state:"hidden"});assert.equal(p.url(),origin,"Direct legacy link closes locally");
     assert.equal(await p.evaluate(()=>localStorage.getItem("toan-thcs-practice-v1")),lowerBefore,"Written navigation must not write evidence");
     continue;
    }

    throw Error("Missing dedicated Written route "+g.number);
   }
   await go("luyen-tap/tu-luan/?legacy=1");await p.locator("[data-slm-library-path-rail]").waitFor();assert.equal(await p.locator("[data-written-exercise-library]").count(),0);
  }
  await go("kien-thuc/09-he-phuong-trinh/core/");
  const coreTrigger=p.locator(".topic-micro-start").first();await coreTrigger.waitFor();await coreTrigger.click();
  const oldCore=p.locator("dialog.topic-core-dialog[open]");await oldCore.waitFor();
  const legacySkill=oldCore.locator(".topic-micro-panel .topic-micro-skill-details");
  assert.deepEqual(await oldCore.locator(".topic-core-modal-mode").allTextContents(),["Bài giảng","Luyện tập"],"Plain learner-facing Core mode labels");
  assert.equal(await oldCore.locator(".topic-micro-hint").innerText(),"Gợi ý");
  assert.equal(await oldCore.locator(".topic-micro-teach").innerText(),"Giảng lại / Xem ví dụ mẫu");
  assert.equal(await oldCore.locator(".topic-micro-reveal").innerText(),"Xem lời giải câu này");
  assert.equal(await oldCore.locator(".topic-micro-panel .topic-core-skill-overview").count(),1,"One disclosure for legacy Core skills");
  assert.equal(await legacySkill.locator("summary").count(),1);
  for(const theme of ["default","slate"]){
   await scheme(theme);await checkFrame(oldCore,theme);await fit();
   assert.equal(await legacySkill.evaluate(n=>getComputedStyle(n).backgroundColor),"rgba(0, 0, 0, 0)");
   const foldStyle=await legacySkill.locator("summary").evaluate(n=>({font:getComputedStyle(n).fontSize,weight:getComputedStyle(n).fontWeight,before:getComputedStyle(n,"::before").display,after:getComputedStyle(n,"::after").display,right:getComputedStyle(n,"::after").right,padding:getComputedStyle(n).paddingRight}));
   assert.deepEqual(foldStyle,{font:"14px",weight:"400",before:"none",after:"block",right:"6px",padding:"24px"},"Legacy Core disclosure typography and single chevron");
   const roleStyle=async selector=>oldCore.locator(selector).first().evaluate(n=>{const s=getComputedStyle(n);return {font:s.fontSize,weight:s.fontWeight,minHeight:s.minHeight,radius:s.borderRadius}});
   const questionStyle=await roleStyle(".topic-micro-question");
   assert.equal(questionStyle.font,"16px");assert.equal(questionStyle.weight,"400");
   assert.deepEqual(await roleStyle(".topic-micro-option"),{font:"16px",weight:"400",minHeight:"44px",radius:"8px"});
   assert.deepEqual(await roleStyle(".topic-micro-navigation>.practice-btn-primary"),{font:"14px",weight:"600",minHeight:"44px",radius:"8px"});
   await legacySkill.locator("summary").click();
   assert(await legacySkill.locator(".topic-micro-assessed-skill").isVisible());
   assert.equal(await legacySkill.locator(".topic-core-skill-chip").count(),4,"Preserve coverage");
   assert.equal(await legacySkill.locator(".topic-micro-assessed-skill").getAttribute("data-primary-skill"),"nghiem-pt-hai-an");
   await legacySkill.locator("summary").click();
   await visualSample("lower-c3-core-modal",oldCore,theme);
  }
  await oldCore.locator(".topic-micro-page").nth(1).click();
  assert.equal(await legacySkill.locator(".topic-micro-assessed-skill").getAttribute("data-primary-skill"),"nghiem-he","Update skill on question change");
  await oldCore.locator(".topic-micro-page").first().click();
  await p.keyboard.press("Escape");await oldCore.waitFor({state:"hidden"});
  await go("hoc-theo-lop/lop-9/chuong-iii/tu-kiem-tra-chuong/?pilotItem="+algebraId);
  await p.locator("[data-slm-r3-end-question]").waitFor();
  assert.equal(await p.locator("[data-slm-lower-item-modal],[data-floating-ai]").count(),0,"Protected END isolation");
  assert.equal(await p.evaluate(()=>localStorage.getItem("toan-thcs-practice-v1")),lowerBefore);
  console.log("PASS actual THCS C3 full library cross-path native/legacy/modal/anchor, no-write, protected END",engine,width);

  // Eight destinations + a separate programme selector, with no 25-list.
  await go("luyen-tap/tu-luan/");const launch=p.locator("[data-roadmap-topic-launcher]");await launch.click();
  const dialog=p.locator("[data-roadmap-topic-dialog]");await dialog.waitFor();
  assert.equal(await dialog.locator("h2").textContent(),"Toán THCS 8+1");
  const links=dialog.locator("details nav a");assert.deepEqual(await links.allTextContents(),["Trang chủ THCS","Bản đồ học tập","Tiến độ học tập","Học theo SGK","Chuyên đề","Thư viện bài tập","Hướng dẫn","Math Lab"]);
  assert.equal(await dialog.locator(".roadmap-topic-dialog__list").count(),0);
  assert.equal(await dialog.locator("[data-math-program-cover-link]").count(),1);
  assert.equal(await links.first().evaluate(a=>getComputedStyle(a.parentElement).gridTemplateColumns.split(" ").length),2);
  const guide=await dialog.getByRole("link",{name:"Hướng dẫn",exact:true}).evaluate(a=>a.href),lab=await dialog.getByRole("link",{name:"Math Lab",exact:true}).evaluate(a=>a.href);
  assert.equal(lab,base+"thpt-preview/math-lab/");assert.equal(guide,base+"huong-dan/phuong-phap-tu-hoc-va-danh-gia/");
  await p.keyboard.press("Escape");await dialog.waitFor({state:"hidden"});await fit();
  await go("huong-dan/phuong-phap-tu-hoc-va-danh-gia/");assert(await p.locator('.md-sidebar--primary a[href$="/ai/"]').count()>0,"Guide retains AI destination");
  await go("thpt-preview/math-lab/");assert.equal(await p.locator("[data-ml-card]").count(),25);
  await p.locator("[data-thpt-r4-launcher]").click();
  const upper=p.locator("[data-thpt-r4-shortcut-dialog]");await upper.waitFor();
  assert.equal(await upper.locator("[data-thpt-math-lab-shortcut]").evaluate(a=>a.href),lab,"One shared Math Lab destination");
  assert.equal(await upper.locator("details nav a").count(),6,"THPT shortcut regression");
  await p.keyboard.press("Escape");await fit();await settled();assert.deepEqual(errors,[]);
  await ctx.close();console.log("PASS SGK shared controls, Written grade filters, THCS 8+1 and shared Math Lab",engine,width);
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
