'use strict';

const el=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
function update(){
  const price = Number(el('#loss').value);

  const a = 180 * 100 + 10 * price;

  const b = 100 * 100 + 50 * price;

  const rub = n => n.toLocaleString('ru-RU') + ' ₽';

  el('#cost').value = rub(price);

  el('#qa').textContent = rub(a);

  el('#qb').textContent = rub(b);

  el('#verdict').textContent = a === b ? 'Затраты одинаковы.' : 'По варианту ' + (a < b ? 'А' : 'Б') + ' затраты ниже на ' + rub(Math.abs(a-b)) + '.';

}
el('#loss').oninput = update;

update();
