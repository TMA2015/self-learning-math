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


def resolve_written_source(raw, item_id):
    """Bind one exact original Written block, without duplicating its contents."""
    text = raw
    id_token = re.compile(r"(?<![A-Z0-9-])" + re.escape(item_id) + r"(?![A-Z0-9-])")
    candidates = []
    headings = list(re.finditer(r"(?m)^(#{1,6})[ \t]+([^\n]+)", text))
    for h in headings:
        if not id_token.search(h.group(2)):
            continue
        end = next((n.start() for n in headings if n.start() > h.start()), len(text))
        candidates.append(("markdown_heading", h.start(), end, text[h.end():end]))
    # G12 outcome wrapper: explicit ITEM_ID and Written role.
    markers = list(re.finditer(r"(?m)^[ \t]*\*\*\x60ITEM_ID=([A-Z0-9-]+)\x60[^\n]*\*\*[ \t]*$", text))
    for m in markers:
        if m.group(1) != item_id or not re.search(r"ROLE=(?:SGK_)?(?:WRITTEN|ANCHOR)", m.group()):
            continue
        stops = [n.start() for n in markers if n.start() > m.start()]
        stops += [h.start() for h in headings if h.start() > m.start()]
        stops += [n.start() for n in re.finditer(r"(?m)^<!-- END EXACT SOURCE COMPONENT", text) if n.start() > m.start()]
        end = min(stops, default=len(text))
        candidates.append(("written_item_marker", m.start(), end, text[m.end():end]))
    # Historical library HTML uses the exact canonical owner ID.
    sections = re.compile(r"<section\b[^>]*\bdata-thpt-written-canonical\s*=\s*([\"'])([A-Z0-9-]+)\1[^>]*>[\s\S]*?</section\s*>")
    for m in sections.finditer(text):
        if m.group(2) == item_id:
            candidates.append(("written_html_section", m.start(), m.end(), m.group()))
    # Topic canonical marker (not replay/display pointer), then one disclosure.
    comments = list(re.finditer(r"<!--\s*(CANONICAL_ITEM_ID|ITEM_ID|DISPLAY_ONLY_CANONICAL|REUSE_PUBLIC|PUBLIC_REPLAY_ONLY|DISPLAY_ONLY)\s*:\s*([A-Z0-9-]+)[\s\S]*?-->", text))
    for m in comments:
        if m.group(2) != item_id or m.group(1) not in ("CANONICAL_ITEM_ID","ITEM_ID"):
            continue
        if not re.search(r"ROLE\s*:\s*(?:TOPIC_|SGK_)?(?:WRITTEN|ANCHOR)",m.group()):
            continue
        stops = [n.start() for n in comments if n.start() > m.start()]
        stops += [h.start() for h in headings if h.start() > m.start()]
        end = min(stops, default=len(text))
        body = text[m.end():end]
        disclosures = list(re.finditer(r"</details\s*>",body,re.I))
        if disclosures:
            end = m.end() + disclosures[-1].end()
            body = text[m.end():end]
        candidates.append(("topic_written_marker",m.start(),end,body))
    def complete(body):
        # Structural fields only; no independent mathematics/PED claim.
        return bool(re.search(r"rubric",body,re.I) and re.search(r"lời giải|bài giải|đáp án|solution|\*\*đối chiếu:\*\*|\*\*Author-key:\*\*",body,re.I) and
                    re.search(r"đề\b|\*\*stem:\*\*|\*\*câu hỏi tự luận:\*\*|bài luyện\s+\d+|tự luận\s+\d+|<p>",body,re.I))
    valid = [(kind,a,b) for kind,a,b,body in candidates if complete(body)]
    if len(valid) != 1:
        return None, {"reason":"WRITTEN_BINDING_AMBIGUOUS" if len(valid)>1 else "WRITTEN_FORMAT_OR_FIELDS_PENDING",
                      "candidate_formats":[kind for kind,_,_,_ in candidates],"complete_candidates":len(valid)}
    kind,start,end = valid[0]
    block=text[start:end]
    return {"format":kind,"line_start":text.count("\n",0,start)+1,
            "line_end":text.count("\n",0,end-1)+1,
            "block_sha256":hashlib.sha256(block.encode("utf-8")).hexdigest()}, None

def test_written_source_resolver():
    item="THPT-TOP99-W01"
    body="**Đề bài:** a\n**Lời giải:** b\n**Rubric:** 1 điểm\n"
    exact="# "+item+" — title\n\n## "+item+"\n\n"+body
    binding,error=resolve_written_source(exact,item)
    assert not error and binding["format"]=="markdown_heading" and binding["line_start"]==3
    html='<section data-thpt-written-canonical="'+item+'"><p>Đề</p><details>Lời giải và Rubric</details></section>'
    assert resolve_written_source(html,item)[0]["format"]=="written_html_section"
    marker="**"+chr(96)+"ITEM_ID="+item+chr(96)+" · "+chr(96)+"ROLE=WRITTEN"+chr(96)+"**\n"+body
    assert resolve_written_source(marker,item)[0]["format"]=="written_item_marker"
    comment="<!-- CANONICAL_ITEM_ID: "+item+"; ROLE: TOPIC_WRITTEN -->\n**Bài luyện 1.** a\n<details><summary>Lời giải và rubric</summary>b</details>\n"
    assert resolve_written_source(comment,item)[0]["format"]=="topic_written_marker"
    assert resolve_written_source(exact+"\n## "+item+"\n"+body,item)[0] is None
    assert resolve_written_source(exact,item+"-OTHER")[0] is None
    assert resolve_written_source("## "+item+"\nmetadata only",item)[0] is None
    for stem,solution in [("STEM","SOLUTION"),("STEM","LỜI GIẢI"),("Đề","Bài giải tự đối chiếu sau khi tự làm"),("Đề","Đối chiếu"),("Câu hỏi tự luận","Author-key")]:
        source="## "+item+"\n**"+stem+":** a\n**"+solution+":** b\n**Rubric:** 1 điểm\n"
        assert resolve_written_source(source,item)[0]["format"]=="markdown_heading"
    assert resolve_written_source(comment.replace("Bài luyện 1.","Tự luận 1."),item)[0]["format"]=="topic_written_marker"




def projection_records(raw):
    """Read JSON objects embedded in known static public JS/JSON banks.
    Never execute a legacy JS payload. Retain all fields, including unknown ones.
    """
    result=defaultdict(list)
    if raw is None:
        return result
    decoder=json.JSONDecoder()
    # Objects can be nested in JS constants or in JSON arrays; use the strict
    # JSON decoder at each brace rather than parsing by regex or executing code.
    pos=0
    while True:
        start=raw.find("{",pos)
        if start<0:
            break
        try:
            obj,used=decoder.raw_decode(raw[start:])
        except ValueError:
            pos=start+1
            continue
        def visit(value):
            if isinstance(value,dict):
                ident=value.get("item_id") or value.get("itemId") or value.get("id")
                if isinstance(ident,str) and re.fullmatch(r"[A-Z0-9-]+",ident) and isinstance(value.get("stem"),str):
                    result[ident].append(value)
                for v in value.values():
                    if isinstance(v,(dict,list)):
                        visit(v)
            elif isinstance(value,list):
                for v in value:
                    visit(v)
        visit(obj)
        pos=start+used
    return result


def first_try_fields(raw,ident):
    """Exact item marker + associated public stem/disclosure, not surrounding lesson."""
    if raw is None:
        return None
    marker=re.compile(r"<!--\s*(?:CANONICAL_ITEM_ID|ITEM_ID)\s*:\s*"+re.escape(ident)+r"\s*;[^>]*?-->")
    ms=list(marker.finditer(raw))
    label=r"\*\*Vận dụng\.?\*\*"
    if len(ms)==1:
        m=ms[0]
        tail=raw[m.end():]
        close=re.match(r"[\s\S]*?<details\b[^>]*>\s*<summary>Đối chiếu</summary>([\s\S]*?)</details>",tail,re.I)
        if not close:
            return None
        pre=tail[:close.start(1)]
        lead=pre.split("<details",1)[0]
        if re.match(r"\s*"+label,lead):
            stem=re.sub(r"^\s*"+label+r"\s*","",lead)
        elif not lead.strip():
            prefix=raw[:m.start()]
            labels=list(re.finditer(label,prefix))
            if not labels:
                return None
            stem=prefix[labels[-1].end():]
        else:
            return None
        if not stem.strip() or re.search(r"<!--|<details|</details|(?m:^#{1,6}\s)",stem):
            return None
        # Split D6 separately while preserving all other text in solution.
        parts=re.split(r"\*\*Kiểm lỗi\*\*",close.group(1),maxsplit=1)
        return {"stem":normalize(stem),"solution":normalize(parts[0]),"D6":normalize(parts[1]) if len(parts)>1 else None,
                "marker":normalize(m.group())}
    # SGK Model B uses a hidden canonical span after the stem, then an admonition.
    spans=list(re.finditer(r'<span\b[^>]*data-thpt-first-try-id="'+re.escape(ident)+r'"[^>]*></span>',raw))
    if len(spans)!=1:
        return None
    m=spans[0]
    prefix=raw[:m.start()]
    labels=list(re.finditer(label,prefix))
    if not labels:
        return None
    stem=prefix[labels[-1].end():]
    if not stem.strip() or re.search(r"<!--|<details|</details|(?m:^#{1,6}\s)",stem):
        return None
    tail=raw[m.end():]
    ad=re.match(r'\s*\?\?\? question "[^"\n]+"\s*\n((?:[ \t]*\n|[ \t]{8,}[^\n]*\n?)+)',tail)
    if not ad or not ad.group(1).strip():
        return None
    return {"stem":normalize(stem),"solution":normalize(ad.group(1)),"marker":normalize(m.group())}


def canonical_projection_delta(items,source_changes,links):
    """Three-way comparison: historical projection, LIVE projection, candidate.
    Exact unchanged public fields are not re-audited. Changes require a
    field-specific disposition, not a general claim of mathematical equality.
    """
    by_path=defaultdict(list)
    for ref in links:
        by_path[ref["path"]].append(ref["id"])
    details=[]
    for path,ids in sorted(by_path.items()):
        info=source_changes[path]
        old=git("cat-file","blob",info["old_blob"])
        live=at(LIVE,path)
        oldmap,livemap=projection_records(old),projection_records(live)
        for ident in sorted(ids):
            candidate=items[ident]
            a,b=oldmap.get(ident,[]),livemap.get(ident,[])
            if len(a)==len(b)==1:
                a,b=a[0],b[0]
                fields=sorted(k for k in set(a)|set(b) if a.get(k)!=b.get(k) or (k in a)!=(k in b))
                if not fields:
                    details.append({"id":ident,"path":path,"status":"PUBLIC_RECORD_IDENTICAL"})
                    continue
                # Do not conflate text equality with semantic equivalence.
                # Preserve original field names and before/after values in the audit.
                changed={k:{"old":a.get(k),"live":b.get(k),"candidate":candidate.get(k)} for k in fields}
                rec=candidate.get("release_reconciliation",{})
                details.append({"id":ident,"path":path,"status":"EXISTING_RECONCILIATION" if rec.get("baseline")==LIVE else "PUBLIC_FIELDS_CHANGED",
                                "fields":changed})
                continue
            if path.endswith(".md") and candidate["exercise_type"]=="INTERACTIVE":
                af,bf=first_try_fields(old,ident),first_try_fields(live,ident)
                if af and bf:
                    fields={k:{"old":af.get(k),"live":bf.get(k),"candidate":candidate.get(k)}
                            for k in sorted(set(af)|set(bf)) if af.get(k)!=bf.get(k)}
                    status="PUBLIC_FIRST_TRY_IDENTICAL" if not fields else "PUBLIC_FIRST_TRY_MARKER_ONLY" if set(fields)=={"marker"} else "PUBLIC_FIRST_TRY_FIELDS_CHANGED"
                    details.append({"id":ident,"path":path,"status":status,"fields":fields})
                    continue
            if candidate["exercise_type"]=="WRITTEN" and live is not None:
                ab,ae=resolve_written_source(old,ident)
                bb,be=resolve_written_source(live,ident)
                if ab and bb:
                    oldlines=old.splitlines()
                    livelines=live.splitlines()
                    aa="\n".join(oldlines[ab["line_start"]-1:ab["line_end"]])
                    ba="\n".join(livelines[bb["line_start"]-1:bb["line_end"]])
                    status="PUBLIC_WRITTEN_BLOCK_IDENTICAL" if aa==ba else "PUBLIC_WRITTEN_BLOCK_CHANGED"
                    details.append({"id":ident,"path":path,"status":status,"old_binding":ab,"live_binding":bb})
                    continue
            details.append({"id":ident,"path":path,"status":"PUBLIC_RECORD_FORMAT_PENDING","old_matches":len(a),"live_matches":len(b)})
    assert len(details)==len(links)
    return details

def test_projection_records():
    ident="THPT-QA-C01"
    obj={"item_id":ident,"stem":"x","options":["A","B"],"answerKey":"B","solution":"y"}
    raw="const records="+json.dumps([obj])+"; window.data=records;"
    assert projection_records(raw)[ident]==[obj]
    assert projection_records(raw.replace('"item_id"','item_id')).get(ident)==None
    assert len(projection_records(raw+raw)[ident])==2
    assert projection_records(json.dumps({"records":[obj],"end_references":[{"item_id":ident}]}))[ident]==[obj]
    prefix="<!-- ITEM_ID: "+ident+"; ROLE: TOPIC_FIRST_TRY -->"
    disclosure='<details markdown="1"><summary>Đối chiếu</summary>sol\n**Kiểm lỗi**\nD6</details>'
    assert first_try_fields(prefix+"\n**Vận dụng**\nq\n"+disclosure,ident)["stem"]=="q"
    assert first_try_fields("**Vận dụng**\nq\n"+prefix+"\n"+disclosure,ident)["solution"]=="sol"
    sgk='    **Vận dụng.** q\n    <span data-thpt-first-try-id="'+ident+'" hidden></span>\n\n    ??? question "review"\n\n        sol\n\n    ### next'
    assert first_try_fields(sgk,ident)["solution"]=="sol"
    assert first_try_fields(prefix+"\n**Vận dụng**\nq\n"+disclosure,ident+"-OTHER") is None


def build_cd01_projection():
    """Build only the public CĐ01 slice from canonical records and exact Written references."""
    items=record_map()
    placements=load(BANK/"placements"/"cd01.json")+[p for p in load(BANK/"placements"/"topic-knowledge-first-try.json") if p["collection"]=="TOPIC:CD01:KNOWLEDGE_FIRST_TRY"]
    pilot_places={k:sorted((p for p in placements if p["collection"]==k),key=lambda p:p["order"]) for k in ("TOPIC:CD01:PRACTICE","TOPIC:CD01:SELF_CHECK","TOPIC:CD01:KNOWLEDGE_FIRST_TRY")}
    pilot_ids={p["item_id"] for ps in pilot_places.values() for p in ps}
    pilot_items={}
    for i in sorted(pilot_ids):
        q=items[i]
        if q["exercise_type"]=="INTERACTIVE":
            pilot_items[i]={k:q[k] for k in ("item_id","content_version","exercise_type","stem","options","interaction","skill_ids","answer_key","worked_solution","hints")}
            if q.get("remediation"):
                pilot_items[i]["remediation"]=q["remediation"]
        else:
            raw=git("cat-file","blob",q["source"]["blob"])
            b=resolve_written_source(raw,i)
            if isinstance(b,tuple):
                b,error=b
                assert b is not None,(i,error)
            assert b and b.get("line_start") and b.get("line_end"),i
            block="\n".join(raw.splitlines()[b["line_start"]-1:b["line_end"]])
            # CD01 locked source format: exact stem, entire solution and rubric.
            m=re.search(r"\*\*Đề bài:\*\*\s*([\s\S]+?)\s*\*\*Lời giải:\*\*\s*([\s\S]+)",block)
            assert m and "**Rubric" in m.group(2),i
            pilot_items[i]={"item_id":i,"content_version":q["content_version"],"exercise_type":"WRITTEN",
                            "stem":m.group(1).strip(),"worked_solution":m.group(2).strip(),"auto_grade":False}
    assert len(pilot_items)==35 and Counter(q["exercise_type"] for q in pilot_items.values())=={"INTERACTIVE":33,"WRITTEN":2}
    practice_by_id={p["item_id"]:p["order"] for p in pilot_places["TOPIC:CD01:PRACTICE"]}
    first_tries=pilot_places["TOPIC:CD01:KNOWLEDGE_FIRST_TRY"]
    assert len(first_tries)==11
    for i,p in enumerate(first_tries,1):
        assert p["outcome_id"]==f"TOP01-O{i:02d}" and p["order"]==i
        cu=p["candidate_use"]
        targets=cu["related_practice_item_ids"]
        assert targets and [practice_by_id[t] for t in targets]==cu["practice_orders"],p["item_id"]
        assert pilot_items[p["item_id"]]["exercise_type"]=="INTERACTIVE"

    assert len(pilot_places["TOPIC:CD01:SELF_CHECK"])==11 and all(pilot_items[p["item_id"]]["exercise_type"]=="INTERACTIVE" for p in pilot_places["TOPIC:CD01:SELF_CHECK"])
    pilot={"schema":"slm-thpt-shared-exercise-projection-v1","status":"CD01_PUBLIC_BANK","items":pilot_items,"placements":pilot_places}
    return pilot



# CĐ02–22 uses the same reviewed bank and placement contract as CĐ01.
# Do not expose authoring metadata, private sources, or alternative keys.
_TOPIC_ID = re.compile(r"CD(?:0[1-9]|1[0-9]|2[0-2])\Z")
_PUBLIC_ITEM_FIELDS = ("item_id", "content_version", "exercise_type", "stem",
                       "options", "interaction", "skill_ids", "answer_key",
                       "worked_solution", "hints", "remediation", "check_again")
_WRITTEN_STEM = re.compile(
    r"(?im)^[ \t]*(?:[-*]\s+)?\*\*(?:Đề(?: bài| duy nhất| mới| gốc \(tự viết\))?|STEM|Câu hỏi tự luận)\s*:\*\*[ \t]*")
_WRITTEN_REVIEW = re.compile(
    r"(?im)^[ \t]*(?:[-*]\s+)?\*\*(?:Gợi ý[^*\n]*|Hint[^*\n]*|Đáp án[^*\n]*|Lời giải[^*\n]*|Bài giải[^*\n]*|"
    r"Solution[^*\n]*|Đối chiếu[^*\n]*|Author-key[^*\n]*|Rubric[^*\n]*)\s*:\*\*")
_WRITTEN_LABEL = re.compile(r"(?im)^\s*\*\*(?:Bài(?:\s+luyện)?|Tự luận)\s+\d+\.\*\*\s*")
_WRITTEN_DETAILS = re.compile(
    r"<details\b[^>]*>\s*<summary\b[^>]*>[^<]*</summary>([\s\S]*?)</details\s*>", re.I)


