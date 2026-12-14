(()=>{
const one=sel=>document.querySelector(sel), all=sel=>Array.from(document.querySelectorAll(sel))
const menu=one('.menu')
if(menu)menu.onclick=()=>{menu.setAttribute('aria-expanded',one('nav').classList.toggle('show'))}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){one('nav')?.classList.remove('show');menu?.setAttribute('aria-expanded',false)}})
all('.filter').forEach((b,i)=>b.onclick=()=>{all('.filter').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));all('.card').forEach(c=>c.hidden=!!i&&c.dataset.kind!==b.textContent&&c.dataset.mode!==b.textContent)})
const share=one('.share')
if(share)share.onclick=async()=>{
 const status=one('.share-note')
 const link=location.origin+location.pathname
 try{await navigator.clipboard.writeText(link);status.textContent='Ссылка скопирована'}
 catch{const value=document.createElement('span');value.textContent=link;value.style.userSelect='all';status.replaceChildren('Скопируй эту ссылку вручную — ',value)}
}
})()
