'use strict';
(async()=>{
 const shell=document.querySelector('.analytic-explorer');if(!shell)return;
 const en=document.documentElement.lang==='en', lang=en?'en':'fr', locale=en?'en-US':'fr-FR';
 const tr=(fr,e)=>en?e:fr, label=x=>x[lang]||x.fr||x.en||'';
 const controls=shell.querySelector('.preview-controls'), kpis=shell.querySelector('.dynamic-kpis'), title=shell.querySelector('.preview-bars h3'), rows=shell.querySelector('.bar-list'), status=shell.querySelector('.preview-status');
 const el=(tag,className,text)=>{const n=document.createElement(tag);if(className)n.className=className;if(text!==undefined)n.textContent=text;return n};
 function format(x){if(x.value===null||x.value===undefined||!Number.isFinite(x.value))return tr('N/D','N/A');const dec=x.kind==='usd'||x.kind==='percent'?2:0;const s=new Intl.NumberFormat(locale,{minimumFractionDigits:dec,maximumFractionDigits:dec}).format(x.value);return x.kind==='usd'?(en?'USD '+s:s+' USD'):x.kind==='percent'?s+(en?'%':' %'):s;}
 try{
  const r=await fetch(shell.dataset.url);if(!r.ok)throw Error('HTTP '+r.status);const d=await r.json();
  const selects={};
  for(const f of d.filters){
   const l=el('label','preview-filter',label(f));const select=el('select');select.setAttribute('aria-label',label(f));
   for(const opt of f.options){const o=el('option','',label(opt));o.value=opt.value;select.append(o)}
   select.value=d.default[f.key];l.append(select);controls.append(l);selects[f.key]=select;select.addEventListener('change',render)
  }
  const reset=el('button','preview-reset',tr('Réinitialiser','Reset'));reset.type='button';reset.addEventListener('click',()=>{for(const f of d.filters)selects[f.key].value=d.default[f.key];render()});controls.append(reset);
  title.textContent=label(d.chart_title);
  function render(){
   const scenario=d.scenarios.find(s=>d.filters.every(f=>s.selection[f.key]===selects[f.key].value));if(!scenario){status.textContent=tr('Aucune observation pour cette sélection.','No observations for this selection.');kpis.replaceChildren();rows.replaceChildren();return;}
   kpis.replaceChildren(...scenario.kpis.map(x=>{const card=el('div','preview-kpi');card.append(el('span','',label(x)),el('strong','',format(x)));return card;}));
   const valid=scenario.bars.filter(x=>Number.isFinite(x.value));let min=Math.min(0,...valid.map(x=>x.value)),max=Math.max(0,...valid.map(x=>x.value));if(max===min)max=min+1;
   const zero=(0-min)/(max-min)*100;
   rows.replaceChildren(...scenario.bars.map(x=>{
    const row=el('div','preview-bar-row');row.append(el('span','preview-bar-label',label(x)));
    const track=el('div','preview-bar-track');track.setAttribute('aria-hidden','true');
    const marker=el('span','preview-zero');marker.style.left=zero+'%';track.append(marker);
    const bar=el('span','preview-bar-fill'+(x.value<0?' negative':''));bar.style.left=(Math.min(0,x.value)-min)/(max-min)*100+'%';bar.style.width=Math.abs(x.value)/(max-min)*100+'%';track.append(bar);
    row.append(track,el('strong','preview-bar-number',format(x)));return row;
   }));
   status.textContent=tr('Valeurs vérifiées · filtres appliqués.','Verified values · filters applied.');
  }
  render();
 }catch(e){status.textContent=tr('Aperçu indisponible. Téléchargez le livrable original ci-dessus.','Preview unavailable. Download the original file above.');}
})();
