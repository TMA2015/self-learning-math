"use strict";
// Frozen accepted learner successors; not an additional gate or academic verdict.
// #1132 release 76cddd2ac85e80e432af95867418f84215ff66fd;
// B18 canonical First Try binding #1091 R04 931d8c0794e05282dc65919b1cf8d44f1ec36eeb.
// Original academic source/receipt and bank checks remain in callers.
const assert=require("node:assert/strict");
const accepted={
  "9": "7a5347fb73d57a5aedcba38e1af307756ce825d6",
  "10": "258f6f979dc2edb06bab567cee45fedf8f91a326",
  "11": "5516601a42da27cd40fc4bac6eee0d1df6bbf493",
  "12": "f0f813cb6be170b9147bbfc53c0b06d4d84948eb",
  "13": "68de09a43e0147c41364f819cf96aa576403155d",
  "14": "c974d95ffd02f277fbd80494086547698ff52476",
  "15": "64916d29eba76410ed5b17d20afeaa5fb487a1d8",
  "16": "1f468acf94a5185c866c51135775590ef9f56eb8",
  "17": "2f5dd67ac4d1a2816f8ccd39d482957092462ad8",
  "18": "7dbab922e8a7796a74dfc0f4a03f191a40316330",
  "19": "f86d56ce42026bfdc4760cc935e47bffc49b071a"
};
function acceptedKnowledge(n,page,blob){
 assert.equal(blob,accepted[n],"Exact accepted Golden learner source B"+n);
 assert.deepEqual([...page.matchAll(/^=== "([^"]+)"$/gm)].map(m=>m[1]),["Khám phá kiến thức","Kiến thức SGK","Ví dụ","Lỗi thường gặp"]);
 const panels=page.split(/^=== "[^"]+"$/m).slice(1);
 assert.equal(panels.length,4);
 assert(panels.every((s,i)=>new RegExp("^ {4}### "+(i+1)+"\\.","m").test(s)),"Four numbered Golden panels B"+n);
 assert(/^ {4}\*\*Vận dụng\.\*\*/m.test(panels[0]),"Discovery application B"+n);
 assert(/^ {4}\?\?\? question "Đối chiếu"/m.test(panels[0]),"Voluntary disclosure B"+n);
 assert(page.includes('href="../luyen-tap/#b'+String(n).padStart(2,"0")+'-core"'),"Core/Practice route B"+n);
 assert(page.includes('href="../"'),"Chapter overview route B"+n);
 // ChV navigation reaches END via chapter overview, not a direct lesson link.
 if(n<14||n>17)assert(page.includes('href="../tu-kiem-tra-chuong/"'),"END route B"+n);
 assert(!/data-(?:thpt-readiness|mastery-credit|mastery-write|thpt-final|g12-chapter-selfcheck)/i.test(page),"Protected assessment markers in knowledge B"+n);
}
module.exports=acceptedKnowledge;
