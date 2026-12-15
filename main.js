'use strict';
const byId = name => document.getElementById(name);
const button = byId('burger');
const nav = byId('menu');
function setOpen(value) {
  nav.classList.toggle('open',value);
  button.setAttribute('aria-expanded',String(value));
  button.setAttribute('aria-label',value?'Закрыть меню':'Открыть меню');
}
button.hidden=false;
document.documentElement.classList.add('enhanced');
button.addEventListener('click',()=>setOpen(!nav.classList.contains('open')));
document.addEventListener('click',e=>{ if (!button.contains(e.target)) setOpen(false); });
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setOpen(false);button.focus();}});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))setOpen(false);});
window.matchMedia('(max-width:740px)').addEventListener('change',()=>setOpen(false));
const form=byId('economy'), out=byId('result');
const fields=['start','care','price','num'].map(byId);
function calculate(){
  const [initial,year,hour,count]=fields.map(t=>t.valueAsNumber);
  const t=60*(initial+year)/hour/count;
  const fail=fields.some(f=>!f.validity.valid)||!Number.isFinite(t);
  out.classList.toggle('issue',fail);
  if(fail){
    out.textContent='Укажите неотрицательные затраты, цену часа больше нуля и целое число событий от одного.';
    return;
  }
  const main=document.createElement('b');
  main.textContent=(t>0&&t<.01?'Менее 0,01':t.toLocaleString('ru-RU',{maximumFractionDigits:2}))+' мин';
  out.replaceChildren(main,document.createTextNode('на одно событие'));
}
form.addEventListener('input',calculate);
form.addEventListener('reset',()=>requestAnimationFrame(calculate));
form.addEventListener('submit',e=>{e.preventDefault();calculate();});
calculate();form.hidden=false;
const copy=byId('copy'), body=byId('copybody'), statusArea=byId('feedback');
copy.hidden=false;
copy.addEventListener('click',async()=>{
  try{
    await navigator.clipboard.writeText(Array.from(body.querySelectorAll('p')).map(el=>el.textContent).join('\n\n'));
    statusArea.textContent='Биография скопирована.';
  }catch(err){
    const range=document.createRange(),selection=window.getSelection();
    range.selectNodeContents(body);selection.removeAllRanges();selection.addRange(range);
    statusArea.textContent='Текст выделен. Выберите «Копировать».';
  }
});

const shortCopy=byId('short-copy');
const shortSource=byId('short-source');
const shortFeedback=byId('short-feedback');
shortCopy.hidden=false;
shortCopy.addEventListener('click',async()=>{
  const text=[
    body.querySelector('p').textContent,
    Array.from(byId('experience').querySelectorAll('span'),el=>el.textContent).join(' '),
    byId('mission').textContent
  ].join('\n\n');
  try{
    await navigator.clipboard.writeText(text);
    shortSource.hidden=true;
    shortFeedback.textContent='Представление скопировано.';
  }catch(err){
    shortSource.value=text;
    shortSource.hidden=false;
    shortSource.focus();
    shortSource.select();
    shortFeedback.textContent='Текст выделен. Выберите «Копировать».';
  }
});