def _written_public_fields(raw, item_id):
    """Render only the unique reviewed Written source, never a replay copy.

    Existing resolver establishes exact identity. The marker-after-stem variant
    must recover the immediately preceding item label, not an arbitrary heading.
    Unsupported/ambiguous layouts fail with the actual canonical ID.
    """
    binding, error = resolve_written_source(raw, item_id)
    if binding is None:
        raise ValueError(f"{item_id}: Written source binding {error}")
    lines = raw.splitlines()
    block = "\n".join(lines[binding["line_start"] - 1:binding["line_end"]])
    if binding["format"] == "written_html_section":
        # The reviewed historical library uses an explicit section, introductory
        # metadata/link, actual problem paragraphs and one solution disclosure.
        # Convert only the supported markup, preserving text/TeX/rubric exactly.
        # Unsupported rich content must fail rather than silently lose a figure.
        import html
        m = re.fullmatch(r"\s*<section\b[^>]*>([\s\S]*?)</section\s*>\s*", block)
        if not m:
            raise ValueError(f"{item_id}: Written HTML section boundary")
        content = m.group(1)
        ds = list(re.finditer(r"<details\b[^>]*>\s*<summary\b[^>]*>([^<]*)</summary>([\s\S]*?)</details\s*>", content, re.I))
        if len(ds) != 1 or content[ds[0].end():].strip():
            raise ValueError(f"{item_id}: Written HTML disclosure boundary")
        d = ds[0]
        head = content[:d.start()]
        head = re.sub(r'<p class="thpt-r4-eyebrow">[^<]*</p>\s*', '', head, count=1)
        head = re.sub(r'<h2>[^<]*</h2>\s*', '', head, count=1)
        head = re.sub(r'<p>\s*<a class="thpt-r4-remediation-link" href="[^"]+">[^<]*</a>\s*</p>\s*', '', head, count=1)
        def paragraphs(value):
            value = re.sub(r'</?span(?:\s+class="arithmatex")?>', '', value)
            value = re.sub(r'</?(?:strong|b)>', '**', value)
            value = re.sub(r'</?(?:em|i)>', '*', value)
            value = re.sub(r'<p>', '', value)
            value = re.sub(r'</p>', '\n\n', value)
            value = re.sub(r'<br\s*/?>', '\n', value)
            if re.search(r'</?[A-Za-z][^>]*>', value):
                raise ValueError(f"{item_id}: unsupported Written HTML markup")
            return html.unescape(value).strip()
        stem, review = paragraphs(head), "**" + html.unescape(d.group(1)).strip() + "**\n\n" + paragraphs(d.group(2))
        if not stem or not review or not re.search(r"rubric", review, re.I):
            raise ValueError(f"{item_id}: Written HTML fields missing")
        return stem, review
    details = list(_WRITTEN_DETAILS.finditer(block))
    if binding["format"] == "topic_written_marker":
        if len(details) != 1:
            raise ValueError(f"{item_id}: expected one Written disclosure")
        d = details[0]
        stem = re.sub(r"<!--[\s\S]*?-->", "", block[:d.start()]).strip()
        stem = _WRITTEN_LABEL.sub("", stem, count=1).strip()
        if not stem:
            # Some approved sources place ITEM_ID immediately after the stem.
            before = "\n".join(lines[:binding["line_start"] - 1])
            labels = list(_WRITTEN_LABEL.finditer(before))
            if not labels:
                raise ValueError(f"{item_id}: preceding Written stem missing")
            stem = before[labels[-1].end():].strip()
            if not stem or re.search(r"<!--|</?details\b|(?m:^#{1,6}\s)", stem):
                raise ValueError(f"{item_id}: preceding Written stem ambiguous")
        review = d.group(1).strip()
        if not re.search(r"rubric", review, re.I):
            # Some canonical disclosures label the rubric in their summary only;
            # point-by-point scoring is already embedded in the original solution.
            summary = re.search(r"<summary\b[^>]*>([^<]*)</summary>", d.group(), re.I)
            if summary and re.search(r"rubric", summary.group(1), re.I):
                review = "**" + summary.group(1).strip() + "**\n\n" + review
    else:
        matches = list(_WRITTEN_STEM.finditer(block))
        if len(matches) != 1:
            raise ValueError(f"{item_id}: expected one explicit Written stem")
        start = matches[0].end()
        review_marker = _WRITTEN_REVIEW.search(block, start)
        if review_marker is None:
            raise ValueError(f"{item_id}: Written review missing")
        stem = block[start:review_marker.start()].strip()
        review = block[review_marker.start():].strip()
        # Internal assessment metadata is not a second answer/rubric.
        review = re.split(r"(?im)^[ \t]*(?:[-*]\s+)?\*\*(?:Đánh giá|Lưu ý đánh giá):\*\*", review, maxsplit=1)[0].strip()
    if not stem or not review or not re.search(r"rubric", review, re.I):
        raise ValueError(f"{item_id}: Written stem, solution or rubric missing")
    if re.search(r"(?i)<(?:script|iframe|object|embed)\b", stem + review):
        raise ValueError(f"{item_id}: unsupported active Written markup")
    return stem, review



def sgk_written_public_fields(raw, item_id):
    """Extend the existing Written resolver only for unresolved SGK formats.
    Keep accepted Topic projections byte-for-byte; never guess a source by order.
    All text/TeX/rubric comes from the exact referenced blob.
    """
    try:
        return _written_public_fields(raw, item_id)
    except ValueError as original_error:
        error = str(original_error)
    import html
    def fail(reason):
        raise ValueError(f"{item_id}: {reason}; previous resolver: {error}")
    def inline(value):
        value = re.sub(r'</?span(?:\s+class="arithmatex")?>', '', value)
        value = re.sub(r'</?(?:strong|b)>', '**', value)
        value = re.sub(r'</?(?:em|i)>', '*', value)
        value = re.sub(r'<br\s*/?>', '\n', value)
        if re.search(r'</?[A-Za-z][^>]*>', value):
            fail("unsupported inline HTML")
        return html.unescape(value)
    def rich(value):
        # The historical library contains ordinary paragraph, list and table
        # blocks. Only those exact supported structures are converted.
        def table(m):
            content = m[1]
            content = re.sub(r'</?(?:thead|tbody)\s*>', '', content)
            rows = list(re.finditer(r'<tr\s*>(.*?)</tr\s*>', content, re.S))
            if not rows or re.sub(r'<tr\s*>.*?</tr\s*>', '', content, flags=re.S).strip():
                fail("unsupported table row structure")
            result = []
            for i, row in enumerate(rows):
                tag = "th" if i == 0 else "td"
                cells = re.findall(fr'<{tag}\s*>(.*?)</{tag}\s*>', row[1], re.S)
                if not cells or re.sub(fr'<{tag}\s*>.*?</{tag}\s*>', '', row[1], flags=re.S).strip():
                    fail("unsupported table cell structure")
                cells = [inline(x).strip() for x in cells]
                if any("\n" in x or re.search(r"(?<!\\)\|", x) for x in cells):
                    fail("table cell requires explicit pipe/line preservation")
                if result and len(cells) != len(result[0]):
                    fail("ragged table")
                result.append(cells)
            def line(cells):
                return "| " + " | ".join(cells) + " |"
            return "\n\n" + line(result[0]) + "\n" + line(["---"] * len(result[0])) + "\n" + "\n".join(map(line, result[1:])) + "\n\n"
        value = re.sub(r'<table\s*>(.*?)</table\s*>', table, value, flags=re.S)
        def listing(m):
            tag, content = m[1], m[2]
            entries = re.findall(r'<li\s*>(.*?)</li\s*>', content, re.S)
            if not entries or re.sub(r'<li\s*>.*?</li\s*>', '', content, flags=re.S).strip():
                fail("unsupported list structure")
            return "\n\n" + "\n".join((f"{i+1}. " if tag=="ol" else "- ") + inline(x).strip() for i,x in enumerate(entries)) + "\n\n"
        value = re.sub(r'<(ol|ul)\s*>(.*?)</\1\s*>', listing, value, flags=re.S)
        value = re.sub(r'<p\s*>', '', value)
        value = re.sub(r'</p\s*>', '\n\n', value)
        return inline(value).strip()
    sections = list(re.finditer(r'<section\b[^>]*\bdata-thpt-written-canonical\s*=\s*(["\x27])'+re.escape(item_id)+r'\1[^>]*>(.*?)</section\s*>', raw, re.S))
    if sections:
        if len(sections)!=1:
            fail("ambiguous HTML identity")
        body = sections[0][2]
        disclosures = list(re.finditer(r'<details\b[^>]*>\s*<summary\b[^>]*>([^<]*)</summary>(.*?)</details\s*>', body, re.S))
        if not disclosures or len(disclosures)>2:
            fail("unsupported HTML disclosure count")
        head = body[:disclosures[0].start()]
        head = re.sub(r'<p class="thpt-r4-eyebrow">[^<]*</p>\s*', '', head, count=1)
        head = re.sub(r'<h2>[^<]*</h2>\s*', '', head, count=1)
        head = re.sub(r'<p>\s*<a class="thpt-r4-remediation-link" href="[^"]+">[^<]*</a>\s*</p>\s*', '', head, count=1)
        stem = rich(head)
        previous, chunks, solutions = disclosures[0].start(), [], 0
        for d in disclosures:
            if body[previous:d.start()].strip():
                fail("content between disclosures")
            label = html.unescape(d[1]).strip()
            value = rich(d[2])
            if not value:
                fail("empty disclosure")
            if re.match(r"(?i)gợi ý|hint", label):
                if chunks:
                    fail("hint after solution")
            elif re.search(r"rubric", label, re.I) and re.search(r"lời giải|đối chiếu", label,re.I):
                solutions += 1
            else:
                fail("unrecognized disclosure")
            chunks.append("**"+label+":**\n\n"+value)
            previous = d.end()
        if body[previous:].strip() or not stem or solutions!=1:
            fail("incomplete HTML Written fields")
        return stem,"\n\n".join(chunks)
    # Exact source headings or exact inline Written ID. The inline form is
    # present inside outcome sections or directly after an exact item heading.
    heads = list(re.finditer(r"(?m)^#{1,6}[ \t]+[^\n]+", raw))
    token = re.compile(r"(?<![A-Z0-9-])"+re.escape(item_id)+r"(?![A-Z0-9-])")
    inlines = list(re.finditer(r"(?m)^[ \t]*\*\*Written \x60"+re.escape(item_id)+r"\x60\*\*[ \t]*[—–-][ \t]*", raw))
    stem_re = re.compile(r"(?im)^[ \t]*(?:-\s+)?\*\*(?:Đề(?: bài| tự luận(?: mới)?| tự biên soạn| cho học sinh \([^*\n]+\))?|STEM)\s*:\*\*[ \t]*")
    review_re = re.compile(r"(?im)^[ \t]*(?:-\s+)?(?:\*\*(?:Gợi ý[^*\n]*|Hint[^*\n]*|Đáp án[^*\n]*|Lời giải[^*\n]*|Bài giải[^*\n]*|Giải/Lập luận|Hướng giải[^*\n]*|WORKED_SOLUTION[^*\n]*)\s*:\*\*|\*Lời giải chuẩn tự đối chiếu:\*)[ \t]*")
    rubric_re = re.compile(r"(?im)^[ \t]*(?:-\s+)?\*\*Rubric[^*\n]*:\*\*")
    blocks=[]
    if inlines:
        if len(inlines)!=1:
            fail("ambiguous inline Written ID")
        m=inlines[0]
        end=next((head.start() for head in heads if head.start()>m.start()),len(raw))
        blocks=[(raw[m.end():end],0)]
    else:
        for head in heads:
            if not token.search(head.group()):
                continue
            end=next((n.start() for n in heads if n.start()>head.start()),len(raw))
            block=raw[head.end():end]
            stems=list(stem_re.finditer(block))
            if len(stems)==1 and review_re.search(block,stems[0].end()) and rubric_re.search(block):
                blocks.append((block,stems[0].end()))
    if len(blocks)!=1:
        fail("ambiguous or unresolved exact Written block")
    block,start=blocks[0]
    review_marker=review_re.search(block,start)
    if not review_marker:
        fail("missing solution boundary")
    stem=block[start:review_marker.start()].strip()
    review=block[review_marker.start():].strip()
    if not stem or not rubric_re.search(review) or not re.search(r"(?im)(?:lời giải|hướng giải|giải/lập luận|worked_solution|đáp án)", review):
        fail("missing stem/solution/rubric")
    # Convert only the exact reviewed hint disclosure to the existing hint
    # label. Keep its contents separate and do not expose it as a solution.
    def hint_details(m):
        return "**Gợi ý từng bước:**\n\n"+rich(m[1])+"\n\n"
    review=re.sub(r'<details>\s*<summary>Gợi ý từng bước</summary>(.*?)</details\s*>',hint_details,review,flags=re.S)
    review=re.sub(r"(?im)^\*Lời giải chuẩn tự đối chiếu:\*", "**Lời giải chuẩn tự đối chiếu:**", review)
    review=re.sub(r"(?im)^\*\*WORKED_SOLUTION \(SELF_REVEAL_AFTER_ATTEMPT\):\*\*", "**Lời giải:**", review)
    review=re.sub(r"(?im)^[ \t]*-\s+\*\*Giải/Lập luận:\*\*", "**Lời giải/Lập luận:**",review)
    review=re.sub(r"(?im)^\*\*Hướng giải tự đối chiếu SAU KHI tự làm:\*\*", "**Lời giải tự đối chiếu SAU KHI tự làm:**",review)
    if re.search(r"<(?:/?[A-Za-z][^>\n]*)>",stem+review):
        fail("unsupported residual HTML")
    return stem,review

def test_sgk_written_formats():
    ident="THPT-G12-EXP01-W01"
    src=f"## {ident}\n\n**Written \x60{ident}\x60** — Đề x\n\n*Lời giải chuẩn tự đối chiếu:* y\n\n**Rubric /5:** z\n\n**D6 HELP:** t\n\n## Next\nOTHER"
    stem,review=sgk_written_public_fields(src,ident)
    assert stem=="Đề x" and "**Lời giải chuẩn tự đối chiếu:** y" in review and "**Rubric /5:** z" in review and "OTHER" not in review
    src=f"## {ident}\n**Đề tự biên soạn:** x\n- **Đáp án:** a\n- **Giải/Lập luận:** b\n- **Rubric /5:** c\n"
    stem,review=sgk_written_public_fields(src,ident)
    assert stem=="x" and "Rubric /5" in review and "b" in review
    src=f'<section data-thpt-written-canonical="{ident}"><h2>Title</h2><p>x</p><details><summary>Gợi ý (tự chọn)</summary><p>h</p></details><details><summary>Đối chiếu lời giải và rubric</summary><p>y</p><table><thead><tr><th>T</th><th>Điểm</th></tr></thead><tbody><tr><td>Z</td><td>1</td></tr></tbody></table></details></section>'
    stem,review=sgk_written_public_fields(src,ident)
    assert stem=="x" and "**Gợi ý (tự chọn):**" in review and "| Z | 1 |" in review
    for invalid in (src+src, src.replace("<p>y</p>","<img src='x'>"), src.replace("<td>Z</td>","<td>Z|W</td>")):
        try:
            sgk_written_public_fields(invalid,ident)
        except ValueError:
            pass
        else:
            raise AssertionError("unsupported Written format must HOLD")

def _topic_public_placement(p, item, topic):
    """Interpret reviewed placement, not staging auto_grade/mastery flags."""
    name = p["collection"].rsplit(":", 1)[-1]
    assert p["collection"] == f"TOPIC:{topic}:{name}"
    use = p.get("candidate_use") or {}
    typ = item["exercise_type"]
    out = {k: p[k] for k in ("collection", "role", "order", "item_id",
                             "outcome_id", "group_id", "group_title") if k in p}
    if name == "PRACTICE":
        mode = "INTERACTIVE_PRACTICE" if typ == "INTERACTIVE" else "WRITTEN_SELF_COMPARE"
        assert use.get("mode", mode) == mode, p["item_id"]
        assert p.get("group_id") and p.get("group_title"), (
            "PRACTICE_GROUP_BINDING_MISSING", topic, p["item_id"])
        out["candidate_use"] = {"mode": mode}
    elif name == "SELF_CHECK":
        assert typ == "INTERACTIVE" and use.get("mode") == "INTERACTIVE_SELF_CHECK", p["item_id"]
        assert use.get("reveal") == "AFTER_WHOLE_SUBMISSION", p["item_id"]
        assert use.get("hints_before_submission") is False, p["item_id"]
        out["candidate_use"] = {"mode": "INTERACTIVE_SELF_CHECK",
                                "reveal": "AFTER_WHOLE_SUBMISSION",
                                "hints_before_submission": False}
    elif name == "KNOWLEDGE_FIRST_TRY":
        assert typ == "INTERACTIVE" and use.get("mode") == "INTERACTIVE_PRACTICE", p["item_id"]
        assert p.get("outcome_id"), p["item_id"]
        out["candidate_use"] = {k: use[k] for k in (
            "mode", "related_practice_item_ids", "practice_orders", "remediation") if k in use}
    else:
        raise ValueError(f"Unexpected Topic collection {p['collection']}")
    return out


def build_topic_projection(topic, items=None, first_tries=None, source_cache=None):
    """One Topic slice; no learner source duplication, no private assessment.

    This is the release candidate builder for CĐ02–22. CĐ01's accepted exact
    payload remains immutable. All counts derive from the actual placements.
    """
    if not _TOPIC_ID.fullmatch(topic):
        raise ValueError(f"Unknown Topic {topic}")
    if topic == "CD01":
        return build_cd01_projection()
    items = record_map() if items is None else items
    first_tries = load(BANK / "placements" / "topic-knowledge-first-try.json") if first_tries is None else first_tries
    source_cache = {} if source_cache is None else source_cache
    source_places = load(BANK / "placements" / (topic.lower() + ".json"))
    source_places += [p for p in first_tries if p["collection"] == f"TOPIC:{topic}:KNOWLEDGE_FIRST_TRY"]
    names = ("PRACTICE", "SELF_CHECK", "KNOWLEDGE_FIRST_TRY")
    places = {}
    for name in names:
        key = f"TOPIC:{topic}:{name}"
        ps = sorted((p for p in source_places if p["collection"] == key), key=lambda p: p["order"])
        assert ps and [p["order"] for p in ps] == list(range(1, len(ps) + 1)), ("ORDER", key)
        assert len({p["item_id"] for p in ps}) == len(ps), ("DUPLICATE_PLACEMENT", key)
        places[key] = [_topic_public_placement(p, items[p["item_id"]], topic) for p in ps]
    assert sum(map(len, places.values())) == len(source_places), ("UNEXPECTED_COLLECTION", topic)
    practice = {p["item_id"]: p for p in places[f"TOPIC:{topic}:PRACTICE"]}
    group_titles = {}
    for p in practice.values():
        assert group_titles.setdefault(p["group_id"], p["group_title"]) == p["group_title"], ("GROUP_TITLE", p)
    first = places[f"TOPIC:{topic}:KNOWLEDGE_FIRST_TRY"]
    for p in first:
        use = p["candidate_use"]
        targets = use.get("related_practice_item_ids")
        assert targets and len(targets) == len(set(targets)), ("D6_TARGET", p)
        assert [practice[t]["order"] for t in targets] == use.get("practice_orders"), ("D6_ORDER", p)
    for p in places[f"TOPIC:{topic}:SELF_CHECK"]:
        if p["item_id"] in practice and not p.get("outcome_id"):
            p["outcome_id"] = practice[p["item_id"]].get("outcome_id")
    ids = {p["item_id"] for ps in places.values() for p in ps}
    public = {}
    for ident in sorted(ids):
        q = items[ident]
        assert q["item_id"] == ident and q.get("content_version"), ident
        if q["exercise_type"] == "INTERACTIVE":
            validate_choice(q)
            public[ident] = {k: q[k] for k in _PUBLIC_ITEM_FIELDS if k in q}
        else:
            assert q["exercise_type"] == "WRITTEN" and q.get("auto_grade") is False, ident
            blob = q["source"]["blob"]
            if blob not in source_cache:
                source_cache[blob] = git("cat-file", "blob", blob)
            stem, review = _written_public_fields(source_cache[blob], ident)
            public[ident] = {"item_id": ident, "content_version": q["content_version"],
                             "exercise_type": "WRITTEN", "stem": stem,
                             "worked_solution": review, "auto_grade": False}
    return {"schema": "slm-thpt-shared-exercise-projection-v1",
            "status": "TOPIC_PUBLIC_BANK", "topic": topic,
            "items": public, "placements": places}



def bind_topic_first_try_labels(raw, topic, placements):
    """Attach exact canonical binding to generated learner markup only.

    Some sources place the explicit ID after the stem; earlier sources use
    OUTCOME_ID before the concept. Bind by those identities, never panel count
    or a guessed ordinal. CĐ17's separate model-discovery prompt is retained.
    """
    label_pattern = re.compile(r"(?m)^[ \t]*\*\*Vận dụng[:.]?\*\*")
    reveal_pattern = re.compile(
        r"<details\b[^>]*>\s*<summary\b[^>]*>Đối chiếu</summary>[\s\S]*?</details\s*>", re.I)
    labels, disclosures = list(label_pattern.finditer(raw)), list(reveal_pattern.finditer(raw))
    assert len(labels) == len(disclosures), ("FIRST_TRY_BOUNDARIES", topic)
    seen, replacements, begin = set(), [], 0
    for label, disclosure in zip(labels, disclosures):
        assert begin <= label.start() < disclosure.start(), ("FIRST_TRY_BOUNDARY", topic, label.start())
        comments = re.findall(r"<!--[\s\S]*?-->", raw[begin:disclosure.start()])
        explicit = [p for p in placements if any(re.search(
            r"(?:CANONICAL_ITEM_ID|ITEM_ID):\s*" + re.escape(p["item_id"]) + r"(?![A-Z0-9-])", c)
            for c in comments)]
        matches = explicit or [p for p in placements if any(re.search(
            r"OUTCOME_ID:\s*" + re.escape(p["outcome_id"]) + r"(?![A-Z0-9-])", c)
            for c in comments)]
        if not matches and topic == "CD17":
            next_heading = re.search(r"(?m)^#{2,4}\s", raw[disclosure.end():])
            tail = raw[disclosure.end():disclosure.end() + next_heading.start()] if next_heading else ""
            # This reviewed model-discovery exercise has no canonical scored
            # placement. It stays as an ordinary voluntary self-comparison.
            if "AUTHOR_ONLY_MODEL_REFERENCE: SLM-TOP17-FRUSTUM-VOLUME-R00" in tail:
                begin = disclosure.end()
                continue
        assert len(matches) == 1, ("FIRST_TRY_IDENTITY", topic, label.start(), matches)
        p = matches[0]
        ident = p["item_id"]
        assert ident not in seen, ("DUPLICATE_FIRST_TRY", topic, ident)
        seen.add(ident)
        replacement = (f'<strong data-slm-topic-first-try="{ident}" '
                       f'data-slm-topic-outcome="{p["outcome_id"]}">Vận dụng</strong>')
        # Preserve indentation and any inline stem after the label.
        replacements.append((label.start(), label.end(), replacement))
        begin = disclosure.end()
    assert seen == {p["item_id"] for p in placements}, ("FIRST_TRY_MISSING", topic)
    for start, end, replacement in reversed(replacements):
        raw = raw[:start] + replacement + raw[end:]
    return raw


