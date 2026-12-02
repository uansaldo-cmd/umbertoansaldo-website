const btn=document.querySelector('.menu-toggle'),nav=document.querySelector('.site-nav');if(btn&&nav)btn.addEventListener('click',()=>{const open=nav.classList.toggle('open');btn.setAttribute('aria-expanded',String(open))});
const search=document.getElementById('pub-search');if(search){const els=[...document.querySelectorAll('.candidate')],count=document.getElementById('pub-count'),theme=document.getElementById('pub-theme'),kind=document.getElementById('pub-kind'),sort=document.getElementById('pub-sort'),results=document.getElementById('candidate-results'),empty=document.getElementById('no-publications'),clear=document.getElementById('pub-clear');function update(){const q=search.value.toLocaleLowerCase().trim();let n=0;for(const el of els){const ok=(!q||el.dataset.search.includes(q))&&(!theme.value||el.dataset.theme===theme.value)&&(!kind.value||el.dataset.kind===kind.value);el.hidden=!ok;if(ok)n++}els.sort((a,b)=>((Number(b.dataset.year)||0)-(Number(a.dataset.year)||0))*(sort.value==='old'?-1:1)).forEach(el=>results.appendChild(el));count.textContent=n+' of '+els.length+' provisional records';empty.hidden=n!==0}for(const el of [search,theme,kind,sort])el.addEventListener(el===search?'input':'change',update);clear.addEventListener('click',()=>{search.value='';theme.value='';kind.value='';sort.value='new';update()});update()}

for(const b of document.querySelectorAll('.copy-citation'))b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(b.dataset.citation||'');b.textContent='Copied';}catch{b.textContent='Select and copy citation above';}});

// Publication search filter for the published bibliography.
const verifiedSearch=document.getElementById('verified-search');
if(verifiedSearch){verifiedSearch.addEventListener('input',()=>{
 const q=verifiedSearch.value.trim().toLowerCase();
 document.querySelectorAll('.public-record').forEach(el=>{el.hidden=!el.dataset.publicSearch.includes(q)});
 document.querySelectorAll('.pub-theme-group').forEach(el=>{el.hidden=!Array.from(el.querySelectorAll('.public-record')).some(x=>!x.hidden)});
});}
