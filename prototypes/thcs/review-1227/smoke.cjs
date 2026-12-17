/* Local prototype only; the test deliberately refuses live targets. */
const assert=require("node:assert/strict");
const {chromium}=require("playwright-core");
const origin=process.env.SLM_PREVIEW_ORIGIN||"http://127.0.0.1:8779";
assert.equal(new URL(origin).hostname,"127.0.0.1");
const route=g=>origin+"/hoc-theo-lop/lop-"+g+"/";
const key="toan-thcs-class-mixed-quiz-v1";
(async()=>{
 const env=await chromium.launch({executablePath:process.env.SLM_CHROMIUM,args:["--no-sandbox","--disable-dev-shm-usage"]});
 for(const width of [390,1280]){
  const c=await env.newContext({viewport:{width,height:860}});
  const p=await c.newPage();
  const errors=[];p.on("pageerror",e=>errors.push(String(e)));
  await c.addInitScript(([key,value])=>localStorage.setItem(key,value),
    [key,'{"schema":"math-class-mixed-history-v1","version":1,"attempts":[]}']);
  const check=async(grade)=>{
   await p.goto(route(grade));
   const isOld=grade===6, boxes=p.getByRole("checkbox"), start=p.getByRole("button",{name:"Bắt đầu ôn tập"});
   const items=isOld?null:await p.locator("#review-pilot-data").textContent().then(JSON.parse);
   const before=await p.evaluate(k=>localStorage.getItem(k),key);
   assert.equal(await boxes.count(),isOld?8:3);
   assert(await start.isDisabled());
   await boxes.nth(0).check();assert(await start.isDisabled());
   await boxes.nth(1).check();assert(await start.isEnabled());
   if(!isOld){
    // Selection alone must not modify history.
    const selected=await p.locator("input:checked").evaluateAll(n=>n.map(e=>e.value));
    assert.deepEqual(selected,items.selection_groups.slice(0,2).map(g=>g.group_id));
   }
   await start.click();
   const nav=p.getByRole("button",{name:/Đến câu /});
   await nav.first().waitFor();
   await p.waitForFunction(()=>["1","2","4"].includes(document.querySelector(".cmg6-options")?.style.getPropertyValue("--slm-answer-cols")));
   assert.equal(await p.getByText(/^Đáp án:/).count(),0);
   await p.getByRole("button",{name:"Nộp bài"}).click();
   assert.match(await p.locator(".cmg6-status").innerText(),/chưa chọn/);
   assert.equal(await p.evaluate(k=>localStorage.getItem(k),key),before);
   const picks=isOld?null:items.selection_groups.slice(0,2).flatMap(x=>x.ids.map(id=>items.items[id]));
   const n=await nav.count();if(!isOld)assert.equal(n,4);
   for(let i=0;i<n;i++){
    await nav.nth(i).click();
    const index=isOld?0:(picks[i].answer+(i===1?1:0))%4;
    await p.locator(".cmg6-options label").nth(index).click();
    assert(await p.getByRole("radio").nth(index).isChecked());
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   }
   if(grade===9){
    await nav.first().click();
    await p.locator(".cmg6-question mjx-container").waitFor();
   }
   await p.getByRole("button",{name:"Nộp bài"}).click();
   await p.getByRole("heading",{name:/Kết quả ôn tập:/}).waitFor();
   const after=await p.evaluate(k=>localStorage.getItem(k),key);
   if(!isOld){
    await p.getByRole("heading",{name:"Kết quả ôn tập: 3/4"}).waitFor();
    assert.equal(after,before);
    await p.locator(".cmg6-review summary").first().click();
    assert.equal(await p.getByRole("link",{name:"Ôn bài SGK liên quan"}).first().getAttribute("href"),picks[0].review_url);
   }else{
    const [a]=JSON.parse(after).attempts;
    assert.equal(a.grade,6);assert.equal(a.total,n);
   }
   await p.getByRole("button",{name:"Chọn lại nội dung"}).click();
   await p.getByRole("button",{name:"Bắt đầu ôn tập"}).waitFor();
   assert.deepEqual(errors,[]);
   console.log("PASS browser",grade,width,"selection, partial submit, full result, reset, history boundary");
  };
  for(const g of [7,8,9,6])await check(g);
  await c.close();
 }
 await env.close();
})().catch(e=>{console.error(e);process.exit(1);});