def write_topic_release_candidates(topics, out):
    """Generate only the requested learner slices outside docs; exact errors
    are scoped to the affected Topic and no partial output can pass as ready."""
    items, first_tries, cache = record_map(), load(BANK / "placements" / "topic-knowledge-first-try.json"), {}
    out.mkdir(parents=True, exist_ok=True)
    errors = []
    for topic in topics:
        try:
            p = build_topic_projection(topic, items, first_tries, cache)
        except (ValueError, AssertionError, KeyError, subprocess.CalledProcessError) as e:
            errors.append({"topic": topic, "reason": str(e)})
            continue
        (out / (topic.lower() + "-adapter-candidate.json")).write_text(
            json.dumps(p, ensure_ascii=False, sort_keys=True, indent=2) + "\n", encoding="utf-8")
        print("TOPIC_ADAPTER_PROJECTION", topic, json.dumps({
            "items": len(p["items"]), "placements": {k: len(v) for k, v in p["placements"].items()},
            "sha256": digest(p)}, ensure_ascii=False))
    if errors:
        raise SystemExit("TOPIC_PROJECTION_HOLD " + json.dumps(errors, ensure_ascii=False))


# R01 SGK: the first staged slice has an exact public route contract.
# Nothing in this candidate is installed into MkDocs or exposed to the browser
# until the corresponding consumers, scoring boundary and QA are complete.
# Explicit source-bound profiles. No discovery of private assessment routes.
_SGK_G10_PROFILES = {
    "CHI": {"roman": "i", "lessons": (1, 2), "topic": "CD01", "count": 43, "end": 14, "practice": 16},
    "CHII": {"roman": "ii", "lessons": (3, 4), "topic": "CD02", "count": 42, "end": 14, "practice": 16},
}

def sgk_g10_routes(chapter):
    profile = _SGK_G10_PROFILES[chapter]
    roman, lessons = profile["roman"], profile["lessons"]
    base = f"docs/thpt-preview/sgk/chuong-{roman}/"
    routes = {base + f"bai-{n}.md": (f"B{n:02d}:KNOWLEDGE_FIRST_TRY",) for n in lessons}
    routes[base + "luyen-tap.md"] = tuple(f"B{n:02d}:{role}" for n in lessons for role in ("CORE", "PRACTICE"))
    routes[base + "tu-kiem-tra-chuong.md"] = ("SELF_CHECK",)
    routes[f"docs/thpt-preview/thu-vien/tu-luan-chuong-{roman}.md"] = ("WRITTEN",)
    return routes

def build_sgk_g10_candidate(chapter, items=None):
    """Only already-public source-bound SGK chapters; canonical data outside docs."""
    profile = _SGK_G10_PROFILES[chapter]
    items = record_map() if items is None else items
    prefix = f"SGK:G10:{chapter}:"
    source_places = [p for p in load(BANK / "placements/sgk-g10.json")
                     if p["collection"].startswith(prefix)]
    route_collections = {path: [prefix + name for name in names]
                         for path, names in sgk_g10_routes(chapter).items()}
    legacy_end_path = f"docs/assets/data/thpt-g10-readiness/{chapter}.json"
    legacy_practice_path = f"docs/assets/javascripts/thpt-{chapter.lower()}-reviewed-formative-v1.js"
    grouped = defaultdict(list)
    for p in source_places:
        grouped[p["collection"]].append(p)
    assert set(grouped) == {k for ks in route_collections.values() for k in ks}
    legacy_end = load(ROOT / legacy_end_path)
    assert legacy_end["chapter"] == chapter and legacy_end["scope"] == "SGK_CHAPTER_READINESS"
    end_ids = [q["item_id"] for q in legacy_end["items"]]
    assert len(end_ids) == len(set(end_ids)) == profile["end"]
    legacy_practice = projection_records((ROOT / legacy_practice_path).read_text(encoding="utf-8"))
    assert len(legacy_practice) == profile["practice"] and all(len(v) == 1 for v in legacy_practice.values())
    topic = build_topic_projection(profile["topic"], items=items)["items"]
    public, placements, parity_delta = {}, {}, []
    for collection, ps in sorted(grouped.items()):
        ps = sorted(ps, key=lambda p: p["order"])
        assert [p["order"] for p in ps] == list(range(1, len(ps) + 1)), collection
        assert len({p["item_id"] for p in ps}) == len(ps), collection
        name = collection.rsplit(":", 1)[-1]
        out = []
        for p in ps:
            ident = p["item_id"]
            q = items[ident]
            assert q["item_id"] == ident and q["content_version"], ident
            placement = {k: p[k] for k in ("collection", "order", "item_id", "skill_id", "optional") if k in p}
            use = p.get("candidate_use") or {}
            if name == "WRITTEN":
                assert p["role"] == "SGK_WRITTEN" and q["exercise_type"] == "WRITTEN" and q["auto_grade"] is False, ident
                # Same exact Written extraction already used by CĐ01; no second source.
                record = dict(topic[ident])
                assert record["content_version"] == q["content_version"]
                placement.update(role="SGK_WRITTEN", candidate_use={"mode": "WRITTEN_SELF_COMPARE"})
            else:
                assert q["exercise_type"] == "INTERACTIVE", ident
                validate_choice(q)
                record = {k: q[k] for k in _PUBLIC_ITEM_FIELDS if k in q}
                if name == "SELF_CHECK":
                    src = q["source"]
                    assert ident in end_ids and src.get("owner_public_policy") == 662, ident
                    assert src["public_projection"]["path"] == legacy_end_path, ident
                    assert src["public_page"]["path"] == f"docs/thpt-preview/sgk/chuong-{profile['roman']}/tu-kiem-tra-chuong.md", ident
                    assert use.get("mode") == "INTERACTIVE_SELF_CHECK" and use.get("reveal") == "AFTER_WHOLE_SUBMISSION" and use.get("hints_before_submission") is False, ident
                    assert bool(p.get("optional")) == bool(next(x for x in legacy_end["items"] if x["item_id"] == ident).get("optional")), ident
                    # The canonical public self-check rubric is review content.
                    if q.get("rubric"):
                        record["rubric"] = q["rubric"]
                    placement.update(role="SGK_PUBLIC_SELF_CHECK", candidate_use={
                        "mode": "INTERACTIVE_SELF_CHECK", "reveal": "AFTER_WHOLE_SUBMISSION",
                        "hints_before_submission": False})
                elif name == "KNOWLEDGE_FIRST_TRY":
                    assert p["role"] == "SGK_FIRST_TRY" and use.get("mode") == "INTERACTIVE_PRACTICE", ident
                    targets = use["related_practice_item_ids"]
                    collections = use["practice_collections"]
                    orders = use["practice_orders"]
                    assert targets and len(targets) == len(collections) == len(orders), ident
                    assert len(set(zip(targets, collections, orders))) == len(targets), ident
                    for target, key, order in zip(targets, collections, orders):
                        assert key.startswith(prefix) and key.rsplit(":", 1)[-1] in ("CORE", "PRACTICE"), ident
                        assert sum(x["item_id"] == target and x["order"] == order for x in grouped[key]) == 1, (ident, target, key, order)
                    placement.update(role="SGK_FIRST_TRY", candidate_use={
                        "mode": "INTERACTIVE_PRACTICE", "reveal": "AFTER_EACH_ANSWER",
                        "related_practice_item_ids": targets, "practice_collections": collections,
                        "practice_orders": orders})
                else:
                    assert name in ("CORE", "PRACTICE") and p["role"] == "SGK_" + name, ident
                    assert ident in legacy_practice, ident
                    placement.update(role=p["role"], candidate_use={"mode": "INTERACTIVE_PRACTICE"})
            if ident in topic:
                changed = sorted(k for k in set(record) | set(topic[ident])
                                 if record.get(k) != topic[ident].get(k) or (k in record) != (k in topic[ident]))
                if changed:
                    parity_delta.append({"item_id": ident, "fields": changed})
            assert public.setdefault(ident, record) == record, ident
            out.append(placement)
        placements[collection] = out
    assert [p["item_id"] for p in placements[prefix + "SELF_CHECK"]] == end_ids
    assert {p["item_id"] for k, ps in placements.items() if k.endswith((":CORE", ":PRACTICE")) for p in ps} == set(legacy_practice)
    assert len(public) == sum(map(len, placements.values())) == profile["count"]
    assert Counter(q["exercise_type"] for q in public.values()) == {"INTERACTIVE": profile["count"] - 2, "WRITTEN": 2}
    expected_types = {"SINGLE_CHOICE": 38, "MULTIPLE_CHOICE": 3} if chapter == "CHI" else {"SINGLE_CHOICE": 38, "MULTIPLE_CHOICE": 2}
    assert Counter(q["interaction"]["type"] for q in public.values() if q["exercise_type"] == "INTERACTIVE") == expected_types

    # Verify actual source bindings by IDs, not a guessed ordinal or UI label.
    routes = {}
    for path, keys in route_collections.items():
        raw = (ROOT / path).read_text(encoding="utf-8")
        if keys[0].endswith(":KNOWLEDGE_FIRST_TRY"):
            marker_ids = re.findall(r'data-thpt-first-try-id="([^"]+)"', raw)
            assert marker_ids == [p["item_id"] for p in placements[keys[0]]], path
        elif keys[0].endswith(":WRITTEN"):
            marker_ids = re.findall(r'data-thpt-written-canonical="([^"]+)"', raw)
            assert marker_ids == [p["item_id"] for p in placements[keys[0]]], path
        elif keys[0].endswith(":SELF_CHECK"):
            assert raw.count(f'data-g10-chapter-selfcheck="{chapter}"') == 1, path
        else:
            expected = [f"b{int(k.split(':')[-2][1:])}-{k.split(':')[-1].lower()}" for k in keys]
            assert re.findall(r'data-thpt-open-quiz="([^"]+)"', raw) == expected, path
        route_places = {k: placements[k] for k in keys}
        route_ids = {p["item_id"] for ps in route_places.values() for p in ps}
        routes[path] = {"schema": "slm-thpt-shared-exercise-projection-v1",
                        "status": "SGK_CANDIDATE_NOT_PUBLIC", "grade": 10, "chapter": chapter,
                        "source_route": path, "items": {i: public[i] for i in sorted(route_ids)},
                        "placements": route_places}
    assert sum(len(p["items"]) for p in routes.values()) == profile["count"]
    legacy = {i: v[0] for i, v in legacy_practice.items()}
    legacy.update({q["item_id"]: q for q in legacy_end["items"]})
    # Record literal field deltas, not an unsupported semantic equivalence claim.
    delta = []
    for ident, old in sorted(legacy.items()):
        new = public[ident]
        pairs = {"stem": (old.get("stem"), new.get("stem")),
                 "solution": (old.get("solution"), new.get("worked_solution")),
                 "options": (old.get("options"), new.get("options")),
                 "answer": (old.get("answerKey", old.get("answer")), new.get("answer_key")),
                 "hints": (old.get("hint"), new.get("hints")),
                 "rubric": (old.get("rubric"), new.get("rubric"))}
        delta.append({"item_id": ident, "fields_changed": [k for k, (a, b) in pairs.items() if a != b]})
    audit = {"status": "INTAKE_ONLY_NOT_PUBLIC", "chapter": f"G10:{chapter}",
             "legacy_practice_count": len(legacy_practice), "legacy_public_end_count": len(end_ids),
             "legacy_delta": delta, "shared_topic_ids": sorted(set(public) & set(topic)),
             "shared_topic_field_delta": parity_delta,
             "first_try_d6_joins": sum(len(p["candidate_use"]["related_practice_item_ids"])
                                      for k, ps in placements.items() if k.endswith(":KNOWLEDGE_FIRST_TRY") for p in ps)}
    # Current reviewed CD01 special-case projection omits this canonical field.
    # Report, do not silently drop it in SGK or claim full parity. R02 must resolve.
    assert parity_delta == ([{"item_id": "THPT-G10-B02-P05", "fields": ["check_again"]}] if chapter == "CHI" else []), parity_delta
    return routes, audit


# All remaining G10 chapters use the exact same public END shell.
# Keep the other three route families unactivated until their own bindings pass.
_SGK_G10_END_PROFILES = {
    "CHIII": ("iii", 14), "CHIV": ("iv", 21), "CHV": ("v", 18),
    "CHVI": ("vi", 20), "CHVII": ("vii", 22), "CHVIII": ("viii", 14),
    "CHIX": ("ix", 6),
}

def sgk_g10_end_route(chapter):
    roman, _ = _SGK_G10_END_PROFILES[chapter]
    return f"docs/thpt-preview/sgk/chuong-{roman}/tu-kiem-tra-chuong.md"

def build_sgk_g10_end_candidate(chapter, items=None):
    items = record_map() if items is None else items
    _, count = _SGK_G10_END_PROFILES[chapter]
    path = sgk_g10_end_route(chapter)
    legacy_path = f"docs/assets/data/thpt-g10-readiness/{chapter}.json"
    legacy = load(ROOT / legacy_path)
    assert legacy["chapter"] == chapter and legacy["scope"] == "SGK_CHAPTER_READINESS"
    assert legacy["mastery_credit"] is False and legacy["persist_results"] is False
    raw = (ROOT / path).read_text(encoding="utf-8")
    assert raw.count(f'data-g10-chapter-selfcheck="{chapter}"') == 1
    collection = f"SGK:G10:{chapter}:SELF_CHECK"
    ps = sorted((p for p in load(BANK / "placements/sgk-g10.json")
                 if p["collection"] == collection), key=lambda p: p["order"])
    assert len(ps) == len(legacy["items"]) == count
    assert [p["order"] for p in ps] == list(range(1, count + 1))
    ids = [p["item_id"] for p in ps]
    assert len(set(ids)) == count
    legacy_by_id = {q["item_id"]: q for q in legacy["items"]}
    assert set(ids) == set(legacy_by_id)
    records, rows = {}, []
    for p in ps:
        ident = p["item_id"]
        q = items[ident]
        src, use = q["source"], p.get("candidate_use") or {}
        assert q["exercise_type"] == "INTERACTIVE" and src.get("owner_public_policy") == 662, ident
        assert src["public_projection"]["path"] == legacy_path and src["public_page"]["path"] == path, ident
        assert use.get("mode") == "INTERACTIVE_SELF_CHECK" and use.get("reveal") == "AFTER_WHOLE_SUBMISSION" and use.get("hints_before_submission") is False, ident
        assert bool(p.get("optional")) == bool(legacy_by_id[ident].get("optional")), ident
        bank_record = {k: q[k] for k in _PUBLIC_ITEM_FIELDS if k in q}
        validate_choice(q)
        if q.get("rubric"):
            bank_record["rubric"] = q["rubric"]
        records[ident] = bank_record
        row = {k: p[k] for k in ("collection", "order", "item_id", "skill_id", "optional") if k in p}
        row.update(role="SGK_PUBLIC_SELF_CHECK", candidate_use={
            "mode": "INTERACTIVE_SELF_CHECK", "reveal": "AFTER_WHOLE_SUBMISSION",
            "hints_before_submission": False})
        rows.append(row)
    return {"schema": "slm-thpt-shared-exercise-projection-v1",
            "status": "SGK_CANDIDATE_NOT_PUBLIC", "grade": 10, "chapter": chapter,
            "source_route": path, "items": records, "placements": {collection: rows}}

# R5 uses only current canonical items + ordered placements. No standalone
# preview HTML, CSS, draft IDs or old answer keys are valid inputs here.
_SGK_R5_PROFILES = {
    (10, "EXP"): ("bo-sung/luyen-tap", "bo-sung/tu-kiem-tra", 13, 13),
    (10, "YEAR"): ("on-tap-cuoi-nam/luyen-tap", "on-tap-cuoi-nam/tu-kiem-tra", 25, 21),
    (11, "EXP"): ("bo-sung/luyen-tap-trai-nghiem", "bo-sung/tu-kiem-tra-trai-nghiem", 19, 17),
    (11, "YEAR"): ("bo-sung/luyen-tap-on-tap-cuoi-nam", "bo-sung/tu-kiem-tra", 35, 21),
    (12, "EXP"): ("bo-sung/luyen-tap-trai-nghiem", "bo-sung/tu-kiem-tra-trai-nghiem", 40, 19),
    (12, "YEAR"): ("on-tap-cuoi-nam/luyen-tap", "on-tap-cuoi-nam/tu-kiem-tra", 23, 20),
}
def sgk_r5_routes():
    if not (BANK / "items/sgk-six-chapters-r5.json").is_file():
        return {}
    return {f"thpt-preview/sgk/lop-{grade}/{route}.md": (grade, unit, mode)
            for (grade, unit), (practice, check, _, _) in _SGK_R5_PROFILES.items()
            for route, mode in ((practice,"practice"), (check,"selfcheck"))}

def build_sgk_r5_chapter_candidate(grade, unit, mode, items=None):
    assert mode in ("practice", "selfcheck")
    practice, end, pcount, ecount = _SGK_R5_PROFILES[grade, unit]
    shape = "practice" if mode=="practice" else "check"
    route=f"docs/thpt-preview/sgk/lop-{grade}/{practice if mode=='practice' else end}.md"
    source=(ROOT/route).read_text(encoding="utf-8")
    assert source.count(f'data-slm-chapter-exercises="{shape}"') == 1, route
    groups_order=re.findall(r'\bdata-slm-chapter-group="([A-Za-z0-9]+)"',source)
    assert groups_order and len(set(groups_order))==len(groups_order), route
    expected=pcount if mode=="practice" else ecount
    items=record_map() if items is None else items
    suffix="PRACTICE" if mode=="practice" else "SELF_CHECK"
    chapter="R5_"+unit
    prefix=f"SGK:G{grade}:{chapter}:"
    collections=[prefix+key+":"+suffix for key in groups_order]
    orders=set(collections)
    placed, prior = defaultdict(list), defaultdict(set)
    for p in load(BANK/f"placements/sgk-g{grade}.json"):
        collection=p["collection"]
        if collection.startswith(f"SGK:G{grade}:") and not collection.startswith(f"SGK:G{grade}:R5_"):
            prior[p["item_id"]].add(collection.rsplit(":",1)[-1])
        if collection.startswith(prefix) and collection.endswith(":"+suffix):
            assert collection in orders, ("unexpected R5 group", collection)
            placed[collection].append(p)
    assert set(placed)==orders, ("R5 canonical intake incomplete",route, sorted(orders-set(placed)))
    assert sum(len(v) for v in placed.values()) == expected, route
    live_items, written, groups, placements, files, src_cache = {}, {}, {}, {}, {}, {}
    for collection in collections:
        rows=sorted(placed[collection],key=lambda x:x["order"])
        assert [r["order"] for r in rows]==list(range(1,len(rows)+1)), collection
        placements[collection]=[]
        groups[collection]=[]
        for row in rows:
            ident=row["item_id"]
            assert re.fullmatch(r"(?:THPT|HPT)-[A-Z0-9-]+",ident) and ident not in live_items and ident not in written, ident
            q=items[ident]
            assert q["item_id"]==ident and q["content_version"],ident
            qsrc=q.get("source") or {}
            reviewed_r5=qsrc.get("review_code")=="SLM-SIX-CHAPTERS-R5" and qsrc.get("review_sha256")=="9ab5318e2374cfb5569da1232b89ac8a34f9e598e9a050735cded253c722ea80"
            groups[collection].append(ident)
            if q["exercise_type"]=="WRITTEN":
                assert reviewed_r5 or "WRITTEN" in prior[ident], ("unregistered R5 Written",ident)
                assert row["role"]=="SGK_WRITTEN" and q["auto_grade"] is False, ident
                blob=qsrc["blob"]
                assert re.fullmatch(r"[0-9a-f]{40}",blob), ident
                if blob not in src_cache:src_cache[blob]=git("cat-file","blob",blob)
                if reviewed_r5 and qsrc.get("path")=="prototypes/thpt/shared-items/exercise-bank/written/sgk-six-chapters-r5.json":
                    packet=json.loads(src_cache[blob])
                    assert packet["schema"]=="slm-r5-reviewed-written-v1" and packet["review_sha256"]==qsrc["review_sha256"],ident
                    entry=packet["items"][ident]
                    assert entry["item_id"]==ident and entry["content_version"]==q["content_version"],ident
                    assert qsrc==dict(entry["source"],path=qsrc["path"],blob=blob),ident
                    stem=entry["stem"]
                    solution=entry["solution"]
                    rubric=entry["rubric"]
                    hints=entry["hints"]
                    bundle={"stem":stem,"worked_solution":solution,"rubric":rubric,"hints":hints,"options":[]}
                    assert hashlib.sha256(json.dumps(bundle,ensure_ascii=False,sort_keys=True,separators=(",",":")).encode()).hexdigest()==qsrc["r5_normalized_sha256"],ident
                    review="\n\n".join((["**Gợi ý:**\n\n"+"\n\n".join(hints)] if hints else [])+
                        ["**Lời giải:**\n\n"+solution]+(["**Rubric:**\n\n"+rubric] if rubric else []))
                else:
                    stem,review=sgk_written_public_fields(src_cache[blob],ident)
                assert stem.strip() and review.strip(),ident
                written[ident]={"item_id":ident,"content_version":q["content_version"],
                                "exercise_type":"WRITTEN","auto_grade":False,"stem":stem,"worked_solution":review}
            else:
                assert q["exercise_type"]=="INTERACTIVE" and row["role"] in {"SGK_PRACTICE","SGK_PUBLIC_SELF_CHECK"}, ident
                exposure=q.get("exposure")
                if mode=="selfcheck":
                    assert exposure in (None,"PUBLIC_CLIENT_SELF_CHECK_NO_MASTERY"),ident
                    assert "SELF_CHECK" in prior[ident] or (reviewed_r5 and exposure=="PUBLIC_CLIENT_SELF_CHECK_NO_MASTERY"), ("unregistered R5 self-check",ident)
                else:
                    assert exposure in (None,"FORMATIVE_ONLY","EXPOSED_IN_KNOWLEDGE"),ident
                    assert prior[ident] & {"CORE","PRACTICE","APPLICATION","FIRST_TRY","KNOWLEDGE_FIRST_TRY"} or reviewed_r5, ("unregistered R5 practice",ident)
                validate_choice(q)
                use=row.get("candidate_use") or {}
                if mode=="selfcheck":
                    assert row["role"]=="SGK_PUBLIC_SELF_CHECK" and use=={"mode":"INTERACTIVE_SELF_CHECK","reveal":"AFTER_WHOLE_SUBMISSION","hints_before_submission":False}, ident
                else:
                    assert row["role"]=="SGK_PRACTICE" and use=={"mode":"INTERACTIVE_PRACTICE"},ident
                assert row["skill_id"] in q["skill_ids"], ident
                live_items[ident]={k:q[k] for k in _PUBLIC_ITEM_FIELDS if k in q}
                placements[collection].append({**row,"order":len(placements[collection])+1})
            qout=live_items.get(ident) or written[ident]
            for value in (qout["stem"],qout["worked_solution"]):
                for ref in re.findall(r'^\[R5-FIGURE:(r5-[0-9a-f]{20})\]$',value,flags=re.M):
                    fig=(qsrc.get("r5_figures") or {})[ref]
                    assert fig["alt"].strip() and fig["caption"].strip() and re.fullmatch(ref+r"\.(?:svg|png)",fig["file"]),ref
                    assert hashlib.sha256((ROOT/"docs/assets/images/thpt/six-chapters"/fig["file"]).read_bytes()).hexdigest()==fig["sha256"],ref
                    assert ref not in files or files[ref]==fig,ref
                    files[ref]=fig
        if mode=="selfcheck":assert placements[collection], collection
    return {"schema":"slm-thpt-shared-exercise-projection-v1","status":"SGK_CANDIDATE_NOT_PUBLIC",
            "grade":grade,"chapter":chapter,"source_route":route,"groups":groups,"items":live_items,
            "placements":placements,"written_records":written,"figures":files}



