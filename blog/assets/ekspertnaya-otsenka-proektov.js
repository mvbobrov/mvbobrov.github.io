'use strict';

const el=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const checks=all('.check');

function recap(){const left=checks.filter(i=>!i.checked);
el('#score').textContent='Подтверждено '+(4-left.length)+' из 4';
const action=['Запишите, кто примет решение и что изменится после проверки.','Соберите исходные данные за полный цикл.','Выберите новые заявки и проверьте правильные ответы.','Согласуйте порог и причину остановки.'];
el('#missing').textContent=left.length?action[Number(left[0].value)-1]:'Все четыре ответа отмечены. Сверьте подтверждения с предприятием до начала испытания.'}
checks.forEach(i=>i.onchange=recap);
el('#restart').onclick=()=>{checks.forEach(i=>i.checked=false);
recap()};
recap();
