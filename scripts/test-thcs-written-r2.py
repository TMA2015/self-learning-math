"""Exact R2 source and shared Written projection checks, with real browser actions."""
import hashlib,json,re,subprocess,sys
from pathlib import Path
from decimal import Decimal
from collections import defaultdict
ROOT=Path(__file__).resolve().parents[1]
A=json.loads((ROOT/'scripts/thcs-written-r2-approved.json').read_text())
BANK='docs/assets/data/written-exercises/written-exercise-library-v1.json'
data=json.loads((ROOT/BANK).read_text())
byid={q['exercise_id']:q for q in data['exercises']}
entries=A['entries'];new={e['id'] for e in entries}
romans='i ii iii iv v vi vii viii ix x'.split()
slugs={d.name[:2]:d.name for d in (ROOT/'docs/kien-thuc').glob('[0-9]*') if d.is_dir()}
def sha(p):return hashlib.sha256((ROOT/p).read_bytes()).hexdigest()
def digest(q):return hashlib.sha256(json.dumps(q,sort_keys=True,ensure_ascii=False,separators=(',',':')).encode()).hexdigest()
def source():
    assert len(new)==len(entries)==14 and set(A['hold'])=={'B15','B16'} and set(e['ref'] for e in entries)|set(A['hold'])=={'B%02d'%i for i in range(1,17)}
    assert not set(e['ref'] for e in entries)&set(A['hold'])
    for name in ('source','review','handoff'):assert sha(A[name])==A[name+'_sha256'],name
    delta=A['b07_delta']
    for name in ('source','review'):assert sha(delta[name])==delta[name+'_sha256'],name
    assert sum(e['operation']=='NEW_CONTENT' for e in entries)==12 and sum(e['operation']=='REUSE_HISTORICAL' for e in entries)==2
    prior=json.loads(subprocess.check_output(['git','show',A['baseline']+':'+BANK],cwd=ROOT))
    assert data['exercises'][:len(prior['exercises'])]==prior['exercises']
    assert len(prior['exercises'])==87 and set(byid)-{q['exercise_id'] for q in prior['exercises']}==new
    assert {k:v for k,v in data.items() if k not in ('exercises','published_scope')}=={k:v for k,v in prior.items() if k not in ('exercises','published_scope')}
    before=prior['published_scope'];after=data['published_scope']
    assert after['batches'][:-1]==before['batches'] and after['exercise_count']==87+len(new)
    assert after['batches'][-1]['count']==len(new) and after['batches'][-1]['packet_id']=='SLM-THCS-WRITTEN-SUPPLEMENT-R2'
    assert data['auto_readiness_credit'] is False and data['self_marking_only'] is True
    original=(ROOT/A['source']).read_text()
    pieces=dict(re.findall(r'^### (B\d\d) · [^\n]+\n([\s\S]*?)(?=^### B\d\d ·|^## |\Z)',original,re.M))
    norm=lambda s:re.sub(r'\s+',' ',s).strip()
    for e in entries:
        q=byid[e['id']];assert digest(q)==e['record_sha256'],e['id']
        assert q['exercise_kind']=='standard' and not q['auto_readiness_credit'] and not q['gates_core']
        assert q['topic_id']==e['topics'][0] and q['related_topic_ids']==e['topics'][1:]
        assert q['kntt_placements']==[dict(grade=e['grade'],chapter=e['chapter'],lesson='Bài '+', '.join(map(str,e['lesson_refs'])))]
        receipt=delta if e['ref']=='B07' else A
        assert q['academic_review']['candidate_sha256']==receipt['source_sha256'] and q['academic_review']['receipt_sha256']==receipt['review_sha256']
        sec=(ROOT/delta['source']).read_text().split('### B07 ·',1)[1].split('## Yêu cầu phản biện độc lập',1)[0] if e['ref']=='B07' else pieces[e['ref']]
        for text in (q['problem_markdown'],q['answer_markdown'],q['full_solution_markdown'],*q['hint_steps'],*q['common_mistakes'],q['rubric_notes_markdown'],*(r['criterion'] for r in q['rubric'])):assert norm(text) in norm(sec),(e['ref'],text[:50])
        assert sum(Decimal(str(r['points'])) for r in q['rubric'])==Decimal(str(q['rubric_total']))
        for r in q['rubric']:
            lines=[line for line in sec.splitlines() if line.startswith('|') and norm(r['criterion']) in norm(line)]
            assert len(lines)==1,(e['ref'],r['criterion'])
            last=lines[0].strip().strip('|').rsplit('|',1)[-1].strip()
            assert Decimal(last.replace(',','.'))==Decimal(str(r['points'])),(e['ref'],r)
    # Reject a duplicate stem in the reviewed ordinary bank and preserve the anchor.
    b07=byid['WX09-SYS-012'];assert b07['problem_markdown']!=byid['WX09-SYS-009']['problem_markdown']
    assert sum(norm(q['problem_markdown'])==norm(b07['problem_markdown']) for q in byid.values())==1
    for f,h in A['figures'].items():assert sha(f)==h
    assert byid['WX09-SYS-009']==next(x for x in prior['exercises'] if x['exercise_id']=='WX09-SYS-009')
    print('PASS R2 exact reviewed source/receipt, append-only old 87 WX, exact records, rubric and geometry:',len(new), 'new runtime IDs; HOLD:',','.join(A['hold']))
