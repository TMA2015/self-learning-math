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
const base="http://127.0.0.1:8765";
const key="toan-thcs-practice-v1";
const pick=(collection,n)=>payload.placements[collection].map(p=>payload.items[p.item_id]).filter(q=>q.exercise_type==="INTERACTIVE").slice(0,n);
const practice=pick("TOPIC:CD01:PRACTICE",1),end=pick("TOPIC:CD01:SELF_CHECK",2);
assert.equal(practice.length,1);assert.equal(end.length,2);
const responses=items=>Object.fromEntries(items.map(q=>[q.item_id,q.interaction.correct_option_ids]));
const bankCtx={window:{}};
vm.runInNewContext(fs.readFileSync("docs/assets/javascripts/thpt-chii-reviewed-formative-v1.js","utf8"),bankCtx);
const sgkId="THPT-G10-B03-C01",correct=bankCtx.window.THPT_CHII_REVIEWED_FORMATIVE.records.find(x=>x.item_id===sgkId).answerKey;
(async()=>{const browser=await ({chromium,webkit}[engine]).launch({headless:true});
try{for(const width of [390,820,1440]){
 const context=await browser.newContext({viewport:{width,height:900}});
 try{
  await context.route("**/*",r=>new URL(r.request().url()).origin===base?r.continue():r.abort());
  const page=await context.newPage();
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
  await page.addInitScript(p=>{if(/\/thpt-preview\/chuyen-de\/cd01\/(?:luyen-tap|tu-kiem-tra)\/?$/.test(location.pathname))window.SLM_CD01_ADAPTER_PREVIEW=p},pilot);
  await go("/thpt-preview/chuyen-de/cd01/luyen-tap/");
  await page.locator('[data-topic01-practice-card="1"]').click();
  const card=page.locator('dialog[open] [data-thpt-canonical-item]');
  const item=pilot.items[pilot.placements["TOPIC:CD01:PRACTICE"][0].item_id];
  assert.equal(await card.getAttribute("data-cd01-bank-version"),item.content_version);
  const beforeChoice=await raw();
  assert.equal(await card.locator("[data-cd01-bank-review]").count(),0);
  await card.locator(".thpt-r4-formative-submit").click();
  assert.equal(await raw(),beforeChoice);
  for(const id of item.interaction.correct_option_ids)await card.locator('input[value="'+id+'"]').check();
  await card.locator(".thpt-r4-formative-submit").click();
  await card.locator("[data-cd01-bank-review]").waitFor({state:"visible"});
  assert((await card.innerText()).includes("Đúng!"));
  const afterChoice=JSON.parse(await raw());
  assert.equal(afterChoice.questions[item.item_id].attempted,JSON.parse(beforeChoice).questions[item.item_id].attempted+1);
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
  console.log("PASS "+engine+" "+width+"px: CD01 preview real learner Practice, Written rubric, whole-submit 11/11, no early reveal/writes, retry; SGK/THCS regression and protected route retained");
 }finally{await context.close()}
}}finally{await browser.close()}})().catch(e=>{console.error(e.stack||e);process.exitCode=1});
