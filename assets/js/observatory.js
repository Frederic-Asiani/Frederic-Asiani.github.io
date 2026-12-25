'use strict';
(async()=>{
 const $=s=>document.querySelector(s), box=$('#observatory-panel');if(!box)return;
 const en=document.documentElement.lang==='en', t=(fr,eng)=>en?eng:fr;
 const fmt=(n,d=1)=>new Intl.NumberFormat(en?'en-US':'fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d}).format(n);
 const cfg={
  gdp_growth:{title:t('Croissance du PIB réel','Real GDP growth'),unit:'%',change:t('points','percentage points'),key:'gdp_growth',digits:2},
  gdp_pc:{title:t('PIB réel par habitant','Real GDP per capita'),unit:t('USD 2015','2015 USD'),change:'%',key:'gdp_pc',digits:2},
  electricity:{title:t('Accès à l’électricité','Electricity access'),unit:'%',change:t('points','percentage points'),key:'electricity',digits:1}
 };
 const el={indicator:$('#obs-indicator'),start:$('#obs-start'),end:$('#obs-end'),svg:$('#obs-svg'),table:$('#obs-table'),export:$('#obs-export')};
 let data,filtered=[],mode='gdp_growth';
 const ns='http://www.w3.org/2000/svg', S=(tag,a={},txt='')=>{const e=document.createElementNS(ns,tag);Object.entries(a).forEach(([k,v])=>e.setAttribute(k,String(v)));if(txt)e.textContent=txt;return e};
 function setOptions(sel,years,chosen){sel.replaceChildren(...years.map(y=>{const o=document.createElement('option');o.value=y;o.textContent=y;o.selected=y===chosen;return o}))}
 function draw(rows,k){
  const svg=el.svg;svg.replaceChildren();const W=720,H=300,L=70,R=35,T=26,B=46,w=W-L-R,h=H-T-B;
  const values=rows.map(x=>x[k]);const min0=Math.min(0,...values),max0=Math.max(...values);
  const raw=(max0-min0||1)/4,mag=10**Math.floor(Math.log10(raw)),units=raw/mag,step=(units<=1?1:units<=2?2:units<=5?5:10)*mag;
  const min=Math.floor(min0/step)*step,max=Math.ceil(max0/step)*step||step;
  const scaleX=i=>L+(rows.length===1?w/2:i*w/(rows.length-1)),scaleY=v=>T+h-(v-min)/(max-min)*h;
  
  svg.append(S('title',{},cfg[k].title+' — '+rows[0].year+'–'+rows.at(-1).year));
  svg.append(S('desc',{},rows.map(x=>x.year+': '+fmt(x[k],cfg[k].digits)+' '+cfg[k].unit).join('; ')));
  for(let v=min;v<=max+step/100;v+=step){
   const y=scaleY(v);svg.append(S('line',{x1:L,y1:y,x2:W-R,y2:y,stroke:'#d7e0e4','stroke-width':1}));svg.append(S('text',{x:L-10,y:y+4,fill:'#435963','font-size':12,'text-anchor':'end'},fmt(v,step>=1?0:1)));
  }
  svg.append(S('line',{x1:L,y1:T,x2:L,y2:H-B,stroke:'#8da1a9','stroke-width':1}));
  svg.append(S('line',{x1:L,y1:scaleY(0),x2:W-R,y2:scaleY(0),stroke:'#8da1a9','stroke-width':1}));
  const points=rows.map((x,i)=>[scaleX(i),scaleY(x[k])]);
  if(points.length>1){
   const p=points.map((x,i)=>(i?'L':'M')+x.join(',')).join(' ');
   svg.append(S('path',{d:p,fill:'none',stroke:'#126b82','stroke-width':2.2,'stroke-linejoin':'round','stroke-linecap':'round'}));
  }
  points.forEach((p,i)=>{
   if(rows.length<=6||i===0||i===rows.length-1||i%2===0)svg.append(S('text',{x:p[0],y:H-16,fill:'#435963','font-size':12,'text-anchor':'middle'},String(rows[i].year)));
   const c=S('circle',{cx:p[0],cy:p[1],r:i===rows.length-1?5:4,fill:'#126b82',stroke:'#ffffff','stroke-width':2,tabindex:0,'aria-label':rows[i].year+': '+fmt(rows[i][k],cfg[k].digits)+' '+cfg[k].unit});
   const show=()=>$('#obs-point').textContent=rows[i].year+' · '+fmt(rows[i][k],cfg[k].digits)+' '+cfg[k].unit;
   c.append(S('title',{},rows[i].year+': '+fmt(rows[i][k],cfg[k].digits)+' '+cfg[k].unit));
   c.addEventListener('focus',show);c.addEventListener('pointerenter',show);svg.append(c)
  });
  $('#obs-point').textContent=rows.at(-1).year+' · '+fmt(rows.at(-1)[k],cfg[k].digits)+' '+cfg[k].unit;
 }
 function render(){
  mode=el.indicator.value;let start=Number(el.start.value),end=Number(el.end.value);
  if(start>end){if(document.activeElement===el.start){el.end.value=start;end=start}else{el.start.value=end;start=end}}
  filtered=data.rows.filter(x=>x.year>=start&&x.year<=end);
  const config=cfg[mode],a=filtered[0][mode],b=filtered.at(-1)[mode],
        diff=mode==='gdp_pc'?(b/a-1)*100:b-a;
  $('#obs-title').textContent=config.title+' · '+config.unit;
  $('#obs-latest-label').textContent=t('Valeur en ','Value in ')+filtered.at(-1).year;
  $('#obs-latest').textContent=fmt(b,config.digits)+' '+config.unit;
  $('#obs-change-label').textContent=t('Variation sur la fenêtre','Change over range');
  $('#obs-change').textContent=(diff>0?'+':'')+fmt(diff,mode==='gdp_pc'?2:1)+' '+config.change;
  $('#obs-count').textContent=filtered.length;
  $('#obs-range-label').textContent=start+' – '+end;
  const body=el.table.querySelector('tbody');body.replaceChildren(...filtered.map(x=>{const row=document.createElement('tr'),year=document.createElement('td'),v=document.createElement('td');year.textContent=x.year;v.textContent=fmt(x[mode],config.digits);row.append(year,v);return row}));
  el.table.querySelector('th:last-child').textContent=config.unit;
  draw(filtered,mode);
 }
 try{
  const url=box.dataset.url;
  const r=await fetch(url);if(!r.ok)throw Error('HTTP '+r.status);data=await r.json();
  if(!Array.isArray(data.rows)||data.rows.length!==10||data.metadata.country!=='COD')throw Error('Invalid WDI data');
  const years=data.rows.map(x=>x.year);setOptions(el.start,years,years[0]);setOptions(el.end,years,years.at(-1));
  [el.indicator,el.start,el.end].forEach(x=>{x.disabled=false;x.addEventListener('change',render)});
  el.export.disabled=false;el.export.addEventListener('click',()=>{const csv=['year,'+mode,...filtered.map(x=>x.year+','+x[mode])].join('\r\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='WDI-COD-'+mode+'.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)});
  render();$('#obs-status').textContent=t('WDI · 10 observations / série · 2015–2024','WDI · 10 observations per series · 2015–2024');
 }catch(e){$('#obs-status').textContent=t('Chargement indisponible. Le CSV et les sources restent accessibles.','Unable to load chart. Download the CSV or consult the sources.');}
})();
