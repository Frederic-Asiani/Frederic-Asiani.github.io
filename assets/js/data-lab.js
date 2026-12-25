'use strict';
(()=>{
 const root=document.documentElement, en=root.lang==='en', $=q=>document.querySelector(q);
 const t=(fr,english)=>en?english:fr;
 const money=n=>new Intl.NumberFormat(en?'en-US':'fr-FR',{maximumFractionDigits:0}).format(n)+' USD';
 const pct=n=>new Intl.NumberFormat(en?'en-US':'fr-FR',{maximumFractionDigits:1}).format(n)+' %';
 const financial=[
  {id:1,name:'Vente client',en:'Customer sale',type:'CREDIT',amount:1200},
  {id:2,name:'Fournisseur',en:'Supplier',type:'DEBIT',amount:350},
  {id:3,name:'Transport',en:'Transport',type:'DEBIT',amount:45},
  {id:4,name:'Vente client',en:'Customer sale',type:'CREDIT',amount:800},
  {id:5,name:'Loyer',en:'Rent',type:'DEBIT',amount:420}
 ];
 const budget=[
  {name:'Santé',en:'Health',q:'T1',planned:18000,actual:16700,goal:300,done:268},
  {name:'Éducation',en:'Education',q:'T1',planned:12000,actual:11300,goal:240,done:216},
  {name:'Infrastructures',en:'Infrastructure',q:'T1',planned:16000,actual:18000,goal:12,done:9},
  {name:'Santé',en:'Health',q:'T2',planned:20000,actual:17600,goal:320,done:280},
  {name:'Éducation',en:'Education',q:'T2',planned:14000,actual:14700,goal:260,done:251},
  {name:'Infrastructures',en:'Infrastructure',q:'T2',planned:18000,actual:16000,goal:14,done:10}
 ];
 const sum=(a,k)=>a.reduce((n,x)=>n+x[k],0);
 let mode='finance', currentRows=[], currentHeaders=[], currentCode='';
 const lab=$('#data-lab'); if(!lab) return;
 const first=$('#lab-first'),second=$('#lab-second'),firstLabel=$('#lab-first-label'),secondLabel=$('#lab-second-label'),chart=$('#lab-chart'),table=$('#lab-table');
 function options(el,values){el.replaceChildren(...values.map(([v,l])=>{const o=document.createElement('option');o.value=v;o.textContent=l;return o}))}
 function modeSetup(next){mode=next;document.querySelectorAll('.lab-tab').forEach(b=>{b.setAttribute('aria-selected',String(b.dataset.mode===mode));b.tabIndex=b.dataset.mode===mode?0:-1});
  if(mode==='finance'){
   firstLabel.textContent=t('Sens du flux','Transaction type');options(first,[['all',t('Tous les flux','All transactions')],['CREDIT',t('Entrées','Inflows')],['DEBIT',t('Sorties','Outflows')]]);
   secondLabel.textContent=t('Montant minimum','Minimum amount');options(second,[[0,'0 USD'],[100,'100 USD'],[300,'300 USD'],[500,'500 USD'],[1000,'1 000 USD']]);
  }else{
   firstLabel.textContent=t('Période','Period');options(first,[['all',t('Tous les trimestres','All quarters')],['T1',t('1er trimestre','Quarter 1')],['T2',t('2e trimestre','Quarter 2')]]);
   secondLabel.textContent=t('Secteur','Sector');options(second,[['all',t('Tous les secteurs','All sectors')],['Santé',t('Santé','Health')],['Éducation',t('Éducation','Education')],['Infrastructures',t('Infrastructures','Infrastructure')]]);
  }
  render();
 }
 function setKpis(items){const nodes=lab.querySelectorAll('.lab-kpi');items.forEach(([label,value],i)=>{nodes[i].querySelector('small').textContent=label;nodes[i].querySelector('strong').textContent=value})}
 function renderTable(headers,rows){
  currentRows=rows;currentHeaders=headers;
  table.replaceChildren();
  const head=document.createElement('thead'),body=document.createElement('tbody'),tr=document.createElement('tr');
  headers.forEach((h,i)=>{const c=document.createElement('th');c.scope='col';c.textContent=h;if(i>=2)c.className='num';tr.append(c)});head.append(tr);table.append(head);
  for(const row of rows){const r=document.createElement('tr');row.forEach((v,i)=>{const c=document.createElement('td');c.textContent=typeof v==='number'?new Intl.NumberFormat(en?'en-US':'fr-FR').format(v):v;if(i>=2)c.className='num';r.append(c)});body.append(r)}
  if(!rows.length){const r=document.createElement('tr'),c=document.createElement('td');c.colSpan=headers.length;c.textContent=t('Aucune observation pour ces filtres.','No matching records.');r.append(c);body.append(r)}
  table.append(body);
 }
 function renderBars(items,kind){
   chart.replaceChildren();const max=Math.max(1,...items.flatMap(i=>i.values));
   for(const item of items){const row=document.createElement('div');row.className='chart-row';const label=document.createElement('span');label.textContent=item.label;
    const box=document.createElement('div'),track=document.createElement('div');track.className='chart-track';
    item.values.forEach((n,index)=>{const b=document.createElement('div');b.className='chart-bar'+(index?' alt':'');b.style.width=(Math.max(0,n)/max*100)+'%';b.title=money(n);track.append(b)});
    const v=document.createElement('div');v.className='chart-values';v.textContent=kind==='budget'?t('Prévu ','Planned ')+money(item.values[0])+' · '+t('Réalisé ','Actual ')+money(item.values[1]):money(item.values[0]);box.append(track,v);row.append(label,box);chart.append(row);
   }
   if(!items.length)chart.textContent=t('Aucune donnée à représenter.','No data to chart.');
 }
 function render(){
  if(mode==='finance'){
   let filtered=financial.filter(r=>(first.value==='all'||r.type===first.value)&&r.amount>=Number(second.value));
   let incoming=sum(filtered.filter(x=>x.type==='CREDIT'),'amount'),outgoing=sum(filtered.filter(x=>x.type==='DEBIT'),'amount');
   setKpis([[t('Entrées','Inflows'),money(incoming)],[t('Sorties','Outflows'),money(outgoing)],[t('Flux net','Net cash flow'),money(incoming-outgoing)]]);
   $('#lab-chart-heading').textContent=t('Montants par transaction','Amount per transaction');$('#lab-table-heading').textContent=t('Registre filtré','Filtered transaction register');
   $('#lab-chart-note').textContent=t('Comparaison des montants sélectionnés (USD).','Selected transaction amounts (USD).');
   renderBars(filtered.map(x=>({label:(en?x.en:x.name)+' · '+x.id,values:[x.amount]})),'finance');
   renderTable([t('ID','ID'),t('Libellé','Label'),'Type','USD'],filtered.map(x=>[x.id,en?x.en:x.name,x.type,x.amount]));
   $('#lab-interpretation').textContent=t(filtered.length+' transaction(s). Le flux net ne représente ni le bénéfice ni le solde final.',filtered.length+' transaction(s). Net cash flow is neither profit nor closing cash balance.');
   currentCode="SELECT id, libelle, type_transaction, montant_usd\nFROM transactions\nWHERE montant_usd >= "+Number(second.value)+(first.value==='all'?'':"\n  AND type_transaction = '"+first.value+"'")+"\nORDER BY id;";
  }else{
   const filtered=budget.filter(r=>(first.value==='all'||r.q===first.value)&&(second.value==='all'||r.name===second.value));
   const planned=sum(filtered,'planned'),actual=sum(filtered,'actual');
   setKpis([[t('Budget prévu','Planned budget'),money(planned)],[t('Dépenses réalisées','Actual spending'),money(actual)],[t('Taux d’exécution','Execution rate'),planned?pct(actual/planned*100):'—']]);
   $('#lab-chart-heading').textContent=t('Prévu vs réalisé, par secteur','Planned vs actual, by sector');$('#lab-table-heading').textContent=t('Détail budgétaire','Budget breakdown');
   $('#lab-chart-note').textContent=t('Cyan : prévu. Graphite : réalisé. Échelle commune en USD.','Cyan: planned. Graphite: actual. Common USD scale.');
   const sectors=[...new Set(filtered.map(x=>x.name))];
   renderBars(sectors.map(n=>{const rows=filtered.filter(x=>x.name===n);return {label:en?rows[0].en:n,values:[sum(rows,'planned'),sum(rows,'actual')]}}),'budget');
   renderTable([t('Secteur','Sector'),t('Période','Period'),t('Prévu USD','Planned USD'),t('Réalisé USD','Actual USD'),t('Objectif (u.)','Target (units)'),t('Réalisé (u.)','Actual (units)')],filtered.map(x=>[en?x.en:x.name,x.q,x.planned,x.actual,x.goal,x.done]));
   $('#lab-interpretation').textContent=t('Écart budgétaire : '+money(actual-planned)+'. Les unités physiques ne s’additionnent pas entre secteurs.','Budget variance: '+money(actual-planned)+'. Physical units cannot be summed across sectors.');
   const clauses=[];if(first.value!=='all')clauses.push("trimestre = '"+first.value+"'");if(second.value!=='all')clauses.push("secteur = '"+second.value.replaceAll("'","''")+"'");
   currentCode="SELECT secteur, trimestre, budget_prevu, depenses,\n       objectif_physique, realise_physique\nFROM budget_programmes"+(clauses.length?'\nWHERE '+clauses.join('\n  AND '):'')+"\nORDER BY secteur, trimestre;";
  }
  $('#lab-sql').textContent=currentCode;
  $('#lab-rowcount').textContent=t(currentRows.length+(currentRows.length===1?' ligne filtrée':' lignes filtrées'),currentRows.length+(currentRows.length===1?' filtered row':' filtered rows'));
  $('#lab-copy-status').textContent='';
 }
 document.querySelectorAll('.lab-tab').forEach(b=>{b.addEventListener('click',()=>modeSetup(b.dataset.mode));b.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();modeSetup(b.dataset.mode==='finance'?'budget':'finance');document.querySelector('.lab-tab[aria-selected=true]').focus()}})});
 [first,second].forEach(el=>el.addEventListener('change',render));$('#lab-reset').addEventListener('click',()=>modeSetup(mode));
 $('#lab-export').addEventListener('click',()=>{
   const quote=v=>'"'+String(v).replaceAll('"','""')+'"';const csv=[currentHeaders,...currentRows].map(r=>r.map(quote).join(',')).join('\r\n');
   const u=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'})),a=document.createElement('a');
   a.href=u;a.download='freddy-demo-'+mode+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)
 });
 $('#lab-copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(currentCode);$('#lab-copy-status').textContent=t('Requête copiée.','Query copied.')}catch{const range=document.createRange();range.selectNodeContents($('#lab-sql'));const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);$('#lab-copy-status').textContent=t('Requête sélectionnée ; utilisez Ctrl+C.','Query selected; press Ctrl+C.')}});
 modeSetup('finance');
 const filter=$('#project-filter');if(filter){const rows=[...document.querySelectorAll('#etudes .case-row')];const classify=(row,i)=>i===4?'policy':i===3?'commerce':'finance';filter.querySelectorAll('button[data-filter]').forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.filter;filter.querySelectorAll('button[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));let count=0;rows.forEach((r,i)=>{r.hidden=v!=='all'&&v!==classify(r,i);if(!r.hidden)count++});filter.querySelector('.filter-status').textContent=t(count+' étude(s)',count+' case(s)')}))}
 const pubSearch=$('#publications-search');if(pubSearch){const items=[...document.querySelectorAll('.publication-list .publication-item')];const n=$('#publications-count');pubSearch.addEventListener('input',()=>{let count=0;const q=pubSearch.value.trim().toLocaleLowerCase();items.forEach(el=>{el.hidden=!el.textContent.toLocaleLowerCase().includes(q);if(!el.hidden)count++});n.textContent=t(count+' résultat(s)',count+' result(s)')})}
})();
