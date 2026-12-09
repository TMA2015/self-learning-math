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
     await p.goto(base+fragment,{waitUntil:"domcontentloaded"});
     await p.locator("details[data-slm-r3-mistake][open]").first().waitFor();
     assert.equal(await p.locator("[data-slm-r3-mistake-pane]:visible").count(),1,"Legacy same-document error link");
     assert((await p.reload({waitUntil:"domcontentloaded"}))?.ok(),"Reload error deep link");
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
  for(const lower of [true,false]){
   await go(lower?"luyen-tap/tu-luan/":"thpt-preview/thu-vien/tu-luan/");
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
   assert.equal(new Set(items.filter(q=>q.model).map(q=>q.id)).size,70);
   assert(!items.some(q=>/^THPT-G12-CHI-END-W0[12]$/.test(q.id)||/tu-kiem-tra|readiness|rd1/i.test(q.href)));
   const rail=catalog.locator("[data-slm-library-topic-rail]"),pathRail=catalog.locator("[data-slm-library-path-rail]");
   const count=gs=>models?gs.reduce((n,g)=>n+g.items.filter(q=>q.model).length,0):gs.length;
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
     const original=p.locator("[data-thpt-written-canonical='"+id+"']");await original.waitFor();
     assert.equal(await original.count(),1);
     const solution=original.locator("details").last();assert(!await solution.evaluate(n=>n.open));
     await solution.locator("summary").click();assert(await solution.evaluate(n=>n.open));
     assert.equal(await receipts(p),before);
     await go(route);await catalog.waitFor();
     await pathRail.getByRole("button",{name:"Chuyên đề",exact:true}).click();
     await rail.getByRole("button",{name:"CĐ"+topic,exact:true}).click();
     const topicLink=catalog.locator("[data-slm-library-item='"+id+"']:visible");assert.equal(await topicLink.count(),1,"Topic representative "+id);
     await topicLink.click();
     const modal=p.locator("dialog[open]");await modal.waitFor();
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
    for(const id of ["tu-luan-thuong-demo","bai-mo-neo-demo"]){
     await p.goto(base+route+"#"+id,{waitUntil:"domcontentloaded"});await p.locator("#"+id).waitFor();
    }
   }
  }
  console.log("PASS library projection/filter, public Golden model link, legacy Written targets",engine,width);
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
