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
 assert(v.cols<=2,"Core/Application choice grid exceeds two columns");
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
  const p=await ctx.newPage(),errors=[];p.on("pageerror",e=>errors.push(e.message));
  const go=async route=>{assert((await p.goto(base+route,{waitUntil:"domcontentloaded"}))?.ok(),route);};
  const scheme=async theme=>p.locator("body").evaluate((b,t)=>b.dataset.mdColorScheme=t,theme);
  const fit=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),"Overflow "+p.url());
  // Both representative programmes in each viewport/theme; additional grade
  // adapters at tablet width, with actual public bank records.
  for(const grade of width===820?[6,7,8,9,10,11,12]:[6,10]){
   await go(practice(grade));
   const trigger=p.locator("[data-slm-practice-tile] button").first();await trigger.click();
   const modal=p.locator("dialog[open]"),card=modal.locator("[data-slm-public-formative]").first();await card.waitFor();
   const modalItem=(await bank(p)).items[await card.getAttribute("data-thpt-canonical-item")],signatures={};
   for(const theme of ["default","slate"]){await scheme(theme);const v=await controls(card,modalItem);compareStyle(v);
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
  // All actual Written grade cards and links retained, filter exact inventory.
  for(const lower of [true,false]){
   await go(lower?"luyen-tap/tu-luan/":"thpt-preview/thu-vien/tu-luan/");
   const rail=p.locator("[data-slm-written-grade-rail]");await rail.waitFor();
   const grades=lower?[6,7,8,9]:[10,11,12],counts=lower?[9,10,10,10]:[9,9,6];
   const all=p.locator("[data-slm-written-grade]");assert.equal(await all.count(),counts.reduce((a,b)=>a+b,0));
   assert.deepEqual(await rail.locator("button").allTextContents(),grades.map(g=>"Lớp "+g));
   assert.equal(await p.locator("article.md-typeset > p > strong").evaluateAll(ns=>ns.filter(n=>n.textContent.trim()==="Cách làm:").length),0);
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
  await p.keyboard.press("Escape");await fit();assert.deepEqual(errors,[]);
  await ctx.close();console.log("PASS SGK shared controls, Written grade filters, THCS 8+1 and shared Math Lab",engine,width);
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