def build_sgk_g10_year_end_candidate(items=None):
    items = record_map() if items is None else items
    route = "docs/thpt-preview/sgk/lop-10/on-tap-cuoi-nam/tu-kiem-tra.md"
    collection = "SGK:G10:YEAR_END:SELF_CHECK"
    assert (ROOT / route).read_text(encoding="utf-8").count('data-g10-chapter-selfcheck="YEAR_END"') == 1
    places = load(BANK / "placements/sgk-g10.json")
    rows = sorted((p for p in places if p["collection"] == collection), key=lambda p:p["order"])
    assert [p["order"] for p in rows] == list(range(1,19))
    expected = set(_SGK_G10_END_PROFILES) | {"CHI", "CHII"}
    covered, records, result = set(), {}, []
    for p in rows:
        ident = p["item_id"]
        assert ident not in records and not p.get("optional"), ident
        q = items[ident]
        source = q["source"]
        assert q["exercise_type"] == "INTERACTIVE" and q["exposure"] == "PUBLIC_CLIENT_SELF_CHECK_NO_MASTERY", ident
        assert source.get("owner_public_policy") == 662, ident
        origin, = [r for r in places if r["item_id"] == ident and r["collection"] in {
            f"SGK:G10:{ch}:SELF_CHECK" for ch in expected}]
        chapter = origin["collection"].split(":")[2]
        assert not origin.get("optional") and p == dict(origin, collection=collection, order=p["order"]), ident
        assert source["public_projection"]["path"] == f"docs/assets/data/thpt-g10-readiness/{chapter}.json", ident
        validate_choice(q)
        covered.add(chapter)
        records[ident] = {k: q[k] for k in _PUBLIC_ITEM_FIELDS if k in q}
        result.append(dict(p, role="SGK_PUBLIC_SELF_CHECK"))
    assert covered == expected
    return {"schema":"slm-thpt-shared-exercise-projection-v1","status":"SGK_CANDIDATE_NOT_PUBLIC",
            "grade":10,"chapter":"YEAR_END","source_route":route,"items":records,"placements":{collection:result}}


# G11 uses the same public END shell; ChI has an explicitly public #662
# snapshot, the other eight chapters reference existing public Practice.
_SGK_G11_END_PROFILES = {
    "CHI": ("i", 20), "CHII": ("ii", 15), "CHIII": ("iii", 12),
    "CHIV": ("iv", 17), "CHV": ("v", 13), "CHVI": ("vi", 20),
    "CHVII": ("vii", 18), "CHVIII": ("viii", 20), "CHIX": ("ix", 31),
}

def sgk_g11_end_route(chapter):
    return f"docs/thpt-preview/sgk/lop-11/chuong-{_SGK_G11_END_PROFILES[chapter][0]}/tu-kiem-tra-chuong.md"

def build_sgk_g11_end_candidate(chapter, items=None):
    items = record_map() if items is None else items
    _, count = _SGK_G11_END_PROFILES[chapter]
    path = sgk_g11_end_route(chapter)
    legacy_path = f"docs/assets/data/thpt-g11-selfcheck/{chapter}.json"
    legacy = load(ROOT / legacy_path)
    assert legacy["chapter"] == chapter and legacy["scope"] == "SGK_CHAPTER_SELF_CHECK"
    assert legacy["mastery_credit"] is False and legacy["persist_results"] is False
    assert legacy["independent_readiness_credit"] is False and legacy["public_client_answer_keys"] is True
    raw = (ROOT / path).read_text(encoding="utf-8")
    assert raw.count(f'data-g11-chapter-selfcheck="{chapter}"') == 1
    collection = f"SGK:G11:{chapter}:SELF_CHECK"
    all_places = load(BANK / "placements/sgk-g11.json")
    ps = sorted((p for p in all_places if p["collection"] == collection), key=lambda p: p["order"])
    assert len(ps) == count and [p["order"] for p in ps] == list(range(1,count+1))
    ids = [p["item_id"] for p in ps]
    assert len(set(ids)) == count
    if chapter == "CHI":
        old_ids = [q["item_id"] for q in legacy["items"]]
    else:
        assert legacy["mode"] == "PUBLIC_CANONICAL_REFERENCE_ONLY"
        old_ids = legacy["item_refs"]
    assert ids == old_ids
    records, rows, old_banks = {}, [], {}
    for p in ps:
        ident = p["item_id"]
        q = items[ident]
        src, use = q["source"], p.get("candidate_use") or {}
        assert q["exercise_type"] == "INTERACTIVE", ident
        if chapter == "CHI":
            assert src.get("owner_public_policy") == 662, ident
            assert src["public_projection"]["path"] == legacy_path and src["public_page"]["path"] == path, ident
        else:
            # Both canonical membership and the exact reviewed legacy public
            # record are required. Never fall back to an independent RD1 item.
            assert any(t["item_id"] == ident and t["collection"].startswith(f"SGK:G11:{chapter}:") and
                       t["collection"].endswith((":CORE",":PRACTICE",":APPLICATION")) for t in all_places), ident
            pp = src["public_projection"]["path"]
            assert pp.startswith("docs/assets/javascripts/") and pp.endswith(".js"), ident
            if pp not in old_banks:
                old_banks[pp] = projection_records((ROOT / pp).read_text(encoding="utf-8"))
            matches = old_banks[pp].get(ident, [])
            assert len(matches) == 1 and matches[0].get("exposure") == "FORMATIVE_ONLY", (ident, pp)
        assert use.get("mode") == "INTERACTIVE_SELF_CHECK" and use.get("reveal") == "AFTER_WHOLE_SUBMISSION" and use.get("hints_before_submission") is False, ident
        validate_choice(q)
        record = {k: q[k] for k in _PUBLIC_ITEM_FIELDS if k in q}
        if q.get("rubric"):
            record["rubric"] = q["rubric"]
        records[ident] = record
        row = {k: p[k] for k in ("collection","order","item_id","skill_id","optional") if k in p}
        row.update(role="SGK_PUBLIC_SELF_CHECK",candidate_use={"mode":"INTERACTIVE_SELF_CHECK","reveal":"AFTER_WHOLE_SUBMISSION","hints_before_submission":False})
        rows.append(row)
    return {"schema":"slm-thpt-shared-exercise-projection-v1","status":"SGK_CANDIDATE_NOT_PUBLIC",
            "grade":11,"chapter":chapter,"source_route":path,"items":records,"placements":{collection:rows}}

# G12 reference-only END. CHI Written and CHV optional contracts are separate.
_SGK_G12_END_PROFILES = {
    "CHI": ("i", 10, "thpt-g12-chi-b01-b05"),
    "CHV": ("v", 24, "thpt-g12-chv-b14-b17"),
    "CHII": ("ii", 16, "thpt-g12-chii-b06-b08"),
    "CHIII": ("iii", 12, "thpt-g12-chiii-b09-b10"),
    "CHIV": ("iv", 22, "thpt-g12-chiv-b11-b13"),
    "CHVI": ("vi", 14, "thpt-g12-chvi-b18-b19"),
}
def sgk_g12_end_route(chapter):
    return f"docs/thpt-preview/sgk/lop-12/chuong-{_SGK_G12_END_PROFILES[chapter][0]}/tu-kiem-tra-chuong.md"

def sgk_g12_end_legacy_script(chapter):
    return f"assets/javascripts/{_SGK_G12_END_PROFILES[chapter][2]}-r{1 if chapter == 'CHV' else 0:02d}.js"


def mixed_written_records(grade, source, ids, items):
    """Resolve public Written without adding it to choice scoring collections."""
    ids=set(ids)
    places=[p for p in load(BANK/f"placements/sgk-g{grade}.json")
            if p["collection"].endswith(":WRITTEN") and p["item_id"] in ids]
    assert len(places)==len(ids) and {p["item_id"] for p in places}==ids,source
    records,cache={},{}
    for p in places:
        ident=p["item_id"]
        q=items[ident]
        assert q["exercise_type"]=="WRITTEN" and q["auto_grade"] is False and p["role"]=="SGK_WRITTEN",ident
        assert q["existing_library_projection"]["path"]==source,ident
        blob=q["source"]["blob"]
        if blob not in cache:
            cache[blob]=git("cat-file","blob",blob)
        stem,review=sgk_written_public_fields(cache[blob],ident)
        assert stem.strip() and review.strip() and re.search(r"rubric",review,re.I),ident
        records[ident]={"item_id":ident,"content_version":q["content_version"],"exercise_type":"WRITTEN",
            "stem":stem,"worked_solution":review,"auto_grade":False,
            "collection":p["collection"],"order":p["order"]}
    return records

def build_sgk_g12_end_candidate(chapter, items=None):
    items = record_map() if items is None else items
    _, count, base = _SGK_G12_END_PROFILES[chapter]
    path = sgk_g12_end_route(chapter)
    legacy_path = f"docs/assets/data/{base}-public-r{1 if chapter == 'CHV' else 0:02d}.json"
    legacy = load(ROOT / legacy_path)
    assert legacy["mode"] == "CLIENT_SELF_CHECK_NO_MASTERY"
    assert (ROOT / path).read_text(encoding="utf-8").count(f'data-g12-{chapter.lower()}-selfcheck="END"') == 1
    collection = f"SGK:G12:{chapter}:SELF_CHECK"
    all_places = load(BANK / "placements/sgk-g12.json")
    ps = sorted((p for p in all_places if p["collection"] == collection), key=lambda p:p["order"])
    assert len(ps) == count and [p["order"] for p in ps] == list(range(1,count+1))
    ids = [p["item_id"] for p in ps]
    refs = [q for q in legacy["items"] if q["role"] == "CLIENT_SELF_CHECK"] if chapter == "CHI" else legacy["end_references"]
    assert len(set(ids)) == count and ids == [r["item_id"] for r in refs]
    old_by_id = {q["item_id"]:q for q in legacy["items"]}
    assert len(old_by_id) == len(legacy["items"])
    records, rows = {}, []
    for p,ref in zip(ps,refs):
        ident = p["item_id"]
        q,old = items[ident],old_by_id[ident]
        use = p.get("candidate_use") or {}
        assert q["exercise_type"] == "INTERACTIVE" and bool(p.get("optional")) == (chapter == "CHV" and bool(old.get("optional_after_b17"))), ident
        assert q["source"]["public_projection"]["path"] == legacy_path, ident
        assert old["role"] in (("CLIENT_SELF_CHECK",) if chapter == "CHI" else ("PRACTICE","SGK_APPLICATION")) and old["outcome_id"] == ref["outcome_id"], ident
        if chapter != "CHI":
            assert any(t["item_id"] == ident and t["collection"].startswith(f"SGK:G12:{chapter}:") and
                       t["collection"].endswith((":CORE",":PRACTICE",":APPLICATION")) for t in all_places), ident
        assert use.get("mode") == "INTERACTIVE_SELF_CHECK" and use.get("reveal") == "AFTER_WHOLE_SUBMISSION" and use.get("hints_before_submission") is False, ident
        help_rows = [h for h in legacy["help"] if h["outcome_id"] == old["outcome_id"]]
        assert len(help_rows) == 1, ident
        target = help_rows[0]["return_item"]
        if chapter == "CHI":
            assert target in ids and old_by_id[target]["role"] == "CLIENT_SELF_CHECK", (ident,target)
        else:
            assert target in old_by_id and old_by_id[target]["role"] == "CORE", (ident,target)
            assert any(t["item_id"] == target and t["collection"].startswith(f"SGK:G12:{chapter}:") and
                       t["collection"].endswith((":CORE",":PRACTICE")) for t in all_places), (ident,target)
        validate_choice(q)
        record = {k:q[k] for k in _PUBLIC_ITEM_FIELDS if k in q}
        if q.get("rubric"):
            record["rubric"] = q["rubric"]
        records[ident] = record
        row = {k:p[k] for k in ("collection","order","item_id","skill_id") if k in p}
        row.update(role="SGK_PUBLIC_SELF_CHECK",candidate_use={"mode":"INTERACTIVE_SELF_CHECK",
                   "reveal":"AFTER_WHOLE_SUBMISSION","hints_before_submission":False,"legacy_d6_return_item":target})
        if chapter == "CHV" and p.get("optional"):
            row["optional"] = True
        if chapter == "CHI":
            row["candidate_use"]["legacy_end_help"] = help_rows[0]["body"]
        rows.append(row)
    result = {"schema":"slm-thpt-shared-exercise-projection-v1","status":"SGK_CANDIDATE_NOT_PUBLIC",
              "grade":12,"chapter":chapter,"source_route":path,"items":records,"placements":{collection:rows}}
    if chapter == "CHI":
        written = [q for q in legacy["items"] if q["lesson_id"] == "END" and q["role"].startswith("CLIENT_SELF_CHECK_WRITTEN")]
        assert [q["item_id"] for q in written] == ["THPT-G12-CHI-END-W01","THPT-G12-CHI-END-W02"]
        for q in written:
            ident = q["item_id"]
            assert q["stem"] and q["answer"] and q["rubric"] and items[ident]["exercise_type"] == "WRITTEN" and items[ident]["auto_grade"] is False
            assert items[ident]["existing_library_projection"]["path"] == legacy_path
            assert any(t["item_id"] == ident and t["collection"] == "SGK:G12:CHI:WRITTEN" for t in all_places)
        result["retained_written"] = []
        result["written_records"] = mixed_written_records(12,legacy_path,[q["item_id"] for q in written],items)
        for q in written:
            matches = [h for h in legacy["help"] if h["outcome_id"] == q["outcome_id"]]
            assert len(matches) == 1 and matches[0]["return_item"] in ids
            canonical=result["written_records"][q["item_id"]]
            result["retained_written"].append(dict(canonical, legacy_end_help=matches[0]["body"], legacy_d6_return_item=matches[0]["return_item"]))
    if chapter == "CHV":
        assert [r["item_id"] for r in rows if r.get("optional")] == ["THPT-G12-B14-A07"]
    return result

# Same Golden practice shell, exact existing public sources. CHVI adds
# B16's reviewed HTML bank and VII–IX application/optional placements.
_SGK_G10_PRACTICE_PROFILES = {
    "CHIII": ("iii", (5,6), 17, ("thpt-chiii-reviewed-formative-v1.js",)),
    "CHIV": ("iv", (7,8,9,10,11), 41, ("thpt-chiv-b07-b08-reviewed-formative-v1.js",
        "thpt-chiv-b09-b11-reviewed-formative-v1.js", "thpt-g10-b09-decomp-r04-formative-extension.js")),
    "CHV": ("v", (12,13,14), 25, ("thpt-chv-b12-reviewed-formative-r02.js",
        "thpt-chv-b13-b14-reviewed-formative-v1.js")),
    "CHVI": ("vi", (15,16,17,18), 32, ("thpt-chvi-reviewed-formative-v1.js",)),
    "CHVII": ("vii", (19,20,21,22), 38, ("thpt-chvii-reviewed-formative-v1.js",)),
    "CHVIII": ("viii", (23,24,25), 28, ("thpt-chviii-reviewed-formative-v1.js",)),
    "CHIX": ("ix", (26,27), 16, ("thpt-chix-reviewed-formative-v1.js",)),
}

def sgk_g10_practice_route(chapter):
    return f"docs/thpt-preview/sgk/chuong-{_SGK_G10_PRACTICE_PROFILES[chapter][0]}/luyen-tap.md"