def embedded(route,tag):
    p=ROOT/'site'/route/'index.html'
    html=p.read_text();m=re.search(r'<script type="application/json" id="'+tag+r'">([\s\S]*?)</script>',html)
    assert m,(route,tag)
    return json.loads(m[1])
def artifact():
    assert (ROOT/'site'/BANK.removeprefix('docs/')).read_bytes()==(ROOT/BANK).read_bytes()
    cats=embedded('luyen-tap/tu-luan','slm-r3-library-projection')
    assert cats==embedded('luyen-tap/bai-mau-tieu-bieu','slm-r3-library-projection')
    groups=cats['groups']
    destinations=defaultdict(list)
    for g in groups:
        for q in g['items']:
            if q['id'] in new:destinations[q['id']].append((g['kind'],g['number'],q))
    for e in entries:
        ident=e['id'];actual=destinations[ident]
        expected={('SGK · Toán '+str(e['grade']),romans[e['chapter']-1].upper()),*(('Chuyên đề',t[2:]) for t in e['topics'])}
        assert {(k,n) for k,n,q in actual}==expected and len(actual)==len(expected),(ident,actual)
        q=actual[0][2];assert all(row==q for k,n,row in actual) and q['origin']=='legacy' and q['role']=='written' and not q['model']
        assert q['primaryTopic']==e['topics'][0][2:] and q['relatedTopics']==[t[2:] for t in e['topics'][1:]]
        for k,n,row in actual:
            if k=='Chuyên đề':
                bank=embedded('kien-thuc/'+slugs[n]+'/tu-luan','slm-r3-lower-topic-projection')
            else:
                bank=embedded(f'hoc-theo-lop/lop-{e["grade"]}/chuong-{romans[e["chapter"]-1]}/tu-luan','slm-r3-lower-chapter-projection')
            assert [x for x in bank['items'] if x['id']==ident]==[q],(ident,k,n)
    # Preserve every published library row and navigation membership; compare against
    # immutable pre-R2 deployment, not candidate's own expected values.
    old='3a0dbb88b230558b72b3cfc08c031990d4348403'
    raw=subprocess.check_output(['git','show',old+':luyen-tap/tu-luan/index.html'],cwd=ROOT,text=True)
    pre=json.loads(re.search(r'<script type="application/json" id="slm-r3-library-projection">([\s\S]*?)</script>',raw)[1])
    after={**cats,'groups':[{**g,'items':[r for r in g['items'] if r['id'] not in new]} for g in groups]}
    assert pre==after,'Historical library identity/placement changed'
    for f,h in A['figures'].items():assert hashlib.sha256((ROOT/'site'/f.removeprefix('docs/')).read_bytes()).hexdigest()==h
    print('PASS R2 artifact exact',len(new),'ordinary Written IDs, every SGK/CD placement; 294 original records and placement lists unchanged')
