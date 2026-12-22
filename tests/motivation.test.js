import test from 'node:test';
import assert from 'node:assert/strict';
import {studyClock,recommendation,completeRound} from '../js/learning/motivation.js';
import {evaluate} from '../js/learning/scheduler.js';
import {rewards} from '../js/content/messages.js';
import {moves} from '../js/cat-motion.js';
const at=new Date(2026,11,22,12);
const scope={subjectId:'s',size:5};
function setup(n=100) {
  return {subjects:[{id:'s'}],trash:[],topics:[],learning:[],
    cards:Array.from({length:n},(_,id)=>({id,subjectId:'s',topicId:null}))};
}
function finish(state,n,seconds,rating='known') {
  const round=1+state.learning.length;
  for(let i=0;i<n;i++) state.learning.push({id:state.learning.length,
    events:[evaluate([],{round,at,seconds,rating})]});
  const last=state.learning.at(-1).events[0];
  last.reaction=completeRound(state,scope,last);
  return last.reaction;
}
test('Verdeckte Zeit entfällt, Leerlauf ist begrenzt',()=>{
  let t=0;
  const clock=studyClock(()=>t);
  clock.resume(); t+=4200; clock.pause(); t+=200000; clock.resume();
  t+=800; clock.touch(); t+=300000;
  assert.equal(clock.read(),125);
  clock.reset(); assert.equal(clock.read(),0);
});
test('Starttempo und Anpassung nach einer Runde',()=>{
  const state=setup();
  assert.equal(recommendation(state,scope,at).rounds,4);
  finish(state,5,60);
  assert.deepEqual(recommendation(state,scope,at),{rounds:1,daily:5,total:300,pace:60});
});
test('Fächer teilen das Tagesbudget und der lokale Tageswechsel setzt es zurück',()=>{
  const state=setup();
  finish(state,30,60);
  state.subjects.push({id:'b',name:'Bio'});
  state.subjects[0].name='Mathe';
  state.cards.at(-1).subjectId='b';
  assert.equal(recommendation(state,{subjectId:'b'},at).daily,0);
  assert.equal(recommendation(state,{subjectId:'b'},new Date(2026,11,23)).daily,1);
});
test('Pausen und Tagesziel haben Vorrang, Ziel erscheint einmal',()=>{
  const state=setup();
  for(const expected of ['break','break','goal',null])
    assert.equal(finish(state,10,expected ? 60 : 1),expected);
});
test('Fehler zählen mit, zwei ruhige Runden und keine doppelte Feier',()=>{
  const state=setup(26);
  assert.equal(finish(state,10,5,'again'),'small');
  assert.equal(finish(state,1,5),null);
  assert.equal(finish(state,1,5),null);
  assert.equal(finish(state,13,5),'medium');
  assert.equal(finish(state,1,5),null);
});
test('Alle Karten einmal gesehen und kein künstliches Auffüllen',()=>{
  const state=setup(2);
  assert.equal(recommendation(state,scope,at).rounds,1);
  assert.equal(finish(state,2,12),'all');
  assert.equal(recommendation(state,scope,at).daily,0);
});
test('Erster Erfolg und Festigung einer vormals schwierigen Karte',()=>{
  const state=setup(1);
  const events=[];
  state.learning.push({id:0,events});
  for (let i=0;i<5;i++) {
    const event=evaluate(events,{round:i+1,rating:i<3?'again':'known',at:new Date(2026,11,18+i)});
    events.push(event);
    if(i>=3) assert.equal(completeRound(state,scope,event),i===3?'first':'secure');
  }
});
test('Alle Reaktionen nutzen vorhandene Animationen',()=>{
  for (const [names,lines] of Object.values(rewards)) {
    assert.ok(names.every(name=>moves[name]));
    assert.ok(lines.length>=2);
  }
});
