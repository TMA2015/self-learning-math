(() => {
  "use strict";

  const STORAGE_KEY = "toan-thcs-practice-v1";
  const MAX_SIGNAL_EVENTS = 100;
  const MAX_SIGNAL_WEIGHT = 2;
  const MAX_RECENT_TOPIC_ANSWERS = 100;
  const object = value => !!value && typeof value === "object" && !Array.isArray(value);

  const normalize = (data) => ({
    questions: data?.questions && typeof data.questions === "object" ? data.questions : {},
    tags: data?.tags && typeof data.tags === "object" ? data.tags : {},
    observed_signals: Array.isArray(data?.observed_signals) ? data.observed_signals.slice(-MAX_SIGNAL_EVENTS) : [],
    ...(object(data?.thcs_topic_progress) ? {thcs_topic_progress:data.thcs_topic_progress} : {}),
    ...(data?.thpt_submission_receipts && typeof data.thpt_submission_receipts === "object" && !Array.isArray(data.thpt_submission_receipts) ? {thpt_submission_receipts:data.thpt_submission_receipts} : {})
  });

  const load = () => {
    try { return normalize(JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}); }
    catch (_) { return normalize({}); }
  };

  const save = (stats) => {
    try {
      const existing = localStorage.getItem(STORAGE_KEY);
      // A malformed historical value must not be silently overwritten by a
      // fresh session. Keep the original bytes for deliberate recovery.
      if (existing !== null) {
        try { if (!object(JSON.parse(existing))) return { ok: false, reason: "CORRUPT_PREVIOUS_DATA" }; }
        catch (_) { return { ok: false, reason: "CORRUPT_PREVIOUS_DATA" }; }
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(normalize(stats)));
      return { ok: true, reason: null };
    } catch (_) {
      return { ok: false, reason: "WRITE_FAILED" };
    }
  };

  const questionSkills = (question) => {
    const value = question?.tags?.skill;
    return Array.isArray(value) ? value.filter(Boolean) : [value].filter(Boolean);
  };

  const recordCounters = (record, correct, hintsUsed, fullSolutionViewed = false) => {
    record.attempted = Number(record.attempted || 0) + 1;
    if (correct) record.correct = Number(record.correct || 0) + 1;
    if (fullSolutionViewed) record.full_solution_views = Number(record.full_solution_views || 0) + 1;
    if (hintsUsed > 0 || fullSolutionViewed) {
      record.hinted_attempts = Number(record.hinted_attempts || 0) + 1;
      record.hints_used = Number(record.hints_used || 0) + Math.max(hintsUsed, Number(fullSolutionViewed));
    }
    if (correct) {
      if (fullSolutionViewed) record.correct_after_full_solution = Number(record.correct_after_full_solution || 0) + 1;
      if (hintsUsed > 0 || fullSolutionViewed) record.correct_with_hint = Number(record.correct_with_hint || 0) + 1;
      else record.correct_without_hint = Number(record.correct_without_hint || 0) + 1;
    }
  };

  const extractSignal = (question, selectedIndex) => {
    if (!Number.isInteger(selectedIndex)) return null;
    const raw = question?.option_evidence?.[String(selectedIndex)];
    if (!raw?.signal) return null;
    return {
      code: String(raw.signal),
      weight: Math.max(1, Math.min(MAX_SIGNAL_WEIGHT, Number(raw.signal_weight || 1))),
      feedback_hint: String(raw.feedback_hint || "").trim() || null
    };
  };

  // Both individual and whole-submit learning use the SAME existing counters.
  const accumulateAnswer = (data, { question, correct, hintsUsed = 0, fullSolutionViewed = false, selectedIndex = null }) => {
    const qRecord = data.questions[question.id] || { attempted: 0, correct: 0 };
    recordCounters(qRecord, correct, hintsUsed, fullSolutionViewed);
    data.questions[question.id] = qRecord;

    const skills = questionSkills(question);
    skills.forEach((skill) => {
      const skillRecord = data.tags[skill] || { attempted: 0, correct: 0 };
      recordCounters(skillRecord, correct, hintsUsed, fullSolutionViewed);
      data.tags[skill] = skillRecord;
    });

    const signal = correct ? null : extractSignal(question, selectedIndex);
    if (signal) {
      data.observed_signals.push({
        code: signal.code,
        signal_weight: signal.weight,
        feedback_hint: signal.feedback_hint,
        question_id: question.id,
        skill: skills[0] || null,
        observed_at: new Date().toISOString()
      });
      data.observed_signals = data.observed_signals.slice(-MAX_SIGNAL_EVENTS);
    }

    return signal;
  };

  // The active learner route, not an item ID or a historical counter, supplies
  // the journey. The same question can legitimately be answered in both paths.
  const topicOnRoute = () => {
    const match = (window.location?.pathname || "").match(/\/kien-thuc\/((?:0[2-9]|1[0-9]|2[0-5])-[a-z0-9]+(?:-[a-z0-9]+)*)(?:\/(?:bai-tap|core))?\/(?:index\.html)?$/);
    return match?.[1] || null;
  };
  const recordTopicProgress = (data, entry) => {
    const topic = topicOnRoute();
    if (!topic || typeof entry.correct !== "boolean" || typeof entry.question.id !== "string") return;
    const progress = data.thcs_topic_progress || {};
    const previous = object(progress[topic]) ? progress[topic] : {};
    const count = n => Number.isSafeInteger(n) && n >= 0 ? n : 0;
    const event = {question_id:entry.question.id, correct:entry.correct, at:new Date().toISOString(),
      part:/\/bai-tap\/(?:index\.html)?$/.test(window.location.pathname) ? "practice" : "knowledge"};
    progress[topic] = {
      attempted:count(previous.attempted)+1,
      correct:count(previous.correct)+Number(entry.correct),
      recent:[...(Array.isArray(previous.recent) ? previous.recent.slice(1-MAX_RECENT_TOPIC_ANSWERS) : []),event],
      latest_wrong:entry.correct ? previous.latest_wrong || null : event
    };
    data.thcs_topic_progress=progress;
  };
  const recordAnswer = (entry) => {
    // A modal may be older than another write. Start from the value currently
    // stored, so another tab or an SGK receipt is not reverted by a stale modal.
    const data = load();
    const signal = accumulateAnswer(data, entry);
    recordTopicProgress(data, entry);
    const persistence = save(data);
    return { stats: data, signal, saved: persistence.ok, save_error: persistence.reason };
  };

  // One atomic save for a scored THPT attempt. Never score an unopened answer,
  // Written response, duplicate ID, or unsubmitted set. Receipt is a dedup key,
  // not a new source of skill totals. A deliberate new attempt uses a new ID.
  const recordTHPTSubmission = ({ submissionId, entries, scope = null, activity = null }) => {
    const fail = reason => ({saved:false, save_error:reason});
    if(typeof submissionId!=="string" || !/^thpt-[a-zA-Z0-9-]{12,100}$/.test(submissionId) || !Array.isArray(entries) || !entries.length) return fail("INVALID_SUBMISSION");
    // Reuse the same atomic counters and receipt store for a route-locked lower
    // SGK projection. All previous callers retain the original validation.
    const contract=scope!==null?window.THPT_GOLDEN_RUNTIME?.sgkRouteContract?.():null;
    const lower=contract?.grade>=6&&contract.grade<=9&&!contract.written&&scope===contract.prefix.slice(0,-1);
    if(scope!==null&&!lower)return fail("INVALID_SCOPE");
    let projected=null,projectedRows=[];
    if(lower){try{const node=document.getElementById("slm-sgk-public-bank");const p=JSON.parse(node.textContent);if(p.schema!=="slm-thpt-shared-exercise-projection-v1"||p.grade!==contract.grade||p.chapter!==contract.chapter||p.source_route!==contract.path||p.status!=="SGK_PUBLIC_BANK"||!p.placements||Object.keys(p.placements).length!==contract.collections.length||!contract.collections.every(k=>Array.isArray(p.placements[k])))return fail("INVALID_SCOPE");projected=p.items;projectedRows=Object.values(p.placements).flat()}catch(_){return fail("INVALID_SCOPE")}}
    const ids = new Set();
    for(const entry of entries) {
      const q=entry?.question;
      const item=lower&&q?projected?.[q.id]:null;
      const primaryId=lower&&q&&new RegExp("^THCS-G"+contract.grade+"-"+contract.chapter+"-B(?:"+contract.lessons.map(n=>String(n).padStart(2,"0")).join("|")+")-[CP]\\d{2}$").test(q.id);
      const legacyId=lower&&item&&/^[a-zA-Z0-9_-]+$/.test(q.id)&&/^docs\/assets\/data\/practice\/\d{2}-[a-z0-9-]+\.json$/.test(item.source?.path||"")&&/^[a-f0-9]{40}$/.test(item.source?.blob||"")&&projectedRows.some(p=>p.item_id===q.id&&p.source_ref?.path===item.source.path&&p.source_ref?.blob===item.source.blob);
      const validId=lower?!!item&&item.exercise_type==="INTERACTIVE"&&item.item_id===q.id&&item.content_version===q.content_version&&(primaryId||legacyId)&&projectedRows.some(p=>p.item_id===q.id)&&JSON.stringify(item.skill_ids)===JSON.stringify(questionSkills(q)):/^(?:THPT|HPT)-[A-Z0-9-]+$/.test(q?.id||"");
      const localOnly=lower&&item?.evidence_role==="LESSON_LOCAL_CORE_FORMATIVE"&&q?.evidence_role===item.evidence_role&&Array.isArray(item.skill_ids)&&!item.skill_ids.length;
      if(!q || !validId || typeof q.content_version!=="string" || !q.content_version || typeof entry.correct!=="boolean" || (!questionSkills(q).length&&!localOnly) || ids.has(q.id)) return fail("INVALID_ENTRY");
      ids.add(q.id);
    }
    try {
      const raw=localStorage.getItem(STORAGE_KEY);
      const parsed=raw===null?{}:JSON.parse(raw);
      if(!parsed || typeof parsed!=="object" || Array.isArray(parsed)) return fail("CORRUPT_PREVIOUS_DATA");
      const data=normalize(parsed);
      const receipts=data.thpt_submission_receipts||{};
      const receiptItems=entries.map(e=>({id:e.question.id,version:e.question.content_version,correct:e.correct,assisted:!!(e.hintsUsed||e.fullSolutionViewed),selected:[...(e.selected||[])].sort()}));
      if(Object.prototype.hasOwnProperty.call(receipts,submissionId)) {
        if(JSON.stringify(receipts[submissionId].items)!==JSON.stringify(receiptItems)) return fail("SUBMISSION_ID_CONFLICT");
        return {saved:true,duplicate:true,stats:data};
      }
      for(const entry of entries) accumulateAnswer(data,entry);
      receipts[submissionId]={submitted_at:new Date().toISOString(),items:receiptItems,...(lower&&["practice","selfcheck"].includes(activity)?{activity}:{})};
      data.thpt_submission_receipts=receipts;
      const persistence=save(data);
      return {saved:persistence.ok,save_error:persistence.reason,stats:data,duplicate:false};
    } catch(_) {return fail("WRITE_FAILED_OR_CORRUPT_DATA")}
  };

  const recentSignalsForSkill = (stats, skill, limit = 5) =>
    normalize(stats).observed_signals
      .filter((event) => event?.skill === skill)
      .slice(-Math.max(1, Number(limit || 5)));

  window.RoadmapLearnerEvidence = Object.freeze({
    storageKey: STORAGE_KEY,
    load,
    save,
    recordAnswer,
    recordTHPTSubmission,
    recentSignalsForSkill
  });
})();