def build_sgk_g10_practice_candidate(chapter, items=None):
    items = record_map() if items is None else items
    _, lessons, count, assets = _SGK_G10_PRACTICE_PROFILES[chapter]
    path = sgk_g10_practice_route(chapter)
    raw = (ROOT / path).read_text(encoding="utf-8")
    expected = [f"b{n}-{role}" for n in lessons for role in ("core","practice")]
    assert re.findall(r'data-thpt-open-quiz="([^"]+)"', raw) == expected, path
    old = {}
    for asset in assets:
        source_path = "docs/assets/javascripts/" + asset
        for ident, matches in projection_records((ROOT / source_path).read_text(encoding="utf-8")).items():
            assert len(matches)==1 and ident not in old, ident
            assert matches[0]["exposure"]=="FORMATIVE_ONLY" or (chapter=="CHVI" and matches[0]["exposure"]=="EXPOSED_IN_KNOWLEDGE"), ident
            old[ident] = source_path
    if chapter=="CHVI":
        b16 = "docs/thpt-preview/sgk/core/ham-so-bac-hai.md"
        ids = re.findall(r'data-thpt-canonical-item="([^"]+)"', (ROOT / b16).read_text(encoding="utf-8"))
        assert len(ids)==12 and len(set(ids))==12 and not set(ids)&set(old), b16
        assert set(ids)=={"THPT-CORE-QF01"}|{f"THPT-G10-B16-C{i:02d}" for i in range(1,6)}|{f"THPT-G10-B16-P{i:02d}" for i in range(6)}, b16
        old.update({ident:b16 for ident in ids})
        assert len(old)==30
    additions = {"THPT-G10-B06-L1-01"} if chapter=="CHIII" else {"THPT-G10-B18-L1-01","THPT-G10-B15-D6-01"} if chapter=="CHVI" else set()
    mixed = chapter in ("CHVII","CHVIII","CHIX")
    shared = {"THPT-TOP14-P17","THPT-TOP14-P23"} if chapter=="CHVII" else set()
    if mixed:
        additions = {f"THPT-G10-B{n:02d}-L1-01" for n in lessons}|shared
    # Preserve answer-bearing assets from the existing reviewed renderer.
    legacy = (ROOT / "docs/assets/javascripts/thpt-r4-preview.js").read_text(encoding="utf-8")
    figures = json.loads(re.search(r"const reviewedFigures=(\{[\s\S]*?\});", legacy).group(1)) if mixed else {}
    prefix = f"SGK:G10:{chapter}:"
    keys = [prefix+f"B{n:02d}:{role}" for n in lessons for role in (("CORE","PRACTICE","APPLICATION") if mixed else ("CORE","PRACTICE"))]
    groups = defaultdict(list)
    for p in load(BANK / "placements/sgk-g10.json"):
        if p["collection"] in keys:
            groups[p["collection"]].append(p)
    assert set(groups)==set(keys)
    records, placements = {}, {}
    for key in keys:
        ps = sorted(groups[key], key=lambda p:p["order"])
        assert [p["order"] for p in ps]==list(range(1,len(ps)+1))
        role = key.rsplit(":",1)[-1]
        rows = []
        for p in ps:
            ident = p["item_id"]
            q = items[ident]
            assert ident not in records and q["exercise_type"]=="INTERACTIVE", ident
            optional = p.get("optional",False)
            assert not optional or (mixed and role=="PRACTICE" and p["role"] in ("SGK_SUPPORT_EXTENSION","SGK_OPTIONAL_SPECIALIZED")), ident
            assert p["role"]=="SGK_"+role or (chapter=="CHVI" and role=="PRACTICE" and p["role"]=="SGK_APPLICATION") or optional, ident
            if ident in old:
                assert q["source"]["public_projection"]["path"]==old[ident], ident
            else:
                assert ident in additions, ident
                if ident=="THPT-G10-B15-D6-01":
                    src=q["source"]["public_projection"]
                    assert chapter=="CHVI" and key==prefix+"B15:PRACTICE" and q["source"]["origin"]=="AUTHOR_ORIGINAL_PRACTICE_VARIANT", ident
                    assert src["path"]=="docs/thpt-preview/sgk/chuong-vi/bai-15.md" and blob_at(src["commit"],src["path"])==src["blob"], ident
                elif ident in shared:
                    assert role=="PRACTICE" and q["source"]["heading_id"]==ident and p["source_context"]=="Shared canonical item; same SGK lesson outcome.", ident
                else:
                    assert role=="CORE" and q["source"]["id_assignment"]=="NEW_DISTINCT_RECOGNITION_TASK_FOR_CORE_GAP", ident
            validate_choice(q)
            records[ident] = {k:q[k] for k in _PUBLIC_ITEM_FIELDS if k in q}
            fields = ("collection","order","item_id","skill_id")
            if mixed:
                fields += ("optional","legacy_collection","legacy_role","legacy_order","legacy_placement_aliases")
            row = {k:p[k] for k in fields if k in p}
            row.update(role=p["role"],candidate_use={"mode":"INTERACTIVE_PRACTICE"})
            if ident in figures:
                name,alt=figures[ident]
                assert re.fullmatch(r"THPT_G10_[A-Z0-9_]+\.svg",name) and alt and (ROOT / "docs/assets/images/thpt" / name).is_file(), ident
                row["candidate_use"]["solution_figure"]={"file":name,"alt":alt}
            rows.append(row)
        placements[key]=rows
    assert len(records)==count
    assert set(records)-set(old)==additions
    assert set(old)<=set(records)
    return {"schema":"slm-thpt-shared-exercise-projection-v1","status":"SGK_CANDIDATE_NOT_PUBLIC",
            "grade":10,"chapter":chapter,"source_route":path,"items":records,"placements":placements}

# G11 I–IX: exact source-locked public formative banks plus three reviewed
# canonical Core-gap tasks. Keep separate APPLICATION and legacy placement metadata.
_SGK_G11_PRACTICE_PROFILES = {
    "CHI": ("i",(1,2,3,4),42,("thpt-g11-chi-reviewed-formative-v1.js","thpt-g11-chi-b03-b04-reviewed-formative-r01.js")),
    "CHII": ("ii",(5,6,7),36,("thpt-g11-chii-b05-b07-source-locked-formative-r03.js",)),
    "CHIII": ("iii",(8,9),28,("thpt-g11-chiii-b08-b09-source-locked-formative-r03.js",)),
    "CHIV": ("iv",(10,11,12,13,14),30,("thpt-g11-chiv-b10-b14-source-locked-formative-r03.js",)),
    "CHV": ("v",(15,16,17),32,("thpt-g11-chv-b15-b17-source-locked-formative-r03.js",)),
    "CHVI": ("vi",(18,19,20,21),41,("thpt-g11-chvi-b18-b21-source-locked-formative-r01.js",)),
    "CHVII": ("vii",(22,23,24,25,26,27),52,("thpt-g11-chvii-b22-b27-source-locked-formative-r01.js",)),
    "CHVIII": ("viii",(28,29,30),39,("thpt-g11-chviii-b28-b30-source-locked-formative-r00.js",)),
    "CHIX": ("ix",(31,32,33),62,("thpt-g11-chix-b31-b33-source-locked-formative-r00.js",)),
}

def sgk_g11_practice_route(chapter):
    return f"docs/thpt-preview/sgk/lop-11/chuong-{_SGK_G11_PRACTICE_PROFILES[chapter][0]}/luyen-tap.md"

def build_sgk_g11_practice_candidate(chapter, items=None):
    items = record_map() if items is None else items
    _, lessons, count, assets = _SGK_G11_PRACTICE_PROFILES[chapter]
    path = sgk_g11_practice_route(chapter)
    raw = (ROOT / path).read_text(encoding="utf-8")
    assert re.findall(r'data-thpt-open-quiz="([^"]+)"',raw)==[f"g11-b{n}-{role}" for n in lessons for role in ("core","practice")], path
    old = {}
    for asset in assets:
        source = "docs/assets/javascripts/" + asset
        for ident,matches in projection_records((ROOT / source).read_text(encoding="utf-8")).items():
            assert len(matches)==1 and ident not in old and matches[0]["exposure"]=="FORMATIVE_ONLY", ident
            old[ident]=source
    prefix=f"SGK:G11:{chapter}:"
    roles=("CORE","PRACTICE","APPLICATION") if chapter=="CHVI" else ("CORE","PRACTICE")
    keys=[prefix+f"B{n:02d}:{role}" for n in lessons for role in roles]
    additions={"CHV":{"THPT-G11-B16-L1-01","THPT-G11-B17-L1-01"},"CHVII":{"THPT-G11-B27-L1-01"}}.get(chapter,set())
    groups=defaultdict(list)
    for p in load(BANK / "placements/sgk-g11.json"):
        if p["collection"] in keys:
            groups[p["collection"]].append(p)
    assert set(groups)==set(keys)
    records,placements={},{}
    for key in keys:
        ps=sorted(groups[key],key=lambda p:p["order"])
        assert [p["order"] for p in ps]==list(range(1,len(ps)+1))
        role=key.rsplit(":",1)[-1]
        rows=[]
        for p in ps:
            ident=p["item_id"]
            q=items[ident]
            assert ident not in records and q["exercise_type"]=="INTERACTIVE" and not p.get("optional"), ident
            assert p["role"]=="SGK_"+role or (chapter=="CHV" and role=="PRACTICE" and p["role"]=="SGK_APPLICATION") or (chapter=="CHVI" and role=="APPLICATION" and p["role"]=="SGK_PRACTICE"), ident
            if ident in old:
                assert q["source"]["public_projection"]["path"]==old[ident], ident
            else:
                assert ident in additions and role=="CORE" and q["source"]["id_assignment"]=="NEW_DISTINCT_RECOGNITION_TASK_FOR_CORE_GAP", ident
            validate_choice(q)
            records[ident]={k:q[k] for k in _PUBLIC_ITEM_FIELDS if k in q}
            row={k:p[k] for k in ("collection","order","item_id","skill_id","legacy_collection","legacy_role","legacy_order","legacy_placement_aliases") if k in p}
            row.update(role=p["role"],candidate_use={"mode":"INTERACTIVE_PRACTICE"})
            rows.append(row)
        placements[key]=rows
    assert len(records)==count and set(records)==set(old)|additions
    return {"schema":"slm-thpt-shared-exercise-projection-v1","status":"SGK_CANDIDATE_NOT_PUBLIC",
            "grade":11,"chapter":chapter,"source_route":path,"items":records,"placements":placements}

# G12 I–III have JSON-backed mixed hubs. Stage only the exact interactive
# collections here; the existing Written and D6 source must remain intact
# until its own cutover. No public route activation by this builder.
_SGK_G12_PRACTICE_PROFILES = {
    "CHI": ("i",(1,2,3,4,5),56,"thpt-g12-chi-b01-b05-public-r00.json"),
    "CHII": ("ii",(6,7,8),48,"thpt-g12-chii-b06-b08-public-r00.json"),
    "CHIII": ("iii",(9,10),36,"thpt-g12-chiii-b09-b10-public-r00.json"),
    "CHIV": ("iv",(11,12,13),69,"thpt-g12-chiv-b11-b13-public-r00.json"),
    "CHV": ("v",(14,15,16,17),74,"thpt-g12-chv-b14-b17-public-r01.json"),
    "CHVI": ("vi",(18,19),42,"thpt-g12-chvi-b18-b19-public-r00.json"),
}
_SGK_G12_CORE_ADDITIONS = {
    "CHIV": {"THPT-G12-B12-L1-01","THPT-G12-B13-L1-01","THPT-G12-B13-L1-02"},
    "CHV": {"THPT-G12-B15-L1-01","THPT-G12-B17-L1-01"},
}
_SGK_G12_OPTIONAL_IDS = {"THPT-G12-B14-C07","THPT-G12-B14-P07","THPT-G12-B14-A07"}

def sgk_g12_practice_route(chapter):
    return f"docs/thpt-preview/sgk/lop-12/chuong-{_SGK_G12_PRACTICE_PROFILES[chapter][0]}/luyen-tap.md"

def build_sgk_g12_practice_candidate(chapter, items=None):
    items=record_map() if items is None else items
    _,lessons,count,asset=_SGK_G12_PRACTICE_PROFILES[chapter]
    path=sgk_g12_practice_route(chapter)
    assert (ROOT / path).read_text(encoding="utf-8").count(f"data-g12-{chapter.lower()}-hub")==1, path
    source="docs/assets/data/"+asset
    legacy=load(ROOT / source)
    assert legacy["mode"]=="CLIENT_SELF_CHECK_NO_MASTERY", source
    old={q["item_id"]:q for q in legacy["items"] if q["lesson_id"]!="END" and q["role"] in ("SGK_CORE","SGK_PRACTICE","SGK_APPLICATION","CORE","PRACTICE")}
    additions=_SGK_G12_CORE_ADDITIONS.get(chapter,set())
    assert len(old)+len(additions)==count and not (set(old)&additions)
    prefix=f"SGK:G12:{chapter}:"
    roles=("CORE","PRACTICE") if chapter=="CHII" else ("CORE","PRACTICE","APPLICATION")
    keys=[prefix+f"B{n:02d}:{role}" for n in lessons for role in roles]
    groups=defaultdict(list)
    for p in load(BANK / "placements/sgk-g12.json"):
        if p["collection"] in keys:
            groups[p["collection"]].append(p)
    assert set(groups)==set(keys)
    records,placements={},{}
    for key in keys:
        ps=sorted(groups[key],key=lambda p:p["order"])
        assert [p["order"] for p in ps]==list(range(1,len(ps)+1))
        lesson,role=key.split(":")[-2:]
        rows=[]
        for p in ps:
            ident=p["item_id"]
            q=items[ident]
            assert ident not in records and q["exercise_type"]=="INTERACTIVE" and p["role"]=="SGK_"+role, ident
            optional=chapter=="CHV" and ident in _SGK_G12_OPTIONAL_IDS
            assert bool(p.get("optional"))==optional, ident
            use={"mode":"INTERACTIVE_PRACTICE"}
            if ident in old:
                assert old[ident]["lesson_id"]==lesson and bool(old[ident].get("optional_after_b17"))==optional, ident
                assert q["source"]["public_projection"]["path"]==source, ident
            else:
                assert ident in additions and role=="CORE" and not optional, ident
                assert q["source"]["id_assignment"]=="NEW_DISTINCT_RECOGNITION_TASK_FOR_CORE_GAP", ident
                related=q["source"]["related_item_ids"]
                assert related and all(r in old and old[r]["lesson_id"]==lesson for r in related), ident
                # Preserve source D6 outcome routing; the new question itself
                # is read solely from the canonical record, never its exemplar.
                ref=next(r for r in related if old[r]["outcome_id"]==p["skill_id"])
                assert any(h["outcome_id"]==old[ref]["outcome_id"] and h["lesson_id"]==lesson for h in legacy["help"]), ident
                use["legacy_d6_reference_item"]=ref
            validate_choice(q)
            records[ident]={k:q[k] for k in _PUBLIC_ITEM_FIELDS if k in q}
            row={k:p[k] for k in ("collection","order","item_id","skill_id","optional","legacy_collection","legacy_role","legacy_order","legacy_placement_aliases") if k in p}
            row.update(role=p["role"],candidate_use=use)
            rows.append(row)
        placements[key]=rows
    assert len(records)==count and set(records)==set(old)|additions
    assert {p["item_id"] for rows in placements.values() for p in rows if p.get("optional")}==(_SGK_G12_OPTIONAL_IDS if chapter=="CHV" else set())
    written_ids=[q["item_id"] for q in legacy["items"] if q["lesson_id"]!="END" and q["role"] in ("SGK_WRITTEN","WRITTEN","ANCHOR_TAG")]
    assert len(written_ids)=={"CHI":10,"CHII":16,"CHIII":12,"CHIV":22,"CHV":24,"CHVI":14}[chapter],chapter
    return {"written_records":mixed_written_records(12,source,written_ids,items),"schema":"slm-thpt-shared-exercise-projection-v1","status":"SGK_CANDIDATE_NOT_PUBLIC",
            "grade":12,"chapter":chapter,"source_route":path,"items":records,"placements":placements}

# Staging only. Supplement routes have distinct Golden consumers; YEAR END
# additionally has sixteen mandatory Written responses protected by its
# existing whole-submission gate. This projection does NOT activate a route.
_SGK_G12_SUPPLEMENT_PROFILES = {
    "EXP": ("bo-sung","luyen-tap-trai-nghiem","tu-kiem-tra-trai-nghiem",
            "thpt-g12-exp01-exp02-public-r01.json","g12-xp",30,10,10),
    "YEAR": ("on-tap-cuoi-nam","luyen-tap","tu-kiem-tra",
             "thpt-g12-yearend-public-r00.json","g12-ye",15,15,16),
}

def build_sgk_g12_supplement_candidate(group, mode, items=None):
    assert mode in ("practice","selfcheck")
    items=record_map() if items is None else items
    folder,practice,end,asset,marker,n_practice,n_end,n_written=_SGK_G12_SUPPLEMENT_PROFILES[group]
    part=practice if mode=="practice" else end
    path=f"docs/thpt-preview/sgk/lop-12/{folder}/{part}.md"
    markup=(ROOT / path).read_text(encoding="utf-8")
    assert markup.count(f"data-{marker}-{mode}")==1 or sgk_r5_routes().get(path[5:])==(12,group,mode), path
    source="docs/assets/data/"+asset
    legacy=load(ROOT / source)
    assert legacy["mode"]=="CLIENT_SELF_CHECK_NO_MASTERY" and legacy["private_rd1_count"]==0
    old={q["item_id"]:q for q in legacy["items"]}
    written={i for i,q in old.items() if q["role"] in ("SGK_WRITTEN","WRITTEN")}
    assert len(old)==len(legacy["items"])==n_practice+n_written and len(written)==n_written
    prefix="SGK:G12:SUPPLEMENT:"
    scopes=("EXP01","EXP02") if group=="EXP" else ("YEAR",)
    roles=("CORE","PRACTICE","APPLICATION") if group=="EXP" else ("PRACTICE","APPLICATION")
    keys=[prefix+s+":"+r for s in scopes for r in roles] if mode=="practice" else [prefix+group+":SELF_CHECK"]
    all_places=load(BANK / "placements/sgk-g12.json")
    groups=defaultdict(list)
    for p in all_places:
        if p["collection"] in keys:
            groups[p["collection"]].append(p)
    assert set(groups)==set(keys)
    records,placements={},{}
    for key in keys:
        ps=sorted(groups[key],key=lambda p:p["order"])
        assert [p["order"] for p in ps]==list(range(1,len(ps)+1))
        rows=[]
        for p in ps:
            ident=p["item_id"]
            q,prior=items[ident],old[ident]
            assert ident not in records and ident not in written and not p.get("optional"), ident
            assert q["exercise_type"]=="INTERACTIVE" and q["source"]["public_projection"]["path"]==source, ident
            assert len([h for h in legacy["help"] if h["outcome_id"]==prior["outcome_id"]])==1, ident
            if group=="EXP" and mode=="practice":
                assert prior["lesson_id"]==key.split(":")[-2], ident
            validate_choice(q)
            records[ident]={k:q[k] for k in _PUBLIC_ITEM_FIELDS if k in q}
            row={k:p[k] for k in ("collection","order","item_id","skill_id","legacy_collection","legacy_role","legacy_order","original_role","legacy_placement_aliases") if k in p}
            row["legacy_outcome_id"]=prior["outcome_id"]
            if mode=="practice":
                assert p["role"]=="SGK_"+key.split(":")[-1], ident
                row.update(role=p["role"],candidate_use={"mode":"INTERACTIVE_PRACTICE"})
            else:
                use=p["candidate_use"]
                assert use["mode"]=="INTERACTIVE_SELF_CHECK" and use["reveal"]=="AFTER_WHOLE_SUBMISSION" and use["hints_before_submission"] is False, ident
                assert any(t["item_id"]==ident and t["collection"].startswith(prefix) and t["collection"].endswith((":CORE",":PRACTICE",":APPLICATION")) for t in all_places), ident
                row.update(role="SGK_PUBLIC_SELF_CHECK",candidate_use={"mode":"INTERACTIVE_SELF_CHECK","reveal":"AFTER_WHOLE_SUBMISSION","hints_before_submission":False})
            rows.append(row)
        placements[key]=rows
    if mode=="practice":
        assert set(records)==set(old)-written and len(records)==n_practice
    else:
        expected=[r["item_id"] for r in legacy["end_references"]] if group=="EXP" else [q["item_id"] for q in legacy["items"] if q["item_id"] not in written]
        assert list(records)==expected and len(records)==n_end
    result={"schema":"slm-thpt-shared-exercise-projection-v1","status":"SGK_CANDIDATE_NOT_PUBLIC",
            "grade":12,"chapter":"SUPPLEMENT_"+group,"source_route":path,"items":records,"placements":placements}
    if mode=="practice" or group=="YEAR":
        result["written_records"]=mixed_written_records(12,source,written,items)
    return result

_SGK_G11_SUPPLEMENT_PROFILES = {
    "EXP": ("luyen-tap-trai-nghiem","tu-kiem-tra-trai-nghiem","EXP_PRACTICE","SELFCHECK_EXP",21),
    "YEAR": ("luyen-tap-on-tap-cuoi-nam","tu-kiem-tra","YEAR_PRACTICE","SELFCHECK",31),
}
def build_sgk_g11_supplement_candidate(group, mode, items=None):
    assert mode in ("practice","selfcheck")
    items=record_map() if items is None else items
    practice,end,p_marker,e_marker,count=_SGK_G11_SUPPLEMENT_PROFILES[group]
    part,marker=(practice,p_marker) if mode=="practice" else (end,e_marker)
    path=f"docs/thpt-preview/sgk/lop-11/bo-sung/{part}.md"
    markup=(ROOT / path).read_text(encoding="utf-8")
    assert markup.count(f'data-g11-supp-view="{marker}"')==1 or sgk_r5_routes().get(path[5:])==(11,group,mode), path
    source="docs/assets/data/thpt-g11-supplement-p99-p109-public-r00.json"
    legacy=load(ROOT/source)
    assert legacy["mode"]=="CLIENT_SELF_CHECK_NO_MASTERY" and len(legacy["items"])==52 and len(legacy["written"])==16
    old={q["item_id"]:q for q in legacy["items"]}
    assert len(old)==52
    def group_of(q):
        return "EXP" if q["item_id"].startswith(("THPT-G11-SUPP-E01-","THPT-G11-SUPP-E02-")) else "YEAR"
    prefix="SGK:G11:SUPPLEMENT:"+group+":"
    all_places=load(BANK/"placements/sgk-g11.json")
    keys=sorted(set(p["collection"] for p in all_places if p["collection"].startswith(prefix) and p["collection"].endswith((":CORE",":PRACTICE",":APPLICATION")))) if mode=="practice" else [prefix+"SELF_CHECK"]
    records,placements={},{}
    for key in keys:
        rows=[]
        for p in sorted((p for p in all_places if p["collection"]==key),key=lambda p:p["order"]):
            ident=p["item_id"]
            q,prior=items[ident],old[ident]
            assert ident not in records and group_of(prior)==group and q["exercise_type"]=="INTERACTIVE",ident
            assert q["source"]["public_projection"]["path"]==source and p["order"]==len(rows)+1,ident
            validate_choice(q)
            help_rows=[h for h in legacy["help"] if h["outcome_id"]==prior["outcome_id"]]
            assert help_rows,ident
            exact=[h for h in help_rows if h["return_item"]==ident]
            target=(exact or help_rows)[0]["return_item"]
            assert target in old and group_of(old[target])==group and old[target]["outcome_id"]==prior["outcome_id"],ident
            assert any(t["item_id"]==target and t["collection"].startswith(prefix) and t["collection"].endswith((":CORE",":PRACTICE",":APPLICATION")) for t in all_places),ident
            records[ident]={k:q[k] for k in _PUBLIC_ITEM_FIELDS if k in q}
            row={k:p[k] for k in ("collection","order","item_id","skill_id","legacy_collection","legacy_role","legacy_order") if k in p}
            row["legacy_outcome_id"]=prior["outcome_id"]
            row["candidate_use"]={"mode":"INTERACTIVE_PRACTICE" if mode=="practice" else "INTERACTIVE_SELF_CHECK","legacy_d6_return_item":target}
            if mode=="practice":
                assert p["role"]=="SGK_"+key.split(":")[-1],ident
                row["role"]=p["role"]
            else:
                use=p["candidate_use"]
                assert use["reveal"]=="AFTER_WHOLE_SUBMISSION" and use["hints_before_submission"] is False,ident
                row["role"]="SGK_PUBLIC_SELF_CHECK"
                row["candidate_use"].update(reveal="AFTER_WHOLE_SUBMISSION",hints_before_submission=False)
            rows.append(row)
        assert rows,key
        placements[key]=rows
    if mode=="practice":
        assert len(records)==count and set(records)=={i for i,q in old.items() if group_of(q)==group}
    else:
        seen=set()
        expected=[]
        for q in legacy["items"]:
            if q["role"]=="SGK_CORE" or group_of(q)!=group or q["outcome_id"] in seen:
                continue
            seen.add(q["outcome_id"])
            expected.append(q["item_id"])
        assert list(records)==expected and len(records)==11
    result={"schema":"slm-thpt-shared-exercise-projection-v1","status":"SGK_CANDIDATE_NOT_PUBLIC","grade":11,
            "chapter":"SUPPLEMENT_"+group,"source_route":path,"items":records,"placements":placements}
    if mode=="practice":
        ids=[q["item_id"] for q in legacy["written"] if group_of(q)==group]
        assert len(ids)==(6 if group=="EXP" else 10),group
        result["written_records"]=mixed_written_records(11,source,ids,items)
    return result

