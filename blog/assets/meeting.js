
const record=document.getElementById('record'), save=document.getElementById('save'), note=document.getElementById('notice');
const baseNote=note.textContent;
const fields=Array.from(record.querySelectorAll('textarea'));
function makeText(){
  return ['Карточка для встречи университета и предприятия',''].concat(fields.map(field=>field.labels[0].textContent+'\n'+(field.value.trim()||'Обсудить на встрече'))).join('\n\n');
}
if(window.Blob&&window.URL&&URL.createObjectURL) save.hidden=false;
save.addEventListener('click',()=>{
  if(!fields.some(field=>field.value.trim())){note.textContent='Для скачивания заполните хотя бы одно поле.';fields[0].focus();return}
  const link=document.createElement('a');
  const url=URL.createObjectURL(new Blob(['\ufeff',makeText()],{type:'text/plain;charset=utf-8'}));
  link.href=url;link.download='Vstrecha_vuz_i_predpriyatie.txt';
  document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),20000);
  note.textContent='Если браузер не сохранил файл, скопируйте ответы из полей до закрытия страницы.';
});
record.addEventListener('reset',()=>{note.textContent=baseNote});
record.addEventListener('input',()=>{note.textContent=baseNote});
