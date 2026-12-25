'use strict';
(()=>{
 const doc=document, en=doc.documentElement.lang==='en', tr=(fr,e)=>en?e:fr;
 const $=s=>doc.querySelector(s);
 const theme=$('#studio-theme'), menu=$('#studio-menu'), nav=$('#studio-navlist');
 if(theme){
  const refresh=()=>{const dark=doc.documentElement.dataset.theme==='dark';theme.setAttribute('aria-pressed',String(dark));theme.setAttribute('aria-label',dark?tr('Activer le thème clair','Switch to light theme'):tr('Activer le thème sombre','Switch to dark theme'));theme.textContent=dark?'☀':'◐'};
  refresh();theme.addEventListener('click',()=>{const next=doc.documentElement.dataset.theme==='dark'?'light':'dark';doc.documentElement.dataset.theme=next;doc.documentElement.style.colorScheme=next;try{localStorage.setItem('asiani-color-theme',next)}catch{}refresh();});
 }
 if(menu&&nav){
  const open=v=>{nav.classList.toggle('is-open',v);menu.setAttribute('aria-expanded',String(v));menu.setAttribute('aria-label',v?tr('Fermer le menu','Close menu'):tr('Ouvrir le menu','Open menu'));};
  menu.addEventListener('click',()=>open(menu.getAttribute('aria-expanded')!=='true'));
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>open(false)));
  doc.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){open(false);menu.focus()}});
  doc.addEventListener('pointerdown',e=>{if(menu.getAttribute('aria-expanded')==='true'&&!nav.contains(e.target)&&!menu.contains(e.target))open(false)});
 }
 const catalog=$('#case-grid');
 if(catalog){
  let category='all';const rows=[...catalog.children], controls=[...doc.querySelectorAll('[data-case-filter]')], search=$('#case-search'), tech=$('#case-tech');
  const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const filter=()=>{let n=0;const q=norm(search.value.trim()),tool=tech.value;
   rows.forEach(card=>{const match=(category==='all'||card.dataset.category.split(' ').includes(category))&&(tool==='all'||card.dataset.tools.split(' ').includes(tool))&&(!q||norm(card.textContent+' '+card.dataset.tools).includes(q));card.hidden=!match;if(match)n++});
   $('#case-count').textContent=en?(n+' '+(n===1?'project':'projects')):(n+' '+(n===1?'projet':'projets'));
   $('#case-empty').hidden=n!==0;
  };
  controls.forEach(b=>b.addEventListener('click',()=>{category=b.dataset.caseFilter;controls.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));filter()}));
  [search,tech].forEach(el=>el.addEventListener('input',filter));tech.addEventListener('change',filter);
  $('#case-clear').addEventListener('click',()=>{search.value='';tech.value='all';controls.find(x=>x.dataset.caseFilter==='all').click()});filter();
 }
 const rp=$('#research-search');if(rp){const items=[...doc.querySelectorAll('.research-list a')];rp.addEventListener('input',()=>{const q=rp.value.toLocaleLowerCase().trim();let n=0;items.forEach(x=>{x.hidden=!x.textContent.toLocaleLowerCase().includes(q);if(!x.hidden)n++});$('#research-count').textContent=n+tr(' résultat(s)',' results')})}
 const year=$('#studio-year');if(year)year.textContent='2027';
})();
