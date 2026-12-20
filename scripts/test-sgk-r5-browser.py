# R5 regression against the assembled SGK product, not the offline model.
import sys,json,re,collections
from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlparse
engine=sys.argv[1] if len(sys.argv)>1 else 'chromium'
url='http://127.0.0.1:8765/'
payloads=[json.loads(p.read_text()) for p in sorted(Path(sys.argv[2]).glob('sgk-g1*-r5-*-candidate.json'))]
assert len(payloads)==12
with sync_playwright() as pw:
 b=getattr(pw,engine).launch()
 ctx=b.new_context(viewport={'width':390,'height':850})
 def serve(r):
  u=r.request.url
  if 'cdn.jsdelivr.net/npm/mathjax' in u:
   asset=Path('node_modules/mathjax/es5').resolve()/urlparse(u).path.split('/es5/',1)[1]
   if asset.is_file():return r.fulfill(path=str(asset))
  r.abort() if not u.startswith(url) else r.continue_()
 ctx.route('**/*',serve)
 page=ctx.new_page();page.set_default_timeout(18000)
 errs=[];page.on('pageerror',lambda err:errs.append(str(err)))
 def receipt():
  return page.evaluate("""()=>Object.values(JSON.parse(localStorage.getItem(window.RoadmapLearnerEvidence.storageKey)||'{}').thpt_submission_receipts||{})""")
 def pick(q,row):
  for answer in row['interaction']['correct_option_ids']:
   q.locator(f'label:has(input[value="{answer}"])').click()
 counts=collections.Counter();figures=set()
 for doc in payloads:
  route=doc['source_route'].removeprefix('docs/').removesuffix('.md');assert page.goto(url+route+'/',wait_until='domcontentloaded').ok
  doc_on_page=page.locator('#slm-sgk-public-bank').evaluate('n=>JSON.parse(n.textContent)')
  assert doc_on_page==dict(doc,status='SGK_PUBLIC_BANK')
  assert page.locator('body[data-slm-canonical-bank-state=ready]').count()==1
  page.locator('article[data-sgk-bank-ready="1"]').wait_for(state='attached')
  ordered=page.locator('[data-slm-chapter-group]').evaluate_all("ns=>ns.map(n=>n.dataset.slmChapterGroup)")
  by_gr={c.rsplit(':',2)[1]:c for c in doc['groups']}
  assert set(ordered)==set(by_gr) and len(ordered)==len(by_gr)
  testing=next(iter(by_gr.values())).endswith(':SELF_CHECK')
  for group in ordered:
   before=len(receipt()); c=by_gr[group]; ids=doc['groups'][c]
   trigger=page.locator(f'[data-slm-chapter-group="{group}"]');trigger.click()
   if testing:
    end=page.locator('[data-slm-r3-end]:visible')
    assert end.count()==1,(route,group,"only one active group")
    submit=end.get_by_role('button',name='Nộp bài',exact=True)
    submit.click()
    assert end.locator('[data-cd01-bank-review]').count()==0 and len(receipt())==before,(route,group,'empty safety')
   else:
    modal=page.locator('dialog[open][data-sgk-bank-dialog]');modal.wait_for()
   for n,i in enumerate(ids,1):
    if testing:
     if n>1:end.get_by_role('button',name=f'Đến câu {n}',exact=True).click()
     card=end.locator('[data-slm-r3-end-question]')
    else:
     if n>1:modal.get_by_role('button',name='Bài tiếp →',exact=True).click()
     card=modal.locator('[data-thpt-canonical-item]')
    assert card.get_attribute('data-thpt-canonical-item')==i,(route,group,n,i)
    q=doc['items'].get(i)
    if q:
     assert card.locator('input').count()==len(q['options']),i
     if testing or n==1:
      pick(card,q)
      if not testing:
       card.get_by_role('button',name='Nộp đáp án',exact=True).click()
       card.get_by_text('Đúng!',exact=True).wait_for()
       assert receipt()[-1]['items'][0]['id']==i
    else:
     q=doc['written_records'][i]
     if testing:card.locator('textarea').fill('Bản nháp QA cục bộ')
     elif '[R5-FIGURE:' in q['worked_solution']:
      disclosure=card.locator('details[data-cd01-disclosure="solution"]')
      disclosure.locator('summary').click()
      for asset in re.findall(r'\[R5-FIGURE:(r5-[0-9a-f]{20})\]',q['worked_solution']):
       image=card.locator(f'img[src$="{doc["figures"][asset]["file"]}"]')
       image.scroll_into_view_if_needed();assert image.evaluate('e=>e.decode().then(()=>e.naturalWidth>0)'),i
       figures.add(asset)
    if testing:assert end.locator('[data-cd01-bank-review]').count()==0,i
    counts['selfcheck' if testing else 'practice']+=1
   if testing:
    assert len(receipt())==before,(route,group,'premature persistence')
    submit.click()
    scored=[i for i in ids if i in doc['items']]
    end.get_by_text(f'Kết quả: {len(scored)}/{len(scored)} câu đúng (100%).',exact=True).wait_for()
    assert len(receipt())==before+1 and [i['id'] for i in receipt()[-1]['items']]==scored
    assert page.locator('[data-floating-ai]').count()==0, (route,group,'protected Tutor')
    assert 'Bản nháp QA cục bộ' not in json.dumps(receipt(),ensure_ascii=False)
   else:
    modal.get_by_role('button',name='Đóng bài luyện tập',exact=True).click()
    assert trigger.evaluate('e=>e===document.activeElement')
  assert not errs,(route,errs)
  print('PASS',engine,route,len(ordered),dict(counts),flush=True)
 assert counts=={'practice':155,'selfcheck':111} and len(figures)==8,(counts,figures)
 print('PASS',engine,'all 266 and eight new solution figures',flush=True)


