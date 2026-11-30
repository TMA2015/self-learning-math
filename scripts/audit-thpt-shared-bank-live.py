#!/usr/bin/env python3
"""R01 read-only reconciliation of the actual published shared-bank baseline.

No normalization of mathematical meaning, no source/content changes, no
inferred new tasks. Unparsed/ambiguous legacy fields remain unresolved.
"""
import argparse
import html
import importlib.util
import json
import re
from collections import Counter, defaultdict
from functools import lru_cache
from pathlib import Path

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("bank_projection", HERE / "build-thpt-shared-exercise-projection.py")
bank = importlib.util.module_from_spec(spec)
spec.loader.exec_module(bank)

def norm(value):
    if isinstance(value, str):
        return bank.normalize(html.unescape(value))
    if isinstance(value, list):
        return [norm(v) for v in value]
    if isinstance(value, dict):
        return {k: norm(v) for k, v in value.items()}
    return value

def field_delta(old, new):
    return sorted(k for k in set(old) | set(new)
                  if k not in old or k not in new or norm(old[k]) != norm(new[k]))

def legacy_choice_fields(old, candidate):
    """Only explicit comparable aliases. Missing legacy fields aren't changes
    in mathematical content, and option labels alone don't prove equivalence."""
    pairs = {"stem": "stem", "solution": "worked_solution", "worked_solution": "worked_solution",
             "answerKey": "answer_key", "answer": "answer_key", "answer_key": "answer_key",
             "options": "options", "hint": "hints", "hints": "hints", "rubric": "rubric",
             "content_version": "content_version", "interaction": "interaction",
             "remediation": "remediation", "check_again": "check_again"}
    observed, wanted = {}, {}
    for src, dst in pairs.items():
        if src not in old or dst not in candidate:
            continue
        value = old[src]
        if dst == "hints" and isinstance(value, str):
            value = [value]
        if dst == "options" and isinstance(value, list) and all(isinstance(v, str) for v in value):
            opts = [re.fullmatch(r"([A-Z])\.\s*(.*)", v, re.S) for v in value]
            if all(opts):
                value = [{"id": m[1], "text": m[2]} for m in opts]
        if dst in observed and norm(observed[dst]) != norm(value):
            return {"status": "AMBIGUOUS_LEGACY_FIELD_ALIAS", "field": dst}
        observed[dst], wanted[dst] = value, candidate[dst]
    mode = old.get("type") or old.get("interaction", {}).get("type")
    if not mode and old.get("options") and old.get("answerKey"):
        mode = "MCQ_SINGLE"
    changed = field_delta(observed, wanted)
    unobserved = sorted(set(candidate) & set(pairs.values()) - set(observed))
    key = old.get("answerKey", old.get("answer", old.get("answer_key")))
    same_letter = None
    if mode in ("MCQ_SINGLE", "SINGLE_CHOICE") and isinstance(key, str) and re.fullmatch("[A-Z]", key):
        same_letter = candidate.get("interaction", {}).get("correct_option_ids") == [key]
    return {"status": "LEGACY_COMPARABLE_FIELDS", "fields_changed": changed,
            "fields_not_observed": unobserved, "legacy_mode": mode or "UNSPECIFIED_OR_SELF_COMPARE",
            "candidate_mode": candidate.get("interaction", {}).get("type"),
            "single_key_label_matches": same_letter}

