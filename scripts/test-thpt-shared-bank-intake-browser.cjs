"use strict";
/* #1091 R01 pre-cutover: real browser shared runtime and existing consumer regressions.
 * Candidate data remains outside docs. Calling API on a real Topic page is NOT
 * a claim that the learner-facing Topic adapter has been integrated or accepted.
 * No network to Firebase, no production storage, no independent RD1 imported.
 */
const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
const {chromium,webkit}=require("playwright");
const engine=process.env.BANK_BROWSER_ENGINE||"chromium";
assert(["chromium","webkit"].includes(engine));
const payload=JSON.parse(fs.readFileSync(process.env.BANK_PROJECTION,"utf8"));
assert.equal(payload.status,"INTAKE_ONLY_NOT_PUBLIC");
const pilot=JSON.parse(fs.readFileSync(require("node:path").join(require("node:path").dirname(process.env.BANK_PROJECTION),"cd01-adapter-candidate.json"),"utf8"));
// Reuse the actual adapter's pure parsing functions; verify the entire generated
// Written projection independently for source and TeX preservation, then sample
// every structural presentation family in the actual browser.
const runtimeSource=fs.readFileSync("docs/assets/javascripts/thpt-topic01-release-tabs-v1.js","utf8");
const helperStart=runtimeSource.indexOf("const writtenMathPattern"),helperEnd=runtimeSource.indexOf("const bankWrittenSection");
assert(helperStart>=0&&helperEnd>helperStart);
const {writtenSections,writtenLayout,writtenMathPattern}=new Function(runtimeSource.slice(helperStart,helperEnd)+"return {writtenSections,writtenLayout,writtenMathPattern};")();
const writtenMath=s=>[...s.matchAll(writtenMathPattern())].map(m=>m[0]);
const noSpace=s=>s.replace(/\s/g,"");
const expectedHint=s=>/^[ \t]*(?:[-*][ \t]+)?\*\*(?:Gợi ý|Hint)/im.test(s);
const actualParts=q=>writtenSections(q.worked_solution).filter(p=>p.label||p.body.trim());
const ownerWrittenIds=new Set(["THPT-TOP02-W01","THPT-G10-CHII-W03","THPT-G10-CHII-W04-ANCHOR","HPT-G10-CHVI-WRI-18-01"]);
const writtenFormat=q=>[actualParts(q).map(p=>p.kind).join(","),/^[ \t]*[-*] \*\*/m.test(q.worked_solution),/<details\b/i.test(q.worked_solution),/\n\n/.test(q.worked_solution),writtenLayout(q.stem)!==q.stem].join("|");
if(process.env.TOPIC_RELEASE_BATCH==="1"){
 let count=0,hintCount=0;const ids=new Set(),formats=new Set();
 for(let n=1;n<=22;n++){
  const cd="cd"+String(n).padStart(2,"0");
  const data=JSON.parse(fs.readFileSync(require("node:path").join(require("node:path").dirname(process.env.BANK_PROJECTION),cd+"-adapter-candidate.json"),"utf8"));
  for(const q of Object.values(data.items).filter(q=>q.exercise_type==="WRITTEN")){
   count++;ids.add(q.item_id);formats.add(writtenFormat(q));assert.equal(q.auto_grade,false,q.item_id);
   const parts=writtenSections(q.worked_solution);
   assert.equal(parts.map(p=>p.raw).join(""),q.worked_solution,q.item_id+" complete source");
   assert.deepEqual(parts.flatMap(p=>writtenMath(p.label+p.body)),writtenMath(q.worked_solution),q.item_id+" section TeX");
   const hasHint=parts.some(p=>p.kind==="hint");assert.equal(hasHint,expectedHint(q.worked_solution),q.item_id+" hint");hintCount+=Number(hasHint);
   assert(parts.some(p=>["rubric","combined"].includes(p.kind)),q.item_id+" rubric");
   for(const p of parts){
    const original=p.label?p.raw.replace(/^[ \t]*(?:[-*][ \t]+)?\*\*[^*\n]+\*\*[ \t]*(?::[ \t]*)?/,""):p.raw;
    assert.equal(p.body,original,q.item_id+" section body retained");
   }
   for(const raw of [q.stem,...parts.map(p=>p.body)]){
    const layout=writtenLayout(raw);
    assert.equal(noSpace(layout),noSpace(raw),q.item_id+" text");
    assert.deepEqual(writtenMath(layout),writtenMath(raw),q.item_id+" layout TeX");
   }
  }
 }
 for(const id of ownerWrittenIds)assert(ids.has(id),id);
 console.log("PASS Written source/layout preservation: "+count+" records, "+hintCount+" with hint, "+formats.size+" structural formats");
}
const base="http://127.0.0.1:8765";
const key="toan-thcs-practice-v1";
const pick=(collection,n)=>payload.placements[collection].map(p=>payload.items[p.item_id]).filter(q=>q.exercise_type==="INTERACTIVE").slice(0,n);
const practice=pick("TOPIC:CD01:PRACTICE",1),end=pick("TOPIC:CD01:SELF_CHECK",2);
assert.equal(practice.length,1);assert.equal(end.length,2);
const responses=items=>Object.fromEntries(items.map(q=>[q.item_id,q.interaction.correct_option_ids]));
const bankCtx={window:{}};
vm.runInNewContext(fs.readFileSync("docs/assets/javascripts/thpt-chii-reviewed-formative-v1.js","utf8"),bankCtx);
const sgkId="THPT-G10-B03-C01",correct=bankCtx.window.THPT_CHII_REVIEWED_FORMATIVE.records.find(x=>x.item_id===sgkId).answerKey;
// #1091 SGK pilot: all 43 placements at 820px, representative responsive
// shapes at 390/1440px, exact public route projection and CĐ10 modal parity.
// Retain the existing Topic suite for Topic releases; do not rerun all 22 for
// this staged pilot. No external requests or production storage.
// Scope is issued only by the fail-closed impact classifier after proof
// of an exact prior PASS and the current affected delta. No manual scope override.
const sgkBrowserScope=process.env.BANK_SGK_BROWSER_SCOPE||"FULL";
assert(["FULL","G12_PRACTICE","G12_SUPPLEMENT"].includes(sgkBrowserScope),"unknown SGK browser scope");
async function sgkPilot(chapter,{preflight=false}={}){
 const supplement=sgkBrowserScope==="G12_SUPPLEMENT",focused=sgkBrowserScope==="G12_PRACTICE"||supplement;
 if(focused&&chapter!=="CHII")throw Error("invalid focused SGK dispatch");
 assert(!preflight||focused,"preflight requires exact affected scope");
 const knownDefects={390:["THPT-G12-B13-L1-01","THPT-G12-B17-L1-01"],820:["THPT-G12-B11-C04","THPT-G12-B11-A04"]};
 const dir=require("node:path").dirname(process.env.BANK_PROJECTION);
 const config={CHI:{roman:"i",lessons:[1,2],first:[5,6],total:43,topic:"cd01",shared:"THPT-G10-B01-C01",correct:"A"},CHII:{roman:"ii",lessons:[3,4],first:[5,5],total:42,topic:"cd02",shared:"THPT-G10-B03-C01",correct:"B"}}[chapter];
 const route="/thpt-preview/sgk/chuong-"+config.roman+"/",prefix="SGK:G10:"+chapter+":",writtenKey="tu-luan-chuong-"+config.roman;
 const specs={
  ...Object.fromEntries(config.lessons.map((n,i)=>["bai-"+n,{url:route+"bai-"+n+"/",n:config.first[i]}])),
  "luyen-tap":{url:route+"luyen-tap/",n:16},"tu-kiem-tra-chuong":{url:route+"tu-kiem-tra-chuong/",n:14},
  [writtenKey]:{url:"/thpt-preview/thu-vien/"+writtenKey+"/",n:2}
 };
 const candidates=Object.fromEntries(Object.keys(specs).map(k=>[k,JSON.parse(fs.readFileSync(require("node:path").join(dir,"sgk-g10-"+chapter.toLowerCase()+"-"+k+"-candidate.json"),"utf8"))]));
 const allRows=Object.values(candidates).flatMap(x=>Object.values(x.placements).flat());
 assert.equal(allRows.length,config.total);assert.equal(new Set(allRows.map(p=>p.item_id)).size,config.total);
 const browser=await ({chromium,webkit}[engine]).launch({headless:true});
 try{for(const width of preflight?[390,820]:[390,820,1440]){
  const context=await browser.newContext({viewport:{width,height:900}});
  try{
   await context.route("**/*",r=>{
    const u=new URL(r.request().url());if(u.origin===base)return r.continue();
    const pathPrefix="/npm/mathjax@3/es5/";
    if(u.origin==="https://cdn.jsdelivr.net"&&u.pathname.startsWith(pathPrefix)){
     const relative=u.pathname.slice(pathPrefix.length);
     if(/^[A-Za-z0-9_./-]+$/.test(relative)&&!relative.split("/").includes("..")){
      const p=require("node:path").resolve("node_modules/mathjax/es5",relative);
      if(fs.existsSync(p)&&fs.statSync(p).isFile())return r.fulfill({path:p});
     }
    }
    return r.abort();
   });
   const page=await context.newPage(),errors=[];
   page.on("pageerror",e=>errors.push(e.message));
   page.on("console",m=>{if(m.type()==="error"&&/SGK_BANK_|GOLDEN_RUNTIME|TOPIC_.*HOLD|G12 EXP RELEASE|G12 YEAR_END RELEASE/.test(m.text()))errors.push(m.text())});
   const raw=()=>page.evaluate(k=>localStorage.getItem(k),key);
   const go=async path=>{const res=await page.goto(base+path,{waitUntil:"domcontentloaded"});assert(res?.ok(),path);await page.waitForFunction(()=>!!window.THPT_GOLDEN_RUNTIME&&!!window.RoadmapLearnerEvidence)};
   const ready=async(k,path=specs[k].url)=>{
    await go(path);
    await page.locator('[data-sgk-bank-ready="1"]').waitFor({state:"attached"});
    const actual=await page.locator("#slm-sgk-public-bank").evaluate(n=>JSON.parse(n.textContent));
    assert.deepEqual(actual,{...candidates[k],status:"SGK_PUBLIC_BANK"},k+" exact route projection");
    assert.equal(Object.keys(actual.items).length,specs[k].n);
    return actual;
   };
   const math=async(root,id)=>{
    await root.evaluate(n=>n.dataset.slmQaMath="active");
    try{await page.waitForFunction(()=>{
     const root=document.querySelector('[data-slm-qa-math="active"]');if(!root)return false;
     return [...root.querySelectorAll(".ai-math-inline,.ai-math-display")].filter(n=>!n.closest("[hidden],details:not([open])")&&n.getClientRects().length).every(n=>n.querySelectorAll("mjx-container").length===1);
    },null,{timeout:20000});}catch(error){
     const diagnostic=await root.evaluate(n=>({mathReady:!!window.MathJax?.typesetPromise,wrappers:[...n.querySelectorAll(".ai-math-inline,.ai-math-display")].filter(e=>!e.closest("[hidden],details:not([open])")&&e.getClientRects().length).map(e=>({rendered:e.querySelectorAll("mjx-container").length,text:e.textContent.slice(0,140)}))}));
     throw Error("SGK_MATH_RENDER "+engine+" "+width+" "+id+" "+JSON.stringify(diagnostic)+" errors="+JSON.stringify(errors),{cause:error});
    }
    await root.evaluate(n=>delete n.dataset.slmQaMath);
    assert.equal(await root.locator("mjx-merror,mjx-container mjx-container").count(),0,id);
   };
   // Geometry of the actual learner card, not a screenshot or a style-class count.
   // Locally scrollable formula/table containers may overflow their own box;
   // the outer learner card and page must not overflow.
   const visual=async(root,id)=>{
    const issues=await root.evaluate(n=>{
     const result=[];
     if(n.scrollWidth>n.clientWidth+3){
      const offenders=[...n.querySelectorAll("*")].filter(e=>e.getClientRects().length&&e.getBoundingClientRect().right>n.getBoundingClientRect().right+3&&!e.closest("[data-sgk-math-scroll]")).slice(0,8).map(e=>({tag:e.tagName,cls:typeof e.className==="string"?e.className:"",w:Math.round(e.getBoundingClientRect().width),text:e.textContent.slice(0,80)}));
      result.push("card overflow "+n.scrollWidth+"/"+n.clientWidth+" "+JSON.stringify(offenders));
     }
     for(const block of n.querySelectorAll("[data-sgk-math-scroll]")){
      if(!block.getClientRects().length||!block.clientWidth||block.scrollWidth<=block.clientWidth+3)continue;
      if(!["auto","scroll"].includes(getComputedStyle(block).overflowX))result.push("wide formula not scrollable");
      const saved=block.scrollLeft;block.scrollLeft=block.scrollWidth;const moved=block.scrollLeft;block.scrollLeft=saved;
      if(moved<=0)result.push("wide formula cannot scroll");
      if(block.tabIndex!==0)result.push("wide formula has no keyboard access");
     }
     if(document.documentElement.scrollWidth>innerWidth+3)result.push("page overflow "+document.documentElement.scrollWidth+"/"+innerWidth);
     for(const img of n.querySelectorAll("img")){
      if(img.getClientRects().length&&(!img.complete||!img.naturalWidth))result.push("figure not decoded "+img.getAttribute("src"));
     }
     for(const table of n.querySelectorAll("table")){
      if(table.getClientRects().length&&(!table.rows.length||![...table.rows].every(row=>row.cells.length)))result.push("empty table");
     }
     return result;
    });
    assert.deepEqual(issues,[],id+" visual "+engine+" "+width);
   };
   const endStyle=async(root,review=false)=>root.evaluate((n,review)=>{
    const read=(sel,props)=>{const e=n.matches(sel)?n:n.querySelector(sel);if(!e)throw Error("Missing SGK END style target "+sel);const s=getComputedStyle(e);return props.map(p=>s[p])};
    if(review)return {review:read(".g10sc-review",["borderTopWidth","marginTop","paddingTop"]),report:read(".g10sc-report",["borderTopWidth","marginTop","paddingTop"])};
    return {shell:read("[data-g10-chapter-selfcheck]",["maxWidth","padding","borderRadius","fontSize"]),
     heading:read(".g10sc-heading",["fontSize","marginBottom"]),
     notice:read(".g10sc-notice",["fontSize","lineHeight","marginBottom"]),
     body:read(".g10sc-body",["lineHeight"]),
     nav:read(".g10sc-jump",["gap","paddingTop","borderBottomWidth"]),
     jump:read(".g10sc-jump-button",["minWidth","minHeight","fontSize","borderRadius"]),
     answer:read(".g10sc-answer",["display","gap","marginTop","marginBottom"]),
     choice:read(".g10sc-choice",["display","gap","padding","borderRadius","minHeight","fontSize"]),
     controls:read(".g10sc-controls",["display","gap","flexWrap"]),
     submit:read(".g10sc-final",["fontSize","padding","borderRadius","minHeight","backgroundColor"])};
   },review);
   const counts=()=>raw().then(x=>JSON.parse(x));
   const verifyCard=async(card,q)=>{
    await card.waitFor({state:"visible"});
    assert.equal(await card.getAttribute("data-cd01-bank-version"),q.content_version);
    assert.deepEqual(await card.locator("input").evaluateAll(ns=>ns.map(n=>n.value)),q.options.map(o=>o.id));
    assert.equal(await card.locator("input:checked").count(),0);
    assert.equal(await card.locator("[data-cd01-bank-review]").count(),0);
    await math(card,q.item_id);
    // Explicit regression for both observed mobile failures, without
    // weakening the original card/page geometry assertions.
    if(width===390&&["THPT-G12-B13-L1-01","THPT-G12-B17-L1-01"].includes(q.item_id)){
     const blocks=card.locator("[data-sgk-math-scroll]");assert((await blocks.count())>0,q.item_id+" local formula scroll");
     await card.evaluate(n=>n.dataset.sgkScrollQa="1");
     await page.waitForFunction(()=>[...document.querySelectorAll('[data-sgk-scroll-qa="1"] [data-sgk-math-scroll]')].every(b=>!b.clientWidth||b.scrollWidth<=b.clientWidth+3||b.tabIndex===0));
     await card.evaluate(n=>delete n.dataset.sgkScrollQa);
    }
    await visual(card,q.item_id);
   };
   const submit=async(card,q,{retry=false,d6Assist=false}={})=>{
    await verifyCard(card,q);
    const hint=card.locator('details[data-cd01-disclosure="hint"]'),solution=card.locator('details[data-cd01-disclosure="solution"]'),button=card.locator(".thpt-r4-formative-submit"),feedback=card.locator(".cd01-submit-row [role=status]");
    assert.equal(await button.innerText(),"Nộp");
    assert.equal(await card.locator("details[open]").count(),0);
    const before=await raw();
    await button.click();assert.equal(await feedback.innerText(),"Em hãy chọn đáp án.");assert.equal(await raw(),before);
    if(d6Assist){
     const d6=card.locator("details[data-g12-golden-d6-outcome],details.g12-xp-help");
     await d6.locator("summary").click();
     await d6.locator('[data-sgk-d6-assistance="1"]').waitFor({state:"visible"});
     assert.equal(await raw(),before,"opening D6 is not an attempt");
     await d6.locator("summary").click();
     await d6.locator('[data-sgk-d6-assistance="1"]').waitFor({state:"hidden"});
    }else if(q.hints?.length){
     await hint.locator("summary").click();const panel=hint.locator(".thpt-r4-formative-reveal");await panel.waitFor({state:"visible"});await math(panel,q.item_id+" hint");
     assert.equal(await card.locator("[data-cd01-bank-review]").count(),0);
     await hint.locator("summary").click();await panel.waitFor({state:"hidden"});assert.equal(await raw(),before);
    }
    if(retry){
     const wrong=q.options.find(o=>!q.interaction.correct_option_ids.includes(o.id))||q.options[0];
     await card.locator('input[value="'+wrong.id+'"]').check();await button.click();
     assert.equal(await feedback.innerText(),"Sai.");
     assert.equal(await card.locator("[data-cd01-bank-review]").count(),0);
     await button.click();assert.equal(await button.innerText(),"Nộp");
     assert.equal(await card.locator("input:checked").count(),0);
    }
    const previous=await counts();
    for(const id of q.interaction.correct_option_ids)await card.locator('input[value="'+id+'"]').check();
    await button.click();assert.equal(await feedback.innerText(),"Đúng!");
    assert.equal(await card.locator("[data-cd01-bank-review]").count(),0);
    assert.equal(await card.locator("details[open]").count(),0);
    const after=await counts();
    assert.equal(after.questions[q.item_id].attempted,(previous.questions[q.item_id]?.attempted||0)+1,q.item_id);
    assert.equal(after.questions[q.item_id].correct,(previous.questions[q.item_id]?.correct||0)+1,q.item_id);
    const assisted=d6Assist||!!q.hints?.length;
    for(const skill of new Set(q.skill_ids)){
     const prev=previous.tags[skill]||{},now=after.tags[skill];
     assert.equal(now.attempted,(prev.attempted||0)+1,q.item_id+" skill attempted "+skill);
     assert.equal(now.correct,(prev.correct||0)+1,q.item_id+" skill correct "+skill);
     if(assisted)assert.equal(now.correct_with_hint,(prev.correct_with_hint||0)+1,q.item_id+" skill assistance "+skill);
    }
    const receipts=Object.keys(after.thpt_submission_receipts).filter(id=>!previous.thpt_submission_receipts?.[id]);
    assert.equal(receipts.length,1,q.item_id+" receipt");
    assert.deepEqual(after.thpt_submission_receipts[receipts[0]].items,[{id:q.item_id,version:q.content_version,correct:true,assisted,selected:[...q.interaction.correct_option_ids].sort()}]);
    const stored=await raw();
    await solution.locator("summary").click();const review=solution.locator("[data-cd01-bank-review]");await review.waitFor({state:"visible"});
    assert((await review.innerText()).includes("Đáp án:")&&(await review.innerText()).includes("Lời giải:"));
    if(q.check_again)assert((await review.innerText()).includes("Kiểm lại:"));
    await math(review,q.item_id+" solution");await review.locator("img").evaluateAll(nodes=>Promise.all(nodes.map(n=>n.decode())));await visual(card,q.item_id+" solution");assert.equal(await raw(),stored);
    return review;
   };
   const viewStyle=async dialog=>dialog.evaluate(n=>{
    const get=(sel,props)=>{const e=n.querySelector(sel),s=getComputedStyle(e);return props.map(p=>s[p])};
    return {dialog:[Math.round(n.getBoundingClientRect().width),getComputedStyle(n).fontSize],
      body:get(".thpt-r4-modal-main",["padding","fontSize"]),
      nav:get(".thpt-r4-modal-question-nav button",["fontSize","padding","height","borderRadius"]),
      choices:get(".thpt-r4-formative-choice-group label",["fontSize","padding","lineHeight"]),
      submit:get(".thpt-r4-formative-submit",["fontSize","padding","minWidth","borderRadius"]),
      disclosure:get(".thpt-r4-formative-actions summary",["fontSize","padding","borderRadius"])};
   });
   if(supplement){
    // Exact four new routes; existing shared scoring contract remains covered
    // by the lightweight scorer/assembly gate. Real UI checks by route family.
    const readCandidate=(group,mode)=>JSON.parse(fs.readFileSync(require("node:path").join(dir,"sgk-g12-supplement-"+group.toLowerCase()+"-"+mode+"-candidate.json"),"utf8"));
    const seed=async path=>{await go(path);await page.evaluate(k=>{if(!localStorage.getItem(k))localStorage.setItem(k,JSON.stringify({questions:{OLD:{attempted:5,correct:3}},tags:{OLD:{attempted:5,correct:3}},observed_signals:[]}))},key)};
    const projection=async candidate=>{await page.locator('[data-sgk-bank-ready="1"]').waitFor({state:"attached"});assert.deepEqual(await page.locator("#slm-sgk-public-bank").evaluate(e=>JSON.parse(e.textContent)),{...candidate,status:"SGK_PUBLIC_BANK"})};
    let practiceCount=0,writtenCount=0,endCount=0;
    for(const [group,folder,practicePart,endPart,asset,expectedCount,expectedWritten] of [
     ["EXP","bo-sung","luyen-tap-trai-nghiem","tu-kiem-tra-trai-nghiem","thpt-g12-exp01-exp02-public-r01.json",30,10],
     ["YEAR","on-tap-cuoi-nam","luyen-tap","tu-kiem-tra","thpt-g12-yearend-public-r00.json",15,16]]){
     const xp=group==="EXP",path="/thpt-preview/sgk/lop-12/"+folder+"/",legacy=JSON.parse(fs.readFileSync("docs/assets/data/"+asset,"utf8"));
     const practice=readCandidate(group,"practice"),end=readCandidate(group,"selfcheck");
     const rootSelector=xp?"[data-g12-xp-practice]":"[data-g12-ye-practice]",endSelector=xp?"[data-g12-xp-selfcheck]":"[data-g12-ye-selfcheck]";
     const allWritten=legacy.items.filter(q=>["WRITTEN","SGK_WRITTEN"].includes(q.role));
     assert.equal(allWritten.length,expectedWritten);assert.equal(Object.keys(practice.items).length,expectedCount);
     const button=(scope,role)=>xp?'[data-g12-xp-open="'+scope+'-'+(role==="CORE"?"CORE":"SGK_"+role)+'"]':'[data-g12-ye-open="'+(role==="WRITTEN"?"WRITTEN":"MCQ_"+role)+'"]';
     const dlg=page.locator("dialog.g12-xp-dialog[open]");
     const select=async(i,id)=>{await dlg.locator(".g12-xp-jump-button").nth(i).click();const card=dlg.locator('[data-thpt-canonical-item="'+id+'"]');await card.waitFor({state:"visible"});return card};
     const close=async()=>{await dlg.locator(".g12-xp-close").click();await dlg.waitFor({state:"hidden"})};
     // Baseline once per route; verify retained Written stem and reveal text.
     await seed("/__sgk-baseline"+path+practicePart+"/");
     assert.equal(await page.locator("#slm-sgk-public-bank").count(),0);
     const snapshots=new Map();
     const stableWritten=async(card,part)=>{
      const root=card.locator(part);await root.waitFor({state:"visible"});
      await root.evaluate(n=>n.dataset.qaWrittenSnapshot="1");
      await page.waitForFunction(()=>{const n=document.querySelector("[data-qa-written-snapshot]");return !!n&&[...n.querySelectorAll(".arithmatex")].every(e=>e.querySelector("mjx-container"))},null,{timeout:20000});
      const value=await root.textContent();await root.evaluate(n=>delete n.dataset.qaWrittenSnapshot);return value;
     };
     for(const scope of (xp?["EXP01","EXP02"]:["YEAR"])){
      const rows=allWritten.filter(q=>!xp||q.lesson_id===scope),selected=width===820?rows:rows.slice(0,1);
      await page.locator(button(scope,"WRITTEN")).click();
      for(const q of selected){
       const card=await select(rows.indexOf(q),q.item_id),before=await raw();
       const stem=await stableWritten(card,"h3");
       await card.locator("textarea").fill("Tự giải để đối chiếu.");
       await card.locator("button.g12-xp-submit").click();
       const reveal=card.locator(".g12-xp-reveal");await reveal.locator("h4").first().waitFor({state:"visible"});
       snapshots.set(q.item_id,{stem,reveal:await stableWritten(card,".g12-xp-reveal")});assert.equal(await raw(),before);
      }
      await close();
     }
     await seed(path+practicePart+"/");await projection(practice);
     assert.equal(await page.locator(rootSelector+" .thpt-r4-practice-open").count(),xp?8:3);
     for(const [collection,rows] of Object.entries(practice.placements)){
      const [,scope,role]=collection.match(/:SUPPLEMENT:([^:]+):([^:]+)$/);
      await page.locator(button(scope,role)).click();
      assert.equal(await dlg.locator(".g12-xp-jump-button").count(),rows.length);
      const selected=width===820?rows:rows.slice(0,1);
      for(const p of selected){
       const q=practice.items[p.item_id],card=await select(rows.indexOf(p),p.item_id);
       assert.equal(await card.getAttribute("data-sgk-bank-collection"),p.collection);
       assert.equal(await card.locator("textarea").count(),0);
       assert((await card.locator("h3").first().textContent()).trim().length>0,"active Tutor stem");
       await submit(card,q,{retry:p.order===1,d6Assist:xp&&p.order===1});
       const stored=await raw(),link=card.locator(".thpt-r4-formative-actions > a");
       assert((await link.getAttribute("href")).startsWith(xp?"../luyen-tap-trai-nghiem/#exp":"../tram-on-tap/#tram-"));
       assert.equal(await raw(),stored);
       practiceCount++;
      }
      await close();
     }
     for(const scope of (xp?["EXP01","EXP02"]:["YEAR"])){
      const rows=allWritten.filter(q=>!xp||q.lesson_id===scope),selected=width===820?rows:rows.slice(0,1);
      await page.locator(button(scope,"WRITTEN")).click();
      for(const q of selected){
       const card=await select(rows.indexOf(q),q.item_id),before=await raw();
       assert.equal(await card.locator("input").count(),0);
       assert.equal(await card.getAttribute("data-cd01-bank-version"),null);
       const stem=await stableWritten(card,"h3");
       await card.locator("button.g12-xp-submit").click();assert.equal(await card.locator(".g12-xp-reveal h4").count(),0);
       await card.locator("textarea").fill("Tự giải để đối chiếu.");await card.locator("button.g12-xp-submit").click();
       const reveal=card.locator(".g12-xp-reveal");await reveal.locator("h4").first().waitFor({state:"visible"});
       assert.deepEqual({stem,reveal:await stableWritten(card,".g12-xp-reveal")},snapshots.get(q.item_id),q.item_id+" Written source parity");
       assert.equal(await raw(),before);writtenCount++;
      }
      await close();
     }
     if(xp){
      await go(path+practicePart+"/?alias=click#exp01-3");
      const aliasCard=dlg.locator('[data-thpt-canonical-item="THPT-G12-EXP01-C03"]');await aliasCard.waitFor({state:"visible"});
      const beforeAlias=await raw();await aliasCard.locator(".thpt-r4-formative-actions > a").click();await aliasCard.waitFor({state:"visible"});assert.equal(await raw(),beforeAlias);await close();
      for(const [scope,index] of [["EXP01",3],["EXP02",5]]){
       await go(path+practicePart+"/?alias="+scope+"#"+scope.toLowerCase()+"-"+index);
       await dlg.locator('[data-thpt-canonical-item="THPT-G12-'+scope+'-C0'+index+'"]').waitFor({state:"visible"});
       await close();
      }
     }
     await seed("/__sgk-baseline"+path+endPart+"/");assert.equal(await page.locator("#slm-sgk-public-bank").count(),0);
     const beforeOpt=await raw();assert(await page.evaluate(()=>{try{window.THPT_GOLDEN_RUNTIME.submitSgkChoices({mode:"selfcheck",collection:"SGK:G12:SUPPLEMENT:EXP:SELF_CHECK",responses:{},submissionId:"denied-supplement-01"});return false}catch{return true}}));assert.equal(await raw(),beforeOpt);
     await seed(path+endPart+"/");await projection(end);
     const root=page.locator(endSelector),final=root.locator(xp?"[data-g12-xp-final]":"[data-g12-ye-final]"),rows=Object.values(end.placements).flat(),ids=xp?rows.map(p=>p.item_id):legacy.items.map(q=>q.item_id);
     assert.equal(ids.length,xp?10:31);assert.equal(await root.locator(".g12-xp-jump-button").count(),ids.length);
     const before=await raw();await final.click();assert.equal(await raw(),before);
     const picks={};
     // Fill choices first, then assert YEAR still refuses submit until Written complete.
     for(const id of rows.map(p=>p.item_id)){
      await root.locator(".g12-xp-jump-button").nth(ids.indexOf(id)).click();
      const card=root.locator('[data-thpt-canonical-item="'+id+'"]'),q=end.items[id];await verifyCard(card,q);
      assert.equal(await card.locator("details,[data-cd01-bank-review]").count(),0);
      let chosen=q.interaction.correct_option_ids;
      if(id===rows[0].item_id){const wrong=q.options.find(o=>!chosen.includes(o.id));if(wrong)chosen=[wrong.id]}
      picks[id]=[...chosen].sort();
      for(const key of chosen)await card.locator('input[value="'+key+'"]').check();
      assert.equal(await raw(),before);
     }
     if(!xp){
      await final.click();assert.equal(await raw(),before,"YEAR choice-only submit forbidden");
      assert.equal(await root.locator("[data-cd01-bank-review],.g12-ye-reveal").count(),0);
      assert(await page.evaluate(({collection,responses})=>{try{window.THPT_GOLDEN_RUNTIME.submitSgkChoices({mode:"selfcheck",collection,responses,submissionId:"year-denied-no-written"});return false}catch{return true}},{collection:rows[0].collection,responses:picks}));
      assert.equal(await raw(),before);
      for(const q of allWritten){await root.locator(".g12-xp-jump-button").nth(ids.indexOf(q.item_id)).click();const card=root.locator('[data-g12-ye-item="'+q.item_id+'"]');assert.equal(await card.locator(".g12-ye-reveal").count(),0);await card.locator("textarea").fill("Tự giải để đối chiếu.");assert.equal(await raw(),before)}
     }
     assert.equal(await root.locator("[data-cd01-bank-review],.g12-ye-reveal").count(),0);
     await final.click();await root.locator(".g12-xp-end-message").filter({hasText:"câu đúng"}).waitFor({state:"visible"});
     const after=await raw(),old=JSON.parse(before),now=JSON.parse(after),receipts=Object.keys(now.thpt_submission_receipts).filter(id=>!old.thpt_submission_receipts?.[id]);
     assert.equal(receipts.length,1);const receipt=now.thpt_submission_receipts[receipts[0]].items;
     assert.equal(receipt.length,rows.length);
     for(const p of rows){
      const q=end.items[p.item_id],selected=picks[p.item_id],correct=JSON.stringify(selected)===JSON.stringify([...q.interaction.correct_option_ids].sort());
      assert.deepEqual(receipt.find(x=>x.id===p.item_id),{id:p.item_id,version:q.content_version,selected,correct,assisted:false});
      await root.locator(".g12-xp-jump-button").nth(ids.indexOf(p.item_id)).click();
      const card=root.locator('[data-thpt-canonical-item="'+p.item_id+'"]'),review=card.locator("[data-cd01-bank-review]");
      await review.waitFor({state:"visible"});assert((await review.innerText()).includes(correct?"Đúng!":"Chưa đúng."));
      await math(review,p.item_id+" END");await visual(card,p.item_id+" END");assert.equal(await raw(),after);endCount++;
     }
     if(xp){await root.getByRole("button",{name:"Làm lại",exact:true}).click();assert.equal(await root.locator("input:checked,[data-cd01-bank-review]").count(),0);assert.equal(await raw(),after)}
     else for(const q of allWritten){await root.locator(".g12-xp-jump-button").nth(ids.indexOf(q.item_id)).click();const card=root.locator('[data-g12-ye-item="'+q.item_id+'"]');assert.equal(await card.locator("textarea").isDisabled(),true);assert((await card.locator(".g12-ye-reveal").innerText()).includes("Rubric tự đối chiếu"));assert.equal(now.questions[q.item_id],old.questions[q.item_id]);assert.equal(await raw(),after)}
     assert.deepEqual(errors,[]);console.log("PASS SGK supplement "+group+" "+engine+" "+width+"px Practice/Written/whole-submit/no early write/D6");
    }
    assert.equal(practiceCount,width===820?45:8);assert.equal(writtenCount,width===820?26:3);assert.equal(endCount,25);
    console.log("PASS G12_SUPPLEMENT "+engine+" "+width+"px "+JSON.stringify({practiceCount,writtenCount,endCount}));
    continue;
   }
   const visited={practice:0,first:0,written:0,end:0};
   let goldenStyle;
   if(focused){
    await go("/thpt-preview/sgk/lop-12/chuong-iv/luyen-tap/");
   }else{
    await go("/thpt-preview/chuyen-de/cd10/luyen-tap/?item=THPT-G12-CHI-B01-C01");
    const topic=page.locator("dialog[open]");await topic.waitFor({state:"visible"});
    goldenStyle=await viewStyle(topic);
   }
   await page.evaluate(k=>localStorage.setItem(k,JSON.stringify({questions:{OLD:{attempted:5,correct:3}},tags:{OLD:{attempted:5,correct:3}},observed_signals:[]})),key);
   if(!focused){
   const practice=candidates["luyen-tap"],practiceRows=Object.values(practice.placements).flat();
   for(const p of (width===820?practiceRows:practiceRows.filter(p=>p.order===1))){
    const q=practice.items[p.item_id];
    await ready("luyen-tap",route+"luyen-tap/?item="+encodeURIComponent(q.item_id));
    const dlg=page.locator("dialog[data-sgk-bank-dialog][open]"),card=dlg.locator('[data-thpt-canonical-item="'+q.item_id+'"]');
    await dlg.waitFor({state:"visible"});assert.equal(await page.locator("dialog.thpt-r4-practice-dialog").count(),1);
    assert.deepEqual(await viewStyle(dlg),goldenStyle,"SGK uses CĐ10 Golden dialog metrics");
    assert.equal(await card.locator(".topic-w1-stem-label").innerText(),"Đề bài");
    assert(!(await dlg.innerText()).includes("không ghi điểm"));
    const review=await submit(card,q,{retry:p.order===1});
    const lesson=p.collection.match(/:B0([1-9]):/)[1];
    assert.equal(await card.locator(".thpt-r4-formative-actions > a").getAttribute("href"),"../bai-"+lesson+"/");
    await review.locator("..").locator("summary").click();await review.waitFor({state:"hidden"});
    const nav=dlg.locator(".thpt-r4-modal-question-nav button");assert.equal(await nav.count(),practice.placements[p.collection].length);
    const stored=await raw();
    if(p.order===1&&practice.placements[p.collection].length>1){
     const following=practice.placements[p.collection][1].item_id;
     await dlg.getByRole("button",{name:"Bài tiếp",exact:false}).click();
     await dlg.locator('[data-thpt-canonical-item="'+following+'"]').waitFor({state:"visible"});
     await dlg.getByRole("button",{name:"Bài trước",exact:false}).click();
     await card.waitFor({state:"visible"});
     assert.equal(await card.locator(".thpt-r4-formative-submit").innerText(),"Làm lại");
    }
    const focus=dlg.locator("[data-thpt-modal-close]");await focus.click();await dlg.waitFor({state:"hidden"});
    const role=p.collection.endsWith(":CORE")?"core":"practice";
    await page.waitForFunction(expected=>document.activeElement?.dataset.thptOpenQuiz===expected,"b"+lesson+"-"+role);
    assert.equal(await raw(),stored,q.item_id+" navigation/focus never writes");
    visited.practice++;
   }
   for(const k of config.lessons.map(n=>"bai-"+n)){
    const b=await ready(k),rows=Object.values(b.placements).flat();let followedD6=false;
    for(const p of (width===820?rows:rows.slice(0,1))){
     const q=b.items[p.item_id],card=page.locator('[data-sgk-first-try="'+p.item_id+'"]');
     if(!await card.isVisible())await page.locator(".tabbed-labels label").filter({hasText:/^Kiến thức SGK$/}).first().click();
     const review=await submit(card,q);
     assert.deepEqual(await review.locator("[data-cd01-d6-target]").evaluateAll(ns=>ns.map(n=>n.dataset.cd01D6Target)),p.candidate_use.related_practice_item_ids);
     assert.deepEqual(await review.locator("[data-cd01-d6-target]").evaluateAll(ns=>ns.map(n=>n.getAttribute("href"))),p.candidate_use.related_practice_item_ids.map(id=>"../luyen-tap/?item="+encodeURIComponent(id)));
     if(!followedD6&&p.candidate_use.related_practice_item_ids.length){
      const target=p.candidate_use.related_practice_item_ids[0],stored=await raw();
      await Promise.all([page.waitForURL(u=>u.pathname===route+"luyen-tap/"&&u.searchParams.get("item")===target),review.locator("[data-cd01-d6-target]").first().click()]);
      await page.locator('dialog[data-sgk-bank-dialog][open] [data-thpt-canonical-item="'+target+'"]').waitFor({state:"visible"});
      assert.equal(await raw(),stored,q.item_id+" actual D6 navigation never writes");
      followedD6=true;await ready(k);
     }
     visited.first++;
    }
   }
   const written=await ready(writtenKey);
   for(const p of Object.values(written.placements).flat()){
    const q=written.items[p.item_id],card=page.locator('[data-thpt-written-canonical="'+p.item_id+'"] [data-thpt-canonical-item="'+p.item_id+'"]');
    await card.waitFor({state:"visible"});
    assert.equal(await card.locator("input,.thpt-r4-formative-submit").count(),0);
    const stem=card.locator("[data-cd01-written-stem]");
    for(const marker of [...q.stem.matchAll(/\(([a-d])\)/g)].map(m=>m[0]))assert((await stem.locator("p").allTextContents()).some(t=>t.trim().startsWith(marker)),q.item_id+" subpart");
    const before=await raw();await math(stem,q.item_id);
    const sol=card.locator('details[data-cd01-disclosure="solution"]');await sol.locator("summary").click();
    const review=sol.locator("[data-cd01-bank-review]");await review.waitFor({state:"visible"});
    assert(/rubric/i.test(await review.innerText()));
    assert.deepEqual(await review.locator("[data-cd01-written-section]").evaluateAll(ns=>ns.map(n=>n.dataset.cd01WrittenSection)),actualParts(q).filter(p=>p.kind!=="hint").map(p=>p.kind));
    await math(review,q.item_id+" Written");await visual(card,q.item_id+" Written");await sol.locator("summary").click();assert.equal(await raw(),before);visited.written++;
   }
   // Compare the same chapter on the actual opt-out build, not another chapter.
   await go("/__sgk-baseline"+route+"tu-kiem-tra-chuong/");
   assert.equal(await page.locator("#slm-sgk-public-bank").count(),0);
   const legacy=page.locator('[data-g10-chapter-selfcheck="'+chapter+'"]');
   await legacy.locator(".g10sc-choice").first().waitFor({state:"visible"});
   const legacyStyle=await endStyle(legacy);
   await legacy.locator("[data-g10sc-final]").click();
   await legacy.locator(".g10sc-review").waitFor({state:"visible"});
   const legacyReviewStyle=await endStyle(legacy,true);
   const end=await ready("tu-kiem-tra-chuong"),endRows=Object.values(end.placements).flat(),sc=page.locator('[data-g10-chapter-selfcheck="'+chapter+'"]');
   assert.deepEqual(await endStyle(sc),legacyStyle,"SGK END before/after computed UI");
   const beforeEnd=await raw();await sc.getByRole("button",{name:"Nộp bài",exact:true}).click();assert.equal(await raw(),beforeEnd);
   for(let i=0;i<endRows.length;i++){
    const q=end.items[endRows[i].item_id];await sc.locator(".g10sc-jump-button").nth(i).click();
    const card=sc.locator('[data-thpt-canonical-item="'+q.item_id+'"]');await verifyCard(card,q);
    assert.equal(await card.locator("details,[data-cd01-bank-review]").count(),0);
    for(const id of q.interaction.correct_option_ids)await card.locator('input[value="'+id+'"]').check();
    assert.equal(await raw(),beforeEnd);
   }
   await sc.getByRole("button",{name:"Nộp bài",exact:true}).click();
   assert((await sc.innerText()).includes("14/14 câu đúng"));
   await sc.locator(".g10sc-review").waitFor({state:"visible"});
   assert.deepEqual(await endStyle(sc,true),legacyReviewStyle,"SGK END review/report before/after computed UI");
   const afterEnd=await raw();
   assert.equal(Object.keys(JSON.parse(afterEnd).thpt_submission_receipts).length,Object.keys(JSON.parse(beforeEnd).thpt_submission_receipts).length+1);
   for(let i=0;i<endRows.length;i++){
    const q=end.items[endRows[i].item_id];await sc.locator(".g10sc-jump-button").nth(i).click();
    const review=sc.locator("[data-cd01-bank-review]");await review.waitFor({state:"visible"});
    assert((await review.innerText()).includes("Đúng!"));if(q.rubric)assert((await review.innerText()).includes("Rubric tự đối chiếu:"));
    await math(review,q.item_id+" END review");await visual(sc,q.item_id+" END review");assert.equal(await raw(),afterEnd);visited.end++;
   }
   await sc.getByRole("button",{name:"Làm lại",exact:true}).click();
   assert.equal(await sc.locator("input:checked").count(),0);assert.equal(await sc.locator("[data-cd01-bank-review]").count(),0);
   assert.equal(await raw(),afterEnd,"END retry clears UI without a write");
   console.log("PASS SGK END exact legacy UI metrics, report and retry "+engine+" "+width);
   // The same canonical ID from SGK and Topic must be recorded in one history.
   await go("/thpt-preview/chuyen-de/"+config.topic+"/luyen-tap/?item="+config.shared);
   const same=page.locator('dialog[open] [data-thpt-canonical-item="'+config.shared+'"]');
   await same.waitFor({state:"visible"});const old=await counts();
   await same.locator('input[value="'+config.correct+'"]').check();await same.locator(".thpt-r4-formative-submit").click();
   const now=await counts();assert.equal(now.questions[config.shared].attempted,old.questions[config.shared].attempted+1);
   assert.equal(now.questions.OLD.correct,3);
   }else console.log("REUSE exact verified G10 pilot, FirstTry, Written, cross-Topic scoring and END: G12 Practice-only delta");
   // G12 CHI/CHV END remain outside opt-in; check actual opt-out Practice.
   if(!preflight)for(const path of ["/thpt-preview/sgk/lop-12/chuong-v/tu-kiem-tra-chuong/","/thpt-preview/sgk/lop-12/chuong-i/tu-kiem-tra-chuong/","/__sgk-baseline/thpt-preview/sgk/lop-12/chuong-v/luyen-tap/"]){
    await go(path);assert.equal(await page.locator("#slm-sgk-public-bank").count(),0);const before=await raw();
    assert(await page.evaluate(()=>{try{window.THPT_GOLDEN_RUNTIME.submitSgkChoices({mode:"selfcheck",collection:"SGK:G10:CHI:SELF_CHECK",submissionId:"thpt-denied-0000001",responses:{}});return false}catch{return true}}));
    assert.equal(await raw(),before);
   }
   if(chapter==="CHII"){
    let practiceBatchCount=0;
    const reusePrior=process.env.BANK_SGK_REUSE_VERIFIED_END==="true";
    if(!focused){
    for(const [grade,ch,roman,n] of [[10,"CHIII","iii",17],[10,"CHIV","iv",41],[10,"CHV","v",25],[10,"CHVI","vi",32],[10,"CHVII","vii",38],[10,"CHVIII","viii",28],[10,"CHIX","ix",16],[11,"CHI","i",42],[11,"CHII","ii",36],[11,"CHIII","iii",28],[11,"CHIV","iv",30],[11,"CHV","v",32],[11,"CHVI","vi",41],[11,"CHVII","vii",52],[11,"CHVIII","viii",39],[11,"CHIX","ix",62]]){
     const path="/thpt-preview/sgk/"+(grade===11?"lop-11/":"")+"chuong-"+roman+"/luyen-tap/";
     const candidate=JSON.parse(fs.readFileSync(require("node:path").join(dir,"sgk-g"+grade+"-"+ch.toLowerCase()+"-luyen-tap-candidate.json"),"utf8"));
     const all=Object.values(candidate.placements).flat();assert.equal(all.length,n);
     // Reuse only when the classifier proves the exact previous G10/G11 product.
     const selected=width===820&&!reusePrior?all:all.filter(p=>p.order===1);
     for(const p of selected){
      const q=candidate.items[p.item_id],lesson=String(Number(p.collection.match(/:B(\d{2}):/)[1])),role=p.collection.endsWith(":CORE")?"core":"practice";
      await go(path+"?item="+encodeURIComponent(q.item_id));
      await page.locator('[data-sgk-bank-ready="1"]').waitFor({state:"attached"});
      assert.deepEqual(await page.locator("#slm-sgk-public-bank").evaluate(e=>JSON.parse(e.textContent)),{...candidate,status:"SGK_PUBLIC_BANK"},ch);
      const dlg=page.locator("dialog[data-sgk-bank-dialog][open]"),card=dlg.locator('[data-thpt-canonical-item="'+q.item_id+'"]');
      await dlg.waitFor({state:"visible"});assert.equal(await page.locator("dialog.thpt-r4-practice-dialog").count(),1);
      assert.deepEqual(await viewStyle(dlg),goldenStyle,ch+" CĐ10 Golden metrics");
      const baseKey=p.collection.replace(/:APPLICATION$/,":PRACTICE");
      const application=baseKey.replace(/:PRACTICE$/,":APPLICATION");
      const visibleRows=role==="practice"?[...candidate.placements[baseKey],...(application!==baseKey?candidate.placements[application]||[]:[])]:candidate.placements[baseKey];
      assert.equal(await dlg.locator(".thpt-r4-modal-question-nav button").count(),visibleRows.length);
      if(p.optional)assert((await card.innerText()).includes(p.role==="SGK_OPTIONAL_SPECIALIZED"?"Nâng cao tự chọn":"Mở rộng tự chọn"));
      if(p.collection.endsWith(":APPLICATION")||(grade===11&&p.role==="SGK_APPLICATION"))assert((await card.innerText()).includes("Vận dụng"));
      assert.equal(await card.locator("[data-thpt-reviewed-figure]").count(),0);
      const review=await submit(card,q,{retry:p.order===1});
      if(p.candidate_use.solution_figure){
       const img=review.locator("[data-thpt-reviewed-figure]");
       assert.equal(await img.getAttribute("data-thpt-reviewed-figure"),q.item_id);
       assert((await img.getAttribute("src")).endsWith("/assets/images/thpt/"+p.candidate_use.solution_figure.file));
       await img.evaluate(e=>e.decode());
      }
      assert.equal(await card.locator(".thpt-r4-formative-actions > a").getAttribute("href"),"../bai-"+lesson+"/");
      const stored=await raw();
      if(visibleRows[0].item_id===p.item_id&&visibleRows.length>1){
       const next=visibleRows[1].item_id;
       await dlg.getByRole("button",{name:"Bài tiếp",exact:false}).click();
       await dlg.locator('[data-thpt-canonical-item="'+next+'"]').waitFor({state:"visible"});
       await dlg.getByRole("button",{name:"Bài trước",exact:false}).click();
       await card.waitFor({state:"visible"});
      }
      await dlg.locator("[data-thpt-modal-close]").click();await dlg.waitFor({state:"hidden"});
      await page.waitForFunction(expected=>document.activeElement?.dataset.thptOpenQuiz===expected,(grade===11?"g11-":"")+"b"+lesson+"-"+role);
      assert.equal(await raw(),stored,"practice navigation/focus no write");
      practiceBatchCount++;
     }
     console.log("PASS SGK G"+grade+" "+ch+" public Practice "+engine+" "+width+"px "+selected.length+" canonical items and Golden parity");
    }
    assert.equal(practiceBatchCount,width===820&&!reusePrior?559:125);
    }else{
     assert(reusePrior,"focused Practice requires verified prior END/Practice proof");
     console.log("REUSE exact verified G10/G11 Practice; no affected route in this delta");
    }
    let g12Interactive=0,g12Written=0;
    for(const [ch,roman,n,writtenCount,asset] of [
     ["CHI","i",56,10,"thpt-g12-chi-b01-b05-public-r00.json"],
     ["CHII","ii",48,16,"thpt-g12-chii-b06-b08-public-r00.json"],
     ["CHIII","iii",36,12,"thpt-g12-chiii-b09-b10-public-r00.json"],
     ["CHIV","iv",69,22,"thpt-g12-chiv-b11-b13-public-r00.json"],
     ["CHV","v",74,24,"thpt-g12-chv-b14-b17-public-r01.json"],
     ["CHVI","vi",42,14,"thpt-g12-chvi-b18-b19-public-r00.json"]]){
     const path="/thpt-preview/sgk/lop-12/chuong-"+roman+"/luyen-tap/";
     const candidate=JSON.parse(fs.readFileSync(require("node:path").join(dir,"sgk-g12-"+ch.toLowerCase()+"-luyen-tap-candidate.json"),"utf8"));
     const legacy=JSON.parse(fs.readFileSync("docs/assets/data/"+asset,"utf8")),original=new Map(legacy.items.map(q=>[q.item_id,q]));
     const all=Object.values(candidate.placements).flat(),written=legacy.items.filter(q=>q.lesson_id!=="END"&&["WRITTEN","ANCHOR_TAG","SGK_WRITTEN"].includes(q.role));
     const additions=all.filter(p=>!original.has(p.item_id));
     assert.equal(additions.length,({CHIV:3,CHV:2}[ch]||0));
     assert.equal(all.length,n);assert.equal(written.length,writtenCount);
     const full=width===820&&(!reusePrior||["CHIV","CHV","CHVI"].includes(ch));
     const selected=preflight?all.filter(p=>knownDefects[width].includes(p.item_id)):full?all:all.filter(p=>p.order===1||p.optional||!original.has(p.item_id));
     if(preflight&&!selected.length)continue;
     const readyG12=async(id,baseline=false)=>{
      // A cold navigation per route and variant proves real deep-link entry.
      // Subsequent items use the actual learner hashchange handler rather than
      // reloading the same HTML, bank, scripts and MathJax for every question.
      const target=(baseline?"/__sgk-baseline":"")+path,hash="#"+id.toLowerCase();
      const current=new URL(page.url()),sameRoute=current.origin===base&&current.pathname===target&&current.search==="?qa=bank-sweep";
      const cold=!sameRoute||current.hash===hash;
      if(cold)await go(target+"?qa=bank-sweep"+hash);
      else await page.evaluate(h=>{location.hash=h},hash);
      const root=page.locator("[data-g12-"+ch.toLowerCase()+"-hub]");
      await root.locator("[data-g12-golden-open]").first().waitFor({state:"visible"});
      assert.equal(await root.getAttribute("data-g12-golden-item-count"),String(n+writtenCount-(baseline?additions.length:0)));
      if(!baseline){
       await page.locator('[data-sgk-bank-ready="1"]').waitFor({state:"attached"});
       if(cold)assert.deepEqual(await page.locator("#slm-sgk-public-bank").evaluate(e=>JSON.parse(e.textContent)),{...candidate,status:"SGK_PUBLIC_BANK"});
      }else assert.equal(await page.locator("#slm-sgk-public-bank").count(),0);
      const dlg=page.locator("dialog[data-g12-golden-dialog][open]"),card=dlg.locator('[data-thpt-canonical-item="'+id+'"]');
      await card.waitFor({state:"visible"});assert.equal(await page.locator("dialog.thpt-r4-practice-dialog").count(),1);
      return {dlg,card};
     };
     for(const p of selected){
      const q=candidate.items[p.item_id],old=original.get(q.item_id)||original.get(p.candidate_use.legacy_d6_reference_item),lesson=old.lesson_id;
      const {dlg,card}=await readyG12(q.item_id);
      assert.equal(await card.getAttribute("data-sgk-bank-collection"),p.collection);
      assert.equal(await card.locator("textarea").count(),0);
      const core=p.collection.endsWith(":CORE"),prefix="SGK:G12:"+ch+":"+lesson+":";
      const group=core?candidate.placements[prefix+"CORE"]:[...candidate.placements[prefix+"PRACTICE"],...(candidate.placements[prefix+"APPLICATION"]||[])];
      const groupCount=group.filter(x=>Boolean(x.optional)===Boolean(p.optional)).length+(core?0:written.filter(q=>q.lesson_id===lesson&&Boolean(q.optional_after_b17)===Boolean(p.optional)).length);
      assert.equal(await dlg.locator(".thpt-r4-modal-question-nav button").count(),groupCount);
      if(p.optional){
       assert((await card.innerText()).includes("Mở rộng tự chọn, không bắt buộc"));
       assert((await dlg.locator(".thpt-r4-modal-heading h2").innerText()).startsWith("Mở rộng"));
       assert.equal(await dlg.locator(".thpt-r4-modal-question-nav button").count(),4);
      }else if(p.collection.endsWith(":APPLICATION"))assert((await card.innerText()).includes("Vận dụng"));
      const help=legacy.help.find(h=>h.outcome_id===old.outcome_id&&h.lesson_id===lesson)||legacy.help.find(h=>h.outcome_id===old.outcome_id);
      const d6=card.locator("details[data-g12-golden-d6-outcome]");
      if(help)assert.equal(await d6.getAttribute("data-g12-golden-d6-outcome"),help.outcome_id);
      await submit(card,q,{retry:p.order===1,d6Assist:p===selected[0]&&!!help});
      assert.equal(await card.locator(".thpt-r4-remediation-link").getAttribute("href"),p.optional?"../mo-rong-sau-bai-17/":"../bai-"+Number(lesson.slice(1))+"/");
      const stored=await raw();
      if(help&&p.order===1){
       await d6.locator("summary").click();
       const links=[help.return_item,help.practice_item].filter(id=>id&&original.has(id));
       assert.deepEqual(await d6.locator("[data-g12-golden-d6-target]").evaluateAll(ns=>ns.map(n=>n.dataset.g12GoldenD6Target)),links);
       const target=links.find(id=>id!==q.item_id&&(candidate.items[id]||written.some(w=>w.item_id===id)));
       if(target){await d6.locator('[data-g12-golden-d6-target="'+target+'"]').first().click();await dlg.locator('[data-thpt-canonical-item="'+target+'"]').waitFor({state:"visible"});}
       assert.equal(await raw(),stored,"G12 D6 must not write");
      }
      await dlg.getByRole("button",{name:"Đóng cửa sổ"}).click();await dlg.waitFor({state:"hidden"});
      await page.waitForFunction(()=>!!document.activeElement?.dataset.g12GoldenOpen);
      g12Interactive++;
     }
     if(preflight){console.log("PASS known regression "+engine+" "+width+" "+selected.map(p=>p.item_id).join(","));continue;}
     const writtenSelected=full?written:written.filter((q,i)=>written.findIndex(w=>w.lesson_id===q.lesson_id)===i||q.optional_after_b17||legacy.targeted_delta?.item_ids?.includes(q.item_id));
     // Read the same real opt-out page once per chapter, then the canonical
     // page once, while still comparing every selected Written record.
     const sourceSnapshot=async card=>card.evaluate(n=>({
      stem:n.querySelector("h3")?.textContent,
      review:n.querySelector("[data-g12-golden-solution-for] .thpt-r4-formative-reveal")?.textContent,
      hidden:n.querySelector("[data-g12-golden-solution-for]")?.hidden
     }));
     const legacySnapshots=new Map();
     for(const q of writtenSelected){
      const v=await readyG12(q.item_id,true);legacySnapshots.set(q.item_id,await sourceSnapshot(v.card));
      await v.dlg.getByRole("button",{name:"Đóng cửa sổ"}).click();await v.dlg.waitFor({state:"hidden"});
     }
     for(const q of writtenSelected){
      const legacySnapshot=legacySnapshots.get(q.item_id),{card,dlg}=await readyG12(q.item_id);
      assert.deepEqual(await sourceSnapshot(card),legacySnapshot,q.item_id+" exact retained Written presentation");
      assert.equal(await card.locator("input").count(),0);assert.equal(await card.getAttribute("data-cd01-bank-version"),null);
      const area=card.locator("textarea"),button=card.locator("button.thpt-r4-formative-submit"),solution=card.locator("[data-g12-golden-solution-for]");
      assert.equal(await solution.getAttribute("data-g12-golden-solution-for"),q.item_id);
      const gated=!!(legacy.targeted_delta?.item_ids?.includes(q.item_id)&&q.solution);
      if(gated)assert.equal(await solution.isVisible(),false);
      const before=await raw();await button.click();assert.equal(await area.isEnabled(),true);assert.equal(await raw(),before);
      await area.fill("Tự giải để đối chiếu.");await button.click();assert.equal(await area.isDisabled(),true);
      assert.equal(await solution.evaluate(n=>n.open),true);assert.equal(await solution.isVisible(),true);
      if(q.rubric)assert((await solution.innerText()).includes("Tiêu chí tự đối chiếu tự luận"));
      assert.equal(await raw(),before,"Written must not auto-grade or persist");
      await dlg.getByRole("button",{name:"Đóng cửa sổ"}).click();await dlg.waitFor({state:"hidden"});
      g12Written++;
     }
     console.log("PASS SGK G12 "+ch+" mixed Practice "+engine+" "+width+"px "+selected.length+" interactive and "+writtenSelected.length+" retained Written");
    }
    if(preflight){assert.equal(g12Interactive,knownDefects[width].length);assert.deepEqual(errors,[]);continue;}
    assert.equal(g12Interactive,width===820?(reusePrior?212:325):58);
    if(width===820&&!reusePrior)assert.equal(g12Written,98);
    // Verify the unchanged fallback on the real opt-out build.
    for(const [ch,roman,groups,count] of [["CHIV","iv",6,88],["CHV","v",9,96],["CHVI","vi",4,56]]){
     await go("/__sgk-baseline/thpt-preview/sgk/lop-12/chuong-"+roman+"/luyen-tap/");
     assert.equal(await page.locator("#slm-sgk-public-bank").count(),0);
     const root=page.locator("[data-g12-"+ch.toLowerCase()+"-hub]");
     await page.waitForFunction(selector=>document.querySelector(selector)?.dataset.g12GoldenHubReady==="true","[data-g12-"+ch.toLowerCase()+"-hub]");
     assert.equal(await root.getAttribute("data-g12-golden-item-count"),String(count));
     const buttons=root.locator("[data-g12-golden-open]");assert.equal(await buttons.count(),groups);
     const stored=await raw();
     await buttons.first().click();
     const dlg=page.locator("dialog[data-g12-golden-dialog][open]");
     const card=dlg.locator("[data-thpt-canonical-item]");
     await card.waitFor({state:"visible"});
     assert.equal(await card.locator("textarea").count(),1);
     assert.equal(await card.locator("input").count(),0);
     assert.equal(await card.getAttribute("data-cd01-bank-version"),null);
     await card.locator("textarea").fill("Tự giải để đối chiếu.");
     await card.locator("button.thpt-r4-formative-submit").click();
     assert.equal(await card.locator("textarea").isDisabled(),true);
     assert.equal(await card.locator("[data-g12-golden-solution-for]").evaluate(n=>n.open),true);
     assert.equal(await raw(),stored);
     await dlg.getByRole("button",{name:"Đóng cửa sổ"}).click();
     await dlg.waitFor({state:"hidden"});
     console.log("PASS unchanged G12 "+ch+" mixed legacy fallback "+engine+" "+width+"px");
    }
    let batchCount=0;
    const endCases=[[10,"CHIII","iii",14],[10,"CHIV","iv",21],[10,"CHV","v",18],[10,"CHVI","vi",20],[10,"CHVII","vii",22],[10,"CHVIII","viii",14],[10,"CHIX","ix",6],[11,"CHI","i",20],[11,"CHII","ii",15],[11,"CHIII","iii",12],[11,"CHIV","iv",17],[11,"CHV","v",13],[11,"CHVI","vi",20],[11,"CHVII","vii",18],[11,"CHVIII","viii",20],[11,"CHIX","ix",31],[12,"CHII","ii",16],[12,"CHIII","iii",12],[12,"CHIV","iv",22],[12,"CHVI","vi",14]];
    // Prior exact-head 4eebddbf (both engines, all widths) covers every END.
    // This narrow Practice-only extension adds no END implementation changes.
    // Still recheck G10 affected chapters and G11/G12 shared renderer paths.
    // Full coverage is default for all unproven snapshots/manual runs.
    const reuseEnd=process.env.BANK_SGK_REUSE_VERIFIED_END==="true";
    // END scoring/rendering is unchanged by this proven G12 Practice delta.
    // Recheck the affected destination of each G12 END D6 link, not every END answer.
    if(focused){
     for(const [grade,ch,roman,n] of endCases.filter(([g])=>g===12)){
      const candidate=JSON.parse(fs.readFileSync(require("node:path").join(dir,"sgk-g12-"+ch.toLowerCase()+"-tu-kiem-tra-chuong-candidate.json"),"utf8"));
      const rows=candidate.placements["SGK:G12:"+ch+":SELF_CHECK"];
      assert.equal(rows.length,n);
      const target=rows[0].candidate_use.legacy_d6_return_item;
      assert(target,"existing reviewed D6 target");
      const before=await raw();
      await go("/thpt-preview/sgk/lop-12/chuong-"+roman+"/luyen-tap/#"+target.toLowerCase());
      await page.locator('dialog[open][data-g12-golden-dialog] [data-thpt-canonical-item="'+target+'"]').waitFor({state:"visible"});
      assert.equal(await raw(),before,"D6 destination does not write");
     }
     console.log("PASS affected G12 END D6 destinations; reuse unchanged END reveal/scoring evidence "+engine+" "+width);
    }else{
    const activeEndCases=reuseEnd?endCases.filter(([g,c])=>
     g===10&&c==="CHVII"||g===11&&c==="CHI"||g===12):endCases;
    if(reuseEnd)console.log("SGK_END_REGRESSION_REUSE exact 4eebddbf: prior 345 END placements; current 106 across 6 routes; all assembled route payloads checked");
    for(const [grade,ch,roman,n] of activeEndCases){
     const url="/thpt-preview/sgk/"+(grade>10?"lop-"+grade+"/":"")+"chuong-"+roman+"/tu-kiem-tra-chuong/";
     const candidate=JSON.parse(fs.readFileSync(require("node:path").join(dir,"sgk-g"+grade+"-"+ch.toLowerCase()+"-tu-kiem-tra-chuong-candidate.json"),"utf8"));
     const collection="SGK:G"+grade+":"+ch+":SELF_CHECK",rows=candidate.placements[collection];
     assert.equal(rows.length,n);
     const skin=grade===12?"g12-"+(ch==="CHVI"?"chv":ch.toLowerCase()):null;
     const rootSelector=skin?'[data-g12-'+ch.toLowerCase()+'-selfcheck="END"]':'[data-g'+grade+'-chapter-selfcheck="'+ch+'"]';
     const jumpSelector=skin?"."+skin+"-quiz-jump":".g10sc-jump-button",finalSelector=skin?"."+skin+"-final":".g10sc-final";
     // Legacy shell can start with manual or true/false tasks. Compare only
     // common controls; the input contract deliberately changes to choices.
     const shellStyle=async root=>root.evaluate((n,skin)=>{
      const get=(selector,props)=>{const e=n.matches(selector)?n:n.querySelector(selector),s=getComputedStyle(e);return props.map(p=>s[p])};
      if(skin)return {body:get("."+skin+"-selfcheck-item",["padding","borderRadius","borderTopWidth"]),
       nav:get("."+skin+"-quiz-nav",["gap","paddingTop","borderBottomWidth"]),
       jump:get("."+skin+"-quiz-jump",["minWidth","minHeight","fontSize","borderRadius"]),
       controls:get("."+skin+"-quiz-controls",["display","gap","flexWrap"]),
       final:get("."+skin+"-final",["fontSize","padding","borderRadius","minHeight","backgroundColor"])};
      return {shell:get("[data-g10-chapter-selfcheck],[data-g11-chapter-selfcheck]",["maxWidth","padding","borderRadius","fontSize"]),
       heading:get(".g10sc-heading",["fontSize","marginBottom"]),
       notice:get(".g10sc-notice",["fontSize","lineHeight","marginBottom"]),
       nav:get(".g10sc-jump",["gap","paddingTop","borderBottomWidth"]),
       jump:get(".g10sc-jump-button",["minWidth","minHeight","fontSize","borderRadius"]),
       controls:get(".g10sc-controls",["display","gap","flexWrap"]),
       final:get(".g10sc-final",["fontSize","padding","borderRadius","minHeight","backgroundColor"])};
     },skin);
     await go("/__sgk-baseline"+url);
     const oldRoot=page.locator(rootSelector);
     await oldRoot.locator(finalSelector).waitFor({state:"visible"});
     const oldStyle=await shellStyle(oldRoot);
     await go(url);
     await page.locator('[data-sgk-bank-ready="1"]').waitFor({state:"attached"});
     assert.deepEqual(await page.locator("#slm-sgk-public-bank").evaluate(e=>JSON.parse(e.textContent)),{...candidate,status:"SGK_PUBLIC_BANK"},ch);
     const root=page.locator(rootSelector);
     assert.deepEqual(await shellStyle(root),oldStyle,ch+" END shell");
     const before=await raw();
     await root.getByRole("button",{name:"Nộp bài",exact:true}).click();
     assert.equal(await raw(),before,ch+" incomplete no write");
     const picks={};let expectedCorrect=0;
     for(let i=0;i<n;i++){
      const q=candidate.items[rows[i].item_id];
      await root.locator(jumpSelector).nth(i).click();
      const card=root.locator('[data-thpt-canonical-item="'+q.item_id+'"]');
      // Verify all answer controls; full visual QA for all at 820 and
      // representative first/last at the two other breakpoints.
      await card.waitFor({state:"visible"});
      assert.equal(await card.getAttribute("data-cd01-bank-version"),q.content_version);
      assert.deepEqual(await card.locator("input").evaluateAll(ns=>ns.map(n=>n.value)),q.options.map(o=>o.id));
      assert.equal(await card.locator("details,[data-cd01-bank-review]").count(),0);
      if(width===820||i===0||i===n-1){await math(card,q.item_id);await visual(card,q.item_id)}
      let chosen=[...q.interaction.correct_option_ids];
      if(i===0){const wrong=q.options.find(o=>!chosen.includes(o.id));if(wrong)chosen=[wrong.id];else if(chosen.length>1)chosen=chosen.slice(0,1)}
      if(JSON.stringify([...chosen].sort())===JSON.stringify([...q.interaction.correct_option_ids].sort()))expectedCorrect++;
      picks[q.item_id]=[...chosen].sort();
      for(const id of chosen)await card.locator('input[value="'+id+'"]').check();
      assert.equal(await raw(),before,ch+" selecting no write");
     }
     assert(expectedCorrect<n,ch+" mixed answers");
     await root.getByRole("button",{name:"Nộp bài",exact:true}).click();
     await root.locator("[data-cd01-bank-review]").waitFor({state:"visible"});
     assert((await root.innerText()).includes(expectedCorrect+"/"+n+" câu đúng"),ch);
     const after=await raw(),prior=JSON.parse(before),now=JSON.parse(after);
     const receipts=Object.keys(now.thpt_submission_receipts).filter(k=>!prior.thpt_submission_receipts?.[k]);
     assert.equal(receipts.length,1,ch+" one whole-submit receipt");
     const actual=now.thpt_submission_receipts[receipts[0]].items;
     assert.equal(actual.length,n);
     const byId=Object.fromEntries(actual.map(x=>[x.id,x]));
     for(let i=0;i<n;i++){
      const q=candidate.items[rows[i].item_id],selected=picks[q.item_id],correct=JSON.stringify(selected)===JSON.stringify([...q.interaction.correct_option_ids].sort());
      assert.deepEqual(byId[q.item_id],{id:q.item_id,version:q.content_version,correct,assisted:false,selected},q.item_id);
      assert.equal(now.questions[q.item_id].attempted,(prior.questions[q.item_id]?.attempted||0)+1);
      assert.equal(now.questions[q.item_id].correct,(prior.questions[q.item_id]?.correct||0)+Number(correct));
      await root.locator(jumpSelector).nth(i).click();
      const review=root.locator("[data-cd01-bank-review]");await review.waitFor({state:"visible"});
      assert((await review.innerText()).includes(correct?"Đúng!":"Chưa đúng."),q.item_id);
      if(q.rubric)assert((await review.innerText()).includes("Rubric tự đối chiếu:"),q.item_id);
      if(skin){
       const target=rows[i].candidate_use.legacy_d6_return_item,link=review.locator("[data-sgk-legacy-d6-target]");
       assert.equal(await link.getAttribute("data-sgk-legacy-d6-target"),target);
       assert.equal(await link.getAttribute("href"),"../luyen-tap/#"+target.toLowerCase());
      }
      if(width===820||i===0||i===n-1){await math(review,q.item_id+" review");await visual(root,q.item_id+" review")}
      assert.equal(await raw(),after,ch+" review no write");
     }
     await root.getByRole("button",{name:"Làm lại",exact:true}).click();
     assert.equal(await root.locator("input:checked,[data-cd01-bank-review]").count(),0);assert.equal(await raw(),after);
     if(skin){
      // Exercise one actual legacy D6 navigation per route; canonical target
      // identities for every item above were checked against the old bank.
      // The actual href was checked after submit, before resetting the state.
      const target=rows[0].candidate_use.legacy_d6_return_item;
      const urlTarget=url.replace("tu-kiem-tra-chuong/","luyen-tap/#"+target.toLowerCase());
      await go(urlTarget);
      // Golden Hub replaces old card anchors with a modal; the hash
      // must select the exact canonical item, not just exist in the URL.
      const modal=page.locator('dialog[open][data-g12-golden-dialog] [data-thpt-canonical-item="'+target+'"]');
      await modal.waitFor({state:"visible"});
      assert.equal(await modal.getAttribute("data-thpt-canonical-item"),target);
      assert.equal(await raw(),after,"D6 navigation must not write");
     }
     batchCount+=n;
     console.log("PASS SGK G"+grade+" "+ch+" public END "+engine+" "+width+"px "+n+" canonical items, mixed scoring and receipt");
    }
    assert.equal(batchCount,reuseEnd?106:345);
    }
   }
   if(!focused&&width===820)assert.deepEqual(visited,{practice:16,first:config.first.reduce((a,b)=>a+b,0),written:2,end:14});
   assert.deepEqual(errors,[]);
   console.log(focused?"PASS SGK G12 Practice affected scope "+engine+" "+width+"px":"PASS SGK "+chapter+" pilot "+engine+" "+width+"px "+JSON.stringify(visited)+" exact projection, Golden parity, scoring, D6, Written and protected boundary");
  }finally{await context.close()}
 }}finally{await browser.close()}
}
if(process.env.SGK_G10_CHI_PILOT==="1")(sgkBrowserScope==="G12_SUPPLEMENT"?sgkPilot("CHII"):sgkBrowserScope==="G12_PRACTICE"?sgkPilot("CHII",{preflight:true}).then(()=>sgkPilot("CHII")):sgkPilot("CHI").then(()=>sgkPilot("CHII"))).catch(e=>{console.error(e.stack||e);process.exitCode=1});
else (async()=>{const browser=await ({chromium,webkit}[engine]).launch({headless:true});
try{for(const width of [390,820,1440]){
 const context=await browser.newContext({viewport:{width,height:900}});
 try{
  await context.route("**/*",r=>{
   const u=new URL(r.request().url());
   if(u.origin===base)return r.continue();
   const prefix="/npm/mathjax@3/es5/";
   if(process.env.TOPIC_RELEASE_BATCH==="1"&&u.origin==="https://cdn.jsdelivr.net"&&u.pathname.startsWith(prefix)){
    const relative=u.pathname.slice(prefix.length);
    if(/^[A-Za-z0-9_./-]+$/.test(relative)&&!relative.split("/").includes("..")){
     const p=require("node:path").resolve("node_modules/mathjax/es5",relative);
     if(fs.existsSync(p)&&fs.statSync(p).isFile())return r.fulfill({path:p});
    }
   }
   return r.abort();
  });
  const page=await context.newPage();
  const pageErrors=[],consoleErrors=[];page.on("pageerror",e=>pageErrors.push(e.message));page.on("console",m=>{if(m.type()==="error"&&/TOPIC_|GOLDEN_RUNTIME|HOLD/.test(m.text()))consoleErrors.push(m.text())});
  const go=async route=>{const res=await page.goto(base+route,{waitUntil:"domcontentloaded"});assert(res?.ok(),route);await page.waitForFunction(()=>!!window.THPT_GOLDEN_RUNTIME&&!!window.RoadmapLearnerEvidence);};
  const raw=()=>page.evaluate(k=>localStorage.getItem(k),key);
  await go("/thpt-preview/chuyen-de/cd01/luyen-tap/");
  await page.evaluate(k=>localStorage.setItem(k,JSON.stringify({questions:{OLD:{attempted:5,correct:3}},tags:{OLD:{attempted:5,correct:3}},observed_signals:[]})),key);
  const before=await raw();
  const p={mode:"practice",submissionId:"thpt-browser-practice-001",items:practice,responses:responses(practice)};
  const result=await page.evaluate(input=>window.THPT_GOLDEN_RUNTIME.submitTopicChoices(input),p);
  assert.equal(result.correct,1);assert.equal(result.saved,true);assert.notEqual(await raw(),before);
  const after=await raw();
  assert.equal((await page.evaluate(input=>window.THPT_GOLDEN_RUNTIME.submitTopicChoices(input),p)).duplicate,true);
  assert.equal(await raw(),after);
  await go("/thpt-preview/chuyen-de/cd01/tu-kiem-tra/");
  const e={mode:"selfcheck",submissionId:"thpt-browser-selfcheck-001",items:end,responses:responses(end)};
  const beforeEnd=await raw();
  assert(await page.evaluate(input=>{try{window.THPT_GOLDEN_RUNTIME.submitTopicChoices({...input,responses:{}});return false}catch{return true}},e));
  assert.equal(await raw(),beforeEnd);
  assert.equal((await page.evaluate(input=>window.THPT_GOLDEN_RUNTIME.submitTopicChoices(input),e)).correct,2);
  const endSaved=await raw();
  assert.equal((await page.evaluate(input=>window.THPT_GOLDEN_RUNTIME.submitTopicChoices(input),e)).duplicate,true);
  assert.equal(await raw(),endSaved);
  // Existing public SGK Golden actual learner controls: answer and retry.
  await go("/thpt-preview/sgk/chuong-ii/luyen-tap/?item="+sgkId);
  const dlg=page.locator("dialog.thpt-r4-practice-dialog[open]");
  await dlg.waitFor({state:"visible"});
  const wrong="ABCD".split("").find(x=>x!==correct);
  const feedback=dlg.locator(".thpt-r4-formative-feedback");
  await dlg.locator('.thpt-r4-formative-choice-group input[value="'+wrong+'"]').check();
  assert.equal(await feedback.innerText(),"");
  await dlg.locator(".thpt-r4-formative-submit").click();
  assert((await feedback.innerText()).includes("Chưa đúng"));
  await dlg.locator('.thpt-r4-formative-choice-group input[value="'+correct+'"]').check();
  await dlg.locator(".thpt-r4-formative-submit").click();
  assert((await feedback.innerText()).includes("Đúng!"));
  const coreStyle=await dlg.locator(".thpt-r4-formative-actions details summary").first().evaluate(n=>{const s=getComputedStyle(n);return [s.height,s.backgroundColor,s.borderRadius,s.borderTopColor,s.fontWeight,s.paddingLeft]});
  await dlg.locator("[data-thpt-modal-close]").click();
  // Protected SGK END rejects the new Topic writer and retains its own UI.
  await go("/thpt-preview/sgk/lop-12/chuong-i/tu-kiem-tra-chuong/");
  await page.locator('[data-g12-chi-selfcheck] .g12-chi-selfcheck-item').first().waitFor({state:"attached"});
  const protectedBefore=await raw();
  assert(await page.evaluate(input=>{try{window.THPT_GOLDEN_RUNTIME.submitTopicChoices(input);return false}catch{return true}},e));
  assert.equal(await raw(),protectedBefore);
  // Existing THCS real practice control must continue writing via existing storage.
  await go("/kien-thuc/02-so-va-phep-tinh/bai-tap/");
  const root=page.locator("[data-practice-bank-v2]");
  await root.locator(".practice-option").first().waitFor({state:"visible"});
  const prior=JSON.parse(await raw());
  await root.locator(".practice-option").first().click();
  await root.locator(".practice-feedback").waitFor({state:"visible"});
  const post=JSON.parse(await raw());
  assert.deepEqual(post.thpt_submission_receipts,prior.thpt_submission_receipts);
  assert.equal(post.questions.OLD.attempted,5);
  assert(Object.keys(post.questions).length>Object.keys(prior.questions).length,"THCS real answer must record evidence");
  // Actual CD01 Golden learner adapter on isolated preview, using generated data.
  // The actual MkDocs build embeds the generated canonical data; no injection.
  await go("/thpt-preview/chuyen-de/cd01/luyen-tap/");
  await page.locator('[data-topic01-practice-card="1"]').click();
  const card=page.locator('dialog[open] [data-thpt-canonical-item]');
  assert.deepEqual(await page.locator("#slm-cd01-public-bank").evaluate(n=>JSON.parse(n.textContent)),pilot);
  const item=pilot.items[pilot.placements["TOPIC:CD01:PRACTICE"][0].item_id];
  assert.equal(await card.getAttribute("data-cd01-bank-version"),item.content_version);
  const beforeChoice=await raw();
  assert.equal(await card.locator("[data-cd01-bank-review]").count(),0);
  await card.locator(".thpt-r4-formative-submit").click();
  assert.equal(await raw(),beforeChoice);
  for(const id of item.interaction.correct_option_ids)await card.locator('input[value="'+id+'"]').check();
  await card.locator(".thpt-r4-formative-submit").click();
  assert.equal(await card.locator(".cd01-submit-row [role=status]").innerText(),"Đúng!");
  assert.equal(await card.locator("details[open]").count(),0,"Submit must not reveal solution");
  assert.equal(await card.locator("[data-cd01-bank-review]").count(),0);
  const style=await card.locator(".thpt-r4-formative-actions details summary").first().evaluate(n=>{const s=getComputedStyle(n);return [s.height,s.backgroundColor,s.borderRadius,s.borderTopColor,s.fontWeight,s.paddingLeft]});
  assert.deepEqual(style,coreStyle,"CĐ01 must reuse SGK Core button style");
  const compact=await card.locator(".thpt-r4-formative-choice").first().evaluate(n=>{const s=getComputedStyle(n),p=n.querySelector("p");return {pad:parseFloat(s.paddingTop)+parseFloat(s.paddingBottom),margin:p?parseFloat(getComputedStyle(p).marginTop)+parseFloat(getComputedStyle(p).marginBottom):0}});
  assert(compact.pad<=12&&compact.margin===0,"Answer choices must not retain paragraph whitespace");
  const afterChoice=JSON.parse(await raw());
  assert.equal(afterChoice.questions[item.item_id].attempted,JSON.parse(beforeChoice).questions[item.item_id].attempted+1);
  const sol=card.locator('details[data-cd01-disclosure="solution"]');
  await sol.locator("summary").click();
  await sol.locator("[data-cd01-bank-review]").waitFor({state:"visible"});
  assert.equal(await sol.locator(".thpt-r4-formative-reveal").count(),1);
  await sol.locator("summary").click();
  await sol.locator("[data-cd01-bank-review]").waitFor({state:"hidden"});
  assert.equal(await raw(),JSON.stringify(afterChoice),"Reading solution must not write progress");
  await card.getByRole("button",{name:"Làm lại",exact:true}).click();
  assert.equal(await card.locator("[data-cd01-bank-review]").count(),0);
  // Written is self-compare only: no scoring, no write on reveal.
  await page.locator('dialog[open] .thpt-r4-modal-question-nav button').last().click();
  assert.equal(await card.getAttribute("data-thpt-canonical-item"),"THPT-G10-CHI-W01");
  const beforeWritten=await raw();
  await card.locator("summary").click();
  await card.locator("[data-cd01-bank-review]").waitFor({state:"visible"});
  assert((await card.innerText()).includes("Rubric"));
  assert.equal(await raw(),beforeWritten);
  await page.locator("dialog[open] [data-thpt-modal-close]").click();
  await go("/thpt-preview/chuyen-de/cd01/tu-kiem-tra/");
  const sr=page.locator('[data-cd01-bank-active="selfcheck"]');
  await sr.waitFor({state:"visible"});
  const beforeWhole=await raw();
  assert.equal(await sr.locator("[data-cd01-bank-review]").count(),0);
  await sr.getByRole("button",{name:"Nộp bài",exact:true}).click();
  assert.equal(await raw(),beforeWhole);
  const endRows=pilot.placements["TOPIC:CD01:SELF_CHECK"];
  for(let i=0;i<endRows.length;i++){
    await sr.locator(".g10sc-jump-button").nth(i).click();
    const q=pilot.items[endRows[i].item_id];
    for(const id of q.interaction.correct_option_ids)await sr.locator('input[value="'+id+'"]').check();
    assert.equal(await sr.locator("[data-cd01-bank-review]").count(),0);
  }
  assert.equal(await raw(),beforeWhole);
  await sr.getByRole("button",{name:"Nộp bài",exact:true}).click();
  await sr.locator("[data-cd01-bank-review]").waitFor({state:"visible"});
  assert((await sr.innerText()).includes("11/11 câu đúng"));
  const whole=JSON.parse(await raw());
  assert.equal(Object.keys(whole.thpt_submission_receipts).length,Object.keys(JSON.parse(beforeWhole).thpt_submission_receipts).length+1);
  assert.equal(await sr.getByRole("button",{name:"Nộp bài",exact:true}).isVisible(),false);
  await sr.getByRole("button",{name:"Làm lại",exact:true}).click();
  assert.equal(await sr.locator("[data-cd01-bank-review]").count(),0);
  assert.equal(await raw(),JSON.stringify(whole));
  // Vận dụng: exact outcome binding, no score from hint or mere view.
  await go("/thpt-preview/chuyen-de/cd01/kien-thuc/");
  const first=page.locator('[data-cd01-first-try="TOP01-O01"]');
  try{await first.waitFor({state:"visible",timeout:10000})}catch(e){console.error("CD01_FIRST_TRY_DIAGNOSTIC",JSON.stringify({pageErrors,dom:await page.evaluate(()=>({preview:document.getElementById("slm-cd01-public-bank")?.id,panels:[...document.querySelectorAll(".thpt-r4-knowledge-content-panel")].map(p=>({h:p.querySelector("h3")?.textContent,labels:[...p.querySelectorAll("p > strong")].filter(n=>n.textContent.trim()==="Vận dụng").length,disclosures:[...p.querySelectorAll("details > summary")].map(n=>n.textContent.trim())})),ready:document.querySelector("[data-topic01-knowledge-start]")?.dataset.ready}))}));throw e;}
  assert.equal(await page.locator("[data-cd01-first-try]").count(),11);
  const firstRows=pilot.placements["TOPIC:CD01:KNOWLEDGE_FIRST_TRY"],fp=firstRows[0],fq=pilot.items[fp.item_id];
  assert.equal(await first.getAttribute("data-thpt-canonical-item"),fq.item_id);
  assert.equal(await first.getAttribute("data-cd01-bank-version"),fq.content_version);
  const beforeFirst=await raw();
  const hint=first.locator('details[data-cd01-disclosure="hint"]'),firstSol=first.locator('details[data-cd01-disclosure="solution"]');
  await hint.locator("summary").click();
  await hint.locator(".thpt-r4-formative-reveal").waitFor({state:"visible"});
  await hint.locator("summary").click();
  await hint.locator(".thpt-r4-formative-reveal").waitFor({state:"hidden"});
  assert.equal(await raw(),beforeFirst);
  assert.equal(await first.locator("[data-cd01-bank-review]").count(),0);
  const wrongId=fq.options.find(o=>!fq.interaction.correct_option_ids.includes(o.id)).id;
  await first.locator('input[value="'+wrongId+'"]').check();
  await first.locator(".thpt-r4-formative-submit").click();
  assert.equal(await first.locator(".cd01-submit-row [role=status]").innerText(),"Sai.");
  assert.equal(await first.locator("details[open]").count(),0);
  assert.equal(await first.locator("[data-cd01-bank-review]").count(),0);
  await firstSol.locator("summary").click();
  await firstSol.locator("[data-cd01-bank-review]").waitFor({state:"visible"});
  await firstSol.locator("summary").click();
  await firstSol.locator("[data-cd01-bank-review]").waitFor({state:"hidden"});
  await first.getByRole("button",{name:"Làm lại",exact:true}).click();
  for(const id of fq.interaction.correct_option_ids)await first.locator('input[value="'+id+'"]').check();
  await first.locator(".thpt-r4-formative-submit").click();
  assert.equal(await first.locator(".cd01-submit-row [role=status]").innerText(),"Đúng!");
  assert.equal(await first.locator("details[open]").count(),0);
  const afterFirst=JSON.parse(await raw()),priorFirst=JSON.parse(beforeFirst);
  assert.equal(afterFirst.questions[fq.item_id].attempted,(priorFirst.questions[fq.item_id]?.attempted||0)+2);
  assert.equal(afterFirst.questions[fq.item_id].correct,(priorFirst.questions[fq.item_id]?.correct||0)+1);
  assert.equal(afterFirst.questions[fq.item_id].correct_after_full_solution,(priorFirst.questions[fq.item_id]?.correct_after_full_solution||0)+1);
  for(const skill of fq.skill_ids)assert.equal(afterFirst.tags[skill].attempted,(priorFirst.tags[skill]?.attempted||0)+2);
  const dest=fp.candidate_use.related_practice_item_ids[0];
  await firstSol.locator("summary").click();
  await first.locator('[data-cd01-d6-target="'+dest+'"]').click();
  await page.locator('dialog[open] [data-thpt-canonical-item="'+dest+'"]').waitFor({state:"visible"});
  assert.equal(await raw(),JSON.stringify(afterFirst));
  await page.locator("dialog[open] [data-thpt-modal-close]").click();
  await go("/thpt-preview/tien-do/");
  const progressRoot=page.locator("[data-cd01-progress]");
  await progressRoot.waitFor({state:"visible"});
  const unique=Object.values(pilot.items).filter(q=>q.exercise_type==="INTERACTIVE");
  const totals=unique.reduce((a,q)=>{const r=afterFirst.questions[q.item_id]||{};return {attempted:a.attempted+(r.attempted||0),correct:a.correct+(r.correct||0),unique:a.unique+Number(!!r.attempted)}},{attempted:0,correct:0,unique:0});
  for(const k of ["attempted","correct"])assert.equal(await progressRoot.locator('[data-cd01-metric="'+k+'"]').getAttribute("data-value"),String(totals[k]));
  assert.equal(await progressRoot.locator('[data-cd01-metric="unique"]').getAttribute("data-value"),totals.unique+"/"+unique.length);
  for(const skill of fq.skill_ids){const row=progressRoot.locator('[data-cd01-skill="'+skill+'"]');assert.equal(await row.getAttribute("data-attempted"),String(afterFirst.tags[skill].attempted));assert.equal(await row.getAttribute("data-correct"),String(afterFirst.tags[skill].correct))}
  assert.equal(await raw(),JSON.stringify(afterFirst),"progress must be read only");

  // Batch verification uses generated payloads (no injected bank or mock renderer).
  // All three routes of all remaining Topics in both engines at 820px; common
  // controls are also exercised at mobile and desktop on representative Topics.
  if(process.env.TOPIC_RELEASE_BATCH==="1"){
   const ns=width===820?Array.from({length:21},(_,i)=>i+2):[2,3,9,17,22];
   const seenWrittenFormats=new Set();
   const verifyMath=async(root,description)=>{
    const count=await root.locator(".ai-math-inline,.ai-math-display").count();
    if(count){
     await root.evaluate(n=>{n.dataset.slmQaMath="active"});
     await page.waitForFunction(()=>{
      const n=document.querySelector('[data-slm-qa-math="active"]');if(!n)return false;
      const visible=e=>!e.closest("[hidden],details:not([open])");
      return [...n.querySelectorAll(".ai-math-inline,.ai-math-display")].filter(visible).every(e=>e.querySelectorAll("mjx-container").length===1);
     },null,{timeout:20000});
     await root.evaluate(n=>delete n.dataset.slmQaMath);
    }
    assert.equal(await root.locator("mjx-merror,mjx-container mjx-container").count(),0,description);
   };
   // Owner 29/11: CĐ01 needs complete per-placement learner UI coverage,
   // not just the formerly accepted first-card sample. At 820px in both engines;
   // retain the existing 390/1440px representative responsive checks.
   if(width===820){
    const route="/thpt-preview/chuyen-de/cd01/",rows=mode=>pilot.placements["TOPIC:CD01:"+mode];
    const visited={KNOWLEDGE_FIRST_TRY:0,PRACTICE:0,SELF_CHECK:0};
    const multipartStems=new Set(["THPT-G10-B01-C01","THPT-G10-B01-P03","THPT-G10-B01-P05","THPT-G10-B02-C01","THPT-G10-B02-P02","THPT-G10-B02-P06","THPT-G10-CHI-TRY06","THPT-TOP01-ADD01"]),multipartSolutions=new Set(["THPT-G10-B02-P06","THPT-G10-CHI-TRY06","THPT-TOP01-ADD01"]);
    for(const q of Object.values(pilot.items).filter(q=>q.exercise_type==="INTERACTIVE")){
     for(const [field,ids] of [["stem",multipartStems],["worked_solution",multipartSolutions]]){
      const layout=writtenLayout(q[field],false,true);assert.equal(layout!==q[field],ids.has(q.item_id),q.item_id+" "+field);
      assert.equal(noSpace(layout),noSpace(q[field]));assert.deepEqual(writtenMath(layout),writtenMath(q[field]));
     }
    }
    const verifySubparts=async(root,source,id)=>{
     for(const marker of [...source.matchAll(/\(([a-d])\)/g)].map(m=>m[0])){
      assert((await root.locator("p").allTextContents()).some(t=>t.trim().startsWith(marker)),id+" separate "+marker);
     }
    };
    const verifyCard=async(card,q)=>{
     await card.waitFor({state:"visible"});
     assert.equal(await card.getAttribute("data-cd01-bank-version"),q.content_version,q.item_id);
     await verifyMath(card,q.item_id+" stem/options");
     assert.equal(await card.locator("[data-cd01-bank-review]").count(),0,q.item_id+" no premature solution");
     assert.equal(await card.locator("details[open]").count(),0,q.item_id);
    };
    const verifyOptions=async(card,q)=>{
     assert.deepEqual(await card.locator("input").evaluateAll(ns=>ns.map(n=>n.value)),q.options.map(o=>o.id),q.item_id+" options");
     assert.equal(await card.locator("input:checked").count(),0,q.item_id+" initial selection");
    };
    const interactive=async(card,q)=>{
     await verifyCard(card,q);await verifyOptions(card,q);
     if(multipartStems.has(q.item_id))await verifySubparts(card.locator("[data-cd01-exercise-stem]"),q.stem,q.item_id);
     const hint=card.locator('details[data-cd01-disclosure="hint"]'),sol=card.locator('details[data-cd01-disclosure="solution"]');
     assert.equal(await hint.count(),Number(!!q.hints?.length),q.item_id+" hint presence");
     const before=await raw();
     if(q.hints?.length){
      await hint.locator("summary").click();
      const panel=hint.locator(".thpt-r4-formative-reveal");await panel.waitFor({state:"visible"});
      assert((await panel.innerText()).trim(),q.item_id+" hint text");await verifyMath(panel,q.item_id+" hint");
      assert.equal(await card.locator("[data-cd01-bank-review]").count(),0);
      await hint.locator("summary").click();await panel.waitFor({state:"hidden"});
     }
     assert.equal(await raw(),before,q.item_id+" hint/view no writes");
     for(const id of q.interaction.correct_option_ids)await card.locator('input[value="'+id+'"]').check();
     await card.locator(".thpt-r4-formative-submit").click();
     assert.equal(await card.locator(".cd01-submit-row [role=status]").innerText(),"Đúng!",q.item_id);
     assert.equal(await card.locator("[data-cd01-bank-review]").count(),0,q.item_id+" no auto reveal");
     assert.equal(await card.locator("details[open]").count(),0,q.item_id);
     const after=await raw();
     assert.equal(JSON.parse(after).questions[q.item_id].attempted,(JSON.parse(before).questions[q.item_id]?.attempted||0)+1,q.item_id);
     assert.equal(JSON.parse(after).questions[q.item_id].correct,(JSON.parse(before).questions[q.item_id]?.correct||0)+1,q.item_id);
     await sol.locator("summary").click();
     const review=sol.locator("[data-cd01-bank-review]");await review.waitFor({state:"visible"});
     const reviewText=await review.innerText();
     assert(reviewText.includes("Đáp án:")&&reviewText.includes("Lời giải:"),q.item_id);
     await verifyMath(review,q.item_id+" review");
     if(multipartSolutions.has(q.item_id))await verifySubparts(review.locator("[data-cd01-exercise-solution]"),q.worked_solution,q.item_id);
     await sol.locator("summary").click();await review.waitFor({state:"hidden"});
     assert.equal(await raw(),after,q.item_id+" review no writes");
     return after;
    };
    for(const p of rows("KNOWLEDGE_FIRST_TRY")){
     const q=pilot.items[p.item_id];
     await go(route+"kien-thuc/?outcome="+encodeURIComponent(p.outcome_id));
     const card=page.locator('[data-cd01-first-try="'+p.outcome_id+'"][data-thpt-canonical-item="'+q.item_id+'"]');
     await interactive(card,q);
     assert.deepEqual(await card.locator("[data-cd01-d6-target]").evaluateAll(ns=>ns.map(n=>n.dataset.cd01D6Target)),p.candidate_use.related_practice_item_ids,q.item_id+" D6");
     visited.KNOWLEDGE_FIRST_TRY++;
    }
    for(const p of rows("PRACTICE")){
     const q=pilot.items[p.item_id];
     await go(route+"luyen-tap/?item="+encodeURIComponent(q.item_id));
     const card=page.locator('dialog[open] [data-thpt-canonical-item="'+q.item_id+'"]');
     if(q.exercise_type==="INTERACTIVE")await interactive(card,q);
     else{
      await verifyCard(card,q);
      assert.equal(await card.locator("input,.thpt-r4-formative-submit").count(),0,q.item_id);
      const stem=card.locator("[data-cd01-written-stem]"),sol=card.locator('details[data-cd01-disclosure="solution"]');
      const markers=[...q.stem.matchAll(/\(([a-d])\)/g)].map(m=>m[0]);
      for(const marker of markers)assert((await stem.locator("p").allTextContents()).some(t=>t.trim().startsWith(marker)),q.item_id+" separate "+marker);
      assert.equal(await card.locator('details[data-cd01-disclosure="hint"]').count(),Number(expectedHint(q.worked_solution)),q.item_id);
      const before=await raw();
      await sol.locator("summary").click();const review=sol.locator("[data-cd01-bank-review]");await review.waitFor({state:"visible"});
      assert.deepEqual(await review.locator("[data-cd01-written-section]").evaluateAll(ns=>ns.map(n=>n.dataset.cd01WrittenSection)),actualParts(q).filter(p=>p.kind!=="hint").map(p=>p.kind),q.item_id);
      assert(/rubric/i.test(await review.innerText()),q.item_id+" rubric");
      await verifyMath(review,q.item_id+" written review");
      await sol.locator("summary").click();await review.waitFor({state:"hidden"});
      assert.equal(await raw(),before,q.item_id+" Written no writes");
     }
     visited.PRACTICE++;
    }
    await go(route+"tu-kiem-tra/");
    const sc=page.locator('[data-cd01-bank-active="selfcheck"]');await sc.waitFor({state:"visible"});
    const endRows=rows("SELF_CHECK"),before=await raw();
    assert.equal(await sc.locator(".g10sc-jump-button").count(),endRows.length);
    for(let i=0;i<endRows.length;i++){
     const q=pilot.items[endRows[i].item_id];
     await sc.locator(".g10sc-jump-button").nth(i).click();
     const card=sc.locator('[data-thpt-canonical-item="'+q.item_id+'"]');
     await verifyCard(card,q);await verifyOptions(card,q);
     if(multipartStems.has(q.item_id))await verifySubparts(card.locator(".g10sc-rich"),q.stem,q.item_id);
     assert.equal(await card.locator("details").count(),0,q.item_id+" no pre-submit hints");
     for(const id of q.interaction.correct_option_ids)await card.locator('input[value="'+id+'"]').check();
     assert.equal(await raw(),before,q.item_id+" no pre-submit writes");
    }
    await sc.getByRole("button",{name:"Nộp bài",exact:true}).click();
    assert((await sc.innerText()).includes(endRows.length+"/"+endRows.length+" câu đúng"));
    const after=await raw();
    assert.equal(Object.keys(JSON.parse(after).thpt_submission_receipts).length,Object.keys(JSON.parse(before).thpt_submission_receipts).length+1);
    for(let i=0;i<endRows.length;i++){
     const q=pilot.items[endRows[i].item_id];
     await sc.locator(".g10sc-jump-button").nth(i).click();
     const card=sc.locator('[data-thpt-canonical-item="'+q.item_id+'"]'),review=card.locator("[data-cd01-bank-review]");
     await review.waitFor({state:"visible"});
     const t=await review.innerText();assert(t.includes("Đúng!")&&t.includes("Đáp án:")&&t.includes("Lời giải:"),q.item_id);
     await verifyMath(card,q.item_id+" END review");
     if(multipartSolutions.has(q.item_id))await verifySubparts(review.locator("[data-cd01-exercise-solution]"),q.worked_solution,q.item_id);
     assert.equal(await raw(),after,q.item_id+" END review read only");
     visited.SELF_CHECK++;
    }
    assert.deepEqual(visited,{KNOWLEDGE_FIRST_TRY:11,PRACTICE:24,SELF_CHECK:11});
    console.log("PASS "+engine+" 820px CD01 ALL 46 placements: "+JSON.stringify(visited));
   }
   for(const n of ns){
    const t=String(n).padStart(2,"0"),topic="CD"+t,route="/thpt-preview/chuyen-de/cd"+t+"/";
    const expected=JSON.parse(fs.readFileSync(require("node:path").join(require("node:path").dirname(process.env.BANK_PROJECTION),"cd"+t+"-adapter-candidate.json"),"utf8"));
    const rows=mode=>expected.placements["TOPIC:"+topic+":"+mode];
    const verify=async()=>assert.deepEqual(await page.locator("#slm-topic-public-bank").evaluate(x=>JSON.parse(x.textContent)),expected,topic);
    await go(route+"kien-thuc/");
    await verify();
    const first=page.locator("article[data-slm-topic-first-try]");
    await first.first().waitFor({state:"attached"});
    assert.deepEqual((await first.evaluateAll(a=>a.map(x=>x.dataset.thptCanonicalItem))).sort(),rows("KNOWLEDGE_FIRST_TRY").map(x=>x.item_id).sort(),topic+" FirstTry identity");
    const firstPlacement=rows("KNOWLEDGE_FIRST_TRY")[0],firstItem=expected.items[firstPlacement.item_id];
    await go(route+"kien-thuc/?outcome="+encodeURIComponent(firstPlacement.outcome_id));
    const activeFirst=page.locator('article[data-slm-topic-first-try="'+firstItem.item_id+'"]');
    await activeFirst.waitFor({state:"visible"});await verifyMath(activeFirst,topic+" FirstTry");
    const beforeFirst=await raw();
    for(const id of firstItem.interaction.correct_option_ids)await activeFirst.locator('input[value="'+id+'"]').check();
    await activeFirst.locator(".thpt-r4-formative-submit").click();
    assert.equal(await activeFirst.locator(".cd01-submit-row [role=status]").innerText(),"Đúng!",topic);
    assert.equal(await activeFirst.locator("[data-cd01-bank-review]").count(),0);
    const afterFirst=await raw();
    assert.equal(JSON.parse(afterFirst).questions[firstItem.item_id].attempted,(JSON.parse(beforeFirst).questions[firstItem.item_id]?.attempted||0)+1);
    await activeFirst.locator('details[data-cd01-disclosure="solution"] summary').click();
    const firstReview=activeFirst.locator("[data-cd01-bank-review]");await firstReview.waitFor({state:"visible"});await verifyMath(firstReview,topic+" FirstTry review");
    const links=await firstReview.locator("[data-cd01-d6-target]").evaluateAll(nodes=>nodes.map(n=>({id:n.dataset.cd01D6Target,href:n.getAttribute("href")})));
    assert.deepEqual(links,firstPlacement.candidate_use.related_practice_item_ids.map(id=>({id,href:"../luyen-tap/?item="+encodeURIComponent(id)})));
    await Promise.all([page.waitForURL(base+route+"luyen-tap/?item="+encodeURIComponent(links[0].id),{waitUntil:"domcontentloaded"}),firstReview.locator("[data-cd01-d6-target]").first().click()]);
    try{await page.locator('dialog[open] [data-thpt-canonical-item="'+links[0].id+'"]').waitFor({state:"visible",timeout:12000})}catch(e){console.error("TOPIC_D6_DIAGNOSTIC",topic,JSON.stringify({pageErrors,consoleErrors,url:page.url(),dom:await page.evaluate(()=>({state:document.documentElement.className,root:document.querySelector("[data-slm-topic-bank]")?.outerHTML.slice(0,500),status:document.querySelector(".topic-w1-boot-status")?.textContent}))}));throw e}
    assert.equal(await raw(),afterFirst,"D6 navigation must not write");
    const p=rows("PRACTICE").find(x=>expected.items[x.item_id].exercise_type==="INTERACTIVE"),q=expected.items[p.item_id];
    if(page.url()!==base+route+"luyen-tap/?item="+encodeURIComponent(p.item_id))await go(route+"luyen-tap/?item="+encodeURIComponent(p.item_id));
    await verify();
    const card=page.locator('dialog[open] [data-thpt-canonical-item="'+q.item_id+'"]');
    await card.waitFor({state:"visible"});
    assert.equal(await card.getAttribute("data-cd01-bank-version"),q.content_version);
    await verifyMath(card,topic+" Practice");
    assert.equal(await page.locator("[data-topic-w1-practice-card]").count(),new Set(rows("PRACTICE").map(x=>x.group_id)).size);
    const before=JSON.parse(await raw());
    for(const id of q.interaction.correct_option_ids)await card.locator('input[value="'+id+'"]').check();
    await card.locator(".thpt-r4-formative-submit").click();
    assert.equal(await card.locator(".cd01-submit-row [role=status]").innerText(),"Đúng!");
    assert.equal(await card.locator("[data-cd01-bank-review]").count(),0);
    const after=JSON.parse(await raw());
    assert.equal(after.questions[q.item_id].attempted,(before.questions[q.item_id]?.attempted||0)+1);
    await card.locator('details[data-cd01-disclosure="solution"] summary').click();
    await card.locator("[data-cd01-bank-review]").waitFor({state:"visible"});
    await verifyMath(card.locator("[data-cd01-bank-review]"),topic+" Practice review");
    assert.equal(await raw(),JSON.stringify(after));
    const writtenRows=rows("PRACTICE").filter(x=>expected.items[x.item_id].exercise_type==="WRITTEN");
    const samples=writtenRows.filter((x,i)=>{
     const q=expected.items[x.item_id],format=writtenFormat(q);
     const fresh=width===820&&!seenWrittenFormats.has(format);if(fresh)seenWrittenFormats.add(format);
     return i===0||ownerWrittenIds.has(x.item_id)||fresh;
    });
    for(const written of samples){
     const q=expected.items[written.item_id],parts=actualParts(q),hasHint=expectedHint(q.worked_solution);
     await go(route+"luyen-tap/?item="+encodeURIComponent(written.item_id));
     const w=page.locator('dialog[open] [data-thpt-canonical-item="'+written.item_id+'"]');
     await w.waitFor({state:"visible"});assert.equal(await w.locator("input,.thpt-r4-formative-submit").count(),0);
     const before=await raw(),hint=w.locator('details[data-cd01-disclosure="hint"]'),solution=w.locator('details[data-cd01-disclosure="solution"]'),stem=w.locator("[data-cd01-written-stem]");
     assert.equal(await hint.count(),Number(hasHint),q.item_id+" hint button");
     assert.equal(await solution.count(),1);
     assert.equal(await w.locator("[data-cd01-written-section]").count(),0,"No hint or solution before opening");
     await verifyMath(stem,q.item_id+" Written stem");
     if(ownerWrittenIds.has(q.item_id)&&/\(a\)/.test(q.stem)&&/\(c\)/.test(q.stem)){
      for(const marker of ["(a)","(b)","(c)"])assert((await stem.locator("p").allTextContents()).some(t=>t.trim().startsWith(marker)),q.item_id+" separate "+marker);
     }
     if(hasHint){
      await hint.locator("summary").click();
      await hint.locator('[data-cd01-written-section="hint"]').first().waitFor({state:"visible"});
      assert.equal(await hint.locator('[data-cd01-written-section]').count(),parts.filter(p=>p.kind==="hint").length);
      assert.equal(await w.locator("[data-cd01-bank-review]").count(),0,"Hint never opens solution");
      await verifyMath(hint,q.item_id+" hint");
      await hint.locator("summary").click();
      assert.equal(await raw(),before,"Hint must not write");
     }
     await solution.locator("summary").click();
     const review=w.locator("[data-cd01-bank-review]");await review.waitFor({state:"visible"});
     assert.deepEqual(await review.locator("[data-cd01-written-section]").evaluateAll(ns=>ns.map(n=>n.dataset.cd01WrittenSection)),parts.filter(p=>p.kind!=="hint").map(p=>p.kind),q.item_id+" sections");
     assert.equal(await review.locator('[data-cd01-written-section="hint"]').count(),0);
     assert(/rubric/i.test(await review.innerText()),q.item_id);
     assert(!/<\/?(?:details|summary)\b/i.test(await review.innerText()),q.item_id+" no literal markup");
     await verifyMath(review,q.item_id+" Written review");
     assert.equal(await raw(),before,"Written must not write");
     await solution.locator("summary").click();
     assert(!(await solution.getAttribute("open")!==null),q.item_id+" can close solution");
     console.log("PASS Written "+engine+" "+width+" "+topic+" "+q.item_id+" "+writtenFormat(q));
    }
    if(topic==="CD18"){
     const radarId="THPT-TOP18-W07";
     await go(route+"luyen-tap/?item="+radarId);const radar=page.locator('dialog[open] [data-thpt-canonical-item="'+radarId+'"]');
     await radar.waitFor({state:"visible"});const before=await raw(),image='img[src$="/FIG-TOP18-RADAR-TRAJECTORY-OXYZ-R00.svg"]';
     assert.equal(await radar.locator(image).count(),0,"Radar figure reveals solution; never show before requested");
     await radar.locator('details[data-cd01-disclosure="solution"] summary').click();
     const fig=radar.locator("[data-cd01-bank-review] "+image);await fig.waitFor({state:"visible"});
     await fig.evaluate(n=>n.decode());assert(await fig.evaluate(n=>n.complete&&n.naturalWidth>0));
     assert((await radar.locator("[data-cd01-bank-review]").innerText()).includes("Đọc hình nền trắng:"));
     await verifyMath(radar.locator("[data-cd01-bank-review]"),"CD18 radar review");
     assert.equal(await raw(),before,"Written figure and rubric viewing must not write");
    }
    await go(route+"tu-kiem-tra/");await verify();
    const sc=page.locator('[data-cd01-bank-active="selfcheck"]');
    try{await sc.waitFor({state:"visible",timeout:12000})}catch(e){console.error("TOPIC_END_DIAGNOSTIC",topic,JSON.stringify({pageErrors,consoleErrors,dom:await page.evaluate(()=>({state:document.documentElement.className,root:document.querySelector("[data-slm-topic-bank]")?.outerHTML.slice(0,500),status:document.querySelector(".topic-w1-boot-status")?.textContent}))}));throw e}
    await verifyMath(sc,topic+" Selfcheck");
    assert.equal(await sc.locator(".g10sc-jump-button").count(),rows("SELF_CHECK").length);
    const beforeWhole=await raw();await sc.getByRole("button",{name:"Nộp bài",exact:true}).click();assert.equal(await raw(),beforeWhole);
    for(let i=0;i<rows("SELF_CHECK").length;i++){
     await sc.locator(".g10sc-jump-button").nth(i).click();
     const q=expected.items[rows("SELF_CHECK")[i].item_id];
     for(const id of q.interaction.correct_option_ids)await sc.locator('input[value="'+id+'"]').check();
     assert.equal(await sc.locator("[data-cd01-bank-review]").count(),0);
    }
    assert.equal(await raw(),beforeWhole);
    await sc.getByRole("button",{name:"Nộp bài",exact:true}).click();
    await sc.locator("[data-cd01-bank-review]").waitFor({state:"visible"});
    const k=rows("SELF_CHECK").length;assert((await sc.innerText()).includes(k+"/"+k+" câu đúng"),topic);
    assert.equal(Object.keys(JSON.parse(await raw()).thpt_submission_receipts).length,Object.keys(JSON.parse(beforeWhole).thpt_submission_receipts).length+1);
    console.log("PASS "+engine+" "+width+"px "+topic+" canonical Knowledge, Practice, Written, whole-submit");
   }
   await go("/thpt-preview/tien-do/");const all=page.locator("[data-slm-topic-progress]");await all.waitFor({state:"visible"});assert.equal(await all.locator("ul li").count(),22);
   const index=await page.locator("#slm-topic-progress-index").evaluate(x=>JSON.parse(x.textContent));assert.equal(await all.locator("[data-slm-topic-unique]").getAttribute("data-slm-topic-unique"),String(new Set(Object.values(index).flat()).size));
  }
  console.log("PASS "+engine+" "+width+"px: CD01 preview Practice, Written, whole-submit 11/11, FirstTry 11 bindings, assisted retry/skill evidence, D6 canonical deep-link, read-only progress; protected regression retained");
 }finally{await context.close()}
}}finally{await browser.close()}})().catch(e=>{console.error(e.stack||e);process.exitCode=1});
