#!/usr/bin/env node
"use strict";
/* Release assembly only: TWO MkDocs builds share the same source tree and
 * learning engines. Overlay just the THPT HTML into one GitHub Pages site;
 * preserve the prebuilt THCS HTML/assets/routes byte-for-byte.
 */
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const root=path.resolve(__dirname,"..");
const main=path.join(root,"site");
const preview=path.join(root,"site-thpt-preview");
const source=path.join(preview,"thpt-preview");
const target=path.join(main,"thpt-preview");
const file=p=>fs.readFileSync(path.join(main,p),"utf8");
for(const p of [
 "index.html","thcs/index.html","kien-thuc/index.html","assets/javascripts/floating-ai-tutor-v1.js",
 "assets/javascripts/firebase-gemini-v1.js","assets/javascripts/thpt-r4-preview.js",
 "assets/stylesheets/thpt-r4-preview.css"
])assert(fs.existsSync(path.join(main,p)),"Missing shared site dependency: "+p);
assert(fs.existsSync(path.join(source,"sgk/chuong-vi/bai-16/index.html")),
 "THPT dedicated MkDocs build is missing Chapter VI.");
const coverBefore=fs.readFileSync(path.join(main,"index.html"));
const thcsBefore=fs.readFileSync(path.join(main,"thcs/index.html"));
const thcsTopicBefore=fs.readFileSync(path.join(main,"kien-thuc/index.html"),"utf8");
const thcsTopicLinks=html=>[...html.matchAll(/<a\b(?=[^>]*\bdata-thpt-filter-item\b)[^>]*\bhref="([^"]+)"/g)].map(x=>x[1]);
assert.equal(new Set(thcsTopicLinks(thcsTopicBefore)).size,25,"THCS catalog source routes");
fs.cpSync(source,target,{recursive:true,force:true});
// R3 first paint: native markup and versioned assets.
const crypto=require("node:crypto");
const r3Assets=["assets/javascripts/sticky-nav-v1.js","assets/stylesheets/site-design-system.css","assets/javascripts/floating-ai-tutor-v1.js"];
const r3Versions=r3Assets.map(p=>crypto.createHash("sha256").update(fs.readFileSync(path.join(main,p))).digest("hex").slice(0,16));
let r3Pages=0,r3Standalone=0,r3LowerPages=0;
function formatLowerPaper(html, publicPath, assert) {
 const route = /^kien-thuc\/(\d{2})-[a-z0-9-]+\/(tu-kiem-tra(?:-tu-luan)?)\/index\.html$/.exec(publicPath);
 if(!route || !html.includes('<section data-slm-paper-final="1">')) return html;
 const topic=route[1], supplemental=route[2]==="tu-kiem-tra-tu-luan";
 const labels={
  "01":["Tự đánh giá cách học · CĐ01","Bài tự đánh giá cách học, không đo năng lực Toán. Không xem bản đồ chương trình khi làm.",8],
  "02":["Đề ôn tập tổng hợp · CĐ02","Số học cơ bản lớp 6. Với bài thực tế, ghi phép tính và kết luận.",8],
  "03":["Đề ôn tập tổng hợp · CĐ03","Nhận dạng bài toán tỉ lệ thuận, tỉ lệ nghịch hoặc chia theo tỉ lệ trước khi tính.",8],
  "21":["Đề ôn tập tổng hợp · CĐ21","Thống kê và thu thập dữ liệu; có cả nội dung mở rộng.",10],
  "22":["Đề ôn tập tự chọn · CĐ22","Chuẩn bị Toán 10. Không bắt buộc và không phải điều kiện học chuyên đề tiếp theo.",10],
  "23":["Đề ôn tập tổng hợp · CĐ23","Xác suất; có cả nội dung mở rộng.",10],
  "24":["Đề ôn tập tổng hợp · CĐ24","Bài toán thực tế và mô hình hóa.",10],
  "25":["Đề tự kiểm tra tổng hợp · CĐ25","Kiểm tra năng lực giải Toán tổng hợp. Viết đầy đủ các bước giải; không xem gợi ý. Kỹ năng phòng thi và chữa đề được đánh giá riêng.",5]
 };
 assert(labels[topic],"Unexpected paper route "+publicPath);
 const match=/(<article\b[^>]*>)([\s\S]*?)(<section data-slm-paper-final="1">)/.exec(html);
 assert(match,"Missing paper article "+publicPath);
 const before=match[2],title=/<h1\b([^>]*)>[\s\S]*?<\/h1>/.exec(before);
 const heading=/<h([12])\b([^>]*)>(?:Đề|Đề tự kiểm tra|Đề bài)<\/h\1>/.exec(before);
 assert(title&&heading&&title.index<heading.index,"Missing paper title/heading "+publicPath);
 const pre=before.slice(title.index+title[0].length,heading.index);
 const stem=before.slice(heading.index+heading[0].length).trim();
 const minutes=/<strong>Thời gian(?: gợi ý)?:<\/strong>\s*(\d+ phút)/.exec(pre);
 const points=/<strong>Thang điểm:<\/strong>\s*(\d+ điểm)/.exec(pre);
 assert(minutes&&points,"Missing paper metadata "+publicPath);
 const nav=/<div class="topic01-release-nav"[^>]*>[\s\S]*?<\/div>/.exec(pre);
 const navigation=supplemental?'<div class="topic01-release-nav"><nav class="thpt-sgk-lesson-nav" aria-label="Điều hướng chuyên đề"><a href="../tu-kiem-tra/">← Tự kiểm tra chuyên đề</a></nav></div>':nav?.[0];
 assert(navigation,"Missing paper navigation "+publicPath);
 const [label,note,count]=labels[topic];
 let body="", total=0;
 const q=(number,point,text,attrs="")=>{
  total++;
  assert(Number(number)===total,"Paper question order "+publicPath);
  const score='<span class="slm-r3-paper-score">('+point+')</span>';
  let expression="",instruction=text;
  const simple=/^(Tính(?: hợp lý)?) (<span class="arithmatex">[\s\S]*?<\/span>)\.$/.exec(text);
  if(simple && [...text.matchAll(/class="arithmatex"/g)].length===1){
   instruction=simple[1]+" giá trị biểu thức.";expression='<p class="slm-r3-paper-expression">'+simple[2]+'</p>';
  }
  return '<div class="slm-r3-paper-question"'+attrs+'><p><strong>Câu '+number+'.</strong> '+instruction+' '+score+'</p>'+expression+'</div>';
 };
 if(/^<ol>[\s\S]*<\/ol>$/.test(stem)){
  body=stem.slice(4,-5).replace(/<li><strong>([\d,]+ điểm):<\/strong> ([\s\S]*?)<\/li>/g,(_,point,text)=>q(total+1,point,text)).trim();
  assert(!/<\/?li\b/.test(body),"Unrecognized numbered paper item "+publicPath);
 }else if(topic==="25"){
  total=[...stem.matchAll(/<h3\b[^>]*>Câu \d+ /g)].length;
  body=stem;
 }else{
  body=stem.replace(/<h2\b([^>]*)>Câu (\d+) — ([\d,]+ điểm)<\/h2>\s*<p>([\s\S]*?)<\/p>/g,(_,attrs,number,point,text)=>q(number,point,text,attrs));
  assert(!/<h2\b/.test(body),"Unrecognized headed paper item "+publicPath);
 }
 assert(total===count,"Paper question count "+publicPath);
 const instructions=topic==="25"?' id="cach-thuc-hien"':"";
 const replacement=before.slice(0,title.index)+'<h1'+title[1]+'>'+label+'</h1>\n'+navigation+'\n'+
  '<div class="slm-r3-paper-meta"><span>Thời gian: <strong>'+minutes[1]+'</strong></span><span>Thang điểm: <strong>'+points[1]+'</strong></span><span>'+count+' câu</span></div>\n'+
  '<p class="slm-r3-paper-instruction"'+instructions+'>'+note+' Làm bài trên giấy trước khi xem đáp án và tự chấm.</p>\n'+
  '<section class="slm-r3-paper-exam" data-slm-r3-paper-exam="1"><h2'+heading[2]+'>Đề bài</h2>\n'+body+'\n</section>\n';
 const attrs=(s,name)=>[...s.matchAll(new RegExp("\\b"+name+'="([^"]+)"',"g"))].map(m=>m[1]);
 for(const id of attrs(before,"id"))assert(attrs(replacement,"id").includes(id),"Paper lost anchor "+publicPath+" "+id);
 for(const href of attrs(before,"href"))assert(attrs(replacement,"href").includes(href),"Paper lost destination "+publicPath+" "+href);
 const formulas=s=>[...s.matchAll(/<(span|div) class="arithmatex">[\s\S]*?<\/\1>/g)].map(m=>m[0]).join("\n");
 assert(formulas(before)===formulas(replacement),"Paper math changed "+publicPath);
 const result=html.replace(match[0],()=>match[1]+replacement+match[3]);
 const old='<p>Tự chấm trên giấy; không ghi điểm tự động.</p><button type="button" class="g10sc-button g10sc-final" data-slm-paper-final-submit>Xác nhận đã làm xong – Đối chiếu</button>';
 assert(result.split(old).length===2,"Paper confirmation boundary "+publicPath);
 return result.replace(old,'<button type="button" class="g10sc-button g10sc-final" data-slm-paper-final-submit>Đã làm xong – Đối chiếu</button>');
}
function formatLowerPaperEntry(html,publicPath,assert,read){
 if(!/^kien-thuc\/(?:02|03|21|23)-[a-z0-9-]+\/tu-kiem-tra\/index\.html$/.test(publicPath))return html;
 const old='<p><a href="../tu-kiem-tra-tu-luan/">Bài tự kiểm tra trên giấy</a> — kết quả riêng, không cộng vào bài trắc nghiệm.</p>';
 const marker=/<div data-readiness-check-v1="(assets\/data\/assessment\/[^"]+\.json)"><\/div>/g;
 const matches=[...html.matchAll(marker)];
 assert(html.split(old).length===2&&matches.length===1,"Paper entry boundary "+publicPath);
 const data=JSON.parse(read(matches[0][1]));
 assert(Array.isArray(data.items)&&data.items.length>0&&Number.isInteger(data.policy?.target_minutes),"Missing assessment metadata "+publicPath);
 const title=publicPath.includes("/02-")?"Tự kiểm tra tương tác · Lớp 6":"Tự kiểm tra tương tác";
 const metadata=data.items.length+" câu hỏi · Khoảng "+data.policy.target_minutes+" phút";
 const choice='<section data-slm-r3-paper-choice="1" data-slm-r3-catalog="1" aria-label="Chọn hình thức làm bài"><div class="thpt-r4-grid">'+
 '<a class="thpt-r4-tile" data-slm-paper-start="1" data-slm-assessment-meta="'+metadata+'" href="?lam-bai=1">'+title+' — '+metadata+' — Bắt đầu làm bài</a>'+
 '<a class="thpt-r4-tile" data-slm-paper-open="1" href="../tu-kiem-tra-tu-luan/">Đề ôn tập tổng hợp — Mở đề</a></div></section>';
 return html.replace(old,"").replace(marker,m=>choice+'<div data-slm-r3-paper-attempt="1" hidden>'+m+'</div>');
}
const lowerGuidePages=new Set(["roadmap/index.html","ai/index.html",
 "huong-dan/lo-trinh-tu-hoc/index.html","huong-dan/phuong-phap-tu-hoc-va-danh-gia/index.html",
 "huong-dan/nguyen-tac-hoc-moi-chuyen-de/index.html","huong-dan/quy-tac-chuyen-chuyen-de/index.html"]);
