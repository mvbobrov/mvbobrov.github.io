'use strict';

const el=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
function calc(){let n=Number(el('#qty').value),v=900*n-54000,fmt=x=>Math.abs(x).toLocaleString('ru-RU'),s=(v<0?'−':v>0?'+':'')+fmt(v)+' ₽';
el('#quantity').value=n;
el('#effect').textContent=s;
el('#effect').classList.toggle('loss',v<0);
el('#formula').textContent=n+' × (1 800 − 600 − 300) − 54 000 = '+s.replace(/^\+/,'');
el('#reading').textContent=v>0?'При таком сокращении заказа проверка окупается.':v===0?'При таком объёме экономия ровно покрывает затраты на проверку.':'При таком сокращении заказа затраты на проверку не окупаются.'}el('#qty').oninput=calc;
calc();
