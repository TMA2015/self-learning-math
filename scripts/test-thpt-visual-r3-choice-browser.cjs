"use strict";
// R01 Visual R3: actual assembled-product choice layout only.
// Run after building the candidate and serving it on loopback. This test
// does not replace canonical bank scoring, whole-submit or source/ID tests.
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const {chromium,webkit}=require("playwright");
const base=new URL(process.env.SLM_R3_BASE||"http://127.0.0.1:8765/");
assert(["127.0.0.1","localhost","[::1]"].includes(base.hostname)&&base.protocol==="http:","Use an isolated local candidate, never LIVE");
const engine=process.env.SLM_R3_ENGINE||"chromium";
assert(["chromium","webkit"].includes(engine));
const cases=[
 ["SGK B05 FirstTry","sgk/chuong-iii/bai-5/","first","THPT-G10-CHIII-TRY01"],
 ["SGK ChIII Core","sgk/chuong-iii/luyen-tap/","practice","THPT-G10-B05-C01"],
 ["SGK ChIII END","sgk/chuong-iii/tu-kiem-tra-chuong/","end"],
 ["CĐ01 FirstTry","chuyen-de/cd01/kien-thuc/","first","TOP01-O01"],
 ["CĐ01 Practice","chuyen-de/cd01/luyen-tap/","practice","THPT-G10-B01-C01"],
 ["CĐ01 END","chuyen-de/cd01/tu-kiem-tra/","end"],
 ["CĐ02 FirstTry","chuyen-de/cd02/kien-thuc/","first","TOP02-O01"],
 ["CĐ02 Practice","chuyen-de/cd02/luyen-tap/","practice","THPT-G10-B03-C01"],
 ["CĐ02 END","chuyen-de/cd02/tu-kiem-tra/","end"]
];
const groupSelector='[data-slm-answer-layout="1"]';
const widths=[1440,820,390,1440];
const readEvidence=page=>page.evaluate(()=>localStorage.getItem(window.RoadmapLearnerEvidence.storageKey));
async function openCase(page,[name,route,mode,id]){
 let url=new URL("thpt-preview/"+route,base);
 if(mode==="practice")url.searchParams.set("item",id);
 if(mode==="first"&&id.startsWith("TOP"))url.searchParams.set("outcome",id);
 assert((await page.goto(url.href,{waitUntil:"domcontentloaded"}))?.ok(),name+" candidate route");
 await page.waitForFunction(()=>!!window.THPT_GOLDEN_RUNTIME&&!!window.RoadmapLearnerEvidence);
 let target;
 if(mode==="practice")target=page.locator('dialog[open] [data-thpt-canonical-item="'+id+'"]');
 else if(mode==="first"&&id.startsWith("TOP"))target=page.locator('[data-cd01-first-try="'+id+'"]');
 else if(mode==="first"){
  target=page.locator('[data-sgk-first-try="'+id+'"]');
  await target.waitFor({state:"attached"});
  if(!await target.isVisible()){
   for(const tab of ["Khám phá kiến thức","Kiến thức SGK"]){
    const label=page.locator(".tabbed-labels label").filter({hasText:new RegExp("^"+tab+"$")}).first();
    if(await label.count()){await label.click();if(await target.isVisible())break;}
   }
  }
 }else target=page.locator('[data-thpt-canonical-item]:visible').filter({has:page.locator(groupSelector)}).last();
 await target.waitFor({state:"visible",timeout:20000});
 const group=target.locator(groupSelector+":visible").first();
 await group.waitFor({state:"visible"});
 return {target,group};
}
async function mathReady(group){
 await group.evaluate(n=>n.dataset.r3MathProbe="1");
 try{await group.page().waitForFunction(()=>{
  const root=document.querySelector('[data-r3-math-probe="1"]');
  return root&&[...root.querySelectorAll(".ai-math-inline,.ai-math-display,.arithmatex")].filter(n=>n.getClientRects().length).every(n=>n.querySelector("mjx-container")||n.matches("mjx-container"));
 },null,{timeout:20000});}finally{await group.evaluate(n=>delete n.dataset.r3MathProbe);}
 const broken=await group.locator("mjx-merror,mjx-container mjx-container").evaluateAll(ns=>ns.map(n=>({tag:n.tagName,tex:n.getAttribute("data-mjx-error")||n.textContent.slice(0,200),html:n.outerHTML.slice(0,400)})));
 assert.deepEqual(broken,[],"actual math rendering "+JSON.stringify(broken));
}
async function geometry(group){
 // Wait for layout after resize/typesetting, not only data attribute presence.
 await group.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
 return group.evaluate(g=>{
  const labels=[...g.children].filter(n=>n.tagName==="LABEL"),rect=g.getBoundingClientRect();
  const boxes=labels.map(n=>{const r=n.getBoundingClientRect();return {x:r.x,y:r.y,right:r.right,bottom:r.bottom,w:r.width,h:r.height,clip:n.scrollWidth>n.clientWidth+3};});
  const rows=[];
  for(const b of boxes){let row=rows.find(r=>Math.abs(r.y-b.y)<2);if(!row){row={y:b.y,boxes:[]};rows.push(row)}row.boxes.push(b);}
  const overlaps=rows.some(r=>r.boxes.some((b,i)=>i>0&&b.x<r.boxes[i-1].right-1));
  const cols=Math.max(...rows.map(r=>r.boxes.length),0);
  const css=getComputedStyle(g);
  // Chromium fieldset may return the functional repeat() serialization,
  // while div/WebKit return resolved pixel tracks. Count tracks, not words.
  const trackCSS=css.gridTemplateColumns.trim();
  const repeat=/^repeat\(\s*(\d+)\s*,\s*minmax\(\s*0(?:px)?\s*,\s*1fr\s*\)\s*\)$/.exec(trackCSS);
  const declared=repeat?Number(repeat[1]):/^\d+(?:\.\d+)?px(?:\s+\d+(?:\.\d+)?px)*$/.test(trackCSS)?trackCSS.split(/\s+/).length:0;
  const policy=Number(g.style.getPropertyValue("--slm-answer-cols"));
  return {cols,declared,policy,trackCSS,count:labels.length,
   outside:boxes.some(b=>b.x<rect.x-2||b.right>rect.right+2||b.w<=0||b.h<40),
   clip:boxes.some(b=>b.clip),overlaps,pageOverflow:document.documentElement.scrollWidth>innerWidth+2,
   values:labels.map(n=>n.querySelector("input")?.value),checked:labels.filter(n=>n.querySelector("input:checked")).map(n=>n.querySelector("input").value)};
 });
}
(async()=>{
 const browser=await ({chromium,webkit}[engine]).launch({headless:true});
 const context=await browser.newContext({viewport:{width:1440,height:900}});
 try{
  await context.route("**/*",r=>{
   const u=new URL(r.request().url());if(u.origin===base.origin)return r.continue();
   const prefix="/npm/mathjax@3/es5/";
   if(u.origin==="https://cdn.jsdelivr.net"&&u.pathname.startsWith(prefix)){
    const rel=u.pathname.slice(prefix.length);
    if(/^[A-Za-z0-9_./-]+$/.test(rel)&&!rel.split("/").includes("..")){
     const file=path.resolve("node_modules/mathjax/es5",rel);
     if(fs.existsSync(file)&&fs.statSync(file).isFile())return r.fulfill({path:file});
    }
   }
   return r.abort();
  });
  const page=await context.newPage(),errors=[],observed=new Set();let checks=0;
  page.on("pageerror",e=>errors.push(e.message));
  page.on("console",m=>{if(m.type()==="error"&&/HOLD|GOLDEN_RUNTIME|SGK_BANK_|TOPIC_/.test(m.text()))errors.push(m.text())});
  for(const spec of cases){
   await page.setViewportSize({width:1440,height:900});
   const {group,target}=await openCase(page,spec);
   await mathReady(group);
   const start=await geometry(group);assert(start.count>=2,spec[0]);
   assert(start.values.every(Boolean)&&new Set(start.values).size===start.count,spec[0]+" option identity");
   const before=await readEvidence(page);
   const first=group.locator("input").first();await first.check();
   const checked=await geometry(group);assert(checked.checked.includes(start.values[0]),spec[0]+" native input");
   for(const theme of ["default","slate"]){
    // Component color-scheme geometry; actual theme-switch navigation is separate shell QA.
    await page.locator("body").evaluate((n,t)=>n.setAttribute("data-md-color-scheme",t),theme);
    for(const width of widths){
     await page.setViewportSize({width,height:900});await mathReady(group);
     const a=await geometry(group);const msg=spec[0]+" "+theme+" "+width+" "+JSON.stringify(a);
     if(spec[2]==="first"){
      const app=await target.evaluate(card=>{
       const shell=card.parentElement,header=shell.querySelector(":scope > .slm-r3-app-head"),style=getComputedStyle(card);
       if(!header)return null;
       return {shell:shell.dataset.slmApplication,title:header.querySelector("strong")?.textContent.trim(),pad:style.paddingTop,headerSize:getComputedStyle(header).fontSize,headWidth:header.getBoundingClientRect().width,bodyWidth:card.getBoundingClientRect().width};
      });
      assert(app&&app.shell==="1"&&app.title==="Vận dụng",msg+" application title/shell");
      assert.equal(app.headerSize,"14px",msg);
      assert.equal(app.pad,width<=760?"12px":"13px",msg);
      assert(Math.abs(app.headWidth-app.bodyWidth)<2,msg+" application width");
     }
     assert([1,2,4].includes(a.cols),msg);
     assert.equal(a.cols,a.declared,msg);
     assert.equal(a.cols,a.policy,msg);
     assert(!a.outside&&!a.clip&&!a.overlaps&&!a.pageOverflow,msg);
     assert.deepEqual(a.values,start.values,msg);
     assert.deepEqual(a.checked,checked.checked,msg);
     if(spec[0]==="SGK ChIII Core"&&width===1440)assert.equal(a.cols,4,msg+" short fraction options should share one row");
     observed.add(a.cols);checks++;
    }
   }
   assert.equal(await readEvidence(page),before,spec[0]+" layout/selection must not create evidence");
   if(spec[2]==="end")assert.equal(await target.locator("[data-cd01-bank-review]").count(),0,spec[0]+" no pre-submit answer");
  }
  // SGK discovery placement: use the real tab controls, not a hidden DOM count.
  // All previously approved IDs remain canonical and appear only in Discovery.
  for(const [lesson,ids] of [[1,["01","02","03","04","05"]],[2,["06","10","07","08","09","11"]],[3,["01","02","03","04","05"]],[4,["06","07","08","09","10"]],[5,["01","02","03","04","05","11"]],[6,["06","07","10","08","09"]]]){
   await page.setViewportSize({width:1440,height:900});
   assert((await page.goto(new URL("thpt-preview/sgk/chuong-"+(lesson<=2?"i":lesson<=4?"ii":"iii")+"/bai-"+lesson+"/",base).href,{waitUntil:"domcontentloaded"}))?.ok());
   const cards=page.locator("[data-sgk-first-try]");
   await page.locator('[data-sgk-bank-ready="1"]').waitFor({state:"attached",timeout:20000});
   const expected=ids.map(n=>"THPT-G10-CH"+(lesson<=2?"I":lesson<=4?"II":"III")+"-TRY"+n);
   assert.deepEqual(await cards.evaluateAll(ns=>ns.map(n=>n.dataset.sgkFirstTry)),expected,"B"+lesson+" FirstTry identity/order");
   const tab=name=>page.locator(".tabbed-labels label").filter({hasText:new RegExp("^"+name+"$")}).first();
   const discovery=tab("Khám phá kiến thức"),knowledge=tab("Kiến thức SGK");
   await discovery.click();
   const prior=await readEvidence(page);
   for(const width of [390,820,1440]){
    await page.setViewportSize({width,height:900});
    assert.equal(await cards.filter({visible:true}).count(),ids.length,"B"+lesson+" all FirstTry in Discovery "+width);
    for(const card of await cards.all()){
     const group=card.locator(groupSelector);await mathReady(group);
     const g=await geometry(group);
     assert([1,2,4].includes(g.cols)&&g.cols===g.policy&&!g.outside&&!g.clip&&!g.overlaps&&!g.pageOverflow,"B"+lesson+" "+width+" "+JSON.stringify(g));
     assert.equal(await card.locator("input").count(),4);
    }
    if(lesson===6){
     const figure=page.locator('img[src*="G10_B06_SURVEY_RIGHT_TRIANGLE_R01.svg"]');
     assert.equal(await figure.count(),1);
     // Lazy SVG may have zero height until scrolled near the viewport in WebKit.
     const frame=figure.locator("xpath=..");await frame.scrollIntoViewIfNeeded();
     await figure.waitFor({state:"visible",timeout:15000});
     await figure.evaluate(img=>img.decode());
     assert(await figure.evaluate(img=>img.complete&&img.naturalWidth>0&&img.naturalHeight>0&&img.getBoundingClientRect().width>0&&img.getBoundingClientRect().height>0),"survey SVG decoded and has real rendered dimensions");
     assert(await page.locator('[data-sgk-first-try="THPT-G10-CHIII-TRY10"]').evaluate((card,img)=>!!(card.compareDocumentPosition(img)&Node.DOCUMENT_POSITION_FOLLOWING),await figure.elementHandle()),"survey answer figure follows the exercise");
    }
   }
   const chosen=cards.first().locator("input").first();await chosen.check();
   await knowledge.click();assert.equal(await cards.filter({visible:true}).count(),0,"B"+lesson+" no duplicated FirstTry in Knowledge");
   await discovery.click();assert(await chosen.isChecked(),"tab roundtrip preserves selection");
   assert.equal(await readEvidence(page),prior,"no recorded attempt before submit");
   console.log("PASS R3 SGK Discovery placement B"+lesson+" "+engine+" "+ids.length+" canonical items");
  }
  // Existing six static self-check prompts in B17/B18: relocation only.
  // Keep the original disclosure, no invented bank IDs or scoring.
  for(const lesson of [17,18]){
   await page.setViewportSize({width:1440,height:900});
   assert((await page.goto(new URL("thpt-preview/sgk/chuong-vi/bai-"+lesson+"/",base).href,{waitUntil:"domcontentloaded"}))?.ok());
   await page.locator('[data-sgk-bank-ready="1"]').waitFor({state:"attached",timeout:20000});
   const tab=name=>page.locator(".tabbed-labels label").filter({hasText:new RegExp("^"+name+"$")}).first();
   // Existing SGK Golden polish normalizes every Discovery question
   // summary to "Đối chiếu". Identify the audited group by its exact shell.
   const staticBody=page.locator('[data-slm-static-application="1"]');
   await staticBody.waitFor({state:"attached",timeout:20000});
   assert.equal(await staticBody.count(),1,"B"+lesson+" one existing static group");
   const summary=staticBody.locator(":scope > details.question > summary");
   assert.equal(await summary.textContent(),"Đối chiếu");
   assert.equal(await staticBody.locator("xpath=..").locator(":scope > .slm-r3-app-head").textContent(),"Vận dụng");
   const details=summary.locator("xpath=..");
   await tab("Khám phá kiến thức").click();
   const before=await readEvidence(page);
   assert.equal(await details.evaluate(d=>d.open),false,"initially closed");
   const list=details.locator("xpath=preceding-sibling::*[1]");
   assert.equal(await list.evaluate(n=>n.tagName), "OL");
   assert.equal(await list.locator(":scope > li").count(),3);
   assert.equal(await details.locator("input,button,[data-thpt-canonical-item]").count(),0);
   for(const width of [390,820,1440]){
    await page.setViewportSize({width,height:900});
    await summary.scrollIntoViewIfNeeded();
    await summary.waitFor({state:"visible"});
    await summary.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    const revealGeometry=await summary.evaluate(n=>{const r=n.getBoundingClientRect(),p=n.parentElement.getBoundingClientRect(),s=getComputedStyle(n);return {height:r.height,width:r.width,parentWidth:p.width,minHeight:s.minHeight,cssWidth:s.width,boxSizing:s.boxSizing}});
    assert(revealGeometry.height>=42&&Math.abs(revealGeometry.width-revealGeometry.parentWidth)<2,"R3 full-width native reveal "+JSON.stringify({lesson,engine,width,revealGeometry}));
    await summary.click();
    assert(await details.evaluate(d=>d.open),"open existing self-check");
    const answers=details.locator("ol > li");assert.equal(await answers.count(),3);
    await answers.last().waitFor({state:"visible"});
    await mathReady(details);
    await details.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    assert(await details.evaluate(d=>document.documentElement.scrollWidth<=innerWidth+2 && d.scrollWidth<=d.clientWidth+2),"B"+lesson+" disclosure overflow "+width);
    await summary.click();assert.equal(await details.evaluate(d=>d.open),false);
   }
   await tab("Ví dụ").click();assert.equal(await summary.isVisible(),false,"not duplicated in Examples");
   await tab("Kiến thức SGK").click();assert.equal(await summary.isVisible(),false,"not duplicated in Knowledge");
   await tab("Khám phá kiến thức").click();assert(await summary.isVisible());
   assert.equal(await readEvidence(page),before,"static reveal must not create evidence");
   console.log("PASS R3 SGK static Discovery B"+lesson+" "+engine+" 3 prompts and original disclosure");
  }
  // Same approved tile geometry for ordinary SGK and Topic hubs.
  const hubs=[
   ["sgk/chuong-iii/luyen-tap/","THPT-G10-B05-C01"],
   ["sgk/lop-11/chuong-iv/luyen-tap/",null],
   ["chuyen-de/cd01/luyen-tap/","THPT-G10-B01-C01"],
   ["chuyen-de/cd02/luyen-tap/","THPT-TOP02-ADD01"]
  ];
  let tileChecks=0;
  for(const [route,firstId] of hubs){
   assert((await page.goto(new URL("thpt-preview/"+route,base).href,{waitUntil:"domcontentloaded"}))?.ok());
   const hub=page.locator('[data-slm-practice-hub="1"]');
   await hub.waitFor({state:"visible",timeout:20000});
   for(const theme of ["default","slate"]){
    await page.locator("body").evaluate((n,t)=>n.setAttribute("data-md-color-scheme",t),theme);
    for(const width of [1440,820,390]){
     await page.setViewportSize({width,height:900});
     // Match the answer-layout probe: measure after viewport layout and font
     // settlement. Never wait for overflow to disappear or loosen its limit.
     const raw=await page.evaluate(()=>({viewport:innerWidth,scroll:document.documentElement.scrollWidth}));
     await hub.evaluate(async root=>{
      if(document.fonts)await document.fonts.ready;
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      const sample=()=>{const r=root.getBoundingClientRect();return [innerWidth,document.documentElement.scrollWidth,r.x,r.width,r.height].join(":")};
      let previous=sample(),stable=0;
      for(let i=0;i<90&&stable<3;i++){
       await new Promise(resolve=>requestAnimationFrame(resolve));
       const next=sample();stable=next===previous?stable+1:0;previous=next;
      }
      if(stable<3)throw Error("R3_HUB_LAYOUT_NOT_STABLE");
     });
     const geo=await hub.evaluate(root=>{
      const bounds=root.getBoundingClientRect(),cards=[...root.querySelectorAll('[data-slm-practice-tile="1"]')];
      return {width:bounds.width,overflow:document.documentElement.scrollWidth>innerWidth+2,cards:cards.map(c=>{
       const r=c.getBoundingClientRect(),h=c.querySelector(".slm-r3-tile-head"),n=c.querySelector(".slm-r3-tile-number"),b=c.querySelector("button"),br=b.getBoundingClientRect(),style=getComputedStyle(c);
       return {x:r.x,y:r.y,w:r.width,h:r.height,head:h.getBoundingClientRect().height,num:n.getBoundingClientRect().width,buttonH:br.height,buttonW:br.width,rightGap:r.right-br.right,padding:style.paddingTop,radius:style.borderRadius,title:c.querySelector(".slm-r3-tile-title").textContent,count:c.querySelector(".slm-r3-tile-count").textContent,button:b.textContent,overflow:c.scrollWidth>c.clientWidth+2};
      })};
     });
     assert(geo.cards.length>=2,route);
     if(raw.scroll>raw.viewport+2||geo.overflow){
      const diagnostic=await page.evaluate(()=>{
       const width=innerWidth;
       return {viewport:width,scroll:document.documentElement.scrollWidth,bodyScroll:document.body.scrollWidth,
        offenders:[...document.querySelectorAll("body *")].filter(n=>n.getClientRects().length).map(n=>{
         const r=n.getBoundingClientRect(),s=getComputedStyle(n);
         return {tag:n.tagName,id:n.id||"",cls:typeof n.className==="string"?n.className.slice(0,160):"",left:Math.round(r.left),right:Math.round(r.right),width:Math.round(r.width),scroll:n.scrollWidth,client:n.clientWidth,position:s.position,overflowX:s.overflowX};
        }).filter(n=>n.right>width+2||n.scroll>n.client+2).sort((a,b)=>Math.max(b.right-width,b.scroll-b.client)-Math.max(a.right-width,a.scroll-a.client)).slice(0,15)};
      });
      console.log("R3_HUB_OVERFLOW_DIAGNOSTIC "+JSON.stringify({engine,route,theme,width,raw,stable:diagnostic}));
     }
     assert(!geo.overflow,route+" "+engine+" "+theme+" "+width+" page overflow");
     assert.equal(await page.locator('[data-slm-application="1"]').count(),0,route+" FirstTry shell must not leak into Practice");
     const expectedWidth=(geo.width-(width>760?14:0))/(width>760?2:1);
     for(const card of geo.cards){
      const msg=route+" "+theme+" "+width+" "+JSON.stringify(card);
      assert(Math.abs(card.w-expectedWidth)<2,msg);
      assert.equal(card.padding,"16px",msg);assert.equal(card.radius,"10px",msg);
      assert(Math.abs(card.buttonH-42)<1&&Math.abs(card.num-36)<1,msg);
      assert(width<=760||card.head>=77,msg);
      assert(Math.abs(card.rightGap-17)<2,msg);
      assert(card.buttonW<=card.w-32+1&&card.buttonW>=Math.min(124,card.w-34)-1,msg);
      assert(card.title.trim()&&/^\d+ câu$/.test(card.count)&&card.button==="Luyện tập"&&!card.overflow,msg);
     }
     tileChecks++;
    }
   }
   const first=hub.locator('[data-slm-practice-tile="1"] button').first();
   await first.click();
   const dialog=page.locator("dialog[open]");await dialog.waitFor({state:"visible"});
   const item=dialog.locator("[data-thpt-canonical-item]").first();await item.waitFor({state:"visible"});
   if(firstId)assert.equal(await item.getAttribute("data-thpt-canonical-item"),firstId,route);
   await dialog.locator("[data-thpt-modal-close]").click();await dialog.waitFor({state:"hidden"});
   assert(await first.evaluate(n=>document.activeElement===n),route+" restores focus");
  }
  console.log("PASS R3 shared practice tile geometry and launch "+engine+" "+tileChecks+" viewport/theme checks");
  assert.deepEqual([...observed].sort((a,b)=>a-b),[1,2,4],"actual routes must exercise every approved layout");
  assert.deepEqual(errors,[]);
  console.log("PASS R3 public choice geometry "+engine+" "+checks+" viewport/theme checks; not full release acceptance");
 }finally{await context.close();await browser.close()}
})().catch(e=>{console.error(e.stack||e);process.exitCode=1});
