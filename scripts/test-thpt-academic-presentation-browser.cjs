#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const {chromium}=require("playwright");
const {chivEditorialReceiptRows}=require("./thpt-q18-g10-source-receipt.cjs");
const chivEditorial=chivEditorialReceiptRows();

const pages=[
  {
    path:"sgk/lop-11/chuong-i/bai-1/",
    // Q18 frozen G11 B01 Model B: six concept-first Discovery headings
    // and four canonical SGK Knowledge headings (not the superseded list).
    expected:["1.1. Góc quay có hướng","1.2. Góc cùng tia cuối",
      "1.3. Đơn vị radian và cung tròn","1.4. Đọc đường tròn lượng giác",
      "1.5. Miền xác định của tang và côtang",
      "1.6. Các góc liên quan đặc biệt",
      "2.1. Góc lượng giác","2.2. Đơn vị đo góc và độ dài cung tròn",
      "2.3. Giá trị lượng giác của góc lượng giác",
      "2.4. Quan hệ giữa các giá trị lượng giác"],
    minMath:27
  },
  {
    path:"sgk/lop-11/chuong-i/bai-2/",
    expected:["1.1. Từ góc hiệu đến công thức cộng","1.2. Khi hai góc bằng nhau: công thức nhân đôi",
      "1.3. Vì sao biến đổi được một tích thành tổng?","1.4. Từ tổng về tích và trở lại bài toán âm thanh"],
    minMath:12
  },
  {
    path:"sgk/chuong-iv/bai-9/",
    expected:chivEditorial.has("B09")
      ? ["2.1. Tích của một vectơ với một số","2.2. Các tính chất của phép nhân vectơ với một số"]
      : ["1. Định nghĩa và trường hợp đặc biệt","2. Tính chất",
         "3. Trung điểm và trọng tâm","4. Ứng dụng"],
    minMath:20
  }
];
function measureMath(){
 const containers=[...document.querySelectorAll("mjx-container")];
 const mathOverflow=[],scrollableMath=[];
 const fits=(r,l,rgt)=>r.left>=l-5&&r.right<=rgt+5;
 for(const el of containers){
  const box=el.getBoundingClientRect();
  if(!box.width||!box.height)continue;
  // Measure rendered maths rather than the outer display container.
  const math=el.querySelector("mjx-math")||el;
  const r=math.getBoundingClientRect();
  if(fits(r,0,window.innerWidth)&&fits(box,0,window.innerWidth))continue;
  let reachable=false;
  for(let wrap=el;wrap&&wrap!==document.body;wrap=wrap.parentElement){
   const style=getComputedStyle(wrap),wr=wrap.getBoundingClientRect();
   if(!/^(auto|scroll)$/.test(style.overflowX)||wrap.scrollWidth<=wrap.clientWidth||!fits(wr,0,window.innerWidth))continue;
   const saved=wrap.scrollLeft,oldBehavior=wrap.style.scrollBehavior;
   const l=wr.left+wrap.clientLeft,right=l+wrap.clientWidth,max=wrap.scrollWidth-wrap.clientWidth;
   try{
    wrap.style.scrollBehavior="auto";
    wrap.scrollLeft=0;const first=math.getBoundingClientRect();
    wrap.scrollLeft=max;const last=math.getBoundingClientRect();
    // All content must be reachable from both ends by real local scrolling.
    // Reject negative/clipped content, a non-moving container, or a broken scroll range.
    reachable=wrap.scrollLeft>=max-2&&first.left>=l-5&&first.left<=right+5&&last.right<=right+5&&last.right>=l-5&&last.left<first.left-2;
   }finally{wrap.scrollLeft=saved;wrap.style.scrollBehavior=oldBehavior;}
   if(reachable)break;
  }
  const entry={left:Math.round(r.left),right:Math.round(r.right),text:el.textContent?.slice(0,100)};
  (reachable?scrollableMath:mathOverflow).push(entry);
 }
 return {mathCount:containers.length,docOverflow:document.documentElement.scrollWidth-window.innerWidth,mathOverflow,scrollableMath};
}

(async()=>{
 const browser=await chromium.launch({headless:true,args:["--no-sandbox"]});
 try{
  // Actual Chromium fixture: a local scroll row is readable, a clipped row is not.
  const fixture=await browser.newPage({viewport:{width:390,height:844}});
  try{
   await fixture.setContent('<style>body{margin:0} .row{width:300px;overflow-x:auto} mjx-container,mjx-math{display:block;width:650px;height:24px}</style><div class="row"><mjx-container><mjx-math>long formula</mjx-math></mjx-container></div>');
   let proof=await fixture.evaluate(measureMath);
   assert.equal(proof.mathOverflow.length,0,"Locally scrollable formula must remain readable");
   assert.equal(proof.scrollableMath.length,1,"Must exercise local-scroll branch");
   await fixture.locator(".row").evaluate(el=>{el.style.overflowX="hidden"});
   proof=await fixture.evaluate(measureMath);
   assert.equal(proof.mathOverflow.length,1,"Clipped formula must fail");
  }finally{await fixture.close();}
  for(const viewport of [{width:390,height:844},{width:820,height:1180},{width:1440,height:900}]){
   const page=await browser.newPage({viewport});
   try{
    for(const sample of pages){
     const url="http://127.0.0.1:8765/thpt-preview/"+sample.path;
     const response=await page.goto(url,{waitUntil:"networkidle"});
     assert(response?.ok(),"AP page missing "+sample.path);
     const headings=await page.locator("h3").allInnerTexts();
     for(const expected of sample.expected){
      assert(headings.some(x=>x.trim().startsWith(expected)),
       "Missing learner-facing heading "+expected+" on "+sample.path);
     }
     if(sample.path==="sgk/chuong-iv/bai-9/"&&chivEditorial.has("B09")){
       const official=page.locator(".md-content__inner > .tabbed-set > .tabbed-content > .tabbed-block").nth(1);
       assert.deepEqual((await official.locator(":scope > h3").allInnerTexts()).map(x=>x.trim()),
         sample.expected,"B09 official S1 2.x headings, not old editorial checklist");
       assert.equal(await official.locator("details.question,[data-thpt-first-try-id]").count(),0,
         "B09 no First Try in official Knowledge tab");
       assert.equal(await page.locator(".md-content__inner > .tabbed-set > .tabbed-content > .tabbed-block")
         .nth(0).locator("[data-thpt-first-try-id]").count(),5,
         "B09 retained all five voluntary First Tries in Discovery");
     }
     await page.waitForFunction(()=>document.querySelectorAll("mjx-container").length>0,{timeout:12000});
     await page.evaluate(async()=>{if(window.MathJax?.startup?.promise)await window.MathJax.startup.promise});
     const evidence=await page.evaluate(measureMath);
     assert(evidence.mathCount>=sample.minMath,
      "MathJax missing rendered formulas on "+sample.path+" at "+viewport.width);
     assert(evidence.docOverflow<=12,
      "Whole page overflows horizontally at "+viewport.width+" on "+sample.path+
      " by "+evidence.docOverflow+"px");
     assert.equal(evidence.mathOverflow.length,0,
      "MathJax formula not fully reachable at "+viewport.width+" on "+sample.path+
      ": "+JSON.stringify(evidence.mathOverflow));
    }
   }finally{await page.close()}
  }
  console.log("PASS AP pilot responsive: source-matched headings, rendered MathJax, formulas fit or are fully reachable by local scroll; no document overflow at 390/820/1440.");
 }finally{await browser.close()}
})().catch(e=>{console.error(e.stack||e);process.exit(1)});