function formatLowerSupport(html,publicPath,assert){
 const kind=publicPath==="ban-do-ky-nang/index.html"?"skills":publicPath==="tien-do-hoc-tap/index.html"?"progress":lowerGuidePages.has(publicPath)?"guide":null;
 const anchor=/^kien-thuc\/25-tong-hop-on-thi-10\/(?:anchor-25-(?:004|006|007|008|009|010|011)|bai-toan-kinh-dien)\/index\.html$/.test(publicPath);
 if(!kind&&!anchor)return html;
 const match=/(<article class="md-content__inner md-typeset")>([\s\S]*?)<\/article>/.exec(html);
 assert(match,"Missing native learner article "+publicPath);
 let body=match[2];
 if(anchor){
  body=body.replace(/(<\/h1>)/,'$1\n<nav class="thpt-sgk-lesson-nav" data-slm-anchor-source-nav="1" aria-label="Điều hướng bài mẫu"><a href="../../../luyen-tap/bai-mau-tieu-bieu/?topic=CT25">← Bài mẫu tiêu biểu</a></nav>');
  return html.replace(match[0],()=>match[1]+' data-slm-r3-anchor-source="1">'+body+"</article>");
 }
 if(kind==="guide"){
  // Reuse Golden typography without applying the progress/backup transforms.
  const intro=/(<\/h1>\s*)<p>/.exec(body);
  assert(intro,"Missing learner guide introduction "+publicPath);
  body=body.replace(intro[0],()=>intro[1]+'<p class="slm-r3-support-intro">');
  return html.replace(match[0],()=>match[1]+' data-slm-r3-support="guide">'+body+"</article>");
 }
 const intro=/(<\/h1>\s*)<p>[\s\S]*?<\/p>/.exec(body);
 assert(intro,"Missing learner introduction "+publicPath);
 body=body.replace(intro[0],()=>intro[1]+'<p class="slm-r3-support-intro">'+(kind==="skills"?"Tìm kiến thức cần ôn và xem kỹ năng đã luyện trên thiết bị này.":"Theo dõi kết quả học tập trên thiết bị này và tiếp tục học.")+" Kết quả luyện tập không phải điểm thành thạo.</p>");
 // Preserve all safety/explanatory text; move only long reference material
 // into a native disclosure. The backup warning remains visible.
 let disclosures=0;
 body=body.replace(/<div class="admonition (?:info|note)">\s*<p class="admonition-title">([\s\S]*?)<\/p>([\s\S]*?)<\/div>/g,(_,title,content)=>{
  disclosures++;return '<details class="slm-r3-support-help"><summary>'+title+'</summary>'+content+'</details>';
 });
 assert(disclosures===(kind==="skills"?2:1),"Unexpected help boundaries "+publicPath);
 if(kind==="progress"){
  assert(body.includes('data-thcs-journey-read="progress"')&&body.includes('data-math-progress-backup'),"Missing progress or backup controls "+publicPath);
 }else{
  body=body.replace("<h2 id=\"bang-chung-ky-nang-a-luu\">Bằng chứng kỹ năng đã lưu</h2>","<h2 id=\"bang-chung-ky-nang-a-luu\">Kỹ năng theo Chuyên đề</h2>");
 }
 return html.replace(match[0],()=>match[1]+' data-slm-r3-support="'+kind+'">'+body+"</article>");
}
function applyR3(dir,lower=false,accept=()=>true){
 for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
  const p=path.join(dir,entry.name);
  if(entry.isDirectory()){applyR3(p,lower,accept);continue}
  if(!entry.isFile()||!p.endsWith(".html")||!accept(path.relative(main,p).split(path.sep).join("/")))continue;
  const original=fs.readFileSync(p,"utf8");
  const matches=[...original.matchAll(/<button\b(?=[^>]*\bdata-md-component="top")[^>]*>[\s\S]*?<\/button>/g)];
  if(!matches.length){r3Standalone++;continue}
  assert.equal(matches.length,1,"Duplicate native Back to top: "+p);
  const old=matches[0][0],svg=old.match(/<svg\b[\s\S]*?<\/svg>/);
  assert(svg&&old.includes('class="md-top md-icon"')&&old.includes("Trở lại mục lục"),"Unexpected native button markup: "+p);
  const button='<button type="button" class="md-top md-icon slm-topic-back-top" data-md-component="top" aria-label="Về đầu trang" title="Về đầu trang" hidden>'+svg[0]+'</button>';
  let output=original.replace(old,button);
  const publicPath=path.relative(main,p).split(path.sep).join("/");
  if(/^(?:hoc-theo-lop\/lop-[6-9]|thpt-preview\/sgk(?:\/lop-1[12])?)\/chuong-[ivx]+\/bai-\d+\/index\.html$/.test(publicPath))
   output=output.replace(/(<strong\b[^>]*>\s*)Vận dụng trên giấy(?=[.:]?\s*<\/strong>)/gu,"$1Vận dụng");
  // Only native THPT pages; signed standalone model engines are untouched.
  const rel=path.relative(path.dirname(p),main).split(path.sep).join("/")||".";
  const assets=["assets/stylesheets/thpt-r3-catalog-v1.css","assets/javascripts/thpt-r3-catalog-v1.js"];
  const version=asset=>crypto.createHash("sha256").update(fs.readFileSync(path.join(main,asset))).digest("hex").slice(0,16);
  assert(output.includes("</head>")&&output.includes("</body>")&&/<body\b/.test(output),"R3 native shell boundary "+p);
  output=output.replace(/<body\b/,'<body data-slm-r3-shell="1"'+(lower?' data-slm-r3-thcs="1"':''));
  output=output.replace("</head>",'<link rel="stylesheet" href="'+rel+'/'+assets[0]+'?v='+version(assets[0])+'"></head>');
  output=output.replace("</body>",'<script defer src="'+rel+'/'+assets[1]+'?v='+version(assets[1])+'"></script></body>');
  for(let i=0;i<r3Assets.length;i++){
   const asset=r3Assets[i],attr=asset.endsWith(".js")?"src":"href";
   const rx=new RegExp('('+attr+'="[^"]*'+asset.replaceAll(".","\\.")+')"' ,"g");
   assert.equal([...output.matchAll(rx)].length,1,"Missing or duplicate R3 asset: "+p+" "+asset);
   output=output.replace(rx,(_,prefix)=>prefix+'?v='+r3Versions[i]+'"');
  }
  if(publicPath==="thpt-preview/sgk/index.html"){
   // The grade rail and native search parser are one public behavior: stale
   // native JS must not leave old cross-grade results behind a new rail.
   const asset="assets/javascripts/thpt-r4-preview.js";
   const rx=/(src="[^"]*assets\/javascripts\/thpt-r4-preview\.js)(?:\?v=[a-f0-9]{16})?"/g;
   assert.equal([...output.matchAll(rx)].length,1,"SGK catalog filter asset must be unique");
   output=output.replace(rx,(_,prefix)=>prefix+'?v='+version(asset)+'"');
  }
  if(lower){
   // Cache the same newly committed adapters with the new shell, not old live JS.
   for(const asset of ["assets/javascripts/route-module-loader-v2.js","assets/javascripts/thpt-topic01-release-tabs-v1.js","assets/javascripts/written-exercise-library-v1.js","assets/javascripts/assessment-engine-v1.js","assets/javascripts/knowledge-ui-v1.js"]){
    const rx=new RegExp('(src="[^"]*'+asset.replaceAll(".","\\.")+')(?:\\?v=[a-f0-9]{16})?"',"g");
    const count=[...output.matchAll(rx)].length;
    assert(count<=1,"Duplicate THCS presentation asset "+p+" "+asset);
    if(count)output=output.replace(rx,(_,prefix)=>prefix+'?v='+version(asset)+'"');
   }
  }
  if(lower&&(process.env.SLM_THCS_CD_GOLDEN_PILOT??"1")==="1"){
   output=formatLowerPaper(output,publicPath,assert);
   output=formatLowerPaperEntry(output,publicPath,assert,file);
  }
  if(lower)output=formatLowerSupport(output,publicPath,assert);
  fs.writeFileSync(p,output,"utf8");if(lower)r3LowerPages++;else r3Pages++;
 }
}
applyR3(target);
assert(r3Pages>=150,"Unexpected THPT native page coverage");
// Apply the same R3 layer to the actual THCS SGK routes and library/guide.
// Retain the root selector and study-scene home; add approved learner support routes.
const lowerSgk=/^hoc-theo-lop\/(?:index\.html|lop-[6-9]\/chuong-[ivx]+\/(?:index\.html|(?:bai-\d+|luyen-tap|tu-luan|tu-kiem-tra-chuong)\/index\.html))$/;
applyR3(path.join(main,"hoc-theo-lop"),true,p=>lowerSgk.test(p));
applyR3(path.join(main,"luyen-tap"),true,p=>/^luyen-tap\/(?:index\.html|tu-luan\/index\.html|bai-mau-tieu-bieu\/index\.html)$/.test(p));
applyR3(path.join(main,"huong-dan"),true);
applyR3(path.join(main,"ai"),true);
applyR3(path.join(main,"roadmap"),true,p=>p==="roadmap/index.html");
for(const route of ["ban-do-ky-nang","tien-do-hoc-tap"])applyR3(path.join(main,route),true,p=>p===route+"/index.html");
const anchorSources=new Set(["004","006","007","008","009","010","011"].map(n=>"kien-thuc/25-tong-hop-on-thi-10/anchor-25-"+n+"/index.html"));
anchorSources.add("kien-thuc/25-tong-hop-on-thi-10/bai-toan-kinh-dien/index.html");
const anchorSeen=new Set();
applyR3(path.join(main,"kien-thuc","25-tong-hop-on-thi-10"),true,p=>{if(!anchorSources.has(p))return false;anchorSeen.add(p);return true;});
assert.equal(anchorSeen.size,anchorSources.size,"All canonical A25 native source routes");
applyR3(path.join(main,"kien-thuc"),true,p=>p==="kien-thuc/index.html");
 // The same native R3 shell on the 25 canonical Topic Practice and END
 // pages; never apply it to retired previews, Core routes or exam subpages.
 if((process.env.SLM_THCS_CD_GOLDEN_PILOT??"1")==="1"){
  const expected=new Set(["01-ban-do-chuong-trinh","02-so-va-phep-tinh","03-ti-le-ti-le-thuc","04-bieu-thuc-dai-so","05-7-hang-dang-thuc","06-phan-tich-da-thuc","07-phan-thuc-dai-so","08-phuong-trinh-bat-phuong-trinh","09-he-phuong-trinh","10-ham-so-do-thi","11-can-thuc","12-phuong-trinh-bac-hai-viete","13-goc-va-duong-thang","14-tam-giac","15-duong-dong-quy","16-tu-giac","17-thales-dong-dang","18-he-thuc-luong","19-duong-tron","20-hinh-hoc-tong-hop","21-thong-ke","22-dai-luong-dac-trung","23-xac-suat","24-bai-toan-thuc-te","25-tong-hop-on-thi-10"]);
  const seen=new Set(),knowledgePilot=expected;
  const seenKnowledge=new Set();
  applyR3(path.join(main,"kien-thuc"),true,p=>{
   const lesson=p.match(/^kien-thuc\/([^/]+)\/index\.html$/);
   if(lesson&&knowledgePilot.has(lesson[1])){
    assert(file(p).includes('data-thcs-cd-golden-start="'+lesson[1].slice(0,2)+'"'),"Missing Golden Knowledge marker "+p);
    seenKnowledge.add(p);return true;
   }
   const match=p.match(/^kien-thuc\/([^/]+)\/(bai-tap|tu-kiem-tra|tu-luan)\/index\.html$/);
   if(!match||!expected.has(match[1]))return false;
   assert(file(p).includes('data-thcs-cd-golden-page="'+match[1].slice(0,2)+':'+match[2]+'"'),"Missing Golden Topic route marker "+p);
   seen.add(p);return true;
  });
  assert.equal([...seen].filter(p=>!p.endsWith("/tu-luan/index.html")).length,50,"Golden Topic Practice/END coverage");
  assert.equal([...seen].filter(p=>p.endsWith("/tu-luan/index.html")).length,25,"Golden Written coverage");
  assert.equal(seenKnowledge.size,knowledgePilot.size,"Golden Knowledge coverage");
  // The four retained supplemental paper checks share the canonical END skin.
  const supplementalPaper=new Set(["kien-thuc/02-so-va-phep-tinh/tu-kiem-tra-tu-luan/index.html","kien-thuc/03-ti-le-ti-le-thuc/tu-kiem-tra-tu-luan/index.html","kien-thuc/21-thong-ke/tu-kiem-tra-tu-luan/index.html","kien-thuc/23-xac-suat/tu-kiem-tra-tu-luan/index.html"]);
  const seenPaper=new Set();
  applyR3(path.join(main,"kien-thuc"),true,p=>{
   if(!supplementalPaper.has(p))return false;
   const html=file(p);
   assert(html.includes('data-slm-paper-final="1"')&&html.includes("data-slm-paper-final-submit")&&html.includes("<template data-slm-paper-final-content>"),"Missing retained paper contract "+p);
   seenPaper.add(p);return true;
  });
  assert.equal(seenPaper.size,supplementalPaper.size,"Retained paper UI coverage");
 }

