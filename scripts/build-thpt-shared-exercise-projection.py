#!/usr/bin/env python3
"""Deterministic shared-bank projection + three-way Topic intake. No runtime writes.

R01 of #1091: actual canonical records, separate placements, immutable LIVE
baseline and original import snapshot. A projection is not release clearance.
Run outside docs until field/placement conflicts have been resolved.
"""
import argparse
import hashlib
import json
import re
import subprocess
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BANK = ROOT / "prototypes/thpt/shared-items/exercise-bank"
ORIGINAL = "a8f2d63e52335c1c686a567334b4f26d43bac0d3"
LIVE = "76cddd2ac85e80e432af95867418f84215ff66fd"
MARKER = re.compile(r"<!--\s*(?:DISPLAY_ONLY_CANONICAL|CANONICAL_ITEM_ID|ITEM_ID|DISPLAY_ONLY|REUSE_PUBLIC|PUBLIC_REPLAY_ONLY)\s*:\s*([A-Z0-9-]+)[\s\S]*?-->")
TITLE = re.compile(r"\*\*(?:Bài(?:\s+luyện)?|Câu)\s+\d+\.\*\*")
FIELDS = ("stem", "answer_key", "worked_solution", "options", "hints", "rubric", "interaction", "content_version", "skill_ids", "remediation")

def load(path):
    return json.loads(path.read_text(encoding="utf-8"))

def git(*args):
    return subprocess.check_output(["git", "-C", str(ROOT), *args], text=True, encoding="utf-8", stderr=subprocess.DEVNULL)

def at(commit, path):
    try:
        return git("show", f"{commit}:{path}")
    except subprocess.CalledProcessError:
        return None

def blob_at(commit, path):
    try:
        return git("rev-parse", f"{commit}:{path}").strip()
    except subprocess.CalledProcessError:
        return None

def digest(value):
    return hashlib.sha256(json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":")).encode()).hexdigest()

def normalize(text):
    # Only whitespace and line-ending normalization; no inferred math equivalence.
    return re.sub(r"\s+", " ", text or "").strip()

def records(text):
    """ID-tagged question blocks. Consecutive replay/display markers for one ID
    are a single placement. Stop before the next item/group/footer."""
    if text is None:
        return []
    matches = list(MARKER.finditer(text))
    result = []
    for i, marker in enumerate(matches):
        end = matches[i+1].start() if i+1 < len(matches) else len(text)
        body = text[marker.end():end]
        if not TITLE.search(body):
            continue
        body = re.split(r"(?m)^(?:#{1,3}\s|\s*<!--\s*TOPIC\d+_APPROVED_SOURCE_END|\s*<span data-topic)", body, maxsplit=1)[0]
        result.append((marker.group(1), normalize(body)))
    return result

def record_map():
    items = {}
    for path in sorted((BANK / "items").glob("*.json")):
        for q in load(path):
            assert q["item_id"] not in items, ("duplicate item", q["item_id"])
            items[q["item_id"]] = q
    for q in load(BANK / "written-references.json"):
        assert q["item_id"] not in items, ("duplicate Written", q["item_id"])
        items[q["item_id"]] = q
    return items