root="http://127.0.0.1:8765/thpt-preview/sgk/"
routes=['lop-10/bo-sung','lop-10/on-tap-cuoi-nam','lop-11/bo-sung','lop-11/bo-sung/on-tap-cuoi-nam','lop-12/bo-sung','lop-12/on-tap-cuoi-nam']
tabs=['Khám phá kiến thức','Kiến thức SGK','Ví dụ','Lỗi thường gặp']
stems=[4,9,4,10,5,6]
exercise_order=[(10,'R5_EXP'),(10,'R5_YEAR'),(11,'R5_EXP'),(11,'R5_YEAR'),(12,'R5_EXP'),(12,'R5_YEAR')]
with sync_playwright() as pw:
 b=getattr(pw,engine).launch()
 for width in (390,820,1440):
  ctx=b.new_context(viewport={'width':width,'height':910})
  def serve(r):
   u=r.request.url
   if 'cdn.jsdelivr.net/npm/mathjax' in u:
    path=urlparse(u).path.split('/es5/',1)[1]; asset=Path('node_modules/mathjax/es5').resolve()/path
    if asset.is_file():return r.fulfill(path=str(asset))
   r.abort() if not u.startswith('http://127.0.0.1:8765/') else r.continue_()
  ctx.route('**/*',serve)
  page=ctx.new_page();page.set_default_timeout(18000)
  total_figures=0
  for route,mistakes,profile in zip(routes,stems,exercise_order):
   go=page.goto(root+route+'/',wait_until='domcontentloaded'); assert go.ok,route
   actions=page.locator('article .thpt-r4-lesson-tabs a')
   assert actions.all_text_contents()==["Luyện tập","Tự kiểm tra cuối chương"],route
   hrefs=actions.evaluate_all("ns=>ns.map(n=>n.href)")
   expected=[url+d['source_route'][5:-3]+'/' for d in payloads if (d['grade'],d['chapter'])==profile]
   assert hrefs==expected, (route,hrefs,expected)
   card=page.locator('article [data-slm-r3-catalog-card]');assert card.count()==1
   assert page.locator('article .thpt-r4-lesson-tabs').evaluate("(n)=>Boolean(n.compareDocumentPosition(n.nextElementSibling)&4)")
   card.click()
   page.wait_for_url('**/'+('kien-thuc' if route=='lop-10/on-tap-cuoi-nam' else 'tram-on-tap' if route=='lop-12/on-tap-cuoi-nam' else 'ly-thuyet')+'/')
   article=page.locator('article.md-typeset')
   rail=article.locator('[data-slm-r3-sgk-tabs] .tabbed-labels label')
   rail.first.wait_for()
   assert rail.all_text_contents()==tabs,route
   assert rail.first.evaluate("(n)=>Math.round(n.getBoundingClientRect().height)") == 42,route
   blocks=article.locator('.tabbed-block')
   assert blocks.count()==4
   figure_count=0
   for j in range(4):
    rail.nth(j).click()
    assert blocks.nth(j).is_visible(),(route,j)
    for img in blocks.nth(j).locator('img').all():
     img.scroll_into_view_if_needed()
     assert img.evaluate("n=>n.decode().then(()=>{const f=n.closest('figure');const fits=n.getBoundingClientRect().width<=document.documentElement.clientWidth;return Boolean(n.naturalWidth&&n.alt&&(fits||f&&f.clientWidth<=document.documentElement.clientWidth&&getComputedStyle(f).overflowX==='auto'&&f.scrollWidth>f.clientWidth))})"),(route,j)
     figure_count+=1
   err=blocks.nth(3).locator('details')
   assert err.count()==mistakes and not blocks.nth(3).locator('details[open]').count(),route
   err.first.locator('summary').click()
   assert err.first.get_attribute('open') is not None
   rail.nth(1).click()
   page.wait_for_function("document.querySelector('article .tabbed-block:nth-child(2) mjx-container')")
   assert not article.locator('mjx-merror').count(),route
   toc=page.locator('.md-sidebar--secondary a[href^="#"]').all()
   assert len(toc)>4,(route,len(toc))
   href=blocks.nth(2).locator('h3[id]').first.get_attribute('id')
   page.locator('a[href="#'+href+'"]').last.evaluate("n=>n.click()")
   blocks.nth(2).wait_for()
   total_figures+=figure_count
   print('PASS',width,route,'tabs, figures',figure_count,'closed mistakes',mistakes,'TOC',len(toc),flush=True)
  assert total_figures==25, (width,total_figures)
  if width==390:
   old='lop-11/bo-sung/luyen-tap-on-tap-cuoi-nam/#thpt-g11-yr-trig-w01'
   page.goto(root+old,wait_until='domcontentloaded')
   page.wait_for_url('**/on-tap-cuoi-nam/ly-thuyet/#THPT-G11-YR-TRIG-W01')
   assert page.locator('[id="THPT-G11-YR-TRIG-W01"]').is_visible()
  ctx.close()
 b.close()

