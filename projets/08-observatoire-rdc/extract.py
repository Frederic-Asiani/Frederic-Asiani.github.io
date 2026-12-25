"""Reproduce the public WDI extract; no credentials required."""
from pathlib import Path
import argparse,csv,json,urllib.request,datetime,math
from concurrent.futures import ThreadPoolExecutor
HERE=Path(__file__).parent
CODES={'gdp_growth':'NY.GDP.MKTP.KD.ZG','gdp_pc':'NY.GDP.PCAP.KD','electricity':'EG.ELC.ACCS.ZS'}
NAMES={'gdp_growth':'GDP growth (annual %)','gdp_pc':'GDP per capita (constant 2015 US$)','electricity':'Access to electricity (% of population)'}
def get(item):
 key,code=item
 url=f'https://api.worldbank.org/v2/country/COD/indicator/{code}?format=json&date=2015:2024&per_page=100&source=2'
 with urllib.request.urlopen(url,timeout=30) as r: data=json.load(r)
 assert isinstance(data,list) and len(data)==2 and len(data[1])==10,(code,data)
 values={int(r['date']):r['value'] for r in data[1]}
 assert all(r['countryiso3code']=='COD' and r['indicator']['id']==code for r in data[1])
 assert len(values)==10 and sorted(values)==list(range(2015,2025))
 return key,code,url,values,data[0].get('lastupdated'),data[1][0]['indicator']['value']
parser=argparse.ArgumentParser(description='Extract WDI series to a new snapshot directory without overwriting the published data.')
parser.add_argument('--output-dir',type=Path,required=True,help='New empty directory for wdi.csv and wdi.json')
args=parser.parse_args()
DEST=args.output_dir.resolve()
if DEST==HERE.resolve() or any((DEST/name).exists() for name in ('wdi.csv','wdi.json')):
 parser.error('Choose a new snapshot directory; the published snapshot and existing files must not be overwritten.')
DEST.mkdir(parents=True,exist_ok=True)
with ThreadPoolExecutor(max_workers=3) as pool:
 out=list(pool.map(get,CODES.items()))
rows=[{'year':year,**{key:values[year] for key,code,url,values,updated,name in out}} for year in range(2015,2025)]
assert all(all(isinstance(row.get(k),(int,float)) and math.isfinite(row[k]) for k in CODES) for row in rows)
meta={'country':'COD','source':'World Development Indicators (World Bank)','extraction_date':datetime.date.today().isoformat(),'coverage':'2015–2024','series':{key:{'code':code,'name':name,'url':url,'source_last_updated':updated} for key,code,url,values,updated,name in out},'methodology':'Each record is one annual observation in DRC. Missing values are not imputed; no forecasts. All sources subject to revisions.'}
(DEST/'wdi.json').write_text(json.dumps({'metadata':meta,'rows':rows},ensure_ascii=False,indent=2),encoding='utf-8')
with (DEST/'wdi.csv').open('w',encoding='utf-8',newline='') as f:
 w=csv.DictWriter(f,fieldnames=['year',*CODES]);w.writeheader();w.writerows(rows)
print(json.dumps(meta,ensure_ascii=False,indent=2))
print(rows[0],rows[-1])