def self_test():
    old = {"stem": "x", "options": ["A. 1", "B. 2"], "answerKey": "A", "hint": "h"}
    new = {"stem": "x", "options": [{"id": "A", "text": "1"}, {"id": "B", "text": "2"}],
           "answer_key": "A", "hints": ["h"], "worked_solution": "s",
           "interaction": {"type": "SINGLE_CHOICE", "correct_option_ids": ["A"]}}
    result = legacy_choice_fields(old, new)
    assert result["fields_changed"] == [] and result["single_key_label_matches"] is True
    assert "worked_solution" in result["fields_not_observed"]
    assert legacy_choice_fields(dict(old, answer="B"), new)["status"] == "AMBIGUOUS_LEGACY_FIELD_ALIAS"
    assert field_delta({"a": None}, {}) == ["a"]
    assert field_delta({"stem": "x + 1"}, {"stem": "x - 1"}) == ["stem"]

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--live", required=True)
    parser.add_argument("--source", required=True)
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()
    self_test()
    for commit in (args.live, args.source):
        assert re.fullmatch("[0-9a-f]{40}", commit), commit
        assert bank.git("rev-parse", commit).strip() == commit
    assert not args.output.resolve().is_relative_to(bank.ROOT / "docs")
    items = bank.record_map()
    placements = [p for path in sorted((bank.BANK / "placements").glob("*.json")) for p in bank.load(path)]
    assert len(items) == 2562 and len(placements) == 4309
    assert set(items) == {p["item_id"] for p in placements}
    by_id = defaultdict(list)
    for p in placements:
        by_id[p["item_id"]].append(p)
    @lru_cache(maxsize=None)
    def published(path):
        return bank.at(args.live, path)
    @lru_cache(maxsize=None)
    def source(path):
        return bank.at(args.source, path)
    @lru_cache(maxsize=None)
    def public_records(path):
        raw = published(path)
        return bank.projection_records(raw) if raw is not None else {}
    @lru_cache(maxsize=None)
    def blob(sha):
        return bank.git("cat-file", "blob", sha)
    def public_path(path):
        if not isinstance(path, str) or not path.startswith("docs/"):
            return None
        p = path.removeprefix("docs/")
        if p.startswith("thpt-preview/") and p.endswith(".md"):
            return p.removesuffix(".md") + "/index.html"
        if p.startswith(("assets/javascripts/", "assets/data/")) and not p.startswith("assets/data/assessment/"):
            return p
        return None

    topic_results, topic_placements, topic_extras = [], [], []
    topic_seen = set()
    source_cache = {}
    for n in range(1, 23):
        name = f"CD{n:02d}"
        wanted = bank.build_topic_projection(name, items=items, source_cache=source_cache)
        for page, role in (("kien-thuc", "KNOWLEDGE_FIRST_TRY"), ("luyen-tap", "PRACTICE"), ("tu-kiem-tra", "SELF_CHECK")):
            path = f"thpt-preview/chuyen-de/{name.lower()}/{page}/index.html"
            raw = published(path)
            marker = "slm-cd01-public-bank" if n == 1 else "slm-topic-public-bank"
            matches = re.findall(r'<script type="application/json" id="' + marker + r'">(.*?)</script>', raw or "", re.S)
            collection = f"TOPIC:{name}:{role}"
            planned = wanted["placements"][collection]
            if len(matches) != 1:
                for p in planned:
                    topic_placements.append({"collection": collection, "item_id": p["item_id"], "status": "LIVE_PAYLOAD_UNBOUND", "path": path})
                continue
            actual = json.loads(matches[0])
            actual_items, actual_places = actual["items"], actual["placements"]
            old = actual_places.get(collection, [])
            old_by_id = {p["item_id"]: p for p in old}
            assert len(old) == len(old_by_id), path
            for p in planned:
                ident = p["item_id"]
                topic_seen.add(ident)
                q = actual_items.get(ident)
                expected = wanted["items"][ident]
                fields = field_delta(q, expected) if q is not None else []
                topic_results.append({"item_id": ident, "collection": collection, "path": path,
                                      "status": "LIVE_RECORD_MISSING" if q is None else "RECORD_FIELDS_CHANGED" if fields else "RECORD_EXACT",
                                      "fields_changed": fields})
                prev = old_by_id.get(ident)
                pf = field_delta(prev, p) if prev is not None else []
                topic_placements.append({"item_id": ident, "collection": collection, "path": path,
                                         "status": "LIVE_PLACEMENT_MISSING" if prev is None else "PLACEMENT_FIELDS_CHANGED" if pf else "PLACEMENT_EXACT",
                                         "fields_changed": pf})
            topic_extras.extend({"item_id": i, "collection": collection, "path": path}
                                for i in sorted(set(old_by_id) - {p["item_id"] for p in planned}))
    sgk_records, sgk_placements = {}, []
    sgk_ids = {p["item_id"] for p in placements if p["collection"].startswith("SGK:")}
    for ident in sorted(sgk_ids):
        q = items[ident]
        src = q.get("source", {})
        pp = src.get("public_projection") or q.get("existing_library_projection") or {}
        path = pp.get("path")
        target = public_path(path)
        result = {"item_id": ident, "source_path": path, "published_path": target,
                  "id_assignment": src.get("id_assignment"), "content_version": q.get("content_version")}
        if not target:
            result["status"] = "NO_EXPLICIT_PUBLIC_BINDING"
        elif "/thpt-g10-readiness/" in target and src.get("owner_public_policy") != 662:
            result["status"] = "PUBLIC_BOUNDARY_UNPROVEN"
        elif published(target) is None:
            result["status"] = "PUBLISHED_PATH_MISSING"
        elif path.endswith((".js", ".json")):
            records = public_records(target).get(ident, [])
            if len(records) != 1:
                result.update(status="LEGACY_RECORD_UNBOUND", matches=len(records))
            elif q["exercise_type"] == "INTERACTIVE":
                result.update(legacy_choice_fields(records[0], q))
            else:
                try:
                    stem, review = bank._written_public_fields(blob(src["blob"]), ident)
                    result.update(status="LEGACY_WRITTEN_FIELDS", fields_changed=field_delta(
                        {"stem": records[0].get("stem"), "worked_solution": records[0].get("solution")},
                        {"stem": stem, "worked_solution": review}))
                except (ValueError, AssertionError, KeyError, TypeError) as error:
                    result.update(status="WRITTEN_FORMAT_UNRESOLVED", detail=str(error))
        else:
            # A source Markdown comparison is evidence only when the actual
            # published page also carries the exact identity. No ordinal guess.
            page = published(target)
            if ident not in page:
                result["status"] = "PUBLISHED_ID_UNBOUND"
            elif q["exercise_type"] == "INTERACTIVE":
                fields = bank.first_try_fields(source(path), ident)
                if fields:
                    result.update(status="SOURCE_FIRST_TRY_FIELDS", fields_changed=field_delta(
                        {"stem": fields["stem"], "worked_solution": fields["solution"]},
                        {"stem": q["stem"], "worked_solution": q["worked_solution"]}))
                else:
                    result["status"] = "FIRST_TRY_FORMAT_UNRESOLVED"
            else:
                try:
                    old = bank._written_public_fields(source(path) or "", ident)
                    new = bank._written_public_fields(blob(src["blob"]), ident)
                    result.update(status="SOURCE_WRITTEN_FIELDS", fields_changed=field_delta(
                        dict(zip(("stem", "worked_solution"), old)),
                        dict(zip(("stem", "worked_solution"), new))))
                except (ValueError, AssertionError, KeyError, TypeError) as error:
                    result.update(status="WRITTEN_FORMAT_UNRESOLVED", detail=str(error))
        sgk_records[ident] = result
    for p in placements:
        if not p["collection"].startswith("SGK:"):
            continue
        delta = [k for k in ("collection", "role", "order")
                 if "legacy_" + k in p and p["legacy_" + k] != p.get(k)]
        sgk_placements.append({"item_id": p["item_id"], "collection": p["collection"], "order": p["order"],
                               "role": p["role"], "declared_legacy_delta": delta,
                               "candidate_mode": (p.get("candidate_use") or {}).get("mode"),
                               "status": "DECLARED_PLACEMENT_DELTA" if delta else "LIVE_PLACEMENT_BINDING_PENDING"})
    assert len(topic_placements) + len(sgk_placements) == len(placements)
    assert set(sgk_records) | {p["item_id"] for p in topic_placements} == set(items)
    assignment = Counter(q.get("source", {}).get("id_assignment", "NONE") for q in items.values())
    summary = {"live": args.live, "source": args.source, "unique_ids": len(items),
               "placement_count": len(placements), "topic_placements": len(topic_placements),
               "topic_record_status": dict(Counter(r["status"] for r in topic_results)),
               "topic_placement_status": dict(Counter(r["status"] for r in topic_placements)),
               "topic_live_only": len(topic_extras), "sgk_unique_ids": len(sgk_ids),
               "sgk_placements": len(sgk_placements),
               "sgk_record_status": dict(Counter(r["status"] for r in sgk_records.values())),
               "sgk_declared_placement_delta": sum(bool(p["declared_legacy_delta"]) for p in sgk_placements),
               "sgk_single_key_label_matches": dict(Counter(str(r["single_key_label_matches"]) for r in sgk_records.values() if r.get("single_key_label_matches") is not None)),
               "id_assignment": dict(assignment), "status": "RECONCILIATION_INVENTORY_NOT_RELEASE_CLEARANCE"}
    args.output.mkdir(parents=True, exist_ok=True)
    report = {"summary": summary, "topic_records": topic_results, "topic_placements": topic_placements,
              "topic_live_only": topic_extras, "sgk_records": sgk_records, "sgk_placements": sgk_placements}
    (args.output / "live-delta-inventory.json").write_text(json.dumps(report, ensure_ascii=False, sort_keys=True, indent=2) + "\n", encoding="utf-8")
    print("R01_LIVE_DELTA_INVENTORY", json.dumps(summary, ensure_ascii=False, sort_keys=True))
    print("R01_LIVE_TOPIC_CHANGED", json.dumps([r for r in topic_results if r["status"] != "RECORD_EXACT"], ensure_ascii=False))
    print("R01_LIVE_TOPIC_PLACEMENT_CHANGED", json.dumps([r for r in topic_placements if r["status"] != "PLACEMENT_EXACT"], ensure_ascii=False))
    print("R01_LIVE_SGK_UNRESOLVED_BY_STATUS", json.dumps({k: [r["item_id"] for r in sgk_records.values() if r["status"] == k][:8] for k in summary["sgk_record_status"]}, ensure_ascii=False))

if __name__ == "__main__":
    main()
