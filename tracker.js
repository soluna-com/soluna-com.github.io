(()=>{
'use strict'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const get=k=>{try{return JSON.parse(localStorage.getItem('soluna10.'+k))}catch{return null}}
const set=(k,v)=>{try{localStorage.setItem('soluna10.'+k,JSON.stringify(v));return true}catch{return false}}
const track=()=>{}
const today=()=>Math.floor((Date.now()+10800000)/86400000)
function calendar(wrap,day,days,fn){
 wrap.querySelectorAll('.day').forEach((el,i)=>{
  const checked=days.includes(i+1)
  el.disabled=!fn||i>=day;el.setAttribute('aria-pressed',String(checked))
  if(i+1===day)el.setAttribute('aria-current','date');else el.removeAttribute('aria-current')
  el.title='День '+(i+1)+(checked?' · Выполнено':'')
  el.onclick=()=>fn&&fn(i+1,!checked)
 })
}
const solo=$('#solo')
if(solo){
 track('tracker')
 const key='personal.'+solo.dataset.goal,habit=$('#habit'),empty=habit.value,help=$('#trackerHelp')
 let personal=get(key)
 if(personal)habit.value=personal.habit
 const save=()=>{if(!set(key,personal))help.textContent='Браузер не разрешил сохранение. Отметки пропадут при закрытии страницы.'}
 function render(){
  const day=personal?Math.max(1,today()-personal.start+1):0,days=personal?.days||[]
  $('#score').textContent=days.length+' из 21'
  $('#today').textContent=!personal?'Календарь':day>21?'Три недели позади':'День '+day
  $('#restart').hidden=!personal;$('#begin').hidden=!!personal
  if(day)help.textContent=day>21?'Итог — '+days.length+' из 21. Можно начать следующий цикл.':'Нажми на сегодняшний или прошедший день. Повторное нажатие снимает отметку. Данные только в этом браузере, время московское.'
  calendar(solo,day,days,day&&day<=21?(i,value)=>{
   if(value&&!personal.first){personal.first=true;track('first_mark')}
   personal.days=value?days.concat(i):days.filter(x=>x!==i);render();save()
  }:null)
 }
 habit.onchange=()=>{if(personal){personal.habit=habit.value.trim()||empty;habit.value=personal.habit;save()}}
 $('#begin').onclick=()=>{habit.value=habit.value.trim()||empty;personal={start:today(),habit:habit.value,days:[]};track('started');render();save()}
 $('#restart').onclick=()=>{if(confirm('Стереть личные отметки и вернуться к выбору первого дня?')){personal=null;habit.value=empty;help.textContent='Календарь очищен.';render();save()}}
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)render()});render()
}
})()