# Bind explicit source IDs to the actual exercise and its disclosure, never
# the intervening knowledge/example/figure. The source stays untouched.
_SGK_G10_FIRST_TRY_PROFILES = {
    "CHIII": ("iii",range(5,7)), "CHIV": ("iv",range(7,12)),
    "CHV": ("v",range(12,15)), "CHVI": ("vi",range(15,19)),
    "CHVII": ("vii",range(19,23)), "CHVIII": ("viii",range(23,26)),
    "CHIX": ("ix",range(26,28)),
}
_SGK_FIRST_TRY_PRESERVE = {"THPT-G10-CHVII-TRY-ELLIPSE-TR01","THPT-G10-CHVII-TRY-HYPERBOLA-TR01"}
def sgk_g10_first_try_collection(src):
    for chapter,(roman,lessons) in _SGK_G10_FIRST_TRY_PROFILES.items():
        for lesson in lessons:
            if src==f"docs/thpt-preview/sgk/chuong-{roman}/bai-{lesson}.md":
                return f"SGK:G10:{chapter}:B{lesson:02d}:"+("FIRST_TRY" if chapter=="CHVII" else "KNOWLEDGE_FIRST_TRY")
    return None

def bind_sgk_first_try_labels(raw, placements):
    marks=list(re.finditer(r'<span\b[^>]*data-thpt-first-try-id="([^"]+)"[^>]*></span>',raw))
    labels=list(re.finditer(r'(?m)^([ \t]*)\*\*((?:Em )?[Vv]ận dụng[^*\n]*)\*\*',raw))
    disclosures=list(re.finditer(r'(?m)^([ \t]*)\?\?\? question[ \t]+"[^"\n]+"\s*(?=\n)',raw))
    assert [m[1] for m in marks]==[p["item_id"] for p in placements]
    edits=[]
    used=set()
    for i,m in enumerate(marks):
        ident=m[1]
        prior=marks[i-1].start() if i else -1
        end=marks[i+1].start() if i+1<len(marks) else len(raw)
        d=next((d for d in disclosures if m.start()<d.start()<end),None)
        assert d,ident
        candidates=[l for l in labels if prior<l.start()<d.start()]
        assert candidates,ident
        l=candidates[-1]
        assert l[1]==d[1] and l.start() not in used,ident
        used.add(l.start())
        extra=[line.strip() for line in raw[l.start():d.start()].splitlines()[1:]
               if line.strip() and not re.fullmatch(r'<span\b[^>]*data-thpt-first-try-id="[^"]+"[^>]*></span>',line.strip())]
        # Only B26/27 have a separate plain stem paragraph; B22 deliberately
        # preserves independent figures/illustrations before the old review.
        if ident not in _SGK_FIRST_TRY_PRESERVE:
            assert len(extra)<=1 and (not extra or not re.match(r'[#<|*?]',extra[0])),(ident,extra)
        edits.append((l.end(),f' <span data-sgk-bank-stem-id="{ident}" hidden></span>'))
        # The marker is the first content line of the existing question details.
        line_end=raw.index("\n",d.start())
        edits.append((line_end+1,"\n"+d[1]+"    "+f'<span data-sgk-bank-review-id="{ident}" hidden></span>'+"\n"))
    for pos,value in sorted(edits,reverse=True):
        raw=raw[:pos]+value+raw[pos:]
    return raw

def build_sgk_g10_first_try_candidates(items=None):
    items=record_map() if items is None else items
    all_places=load(BANK/"placements/sgk-g10.json")
    result={}
    for chapter,(roman,lessons) in _SGK_G10_FIRST_TRY_PROFILES.items():
        for lesson in lessons:
            path=f"docs/thpt-preview/sgk/chuong-{roman}/bai-{lesson}.md"
            collection=sgk_g10_first_try_collection(path)
            ps=sorted((p for p in all_places if p["collection"]==collection),key=lambda p:p["order"])
            assert ps and [p["order"] for p in ps]==list(range(1,len(ps)+1)),path
            bind_sgk_first_try_labels((ROOT/path).read_text(encoding="utf-8"),ps)
            records,rows={},[]
            for p in ps:
                ident=p["item_id"]
                q=items[ident]
                assert ident not in records and q["exercise_type"]=="INTERACTIVE",ident
                validate_choice(q)
                use=p["candidate_use"]
                targets,collections,orders=(use[k] for k in ("related_practice_item_ids","practice_collections","practice_orders"))
                assert targets and len(targets)==len(collections)==len(orders),ident
                for target,key,order in zip(targets,collections,orders):
                    assert key.startswith(f"SGK:G10:{chapter}:B{lesson:02d}:") and key.endswith((":CORE",":PRACTICE",":APPLICATION")),ident
                    assert sum(t["item_id"]==target and t["collection"]==key and t["order"]==order for t in all_places)==1,(ident,target)
                records[ident]={k:q[k] for k in _PUBLIC_ITEM_FIELDS if k in q}
                row={k:p[k] for k in ("collection","order","item_id","skill_id","outcome_id","role") if k in p}
                row["candidate_use"]={"mode":"INTERACTIVE_PRACTICE","reveal":"AFTER_EACH_ANSWER",
                    "related_practice_item_ids":targets,"practice_collections":collections,"practice_orders":orders}
                if ident in _SGK_FIRST_TRY_PRESERVE:
                    row["preserve_intervening_knowledge"]=True
                rows.append(row)
            result[path]={"schema":"slm-thpt-shared-exercise-projection-v1","status":"SGK_CANDIDATE_NOT_PUBLIC",
                "grade":10,"chapter":chapter,"source_route":path,"items":records,"placements":{collection:rows}}
    assert len(result)==23 and sum(len(x["items"]) for x in result.values())==118
    return result


# G11 CHI: only source-equivalent FirstTry tasks. B03 order 1 and B04
# order 6 have different mathematical data on the current Knowledge pages.
# Preserve their original disclosures, never match by position or renumber IDs.
_SGK_G11_FIRST_TRY_ORDERS = {1: (1,2,3,4,5,6), 2: (1,2,3,4,5), 3: (2,3,4,5,6), 4: (1,2,3,4,5)}
_G11_FIRST_TRY_SUPPORT = "Một vòng ứng với 360° hay 2π rad; radian được giải thích ở mục 1.3."

def sgk_upper_first_try_collection(src, grade):
    m=re.fullmatch(fr"docs/thpt-preview/sgk/lop-{grade}/chuong-([ivx]+)/bai-(\d+)\.md",src)
    if not m:
        return None
    chapter="CH"+m[1].upper()
    profiles=(_SGK_G11_PRACTICE_PROFILES if grade==11 else _SGK_G12_PRACTICE_PROFILES)
    if chapter not in profiles or int(m[2]) not in profiles[chapter][1]:
        return None
    return f"SGK:G{grade}:{chapter}:B{int(m[2]):02d}:KNOWLEDGE_FIRST_TRY"

def sgk_g11_first_try_collection(src):
    return sgk_upper_first_try_collection(src,11)

def sgk_g12_first_try_collection(src):
    return sgk_upper_first_try_collection(src,12)

def _g11_first_try_stem(text):
    text = normalize(text).removesuffix(" Chọn phương án đúng sau khi tự giải.")
    # Only the observed source-equivalent fraction spellings and explicit
    # integer-parameter clarification in this batch are normalized.
    text = text.replace(" " + _G11_FIRST_TRY_SUPPORT, "")
    text = text.removesuffix(" Trong các họ nghiệm, k là số nguyên.")
    for old,new in ((r"\frac{7\pi}{6}",r"7\pi/6"),(r"\frac{3\pi}{2}",r"3\pi/2"),(r"\frac{\pi}{6}",r"\pi/6"),(r"\frac{\pi}{2}",r"\pi/2")):
        text = text.replace(old,new)
    return text

def bind_sgk_g11_first_try_labels(raw, placements, items):
    labels = list(re.finditer(r"(?m)^([ \t]*)\*\*Vận dụng\.\*\*[ \t]+([^\n]+)$",raw))
    disclosures = list(re.finditer(r'(?m)^([ \t]*)\?\?\? question[ \t]+"Đối chiếu"[ \t]*$',raw))
    assert len(labels)==len(disclosures) and len(labels) in (5,6)
    explicit = list(re.finditer(r'<span\b[^>]*data-thpt-first-try-id="([^"]+)"[^>]*></span>',raw))
    used, edits = set(), []
    for p in placements:
        ident=p["item_id"]
        stem=_g11_first_try_stem(items[ident]["stem"])
        reference=f'<span data-slm-first-try-ref="{ident}" hidden></span>'
        matches=[l for l in labels if l[2]==reference or _g11_first_try_stem(l[2])==stem]
        assert len(matches)==1,(ident,"G11 first try stem mismatch",stem)
        l=matches[0]
        index=labels.index(l)
        assert index+1==p["order"] and l.start() not in used,ident
        used.add(l.start())
        d=disclosures[index]
        assert l[1]==d[1] and l.end()<d.start()<(labels[index+1].start() if index+1<len(labels) else len(raw)),ident
        between=raw[l.end():d.start()]
        if explicit:
            marks=[m for m in explicit if l.end()<m.start()<d.start()]
            assert len(marks)==1 and marks[0][1]==ident,ident
            between=between.replace(marks[0][0],"")
        assert not between.strip(),(ident,"intervening knowledge")
        # Retain the B01 teaching cue separately, not inside the replaced stem.
        if _G11_FIRST_TRY_SUPPORT in l[2]:
            assert ident=="THPT-G11-CHI-TRY01"
            edits.append((l.start(),l[1]+_G11_FIRST_TRY_SUPPORT+"\n\n"))
        edits.append((l.end(),f' <span data-sgk-bank-stem-id="{ident}" hidden></span>'))
        edits.append((raw.index("\n",d.start())+1,"\n"+d[1]+"    "+f'<span data-sgk-bank-review-id="{ident}" hidden></span>'+"\n"))
    if explicit:
        assert [m[1] for m in explicit]==[p["item_id"] for p in placements]
    for pos,value in sorted(edits,reverse=True):
        raw=raw[:pos]+value+raw[pos:]
    return raw

# Only the 21 previously source-equivalent tasks and G12 B18-KFT01 replace
# their exact source exercise. Distinct reviewed bank tasks are additive
# within the existing discovery tab. No authored knowledge, worked example,
# figure, or differently worded practice problem is overwritten.
_G12_EQUIVALENT_FIRST_TRY = "THPT-G12-B18-KFT01"
_G12_EQUIVALENT_STEM = "Chọn đều một số nguyên từ 1 đến 10. Biết số được chọn là số chẵn, xác suất số đó lớn hơn 6 bằng bao nhiêu?"
_G12_EQUIVALENT_BANK = "Chọn ngẫu nhiên đều một số nguyên từ 1 đến 10. Biết số được chọn là số chẵn, tính xác suất số đó lớn hơn 6. Chọn phương án đúng sau khi tự giải."

def bind_upper_first_try_labels(raw, candidate):
    grade=candidate["grade"]
    rows=next(iter(candidate["placements"].values()))
    bound=[p for p in rows if not p.get("first_try_binding")]
    if grade==11 and bound:
        raw=bind_sgk_g11_first_try_labels(raw,bound,candidate["items"])
    equivalent=[p for p in rows if p.get("first_try_binding")=="EQUIVALENT_B18"]
    if equivalent:
        assert grade==12 and [p["item_id"] for p in equivalent]==[_G12_EQUIVALENT_FIRST_TRY]
        assert normalize(candidate["items"][_G12_EQUIVALENT_FIRST_TRY]["stem"])==normalize(_G12_EQUIVALENT_BANK)
        label="    **Vận dụng.** "+_G12_EQUIVALENT_STEM
        ref_label=f'    **Vận dụng.** <span data-slm-first-try-ref="{_G12_EQUIVALENT_FIRST_TRY}" hidden></span>'
        if ref_label in raw:
            label=ref_label
        boundary=label+'\n\n    ??? question "Đối chiếu"\n'
        assert raw.count(boundary)==1,_G12_EQUIVALENT_FIRST_TRY
        ident=_G12_EQUIVALENT_FIRST_TRY
        raw=raw.replace(boundary,label+f' <span data-sgk-bank-stem-id="{ident}" hidden></span>\n\n    ??? question "Đối chiếu"\n\n        <span data-sgk-bank-review-id="{ident}" hidden></span>\n',1)
    added=[p for p in rows if p.get("first_try_binding")=="ADDITIVE"]
    if added:
        start='=== "Khám phá kiến thức"'
        end='=== "Kiến thức SGK"'
        assert raw.count(start)==raw.count(end)==1 and raw.index(start)<raw.index(end),candidate["source_route"]
        # Build-only placeholders: source bank supplies all actual exercise
        # content. Keep all four Golden tabs and existing exploration intact.
        markers="\n".join(f'    <div data-sgk-first-try-additive="{p["item_id"]}"></div>' for p in added)
        raw=raw.replace(end,markers+"\n\n"+end,1)
    return raw

def build_sgk_upper_first_try_candidates(grade, items=None):
    items=record_map() if items is None else items
    all_places=load(BANK/f"placements/sgk-g{grade}.json")
    grouped=defaultdict(list)
    for p in all_places:
        if p["collection"].endswith(":KNOWLEDGE_FIRST_TRY"):
            grouped[p["collection"]].append(p)
    result={}
    for collection,ps in sorted(grouped.items()):
        _,g,chapter,b,_=collection.split(":")
        assert g==f"G{grade}"
        lesson=int(b[1:])
        path=f"docs/thpt-preview/sgk/lop-{grade}/chuong-{chapter[2:].lower()}/bai-{lesson}.md"
        assert sgk_upper_first_try_collection(path,grade)==collection,path
        ps=sorted(ps,key=lambda p:p["order"])
        assert [p["order"] for p in ps]==list(range(1,len(ps)+1)),collection
        records,rows={},[]
        for p in ps:
            ident=p["item_id"]
            q=items[ident]
            assert ident not in records and q["exercise_type"]=="INTERACTIVE" and p["role"]=="SGK_FIRST_TRY",ident
            validate_choice(q)
            use=p["candidate_use"]
            targets,collections,practice_orders=(use[k] for k in ("related_practice_item_ids","practice_collections","practice_orders"))
            assert targets and len(targets)==len(collections)==len(practice_orders),ident
            for target,key,order in zip(targets,collections,practice_orders):
                same_lesson=key.startswith(f"SGK:G{grade}:{chapter}:{b}:")
                prerequisite=(ident,target,key,order) in (("THPT-G12-B14-T01","THPT-G12-B08-P07","SGK:G12:CHII:B08:PRACTICE",9),("THPT-G12-B16-T01","THPT-G12-B08-C04","SGK:G12:CHII:B08:PRACTICE",5))
                assert (same_lesson or prerequisite) and key.endswith((":CORE",":PRACTICE",":APPLICATION")),ident
                assert sum(t["item_id"]==target and t["collection"]==key and t["order"]==order for t in all_places)==1,(ident,target)
            records[ident]={k:q[k] for k in _PUBLIC_ITEM_FIELDS if k in q}
            row={k:p[k] for k in ("collection","order","item_id","skill_id","outcome_id","role") if k in p}
            row["candidate_use"]={"mode":"INTERACTIVE_PRACTICE","reveal":"AFTER_EACH_ANSWER",
                "related_practice_item_ids":targets,"practice_collections":collections,"practice_orders":practice_orders}
            if not (grade==11 and p["order"] in _SGK_G11_FIRST_TRY_ORDERS.get(lesson,())):
                row["first_try_binding"]="EQUIVALENT_B18" if grade==12 and ident==_G12_EQUIVALENT_FIRST_TRY else "ADDITIVE"
            rows.append(row)
        payload={"schema":"slm-thpt-shared-exercise-projection-v1","status":"SGK_CANDIDATE_NOT_PUBLIC",
            "grade":grade,"chapter":chapter,"source_route":path,"items":records,"placements":{collection:rows}}
        bind_upper_first_try_labels((ROOT/path).read_text(encoding="utf-8"),payload)
        result[path]=payload
    assert len(result)=={11:33,12:19}[grade] and sum(len(x["items"]) for x in result.values())=={11:52,12:40}[grade]
    return result

def build_sgk_g11_first_try_candidates(items=None):
    return build_sgk_upper_first_try_candidates(11,items)

def build_sgk_g12_first_try_candidates(items=None):
    return build_sgk_upper_first_try_candidates(12,items)


# Existing G10/G11 Written library routes, exact reviewed canonical references.
# Chapter IV is split across two legacy URLs; original collection orders stay
# immutable. The general library also contains two pre-existing demo cards,
# which are deliberately not part of this bank.
_SGK_WRITTEN_LIBRARY_PROFILES = {
    "tu-luan": (10, "CHVI", [15,16,17,18], [1,2,3,4,5,6,7,8]),
    "tu-luan-chuong-iii": (10, "CHIII", [5,6], [1,2]),
    "tu-luan-chuong-iv-b07-b08": (10, "CHIV", [7,8], [1,2,3]),
    "tu-luan-chuong-iv-b09-b11": (10, "CHIV", [9,10,11], [4,5,6,7]),
    "tu-luan-chuong-v-b13-b14": (10, "CHV", [12,13,14], [1,2,3]),
    "tu-luan-chuong-vii": (10, "CHVII", [19,20,21,22], [1,2,3,4,5,6]),
    "tu-luan-chuong-viii": (10, "CHVIII", [23,24,25], [1,2,3]),
    "tu-luan-chuong-ix": (10, "CHIX", [26,27], [1,2]),
    "tu-luan-g11-chuong-i-b01-b02": (11, "CHI", [1,2,3,4], [1,2,3,4]),
    "tu-luan-g11-chuong-ii": (11, "CHII", [5,6,7], [1,2,3,4,5,6]),
    "tu-luan-g11-chuong-iii": (11, "CHIII", [8,9], [1,2,3,4]),
    "tu-luan-g11-chuong-iv": (11, "CHIV", [10,11,12,13,14], [1,2,3,4,5,6,7,8,9,10]),
    "tu-luan-g11-chuong-v": (11, "CHV", [15,16,17], [1,2,3,4,5,6]),
    "tu-luan-g11-chuong-vi": (11, "CHVI", [18,19,20,21], [1,2,3,4,5,6,7,8]),
    "tu-luan-g11-chuong-vii": (11, "CHVII", [22,23,24,25,26,27], [1,2,3,4,5,6,7,8,9,10,11,12]),
    "tu-luan-g11-chuong-viii": (11, "CHVIII", [28,29,30], [1,2,3,4,5,6,7,8]),
    "tu-luan-g11-chuong-ix": (11, "CHIX", [31,32,33], [1,2,3,4,5,6,7,8,9]),
}
def sgk_written_library_profile(path):
    m=re.fullmatch(r"docs/thpt-preview/thu-vien/([^/]+)\.md",path)
    return _SGK_WRITTEN_LIBRARY_PROFILES.get(m[1]) if m else None

