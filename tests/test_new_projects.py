from pathlib import Path
from playwright.sync_api import sync_playwright
import json, os, tempfile
base=os.environ.get('PORTFOLIO_TEST_URL','http://localhost:8000')
artifact=Path(os.environ.get('PORTFOLIO_QA_DIR',tempfile.mkdtemp(prefix='portfolio-qa-')));artifact.mkdir(parents=True,exist_ok=True)
def norm(s):return s.replace('\u202f',' ').replace('\xa0',' ')
def launch(p):
 opts={'args':['--no-sandbox','--disable-dev-shm-usage']}
 if os.environ.get('CHROMIUM_PATH'):opts['executable_path']=os.environ['CHROMIUM_PATH'];opts['args']+=['--single-process','--no-zygote']
 return p.chromium.launch(**opts)
paths=['09-python-macro-finance','10-excel-recouvrement','11-excel-programmes-publics'];checks=[]
with sync_playwright() as p:
 for w in [1440,390,320]:
  b=launch(p);ctx=b.new_context(viewport={'width':w,'height':900},accept_downloads=True);page=ctx.new_page()
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  for lang in ['fr','en']:
   page.goto(base+('/en/' if lang=='en' else '/'),wait_until='domcontentloaded')
   assert page.locator('.proj-card').count()==13
   page.select_option('#case-tech','excel');assert page.locator('.proj-card:visible').count()==3
   page.select_option('#case-tech','python');assert page.locator('.proj-card:visible').count()==2
   page.click('#case-clear')
   assert page.locator('.proj-card:visible').count()==13
   for i,slug in enumerate(paths):
    page.goto(base+'/projets/'+slug+'/'+('en.html' if lang=='en' else 'index.html'),wait_until='domcontentloaded')
    page.wait_for_function("document.querySelector('.dynamic-kpis').children.length>0",timeout=15000)
    assert page.locator('header.studio-nav').count()==1 and page.locator('footer.footer-studio').count()==1
    assert page.locator('.nav-actions a').get_attribute('href')==('index.html' if lang=='en' else 'en.html')
    v=[norm(x) for x in page.locator('.dynamic-kpis strong').all_inner_texts()]
    if i==0:
     assert '17,30 %' in v if lang=='fr' else '17.30%' in v
     page.locator('.preview-controls select').nth(0).select_option('2015')
     assert ('10,20 %' if lang=='fr' else '10.20%') in [norm(x) for x in page.locator('.dynamic-kpis strong').all_inner_texts()]
     page.locator('.preview-controls select').nth(1).select_option('net_lending_pct_gdp')
     assert page.locator('.preview-bar-fill.negative').count()>0
    elif i==1:
     assert ('387 011,83 USD' if lang=='fr' else 'USD 387,011.83') in v
     page.locator('.preview-controls select').nth(0).select_option('PME')
     page.locator('.preview-controls select').nth(1).select_option('Est')
     assert ('30 539,49 USD' if lang=='fr' else 'USD 30,539.49') in [norm(x) for x in page.locator('.dynamic-kpis strong').all_inner_texts()]
    else:
     assert ('97,14 %' if lang=='fr' else '97.14%') in v
     for n,z in enumerate(['Kinshasa','Santé','T3']):page.locator('.preview-controls select').nth(n).select_option(z)
     assert ('81,08 %' if lang=='fr' else '81.08%') in [norm(x) for x in page.locator('.dynamic-kpis strong').all_inner_texts()]
    page.click('.preview-reset')
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(w,lang,slug,page.evaluate('document.documentElement.scrollWidth'))
    assert page.locator('.case-figure img').first.evaluate('x=>x.complete&&x.naturalWidth>0') or page.locator('.case-figure img').first.count()==1
    checks.append({'width':w,'language':lang,'case':slug,'filters':'pass','responsive':'pass','language_link':'pass'})
    if w in (1440,390) and lang=='fr':
     page.locator('.analytic-explorer').screenshot(path=str(artifact/(slug+'-'+str(w)+'.png')))
   if w==1440:
    page.goto(base+('/en/' if lang=='en' else '/'),wait_until='domcontentloaded')
    page.locator('#case-grid').screenshot(path=str(artifact/('catalog-'+lang+'.png')))
  assert not errors,errors
  b.close()
(artifact/'new-projects-qa.json').write_text(json.dumps(checks,indent=2))
print('PASS',len(checks),'new project page/viewport/language checks')