def browser(engine):
    from playwright.sync_api import sync_playwright
    import os
    base='http://127.0.0.1:8765/'
    with sync_playwright() as pw:
        b=getattr(pw,engine).launch(headless=True,**({'args':['--no-sandbox']} if engine=='chromium' else {}))
        # Full ID coverage at desktop; narrow/tablet cover math, both figure
        # types, decimal rubric and linked role. Existing full UI gate also runs.
        for width in (390,820,1440):
            ctx=b.new_context(viewport={'width':width,'height':920})
            def route(r):
                url=r.request.url
                if url.startswith(base):return r.continue_()
                # use pinned MathJax from CI installation; no network needed.
                if '/npm/mathjax@' in url and '/es5/' in url:
                    f=ROOT/'node_modules/mathjax/es5'/url.split('/es5/',1)[1].split('?',1)[0]
                    if f.is_file():return r.fulfill(path=str(f))
                return r.abort()
            ctx.route('**/*',route)
            page=ctx.new_page()
            selected=entries if width==1440 else [e for e in entries if e['ref'] in ('B03','B04','B05','B07','B10','B13')]
            for e in selected:
                ident=e['id'];topic=e['topics'][0][2:];q=byid[ident]
                url=base+'kien-thuc/'+slugs[topic]+'/tu-luan/'
                assert page.goto(url,wait_until='domcontentloaded').ok
                grid=page.locator('[data-slm-lower-topic-written][data-ready="1"]')
                grid.locator(f'[data-slm-library-item="{ident}"]').click(timeout=20000)
                d=page.locator(f'dialog[open][data-slm-lower-item-modal="{ident}"]')
                card=d.locator(f'[data-thpt-canonical-item="{ident}"]');card.wait_for(timeout=20000)
                stem=card.locator('[data-slm-tutor-public-stem]');assert stem.is_visible()
                if re.search(r'\\[([]',q['problem_markdown']):stem.locator('mjx-container').first.wait_for(timeout=25000)
                state=page.evaluate('JSON.stringify(localStorage)')
                solution=card.locator('[data-help-panel="solution"]');assert not solution.is_visible()
                if q.get('figure_uri'):
                    img=card.locator('.written-exercise-problem img');img.wait_for();assert img.evaluate('(n)=>n.decode().then(()=>n.naturalWidth>0)')
                if q.get('solution_figure_uri'):assert not card.locator('.written-exercise-problem img').count()
                card.locator('[data-help-target="hints"]').click();assert card.locator('[data-help-panel="hints"]').is_visible()
                card.locator('[data-help-target="solution"]').click();assert solution.is_visible()
                assert solution.get_by_text('Đáp án',exact=True).is_visible()
                if q.get('solution_figure_uri'):
                    img=solution.locator('img');img.wait_for();assert img.evaluate('(n)=>n.decode().then(()=>n.naturalWidth>0)')
                card.locator('[data-help-target="rubric"]').click();rubric=card.locator('[data-help-panel="rubric"]')
                assert rubric.is_visible() and rubric.locator('tbody tr').count()==len(q['rubric'])
                assert rubric.locator('tbody tr td:last-child').all_text_contents()==[str(v['points']).removesuffix('.0') for v in q['rubric']]
                card.locator('[data-help-target="mistakes"]').click();assert card.locator('[data-help-panel="mistakes"]').is_visible()
                assert page.evaluate('JSON.stringify(localStorage)')==state,'Written must not record automatically'
                assert not card.locator('button[data-thpt-submit],input[type="radio"]').count()
                assert card.locator('[data-help-target]').count()==4
                d.locator('[data-thpt-modal-close]').click();d.wait_for(state='hidden')
            # One path from SGK and all three secondary CĐ placements on each engine.
            for e in [e for e in entries if e['topics'][1:]]:
                ident=e['id'];secondary=e['topics'][1][2:]
                for origin in [base+'kien-thuc/'+slugs[secondary]+'/tu-luan/',base+f'hoc-theo-lop/lop-{e["grade"]}/chuong-{romans[e["chapter"]-1]}/tu-luan/']:
                    assert page.goto(origin,wait_until='domcontentloaded').ok
                    page.locator(f'[data-slm-written-uniform] [data-slm-library-item="{ident}"]').click(timeout=20000)
                    modal=page.locator(f'dialog[open][data-slm-lower-item-modal="{ident}"]')
                    modal.locator(f'[data-thpt-canonical-item="{ident}"]').wait_for(timeout=20000)
                    modal.locator('[data-thpt-modal-close]').click()
                    page.wait_for_url(origin,timeout=15000)
            ctx.close()
            print('PASS R2',engine,width,'px',len(selected),'exact Written modals, figures, rubric, cross-path return and no learner writes',flush=True)
        b.close()
if __name__=='__main__':
    {'source':source,'build':artifact,'chromium':lambda:browser('chromium'),'webkit':lambda:browser('webkit')}[sys.argv[1]]()
