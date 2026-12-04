"use strict";
// R01 visual hierarchy delta: run only against actual built candidate on loopback.
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const {chromium,webkit}=require("playwright");
const base=new URL(process.env.SLM_R3_BASE||"http://127.0.0.1:8765/");
assert(["127.0.0.1","localhost","[::1]"].includes(base.hostname)&&base.protocol==="http:");
const engine=process.env.SLM_R3_ENGINE||"chromium";assert(["chromium","webkit"].includes(engine));
const scope=process.env.SLM_R3_SCOPE||"all";assert(["all","progress"].includes(scope));
const widths=process.env.SLM_R3_WIDTH? [Number(process.env.SLM_R3_WIDTH)]:[390,820,1440];assert(widths.every(w=>[390,820,1440].includes(w)));
const specs=[
 {cd:"02",group:"1",outcome:"TOP02-O01",item:"THPT-TOP02-KFT01",anchor:"11-bien-oi-bat-phuong-trinh",title:"Biến đổi bất phương trình",links:["THPT-TOP02-ADD01"]},
 {cd:"18",group:"8",outcome:"TOP18-O23",item:"THPT-TOP18-T23",anchor:"81-mat-cat-va-khoang-cach-en-mat-cau",title:"Mặt cắt và khoảng cách đến mặt cầu",links:["THPT-G12-B14-C07","THPT-TOP18-P23"]}
];
async function checkR3PageNav(page,selector,expected){
 const nav=page.locator(selector);
 await nav.waitFor({state:"visible"});
 assert.equal(await nav.count(),1);
 const geom=await nav.evaluate(n=>{
  const links=[...n.children].filter(c=>c.matches("a,.thpt-sgk-nav-unavailable")),style=getComputedStyle(n);
  return {gap:style.columnGap,wrap:style.flexWrap,overflow:n.scrollWidth>n.clientWidth+2,links:links.map(a=>({label:a.textContent.trim(),path:a.matches("a")?new URL(a.href).pathname:null,height:a.getBoundingClientRect().height,font:getComputedStyle(a).fontSize,radius:getComputedStyle(a).borderRadius}))};
 });
 assert.equal(geom.links.length,4);
 assert(geom.gap==="8px"&&geom.wrap==="wrap"&&!geom.overflow&&geom.links.every(a=>a.height>=42&&a.radius==="8px"),JSON.stringify(geom));
 assert.deepEqual(geom.links.map(x=>[x.label,x.path]),expected);
}
async function checkR3Rail(rail,selected){
 await rail.waitFor({state:"visible"});
 const g=await rail.evaluate((r,index)=>{
  const nodes=[...r.children].filter(n=>n.matches("label,button")),css=getComputedStyle(r);
  const active=nodes[index],a=getComputedStyle(active),rect=r.getBoundingClientRect();
  return {count:nodes.length,display:css.display,wrap:css.flexWrap,padding:css.paddingTop,gap:css.columnGap,railBg:css.backgroundColor,activeBg:a.backgroundColor,surface:(()=>{const probe=document.createElement("span");probe.style.backgroundColor="var(--r3-tab-surface)";r.append(probe);const color=getComputedStyle(probe).backgroundColor;probe.remove();return color})(),heights:nodes.map(n=>n.getBoundingClientRect().height),others:nodes.filter(n=>n!==active).map(n=>getComputedStyle(n).backgroundColor),overflow:rect.width>document.documentElement.clientWidth+2,selected:nodes.filter(n=>n.matches("button[aria-selected=true]")).length};
 },selected);
 assert(g.count>1&&g.display==="flex"&&g.wrap==="nowrap"&&g.padding==="4px"&&g.gap==="4px"&&g.heights.every(h=>h>=42)&&!g.overflow&&g.activeBg===g.surface&&g.others.every(bg=>bg==="rgba(0, 0, 0, 0)"),JSON.stringify(g));
}
(async()=>{
 const browser=await ({chromium,webkit}[engine]).launch({headless:true});let checks=0;
 try{for(const width of widths){
  const ctx=await browser.newContext({viewport:{width,height:900}});
  try{
   await ctx.route("**/*",r=>{
    const u=new URL(r.request().url());if(u.origin===base.origin)return r.continue();
    const prefix="/npm/mathjax@3/es5/";
    if(u.origin==="https://cdn.jsdelivr.net"&&u.pathname.startsWith(prefix)){
     const rel=u.pathname.slice(prefix.length);
     if(/^[A-Za-z0-9_./-]+$/.test(rel)&&!rel.split("/").includes("..")){
      const file=path.resolve("node_modules/mathjax/es5",rel);if(fs.existsSync(file)&&fs.statSync(file).isFile())return r.fulfill({path:file});
     }
    }return r.abort();
   });
   const page=await ctx.newPage(),errors=[];
   page.on("pageerror",e=>errors.push(e.message));
   page.on("console",m=>{if(m.type()==="error"&&/HOLD|TOPIC_|GOLDEN_RUNTIME/.test(m.text()))errors.push(m.text())});
   if(scope==="all"){
   for(const s of specs){
    const url=new URL("thpt-preview/chuyen-de/cd"+s.cd+"/kien-thuc/",base);url.searchParams.set("outcome",s.outcome);
    assert((await page.goto(url.href,{waitUntil:"domcontentloaded"}))?.ok());
    const item=page.locator('[data-cd01-first-try="'+s.outcome+'"][data-thpt-canonical-item="'+s.item+'"]');
    await item.waitFor({state:"visible",timeout:20000});
    const module=page.locator('[data-topic-w1-module-panel="'+s.group+'"]');
    const rail=module.locator(".thpt-r4-knowledge-subtabs");
    const heading=module.locator('[id="'+s.anchor+'"]');
    assert.equal(await heading.innerText(),s.title);
    assert.equal(await heading.isVisible(),true);
    assert.equal(await rail.isVisible(),false);
    assert.equal(await module.getAttribute("data-slm-singleton-knowledge"),"1");
    assert.equal(await heading.count(),1);
    // Keep old heading/target ID and original FirstTry item binding.
    const payload=await page.locator("#slm-topic-public-bank").evaluate(n=>JSON.parse(n.textContent));
    const row=payload.placements["TOPIC:CD"+s.cd+":KNOWLEDGE_FIRST_TRY"].find(p=>p.outcome_id===s.outcome);
    assert.equal(row.item_id,s.item);
    assert.deepEqual(row.candidate_use.related_practice_item_ids,s.links);
    const storage=()=>page.evaluate(()=>localStorage.getItem(window.RoadmapLearnerEvidence.storageKey));
    const before=await storage();
    await item.locator('details[data-cd01-disclosure="solution"] summary').click();
    const review=item.locator("[data-cd01-bank-review]");
    await review.waitFor({state:"visible"});
    assert((await review.innerText()).includes("Kiến thức mục "+s.group));
    assert(!(await review.innerText()).includes("Kiến thức "+s.group+".1"));
    assert.deepEqual(await review.locator("[data-cd01-d6-target]").evaluateAll(nodes=>nodes.map(n=>({id:n.dataset.cd01D6Target,href:n.getAttribute("href")}))),s.links.map(id=>({id,href:"../luyen-tap/?item="+encodeURIComponent(id)})));
    assert.equal(await storage(),before,"reveal must not record an attempt");
    const modules=page.locator(".thpt-r4-knowledge-modules button");
    const other=page.locator('[data-topic-w1-module-tab]:not([data-topic-w1-module-tab="'+s.group+'"])').first();
    assert(await modules.count()>1);await other.click();
    const active=page.locator(".thpt-r4-knowledge-module-panel:not([hidden])");
    assert.equal(await active.count(),1);
    const otherRail=active.locator(".thpt-r4-knowledge-subtabs");
    assert(await otherRail.locator("button").count()>1);
    await otherRail.locator("button").last().click();
    assert.equal(await active.locator(".thpt-r4-knowledge-content-panel:not([hidden])").count(),1);
    await page.locator('[data-topic-w1-module-tab="'+s.group+'"]').click();
    await item.waitFor({state:"visible"});
    assert.equal(await rail.isVisible(),false);
    for(const theme of ["default","slate"]){
     await page.locator("body").evaluate((n,t)=>n.setAttribute("data-md-color-scheme",t),theme);
     assert(await item.isVisible());assert.equal(await rail.isVisible(),false);
     await checkR3Rail(page.locator(".thpt-r4-knowledge-modules"),Number(s.group)-1);
     if(s.cd==="02")await checkR3PageNav(page,".topic-w1-release-nav nav.thpt-sgk-lesson-nav",[["← Chuyên đề trước","/thpt-preview/chuyen-de/cd01/kien-thuc/"],["Chuyên đề sau →","/thpt-preview/chuyen-de/cd03/kien-thuc/"],["Luyện tập","/thpt-preview/chuyen-de/cd02/luyen-tap/"],["Tự kiểm tra","/thpt-preview/chuyen-de/cd02/tu-kiem-tra/"]]);
     assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
     checks++;
    }
   }
   for(const lesson of [5,6]){
    assert((await page.goto(new URL("thpt-preview/sgk/chuong-iii/bai-"+lesson+"/",base).href,{waitUntil:"domcontentloaded"}))?.ok());
    await page.locator('[data-sgk-bank-ready="1"]').waitFor({state:"attached",timeout:20000});
    await page.locator(".tabbed-labels label").filter({hasText:/^Kiến thức SGK$/}).first().click();
    const tabs=page.locator('[data-slm-r3-sgk-tabs="1"] > [data-slm-r3-tab-rail]');
    await checkR3Rail(tabs,1);
    const cards=page.locator("[data-slm-r3-knowledge]");
    const expected={"5":[["Khái niệm — sin và cos của một góc:","definition","Khái niệm","Sin và cos của một góc"],["Ghi nhớ từ hình:","recap","Kiến thức cần nhớ","Từ hình"],["Khái niệm — tan và cot:","definition","Khái niệm","Tan và cot"],["Quy tắc sử dụng công cụ:","rule","Quy tắc","Sử dụng công cụ"],["Ghi nhớ:","recap","Kiến thức cần nhớ","Mối quan hệ giữa các giá trị lượng giác của hai góc bù nhau"]],"6":[["Định lí côsin:","rule","Định lý","Côsin"],["Kiểm phương pháp:","recap","Kiến thức cần nhớ","Kiểm phương pháp"],["Định lí sin:","rule","Định lý","Sin"],["Ghi nhớ:","recap","Kiến thức cần nhớ","Định lí sin"],["Ghi nhớ đo đạc:","recap","Kiến thức cần nhớ","Đo đạc"],["Diện tích theo sin góc xen giữa:","formula","Công thức","Diện tích theo sin góc xen giữa"],["Công thức Heron:","formula","Công thức","Heron"],["Bản đồ lựa chọn:","recap","Kiến thức cần nhớ","Bản đồ lựa chọn"]]};
    assert.deepEqual(await cards.evaluateAll(ns=>ns.map(n=>[n.dataset.slmR3SourceLabel,n.dataset.slmR3Knowledge,n.querySelector(".slm-r3-box-type").textContent,n.querySelector(".slm-r3-box-title").textContent])),expected[lesson]);
    const before=await page.evaluate(()=>localStorage.getItem(window.RoadmapLearnerEvidence.storageKey));
    for(const theme of ["default","slate"]){
     await page.locator("body").evaluate((n,t)=>n.setAttribute("data-md-color-scheme",t),theme);
     await checkR3Rail(tabs,1);
     if(lesson===5)await checkR3PageNav(page,"[data-sgk-lesson-nav]",[["← Bài trước","/thpt-preview/sgk/chuong-ii/bai-4/"],["Bài sau →","/thpt-preview/sgk/chuong-iii/bai-6/"],["Core và Luyện tập","/thpt-preview/sgk/chuong-iii/luyen-tap/"],["Tự kiểm tra","/thpt-preview/sgk/chuong-iii/tu-kiem-tra-chuong/"]]);
     for(const card of await cards.all()){
      await card.scrollIntoViewIfNeeded();
      const body=card.locator(".slm-r3-box-body");
      await body.waitFor({state:"visible"});
      await body.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
      const geom=await card.evaluate(n=>{
       const h=n.querySelector(".slm-r3-box-head"),a=h.children[0],b=h.children[1],body=n.querySelector(".slm-r3-box-body"),r=h.getBoundingClientRect(),x=a.getBoundingClientRect(),y=b.getBoundingClientRect(),z=body.getBoundingClientRect();
       return {height:r.height,sameRow:Math.abs(x.left-r.left)<2&&y.left>=x.right-2&&y.top>=r.top-2&&y.bottom<=r.bottom+2,bodyBelow:z.top>=r.bottom-2,overflow:n.scrollWidth>n.clientWidth+2||document.documentElement.scrollWidth>innerWidth+2,fill:getComputedStyle(body).backgroundColor,surface:getComputedStyle(h).backgroundColor,kind:n.dataset.slmR3Knowledge,text:body.textContent.trim(),mathErrors:body.querySelectorAll("mjx-merror").length};
      });
      assert(geom.height>=42&&geom.sameRow&&geom.bodyBelow&&!geom.overflow&&geom.text&&geom.mathErrors===0,JSON.stringify({lesson,width,theme,geom}));
      assert.equal(geom.fill===geom.surface,geom.kind==="formula","semantic body fill");
     }
     assert.equal(await page.evaluate(()=>localStorage.getItem(window.RoadmapLearnerEvidence.storageKey)),before);
    }
    console.log("PASS R3 3+1 exact B"+lesson+" "+engine+" "+width+" two themes");
   }
   // Same component on the actual CĐ01/CĐ02 knowledge consumers, including
   // the explicit math title in CĐ02 and all existing formal callouts.
   for(const [cd,count] of [["01",12],["02",21]]){
    assert((await page.goto(new URL("thpt-preview/chuyen-de/cd"+cd+"/kien-thuc/",base).href,{waitUntil:"domcontentloaded"}))?.ok());
    const cards=page.locator("[data-slm-r3-knowledge]");await cards.first().waitFor({state:"attached",timeout:20000});
    assert.equal(await cards.count(),count,"CĐ"+cd+" exact existing cards");
    for(const card of await cards.all()){
     const ids=await card.evaluate(n=>[n.closest(".thpt-r4-knowledge-module-panel")?.id,n.closest(".thpt-r4-knowledge-content-panel")?.id].filter(Boolean));
     for(const id of ids){
      const control=page.locator('[aria-controls="'+id+'"]');
      if(await control.isVisible()&&await control.getAttribute("aria-selected")!=="true")await control.click();
     }
     await card.waitFor({state:"visible"});
     for(const theme of ["default","slate"]){
      await page.locator("body").evaluate((n,t)=>n.setAttribute("data-md-color-scheme",t),theme);
      const g=await card.evaluate(n=>{const h=n.querySelector(".slm-r3-box-head"),a=h.children[0],b=h.children[1],body=n.querySelector(".slm-r3-box-body"),r=h.getBoundingClientRect(),x=a.getBoundingClientRect(),y=b.getBoundingClientRect();return {height:r.height,side:y.left>=x.right-2&&y.bottom<=r.bottom+2,body:body.textContent.trim(),overflow:n.scrollWidth>n.clientWidth+2,fill:getComputedStyle(body).backgroundColor,surface:getComputedStyle(h).backgroundColor,kind:n.dataset.slmR3Knowledge,title:b.textContent.trim()};});
      assert(g.height>=42&&g.side&&g.body&&g.title&&!g.overflow,JSON.stringify({cd,width,theme,g}));
      assert.equal(g.fill===g.surface,g.kind==="formula");
     }
    }
    const broken=await cards.locator("mjx-merror,mjx-container mjx-container").count();assert.equal(broken,0,"CĐ"+cd+" rendered math");
    console.log("PASS R3 3+1 CĐ"+cd+" "+engine+" "+width+" "+count+" cards two themes");
   }
   // Verify each additional Topic consumer once at mobile width before
   // the common responsive component is accepted; no duplicate full-site QA.
   if(width===390)for(let n=3;n<=22;n++){
    const cd=String(n).padStart(2,"0");
    assert((await page.goto(new URL("thpt-preview/chuyen-de/cd"+cd+"/kien-thuc/",base).href,{waitUntil:"domcontentloaded"}))?.ok());
    await page.locator("[data-slm-r3-knowledge]").first().waitFor({state:"attached",timeout:20000});
    const inventory=await page.locator("[data-topic-w1-callout]").evaluateAll(ns=>ns.map(n=>({kind:n.dataset.slmR3Knowledge||null,source:n.dataset.slmR3SourceLabel||n.querySelector("strong")?.textContent||"",title:n.querySelector(".slm-r3-box-title")?.textContent||"",body:n.querySelector(".slm-r3-box-body")?.textContent.trim()||""})));
    assert(inventory.length>0&&inventory.every(x=>!x.kind||(x.title&&x.body)),JSON.stringify({cd,inventory}));
    const missing=inventory.filter(x=>!x.kind);
    console.log("R3_TOPIC_INVENTORY "+JSON.stringify({cd,total:inventory.length,converted:inventory.length-missing.length,missing:missing.map(x=>x.source)}));
    // Test actual visible card on each module, not a hidden DOM count.
    const mods=page.locator(".thpt-r4-knowledge-modules > button");
    for(const mod of await mods.all()){
     await mod.click();
     const card=page.locator("[data-slm-r3-knowledge]:visible").first();
     await card.waitFor({state:"visible"});
     for(const theme of ["default","slate"]){
      await page.locator("body").evaluate((n,t)=>n.setAttribute("data-md-color-scheme",t),theme);
      const g=await card.evaluate(n=>{const h=n.querySelector(".slm-r3-box-head"),a=h.children[0].getBoundingClientRect(),b=h.children[1].getBoundingClientRect();return {side:b.left>=a.right-2,overflow:n.scrollWidth>n.clientWidth+2,fill:getComputedStyle(n.querySelector(".slm-r3-box-body")).backgroundColor,surface:getComputedStyle(h).backgroundColor,kind:n.dataset.slmR3Knowledge};});
      assert(g.side&&!g.overflow&&((g.fill===g.surface)===(g.kind==="formula")),JSON.stringify({cd,theme,g}));
     }
    }
   }
   for(const [route,min] of [["sgk/lop-11/chuong-iv/bai-10/",5],["sgk/lop-12/chuong-v/bai-14/",8]]){
    assert((await page.goto(new URL("thpt-preview/"+route,base).href,{waitUntil:"domcontentloaded"}))?.ok());
    await page.locator('[data-sgk-bank-ready="1"]').waitFor({state:"attached",timeout:20000});
    await page.locator(".tabbed-labels label").filter({hasText:/^Kiến thức SGK$/}).first().click();
    const cards=page.locator("[data-slm-r3-knowledge]");assert(await cards.count()>=min,route+" explicit cards "+JSON.stringify(await page.locator(".thpt-r4-knowledge-conclusion,.thpt-r4-key-formula").evaluateAll(ns=>ns.map(n=>({label:n.querySelector("strong")?.textContent,kind:n.dataset.slmR3Knowledge})))));
    for(const card of await cards.all()){
     const g=await card.evaluate(n=>{const h=n.querySelector(".slm-r3-box-head"),a=h.children[0].getBoundingClientRect(),b=h.children[1].getBoundingClientRect();return {title:h.children[1].textContent.trim(),body:n.querySelector(".slm-r3-box-body").textContent.trim(),side:b.left>=a.right-2,overflow:n.scrollWidth>n.clientWidth+2};});
     assert(g.title&&g.body&&g.side&&!g.overflow,JSON.stringify({route,width,g}));
    }
    console.log("PASS R3 SGK named 3+1 "+route+" "+engine+" "+width);
   }
   // Real standalone SGK Written families: normal, split chapter order,
   // G11 legacy internal-ID headings. Keep canonical anchors and read-only reveal.
   for(const route of ["tu-luan-chuong-iii","tu-luan-chuong-iv-b09-b11","tu-luan-g11-chuong-iv"]){
    assert((await page.goto(new URL("thpt-preview/thu-vien/"+route+"/",base).href,{waitUntil:"domcontentloaded"}))?.ok());
    await page.locator('[data-sgk-bank-ready="1"]').waitFor({state:"attached",timeout:20000});
    const payload=await page.locator("#slm-sgk-public-bank").evaluate(n=>JSON.parse(n.textContent));
    const rows=Object.values(payload.placements).flat();
    const cards=page.locator('[data-slm-r3-written="1"]'),nav=page.locator('[data-slm-r3-written-toc="1"]');
    const expected=rows.map(p=>({id:p.item_id,label:"Bài "+p.order}));
    assert.deepEqual(await cards.evaluateAll(ns=>ns.map(n=>({id:n.dataset.thptWrittenCanonical,label:n.querySelector(":scope > h2").textContent.trim()}))),expected);
    const anchors=await cards.evaluateAll(ns=>ns.map(n=>"#"+n.id));
    assert.deepEqual(await nav.locator("a").evaluateAll(ns=>ns.map(n=>({href:n.getAttribute("href"),label:n.textContent.trim()}))),expected.map((x,i)=>({href:anchors[i],label:x.label})));
    assert.equal(await cards.locator("input,textarea,button.thpt-r4-formative-submit").count(),0);
    const before=await page.evaluate(()=>localStorage.getItem(window.RoadmapLearnerEvidence.storageKey));
    const first=cards.first(),reveal=first.locator('details[data-cd01-disclosure="solution"]');
    assert.equal(await reveal.evaluate(n=>n.open),false);
    if(await nav.isVisible()){
     await nav.locator("a").last().click();
     assert.equal(await page.evaluate(()=>location.hash),anchors.at(-1));
    }
    await reveal.locator("summary").click();
    await reveal.locator("[data-cd01-bank-review]").waitFor({state:"visible"});
    for(const theme of ["default","slate"]){
     await page.locator("body").evaluate((n,t)=>n.setAttribute("data-md-color-scheme",t),theme);
     for(const card of await cards.all()){
      const g=await card.evaluate(n=>({visible:n.getBoundingClientRect().width>0,overflow:n.scrollWidth>n.clientWidth+2,eyebrow:n.querySelector(":scope > .thpt-r4-eyebrow")?.getClientRects().length||0,math:n.querySelectorAll("mjx-merror").length}));
      assert(g.visible&&!g.overflow&&!g.eyebrow&&!g.math,JSON.stringify({route,width,theme,g}));
     }
    }
    assert.equal(await page.evaluate(()=>localStorage.getItem(window.RoadmapLearnerEvidence.storageKey)),before);
    console.log("PASS R3 Written "+route+" "+engine+" "+width+" "+rows.length+" canonical cards");
   }
   }
   // Empty and synthetic populated progress: no actual learner data.
   assert((await page.goto(new URL("thpt-preview/tien-do/",base).href,{waitUntil:"domcontentloaded"}))?.ok());
   const progress=page.locator("[data-slm-r3-progress]");
   await progress.waitFor({state:"visible"});
   const summary=path=>progress.locator('[data-progress-path="'+path+'"]');
   const metric=(path,key)=>summary(path).locator('[data-progress-metric="'+key+'"] strong').textContent();
   const catalog=await page.locator("#slm-r3-progress-index").evaluate(n=>JSON.parse(n.textContent));
   assert.equal(catalog.sgk.flatMap(g=>g.chapters.flatMap(c=>c.lessons)).length,79);assert.equal(catalog.topic.length,22);
   if(process.env.SLM_R3_LABELS==="1"){
    for(const g of catalog.sgk)for(const c of g.chapters){
     const covered=new Set(c.skills.flatMap(s=>s.ids));assert(c.ids.every(id=>covered.has(id)),g.grade+":"+c.key+" missing skill label");
    }
    await progress.locator("summary").filter({hasText:/^Theo SGK$/}).click();
    const gradeFold=progress.locator("details").filter({has:page.locator("summary").filter({hasText:/^Lớp 10/})}).last();
    await gradeFold.locator(":scope > summary").click();
    const chapter=catalog.sgk[0].chapters.find(c=>c.key==="CHVI");
    const chapterFold=gradeFold.locator("details").filter({has:page.locator("summary").filter({hasText:chapter.title})}).last();
    await chapterFold.locator(":scope > summary").click();
    await chapterFold.locator("button.slm-r3-progress-link").filter({hasText:chapter.title}).click();
    const detail=progress.locator(".slm-r3-progress-detail");await detail.waitFor({state:"visible"});
    await detail.locator("summary").click();
    const names=await detail.locator("tbody tr td:first-child").allTextContents();
    assert.deepEqual(names,chapter.skills.map(s=>s.title));assert(names.includes("Tập xác định của hàm số"));
    await page.reload({waitUntil:"domcontentloaded"});await progress.waitFor({state:"visible"});
   }
   const shared=catalog.sgk.flatMap(g=>g.chapters.map(c=>({...c,grade:g.grade}))).flatMap(c=>c.lessons.flatMap(l=>l.ids.map(id=>({id,c,l,topic:catalog.topic.find(t=>t.ids.includes(id))})))).find(x=>x.topic);
   assert(shared,"canonical shared item needed for attribution regression");
   const original=await page.evaluate(()=>{const key=window.RoadmapLearnerEvidence.storageKey,previous=localStorage.getItem(key);localStorage.removeItem(key);return previous});
   await page.reload({waitUntil:"domcontentloaded"});await progress.waitFor({state:"visible"});
   assert.equal(await metric("sgk","ratio"),"0/0");assert.equal(await metric("topic","ratio"),"0/0");
   const fixture=await page.evaluate(({id,c,topic})=>{
    const value=JSON.stringify({questions:{[id]:{attempted:3,correct:2}},tags:{},thpt_submission_receipts:{["thpt-sgk-g"+c.grade+"-"+c.key.toLowerCase()+"-synthetic"]:{submitted_at:"2026-12-01T00:00:00Z",items:[{id,correct:true}]},["thpt-"+topic.key.toLowerCase()+"-synthetic"]:{submitted_at:"2026-12-02T00:00:00Z",items:[{id,correct:false}]}}});
    localStorage.setItem(window.RoadmapLearnerEvidence.storageKey,value);return value;
   },shared);
   await page.reload({waitUntil:"domcontentloaded"});await progress.waitFor({state:"visible"});
   assert.equal(await metric("sgk","ratio"),"1/1");assert.equal(await metric("topic","ratio"),"0/1");
   assert((await progress.innerText()).includes("1 lượt trả lời trước đây"));
   assert.equal(await progress.locator("details[open]").count(),0);
   await progress.locator("summary").filter({hasText:/^Theo Chuyên đề$/}).click();
   const topicFold=progress.locator("details").filter({has:page.locator("summary").filter({hasText:shared.topic.title})}).last();
   await topicFold.locator(":scope > summary").click();await topicFold.locator("button.slm-r3-progress-link").click();
   await progress.locator(".slm-r3-progress-detail").waitFor({state:"visible"});
   assert.equal(await progress.locator(".slm-r3-progress-detail [data-progress-metric=attempts] strong").textContent(),"1");
   const skillFold=progress.locator(".slm-r3-progress-detail details");assert.equal(await skillFold.evaluate(n=>n.open),false);await skillFold.locator("summary").click();
   assert(await skillFold.locator("table tr").count()>=2);assert(!/\b(?:TOP\d\d-O\d\d|G1[012]-[A-Z0-9_-]+)\b/.test(await skillFold.innerText()));
   const expected=shared.topic.skills.filter(s=>s.ids.includes(shared.id)).map(s=>s.title);
   // Assert actual visible rows and exact label text; innerText on the whole
   // expanded fold can insert layout-dependent line breaks in WebKit.
   for(const name of expected){const cell=skillFold.locator("tbody tr td:first-child").filter({hasText:name});await cell.waitFor({state:"visible"});assert.equal(await cell.textContent(),name);assert.equal(await cell.locator("..").locator("td").last().textContent(),"0/1");}

   for(const theme of ["default","slate"]){
    await page.locator("body").evaluate((n,t)=>n.setAttribute("data-md-color-scheme",t),theme);
    assert(await progress.evaluate(n=>n.scrollWidth<=n.clientWidth+2));
   }
   assert.equal(await page.evaluate(()=>localStorage.getItem(window.RoadmapLearnerEvidence.storageKey)),fixture);
   assert((await page.goto(new URL("thpt-preview/thu-vien/ban-do-ky-nang/",base).href,{waitUntil:"domcontentloaded"}))?.ok());
   const map=page.locator("[data-slm-r3-progress]");await map.waitFor({state:"visible"});
   assert.equal(await map.locator("details[open]").count(),0);
   if(process.env.SLM_R3_LABELS==="1"){
    await map.locator("summary").filter({hasText:/^Theo SGK$/}).click();
    for(const g of catalog.sgk)for(const c of g.chapters){
     const leaf=map.locator("details").filter({has:page.locator("summary").filter({hasText:"Lớp "+g.grade+" · "+c.title})}).last();
     assert.deepEqual(await leaf.locator("tbody tr td:first-child").allTextContents(),c.skills.map(s=>s.title),g.grade+":"+c.key);
    }
    await map.locator("summary").filter({hasText:/^Theo SGK$/}).click();
    console.log("PASS R3 all SGK named skill rows rendered in map "+engine+" "+width);
   }
   await map.locator("summary").filter({hasText:/^Theo Chuyên đề$/}).click();
   const mapTopic=map.locator("details").filter({has:page.locator("summary").filter({hasText:shared.topic.title})}).last();
   await mapTopic.locator(":scope > summary").click();
   for(const name of expected){const cell=mapTopic.locator("tbody tr td:first-child").filter({hasText:name});await cell.waitFor({state:"visible"});assert.equal(await cell.textContent(),name);assert.equal(await cell.locator("..").locator("td").last().textContent(),"0/1 lượt đúng");}
   assert((await mapTopic.innerText()).includes("0/1"));
   assert.equal(await page.evaluate(()=>localStorage.getItem(window.RoadmapLearnerEvidence.storageKey)),fixture);
   await page.evaluate(v=>{const k=window.RoadmapLearnerEvidence.storageKey;if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)},original);
   console.log("PASS R3 progress actual shared membership, distinct receipt attribution, legacy preservation, no writes "+engine+" "+width);
   assert.deepEqual(errors,[]);
  }finally{await ctx.close()}
 }}finally{await browser.close()}
 console.log("PASS R3 "+scope+" browser scope "+engine+" "+checks+" hierarchy checks; not full release acceptance");
})().catch(e=>{console.error(e.stack||e);process.exitCode=1});