def build_sgk_written_library_candidates(items=None):
    items=record_map() if items is None else items
    all_places={g:load(BANK/f"placements/sgk-g{g}.json") for g in (10,11)}
    cache,result={},{}
    for part,(grade,chapter,lessons,orders) in _SGK_WRITTEN_LIBRARY_PROFILES.items():
        path=f"docs/thpt-preview/thu-vien/{part}.md"
        collection=f"SGK:G{grade}:{chapter}:WRITTEN"
        ps=sorted((p for p in all_places[grade] if p["collection"]==collection and p["order"] in orders),key=lambda p:p["order"])
        assert [p["order"] for p in ps]==orders,path
        raw=(ROOT/path).read_text(encoding="utf-8")
        markers=re.findall(r'data-thpt-written-canonical="([^"]+)"',raw)
        expected=[p["item_id"] for p in ps]
        demos=["HPT-WRI-DEMO-01","HPT-WRI-DEMO-ANCHOR-01"] if part=="tu-luan" else []
        assert markers==demos+expected,(path,markers,expected)
        records,rows={},[]
        for p in ps:
            ident=p["item_id"]
            q=items[ident]
            assert q["exercise_type"]=="WRITTEN" and q["auto_grade"] is False and p["role"]=="SGK_WRITTEN",ident
            assert q["existing_library_projection"]["path"]==path,ident
            blob=q["source"]["blob"]
            if blob not in cache:
                cache[blob]=git("cat-file","blob",blob)
            stem,review=sgk_written_public_fields(cache[blob],ident)
            assert stem.strip() and review.strip() and re.search(r"rubric",review,re.I),ident
            records[ident]={"item_id":ident,"content_version":q["content_version"],"exercise_type":"WRITTEN",
                "stem":stem,"worked_solution":review,"auto_grade":False}
            # Derive the return lesson from the canonical ID or a unique skill
            # lesson. Multi-lesson anchors return to the chapter, not a guess.
            matches=re.search(r"(?:-B|-WRI-|-W)(\d{2})(?:-|$)",ident)
            lesson=int(matches[1]) if matches and int(matches[1]) in lessons else None
            if lesson is None:
                skill_lessons={int(m[1]) for skill in q.get("skill_ids",[]) if (m:=re.match(fr"G{grade}-B(\d{{2}})-",skill)) and int(m[1]) in lessons}
                if len(skill_lessons)==1:
                    lesson=next(iter(skill_lessons))
            row={k:p[k] for k in ("collection","order","item_id","role")}
            row["candidate_use"]={"mode":"WRITTEN_SELF_COMPARE"}
            if lesson is not None:
                row["remediation_lesson"]=lesson
            rows.append(row)
        result[path]={"schema":"slm-thpt-shared-exercise-projection-v1","status":"SGK_CANDIDATE_NOT_PUBLIC",
            "grade":grade,"chapter":chapter,"source_route":path,"items":records,"placements":{collection:rows}}
    assert len(result)==17 and sum(len(x["items"]) for x in result.values())==98
    return result


def build_sgk_g10_chi_candidate(items=None):
    return build_sgk_g10_candidate("CHI", items)


def write_sgk_g10_chi_candidate(out, chapter="CHI"):
    routes, audit = build_sgk_g10_candidate(chapter)
    out.mkdir(parents=True, exist_ok=True)
    for path, payload in routes.items():
        name = "sgk-g10-" + chapter.lower() + "-" + Path(path).stem + "-candidate.json"
        (out / name).write_text(json.dumps(payload, ensure_ascii=False, sort_keys=True, indent=2) + "\n", encoding="utf-8")
    (out / ("sgk-g10-" + chapter.lower() + "-intake-audit.json")).write_text(json.dumps(audit, ensure_ascii=False, sort_keys=True, indent=2) + "\n", encoding="utf-8")
    print("SGK_G10_" + chapter + "_CANDIDATE_NOT_PUBLIC", json.dumps({
        "routes": {p: len(v["items"]) for p, v in routes.items()},
        "shared_ids": len(audit["shared_topic_ids"]), "parity_delta": audit["shared_topic_field_delta"],
        "d6_joins": audit["first_try_d6_joins"]}, ensure_ascii=False))



# THCS chapter preview uses the same Golden route-specific projection. Canonical
# source remains in the authoring bundle; never copy legacy question bodies.
_THCS_ROMANS = tuple("i ii iii iv v vi vii viii ix x".split())

def thcs_sgk_profiles():
    """One inventory, from the existing SGK catalog and reviewed grade maps.
    Source availability is not release permission; ready manifests are separate.
    """
    catalog = (ROOT / "docs/hoc-theo-lop/index.md").read_text(encoding="utf-8")
    rows = re.findall(r'<article class="class-chapter" id="lop-([6-9])-chuong-(\d+)" data-class-lesson-start="(\d+)" data-class-lesson-end="(\d+)"', catalog)
    expected_counts = {6: (9,43), 7: (10,37), 8: (10,39), 9: (10,32)}
    result = []
    for grade, (chapter_count, lesson_count) in expected_counts.items():
        mapping = load(ROOT / f"docs/assets/data/curriculum/kntt-grade{grade}-map.json")
        maps = {c["chapter"]: c for c in mapping["chapters"]}
        grade_rows = [(int(c),int(first),int(last)) for g,c,first,last in rows if int(g)==grade]
        if len(grade_rows)!=chapter_count or sorted(maps)!=list(range(1,chapter_count+1)):
            raise RuntimeError("THCS catalog/map chapter coverage")
        previous = 0
        for number, first, last in sorted(grade_rows):
            if number!=len([p for p in result if p["grade"]==grade])+1 or first!=previous+1 or last<first:
                raise RuntimeError("THCS catalog chapter/lesson boundary")
            lessons = list(range(first,last+1))
            chapter = maps[number]
            if "lessons" in chapter:
                mapped = []
                for row in chapter["lessons"]:
                    for index, part in enumerate(row["lessons"].split(",")):
                        m = re.fullmatch(r"(?:Bài\s+)?(\d+)(?:-(\d+))?",part.strip())
                        if not m or (index==0 and not part.strip().startswith("Bài ")):
                            raise RuntimeError("THCS lesson map boundary")
                        a,b=int(m.group(1)),int(m.group(2) or m.group(1))
                        if b<a:
                            raise RuntimeError("THCS reversed lesson range")
                        mapped.extend(range(a,b+1))
                if sorted(mapped)!=lessons:
                    raise RuntimeError("THCS catalog/map lesson mismatch")
            roman=_THCS_ROMANS[number-1]
            result.append({"grade":grade,"roman":roman,"chapter":"CH"+roman.upper(),"number":number,"lessons":lessons,"title":chapter["title"]})
            previous=last
        if previous!=lesson_count:
            raise RuntimeError("THCS catalog lesson coverage")
    return result

def thcs_sgk_profile(grade, roman):
    matches=[p for p in thcs_sgk_profiles() if p["grade"]==grade and p["roman"]==roman]
    if len(matches)!=1:
        raise RuntimeError("THCS chapter outside reviewed catalog")
    return matches[0]

def thcs_sgk_g6_profile(roman):
    # Existing consumer compatibility; the same generic profile is used.
    return thcs_sgk_profile(6,roman)

def thcs_sgk_ready_profiles():
    """Only exact registered V2 manifests activate normal candidate pages."""
    ready=ROOT/"prototypes/thpt/release-queue/ready"
    profiles=thcs_sgk_profiles()
    expected_paths={f'G{p["grade"]}-SGK-{p["chapter"]}-B{p["lessons"][0]:02d}-B{p["lessons"][-1]:02d}.md':p for p in profiles}
    registered={p.name for p in ready.glob("G[6-9]-SGK-*.md")}
    if not registered <= expected_paths.keys():
        raise RuntimeError("THCS unrecognized ready manifest")
    active=[]
    for name,p in expected_paths.items():
        if name not in registered:
            continue
        path=ready/name
        source=f'prototypes/thcs/content-drafts/THCS_G{p["grade"]}_{p["chapter"]}_AUTHOR_SELF_QA.md'
        raw=(ROOT/source).read_bytes()
        digest=hashlib.sha1(b"blob "+str(len(raw)).encode()+b"\0"+raw).hexdigest()
        text=path.read_text(encoding="utf-8")
        expected={"PACKET_ID":path.stem,"HANDOFF_PROTOCOL":"THPT-TWO-LANE-V2","ACADEMIC_SOURCE_FORMAT":"MULTI_BLOB_SGK","LEARNING_PATH":"SGK_CHAPTER","RELEASE_SCOPE":"FULL_LEARNING_PATH","ACADEMIC_SOURCE_PATH":source,"ACADEMIC_SOURCE_BLOB":digest,"REVIEW_RECEIPT_PATH":source,"REVIEW_RECEIPT_BLOB":digest,"PRIVATE_RD1_COUNT":"0","OFFICIAL_READINESS":"NOT_CLAIMED","RELEASE_AUTHORIZATION":"NO","BLOCKERS":"NONE"}
        for key,value in expected.items():
            if re.findall(r"^"+key+r": (.+)$",text,re.M)!=[value]:
                raise RuntimeError("THCS ready/index mismatch: "+str(path)+" "+key)
        if re.findall(r"^STATE: (.+)$",text,re.M) not in (["CONTENT_READY"],["RELEASE_READY"]):
            raise RuntimeError("THCS manifest not ready")
        active.append(p)
    return active

def thcs_sgk_active_profiles():
    """Normal builds use READY only; isolated push runner renders pilot
    representatives without promoting authoring status."""
    import os
    profiles=thcs_sgk_ready_profiles()
    if os.environ.get("SLM_SGK_THCS_PILOT")=="1":
        if os.environ.get("GITHUB_EVENT_NAME")!="push" or not os.environ.get("GITHUB_REF","").startswith("refs/heads/pilot/sgk/"):
            raise RuntimeError("THCS pilot override outside isolated push")
        for grade,roman in ((6,"i"),(6,"ii"),(6,"viii"),(7,"i"),(8,"ix"),(9,"i")):
            profile=thcs_sgk_profile(grade,roman)
            if profile not in profiles:
                profiles.append(profile)
    elif os.environ.get("SLM_SGK_G6_PREVIEW")=="1":
        for roman in ("i","ii"):
            profile=thcs_sgk_profile(6,roman)
            if profile not in profiles:
                profiles.append(profile)
    return profiles

def thcs_sgk_g6_ready_profiles():
    # Keep the two already-registered pilot chapters atomic; no unregistered
    # chapter is activated by the existence of authoring files alone.
    profiles=[p for p in thcs_sgk_ready_profiles() if p["grade"]==6]
    romans={p["roman"] for p in profiles}
    if bool(romans & {"i","ii"}) and not {"i","ii"}<=romans:
        raise RuntimeError("THCS chapter batch incomplete")
    return profiles

def _thcs_source_lock(receipt, name):
    # Existing authoring receipts use either a Markdown table or bullet list.
    escaped=re.escape(name)
    matches=re.findall(r"^\| "+escaped+r" \| ([0-9a-f]{40}) \|$",receipt,re.M)
    matches+=re.findall(r"^- "+escaped+r": \x60([0-9a-f]{40})\x60\s*$",receipt,re.M)
    if len(matches)!=1:
        raise RuntimeError("THCS missing or duplicate receipt lock "+name)
    return matches[0]

def _thcs_legacy_lock(receipt, path, blob):
    # Restrict to public learning banks, never private assessment sources.
    if not re.fullmatch(r"docs/assets/data/practice/\d{2}-[a-z0-9-]+\.json",path):
        return False
    hits=re.findall(re.escape(path)+r"(?:\s*—\s*|:\s*)\x60?([0-9a-f]{40})\x60?",receipt)
    return bool(hits) and set(hits)=={blob}

def build_thcs_sgk(grade, roman):
    profile=thcs_sgk_profile(grade,roman)
    chapter=profile["chapter"]
    lesson_numbers=profile["lessons"]
    source_prefix=f"THCS_G{grade}_"+chapter
    folder = ROOT / "prototypes/thcs/content-drafts"
    receipt = (folder / (source_prefix+"_AUTHOR_SELF_QA.md")).read_text(encoding="utf-8")
    if grade==6 and ("AUTHOR_SELF_QA_RECEIPT" not in receipt or "Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED" not in receipt):
        raise RuntimeError("THCS author receipt missing")
    if not receipt.strip():
        raise RuntimeError("THCS empty author receipt")
    def checked(path, expected):
        raw = path.read_bytes()
        actual = hashlib.sha1(b"blob " + str(len(raw)).encode() + b"\0" + raw).hexdigest()
        if actual != expected:
            raise RuntimeError("THCS source-lock mismatch: " + str(path))
        return raw.decode("utf-8")
    def locked(name):
        return checked(folder / name, _thcs_source_lock(receipt,name))
    items = json.loads(locked(source_prefix+"_ITEMS.json"))
    places = json.loads(locked(source_prefix+"_PLACEMENTS.json"))
    knowledge = {n: locked(f"{source_prefix}_B{n:02d}_CANONICAL.md") for n in lesson_numbers}
    for q in items:
        m=re.fullmatch(rf"THCS-G{grade}-"+chapter+r"-B(\d{2})-[CPW]\d{2}",q["item_id"])
        if not m or int(m.group(1)) not in lesson_numbers or not q.get("content_version"):
            raise RuntimeError("THCS invalid canonical item ID/version")
        n=int(m.group(1))
        name=f"{source_prefix}_B{n:02d}_CANONICAL.md"
        if q["source"]["path"]!="prototypes/thcs/content-drafts/"+name:
            raise RuntimeError("THCS item source route mismatch")
        checked(folder/name,q["source"]["blob"])
        if q["interaction"].get("auto_grade") is not False:
            raise RuntimeError("THCS unapproved scoring metadata")
        if q["exercise_type"]=="INTERACTIVE":
            ids=[o["id"] for o in q["options"]]
            keys=q["interaction"]["correct_option_ids"]
            kind=q["interaction"]["type"]
            if len(ids)!=len(set(ids)) or len(ids)<2 or not keys or len(keys)!=len(set(keys)) or not set(keys)<=set(ids) or q["answer_key"]!=",".join(keys) or q["interaction"]["scoring_rule"]!="EXACT_OPTION_SET" or kind not in ("SINGLE_CHOICE","MULTIPLE_CHOICE") or (kind=="SINGLE_CHOICE" and len(keys)!=1):
                raise RuntimeError("THCS invalid choice contract")
        elif q["exercise_type"]=="WRITTEN":
            if q["interaction"]["type"]!="SELF_COMPARE" or not q["rubric"] or sum(x["points"] for x in q["rubric"])!=q["rubric_total"]:
                raise RuntimeError("THCS invalid Written rubric")
        else:
            raise RuntimeError("THCS unknown item type")
    bank = {q["item_id"]: q for q in items}
    if len(bank) != len(items):
        raise RuntimeError("THCS duplicate canonical item")
    old = {}
    old_locks = {}
    new_ids=set(bank)
    for p in places:
        ref = p.get("source_ref")
        if not ref:
            if p["item_id"] not in bank:
                raise RuntimeError("THCS missing item")
            continue
        path, blob = ref["path"], ref["blob"]
        if not _thcs_legacy_lock(receipt,path,blob):
            raise RuntimeError("THCS unapproved legacy source")
        if p["item_id"] in new_ids or (path in old_locks and old_locks[path]!=blob):
            raise RuntimeError("THCS conflicting legacy source")
        if path not in old:
            old_locks[path]=blob
            old[path] = {q["id"]:q for q in json.loads(checked(ROOT / path, blob))["questions"]}
        q = old[path].get(p["item_id"])
        if not q:
            raise RuntimeError("THCS unresolved legacy ID")
        if p["item_id"] in bank:
            if bank[p["item_id"]]["source"]!={"path":path,"blob":blob}:
                raise RuntimeError("THCS inconsistent repeated legacy reference")
            continue
        ids = "ABCD"
        item = {"item_id":q["id"],"content_version":q.get("content_version") or "git-blob-"+blob,
                "exercise_type":"INTERACTIVE","stem":q["question"],"worked_solution":q["explanation"],
                "hints":q.get("hints",[]),"skill_ids":q.get("tags",{}).get("skill",[]),
                "source":{"path":path,"blob":blob},"difficulty":q.get("difficulty","basic")}
        if q.get("evidence_role"):
            item["evidence_role"]=q["evidence_role"]
            item["lesson_local_targets"]=q.get("lesson_local_targets",[])
            item["gates_core"]=q.get("gates_core",False)
        if q.get("response_type") == "numeric":
            item.update(answer_key=q["answer_contract"]["expected"], options=[],
                        interaction={"type":"NUMERIC_INPUT","auto_grade":False},
                        rich_source={"response_type":q["response_type"],"answer_contract":q["answer_contract"],
                                     "source_item_id":q["source_item_id"]})
        else:
            if len(q["options"])!=4 or not isinstance(q["answer"],int) or not 0<=q["answer"]<4:
                raise RuntimeError("THCS unsupported legacy answer")
            item.update(answer_key=ids[q["answer"]],options=[{"id":ids[i],"text":v} for i,v in enumerate(q["options"])],
                        interaction={"type":"SINGLE_CHOICE","correct_option_ids":[ids[q["answer"]]],"scoring_rule":"EXACT_OPTION_SET","auto_grade":False})
        bank[item["item_id"]]=item
    if len(bank)!=len({p["item_id"] for p in places}):
        raise RuntimeError("THCS source placement coverage")
    primary = [p for p in places if p["role"] in ("SGK_CORE","SGK_PRACTICE","SGK_WRITTEN")]
    if len(primary)!=len(bank) or len({p["item_id"] for p in primary})!=len(bank):
        raise RuntimeError("THCS duplicate/missing primary placement")
    lessons = {p["item_id"]:int(re.search(r":B(\d+):",p["collection"]).group(1)) for p in primary}
    def rows_for(collection):
        return sorted((p for p in places if p["collection"]==collection),key=lambda p:p["order"])
    prefix = f"SGK:G{grade}:"+chapter+":"
    expected={prefix+f"B{n:02d}:{role}":"SGK_"+role for n in lesson_numbers for role in ("CORE","PRACTICE","WRITTEN","FIRST_TRY")}
    expected[prefix+"SELF_CHECK"]="SGK_CHAPTER_READINESS"
    for collection, rows in ((k,rows_for(k)) for k in {p["collection"] for p in places}):
        if collection not in expected or [p["order"] for p in rows]!=list(range(1,len(rows)+1)) or len({p["item_id"] for p in rows})!=len(rows):
            raise RuntimeError("THCS invalid placement collection/order")
        for p in rows:
            q=bank[p["item_id"]]
            if p["role"]!=expected[collection] or (q["exercise_type"]=="WRITTEN")!=(p["role"]=="SGK_WRITTEN"):
                raise RuntimeError("THCS item/placement role mismatch")
            if p["role"]=="SGK_FIRST_TRY" and lessons[p["item_id"]]!=int(re.search(r":B(\d+):",collection).group(1)):
                raise RuntimeError("THCS cross-lesson application")
            if p["role"]=="SGK_CHAPTER_READINESS" and p["candidate_use"].get("mode")!="INTERACTIVE_SELF_CHECK":
                raise RuntimeError("THCS invalid END mode")
    def projected(part, groups):
        projection = {}
        for k, rows in groups.items():
            out=[]
            for i,p in enumerate(rows,1):
                q=bank[p["item_id"]]
                row={**p,"collection":k,"order":i,"remediation_lesson":lessons[p["item_id"]]}
                if p["item_id"] not in new_ids:
                    row["source_ref"]=q["source"]
                if part=="tu-kiem-tra-chuong":
                    if q["exercise_type"]!="INTERACTIVE" or q["interaction"]["type"] not in ("SINGLE_CHOICE","MULTIPLE_CHOICE"):
                        raise RuntimeError("THCS END requires choice questions")
                    if p["candidate_use"]["reveal"]!="AFTER_WHOLE_SUBMISSION" or p["candidate_use"]["hints_before_submission"] is not False:
                        raise RuntimeError("THCS END disclosure boundary")
                    row.update(role="SGK_PUBLIC_SELF_CHECK")
                elif part.startswith("bai-"):
                    row.update(first_try_binding="ADDITIVE",candidate_use={"mode":"INTERACTIVE_PRACTICE"})
                elif part=="luyen-tap":
                    row.update(candidate_use={"mode":"INTERACTIVE_PRACTICE"})
                out.append(row)
            if not out:
                raise RuntimeError("THCS empty projection collection")
            projection[k]=out
        route=f"docs/hoc-theo-lop/lop-{grade}/chuong-{roman}/"+part+".md"
        ids=[p["item_id"] for rows in projection.values() for p in rows]
        if len(ids)!=len(set(ids)):
            raise RuntimeError("THCS duplicate route item")
        return {"schema":"slm-thpt-shared-exercise-projection-v1","status":"SGK_PUBLIC_BANK","grade":grade,
                "chapter":chapter,"lesson_numbers":lesson_numbers,"source_route":route,"placements":projection,"items":{i:bank[i] for i in ids}}
    payloads={}
    for n in lesson_numbers:
        k=prefix+f"B{n:02d}:FIRST_TRY"
        payloads[f"bai-{n}"]=projected(f"bai-{n}",{k:rows_for(k)})
    groups={prefix+f"B{n:02d}:{role}":rows_for(prefix+f"B{n:02d}:{role}") for n in lesson_numbers for role in ("CORE","PRACTICE")}
    payloads["luyen-tap"]=projected("luyen-tap",groups)
    payloads["tu-kiem-tra-chuong"]=projected("tu-kiem-tra-chuong",{prefix+"SELF_CHECK":rows_for(prefix+"SELF_CHECK")})
    payloads["tu-luan"]=projected("tu-luan",{prefix+"WRITTEN":[p for p in primary if p["role"]=="SGK_WRITTEN"]})
    # The source pages are virtual MkDocs files; the authoring bytes remain
    # the only canonical knowledge. No pages exist in a normal build.
    pages={}
    titles={n:knowledge[n].splitlines()[0].split(". ",1)[1] for n in knowledge}
    nav='<nav class="thpt-r4-lesson-tabs thpt-sgk-lesson-nav" aria-label="Điều hướng chương"><a href="../">Tổng quan chương</a><a href="../luyen-tap/">Core và Luyện tập</a><a href="../tu-luan/">Tự luận</a><a href="../tu-kiem-tra-chuong/">Tự kiểm tra</a></nav>'
    for n in knowledge:
        text=knowledge[n]
        marker='    <span data-sgk-first-try-additive="'+next(iter(payloads[f"bai-{n}"]["items"]))+'"></span>'
        # Add the reviewed interactive application at the end of its discovery
        # tab, after the canonical paper applications (never replace them).
        boundary='\n=== "Kiến thức SGK"'
        if text.count(boundary)!=1:
            raise RuntimeError("THCS knowledge tab boundary")
        pages[f"bai-{n}"]=text.replace(boundary,"\n"+marker+"\n\n"+boundary,1)
    label=roman.upper()
    from html import escape
    available={p["number"]:p["roman"] for p in thcs_sgk_active_profiles() if p["grade"]==grade}
    def chapter_link(number, text):
        target=available.get(number)
        return f'<a href="../chuong-{target}/">{text}</a>' if target else f'<span aria-disabled="true">{text}</span>'
    chapter_nav=(f'<nav class="thpt-r4-lesson-tabs"><a href="../../?lop={grade}">← Tổng quan lớp</a>'
                 +chapter_link(profile["number"]-1,"← Chương trước")
                 +chapter_link(profile["number"]+1,"Chương sau →")
                 +'<a href="luyen-tap/">Core và Luyện tập</a><a href="tu-kiem-tra-chuong/">Tự kiểm tra</a></nav>')
    cards=[f'# Lớp {grade} · Chương {label} — {profile["title"]}',
           '<div class="thpt-r4-screen" data-thpt-r4>'+chapter_nav,
           '<div class="thpt-r4-grid">']
    for n,title in titles.items():
        cards.append(f'<a class="thpt-r4-tile" href="bai-{n}/"><span>{n}</span><strong>Bài {n} · {escape(title)}</strong><small>Kiến thức</small><em>Học</em></a>')
    cards.append('</div></div>')
    pages["index"]="\n\n".join(cards)
    practice=[f'# Chương {label} · Core và Luyện tập',f'<div class="thpt-r4-screen" data-thpt-r4><p class="thpt-r4-eyebrow">TOÁN {grade} · CHƯƠNG {label}</p><p class="thpt-r4-lead">Core và Luyện tập</p>'+nav+'</div>','<div class="thpt-r4-practice-sections" data-thpt-practice-hub>']
    for n,title in titles.items():
        practice.append(f'<section class="thpt-r4-practice-lesson" data-thpt-grade="{grade}"><div class="thpt-r4-practice-lesson-header"><span class="thpt-r4-lesson-number">{n}</span><div><h2>Bài {n}. {title}</h2></div></div><div class="thpt-r4-practice-card-grid">')
        for role,role_label in (("CORE","Core"),("PRACTICE","Luyện tập")):
            count=len(groups[prefix+f"B{n:02d}:{role}"])
            # Golden flattens the lesson wrapper with display:contents.
            # The first visible tile starts the two-card row.
            anchor = f' id="bai-{n}" tabindex="-1"' if role == "CORE" else ""
            practice.append(f'<section class="thpt-r4-practice-card" data-thpt-grade="{grade}"{anchor}><div><p class="thpt-r4-practice-card-kind">{role_label}</p><strong>{title}</strong><p>{count} câu</p><small>Tự luyện</small></div><button type="button" class="thpt-r4-practice-open" data-thpt-open-quiz="b{n}-{role.lower()}" aria-label="Mở {role_label} Bài {n}">Luyện tập</button></section>')
        practice.append('</div></section>')
    practice.append('</div>')
    pages["luyen-tap"]="\n".join(practice)
    pages["tu-kiem-tra-chuong"]=f'# Chương {label} · Tự kiểm tra cuối chương\n\n<div class="thpt-r4-screen" data-thpt-r4><p class="thpt-r4-eyebrow">TOÁN {grade} · CHƯƠNG {label}</p><p class="thpt-r4-lead">Chọn đáp án và nộp toàn bài.</p>'+nav+f'</div>\n\n<div data-g{grade}-chapter-selfcheck="{chapter}" aria-live="polite"></div>'
    written=[f'# Chương {label} · Tự luận','<div class="thpt-r4-screen" data-thpt-r4>'+nav+'</div>']
    for p in payloads["tu-luan"]["placements"][prefix+"WRITTEN"]:
        ident=p["item_id"]
        written.append(f'<section data-thpt-written-canonical="{ident}" id="{ident.lower()}" class="thpt-r4-practice-card"><h2>Bài {p["order"]}</h2><details><summary>Lời giải</summary></details></section>')
    pages["tu-luan"]="\n\n".join(written)
    return pages,payloads