def validate_choice(q):
    mode = q["interaction"]
    options = q["options"]
    ids = [o["id"] for o in options]
    keys = mode["correct_option_ids"]
    assert q["stem"] and q["worked_solution"] and q["content_version"], q["item_id"]
    assert len(ids) >= 2 and len(ids) == len(set(ids)), q["item_id"]
    assert all(o["text"] for o in options), q["item_id"]
    assert mode["type"] in ("SINGLE_CHOICE", "MULTIPLE_CHOICE"), q["item_id"]
    assert mode["scoring_rule"] == "EXACT_OPTION_SET", q["item_id"]
    assert keys and len(keys) == len(set(keys)) and set(keys) <= set(ids), q["item_id"]
    assert mode["type"] != "SINGLE_CHOICE" or len(keys) == 1, q["item_id"]
    assert q["skill_ids"], ("missing skill mapping", q["item_id"])

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()
    # This first R01 stage is deliberately non-public, not a second canonical bank.
    out = args.output.resolve()
    assert not out.is_relative_to(ROOT / "docs"), "R01 intake projection must remain outside public docs"
    items = record_map()
    places = [p for f in sorted((BANK / "placements").glob("*.json")) for p in load(f)]
    assert len(items) == 2562 and len(places) == 4309, (len(items), len(places))
    assert set(p["item_id"] for p in places) == set(items), "orphan / missing ID"
    assert Counter(q["exercise_type"] for q in items.values()) == {"INTERACTIVE":2237, "WRITTEN":325}
    grouped = defaultdict(list)
    for p in places:
        grouped[p["collection"]].append(p)
    selected = {k: sorted(v, key=lambda p:p["order"]) for k,v in grouped.items() if k.startswith("TOPIC:")}
    ids = {p["item_id"] for ps in selected.values() for p in ps}
    invalid = []
    for i in sorted(ids):
        q = items[i]
        if q["exercise_type"] == "INTERACTIVE":
            try:
                validate_choice(q)
            except (AssertionError, KeyError, TypeError) as e:
                invalid.append({"id":i,"reason":str(e)})
        else:
            assert q.get("auto_grade") is False and q.get("source",{}).get("blob"), i
    audit = {"original":ORIGINAL,"live_source":LIVE,"topics":{},"invalid_choice":invalid,"source_deltas":[],"written_refs":[]}
    source_changes = {}
    for i in sorted(ids):
        q = items[i]
        src = q.get("source",{})
        pp = src.get("public_projection") or q.get("existing_library_projection") or {}
        path = pp.get("path")
        old_blob = pp.get("blob")
        if path and old_blob:
            current = blob_at(LIVE,path)
            if current != old_blob:
                source_changes[path] = {"old_blob":old_blob,"live_blob":current}
                audit["source_deltas"].append({"id":i,"path":path})
        if q["exercise_type"] == "WRITTEN":
            audit["written_refs"].append({"id":i,"blob":src.get("blob"),"path":src.get("path"),"heading":src.get("heading_id") or src.get("heading")})
    totals = Counter()
    for n in range(1,23):
        cd = f"CD{n:02d}"
        topics = {}
        for name,file in (("PRACTICE","luyen-tap"),("SELF_CHECK","tu-kiem-tra")):
            key = f"TOPIC:{cd}:{name}"
            ps = selected[key]
            assert len(set(p["order"] for p in ps)) == len(ps), key
            assert len(set(p["item_id"] for p in ps)) == len(ps), key
            path = f"docs/thpt-preview/chuyen-de/{cd.lower()}/{file}.md"
            old = records(at(ORIGINAL,path))
            live = records(at(LIVE,path))
            assert live, ("failed to parse LIVE source",path)
            before, current = dict(old), dict(live)
            planned = [p["item_id"] for p in ps]
            assert len(current) == len(live), ("duplicate LIVE placement",path)
            a,b = set(current),set(planned)
            changed = [i for i in sorted(set(before)&a) if before[i]!=current[i]]
            meta = {"live_count":len(live),"candidate_count":len(planned),"same_members":len(a&b),
                    "candidate_only":sorted(b-a),"live_only":sorted(a-b),"live_delta_since_import":changed,
                    "old_order_matches":list(current)==planned,
                    "live_block_digests":{i:digest(current[i]) for i in sorted(a&b)}}
            topics[name]=meta
            totals.update({"live":len(live),"candidate":len(planned),"same":len(a&b),"candidate_only":len(b-a),"live_only":len(a-b),"live_delta":len(changed)})
        audit["topics"][cd]=topics
        print(cd, " ".join(f"{k}:live={v['live_count']} bank={v['candidate_count']} new={len(v['candidate_only'])} missing={len(v['live_only'])} live_delta={len(v['live_delta_since_import'])}" for k,v in topics.items()))
    written_formats=Counter()
    written_unresolved=[]
    written_current_paths=Counter()
    for ref in audit["written_refs"]:
        try:
            raw=git("cat-file","blob",ref["blob"])
        except subprocess.CalledProcessError:
            written_unresolved.append({"id":ref["id"],"reason":"BLOB_NOT_IN_CHECKOUT","blob":ref["blob"]})
            continue
        matching=[line for line in raw.splitlines() if re.match(r"^#{1,6}\s",line) and ref["id"] in line]
        path=ref["path"]
        if path:
            written_current_paths["exact" if blob_at("HEAD",path)==ref["blob"] else "different_or_missing"]+=1
        else:
            written_current_paths["no_path"]+=1
        if len(matching)==1:
            written_formats["one_exact_id_heading"]+=1
        else:
            written_formats["other_format"]+=1
            written_unresolved.append({"id":ref["id"],"reason":"HEADING_FORMAT_NEEDS_RESOLUTION","heading_matches":len(matching),"path":path})
    audit["written_source_inventory"]={"formats":dict(written_formats),"paths":dict(written_current_paths),"unresolved":written_unresolved}
    print("WRITTEN_INVENTORY",json.dumps({"total":len(audit["written_refs"]),"formats":dict(written_formats),"paths":dict(written_current_paths),"unresolved":len(written_unresolved),"examples":written_unresolved[:12]},ensure_ascii=False))
    audit["source_paths_changed"]=source_changes
    audit["totals"]=dict(totals)
    # Full exact canonical field payload for selected Topic IDs only, references
    # untouched. Later rendering consumes this map and placement, never copies
    # exercise content back into authoring manuscripts.
    payload={"schema":"slm-thpt-shared-exercise-projection-v1","status":"INTAKE_ONLY_NOT_PUBLIC","items":{i:items[i] for i in sorted(ids)},"placements":dict(sorted(selected.items()))}
    out.mkdir(parents=True,exist_ok=True)
    for name,value in (("topic-candidate.json",payload),("topic-intake-audit.json",audit)):
        (out/name).write_text(json.dumps(value,ensure_ascii=False,sort_keys=True,indent=2)+"\n",encoding="utf-8")
    print("TOPIC_INTAKE",json.dumps({"unique":len(ids),"types":dict(Counter(items[i]["exercise_type"] for i in ids)),"placements":sum(map(len,selected.values())),"collections":len(selected),"totals":dict(totals),"changed_source_paths":len(source_changes),"changed_source_ids":len(audit["source_deltas"]),"invalid_choice":invalid,"projection_sha256":digest(payload)},ensure_ascii=False))
    # Emit exact change IDs rather than whole bank; separate source inspection
    # is required before calling a changed record equivalent or approved.
    for cd,v in audit["topics"].items():
        for name,d in v.items():
            if d["live_only"] or d["candidate_only"] or d["live_delta_since_import"]:
                print("DELTA",cd,name,json.dumps({k:d[k] for k in ("candidate_only","live_only","live_delta_since_import")},ensure_ascii=False))
    assert not invalid, "Invalid candidate choice fields; reconcile before runtime"
    print("INTAKE_STRUCTURE_PASS; field/placement reconciliation and public scoring QA remain OPEN")

if __name__ == "__main__":
    main()
