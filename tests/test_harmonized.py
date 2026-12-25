from playwright.sync_api import sync_playwright
from pathlib import Path
import json, os, tempfile
base=os.environ.get('PORTFOLIO_TEST_URL','http://localhost:8000')
artifact_dir=Path(os.environ.get('PORTFOLIO_QA_DIR',tempfile.mkdtemp(prefix='portfolio-qa-')));artifact_dir.mkdir(parents=True,exist_ok=True)
paths=['/','/en/','/projets/01-surveillance-transactions/','/projets/02-risque-credit/','/projets/03-agences-clientele/','/projets/04-stocks-commerce/','/projets/05-analyse-bancaire-excel/','/projets/06-powerbi/','/projets/07-budget-public/','/projets/08-observatoire-rdc/','/projets/08-observatoire-rdc/en.html']
results=[]
with sync_playwright() as p:
 for width in [1440,390,320]:
  opts={'args':['--no-sandbox','--disable-dev-shm-usage']}
  if os.environ.get('CHROMIUM_PATH'):opts['executable_path']=os.environ['CHROMIUM_PATH'];opts['args']+=['--single-process','--no-zygote']
  b=p.chromium.launch(**opts)
  ctx=b.new_context(viewport={'width':width,'height':900},accept_downloads=True)
  # Preserve the original external Power BI URL; block iframe network during local UI tests.
  ctx.route('https://app.powerbi.com/**',lambda route:route.abort())
  page=ctx.new_page(); errors=[];failed=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.on('response',lambda r:failed.append(r.url) if r.url.startswith(base) and r.status>=400 else None)
  for route in paths:
   page.goto(base+route,wait_until='domcontentloaded')
   assert page.locator('header.studio-nav').count()==1 and page.locator('footer.footer-studio').count()==1,route
   assert page.locator('#studio-theme').count()==1
   # Theme should transition and persist across all page types.
   old=page.locator('html').get_attribute('data-theme')
   page.click('#studio-theme')
   new=page.locator('html').get_attribute('data-theme');assert new!=old
   assert page.evaluate("localStorage.getItem('asiani-color-theme')")==new
   if width<=390:
    page.click('#studio-menu');assert page.locator('#studio-menu').get_attribute('aria-expanded')=='true'
    assert page.locator('#studio-navlist').is_visible()
    page.keyboard.press('Escape');assert page.locator('#studio-menu').get_attribute('aria-expanded')=='false'
   if '/projets/' in route:
    assert page.locator('.case-pagination').count()==1
    page.locator('.case-nav-all').evaluate("el=>el.href.includes('#etudes')") or (_ for _ in ()).throw(AssertionError(route))
   if '05-analyse-bancaire' in route:
    page.wait_for_function("document.querySelectorAll('#agency-picker option').length>1")
    page.select_option('#metric-mode','transactions')
    page.select_option('#agency-picker',index=1)
    assert page.locator('#agency-accounts').inner_text()!='—'
   if '06-powerbi' in route:assert 'app.powerbi.com/view?r=' in page.locator('iframe').get_attribute('src')
   if '08-observatoire' in route:
    page.wait_for_function("document.querySelector('#obs-start').options.length===10",timeout=15000)
    page.select_option('#obs-indicator','electricity')
    assert '22' in page.locator('#obs-latest').inner_text()
    switch=page.locator('.nav-actions a').get_attribute('href');assert switch in ['en.html','index.html'],switch
   if page.locator('#sql-preset').count():
    page.wait_for_function("document.querySelector('.sql-status')?.classList.contains('is-ready')",timeout=15000)
    page.select_option('#sql-preset','0')
    assert not page.locator('#sql-feedback').evaluate("el=>el.classList.contains('is-error')")
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(route,width,page.evaluate('document.documentElement.scrollWidth'))
   results.append({'page':route,'width':width,'shell':'pass','theme':'pass','responsive':'pass'})
   if route in [paths[2],paths[6],paths[7],paths[8],paths[9]] and width in [1440,390]:
    page.evaluate('window.scrollTo(0,0)'); page.screenshot(path=str(artifact_dir / ('detail-'+str(width)+'-'+route.split('/')[2]+'.png')))
  assert not errors,errors
  assert not failed,failed
  b.close()
(artifact_dir/'detail-validation.json').write_text(json.dumps(results,indent=2)); print('PASS',len(results),'page/viewport checks')
