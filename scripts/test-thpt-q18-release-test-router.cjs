#!/usr/bin/env node
"use strict";
/*
 * Q18 v2.0 single-source TEST ROUTER (not a content verdict).
 * Historical SGK tests run only on the historical layout; when the published
 * Knowledge candidate is pinned to all 27 Git blobs, run Model B/Q15/Q16
 * checks against actual source and browser. Never infer content PASS.
 */
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict"),crypto=require("node:crypto");
const root=path.resolve(__dirname,"..");
// Approved canonical-only successor #1164, merge b331317064c84c405c5de8d0a6da9d41e43cc7eb.
// The original Q18 receipt remains historical evidence, not the active template lock.
const approvedTemplatePins=["99df9ab2e2ed58951efec307a3dec8a94d47416a","dcf55502e56dbd9fbc456deed40c118b3d29c5f9","f5d448ab1e7c161407319f582411c299f0cebc1e","4854379b617c583682b2c9a7a455af07e0f616dc","b3d99e730a239f13b52d41b7c29a06af19da0d12","91177f18e95ccd701ffdeac571fe49c2c072d6d6","ff491413eca234805686935c4183d9f5dea7cc02","8020b2d99da97bf57d7f55ce1194d2d0340b633a","fef0dbce595efd36560feef6ebc5d7fb44ec480f","8a46348a251ff386b58fe0e4522587eb9375c5c3","abf35520f102660753dc9604fe614f9f4553e914","683fee05ab56be99985395455123d386fc26af5e","6f7ead15f98a4d645ba2b59f981b6617cdaebb92","a68a89b14fabbacb58f92a564614f7d7fcb15834","f605326afb100782f24784ab9ab71f7b2da84d48","057c7cdbb3fb2d0cb9578f3b286dbd07b8aa86ce","74c2affa15a2d3f2b175632c87dbe03335cc0e01","c3c62a6085b50d28a40293c1e135899b2d0b2b23","3cc7ca61c6501f4b378b010200c731003e7b348e","32ac14f4795a6336cfe71d3cf430cc8833201bb1","3f6d02277ef4d8063be53e5e1c495ae291524abf","14f060ccba7f0ea1386b0cc6b73d213ff3946d35","743efd664a7944ac6d72f0a90cd62f5c870c6cb9","6ef55721ddaabe758000bee4cb1c40b5e54075af","8f43ade04dcba8cf6df4644bca02b993613d0606","d6aab2a5e70899f0fe4baed4152e3824be1c1877","a425baebb7c4411ebc7f4fb62589d4a7fae0e666"];
const chapter=n=>n<=2?"i":n<=4?"ii":n<=6?"iii":n<=11?"iv":n<=14?"v":n<=18?"vi":n<=22?"vii":n<=25?"viii":"ix";
const blob=b=>crypto.createHash("sha1").update(Buffer.from("blob "+b.length+"\0")).update(b).digest("hex");
const ledgerPath=path.join(root,"prototypes/thpt/ux795/UX795_G10_KNOWLEDGE_RELEASE_SOURCE_INTAKE_R01_20261110.md");
function detect() {
 assert(fs.existsSync(ledgerPath),"Missing immutable Q18 intake receipt");
 const l=fs.readFileSync(ledgerPath,"utf8"),rows=[...l.matchAll(/^\|\s*B(\d{2})\s*\|\s*([IVX]+)\s*\|\s*\x60([a-f0-9]{40})\x60\s*\|\s*\x60([a-f0-9]{40})\x60\s*\|$/gm)];
 assert.equal(rows.length,27,"Q18 candidate manifest requires exactly 27 unique lesson SHA pairs");
 const requiredTabs=["Khám phá kiến thức","Kiến thức SGK","Ví dụ","Lỗi thường gặp"];
 for(let i=1;i<=27;i++){
  const m=rows[i-1];assert.equal(Number(m[1]),i,"B"+i+" missing or out of order");
  const rel="docs/thpt-preview/sgk/chuong-"+chapter(i)+"/bai-"+i+".md";
  const raw=fs.readFileSync(path.join(root,rel));
  assert.equal(blob(raw),approvedTemplatePins[i-1],"B"+i+" differs from approved #1164 canonical-only template");
  assert.notEqual(m[3],m[4],"B"+i+" historical SHA conflated with updated SHA");
  const t=raw.toString("utf8");
  assert.deepEqual([...t.matchAll(/^=== "([^"]+)"$/gm)].map(x=>x[1]),requiredTabs,"B"+i+" Model B tabs wrong");
  assert(!/data-(?:thpt-readiness|mastery-credit)=/i.test(t),"Q16 data must not be present in Knowledge page B"+i);
 }
 return {mode:"KNOWLEDGE_MODEL_B",count:27};
}
function selfTest(){
 assert.equal(chapter(1),"i");assert.equal(chapter(3),"ii");assert.equal(chapter(16),"vi");assert.equal(chapter(27),"ix");
 const t="=== \"Khám phá kiến thức\"\n=== \"Kiến thức SGK\"\n=== \"Ví dụ\"\n=== \"Lỗi thường gặp\"";
 assert.deepEqual([...t.matchAll(/^=== "([^"]+)"$/gm)].map(x=>x[1]),["Khám phá kiến thức","Kiến thức SGK","Ví dụ","Lỗi thường gặp"]);
 assert.notEqual(blob(Buffer.from("one")),blob(Buffer.from("one ")));
 console.log("PASS Q18 route selector self-test; no version/FNV/formula-count coupling");
}

// Current published content custody is independent of runtime QA. This is the
// accepted THPT 1.0 release snapshot, not a task/batch classifier. No historical
// chapter test may impose its retired learner layout on this source. A changed
// source, bank, receipt or asset requires the appropriate new source approval;
// this proof never authorizes a runtime change or replaces product/browser QA.
const PUBLISHED_SOURCE="b331317064c84c405c5de8d0a6da9d41e43cc7eb";
// Approved presentation-only revision #1236. Compare exact old/new blobs;
// neither these pages nor any directory are exempt from source custody.
const PUBLISHED_ENTRY_PRESENTATION_PINS=[
 // Math Lab THCS R1.1: pin the exact shared catalog copy and level filter.
 ["docs/thpt-preview/math-lab/index.md","080755cb3b8db96a7ef1f0231e319e921be1c9ce","0c9c3e0c0a5d82744d7bdb76f0da0e27b3c0b21f"],
 // Owner's exact R5 progress fallback copy from f22f49c; the page stays locked.
 ["docs/thpt-preview/tien-do.md","68ff1afb1b51cd13db2378ac16b173b70474752f","77696d80b048c5ee89357d442823c283bdbdb2f4"],
 ["docs/thpt-preview/home.md","4c00522884fa455df42c2a6941417387c90bb3eb","5c78c67aac2674bb667a45715ebb88249268e1e5"],
 ["docs/thpt-preview/huong-dan.md","9231f6b66c6fb8e1aaa39d47e4bd422f2db0db63","f13c1446d69e0f8c5c29ddbc6d4095f26563847d"],
 ["docs/thpt-preview/sgk/lop-11/bo-sung/index.md","1e9facbc305e0fe8ee3daf0d97ba4b64fc04a918","aab14bcec91c0b9b5d02b8b69f64b655924910ec"],
 ["docs/thpt-preview/sgk/lop-12/bo-sung/index.md","40dcc7dc977900451dda3b2e932bc4aa7d8454bf","f8ce56a72d5c22181bd5141f0960389307369cc1"],
 ["docs/thpt-preview/sgk/lop-12/index.md","e34e5c8cecc3678daa68e6b9ec15a3fa6b6c63a0","24938b577e6bd7e6f30e06bec52de86da27d6c5a"],
 ["docs/thpt-preview/thu-vien/index.md","4aa24f4c24c004b04cdddafda155c9719bb7a3ad","9089e197f57e9868d86f66956d80b23d7e0aae8f"]
];
// #1243: exact signed G10 supplement and existing THPT entry-page deltas.
const PUBLISHED_SUPPLEMENT_PINS=[
 ["docs/thpt-preview/sgk/index.md","7c682fb341d6dff0fb8799aa7418a65622bbc9d8","29b491df5446950a28ee25b7b3341cb86391b159"],
 ["docs/thpt-preview/sgk/lop-10/bo-sung/hinh-hoc.md",null,"74b3c8d12d3f13c81407f98662e31b3ac8da6260"],
 ["docs/thpt-preview/sgk/lop-10/bo-sung/index.md",null,"7e0f73d36210d3cba86e96794d7cddf0b9247d8f"],
 ["docs/thpt-preview/sgk/lop-10/bo-sung/mang-xa-hoi.md",null,"1066b0b7a3370dad8b1bf3b2040690b80f397ee4"],
 ["docs/thpt-preview/sgk/lop-10/bo-sung/tai-chinh.md",null,"9e9dc0560ffdad028afecc4589b15aa889ab88c2"],
 ["docs/thpt-preview/sgk/lop-10/bo-sung/uoc-tinh-quan-the.md",null,"26436550cef96811ae1d824afa9d580e83b21626"],
 ["docs/thpt-preview/sgk/lop-10/on-tap-cuoi-nam/index.md",null,"7c5aef9c66565b0acbd4cd3642c4af21dd533b58"],
 ["docs/thpt-preview/sgk/lop-10/on-tap-cuoi-nam/tu-luan.md",null,"f7e032afab0d6af3822a5b41f164cd3d1ac5c967"],
 ["docs/thpt-preview/sgk/lop-11/bo-sung/index.md","aab14bcec91c0b9b5d02b8b69f64b655924910ec","5ec08d8deac0c262ffc606e2b5417d62dbada321"],
 ["docs/thpt-preview/sgk/lop-11/bo-sung/on-tap-cuoi-nam.md","f60f3218a1d4a99af45b9bb451e64f2e2dd139c5","19b025e91bdbbaeae169e14ba985d31c3379de52"],
 ["docs/thpt-preview/sgk/lop-12/bo-sung/index.md","f8ce56a72d5c22181bd5141f0960389307369cc1","e52f067e2de6cefcf1c981be3c16b159e3821cba"],
 ["docs/thpt-preview/sgk/lop-12/on-tap-cuoi-nam/index.md","c0b6e30b0464c9e55860e350233cc3b0a0a833ce","51a0f31afa1344c0f205623485733ddb9f507a09"],
 ["prototypes/thpt/content-drafts/G10_SGK_SUPPLEMENTS_R01_CANONICAL_20261218.md",null,"1ae56c3a9b5a5e733dfe213297facea96ddc2506"],
 ["prototypes/thpt/release-handoffs/G10-SGK-EXP-R01_HANDOFF_V2_20261218.md",null,"a499006d7d1f75cc7c0d037e96c013dec9f164d9"],
 ["prototypes/thpt/release-handoffs/G10-SGK-YEAREND-REVIEW-R01_HANDOFF_V2_20261218.md",null,"2576aeac16e13d2631f3c16310dc67083cb9d88a"],
 ["prototypes/thpt/release-queue/ready/G10-SGK-EXP-R01.md",null,"578fe40f03886a1e7e37fca4a9b1bdc478e29a89"],
 ["prototypes/thpt/release-queue/ready/G10-SGK-YEAREND-REVIEW-R01.md",null,"5867ebbffbf8c5bdcb34a42247a761266353b1f5"],
 ["prototypes/thpt/review-packets/G10_SGK_SUPPLEMENTS_R01_REVIEW_20261218.md",null,"c67c4e97f071fb9e9db38cc27bc3adbed392fd36"],
];
// #1243 follow-up, owner-approved exact prose and figure presentation delta.
const PUBLISHED_SUPPLEMENT_POLISH_PINS=[
 ["docs/assets/data/thpt-g11-supplement-p99-p109-public-r00.json","c3e849345b5880ef021bb851aaa50fedc818e91a","61d80e09d8971285c351c0967c00a035685fc0ea"],
 ["docs/assets/images/thpt/g12-on-tap-tich-phan-co-dau.svg",null,"e7e99e57f95b50222fdaaa084ab80beae11ce48a"],
 ["docs/thpt-preview/sgk/lop-10/bo-sung/tai-chinh.md","9e9dc0560ffdad028afecc4589b15aa889ab88c2","9ef55a5242d5f368bfc5f64e3340bdebe39d6275"],
 ["docs/thpt-preview/sgk/lop-10/bo-sung/mang-xa-hoi.md","1066b0b7a3370dad8b1bf3b2040690b80f397ee4","bae8ad06a5478ac8cd8cda0ca4940acdbbb8d240"],
 ["docs/thpt-preview/sgk/lop-10/bo-sung/hinh-hoc.md","74b3c8d12d3f13c81407f98662e31b3ac8da6260","3760375ceaf94fd1c58a3b08cb18a54a548b20ab"],
 ["docs/thpt-preview/sgk/lop-10/bo-sung/uoc-tinh-quan-the.md","26436550cef96811ae1d824afa9d580e83b21626","bb7fa3ed14aad0ab201467dffa93f93a6386282c"],
 ["docs/thpt-preview/sgk/lop-11/bo-sung/index.md","5ec08d8deac0c262ffc606e2b5417d62dbada321","406f5ff5fa0dba0bcb6d5258e1913bc54ab5c890"],
 ["docs/thpt-preview/sgk/lop-12/on-tap-cuoi-nam/tram-on-tap.md","d8bea65c174b7428460aea317aec84fa908f79f3","5116f546826f0dcef9d0d404446390aeb9d45a2d"],
 ["docs/thpt-preview/sgk/lop-12/bo-sung/trai-nghiem-1.md","ee650d7b1e850c241511b169598d551b3a218a5f","e23831b082109336e9009e2367d0a0642fefffec"],
 ["docs/thpt-preview/sgk/lop-12/bo-sung/trai-nghiem-2.md","336416063616a879e842bada08b025c54f56b60a","1a26dc3034a295579b487c50549ca0be009704a4"],
];
// Owner-approved #1243 redo, 2026-12-19: only the 27 reviewed inputs.
// The previous versions are checked before each exact transition.
const PUBLISHED_SUPPLEMENT_REDO_PINS=[
 ["docs/thpt-preview/sgk/lop-10/bo-sung/hinh-hoc.md","3760375ceaf94fd1c58a3b08cb18a54a548b20ab","b2686356c80a5e9604981e02f51a7c5785e75a95"],
 ["docs/thpt-preview/sgk/lop-10/bo-sung/mang-xa-hoi.md","bae8ad06a5478ac8cd8cda0ca4940acdbbb8d240","e7e9e2a1689d34287812ec23396eeb1eefd1c211"],
 ["docs/thpt-preview/sgk/lop-10/bo-sung/tai-chinh.md","9ef55a5242d5f368bfc5f64e3340bdebe39d6275","d53f1e0ddb936ff6e9aa0a982b10d8b0ec55f086"],
 ["docs/thpt-preview/sgk/lop-10/bo-sung/uoc-tinh-quan-the.md","bb7fa3ed14aad0ab201467dffa93f93a6386282c","747b983b88e18811ab79e3be3cb5d4176c9b8ce0"],
 ["docs/thpt-preview/sgk/lop-10/on-tap-cuoi-nam/index.md","7c5aef9c66565b0acbd4cd3642c4af21dd533b58","6f072731badb981137b590b76f498fbe9f8ac487"],
 ["docs/thpt-preview/sgk/lop-10/on-tap-cuoi-nam/kien-thuc.md",null,"fb252b32f00ab6a871d76e1e55321177d62c6dde"],
 ["docs/thpt-preview/sgk/lop-10/on-tap-cuoi-nam/tu-kiem-tra.md",null,"b88db3f7c1ebb9b5e19f1c0c2987f75b4cdbf808"],
 ["docs/thpt-preview/sgk/lop-11/bo-sung/cang-mat-ngoai.md",null,"8a85e83c586b0946db44e184bfeaf580ec3a7527"],
 ["docs/thpt-preview/sgk/lop-11/bo-sung/index.md","406f5ff5fa0dba0bcb6d5258e1913bc54ab5c890","3e935bee026f09c3a37eaf5a2879b2291c2ac3ae"],
 ["docs/thpt-preview/sgk/lop-11/bo-sung/luyen-tap-on-tap-cuoi-nam.md","b400ae65ee17b7b2295e5c178dd6bda9b798a1bc","0ab739505f0afadc40feed94af2662708bb163a4"],
 ["docs/thpt-preview/sgk/lop-11/bo-sung/luyen-tap-trai-nghiem.md","4092cb760ccf7d0da9fa7625c0db9528788a5932","bb630eaafebd29a12802eb4132d98cfbeb604f4e"],
 ["docs/thpt-preview/sgk/lop-11/bo-sung/luyen-tap.md","ef2f2d904dcbbee16be4d9f2dabbfe9b4723b7ee","90e85846252a36a6c922292d97a915167b11acc8"],
 ["docs/thpt-preview/sgk/lop-11/bo-sung/tai-chinh-tich-luy.md",null,"4ef7dc557ccd1c71523053eb90b5709ecf99a44e"],
 ["docs/thpt-preview/sgk/lop-11/bo-sung/trai-nghiem-e01.md","5355e05895d54407bf3073fd4b5995e986f93465","5bdf43a85a479e43ca3c1d296ab5f2d4f3e24bcf"],
 ["docs/thpt-preview/sgk/lop-11/bo-sung/trai-nghiem-e02.md","593c395205afd261653bad0d95d8b12cf302b9c2","e0808b212ee8e3a78c4da2c7df4946acd91a19d6"],
 ["docs/thpt-preview/sgk/lop-11/bo-sung/tu-kiem-tra-trai-nghiem.md","b4ca6533fcde90745283aea24d5453b8757735f1","9923c49cbbbf1ad5aee243f2fee2564a3c1b48b7"],
 ["docs/thpt-preview/sgk/lop-11/bo-sung/tu-kiem-tra.md","c542ccc5878d0205de6601b241f42ae81b23fe57","77899f0f0b3573762562e50b7ffea344d316d09b"],
 ["docs/thpt-preview/sgk/lop-12/bo-sung/do-gang-tay.md",null,"66ac7f4406ec430ae008edb79ed0e9121dca7712"],
 ["docs/thpt-preview/sgk/lop-12/bo-sung/index.md","e52f067e2de6cefcf1c981be3c16b159e3821cba","5e0a9153f19f7a3bf7bf06a30709dc6f014ceeca"],
 ["docs/thpt-preview/sgk/lop-12/bo-sung/khao-sat-do-thi.md",null,"b9a379704a76125b239e8772aba800e47851157e"],
 ["docs/thpt-preview/sgk/lop-12/bo-sung/luyen-tap-trai-nghiem.md","db1e324a2997ea8059d75a8bac9ed7f8a81f0a90","e6a645b0d1be5f73b4e4f6d2632819bbf723c10b"],
 ["docs/thpt-preview/sgk/lop-12/bo-sung/tong-ba-vecto.md",null,"562ce268314a42ab5cbc5a23a833c62b7716abf1"],
 ["docs/thpt-preview/sgk/lop-12/bo-sung/tu-kiem-tra-trai-nghiem.md","f2a860275b152a95d5e9878179916530fb1325e6","ed32ef170b312ddb8602fffcb19ca73ec7936e40"],
 ["docs/thpt-preview/sgk/lop-12/on-tap-cuoi-nam/luyen-tap.md","35a625f6252b98d1d45425b6e86bf29fe0b371d6","f1d921b67a97c0191da82e17d08090fe496639e4"],
 ["docs/thpt-preview/sgk/lop-12/on-tap-cuoi-nam/tram-on-tap.md","5116f546826f0dcef9d0d404446390aeb9d45a2d","e892845ba71d7e9b9eb06839b7d6a10d897fbf54"],
 ["docs/thpt-preview/sgk/lop-12/on-tap-cuoi-nam/tu-kiem-tra.md","7cb8af4de4cb65070adb9496c4dfdf34b88f99f7","bb087df9ed083f973380bd52e81938f71c81ed44"],
 ["prototypes/thpt/shared-items/exercise-bank/placements/sgk-g10.json","ec7e909d387b133a85a9db34bcddcaeca6387244","9a1adc2ab6befc83f6d5ca3aa79f9567b10b96de"],
];
function isPublishedInput(p){
 return /^(?:docs\/thpt-preview\/|docs\/assets\/(?:data\/thpt[-/]|images\/thpt\/)|prototypes\/thpt\/(?:content-drafts\/|review-packets\/|shared-items\/|ux795\/))/.test(p) ||
 /^(?:prototypes\/thpt\/release-(?:queue\/ready|handoffs)\/)(?!G[6-9]-SGK-).+/.test(p);
}
function protectedTree(rows){
 const entries=new Map();
 for(const row of rows.split("\0").filter(Boolean)){
  const tab=row.indexOf("\t");assert(tab>0,"Malformed ls-tree record");
  const meta=row.slice(0,tab),p=row.slice(tab+1);
  assert(/^[0-9]{6} blob [a-f0-9]{40}$/.test(meta),"Unexpected tree object "+p);
  if(!isPublishedInput(p))continue;
  assert(!entries.has(p),"Duplicate protected input "+p);entries.set(p,meta);
 }
 assert(entries.size>1000,"Current THPT source inventory incomplete");
 return [...entries].sort((a,b)=>a[0].localeCompare(b[0]));
}
function provePublishedSource(git,head="HEAD"){
 assert(head==="HEAD"||/^[a-f0-9]{40}$/.test(head),"Invalid candidate ref");
 git("merge-base","--is-ancestor",PUBLISHED_SOURCE,head);
 const prior=new Map(protectedTree(git("ls-tree","-r","-z",PUBLISHED_SOURCE)));
 for(const [file,original,approved] of PUBLISHED_ENTRY_PRESENTATION_PINS){
  assert.equal(prior.get(file),"100644 blob "+original,"Unexpected original presentation pin: "+file);
  prior.set(file,"100644 blob "+approved);
 }
 for(const [file,original,approved] of [...PUBLISHED_SUPPLEMENT_PINS,...PUBLISHED_SUPPLEMENT_POLISH_PINS,...PUBLISHED_SUPPLEMENT_REDO_PINS]){
  if(original===null)assert(!prior.has(file),"New supplement input already in baseline: "+file);
  else assert.equal(prior.get(file),"100644 blob "+original,"Unexpected original supplement pin: "+file);
  prior.set(file,"100644 blob "+approved);
 }
 const now=protectedTree(git("ls-tree","-r","-z",head));
 if(now.some(([f])=>f==="prototypes/thpt/shared-items/exercise-bank/items/sgk-six-chapters-r5.json")){
  const {pins}=require("./sgk-r5-approved.json");
  for(const [file,original,approved] of pins){
   if(original===null)assert(!prior.has(file),"Unexpected old R5 path: "+file);
   else assert.equal(prior.get(file),"100644 blob "+original,"Unexpected original R5 pin: "+file);
   prior.set(file,"100644 blob "+approved);
  }
 }
 assert.deepEqual(now,[...prior].sort((a,b)=>a[0].localeCompare(b[0])),"Published THPT source/asset/receipt/bank changed: route to source approval, do not reuse prior source verdict");
 return {snapshot:PUBLISHED_SOURCE,head:git("rev-parse",head).trim(),inputs:now.length};
}
function publishedSourceSelfTest(){
 assert(isPublishedInput("docs/thpt-preview/sgk/lop-12/chuong-vi/bai-18.md"));
 assert(isPublishedInput("docs/assets/data/thpt-g12-chvi-b18-b19-public-r00.json"));
 assert(isPublishedInput("docs/assets/images/thpt/a.svg"));
 assert(isPublishedInput("prototypes/thpt/shared-items/exercise-bank/items/g10-chiii.json"));
 assert(isPublishedInput("prototypes/thpt/release-queue/ready/G12-SGK-CHVI-B18-B19-END-R00.md"));
 assert(isPublishedInput("prototypes/thpt/release-handoffs/TOPIC-CD20-R00.md"));
 assert(!isPublishedInput("prototypes/thpt/release-queue/ready/G6-SGK-CHI-B01-B07.md"));
 assert(!isPublishedInput("docs/assets/javascripts/thpt-golden-runtime-v1.js"),"Runtime still needs separate product QA");
 const hash="a".repeat(40),other="b".repeat(40),row=(p,h=hash)=>"100644 blob "+h+"\t"+p+"\0";
 const fixtures=Array.from({length:1001},(_,i)=>row("docs/thpt-preview/fixture-"+i+".md")).join("");
 const publishedEntries=new Map(PUBLISHED_ENTRY_PRESENTATION_PINS.map(([p,old])=>[p,old]));
 for(const [p,old] of [...PUBLISHED_SUPPLEMENT_PINS,...PUBLISHED_SUPPLEMENT_POLISH_PINS,...PUBLISHED_SUPPLEMENT_REDO_PINS])if(old&&!publishedEntries.has(p)&&!PUBLISHED_SUPPLEMENT_PINS.some(([path,initial])=>path===p&&!initial))publishedEntries.set(p,old);
 const source=fixtures+[...publishedEntries].map(([p,h])=>row(p,h)).join("");
 const expectedEntries=new Map(PUBLISHED_ENTRY_PRESENTATION_PINS.map(([p,,pin])=>[p,pin]));
 for(const [p,,pin] of [...PUBLISHED_SUPPLEMENT_PINS,...PUBLISHED_SUPPLEMENT_POLISH_PINS,...PUBLISHED_SUPPLEMENT_REDO_PINS])expectedEntries.set(p,pin);
 const approved=fixtures+[...expectedEntries].map(([p,h])=>row(p,h)).join("");
 const paths=["docs/thpt-preview/fixture-0.md","docs/assets/data/thpt-new.json","docs/assets/images/thpt/figure.svg","prototypes/thpt/shared-items/exercise-bank/items/a.json","prototypes/thpt/release-queue/ready/G12-SGK-a.md"];
 const adapter=next=>(...a)=>a[0]==="ls-tree"?(a[3]===PUBLISHED_SOURCE?source:next):a[0]==="rev-parse"?hash:"";
 assert.equal(provePublishedSource(adapter(approved+row("prototypes/thpt/release-queue/ready/G6-SGK-CHI-B01-B07.md"))).inputs,1001+expectedEntries.size);
 assert.throws(()=>provePublishedSource(adapter(source)),"unapproved reversion of presentation pins");
 for(const [p,pin] of expectedEntries){
  assert.throws(()=>provePublishedSource(adapter(approved.replace(row(p,pin),row(p,other)))),"altered presentation pin "+p);
  assert.throws(()=>provePublishedSource(adapter(approved.replace(row(p,pin),""))),"deleted presentation pin "+p);
 }
 assert.throws(()=>provePublishedSource(adapter(approved.replace(row(paths[0]),row(paths[0],other)))),"source byte change");
 assert.throws(()=>provePublishedSource(adapter(approved.replace(row(paths[0]),""))),"source deletion");
 for(const p of paths.slice(1))assert.throws(()=>provePublishedSource(adapter(approved+row(p))),"new protected input "+p);
 assert.throws(()=>provePublishedSource(()=>{throw Error("git ancestry unavailable")}),"missing baseline must fail closed");
 console.log("PASS current published content custody: altered/deleted/new source, bank, asset, receipt, unavailable baseline rejected; THCS additions separate");
}


// Reuse only the independently verified SGK THCS release inputs.
// This is a product-equivalence proof, NOT a new general narrow classifier.
// The existing FULL classifiers and required jobs are retained. Any unknown,
// protected, deleted, or changed product input keeps the original FULL route.
const THCS_ROUTING_CONTROLS=new Set(["scripts/test-thpt-q18-release-test-router.cjs",".github/workflows/qa-pr.yml",".github/workflows/thpt-r4-preview-quality.yml",".github/workflows/deploy.yml",".github/workflows/thpt-topic-rw1-math-qa.yml","scripts/test-thpt-g11-chi-public-private-boundary.cjs"]);
const THCS_KNOWN_CHANGES=new Set([".github/workflows/thpt-scoped-release-qa.yml","docs/assets/javascripts/class-learning-v1.js","docs/assets/javascripts/learner-evidence-v1.js","docs/assets/javascripts/math-progress-dashboard-v1.js","docs/assets/javascripts/thpt-golden-runtime-v1.js","docs/assets/javascripts/thpt-r4-preview.js","docs/assets/javascripts/thpt-topic01-release-tabs-v1.js","docs/assets/stylesheets/math-progress-dashboard-v1.css","docs/ban-do-ky-nang/index.md","docs/hoc-theo-lop/index.md","docs/luyen-tap/index.md","docs/luyen-tap/tu-luan.md","docs/roadmap/index.md","docs/thcs/index.md","docs/tien-do-hoc-tap/index.md","hooks/sgk_golden_first_paint.py","hooks/topic_markdown_fixes.py","prototypes/thpt/release-queue/REGISTER.md","scripts/build-thpt-shared-exercise-projection.py","scripts/test-home-style-v1.js","scripts/test-math-knowledge-r30-ux-browser.py","scripts/test-math-learner-nav-library-r2-browser.py","scripts/test-root-program-selector-v1.cjs","scripts/test-site-navigation-v1.js","scripts/test-thpt-academic-presentation-browser.cjs","scripts/test-thpt-g12-chi-release-source.cjs","scripts/test-thpt-g12-chii-release-source.cjs","scripts/test-thpt-handoff-gate-v2.cjs","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-shared-bank-scoring.cjs","scripts/test-thpt-topic01-release-browser.py","scripts/test-thpt-topic01-release-intake.cjs","scripts/qa-thpt-exercise-release.cjs","scripts/test-math-learner-nav-library-r2.js","scripts/test-math-progress-backup-v1-browser.py","scripts/test-release-readiness-r1.js","scripts/test-thpt-g10-chiii-full-r03-release.cjs","scripts/test-thpt-g12-chiii-source-lock.cjs","scripts/test-thpt-g12-chiv-source-lock.cjs","scripts/test-thpt-g12-chv-source-lock.cjs","scripts/test-thpt-g12-chvi-release-source.cjs","scripts/test-thpt-topic-rw1-math-browser.py","scripts/test-written-anchor-discovery-r1.js","scripts/test-written-exercise-library-v1.js","scripts/thpt-g12-accepted-knowledge.cjs","scripts/test-thpt-q18-release-test-router.cjs",".github/workflows/qa-pr.yml",".github/workflows/thpt-r4-preview-quality.yml",".github/workflows/deploy.yml",".github/workflows/thpt-topic-rw1-math-qa.yml","scripts/test-thpt-g11-chi-public-private-boundary.cjs"]);
const THCS_PROVEN_TREE="c18c6778895feeb4a01dd11497745f572e704364";
const THCS_PRIOR_QA=["scripts/qa-thpt-exercise-release.cjs","scripts/test-math-learner-nav-library-r2.js","scripts/test-math-progress-backup-v1-browser.py","scripts/test-release-readiness-r1.js","scripts/test-thpt-g10-chiii-full-r03-release.cjs","scripts/test-thpt-g12-chiii-source-lock.cjs","scripts/test-thpt-g12-chiv-source-lock.cjs","scripts/test-thpt-g12-chv-source-lock.cjs","scripts/test-thpt-g12-chvi-release-source.cjs","scripts/test-thpt-topic-rw1-math-browser.py","scripts/test-written-anchor-discovery-r1.js","scripts/test-written-exercise-library-v1.js","scripts/thpt-g12-accepted-knowledge.cjs","scripts/test-thpt-q18-release-test-router.cjs",".github/workflows/qa-pr.yml"];
const THCS_PROGRESS_DELTA=["docs/assets/javascripts/math-progress-dashboard-v1.js","docs/assets/stylesheets/math-progress-dashboard-v1.css","docs/ban-do-ky-nang/index.md","docs/tien-do-hoc-tap/index.md","hooks/topic_markdown_fixes.py","scripts/test-math-learner-nav-library-r2-browser.py",".github/workflows/qa-pr.yml"];
const thcsSource=/^prototypes\/thcs\/content-drafts\/THCS_G[6-9]_CH(?:I|II|III|IV|V|VI|VII|VIII|IX|X)_(?:B\d{2}_CANONICAL\.md|ITEMS\.json|PLACEMENTS\.json|AUTHOR_SELF_QA\.md)$/;
const thcsV2=/^prototypes\/thpt\/(?:release-queue\/ready\/G[6-9]-SGK-CH[IVX]+-B\d{2}-B\d{2}\.md|release-handoffs\/G[6-9]-SGK-CH[IVX]+-B\d{2}-B\d{2}_HANDOFF_V2_\d{8}\.md)$/;
const splitRows=s=>s.trim().split(/\r?\n/).filter(Boolean);
const sort=a=>[...a].sort();
function thcsReleaseScope(status,manual=false){
 if(manual||!status.length)return false;
 const rows=status.map(l=>l.split("\t")),names=rows.map(r=>r[1]);
 if(new Set(names).size!==names.length||rows.some(r=>r.length!==2||!r[1]||r[1].includes("..")||r[1].includes("\\")))return false;
 if(!rows.every(([k,p])=>(k==="A"&&(thcsSource.test(p)||thcsV2.test(p)||p==="scripts/thpt-g12-accepted-knowledge.cjs"))||(k==="M"&&THCS_KNOWN_CHANGES.has(p))))return false;
 return names.some(p=>thcsSource.test(p))&&names.some(p=>thcsV2.test(p));
}
function requireJob(run,head,event,job,steps,api,allowFailedRun=false){
 const r=api("actions/runs/"+run),j=api("actions/jobs/"+job);
 assert.equal(r.head_sha,head);assert.equal(r.event,event);assert.equal(r.status,"completed");
 assert.equal(r.conclusion,allowFailedRun?"failure":"success");
 assert.equal(j.run_id,run);assert.equal(j.status,"completed");assert.equal(j.conclusion,"success");
 for(const name of steps)assert(j.steps.some(s=>s.name===name&&s.status==="completed"&&s.conclusion==="success"),"Missing actual gate "+name);
}
function thcsReuseProof(git,api,base,head="HEAD",manual=false){
 if(manual)return false; // preserve original explicit FULL/manual dispatch
 assert(/^[a-f0-9]{40}$/.test(base),"Missing base");
 const status=splitRows(git("diff","--no-renames","--name-status",base,head));
 if(!thcsReleaseScope(status,manual))return false;
 if(git("merge-base",base,head).trim()!==base)return false;
 const delta=(a,b)=>splitRows(git("diff","--no-renames","--name-only",a,b));
 const routing=delta(THCS_PROVEN_TREE,head);
 if(!routing.every(p=>THCS_ROUTING_CONTROLS.has(p)))return false;
 provePublishedSource(git,head);
 // Do not trust a green workflow with its meaningful jobs skipped.
 requireJob(48001136553,"76408e66cbe40c4cec4ab80b9a73af384c25faa6","push",147256249777,["Prove current source custody and actual static regressions","Current canonical product scoring and strict assembled build (no deploy)","Real current learner and fail-closed canonical boundaries (Chromium and WebKit)"],api);
 assert.deepEqual(sort(delta("76408e66cbe40c4cec4ab80b9a73af384c25faa6",THCS_PROVEN_TREE)),sort([".github/workflows/qa-pr.yml","scripts/qa-thpt-exercise-release.cjs"]));
 for(const [job,grade] of [[147267245526,10],[147267245760,11],[147267245806,12]]){
  requireJob(48004468120,THCS_PROVEN_TREE,"push",job,["Verify exact candidate and coverage selection","Build exact current canonical site for browser","Cover all current SGK routes and every practice role on real Chromium"],api);
  assert(api("actions/jobs/"+job).name.endsWith("G"+grade),"Wrong coverage shard");
 }
 // Real THCS six-chapter browser proof and library/Topic regression.
 const pilotSteps=["Lock exact pilot scope and prove fail-closed classification","Run source contracts for the affected route owners","Build once and smoke-test affected entry routes"];
 requireJob(47982548639,"51faa20cfc8136df594ec3ba6875f7ce16126b05","push",147195065742,pilotSteps,api);
 requireJob(47984985718,"115ce83719ab084db4c359f9af8d5851fc465cdc","push",147203136623,pilotSteps,api);
 assert(delta("115ce83719ab084db4c359f9af8d5851fc465cdc","5704ab3070c619b9f40bfee9a4f9031a8aaef626").every(p=>THCS_PROGRESS_DELTA.includes(p)),"unexpected progress delta");
 assert(delta("5704ab3070c619b9f40bfee9a4f9031a8aaef626",THCS_PROVEN_TREE).every(p=>THCS_PRIOR_QA.includes(p)),"changed product since THCS proof");
 // The progress hook addition is scoped ONLY to dashboard/skill map; preserve
 // prior browser coverage of SGK, library and Topics. The new progress and
 // backup tests must actually run on this PR, not be inferred from an old FAIL.
 const hook="hooks/topic_markdown_fixes.py",old=git("show","115ce83719ab084db4c359f9af8d5851fc465cdc:"+hook).trimEnd(),next=git("show",head+":"+hook).trimEnd();
 let i=next.indexOf("def _thcs_progress_index():"),j=next.indexOf("def on_post_page",i);
 assert(i>=0&&j>i);const without=next.slice(0,i)+next.slice(j);
 i=without.indexOf('    if src in ("tien-do-hoc-tap/index.md","ban-do-ky-nang/index.md")');j=without.indexOf("    match=re.fullmatch",i);
 assert(i>=0&&j>i);assert.equal(without.slice(0,i)+without.slice(j),old,"non-progress hook changed");
 const browser="scripts/test-math-learner-nav-library-r2-browser.py",oldBrowser=git("show","115ce83719ab084db4c359f9af8d5851fc465cdc:"+browser).trimEnd(),newBrowser=git("show",head+":"+browser).trimEnd();
 i=newBrowser.indexOf('if "--thcs-journey" in sys.argv:');j=newBrowser.indexOf('if "--sgk-g6" in sys.argv:',i);assert(i>=0&&j>i);assert.equal(newBrowser.slice(0,i)+newBrowser.slice(j),oldBrowser);
 console.log("PASS THCS SGK exact current product/source/browser proof; only routing controls changed; remaining PR checks are mandatory");
 return true;
}
function proveTopicPrior(api,wave){
 const job={rw1:147218918196,rw2:147218918494}[wave];assert(job,"No prior PASS for requested Topic shard");
 requireJob(47989768471,"6e867d1cd2f1c0471f2b876e04befc2b04674633","pull_request",job,["Exact source and protected scope gate","Strict build (not full-site browser audit)","Published Topic navigation source preflight","Knowledge outcomes — Markdown/HTML/MathJax, Chromium/WebKit, 390/820/1440"],api,true);
 console.log("PASS exact prior Topic shard "+wave+"; product inputs unchanged, binding fix is separately tested by the remaining shard");
}
function proveThcsPr(git,api,base,head="HEAD"){
 const sha=git("rev-parse",head).trim(),prs=api("commits/"+sha+"/pulls").filter(p=>p.merged_at&&p.merge_commit_sha===sha&&p.base.ref==="main"&&p.base.sha===base&&p.head.repo.full_name===process.env.GITHUB_REPOSITORY);
 assert.equal(prs.length,1,"Expected one merged same-repository PR with exact base");const p=prs[0],prHead=p.head.sha;
 assert.equal(git("rev-parse",prHead+"^{tree}").trim(),git("rev-parse",sha+"^{tree}").trim(),"Production tree differs from checked PR");
 assert.equal(git("merge-base",base,prHead).trim(),base);
 const all=api("actions/runs?head_sha="+prHead+"&event=pull_request&per_page=100");assert(all.total_count<=100,"Incomplete run list");
 const latest=new Map();for(const r of all.workflow_runs.filter(r=>r.head_sha===prHead&&r.event==="pull_request").sort((a,b)=>b.id-a.id))if(!latest.has(r.name))latest.set(r.name,r);
 const required=["Roadmap PR Quality","THPT R4 MkDocs Preview QA (no deploy)","THPT Topic Knowledge shared math and tab QA (no deploy)","THPT SGK 79 single active learner source (no deploy)","THPT One Standard Governance QA (no release)","THPT Shared Bank Topic Intake (no deploy)","THPT Topic V2 Intake and Source-Scope QA (no deploy)","THPT Safe Main Push Deploy Scope QA (no deploy)","G Learning branding QA","Scoped SGK Lesson Release QA (no deploy)","Skill assessment pilot QA","Math Lab 25 RELEASE intake QA (NO DEPLOY)","THPT Topic01 source-locked release QA (NO DEPLOY)","SGK Golden First Paint QA (no deploy)"];
 for(const name of required)assert(latest.get(name)?.status==="completed"&&latest.get(name)?.conclusion==="success","Required exact PR workflow missing or failed: "+name);
 for(const r of latest.values())assert(r.status==="completed"&&r.conclusion==="success",r.name);
 const requireSteps=(workflow,jobName,steps)=>{const r=latest.get(workflow),data=api("actions/runs/"+r.id+"/jobs?per_page=100");assert(data.total_count<=100);const j=data.jobs.find(j=>j.name===jobName);assert(j?.conclusion==="success",jobName);for(const name of steps)assert(j.steps.some(s=>s.name===name&&s.conclusion==="success"),"Mandatory PR step missing "+name)};
 requireSteps("Roadmap PR Quality","Classify PR and validate authoring/manifest integrity",["Enforce V2 source-locked handoff for newly added READY manifests","Decide whether expensive all-site Roadmap QA is actually relevant"]);
 requireSteps("Roadmap PR Quality","verify",["Select verified current THCS SGK release","Verify THCS current source and route contract","Actual THCS progress and backup protection"]);
 requireSteps("THPT R4 MkDocs Preview QA (no deploy)","Build R4 preview without deployment",["Select verified current THCS SGK release","Verify current canonical publication artifact"]);
 for(const wave of ["rw1","rw2","tail"])requireSteps("THPT Topic Knowledge shared math and tab QA (no deploy)","topic-rw1 ("+wave+")",["Select verified current THCS SGK release",wave==="tail"?"Knowledge outcomes — Markdown/HTML/MathJax, Chromium/WebKit, 390/820/1440":"Reuse actual successful Topic shard"]);
 console.log("PASS exact merged PR tree, actual required workflows and current gate steps");
}
function thcsReleaseSelfTest(){
 const rows=["A\tprototypes/thcs/content-drafts/THCS_G6_CHI_B01_CANONICAL.md","A\tprototypes/thpt/release-queue/ready/G6-SGK-CHI-B01-B07.md","M\tdocs/assets/javascripts/learner-evidence-v1.js"];
 assert(thcsReleaseScope(rows));assert(!thcsReleaseScope(rows,true));assert.equal(thcsReuseProof(()=>{throw Error("must not run git for manual FULL")},()=>{throw Error("must not fetch receipt for manual FULL")},"origin/main","HEAD",true),false);assert(!thcsReleaseScope(rows.slice(2)));
 for(const p of ["docs/assets/data/assessment/private.json","docs/assets/javascripts/firebase-gemini-v1.js","mkdocs.yml","docs/thpt-preview/sgk/chuong-i/bai-1.md","unknown"])assert(!thcsReleaseScope([...rows,"M\t"+p]));
 assert(!thcsReleaseScope([...rows,"D\t"+rows[0].split("\t")[1]]));assert(!thcsReleaseScope([...rows,rows[0]]));
 const a={head_sha:"a".repeat(40),event:"push",status:"completed",conclusion:"success"},j={run_id:1,status:"completed",conclusion:"success",steps:[{name:"required",status:"completed",conclusion:"success"}]};
 const api=(r)=>r.includes("/runs/")?a:j;
 requireJob(1,a.head_sha,"push",2,["required"],api);
 for(const state of ["skipped","failure","cancelled"]){assert.throws(()=>requireJob(1,a.head_sha,"push",2,["required"],r=>r.includes("/runs/")?a:{...j,steps:[{...j.steps[0],conclusion:state}]}))}
 assert.throws(()=>requireJob(1,"b".repeat(40),"push",2,["required"],api));
 console.log("PASS THCS release scope and exact evidence negative fixtures");
}

module.exports={provePublishedSource,isPublishedInput,PUBLISHED_SOURCE,thcsReleaseScope,thcsReuseProof,requireJob};
if(require.main===module){
if(process.argv.includes("--self-test-thcs-release"))thcsReleaseSelfTest();
else if(process.argv.includes("--thcs-release-plan")||process.argv.includes("--thcs-prove-pr")||process.argv.includes("--thcs-topic-prior")){
 const cp=require("node:child_process"),git=(...a)=>cp.execFileSync("git",a,{cwd:root,encoding:"utf8",maxBuffer:32*1024*1024});
 const api=p=>JSON.parse(cp.execFileSync("gh",["api","repos/"+process.env.GITHUB_REPOSITORY+"/"+p],{encoding:"utf8",maxBuffer:16*1024*1024}));
 if(process.argv.includes("--thcs-release-plan")){
  const verified=thcsReuseProof(git,api,process.env.BASE_SHA,"HEAD",process.env.GITHUB_EVENT_NAME==="workflow_dispatch");
  if(process.env.GITHUB_OUTPUT)fs.appendFileSync(process.env.GITHUB_OUTPUT,"verified="+verified+"\n");
  console.log("THCS_RELEASE_PLAN "+JSON.stringify({verified}));
 }else{
  assert(thcsReuseProof(git,api,process.env.BASE_SHA),"Current product proof unavailable");
  if(process.argv.includes("--thcs-topic-prior"))proveTopicPrior(api,process.argv.at(-1));
  else proveThcsPr(git,api,process.env.BASE_SHA);
 }
}
else if(process.argv.includes("--self-test-published-source"))publishedSourceSelfTest();
else if(process.argv.includes("--published-source")){
 const git=(...args)=>require("node:child_process").execFileSync("git",args,{cwd:root,encoding:"utf8",maxBuffer:16*1024*1024});
 console.log("PASS PUBLISHED_SOURCE_CUSTODY "+JSON.stringify(provePublishedSource(git)));
}
else if(process.argv.includes("--self-test"))selfTest();
else{
 const x=detect();
 console.log("Q18_RELEASE_TEST_ROUTE "+JSON.stringify(x));
 if(process.env.GITHUB_OUTPUT)fs.appendFileSync(process.env.GITHUB_OUTPUT,"candidate="+(x.mode==="KNOWLEDGE_MODEL_B"?"true":"false")+"\n");
}
}