console.log("R3 native THCS presentation: "+r3LowerPages+" pages");
console.log("PASS R3 first paint: "+r3Pages+" native THPT pages; "+r3Standalone+" standalone HTML pages unchanged; versioned JS/CSS "+r3Versions.join(" "));
// End R3 first paint.
// BEGIN WRITTEN LIBRARY UI: use actual Core declarations, only in library HTML.
const coreCSS=fs.readFileSync(path.join(main,"assets/stylesheets/thpt-r4-preview.css"),"utf8");
const coreScope=".thpt-r4-reviewed-formative-card .thpt-r4-formative-actions";
const libScope=".md-typeset .thpt-r4-written-card .slm-written-actions";
const coreRules=coreCSS.slice(coreCSS.indexOf("/* DELTA_A_UI: equal-height centered controls"),coreCSS.indexOf("/* Canonical public FORMATIVE interactions only."));
assert(coreRules.includes(coreScope)&&coreRules.includes("height:42px"),"Core disclosure design not found");
const libCSS=coreRules.replaceAll(coreScope,libScope).replaceAll(".thpt-r4-formative-reveal",".slm-written-reveal")+"\nSCOPE{font-size:inherit}\nSCOPE>details{font-size:inherit;box-shadow:none!important;overflow:visible;background:transparent!important;border:0!important;margin:0!important;padding:0!important}\nSCOPE>details>summary{font-family:inherit;box-shadow:none!important;background:var(--md-code-bg-color)!important;border:1px solid var(--md-default-fg-color--lightest)!important;margin:0!important;padding:0 12px!important}\nSCOPE>details>summary::before,SCOPE>details>summary::after{content:none!important;display:none!important}\nSCOPE>details>summary::marker{content:\"\"}\nSCOPE>details>.slm-written-reveal{box-sizing:border-box;min-width:0;max-width:100%;font-size:inherit;line-height:1.6;white-space:normal;overflow-wrap:anywhere;overflow-x:auto}\nSCOPE .slm-written-reveal :is(p,ul,ol,li,table,thead,tbody,tr,th,td,strong,em){font-size:inherit}\nSCOPE .slm-written-reveal>:first-child{margin-top:0}\nSCOPE .slm-written-reveal>:last-child{margin-bottom:0}\nSCOPE .slm-written-reveal table{max-width:100%;white-space:normal}\nSCOPE .slm-written-reveal :is(th,td){padding:.55rem .75rem;vertical-align:top}\n@media(max-width:480px){SCOPE>details>summary{padding:0 9px!important}}\n".replaceAll("SCOPE",libScope);
let libPages=0,libCards=0,libControls=0;
function formatWrittenLibrary(dir){
 for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
  const p=path.join(dir,entry.name);
  if(entry.isDirectory()){formatWrittenLibrary(p);continue}
  if(!entry.isFile()||!p.endsWith(".html"))continue;
  const original=fs.readFileSync(p,"utf8");
  let cards=0,controls=0;
  let output=original.replace(/<section\b(?=[^>]*\bclass="thpt-r4-written-card")[^>]*>[\s\S]*?<\/section>/g,card=>{
   const disclosures=[...card.matchAll(/<details><summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)];
   if(!disclosures.length)return card;
   const first=disclosures[0].index,last=disclosures.at(-1),end=last.index+last[0].length;
   let block=card.slice(first,end);
   const residue=block.replace(/<details><summary>[\s\S]*?<\/summary>[\s\S]*?<\/details>/g,"").trim();
   assert(!residue,"Unexpected interleaved content in library disclosure "+p);
   block=block.replace(/<details><summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g,(_,label,body)=>{
    assert(/rubric|^Gợi ý/i.test(label),"Unexpected disclosure label "+label);
    const name=/rubric/i.test(label)?"Lời giải và rubic":"Gợi ý";
    controls++;
    return '<details><summary>'+name+'</summary><div class="slm-written-reveal">'+body+'</div></details>';
   });
   cards++;
   return card.slice(0,first)+'<div class="slm-written-actions">'+block+'</div>'+card.slice(end);
  });
  if(!cards)continue;
  assert(original.split("</head>").length===2,"Missing head "+p);
  output=output.replace("</head>",'<style id="slm-written-library-ui">'+libCSS+'</style></head>');
  fs.writeFileSync(p,output,"utf8");libPages++;libCards+=cards;libControls+=controls;
 }
}
formatWrittenLibrary(path.join(target,"thu-vien"));
assert(libPages>=15&&libCards>=50&&libControls>=libCards,"Written library scope incomplete");
console.log("PASS WRITTEN LIBRARY UI: "+libPages+" pages, "+libCards+" cards, "+libControls+" controls; Core button design reused.");
// END WRITTEN LIBRARY UI
// Canonical bank UI must load matching assets after publication, even when
// the browser still has an earlier version cached. Only active CĐ01 routes.
const bankAssets=["assets/javascripts/thpt-topic01-release-tabs-v1.js","assets/stylesheets/thpt-topic01-release-v1.css"];
const bankRoutes=Array.from({length:22},(_,i)=>String(i+1).padStart(2,"0")).flatMap(n=>["kien-thuc","luyen-tap","tu-kiem-tra"].map(part=>"chuyen-de/cd"+n+"/"+part)).concat("tien-do");
const assetVersion=p=>crypto.createHash("sha256").update(fs.readFileSync(path.join(main,p))).digest("hex").slice(0,16);
for(const route of bankRoutes){
 const p=path.join(target,route,"index.html");
 let output=fs.readFileSync(p,"utf8");
 const m=route.match(/^chuyen-de\/cd(\d{2})\//),n=m?Number(m[1]):1;
 assert(output.includes('id="'+(n===1?"slm-cd01-public-bank":"slm-topic-public-bank")+'"'),"Missing active canonical bank route "+route);
 const wave=n<2?0:n<=5?1:n<=11?2:n<=15?3:n<=18?4:5;
 const assets=wave?bankAssets.concat("assets/javascripts/thpt-topic-w"+wave+"-golden-v1.js"):bankAssets;
 for(const asset of assets){
  const attr=asset.endsWith(".js")?"src":"href",version=assetVersion(asset);
  const rx=new RegExp('('+attr+'="[^"]*'+asset.replaceAll(".","\\.")+')(?:\\?v=[a-f0-9]{16})?"',"g");
  assert.equal([...output.matchAll(rx)].length,1,"Missing or duplicate bank asset "+route+" "+asset);
  output=output.replace(rx,(_,prefix)=>prefix+'?v='+version+'"');
  assert(output.includes(asset+'?v='+version),"Bank asset version missing "+route);
 }
 fs.writeFileSync(p,output,"utf8");
}
console.log("PASS bank asset cache version: "+bankRoutes.length+" routes");
// R3 written index is a read-only navigation projection of actual assembled
// consumers. No copy of exercise bodies, answers, keys or canonical IDs.
// Library navigation metadata derived from the existing public routes and signed
// reference bank; no duplicate exercise body or assessment payload.
function sourceRoleIndex(sources) {
 const roles=new Map();
 const walk=o=>{
  if(!o||typeof o!=="object")return;
  if(typeof o.item_id==="string"&&(o.stem||o.prompt)){
   if(/^CLIENT_SELF_CHECK|SELF_CHECK|RD1/.test(o.role||"")||/SELF_CHECK|RD1/.test(o.placement||""))roles.set(o.item_id,"protected");
   else if((o.anchor_tag===true||o.role==="ANCHOR_TAG")&&roles.get(o.item_id)!=="protected")roles.set(o.item_id,"anchor");
   return;
  }
  Object.values(o).forEach(walk);
 };
 sources.forEach(walk);return roles;
}
function projectLibraryGroup(html,raw,route,kind,number,title,refs,roles) {
 const fail=m=>{throw Error("THPT library "+route+": "+m)};
 const legacyRoute=route.startsWith("thu-vien/tu-luan"),topic=kind==="Chuyên đề";
 const cards=new Map();
 for(const m of html.matchAll(/<section\b[^>]*class="thpt-r4-written-card"[^>]*>/g)){
  const tag=m[0],id=tag.match(/data-thpt-written-canonical="([^"]+)"/)?.[1],hash=tag.match(/ id="([^"]+)"/)?.[1],role=tag.match(/data-thpt-kind="([^"]+)"/)?.[1];
  if(!id||!hash||cards.has(id))fail("invalid legacy identity");
  const heading=html.slice(m.index+tag.length).split("</section>",1)[0].match(/<h2[^>]*>([\s\S]*?)<\/h2>/)?.[1]?.replace(/<[^>]*>/g,"").trim();
  cards.set(id,{hash,role,title:heading});
 }
 const result=[],seen=new Set(),base="../../"+route+"/";
 const add=(q,p)=>{
  if(!q||q.exercise_type!=="WRITTEN"||seen.has(q.item_id))return;
  seen.add(q.item_id);
  if(roles.get(q.item_id)==="protected")return;
  const ref=refs.get(q.item_id);
  if(!ref||ref.content_version!==q.content_version||q.auto_grade!==false||!q.stem||!q.worked_solution)fail("source/version mismatch "+q.item_id);
  const card=cards.get(q.item_id);
  if(legacyRoute&&!card)fail("missing legacy target "+q.item_id);
  const anchor=card?.role==="anchor"||roles.get(q.item_id)==="anchor";
  // G12 supplementary Written groups retain their native public practice
  // destination. Their existing practice controllers do not consume ?item.
  // A selected example must still resolve to an individual record (gate below).
  const groupTarget=route==="sgk/lop-12/bo-sung/luyen-tap-trai-nghiem"||route==="sgk/lop-12/on-tap-cuoi-nam/luyen-tap";
  const href=card?base+"#"+card.hash:route.startsWith("sgk/lop-11/bo-sung/")?base+"#"+q.item_id.toLowerCase().replace(/[^a-z0-9-]/g,"-"):groupTarget?base:base+"?item="+encodeURIComponent(q.item_id);
  result.push({id:q.item_id,version:q.content_version,role:anchor?"anchor":"written",href,title:card?.title||(p?.group_title||title)+" · Bài tự luận "+(p?.order||q.order||result.length+1)});
 };
 for(const [key,ps] of Object.entries(raw.placements||{})){
  if(!(topic?key.endsWith(":PRACTICE"):key.endsWith(":WRITTEN")))continue;
  for(const p of ps)add(raw.items[p.item_id],p);
 }
 if(!topic)for(const q of Object.values(raw.written_records||{})){
  if(q.collection?.endsWith(":WRITTEN")&&!/SELF_CHECK|RD1|END/.test(q.collection))add(q,null);
 }
 if(route==="thu-vien/tu-luan"){
  const demos=[["HPT-WRI-DEMO-01","tu-luan-thuong-demo"],["HPT-WRI-DEMO-ANCHOR-01","bai-mo-neo-demo"]];
  for(const [id,hash] of demos){
   const card=cards.get(id);
   if(!card||card.hash!==hash||refs.has(id))fail("legacy demo boundary "+id);
   if(!["normal","anchor"].includes(card.role))fail("unclassified legacy demo "+id);
   result.push({id,version:null,role:card.role==="anchor"?"anchor":"written",href:base+"#"+hash,title:card.title||id,legacy:true});
  }
 }
 if(!result.length)fail("empty group");
 return {route:base,kind,number,title,items:result};
}

