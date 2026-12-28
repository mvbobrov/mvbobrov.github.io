'use strict';

const el=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const fields=all('.field textarea:not([readonly])'),hide=()=>{el('#letter').hidden=true;
el('#draft').value='';
el('#feedback').textContent=''};

fields.forEach(t=>t.oninput=hide);

el('#build').onclick=()=>{hide();
const v=fields.map(t=>t.value.trim()),idx=v.indexOf('');
if(idx!==-1){el('#feedback').textContent='Заполните все пять полей перед сборкой письма.';
fields[idx].focus();
return}el('#draft').value=['Добрый день!',v[0],v[1]+' '+v[2],v[3]+' '+v[4],'Буду благодарен, если вы подскажете, с кем в университете можно обсудить эту задачу.'].join('\n\n');
el('#letter').hidden=false;
el('#draft').focus()};

el('#clear').onclick=()=>{hide();
fields.forEach(t=>t.value='');
fields[0].focus()};
el('#copy').onclick=()=>{el('#draft').focus();
el('#draft').select();
el('#feedback').textContent='Скопируйте выделенный текст и добавьте подпись перед отправкой.'};
