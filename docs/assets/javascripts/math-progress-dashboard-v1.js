/* Dashboard v1: descriptive learner counts only, never regrade or derive mastery. */
(() => {
  "use strict";
  const safeNum=x=>typeof x==="number"&&Number.isFinite(x)&&x>=0?x:0;
  const safeObj=x=>x&&typeof x==="object"&&!Array.isArray(x)?x:{};
  const parse=(storage,key)=>{
    let raw;
    try{raw=storage.getItem(key);}catch(_){return {state:"unavailable"};}
    if(raw===null)return {state:"empty"};
    try{const value=JSON.parse(raw);return value&&typeof value==="object"&&!Array.isArray(value)?{state:"ok",value}:{state:"invalid"};}catch(_){return {state:"invalid"};}
  };
  const summarize=(storage)=>{
    const practice=parse(storage,"toan-thcs-practice-v1");
    const readiness=parse(storage,"toan-thcs-assessment-v1");
    const p=safeObj(practice.value);
    const questionRows=Object.entries(safeObj(p.questions)).map(([id,v])=>({id,attempted:safeNum(v?.attempted),correct:safeNum(v?.correct)}));
    const attempted=questionRows.reduce((n,q)=>n+q.attempted,0);
    const correct=questionRows.reduce((n,q)=>n+q.correct,0);
    const tags=Object.entries(safeObj(p.tags)).map(([id,v])=>({
      id,attempted:safeNum(v?.attempted),correct:safeNum(v?.correct),
      assisted:safeNum(v?.hinted_attempts)
    })).filter(r=>r.attempted>0).sort((a,b)=>b.attempted-a.attempted||a.id.localeCompare(b.id));
    const assessments=Object.entries(safeObj(readiness.value?.assessments)).flatMap(([id,v])=>
      Array.isArray(v?.attempts)?v.attempts.filter(a=>a&&typeof a.submitted_at==="string").map(a=>({
        id,at:a.submitted_at,correct:safeNum(a.correct),total:safeNum(a.total),
        readiness_state:a.readiness_state||""
      })):[]
    ).sort((a,b)=>Date.parse(b.at||"")-Date.parse(a.at||""));
    return {
      source_states:{practice:practice.state,readiness:readiness.state},
      practice:{attempted,correct,unique_questions:questionRows.filter(x=>x.attempted>0).length,skills:tags},
      readiness:{submitted:assessments.length,distinct_assessments:new Set(assessments.map(a=>a.id)).size,recent:assessments.slice(0,5)}
    };
  };
  // Only explicit route-bound receipts are attributable to the SGK journey.
  // Legacy shared counters have no route; do not subtract or relabel them as Topic.
  const summarizeSgk=(storage,index,separateChecks=true)=>{
    if(index?.schema!=="slm-thcs-progress-read-v1"||!Array.isArray(index.chapters))throw Error("Invalid SGK progress index");
    const parsed=parse(storage,"toan-thcs-practice-v1"),known=new Map(),chapters=[];
    for(const c of index.chapters){
      const prefix="thpt-sgk-g"+c.grade+"-"+c.chapter.toLowerCase()+"-";
      if(known.has(prefix))throw Error("Duplicate chapter");
      const items=new Map(),lessons=c.lessons.map(l=>{
        const row={number:l.number,title:l.title,route:l.route,attempts:0,right:0,skills:{}};
        for(const q of l.items){
          if(items.has(q.id))throw Error("Duplicate chapter item");
          items.set(q.id,{version:q.version,skills:q.skills,lesson:row});
        }
        return row;
      });
      const chapter={grade:c.grade,chapter:c.chapter,title:c.title,lessons};
      known.set(prefix,{items,chapter,selfCheck:safeObj(index.self_checks?.[c.grade+":"+c.chapter])});chapters.push(chapter);
    }
    let attempts=0,right=0,latest=null,latestWrong=null,unmatched=0;
    const selfChecks=[];
    const data=safeObj(parsed.value);
    for(const [receiptId,receipt] of Object.entries(safeObj(data.thpt_submission_receipts))){
      const match=/^thpt-sgk-g[6-9]-ch[ivx]+-/.exec(receiptId);
      if(!match)continue;
      const owner=known.get(match[0]),seen=new Set();
      if(!Array.isArray(receipt?.items))continue;
      if(separateChecks&&(receipt.activity==="selfcheck"||(!receipt.activity&&receipt.items.length>1))){
        const rows=receipt.items;
        const at=Date.parse(receipt.submitted_at);
        if(owner&&Number.isFinite(at)&&rows.length&&rows.length===Object.keys(owner.selfCheck).length
          &&new Set(rows.map(q=>q?.id)).size===rows.length
          &&rows.every(q=>typeof q?.correct==="boolean"&&Object.hasOwn(owner.selfCheck,q.id)&&owner.selfCheck[q.id]===q.version))
          selfChecks.push({at,correct:rows.filter(q=>q.correct).length,total:rows.length,title:owner.chapter.title});
        else unmatched+=rows.length;
        continue;
      }
      for(const q of receipt.items){
        if(!q||typeof q.correct!=="boolean"||seen.has(q.id))continue;
        seen.add(q.id);
        const item=owner?.items.get(q.id);
        if(!item||item.version!==q.version){unmatched++;continue;}
        const l=item.lesson;l.attempts++;attempts++;if(q.correct){l.right++;right++;}
        for(const k of new Set(Array.isArray(item.skills)?item.skills:[])){
          if(typeof k!=="string"||!k)continue;
          if(!Object.hasOwn(l.skills,k))Object.defineProperty(l.skills,k,{value:{attempts:0,right:0},enumerable:true});
          l.skills[k].attempts++;if(q.correct)l.skills[k].right++;
        }
        const at=Date.parse(receipt.submitted_at);
        if(Number.isFinite(at)){
          const activity={at,title:l.title,route:l.route};
          if(!latest||at>=latest.at)latest=activity;
          if(!q.correct&&(!latestWrong||at>=latestWrong.at))latestWrong=activity;
        }
      }
    }
    return {state:parsed.state,chapters,attempts,right,latest,latestWrong,unmatched,selfChecks,skillLabels:safeObj(index.skill_labels),done:chapters.flatMap(c=>c.lessons).filter(l=>l.attempts).length,total:chapters.flatMap(c=>c.lessons).length};
  };
  const summarizeTopics=(storage,index)=>{
    if(!Array.isArray(index?.topics))throw Error("Invalid topic catalog");
    const practice=parse(storage,"toan-thcs-practice-v1");
    const assessments=parse(storage,"toan-thcs-assessment-v1");
    const records=safeObj(practice.value?.thcs_topic_progress);
    let latest=null,latestWrong=null,attempts=0,right=0,done=0;
    const topics=index.topics.filter(topic=>!topic.slug.startsWith("01-")).map(topic=>{
      const record=safeObj(records[topic.slug]);
      const n=safeNum(record.attempted),correct=Math.min(n,safeNum(record.correct));
      attempts+=n;right+=correct;if(n)done++;
      const activity=event=>{
        const at=Date.parse(event?.at);
        if(!n||!Number.isFinite(at))return null;
        return {at,title:topic.title,route:topic.route+(event.part==="practice"?"bai-tap/":"")};
      };
      const recent=activity(Array.isArray(record.recent)?record.recent.at(-1):null);
      const wrong=record.latest_wrong?.correct===false?activity(record.latest_wrong):null;
      if(recent&&(!latest||recent.at>=latest.at))latest=recent;
      if(wrong&&(!latestWrong||wrong.at>=latestWrong.at))latestWrong=wrong;
      return {...topic,attempts:n,right:correct};
    });
    const known=new Map(topics.map(t=>[t.slug,t.title]));
    const selfChecks=Object.values(safeObj(assessments.value?.assessments)).flatMap(row=>
      Array.isArray(row?.attempts)?row.attempts.flatMap(a=>{
        const at=Date.parse(a?.submitted_at);
        return known.has(a?.topic)&&Number.isFinite(at)&&Number.isSafeInteger(a.total)&&a.total>0&&Number.isSafeInteger(a.correct)&&a.correct>=0&&a.correct<=a.total
          ?[{at,correct:a.correct,total:a.total,title:known.get(a.topic)}]:[];
      }):[]);
    return {state:practice.state,assessmentState:assessments.state,topics,attempts,right,done,latest,latestWrong,selfChecks};
  };
  const api=Object.freeze({summarize,summarizeSgk,summarizeTopics});
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
  if(typeof document==="undefined")return;
  const el=(tag,className="",value=null)=>{
    const n=document.createElement(tag);
    if(className)n.className=className;
    if(value!==null)n.textContent=String(value);
    return n;
  };
  const fmt=(v)=>new Intl.NumberFormat("vi-VN").format(v);
  const safeDate=s=>{
    const d=new Date(s);
    return Number.isNaN(d.getTime())?"Không rõ thời điểm":new Intl.DateTimeFormat("vi-VN",{day:"2-digit",month:"2-digit",year:"numeric"}).format(d);
  };
  const progressLink=(title,href)=>{
    const a=el("a","mpd-action mpd-primary",title);
    a.href=href;return a;
  };
  const fold=title=>{
    const details=el("details","mpd-journey-fold");
    details.append(el("summary","",title));return details;
  };
  const progressRow=(title,route,right,attempts)=>{
    const row=el("div","mpd-journey-row"),link=el("a","",title);link.href=route;
    row.append(link,el("span","",attempts?fmt(right)+"/"+fmt(attempts)+" lượt đúng":"Chưa có kết quả"));
    return row;
  };
  const showProgress=(root,sgk,topic,legacy)=>{
    root.replaceChildren();
    const bad=["invalid","unavailable"];
    if(bad.includes(sgk.state)){
      const warning=el("p","mpd-warning","Không đọc được dữ liệu luyện tập trên thiết bị này. Tiến độ đã lưu không bị ghi đè.");
      warning.setAttribute("role","alert");root.append(warning);
    }
    const grid=el("div","mpd-journey-columns");
    for(const [id,title,stats,url,unitLabel,total] of [
      ["sgk","Theo SGK",sgk,"../hoc-theo-lop/","Bài đã luyện",sgk.total],
      ["topic","Theo Chuyên đề",topic,"../kien-thuc/","Chuyên đề đã luyện",topic.topics.length]
    ]){
      const box=el("section","mpd-panel");box.dataset.thcsJourney=id;
      box.append(el("h2","",title));
      const metrics=el("div","mpd-journey-metrics");
      for(const [key,label,value] of [
        ["units",unitLabel,fmt(stats.done)+"/"+fmt(total)],
        ["ratio","Lượt đúng / lượt trả lời",fmt(stats.right)+"/"+fmt(stats.attempts)],
        ["accuracy","Tỷ lệ đúng",stats.attempts?Math.round(100*stats.right/stats.attempts)+"%":"—"]
      ]){
        const cell=el("div");cell.dataset.progressMetric=key;
        cell.append(el("small","",label),el("strong","",bad.includes(stats.state)?"—":value));metrics.append(cell);
      }
      box.append(metrics);
      if(stats.latest)box.append(el("p","","Gần nhất: "+stats.latest.title+" · "+safeDate(stats.latest.at)));
      else if(!bad.includes(stats.state))box.append(el("p","","Chưa có lượt luyện được ghi nhận cho nhánh này."));
      box.append(progressLink(stats.latest?"Mở lại nội dung gần nhất":"Chọn nội dung để học",stats.latest?.route||url));
      if(stats.latestWrong){
        const review=el("a","mpd-stat-link","Ôn lại chỗ sai: "+stats.latestWrong.title);
        review.href=stats.latestWrong.route;box.append(review);
      }
      grid.append(box);
    }
    root.append(grid);
    if(!bad.includes(sgk.state)){
      if(sgk.attempts+topic.attempts)root.append(el("p","mpd-footnote","Hai nhánh: "+fmt(sgk.right+topic.right)+"/"+fmt(sgk.attempts+topic.attempts)+" lượt đúng trong các lượt luyện tập xác định được."));

      const detail=el("section","mpd-panel");detail.append(el("h2","","Chi tiết luyện tập"));
      const lower=fold("Theo lớp, chương và bài");
      for(const grade of [6,7,8,9]){
        const g=fold("Lớp "+grade);
        for(const chapter of sgk.chapters.filter(c=>c.grade===grade)){
          const c=fold("Chương "+chapter.chapter.slice(2)+" · "+chapter.title);
          for(const l of chapter.lessons)c.append(progressRow(l.title,l.route,l.right,l.attempts));
          g.append(c);
        }lower.append(g);
      }
      const topics=fold("Theo mảng kiến thức và chuyên đề"),groups=new Map();
      for(const t of topic.topics){
        if(!groups.has(t.group)){const g=fold(t.group);groups.set(t.group,g);topics.append(g);}
        groups.get(t.group).append(progressRow(t.title,t.route,t.right,t.attempts));
      }
      detail.append(lower,topics);root.append(detail);
    }
    const history=fold("Tự kiểm tra đã nộp");
    for(const [label,rows,state] of [["SGK",sgk.selfChecks,sgk.state],["Chuyên đề",topic.selfChecks,topic.assessmentState]]){
      history.append(el("h3","",label));
      if(bad.includes(state))history.append(el("p","","Không đọc được lịch sử của nhánh này."));
      else if(!rows.length)history.append(el("p","","Chưa có bài nộp được xác định."));
      else {
        const list=el("ul","mpd-activity-list");
        for(const row of rows.slice().sort((a,b)=>b.at-a.at).slice(0,5)){
          const item=el("li");item.append(el("span","",row.title+" · "+safeDate(row.at)),el("strong","",fmt(row.correct)+"/"+fmt(row.total)+" câu đúng"));list.append(item);
        }
        history.append(el("p","",fmt(rows.length)+" lượt nộp đang được lưu trên thiết bị."),list);
      }
    }
    history.append(el("p","mpd-footnote","Đề giấy và bài tự luận tự đối chiếu không được tính vào điểm tự kiểm tra tương tác."));
    root.append(history);
    if(legacy.practice.attempted||legacy.readiness.submitted||sgk.unmatched){
      const prior=fold("Số liệu chung đã lưu");
      prior.append(el("p","","Lịch sử cũ và lượt chưa đủ thông tin vẫn được giữ nguyên. Số liệu chung có thể trùng với số liệu theo nhánh; không cộng hai phần."));
      if(legacy.practice.attempted)prior.append(el("p","",fmt(legacy.practice.correct)+"/"+fmt(legacy.practice.attempted)+" lượt đúng trong bộ đếm chung."));
      if(legacy.readiness.submitted)prior.append(el("p","",fmt(legacy.readiness.submitted)+" lượt nộp trong lịch sử tự kiểm tra đã lưu."));
      if(sgk.unmatched)prior.append(el("p","",fmt(sgk.unmatched)+" lượt SGK thuộc phiên bản chưa đối chiếu."));
      root.append(prior);
    }
  };
  const showJourney=(root,result,skillsOnly)=>{
    root.replaceChildren();
    if(["invalid","unavailable"].includes(result.state)){root.append(el("p","mpd-warning","Không đọc được dữ liệu học tập. Dữ liệu cũ không bị thay đổi."));return;}
    const link=(title,href)=>{const a=el("a","mpd-action mpd-primary",title);a.href=href;return a;};
    const grid=el("div","mpd-journey-columns");
    const sgk=el("section","mpd-panel"),topic=el("section","mpd-panel");
    sgk.dataset.thcsJourney="sgk";topic.dataset.thcsJourney="topic";
    sgk.append(el("h2","",skillsOnly?"Theo SGK":"Tiến độ theo SGK"));
    topic.append(el("h2","",skillsOnly?"Theo Chuyên đề":"Tiến độ theo Chuyên đề"));
    if(!skillsOnly){
      sgk.append(el("p","",result.latest?"Bài có kết quả gần nhất: "+result.latest.title:"Chưa có kết quả SGK được xác định theo hành trình."));
      const metrics=el("div","mpd-journey-metrics");
      for(const [key,label,value] of [["units","Bài có kết quả",result.done+"/"+result.total],["ratio","Lượt đúng / Lượt trả lời",result.right+"/"+result.attempts],["accuracy","Tỷ lệ đúng",result.attempts?Math.round(100*result.right/result.attempts)+"%":"—"]]){
        const cell=el("div");cell.dataset.progressMetric=key;cell.append(el("small","",label),el("strong","",value));metrics.append(cell);
      }sgk.append(metrics);
    }else sgk.append(el("p","","Xem các kỹ năng có lượt trả lời đã xác định theo SGK. Không suy ra điểm thành thạo."));
    sgk.append(link(result.latest?"Tiếp tục học":"Học",result.latest?.route||"../hoc-theo-lop/"));
    topic.append(el("p","","Dữ liệu luyện tập cũ dùng chung giữa các hành trình; chưa thể tách chính xác số lượt Chuyên đề. Xem bằng chứng đã lưu ở phần bên dưới."),link("Học","../kien-thuc/"));
    grid.append(sgk,topic);root.append(grid);
    const outer=el("section","mpd-panel");outer.append(el("h2","",skillsOnly?"Nội dung đã luyện theo SGK":"Tiến độ chi tiết"));
    for(const grade of [6,7,8,9]){
      const gd=el("details","mpd-journey-fold");gd.append(el("summary","","Lớp "+grade));
      for(const c of result.chapters.filter(c=>c.grade===grade)){
        const cd=el("details","mpd-journey-fold");cd.append(el("summary","","Chương "+c.chapter.slice(2)+" · "+c.title));
        for(const l of c.lessons){
          const row=el("div","mpd-journey-row"),name=el("a","",l.title);name.href=l.route;
          row.append(name,el("span","",l.attempts?l.right+"/"+l.attempts+" lượt đúng":"Chưa có kết quả"));
          if(skillsOnly&&Object.keys(l.skills).length){
            const ul=el("ul");let unnamed=0;
            for(const [id,s] of Object.entries(l.skills)){
              const label=Object.hasOwn(result.skillLabels,id)?result.skillLabels[id]:null;
              if(typeof label==="string"&&label.trim())ul.append(el("li","",label+" · "+s.right+"/"+s.attempts+" lượt đúng"));
              else unnamed++;
            }
            if(unnamed)ul.append(el("li","",unnamed+" nhóm kỹ năng đã luyện chưa có tên hiển thị; xem nội dung bài học."));
            row.append(ul);
          }
          cd.append(row);
        }gd.append(cd);
      }outer.append(gd);
    }
    root.append(outer,el("p","mpd-footnote","Chỉ tính lượt có receipt khớp hành trình, ID và phiên bản học liệu hiện hành; không chấm lại. "+(result.unmatched?"Có "+result.unmatched+" lượt SGK thuộc phiên bản hoặc nội dung chưa đối chiếu; vẫn giữ nguyên trong lịch sử. ":"")+"Các thống kê chung bên dưới có thể bao gồm các lượt này; không cộng hai nhóm số liệu."));
  };
  const boot=()=>{
    const indexNode=document.getElementById("slm-thcs-progress-index");
    if(indexNode)for(const root of document.querySelectorAll("[data-thcs-journey-read]")){
      try{
        const index=JSON.parse(indexNode.textContent),skills=root.dataset.thcsJourneyRead==="skills";
        if(!skills){
          const details=JSON.parse(document.getElementById("slm-thcs-progress-details").textContent);
          if(details?.schema!=="slm-thcs-progress-details-v1")throw Error("Invalid progress details");
          index.topics=details.topics;index.self_checks=details.self_checks;
        }
        const sgk=summarizeSgk(localStorage,index,!skills);
        if(skills)showJourney(root,sgk,true);
        else showProgress(root,sgk,summarizeTopics(localStorage,index),summarize(localStorage));
        root.dataset.journeyReady="true";
      }catch(err){root.replaceChildren(el("p","mpd-warning","Chưa thể đọc tiến độ. Dữ liệu đã lưu không bị thay đổi."));root.dataset.journeyReady="error";}
    }
  };
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);
  else boot();
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)boot();});
  document.addEventListener("math-progress-restored",boot);
})();