def build_thcs_sgk_g6(roman):
    return build_thcs_sgk(6,roman)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--topic-release", nargs="+", metavar="CDXX", help="Only generate exact selected Topic release candidate slices")
    parser.add_argument("--sgk-g10-chi", action="store_true", help="Stage exact SGK G10 Chapter I candidate outside docs; no publication")
    parser.add_argument("--sgk-g10-chii", action="store_true", help="Stage exact SGK G10 Chapter II candidate outside docs; no publication")
    parser.add_argument("--sgk-g10-end-batch", action="store_true", help="Stage seven additional G10 public END routes, outside docs")
    parser.add_argument("--sgk-g11-end-batch", action="store_true", help="Stage nine G11 public END routes, outside docs")
    parser.add_argument("--sgk-g12-end-batch", action="store_true")
    parser.add_argument("--sgk-g10-practice-batch", action="store_true")
    parser.add_argument("--sgk-g11-practice-batch", action="store_true")
    parser.add_argument("--sgk-g12-practice-batch", action="store_true")
    parser.add_argument("--sgk-g12-supplement-stage", action="store_true", help="Stage G12 supplement projections outside docs; no route activation")
    parser.add_argument("--sgk-g11-supplement-stage", action="store_true")
    parser.add_argument("--sgk-r5-stage", action="store_true", help="Stage all twelve R5 exercise projections; no route activation")
    parser.add_argument("--sgk-g10-first-try-stage", action="store_true")
    parser.add_argument("--sgk-g11-first-try-stage", action="store_true")
    parser.add_argument("--sgk-g12-first-try-stage", action="store_true")
    parser.add_argument("--sgk-written-library-stage", action="store_true")
    args = parser.parse_args()
    # This first R01 stage is deliberately non-public, not a second canonical bank.
    out = args.output.resolve()
    assert not out.is_relative_to(ROOT / "docs"), "R01 intake projection must remain outside public docs"
    if args.sgk_r5_stage:
        assert not any(v for k,v in vars(args).items() if k not in ("sgk_r5_stage","output")), "Select one candidate mode"
        assert not any(out.is_relative_to(ROOT / loc) for loc in ("site","site-thpt-preview")), "R5 staging is not publication"
        items=record_map()
        payloads={(grade,unit,mode):build_sgk_r5_chapter_candidate(grade,unit,mode,items)
            for grade,unit in _SGK_R5_PROFILES for mode in ("practice","selfcheck")}
        assert len(payloads)==12
        counts=Counter()
        for (_,_,mode),value in payloads.items():
            counts[mode]+=sum(len(ids) for ids in value["groups"].values())
        assert counts=={"practice":155,"selfcheck":111}
        out.mkdir(parents=True,exist_ok=True)
        for (grade,unit,mode),payload in payloads.items():
            (out/f"sgk-g{grade}-r5-{unit.lower()}-{mode}-candidate.json").write_text(
                json.dumps(payload,ensure_ascii=False,sort_keys=True,indent=2)+"\n",encoding="utf-8")
        print("SGK_R5_CANDIDATE_NOT_PUBLIC", dict(counts))
        return
    test_written_source_resolver()
    test_projection_records()
    if args.sgk_g10_chi or args.sgk_g10_chii or args.sgk_g10_end_batch or args.sgk_g11_end_batch or args.sgk_g12_end_batch or args.sgk_g10_practice_batch or args.sgk_g11_practice_batch or args.sgk_g12_practice_batch or args.sgk_g12_supplement_stage or args.sgk_g11_supplement_stage or args.sgk_g10_first_try_stage or args.sgk_g11_first_try_stage or args.sgk_g12_first_try_stage or args.sgk_written_library_stage:
        assert not args.topic_release, "Select one candidate mode"
        if args.sgk_g10_chi:
            write_sgk_g10_chi_candidate(out)
        if args.sgk_g10_chii:
            write_sgk_g10_chi_candidate(out, "CHII")
        if args.sgk_g10_end_batch:
            out.mkdir(parents=True, exist_ok=True)
            items = record_map()
            total = 0
            for chapter in _SGK_G10_END_PROFILES:
                payload = build_sgk_g10_end_candidate(chapter, items)
                total += len(payload["items"])
                (out / ("sgk-g10-" + chapter.lower() + "-tu-kiem-tra-chuong-candidate.json")).write_text(
                    json.dumps(payload, ensure_ascii=False, sort_keys=True, indent=2) + "\n", encoding="utf-8")
            assert total == 115
            print("SGK_G10_END_BATCH_CANDIDATE_NOT_PUBLIC", total)
            if not sgk_r5_routes():
                year = build_sgk_g10_year_end_candidate(items)
                (out / "sgk-g10-year-end-candidate.json").write_text(
                    json.dumps(year, ensure_ascii=False, sort_keys=True, indent=2) + "\n", encoding="utf-8")
        if args.sgk_g11_end_batch:
            out.mkdir(parents=True, exist_ok=True)
            items = record_map()
            total = 0
            for chapter in _SGK_G11_END_PROFILES:
                payload = build_sgk_g11_end_candidate(chapter, items)
                total += len(payload["items"])
                (out / ("sgk-g11-" + chapter.lower() + "-tu-kiem-tra-chuong-candidate.json")).write_text(
                    json.dumps(payload, ensure_ascii=False, sort_keys=True, indent=2) + "\n", encoding="utf-8")
            assert total == 166
            print("SGK_G11_END_BATCH_CANDIDATE_NOT_PUBLIC", total)
        if args.sgk_g12_end_batch:
            out.mkdir(parents=True, exist_ok=True)
            items = record_map()
            total = 0
            for chapter in _SGK_G12_END_PROFILES:
                payload = build_sgk_g12_end_candidate(chapter,items)
                total += len(payload["items"])
                (out / ("sgk-g12-" + chapter.lower() + "-tu-kiem-tra-chuong-candidate.json")).write_text(
                    json.dumps(payload, ensure_ascii=False, sort_keys=True, indent=2) + "\n", encoding="utf-8")
            assert total == 98
            print("SGK_G12_END_BATCH_CANDIDATE_NOT_PUBLIC",total)
        if args.sgk_g10_practice_batch:
            out.mkdir(parents=True, exist_ok=True)
            items = record_map()
            total = 0
            for chapter in _SGK_G10_PRACTICE_PROFILES:
                payload = build_sgk_g10_practice_candidate(chapter,items)
                total += len(payload["items"])
                (out / ("sgk-g10-" + chapter.lower() + "-luyen-tap-candidate.json")).write_text(
                    json.dumps(payload, ensure_ascii=False, sort_keys=True, indent=2) + "\n", encoding="utf-8")
            assert total == 197
            print("SGK_G10_PRACTICE_BATCH_CANDIDATE_NOT_PUBLIC",total)
        if args.sgk_g11_practice_batch:
            out.mkdir(parents=True, exist_ok=True)
            items=record_map()
            total=0
            for chapter in _SGK_G11_PRACTICE_PROFILES:
                payload=build_sgk_g11_practice_candidate(chapter,items)
                total+=len(payload["items"])
                (out / ("sgk-g11-"+chapter.lower()+"-luyen-tap-candidate.json")).write_text(
                    json.dumps(payload,ensure_ascii=False,sort_keys=True,indent=2)+"\n",encoding="utf-8")
            assert total==362
            print("SGK_G11_PRACTICE_BATCH_CANDIDATE_NOT_PUBLIC",total)
        if args.sgk_g12_practice_batch:
            out.mkdir(parents=True, exist_ok=True)
            items=record_map()
            total=0
            for chapter in _SGK_G12_PRACTICE_PROFILES:
                payload=build_sgk_g12_practice_candidate(chapter,items)
                total+=len(payload["items"])
                (out / ("sgk-g12-"+chapter.lower()+"-luyen-tap-candidate.json")).write_text(
                    json.dumps(payload,ensure_ascii=False,sort_keys=True,indent=2)+"\n",encoding="utf-8")
            assert total==325
            print("SGK_G12_PRACTICE_BATCH_CANDIDATE_NOT_PUBLIC",total)
        if args.sgk_g12_supplement_stage:
            out.mkdir(parents=True, exist_ok=True)
            items=record_map()
            total=0
            for group in _SGK_G12_SUPPLEMENT_PROFILES:
                for mode in ("practice","selfcheck"):
                    payload=build_sgk_g12_supplement_candidate(group,mode,items)
                    total+=len(payload["items"])
                    (out / ("sgk-g12-supplement-"+group.lower()+"-"+mode+"-candidate.json")).write_text(
                        json.dumps(payload,ensure_ascii=False,sort_keys=True,indent=2)+"\n",encoding="utf-8")
            assert total==70
            print("SGK_G12_SUPPLEMENT_CANDIDATE_NOT_PUBLIC",total)
        if args.sgk_g11_supplement_stage:
            out.mkdir(parents=True, exist_ok=True)
            items=record_map()
            total=0
            for group in _SGK_G11_SUPPLEMENT_PROFILES:
                for mode in ("practice","selfcheck"):
                    payload=build_sgk_g11_supplement_candidate(group,mode,items)
                    total+=len(payload["items"])
                    (out / ("sgk-g11-supplement-"+group.lower()+"-"+mode+"-candidate.json")).write_text(json.dumps(payload,ensure_ascii=False,sort_keys=True,indent=2)+"\n",encoding="utf-8")
            assert total==74
            print("SGK_G11_SUPPLEMENT_CANDIDATE_NOT_PUBLIC",total)
        if args.sgk_g10_first_try_stage:
            out.mkdir(parents=True, exist_ok=True)
            candidates=build_sgk_g10_first_try_candidates()
            for path,payload in candidates.items():
                (out / ("sgk-g10-first-try-"+Path(path).stem+"-candidate.json")).write_text(json.dumps(payload,ensure_ascii=False,sort_keys=True,indent=2)+"\n",encoding="utf-8")
            print("SGK_G10_FIRST_TRY_CANDIDATE_NOT_PUBLIC",sum(len(x["items"]) for x in candidates.values()))
        if args.sgk_g11_first_try_stage:
            out.mkdir(parents=True, exist_ok=True)
            candidates=build_sgk_g11_first_try_candidates()
            for path,payload in candidates.items():
                (out / ("sgk-g11-first-try-"+Path(path).stem+"-candidate.json")).write_text(json.dumps(payload,ensure_ascii=False,sort_keys=True,indent=2)+"\n",encoding="utf-8")
            print("SGK_G11_FIRST_TRY_CANDIDATE_NOT_PUBLIC",sum(len(x["items"]) for x in candidates.values()))
        if args.sgk_g12_first_try_stage:
            out.mkdir(parents=True, exist_ok=True)
            candidates=build_sgk_g12_first_try_candidates()
            for path,payload in candidates.items():
                (out / ("sgk-g12-first-try-"+Path(path).stem+"-candidate.json")).write_text(json.dumps(payload,ensure_ascii=False,sort_keys=True,indent=2)+"\n",encoding="utf-8")
            print("SGK_G12_FIRST_TRY_CANDIDATE_NOT_PUBLIC",sum(len(x["items"]) for x in candidates.values()))
        if args.sgk_written_library_stage:
            out.mkdir(parents=True, exist_ok=True)
            candidates=build_sgk_written_library_candidates()
            for path,payload in candidates.items():
                (out / ("sgk-g"+str(payload["grade"])+"-written-"+Path(path).stem+"-candidate.json")).write_text(json.dumps(payload,ensure_ascii=False,sort_keys=True,indent=2)+"\n",encoding="utf-8")
            print("SGK_WRITTEN_LIBRARY_CANDIDATE_NOT_PUBLIC",sum(len(x["items"]) for x in candidates.values()))
        return
    if args.topic_release:
        assert len(args.topic_release) == len(set(args.topic_release)), "Duplicate selected Topic"
        write_topic_release_candidates(args.topic_release, out)
        return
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
    written_bindings={}
    newly_bound=Counter()
    source_cache={}
    for ref in audit["written_refs"]:
        try:
            if ref["blob"] not in source_cache:
                source_cache[ref["blob"]]=git("cat-file","blob",ref["blob"])
            raw=source_cache[ref["blob"]]
        except subprocess.CalledProcessError:
            written_unresolved.append({"id":ref["id"],"reason":"BLOB_NOT_IN_CHECKOUT","blob":ref["blob"]})
            continue
        matching=[line for line in raw.splitlines() if re.match(r"^#{1,6}\s",line) and ref["id"] in line]
        path=ref["path"]
        if path:
            written_current_paths["exact" if blob_at("HEAD",path)==ref["blob"] else "different_or_missing"]+=1
        else:
            written_current_paths["no_path"]+=1
        binding,error=resolve_written_source(raw,ref["id"])
        if binding:
            written_bindings[ref["id"]]={**binding,"blob":ref["blob"],"path":path}
            written_formats[binding["format"]]+=1
            if len(matching)!=1:
                newly_bound[binding["format"]]+=1
        elif len(matching)==1:
            # Preserve earlier identity evidence, but do not imply a renderable block.
            written_formats["previous_heading_identity_only"]+=1
            written_unresolved.append({"id":ref["id"],**error,"previous_heading_identity":True,"path":path,"blob":ref["blob"]})
        else:
            written_formats["unresolved"]+=1
            written_unresolved.append({"id":ref["id"],**error,"previous_heading_identity":False,"path":path,"blob":ref["blob"]})
    audit["written_source_inventory"]={"formats":dict(written_formats),"paths":dict(written_current_paths),"unresolved":written_unresolved,"bindings":written_bindings,"newly_bound":dict(newly_bound)}
    assert len(written_bindings)+len(written_unresolved)==len(audit["written_refs"])
    print("WRITTEN_BINDING_RESULTS",json.dumps({"bound":len(written_bindings),"newly_bound":dict(newly_bound),"remaining":written_unresolved},ensure_ascii=False))
    print("WRITTEN_INVENTORY",json.dumps({"total":len(audit["written_refs"]),"formats":dict(written_formats),"paths":dict(written_current_paths),"unresolved":len(written_unresolved),"examples":written_unresolved[:12]},ensure_ascii=False))
    audit["source_paths_changed"]=source_changes
    source_field_delta=canonical_projection_delta(items,source_changes,audit["source_deltas"])
    audit["source_field_delta"]=source_field_delta
    print("PUBLIC_FIELD_DELTA_SUMMARY",json.dumps({"total":len(source_field_delta),"status":dict(Counter(d["status"] for d in source_field_delta))},ensure_ascii=False))
    for path in sorted(source_changes):
        rows=[d for d in source_field_delta if d["path"]==path]
        print("PUBLIC_FIELD_DELTA_PATH",path,json.dumps({"status":dict(Counter(d["status"] for d in rows)),"changed":[{"id":d["id"],"status":d["status"],"fields":list(d.get("fields",{}))} for d in rows if not d["status"].endswith("IDENTICAL")]},ensure_ascii=False))
    audit["totals"]=dict(totals)
    pilot=build_cd01_projection()
    out.mkdir(parents=True,exist_ok=True)
    (out/"cd01-adapter-candidate.json").write_text(json.dumps(pilot,ensure_ascii=False,sort_keys=True,indent=2)+"\n",encoding="utf-8")
    print("CD01_ADAPTER_PROJECTION",json.dumps({"items":len(pilot["items"]),"practice":len(pilot["placements"]["TOPIC:CD01:PRACTICE"]),"selfcheck":11,"sha256":digest(pilot)},ensure_ascii=False))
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
