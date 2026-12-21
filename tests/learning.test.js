import {test} from 'node:test';
import assert from 'node:assert/strict';
import {evaluate,planRound,newShare,localDay} from '../js/learning/scheduler.js';
import {rules} from '../js/learning/config.js';
import {validHistory} from '../js/learning/history.js';
const at=offset=>new Date(2026,2,28+offset,12);
const day=localDay(at(0));
const cards=Array.from({length:25},(_,i)=>({id:String(i),createdAt:new Date(i).toISOString()}));
function history(ratings,days=[]) {
  const events=[];
  ratings.forEach((rating,i)=>events.push(evaluate(events,{rating,round:i+1,at:at(days[i]??0)})));
  assert.ok(validHistory(events));
  return events;
}
const plan=(list,events=[],options={})=>planRound(list,new Map(events.map((e,i)=>[String(i),e])),
  {day,round:4,random:()=>0,...options});
for(const size of rules.sizes) test('Feste Runde mit '+size+' Karten',()=>{
  assert.deepEqual(plan([...cards].reverse(),[],{size}),cards.slice(0,size));
  const result=plan([...cards,...cards],cards.map(()=>history(['again'])),{size});
  assert.equal(new Set(result).size,size);
  assert.equal(result.length,size);
});
test('Keine künstliche Auffüllung',()=>{
  assert.deepEqual(plan([]),[]);
  assert.deepEqual(plan(cards.slice(0,2),[history(['known'])]),[cards[1]]);
});
test('Punktegrenzen und Mischung',()=>{
  assert.equal(newShare(['partial']),0.4);
  assert.equal(newShare(['known','known','known','known','again']),0.6);
  assert.equal(newShare(['partial','again']),0.2);
  const old=cards.slice(0,6).map(()=>history(['again']));
  for(const [rating,count] of [['again',1],['partial',2],['known',3]])
    assert.deepEqual(plan(cards,old,{previous:[rating]}).filter(c=>+c.id>=6),cards.slice(6,6+count));
});
test('Zeitabstände, Tageswechsel und Fehler nach Festigung',()=>{
  const events=history(Array(9).fill('known'),[0,0,1,4,11,25,55,115,175]);
  assert.deepEqual(events.map(e=>e.dueDay-e.day),[1,1,3,7,14,30,60,60,60]);
  assert.equal(evaluate(events,{round:10,rating:'again',at:at(235)}).lastSuccess,day+175);
  assert.equal(localDay(at(1))-day,1);
});
test('Teils, teils regulär und kurz',()=>{
  const list=[cards[0]], partial=history(['partial']);
  assert.equal(plan(list,[partial],{round:2}).length,0);
  assert.equal(plan(list,[partial],{round:3}).length,1);
  assert.equal(evaluate([],{round:1,rating:'partial',at:at(0),short:true}).dueRound,2);
});
test('Tagespause ohne Fehlerserie, Prüfung und Folgetag',()=>{
  const events=history(['again','partial','again','again']);
  assert.equal(events.at(-1).difficult,false);
  assert.equal(plan([cards[0]],[events],{round:5,examDay:day+1}).length,0);
  assert.equal(plan([cards[0]],[events],{round:5,day:day+1}).length,1);
  assert.throws(()=>evaluate(events,{round:5,rating:'known',at:at(0)}));
});
test('Fehlerserie über Tage, Ausnahme für kleine Runden und Fokus',()=>{
  const difficult=history(['again','again','again'],[-2,-1,0]);
  const all=cards.map(()=>difficult);
  assert.equal(plan(cards,all,{size:3}).length,1);
  assert.equal(plan(cards,all,{size:10}).length,2);
  assert.equal(plan(cards,all,{focused:true}).length,5);
  assert.ok(evaluate(difficult,{rating:'known',round:4,at:at(0)}).wasDifficult);
});
test('Prüfung verkürzt Abstände nur vor dem Termin',()=>{
  const known=[history(['known','known'],[-2,-1])];
  for(const [lead,count] of [[15,0],[1,1],[0,1],[-1,0]])
    assert.equal(plan([cards[0]],known,{examDay:day+lead}).length,count);
});
test('Verpasster Lerntag erhöht Mindestmenge',()=>{
  const old=cards.slice(0,13).map(()=>history(['again']));
  const count=offset=>plan(cards,old,{day:day+offset,examDay:day+5,remainingRounds:2}).filter(c=>+c.id>=13).length;
  assert.deepEqual([count(0),count(1),count(3)],[2,3,5]);
});
test('Platz für schwierige Karte trotz vieler neuer Karten am Vortag',()=>{
  const result=plan(cards,[history(['again','again','again'],[-2,-1,0])],{examDay:day+1});
  assert.equal(result.length,5);
  assert.ok(result.includes(cards[0]));
});
