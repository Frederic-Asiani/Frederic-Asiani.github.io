from playwright.sync_api import sync_playwright
from pathlib import Path
import json, re, fitz, os, tempfile
base=os.environ.get('PORTFOLIO_TEST_URL','http://localhost:8000')
artifact_dir=Path(os.environ.get('PORTFOLIO_QA_DIR',tempfile.mkdtemp(prefix='portfolio-qa-')))
report=[]
def launch(p):
 opts={'args':['--no-sandbox','--disable-dev-shm-usage']}
 if os.environ.get('CHROMIUM_PATH'): opts['executable_path']=os.environ['CHROMIUM_PATH'];opts['args']+=['--single-process','--no-zygote']
 return p.chromium.launch(**opts)
def amount(t):return t.replace('\u202f',' ').replace('\xa0',' ')
with sync_playwright() as p:
 for width,height in [(1440,1000),(1024,900),(390,844),(320,740)]:
  b=launch(p);context=b.new_context(viewport={'width':width,'height':height},accept_downloads=True);page=context.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto(base+'/',wait_until='domcontentloaded');page.wait_for_function("document.querySelector('#obs-start')?.options.length===10",timeout=15000)
  assert page.locator('.proj-card:visible').count()==10
  assert amount(page.locator('#obs-latest').inner_text())=='6,10 %'
  page.select_option('#obs-indicator','electricity');assert amount(page.locator('#obs-latest').inner_text())=='22,5 %'
  assert amount(page.locator('#obs-change').inner_text())=='+5,9 points'
  page.select_option('#obs-start','2020');page.select_option('#obs-end','2022');assert page.locator('#obs-count').inner_text()=='3'
  assert amount(page.locator('#obs-latest').inner_text())=='21,5 %'
  with page.expect_download() as d:page.click('#obs-export')
  s=Path(d.value.path()).read_text();assert s.splitlines()==['year,electricity','2020,20.1','2021,20.8','2022,21.5']
  page.select_option('#obs-start','2015');page.select_option('#obs-end','2024');page.select_option('#obs-indicator','gdp_pc');assert amount(page.locator('#obs-change').inner_text())=='+11,76 %'
  page.select_option('#obs-indicator','gdp_growth')
  page.click('[data-case-filter="policy"]');assert page.locator('.proj-card:visible').count()==2
  page.select_option('#case-tech','python');assert page.locator('.proj-card:visible').count()==1
  page.click('#case-clear');assert page.locator('.proj-card:visible').count()==10
  page.fill('#case-search','crédit');assert page.locator('.proj-card:visible').count()==1
  page.click('#case-clear')
  page.select_option('#lab-first','DEBIT');page.select_option('#lab-second','300');assert [amount(x) for x in page.locator('.lab-kpi strong').all_inner_texts()]==['0 USD','770 USD','-770 USD']
  assert page.locator('#lab-table tbody tr').count()==2
  page.click('#lab-budget-tab');assert [amount(x) for x in page.locator('.lab-kpi strong').all_inner_texts()]==['98 000 USD','94 300 USD','96,2 %']
  page.click('#lab-finance-tab')
  page.fill('#research-search','VAR');assert page.locator('.research-list a:visible').count()==1;page.fill('#research-search','')
  if width<=390:
   page.evaluate('window.scrollTo(0,0)');page.locator('#studio-menu').click();assert page.locator('#studio-menu').get_attribute('aria-expanded')=='true';page.keyboard.press('Escape')
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(width,page.evaluate('document.documentElement.scrollWidth'))
  if width in [1440,390]:
   page.evaluate('window.scrollTo(0,0)');page.screenshot(path=str(artifact_dir / f'studio-{width}-home.png'))
   page.locator('#etudes').screenshot(path=str(artifact_dir / f'studio-{width}-projects.png'))
   page.locator('#observatoire').screenshot(path=str(artifact_dir / f'studio-{width}-observatory.png'))
  page.locator('#studio-theme').click();assert page.locator('html').get_attribute('data-theme')=='light'
  if width==1440:
   page.evaluate('window.scrollTo(0,0)');page.screenshot(path=str(artifact_dir / 'studio-light-home.png'))
  assert not errors,errors
  report.append({'viewport':width,'catalog_search_filters':'pass','official_wdi_controls_export':'pass','cash_and_budget_lab':'pass','theme':'pass','research_search':'pass','horizontal_overflow':False,'errors':errors})
  b.close()
 b=launch(p);page=b.new_page(viewport={'width':1280,'height':900});page.goto(base+'/en/',wait_until='domcontentloaded');page.wait_for_function("document.querySelector('#obs-start')?.options.length===10")
 assert amount(page.locator('#obs-latest').inner_text())=='6.10 %';assert page.locator('.proj-card').count()==10;assert page.locator('.research-list a').count()==8
 page.select_option('#obs-indicator','gdp_pc');assert amount(page.locator('#obs-change').inner_text())=='+11.76 %'
 report.append({'english_full_portfolio':'pass'})
 for f in ['index.html','en.html']:
  page.goto(base+'/projets/08-observatoire-rdc/'+f,wait_until='domcontentloaded');page.wait_for_function("document.querySelector('#obs-start')?.options.length===10")
  assert page.locator('#obs-table tbody tr').count()==10
 report.append({'observatory_standalone_fr_en':'pass'})
 for case in ['01-surveillance-transactions','02-risque-credit','03-agences-clientele','04-stocks-commerce','07-budget-public']:
  page.goto(base+'/projets/'+case+'/index.html',wait_until='domcontentloaded');page.wait_for_function("document.querySelector('.sql-status')?.classList.contains('is-ready')",timeout=15000)
  assert page.locator('#sql-preset option').count()==6
  for n in range(6):
   page.select_option('#sql-preset',str(n));assert not page.locator('#sql-feedback').evaluate("el=>el.classList.contains('is-error')")
  report.append({'sql_lab':case,'six_presets':'pass'})
 b.close()
 for lang in ['FR','EN']:
  d=fitz.open('CV-Freddy-Asiani-'+lang+'.pdf');assert len(d)==1 and 'Asiani' in d[0].get_text()
 report.append({'profile_pdf_fr_en':'pass'})
(artifact_dir/'QA-portfolio-studio.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
print(json.dumps(report,ensure_ascii=False,indent=2))