const libraryRefs=new Map(JSON.parse(fs.readFileSync(path.join(root,"prototypes/thpt/shared-items/exercise-bank/written-references.json"),"utf8")).map(q=>[q.item_id,q]));
const librarySourcePaths=[...new Set([...libraryRefs.values()].map(q=>q.existing_library_projection?.path).filter(p=>/^docs\/assets\/data\/thpt-.*-public-r\d+\.json$/.test(p||"")))];
const libraryRoles=sourceRoleIndex(librarySourcePaths.map(p=>JSON.parse(fs.readFileSync(path.join(root,p),"utf8"))));
const libraryGroups=[];
const librarySeen=new Set();
function addLibraryGroup(route,kind,number,title){
 const html=fs.readFileSync(path.join(target,route,"index.html"),"utf8"),raw=publicPayload(html);
 if(!raw)throw Error("Library missing public source "+route);
 let libraryPayload=raw;
 if(["R5_EXP","R5_YEAR"].includes(raw.chapter)){
  const candidates=fs.readdirSync(process.env.SLM_R5_LEGACY_LIBRARY).filter(f=>/^sgk-g1[12]-.*-candidate\.json$/.test(f));
  const matches=candidates.map(f=>JSON.parse(fs.readFileSync(path.join(process.env.SLM_R5_LEGACY_LIBRARY,f),"utf8")))
    .filter(b=>b.source_route===raw.source_route&&b.grade===raw.grade&&"R5_"+b.chapter.split("_").at(-1)===raw.chapter);
  assert.equal(matches.length,1,route+" prior library source");
  libraryPayload=matches[0];
 }
 const group=projectLibraryGroup(html,libraryPayload,route,kind,number,title,libraryRefs,libraryRoles);
 const namespace=kind==="Chuyên đề"?route.split("/")[1]:kind;
 group.items=group.items.filter(q=>{
  const key=namespace+":"+q.id;if(librarySeen.has(key))return false;librarySeen.add(key);return true;
 });
 if(group.items.length)libraryGroups.push(group);
}
// C3: same accepted pilot projection, now all released chapter routes.
// Only metadata is derived. No copied answer/solution payload.
const lowerSkillLabels={"tap-hop":"Tập hợp","nhan-chia-so-tu-nhien":"Nhân và chia số tự nhiên","thu-tu-phep-tinh":"Thứ tự thực hiện phép tính","uoc-chung-ucln":"Ước chung và ƯCLN","boi-chung-bcnn":"Bội chung và BCNN","quy-tac-dau-ngoac":"Quy tắc dấu ngoặc","uoc-boi-so-nguyen":"Ước và bội của số nguyên","nhan-biet-tam-giac-deu":"Nhận biết tam giác đều","nhan-biet-tu-giac-dac-biet":"Nhận biết tứ giác đặc biệt","do-luong-thuc-te":"Đo lường thực tế","truc-doi-xung":"Trục đối xứng","tam-doi-xung":"Tâm đối xứng","cong-tru-phan-so":"Cộng, trừ phân số","nhan-chia-phan-so":"Nhân, chia phân số","tim-so-khi-biet-gia-tri-phan-so":"Tìm số khi biết giá trị phân số","phep-tinh-so-thap-phan":"Phép tính với số thập phân","uoc-luong":"Ước lượng","bai-toan-phan-tram":"Bài toán phần trăm","diem-thuoc-duong":"Điểm và đường thẳng","doan-thang-do-dai":"Đoạn thẳng và độ dài","trung-diem":"Trung điểm","khai-niem-goc":"Nhận biết góc","do-goc":"Số đo góc","thu-thap-du-lieu":"Thu thập dữ liệu","bieu-do-tranh":"Biểu đồ tranh","doc-bieu-do-cot":"Đọc biểu đồ cột","doc-bieu-do-cot-kep":"Đọc biểu đồ cột kép","xac-suat-thuc-nghiem":"Xác suất thực nghiệm","so-huu-ti-thap-phan":"Số hữu tỉ và số thập phân","phep-tinh-so-huu-ti":"Phép tính số hữu tỉ","luy-thua":"Lũy thừa","can-bac-hai-so-hoc":"Căn bậc hai số học","so-vo-ti":"Số vô tỉ","goc-phu-bu":"Góc phụ, góc bù","goc-so-le-trong":"Góc so le trong","tinh-chat-song-song":"Tính chất đường thẳng song song","gia-thiet-ket-luan":"Giả thiết và kết luận","tong-goc-tam-giac":"Tổng các góc của tam giác","bang-nhau-ccc":"Tam giác bằng nhau c.c.c","bang-nhau-cgc":"Tam giác bằng nhau c.g.c","bang-nhau-tam-giac-vuong":"Tam giác vuông bằng nhau","tam-giac-can":"Tam giác cân","tinh-chat-duong-trung-truc":"Tính chất đường trung trực","bieu-do-quat-tron":"Biểu đồ hình quạt tròn","doc-bieu-do-doan-thang":"Đọc biểu đồ đoạn thẳng","ti-le-thuc":"Tỉ lệ thức","day-ti-so-bang-nhau":"Dãy tỉ số bằng nhau","ti-le-thuan":"Đại lượng tỉ lệ thuận","ti-le-nghich":"Đại lượng tỉ lệ nghịch","tinh-gia-tri-bieu-thuc":"Tính giá trị biểu thức","thu-gon-da-thuc":"Thu gọn đa thức","cong-tru-da-thuc":"Cộng và trừ đa thức","nhan-bieu-thuc":"Nhân biểu thức","chia-da-thuc-mot-bien":"Chia đa thức một biến","bien-co":"Biến cố","xac-suat-co-dien":"Tính xác suất","so-sanh-canh-goc":"Quan hệ giữa cạnh và góc","duong-vuong-goc-duong-xien":"Đường vuông góc và đường xiên","bat-dang-thuc-tam-giac":"Bất đẳng thức tam giác","ti-so-trong-tam":"Tỉ số đoạn thẳng qua trọng tâm","nhan-biet-trung-truc":"Nhận biết đường trung trực","tam-ngoai-tiep":"Tâm đường tròn ngoại tiếp","dien-tich-xung-quanh-hop-chu-nhat":"Diện tích xung quanh hình hộp chữ nhật","nhan-biet-hinh-hop-lap-phuong":"Nhận biết hình hộp, hình lập phương","dien-tich-xung-quanh-lang-tru":"Diện tích xung quanh lăng trụ","nhan-biet-lang-tru-dung":"Nhận biết lăng trụ đứng","he-so-bac":"Hệ số và bậc","chia-da-thuc-cho-don-thuc":"Chia đa thức cho đơn thức","binh-phuong-hoan-chinh":"Bình phương hoàn chỉnh","lap-phuong-tong":"Lập phương của tổng","tong-hai-lap-phuong":"Tổng hai lập phương","nhom-hang-tu":"Nhóm hạng tử","phoi-hop-phuong-phap":"Phối hợp phương pháp phân tích nhân tử","tong-goc-tu-giac":"Tổng các góc của tứ giác","hinh-thang":"Hình thang cân","hbh-dau-hieu":"Dấu hiệu hình bình hành","hcn-dau-hieu":"Dấu hiệu hình chữ nhật","hthoi-dau-hieu":"Hình thoi và hình vuông","thales-thuan":"Định lí Thalès","duong-trung-binh":"Đường trung bình","tinh-chat-duong-phan-giac":"Tính chất đường phân giác","chon-bieu-do":"Chọn biểu đồ","nhan-xet-du-lieu":"Nhận xét dữ liệu","dieu-kien-xac-dinh":"Điều kiện xác định","rut-gon-phan-thuc":"Rút gọn phân thức","quy-dong-mau-thuc":"Quy đồng mẫu thức","cong-tru-phan-thuc":"Cộng và trừ phân thức","chia-phan-thuc":"Chia phân thức","bien-doi-pt-nhieu-buoc":"Biến đổi phương trình nhiều bước","lap-phuong-trinh":"Lập phương trình","bang-gia-tri":"Bảng giá trị","ve-do-thi-ham-bac-nhat":"Vẽ đồ thị hàm số bậc nhất","vi-tri-hai-duong-thang":"Vị trí hai đường thẳng","he-so-goc":"Hệ số góc","ket-qua-thuan-loi":"Kết quả thuận lợi","kiem-tra-xac-suat":"Kiểm tra xác suất","tinh-do-dai-dong-dang":"Tính độ dài bằng đồng dạng","dong-dang-cgc":"Tam giác đồng dạng c.g.c","pythagore":"Định lí Pythagore","hinh-dong-dang":"Hình đồng dạng","the-tich-hinh-chop":"Thể tích hình chóp","dien-tich-xung-quanh-hinh-chop":"Diện tích xung quanh hình chóp","nghiem-pt-hai-an":"Nghiệm của phương trình hai ẩn","giai-he-cong":"Giải hệ bằng cộng đại số","so-nghiem-he":"Số nghiệm của hệ phương trình","chuyen-dong-he":"Bài toán chuyển động","nang-suat-he":"Bài toán năng suất","doi-chieu-nghiem":"Đối chiếu nghiệm","pt-tich":"Phương trình tích","tinh-chat-thu-tu-phep-cong":"Tính chất thứ tự và phép cộng","bat-dang-thuc":"Bất đẳng thức","doi-chieu-bpt":"Đối chiếu nghiệm bất phương trình","bpt-bac-nhat":"Bất phương trình bậc nhất","can-binh-phuong":"Căn bậc hai của bình phương","nhan-chia-can":"Nhân và chia căn thức","truc-can-lien-hop":"Trục căn thức bằng liên hợp","can-dong-dang":"Căn thức đồng dạng","can-bac-ba":"Căn bậc ba","tan":"Tỉ số tang","cot":"Tỉ số côtang","tim-canh-luong-giac":"Tìm cạnh bằng tỉ số lượng giác","chieu-cao-khoang-cach":"Tính chiều cao và khoảng cách","day-va-tam":"Dây và tâm đường tròn","dien-tich-quat-tron":"Diện tích hình quạt tròn","dien-tich-vanh-khuyen":"Diện tích hình vành khuyên","vi-tri-tuong-doi-duong-thang-duong-tron":"Vị trí đường thẳng và đường tròn","vi-tri-tuong-doi-hai-duong-tron":"Vị trí hai đường tròn","diem-thuoc-parabol":"Điểm thuộc parabol","giai-pt-bac-hai":"Giải phương trình bậc hai","bieu-thuc-doi-xung":"Biểu thức đối xứng của nghiệm","lap-pt-tu-nghiem":"Lập phương trình từ nghiệm","bang-tan-so":"Bảng tần số","bieu-do-tan-so":"Biểu đồ tần số","bieu-do-tan-so-tuong-doi":"Biểu đồ tần số tương đối","tan-suat":"Tần suất","bang-tan-so-ghep-nhom":"Bảng tần số ghép nhóm","du-lieu-ghep-nhom":"Dữ liệu ghép nhóm","khong-gian-mau":"Không gian mẫu","goc-noi-tiep":"Góc nội tiếp","duong-tron-noi-tiep-tam-giac":"Đường tròn nội tiếp tam giác","dau-hieu-noi-tiep":"Dấu hiệu nội tiếp","tu-giac-noi-tiep":"Tứ giác nội tiếp","da-giac-deu":"Đa giác đều","dien-tich-xung-quanh-hinh-tru":"Diện tích xung quanh hình trụ","the-tich-hinh-non":"Thể tích hình nón","the-tich-hinh-tru":"Thể tích hình trụ","nhan-biet-hinh-cau":"Nhận biết hình cầu","the-tich-hinh-cau":"Thể tích hình cầu"};
const lowerRomans=["I","II","III","IV","V","VI","VII","VIII","IX","X"];
function lowerStable(value){
 if(Array.isArray(value))return "["+value.map(lowerStable).join(",")+"]";
 if(value&&typeof value==="object")return "{"+Object.keys(value).sort().map(k=>JSON.stringify(k)+":"+lowerStable(value[k])).join(",")+"}";
 return JSON.stringify(value);
}
function lowerTopicFor(grade,chapter,lesson){
 const fail=msg=>{throw Error("THCS_LIBRARY_MAPPING "+msg)};
 if(grade<=8){
  const matches=chapter.lessons.filter(row=>{
   const ranges=row.lessons.replace(/^Bài /u,"").split(/,\s*/u);
   return ranges.map(range=>{
    const m=/^(\d+)(?:[-–](\d+))?$/u.exec(range);
    if(!m)fail("unrecognized lesson range "+row.lessons);
    return lesson>=Number(m[1])&&lesson<=Number(m[2]||m[1]);
   }).some(Boolean);
  });
  if(matches.length!==1)fail("lesson "+grade+"/"+chapter.chapter+"/"+lesson);
  const primary=matches[0].roadmap.filter(x=>x.relation==="PRIMARY");
  if(primary.length!==1)fail("primary "+grade+"/"+lesson);
  return primary[0].topic_id.slice(0,2);
 }
 // C1 reviewed G9 multi-topic navigation: context CT24 is not placement.
 const primary=chapter.roadmap.length===1?chapter.roadmap[0].slice(0,2):
  ({1:"09",4:"18",6:lesson===18?"10":"12",10:"20"})[chapter.chapter];
 if(!primary||!chapter.roadmap.some(x=>x.startsWith(primary+"-")))fail("G9 chapter "+chapter.chapter);
 return primary;
}
function projectLowerLibrary(chapters,legacy,anchors,digest,exists,topicRoutes){
 const check=(ok,msg)=>{if(!ok)throw Error("THCS_LIBRARY "+msg)};
 const records=new Map(),groups=[],topicGroups=new Map();
 const r2=require("./thcs-written-r2-approved.json"),r2ById=new Map(r2.entries.map(e=>[e.id,e]));
 const r2Count=r2.entries.length,r2Extra=r2.entries.reduce((n,e)=>n+e.topics.length-1,0);
 const topics=new Map(legacy.exercises.map(x=>[x.topic_id.slice(2),x.topic_title]));
 topics.set("25","Tổng hợp và ôn thi vào lớp 10");
 for(let n=1;n<=25;n++){const number=String(n).padStart(2,"0");topicGroups.set(number,{kind:"Chuyên đề",number,title:topics.get(number)||"Chuyên đề "+number,items:[]});}
 const safeId=id=>typeof id==="string"&&/^[A-Z0-9-]+$/.test(id);
 const register=q=>{check(safeId(q.id)&&!records.has(q.id),"duplicate/invalid "+q.id);records.set(q.id,q);return q};
 const addTopic=(number,q)=>{
  const g=topicGroups.get(number);check(g&&!g.items.some(x=>x.id===q.id),"duplicate/invalid topic "+q.id);g.items.push(q);
 };
 const asset=p=>{if(p){const route=p.replace(/^(?:\.\.\/)+/,"");check(route.startsWith("assets/")&&!route.includes("..")&&exists(route),"missing asset "+route)}};
 const destination=href=>{const route=href.replace(/^\.\.\/\.\.\//,"").split(/[?#]/)[0];check(!route.includes("..")&&exists(route+"index.html"),"missing destination "+href)};
 const primaryCounts={};
 for(const ch of chapters){
  const {grade,roman,title,raw,chapter,canonical,placements}=ch;
  const collection="SGK:G"+grade+":CH"+roman+":WRITTEN";
  const route="../../hoc-theo-lop/lop-"+grade+"/chuong-"+roman.toLowerCase()+"/tu-luan/";
  const g={kind:"SGK · Toán "+grade,number:roman,title,route,items:[]};
  check(raw?.status==="SGK_PUBLIC_BANK"&&raw.schema==="slm-thpt-shared-exercise-projection-v1"&&raw.grade===grade&&raw.chapter==="CH"+roman&&Object.keys(raw.placements||{}).length===1&&Array.isArray(raw.placements[collection]),"chapter "+collection);
  const canon=new Map(canonical.filter(q=>q.exercise_type==="WRITTEN").map(q=>[q.item_id,q]));
  const declared=placements.filter(p=>p.role==="SGK_WRITTEN");
  check(canon.size===declared.length&&declared.length===raw.placements[collection].length&&Object.keys(raw.items).length===canon.size,"source coverage "+collection);
  for(const p of raw.placements[collection]){
   const q=raw.items[p.item_id],original=canon.get(p.item_id),sourcePlacement=declared.find(s=>s.item_id===p.item_id);
   check(p.role==="SGK_WRITTEN"&&p.collection===collection&&q?.item_id===p.item_id&&q.exercise_type==="WRITTEN"&&q.interaction?.auto_grade===false&&q.interaction.type==="SELF_COMPARE"&&q.content_version&&q.stem&&q.worked_solution&&q.rubric?.length,"non-public Written "+p.item_id);
   check(original&&lowerStable(q)===lowerStable(original)&&sourcePlacement?.skill_id===p.skill_id,"source/placement drift "+p.item_id);
   check(Number.isInteger(p.remediation_lesson)&&raw.lesson_numbers.includes(p.remediation_lesson)&&Number(sourcePlacement.collection.match(/:B(\d+):WRITTEN$/)?.[1])===p.remediation_lesson,"lesson "+p.item_id);
   check(q.rubric.reduce((n,x)=>n+Number(x.points),0)===q.rubric_total,"rubric "+q.item_id);
   check(lowerSkillLabels[p.skill_id],"unlabelled native skill "+p.skill_id);
   const topic=lowerTopicFor(grade,chapter,p.remediation_lesson);
   const row=register({id:q.item_id,version:q.content_version,digest:digest(lowerStable(q)),role:"written",model:false,origin:"sgk",href:route+"?pilotItem="+q.item_id+"#"+q.item_id.toLowerCase(),title:"Bài "+p.remediation_lesson+" · Tự luận "+p.order,groupKey:"sgk:"+p.skill_id,groupTitle:lowerSkillLabels[p.skill_id],difficulty:q.difficulty,primaryTopic:topic});
   destination(row.href);g.items.push(row);addTopic(topic,row);primaryCounts[topic]=(primaryCounts[topic]||0)+1;
  }
  check(g.items.length>0,"empty chapter");groups.push(g);
 }
 let placementEntries=0,placedIds=0;
 for(const x of legacy.exercises){
  check(x.academic_review?.status==="APPROVED"&&(x.exercise_kind==="anchor"||x.exercise_kind==="standard"),"legacy role "+x.exercise_id);
  const r2Item=r2ById.has(x.exercise_id),cent=v=>{const m=/^(\d+)(?:\.(\d{1,2}))?$/.exec(String(v));check(m,"invalid rubric decimal "+x.exercise_id);return Number(m[1])*100+Number((m[2]||"").padEnd(2,"0"));};
  check(x.problem_markdown&&x.rubric?.length&&x.problem_type_title&&(r2Item?x.rubric.reduce((n,p)=>n+cent(p.points),0)===cent(x.rubric_total):x.rubric.reduce((n,p)=>n+Number(p.points),0)===x.rubric_total)&&(x.full_solution_markdown||x.solution_steps?.length),"legacy source "+x.exercise_id);
  asset(x.figure_uri);
  const supplemental=r2ById.get(x.exercise_id);
  if(supplemental){
   check(x.exercise_kind==="standard"&&!x.gates_core&&!x.auto_readiness_credit&&x.topic_id===supplemental.topics[0]&&lowerStable(x.related_topic_ids)===lowerStable(supplemental.topics.slice(1)),"R2 role/topic "+x.exercise_id);
   asset(x.solution_figure_uri);
  }else check(!x.related_topic_ids?.length,"unregistered secondary Written placement "+x.exercise_id);
  const topicRoute=topicRoutes.get(x.topic_id.slice(2));check(topicRoute,"missing topic route "+x.topic_id);
  const row=register({id:x.exercise_id,version:legacy.schema_version,versionScope:"catalog",digest:digest(lowerStable(x)),origin:"legacy",role:x.exercise_kind==="anchor"?"anchor":"written",model:x.exercise_kind==="anchor",href:"../../"+topicRoute+"#"+x.exercise_id.toLowerCase(),title:x.title,groupKey:x.problem_type_id,groupTitle:x.problem_type_title,difficulty:x.level,primaryTopic:x.topic_id.slice(2),legacyPlacements:x.kntt_placements||[]});
  if(supplemental)row.relatedTopics=supplemental.topics.slice(1).map(t=>t.slice(2));
  destination(row.href);addTopic(x.topic_id.slice(2),row);
  for(const t of row.relatedTopics||[])addTopic(t,row);
  if(x.kntt_placements?.length)placedIds++;
  for(const p of x.kntt_placements||[]){
   const ch=chapters.find(c=>c.grade===p.grade&&lowerRomans[p.chapter-1]===c.roman);
   check(ch&&(["CORE_BASE","CORE_APPLY"].includes(x.level)||supplemental&&x.level==="ENTRANCE10"&&x.learning_layer==="Entrance10"),"unverified grade placement "+x.exercise_id);
   if(supplemental)check(p.grade===supplemental.grade&&p.chapter===supplemental.chapter&&p.lesson==="Bài "+supplemental.lesson_refs.join(", "),"R2 SGK placement "+x.exercise_id);
   placementEntries++;
   const g=groups.find(g=>g.kind==="SGK · Toán "+ch.grade&&g.number===ch.roman);
   // One card/ID within chapter even if two reviewed lesson placements.
   if(!g.items.some(q=>q.id===row.id))g.items.push(row);
  }
 }
 const anchorTopic=anchors.source_topic?.match(/^(\d{2})-[a-z0-9-]+$/)?.[1];
 check(anchorTopic==="25"&&topicRoutes.get(anchorTopic)==="kien-thuc/"+anchors.source_topic+"/bai-tap/","anchor catalog topic boundary");
 const anchorBase="../../kien-thuc/"+anchors.source_topic+"/";
 for(const x of anchors.anchors){
  check(x.publication_status==="published"&&x.learning_layer==="Entrance10"&&["full_solution_with_variants","overview_pending_deep_solution"].includes(x.content_depth),"anchor boundary "+x.id);
  const uri=x.deep_dive_uri||x.source_uri;
  check(typeof uri==="string"&&/^(?:anchor-25-\d+\/|bai-toan-kinh-dien\/#anchor-25-\d+)$/.test(uri),"anchor URI "+x.id);
  for(const p of x.figure_uris||[])asset(p);
  if(x.source_uri)destination(anchorBase+x.source_uri);
  if(x.deep_dive_uri)destination(anchorBase+x.deep_dive_uri);
  check(Array.isArray(x.topic_ids)&&x.topic_ids.length>0&&new Set(x.topic_ids).size===x.topic_ids.length&&x.topic_ids.every(id=>/^CT\d{2}$/.test(id)&&topicGroups.has(id.slice(2))&&id!=="CT25"),"anchor related topics "+x.id);
  const row=register({id:x.id,version:anchors.schema_version,versionScope:"catalog",digest:digest(lowerStable(x)),origin:"anchor25",role:"anchor",model:true,href:anchorBase+uri,title:x.title,groupKey:"entrance10",groupTitle:"Ôn thi vào lớp 10",difficulty:x.learning_layer,depth:x.content_depth,representative:x.representative,primaryTopic:anchorTopic,relatedTopics:x.topic_ids.map(id=>id.slice(2))});
  addTopic(anchorTopic,row);
 }
 groups.push(...topicGroups.values());
 for(const g of groups){
  check(new Set(g.items.map(q=>q.id)).size===g.items.length,"duplicate group");
  check(g.items.every(q=>records.get(q.id)===q),"identity divergence");
  if(g.kind==="Chuyên đề")check(g.items.every(q=>q.primaryTopic===g.number||r2ById.has(q.id)&&q.relatedTopics.includes(g.number)),"primary topic consumer mismatch "+g.number);
 }
 const all=[...records.values()],native=all.filter(q=>q.origin==="sgk"),wx=all.filter(q=>q.origin==="legacy"),a25=all.filter(q=>q.origin==="anchor25");
 check(all.every(q=>["written","anchor"].includes(q.role)&&q.model===(q.role==="anchor")),"exclusive learner role");
 check(a25.every(q=>q.role==="anchor")&&native.every(q=>q.role==="written"),"source role boundary");
 check(chapters.length===39&&native.length===196&&wx.length===87+r2Count&&a25.length===11&&all.length===294+r2Count&&placedIds===38+r2Count&&placementEntries===39+r2Count&&r2.entries.every(e=>records.has(e.id)),"released inventory");
 check(wx.filter(q=>q.model).length===33&&a25.filter(q=>q.depth==="full_solution_with_variants").length===7&&a25.filter(q=>q.representative).length===10&&anchors.representative_ids.length===10&&anchors.representative_ids.every(id=>a25.some(q=>q.id===id&&q.representative)),"model roles");
 check(lowerStable(primaryCounts)===lowerStable({"02":19,"03":7,"04":12,"05":3,"06":2,"07":6,"08":9,"09":5,"10":6,"11":6,"12":6,"13":10,"14":10,"15":3,"16":7,"17":10,"18":5,"19":16,"20":21,"21":19,"23":14}),"C1 primary coverage");
 check(groups.filter(g=>g.kind.startsWith("SGK")).reduce((n,g)=>n+g.items.length,0)===234+r2Count,"chapter placement coverage");
 check(groups.filter(g=>g.kind==="Chuyên đề").reduce((n,g)=>n+g.items.length,0)===294+r2Count+r2Extra,"topic coverage");
 return {program:"THCS",groups,a25Consolidated:(process.env.SLM_THCS_CD_GOLDEN_PILOT??"1")==="1"};
}

const writtenIndex=[];
const seenWritten=new Set();
const progressHtml=fs.readFileSync(path.join(target,"tien-do/index.html"),"utf8");
const progressData=JSON.parse(progressHtml.match(/<script type="application\/json" id="slm-r3-progress-index">([\s\S]*?)<\/script>/)[1]);
const publicPayload=html=>{const m=html.match(/<script type="application\/json" id="slm-(?:sgk|cd01|topic)-public-bank"(?: data-slm-bank-profile="SIX_CHAPTERS_R5")?>([\s\S]*?)<\/script>/);return m?JSON.parse(m[1]):null};
// R02: an assembled canonical learner route must not fall back to an
// independently maintained historical exercise body if its projection is unavailable.
// Move the *same* public payload ahead of the learner scripts and validate its
// identity before those controllers can see the historical source shelf. The
// ordinary page DOM and the payload bytes are untouched on success. This does
// not remove historical source bindings needed for Written, D6 or presentation.
const bankPattern=/<script type="application\/json" id="(slm-(?:sgk|cd01|topic)-public-bank)"(?: data-slm-bank-profile="SIX_CHAPTERS_R5")?>([\s\S]*?)<\/script>/g;
function canonicalBoundary(html,route){
 const matches=[...html.matchAll(bankPattern)];assert.equal(matches.length,1,route+" required canonical payload");
 const [script,id,body]=matches[0],raw=JSON.parse(body);
 const r5=script.startsWith('<script type="application/json" id="slm-sgk-public-bank" data-slm-bank-profile="SIX_CHAPTERS_R5">');
 assert.equal(r5,["R5_EXP","R5_YEAR"].includes(raw.chapter),route+" R5 marker");
 if(r5){
  const expectedRoutes=require("./sgk-r5-approved.json").routes;
  const profile=route.match(/^sgk\/lop-(1[012])\/(bo-sung|on-tap-cuoi-nam)\/([^/]+)$/);
  assert(Object.hasOwn(expectedRoutes,"thpt-preview/"+route+"/index.html")&&profile,route+" unregistered R5 route");
  assert.equal(raw.grade,Number(profile[1]),route+" R5 grade");
  assert.equal(raw.chapter,profile[2]==="on-tap-cuoi-nam"||/on-tap-cuoi-nam/.test(profile[3])||profile[1]==="11"&&profile[3]==="tu-kiem-tra"?"R5_YEAR":"R5_EXP",route+" R5 unit");
 }
 const topic=route.match(/^chuyen-de\/(cd\d{2})\/(?:kien-thuc|luyen-tap|tu-kiem-tra)$/),sgk=id==="slm-sgk-public-bank";
 assert(sgk?!topic&&raw.source_route==="docs/thpt-preview/"+route+".md":topic&&id===(topic[1]==="cd01"?"slm-cd01-public-bank":"slm-topic-public-bank"),route+" identity");
 const expected={id,status:sgk?"SGK_PUBLIC_BANK":topic[1]==="cd01"?"CD01_PUBLIC_BANK":"TOPIC_PUBLIC_BANK",...sgk?{source_route:raw.source_route,grade:raw.grade,chapter:raw.chapter}:topic[1]==="cd01"?{}:{topic:topic[1].toUpperCase()}};
 assert.equal(raw.schema,"slm-thpt-shared-exercise-projection-v1",route);
 for(const [k,v] of Object.entries(expected))if(k!=="id")assert.equal(raw[k],v,route+" "+k);
 assert(raw.items&&raw.placements,route);
 const guard='(function(expected){var article=document.querySelector("article.md-typeset"),node=document.getElementById(expected.id);var ok=false;try{var data=JSON.parse(node.textContent);ok=(node.getAttribute("data-slm-bank-profile")==='+JSON.stringify(r5?"SIX_CHAPTERS_R5":null)+')&&data.schema==="slm-thpt-shared-exercise-projection-v1"&&Object.keys(expected).every(function(k){return k==="id"||data[k]===expected[k]})&&data.items&&typeof data.items==="object"&&data.placements&&typeof data.placements==="object";}catch(e){}if(!ok){if(node)node.remove();if(article){var p=document.createElement("p");p.setAttribute("role","alert");p.textContent="Không tải được kho bài tập đã kiểm duyệt. Vui lòng tải lại trang.";article.replaceChildren(p);}document.body.setAttribute("data-slm-canonical-bank-state","unavailable");}else document.body.setAttribute("data-slm-canonical-bank-state","ready");})('+JSON.stringify(expected)+');';
 assert.equal(html.split("</article>").length,2,route+" source article boundary");
 assert(!html.includes('id="slm-canonical-bank-guard"'),route+" duplicate guard");
 const moved=html.replace(script,"").replace("</article>",()=>"</article>"+script+'<script id="slm-canonical-bank-guard">'+guard+'</script>');
 assert(moved.indexOf(script)<moved.indexOf('id="slm-canonical-bank-guard"'),route);
 return moved;
}
let boundSgk=0,boundTopic=0,boundR5=0;
for(const relative of fs.readdirSync(target,{recursive:true}).filter(p=>p.endsWith("index.html"))){
 const p=path.join(target,relative),route=relative.split(path.sep).join("/").replace(/\/index\.html$/,"");
 if(route==="tien-do")continue;
 const html=fs.readFileSync(p,"utf8"),found=[...html.matchAll(bankPattern)];
 if(!found.length)continue;
 assert.equal(found.length,1,route);
 if(found[0][0].startsWith('<script type="application/json" id="slm-sgk-public-bank" data-slm-bank-profile="SIX_CHAPTERS_R5">'))boundR5++;
 if(found[0][1]==="slm-sgk-public-bank")boundSgk++;else boundTopic++;
 fs.writeFileSync(p,canonicalBoundary(html,route),"utf8");
}
// The current exact released inventory is already checked by assemble(dir,site)
// against the generator. Fail closed here as well, before publication.
const r5=fs.existsSync(path.join(root,"prototypes/thpt/shared-items/exercise-bank/items/sgk-six-chapters-r5.json"));
assert.equal(boundR5,r5?12:0,"canonical R5 route inventory");
assert.equal(boundSgk,r5?158:155,"canonical SGK route inventory");
assert.equal(boundTopic,66,"canonical Topic route inventory");
console.log("PASS mandatory canonical bank boundary: "+boundSgk+" SGK + "+boundTopic+" Topic routes");

const consumeWritten=(route,kind,number,title)=>{
 const html=fs.readFileSync(path.join(target,route,"index.html"),"utf8"),raw=publicPayload(html);if(!raw)return;
 const ids=new Set(Object.values(raw.placements||{}).flat().filter(p=>raw.items[p.item_id]?.exercise_type==="WRITTEN").map(p=>p.item_id));
 Object.values(raw.written_records||{}).forEach(q=>{if(q.exercise_type==="WRITTEN")ids.add(q.item_id)});
 const namespace=kind==="Chuyên đề"?route.split("/")[1]:kind;
 const fresh=[...ids].filter(id=>!seenWritten.has(namespace+":"+id));
 if(!fresh.length)return;
 fresh.forEach(id=>seenWritten.add(namespace+":"+id));writtenIndex.push({route:"../../"+route+"/",kind,number,title,count:fresh.length});
 addLibraryGroup(route,kind,number,title);
};
for(const entry of fs.readdirSync(path.join(target,"thu-vien"),{withFileTypes:true}).filter(e=>e.isDirectory()&&e.name.startsWith("tu-luan-")).sort((a,b)=>a.name.localeCompare(b.name))){
 const route="thu-vien/"+entry.name,html=fs.readFileSync(path.join(target,route,"index.html"),"utf8"),raw=publicPayload(html);if(!raw?.grade)continue;
 const heading=html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1].replace(/<[^>]*>/g,"").trim()||"Chương "+raw.chapter.slice(2);
 consumeWritten(route,"SGK · Toán "+raw.grade,raw.chapter.slice(2),heading.replace(/^Tự luận Toán \d+\s*·\s*/u,""));
}
for(const g of progressData.sgk)for(const ch of g.chapters.filter(c=>/^CH[IVX]+$/.test(c.key))){
 const route="sgk/"+(g.grade===10?"":"lop-"+g.grade+"/")+"chuong-"+ch.key.slice(2).toLowerCase()+"/luyen-tap";
 if(fs.existsSync(path.join(target,route,"index.html")))consumeWritten(route,"SGK · Toán "+g.grade,ch.key.slice(2),ch.title);
}
// Root ChVI and supplementary practice were absent from the old navigation
// index; add them to the derived catalog without moving legacy URLs or bodies.
addLibraryGroup("thu-vien/tu-luan","SGK · Toán 10","VI","Chương VI");
for(const [route,grade,number,title] of [
 ["sgk/lop-11/bo-sung/luyen-tap-trai-nghiem",11,"EXP","Hoạt động thực hành và trải nghiệm"],
 ["sgk/lop-11/bo-sung/luyen-tap-on-tap-cuoi-nam",11,"YEAR","Ôn tập cuối năm"],
 ["sgk/lop-12/bo-sung/luyen-tap-trai-nghiem",12,"EXP","Hoạt động thực hành và trải nghiệm"],
 ["sgk/lop-12/on-tap-cuoi-nam/luyen-tap",12,"YEAR","Ôn tập cuối năm"]
])addLibraryGroup(route,"SGK · Toán "+grade,number,title);
for(const t of progressData.topic)consumeWritten("chuyen-de/"+t.key.toLowerCase()+"/luyen-tap","Chuyên đề",t.key.slice(2),t.title);
// Selection follows explicit public source role or existing selected demo, not
// ID suffix or difficulty. A shared model keeps one identity across paths.
const libraryModels=new Set(libraryGroups.flatMap(g=>g.items.filter(q=>q.role==="anchor").map(q=>q.id)));
for(const g of libraryGroups)for(const q of g.items){
 assert(["written","anchor"].includes(q.role),"Unclassified THPT Written "+q.id);
 q.role=libraryModels.has(q.id)?"anchor":"written";q.model=q.role==="anchor";
 assert(!q.model||q.href!==g.route,"Selected example must resolve to its own public record "+q.id);
}
// One source-derived role map for the actual destination controllers.
const libraryRoleRoutes=new Map();
for(const g of libraryGroups){
 const route=g.route.replace(/^\.\.\/\.\.\//,"");
 assert(!route.includes("..")&&route.endsWith("/"),"Invalid library role route "+route);
 const roles=libraryRoleRoutes.get(route)||{};libraryRoleRoutes.set(route,roles);
 for(const q of g.items){assert(!roles[q.id]||roles[q.id]===q.role,"Role drift "+q.id);roles[q.id]=q.role;}
 if(g.kind==="Chuyên đề"){
  const raw=publicPayload(fs.readFileSync(path.join(target,route,"index.html"),"utf8"));
  assert(raw,"Topic public bank missing "+route);
  for(const [key,placements] of Object.entries(raw.placements||{})){
   if(!key.endsWith(":PRACTICE"))continue;
   for(const p of placements){
    const q=raw.items[p.item_id];if(q?.exercise_type!=="WRITTEN")continue;
    // An existing protected-source/public-practice placement is not eligible
    // for a new library entry. This is an exclusion status, not a third role.
    if(libraryRoles.get(q.item_id)==="protected"){
     assert(!roles[q.item_id],"Protected source entered library "+q.item_id);roles[q.item_id]="protected";
    }else assert(["written","anchor"].includes(roles[q.item_id]),"Unclassified public Written "+q.item_id);
   }
  }
 }
}
for(const [route,roles] of libraryRoleRoutes){
 const p=path.join(target,route,"index.html"),html=fs.readFileSync(p,"utf8");
 assert(html.includes("</body>")&&!html.includes('id="slm-r3-library-role-map"'),"Role consumer boundary "+route);
 fs.writeFileSync(p,html.replace("</body>",()=>'<script type="application/json" id="slm-r3-library-role-map">'+JSON.stringify(roles).replace(/</g,"\\u003c")+'</script></body>'),"utf8");
}
const eligible=new Set(libraryGroups.flatMap(g=>g.items.filter(q=>!q.legacy).map(q=>q.id)));
assert([...eligible].every(id=>libraryRefs.has(id)&&libraryRoles.get(id)!=="protected"),"Library source/END boundary");
// Keep the shared library coverage contract intact for all previous references.
// Newly approved R5 chapter-only Written items must instead have one exact
// canonical consumer in the approved pages, never enter scoring or the library.
const r5ChapterWritten=new Set();
if(r5){
 const approval=require("./sgk-r5-approved.json");
 const sourcePath="prototypes/thpt/shared-items/exercise-bank/written/sgk-six-chapters-r5.json";
 const packet=JSON.parse(fs.readFileSync(path.join(root,sourcePath),"utf8"));
 const pin=approval.pins.find(([p])=>p===sourcePath)?.[2];
 assert(pin&&packet.schema==="slm-r5-reviewed-written-v1"&&packet.review_sha256===approval.review,"R5 Written source");
 for(const page of Object.keys(approval.routes)){
  const b=publicPayload(fs.readFileSync(path.join(main,page),"utf8"));
  assert(b&&["R5_EXP","R5_YEAR"].includes(b.chapter)&&b.source_route==="docs/"+page.replace(/\/index\.html$/,".md"),page+" exact R5 Written consumer");
  for(const [id,q] of Object.entries(b.written_records||{})){
   const ref=libraryRefs.get(id);
   if(ref?.source?.path!==sourcePath)continue;
   const record=packet.items[id];
   const group=Object.entries(b.groups).filter(([,ids])=>ids.includes(id));
   assert.equal(group.length,1,id+" R5 Written group");
   assert(record&&ref.source.blob===pin&&ref.source.review_sha256===approval.review,id+" unapproved R5 Written");
   assert(q.item_id===id&&q.content_version===record.content_version&&q.content_version===ref.content_version&&q.exercise_type==="WRITTEN"&&q.auto_grade===false,id+" R5 Written identity");
   assert(!eligible.has(id)&&!r5ChapterWritten.has(id)&&!b.items[id]&&Object.values(b.placements).every(rows=>!rows.some(p=>p.item_id===id)),id+" R5 Written domain");
   r5ChapterWritten.add(id);
  }
 }
 const declared=[...libraryRefs.values()].filter(ref=>ref.source?.path===sourcePath).map(ref=>ref.item_id).sort();
 assert.deepEqual(declared,Object.keys(packet.items).sort(),"Exact R5 Written registration");
 assert.deepEqual([...r5ChapterWritten].sort(),declared,"Exact R5 Written consumer coverage");
}
const uncovered=[...libraryRefs.keys()].filter(id=>!eligible.has(id)&&libraryRoles.get(id)!=="protected"&&!r5ChapterWritten.has(id));
assert.deepEqual(uncovered,[],"Missing canonical Written coverage");
const libraryProjection=JSON.stringify({groups:libraryGroups}).replace(/</g,"\\u003c");
for(const page of ["thu-vien/tu-luan/index.html","thu-vien/bai-mau-tieu-bieu/index.html"]){
 const p=path.join(target,page),html=fs.readFileSync(p,"utf8");
 assert(!html.includes('id="slm-r3-library-projection"'),"Duplicate library projection "+page);
 fs.writeFileSync(p,html.replace("</body>",'<script type="application/json" id="slm-r3-library-projection">'+libraryProjection+'</script></body>'),"utf8");
}

// C3: derive the whole public library from the actual assembled Written
// routes and their canonical source records. Read reviewed maps, not overlays.
const lowerCanonicalAsset=p=>{
 const data=file(p);
 assert.equal(data,fs.readFileSync(path.join(root,"docs",p),"utf8"),"Published source bytes changed "+p);
 return JSON.parse(data);
};
const lowerChapters=[6,7,8,9].flatMap(grade=>{
 const map=lowerCanonicalAsset("assets/data/curriculum/kntt-grade"+grade+"-map.json");
 assert.equal(map.grade,grade);assert.equal(map.status,"reviewed");
 return map.chapters.map(chapter=>{
  const roman=lowerRomans[chapter.chapter-1],stem="prototypes/thcs/content-drafts/THCS_G"+grade+"_CH"+roman;
  const raw=publicPayload(file("hoc-theo-lop/lop-"+grade+"/chuong-"+roman.toLowerCase()+"/tu-luan/index.html"));
  return {grade,roman,title:chapter.title,chapter,raw,
   canonical:JSON.parse(fs.readFileSync(path.join(root,stem+"_ITEMS.json"),"utf8")),
   placements:JSON.parse(fs.readFileSync(path.join(root,stem+"_PLACEMENTS.json"),"utf8"))};
 });
});
const lowerTopicRoutes=new Map();
for(const e of fs.readdirSync(path.join(main,"kien-thuc"),{withFileTypes:true})){
 const match=e.name.match(/^(\d{2})-/);
 if(!e.isDirectory()||!match)continue;
 const route="kien-thuc/"+e.name+"/bai-tap/";
 if(!fs.existsSync(path.join(main,route,"index.html")))continue;
 assert(!lowerTopicRoutes.has(match[1]),"Duplicate topic practice "+match[1]);lowerTopicRoutes.set(match[1],route);
}
assert.equal(lowerTopicRoutes.size,25);
const lowerDedicatedTopics=new Set([...lowerTopicRoutes].filter(([,r])=>fs.existsSync(path.join(main,r.replace(/bai-tap\/$/,"tu-luan/"),"index.html"))).map(([n])=>n));
if((process.env.SLM_THCS_CD_GOLDEN_PILOT??"1")==="1")assert.equal(lowerDedicatedTopics.size,25,"All dedicated Written routes");
const lowerLibraryProjection=projectLowerLibrary(lowerChapters,
 lowerCanonicalAsset("assets/data/written-exercises/written-exercise-library-v1.json"),
 lowerCanonicalAsset("assets/data/anchors/anchor-catalog-v1.json"),
 s=>crypto.createHash("sha256").update(s).digest("hex"),
 p=>fs.existsSync(path.join(main,p)),lowerTopicRoutes);
// CĐ25 original deep links and overview fragments are retained, including
// the non-representative 011 deep source; do not require nonexistent overview.
for(const q of lowerCanonicalAsset("assets/data/anchors/anchor-catalog-v1.json").anchors){
 for(const uri of [q.source_uri,q.deep_dive_uri].filter(Boolean)){
  const [route,hash]=uri.split("#"),html=file("kien-thuc/25-tong-hop-on-thi-10/"+route+"index.html");
  if(hash)assert(html.includes('id="'+hash+'"')||html.includes('name="'+hash+'"'),"Missing CĐ25 fragment "+q.id);
 }
}
for(const page of ["luyen-tap/tu-luan/index.html","luyen-tap/bai-mau-tieu-bieu/index.html"]){
 const p=path.join(main,page),html=fs.readFileSync(p,"utf8");
 assert(!html.includes('id="slm-r3-library-projection"'),"Duplicate THCS library projection "+page);
 fs.writeFileSync(p,html.replace("</body>",()=>'<script type="application/json" id="slm-r3-library-projection">'+JSON.stringify(lowerLibraryProjection).replace(/</g,"\\u003c")+'</script></body>'),"utf8");
}
for(const g of lowerLibraryProjection.groups.filter(g=>g.kind.startsWith("SGK"))){
 const grade=g.kind.match(/\d+$/)[0],p=path.join(main,"hoc-theo-lop","lop-"+grade,"chuong-"+g.number.toLowerCase(),"tu-luan","index.html");
 const html=fs.readFileSync(p,"utf8"),data={items:g.items,dedicatedTopics:[...lowerDedicatedTopics],dedicated:lowerDedicatedTopics.size===25};
 assert(!html.includes('id="slm-r3-lower-chapter-projection"'),"Duplicate THCS chapter projection");
 for(const q of g.items.filter(q=>q.origin==="sgk"))assert(html.includes('id="'+q.id.toLowerCase()+'"'),"Missing native Written deep link "+q.id);
 fs.writeFileSync(p,html.replace("</body>",()=>'<script type="application/json" id="slm-r3-lower-chapter-projection">'+JSON.stringify(data).replace(/</g,"\\u003c")+'</script></body>'),"utf8");
}
// CĐ practice is the learner-facing home of reviewed WX, not a second bank.
for(const g of lowerLibraryProjection.groups.filter(g=>g.kind==="Chuyên đề"&&(g.items.length||lowerDedicatedTopics.has(g.number)))){
 const route=lowerTopicRoutes.get(g.number),p=path.join(main,route,"index.html");
 let html=fs.readFileSync(p,"utf8");
 assert(!html.includes('id="slm-r3-lower-topic-projection"')&&!html.includes('id="bai-tu-luan"'),"Duplicate topic Written section");
 const script="assets/javascripts/thpt-r3-catalog-v1.js",style="assets/stylesheets/thpt-r3-catalog-v1.css",renderer="assets/javascripts/written-exercise-library-v1.js";
 const version=asset=>crypto.createHash("sha256").update(fs.readFileSync(path.join(main,asset))).digest("hex").slice(0,16);
 const rel=path.relative(path.dirname(p),main).split(path.sep).join("/");
 assert(html.includes("</article>")&&html.includes("</body>")&&html.includes("</head>"),"Topic practice markup");
 const items=g.items;
 if(lowerDedicatedTopics.has(g.number)){
  const dedicated=route.replace(/bai-tap\/$/,"tu-luan/"),wp=path.join(main,dedicated,"index.html"),wh=fs.readFileSync(wp,"utf8");
  assert(wh.includes('data-thcs-cd-golden-page="'+g.number+':tu-luan"')&&wh.includes('data-slm-lower-topic-written="1"')&&wh.includes("</body>"),"Written pilot page boundary "+dedicated);
  const payload={topic:g.number,dedicated:true,items:items.filter(q=>q.role==="written")};
  const alias={topic:g.number,items:items.filter(q=>q.origin==="legacy"&&q.primaryTopic===g.number).map(q=>({id:q.id,role:q.role}))};
  const escaped=data=>JSON.stringify(data).replace(/</g,"\\u003c");
  const anchors=['bai-tu-luan','slm-bai-mo-neo',...alias.items.map(q=>q.id.toLowerCase())];
  assert(anchors.every(id=>!html.includes('id="'+id+'"')),"Duplicate historic Written fragment");
  html=html.replace("</article>",()=>anchors.map(id=>'<span id="'+id+'"></span>').join("")+"</article>");
  html=html.replace("</body>",()=>'<script type="application/json" id="slm-r3-lower-topic-written-alias">'+escaped(alias)+'</script></body>');
  fs.writeFileSync(p,html,"utf8");
  fs.writeFileSync(wp,wh.replace("</body>",()=>'<script type="application/json" id="slm-r3-lower-topic-projection">'+escaped(payload)+'</script></body>'),"utf8");
  continue;
 }
 const section='<section data-slm-lower-topic-written="1" id="bai-tu-luan"><h2>Bài tập tự luận</h2><div data-slm-lower-topic-items></div></section>'+
 (items.some(q=>q.role==="anchor")?'<section data-slm-lower-topic-models="1" id="slm-bai-mo-neo"><h2>Bài mẫu tiêu biểu</h2><div data-slm-lower-topic-items></div></section>':"");
 html=html.replace("</article>",()=>section+"</article>");
 const rendererRx=new RegExp('(src="[^"]*'+renderer.replaceAll(".","\\.")+')(?:\\?v=[a-f0-9]{16})?"',"g");
 assert.equal([...html.matchAll(rendererRx)].length,1,"Missing Written renderer "+route);
 html=html.replace(rendererRx,(_,prefix)=>prefix+'?v='+version(renderer)+'"');
 // No R3 shell takeover of existing CĐ practice engine or assessment.
 const pilotShell=html.includes('data-slm-r3-shell="1"');
 if(!pilotShell)html=html.replace("</head>",()=>'<link rel="stylesheet" href="'+rel+'/'+style+'?v='+version(style)+'"></head>');
 const catalog=pilotShell?"":'<script defer src="'+rel+'/'+script+'?v='+version(script)+'"></script>';
 html=html.replace("</body>",()=>'<script type="application/json" id="slm-r3-lower-topic-projection">'+JSON.stringify({topic:g.number,items}).replace(/</g,"\\u003c")+'</script>'+catalog+'</body>');
 fs.writeFileSync(p,html,"utf8");
}
console.log("PASS THCS library metadata: 39 chapters, 25 topics, "+new Set(lowerLibraryProjection.groups.flatMap(g=>g.items.map(q=>q.id))).size+" unique source records, "+lowerLibraryProjection.groups.flatMap(g=>g.items).length+" navigation placements, 44 models; source/version/digest/rubric/asset/route verified");
console.log("PASS THPT library metadata: "+libraryGroups.length+" groups, "+eligible.size+" canonical Written, "+libraryModels.size+" selected examples");
assert(writtenIndex.length>=22&&writtenIndex.every(r=>r.count>0),"Written navigation inventory");
// Existing canonical Written index also supplies exact G10/G11 chapter-level
// library destinations/counts to the approved Practice tile; no exercise content copied.
for(const grade of [10,11])for(const chapter of ["I","II","III","IV","V","VI","VII","VIII","IX"]){
 const route="sgk/"+(grade===10?"":"lop-"+grade+"/")+"chuong-"+chapter.toLowerCase()+"/luyen-tap";
 const p=path.join(target,route,"index.html");if(!fs.existsSync(p))continue;
 const rows=writtenIndex.filter(x=>x.kind==="SGK · Toán "+grade&&x.number===chapter&&x.route.startsWith("../../thu-vien/"));
 const html=fs.readFileSync(p,"utf8");
 fs.writeFileSync(p,html.replace("</body>",'<script type="application/json" id="slm-r3-practice-written-links">'+JSON.stringify(rows).replace(/</g,"\\u003c")+'</script></body>'),"utf8");
}
const writtenIndexPage=path.join(target,"thu-vien/tu-luan/index.html");
const writtenIndexHtml=fs.readFileSync(writtenIndexPage,"utf8");
fs.writeFileSync(writtenIndexPage,writtenIndexHtml.replace("</body>",'<script type="application/json" id="slm-r3-written-index">'+JSON.stringify(writtenIndex).replace(/</g,"\\u003c")+'</script></body>'),"utf8");
const skillPage=path.join(target,"thu-vien/ban-do-ky-nang/index.html");
let skillHtml=fs.readFileSync(skillPage,"utf8");
assert(skillHtml.includes('id="slm-r3-progress-index"'),"Missing skill read-only projection");
for(const asset of bankAssets){
 const attr=asset.endsWith(".js")?"src":"href",version=assetVersion(asset),rx=new RegExp('('+attr+'="[^"]*'+asset.replaceAll(".","\\.")+')(?:\\?v=[a-f0-9]{16})?"',"g");
 assert.equal([...skillHtml.matchAll(rx)].length,1,"Skill map asset "+asset);
 skillHtml=skillHtml.replace(rx,(_,prefix)=>prefix+'?v='+version+'"');
}
fs.writeFileSync(skillPage,skillHtml,"utf8");
console.log("PASS R3 written catalog and skill projection "+writtenIndex.length+" actual routes");
for(const p of [
 "thpt-preview/index.html","thpt-preview/home/index.html",
 "thpt-preview/sgk/chuong-vi/bai-15/index.html",
 "thpt-preview/sgk/chuong-vi/bai-16/index.html",
 "thpt-preview/sgk/chuong-vi/bai-17/index.html",
 "thpt-preview/sgk/chuong-vi/bai-18/index.html",
 "thpt-preview/sgk/chuong-vi/tu-kiem-tra-chuong/index.html",
 "thpt-preview/chuyen-de/ham-so/kien-thuc/index.html",
 "thpt-preview/chuyen-de/ham-so/luyen-tap/index.html",
 "thpt-preview/chuyen-de/ham-so/tu-kiem-tra/index.html"
])assert(fs.existsSync(path.join(main,p)),"Missing released THPT route "+p);
const html=file("thpt-preview/sgk/chuong-vi/bai-16/index.html");
for(const label of ["Trang chủ THPT","Học theo SGK KNTT","Học theo chuyên đề","Thư viện bài tập"])
 assert(html.includes(label),"THPT page lost its own MkDocs menu: "+label);
assert(!html.includes("25 chuyên đề xuyên lớp")||html.includes("Trang chủ THPT"),
 "THPT pages must use THPT-specific navigation, not THCS top menu");
assert(fs.readFileSync(path.join(main,"index.html")).equals(coverBefore),"Assemble must not change root cover bytes");
assert(fs.readFileSync(path.join(main,"thcs/index.html")).equals(thcsBefore),"Assemble must not change THCS homepage bytes");
const thcsTopicAfter=file("kien-thuc/index.html");
assert(thcsTopicAfter.includes('data-slm-r3-thcs="1"'),"THCS topic catalog R3 shell missing");
assert.deepEqual(thcsTopicLinks(thcsTopicAfter),thcsTopicLinks(thcsTopicBefore),"Assemble changed THCS topic catalog routes");
console.log("PASS assembled ONE GitHub Pages site: shared MkDocs/Gemini assets, separate THPT navigation, THCS bytes preserved.");

 // Global native THCS navigation is shared with the new R3 pages; change only
 // asset URL versions on native pages that did not receive the R3 shell.
function versionThcsNavigation(dir){
 for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
  if(entry.name==="thpt-preview"||entry.name==="assets")continue;
  const p=path.join(dir,entry.name);
  if(entry.isDirectory()){versionThcsNavigation(p);continue}
  if(!entry.isFile()||!p.endsWith(".html"))continue;
  let html=fs.readFileSync(p,"utf8");if(!html.includes("md-header__inner")||html.includes('data-slm-r3-shell="1"'))continue;
  const original=html;
  for(let i=0;i<r3Assets.length;i++){
   const asset=r3Assets[i],attr=asset.endsWith(".js")?"src":"href";
   const rx=new RegExp('('+attr+'="[^"]*'+asset.replaceAll(".","\\.")+')(?:\\?v=[a-f0-9]{16})?"',"g");
   html=html.replace(rx,(_,prefix)=>prefix+'?v='+r3Versions[i]+'"');
  }
  if(html!==original)fs.writeFileSync(p,html,"utf8");
 }
}
versionThcsNavigation(main);
