import 'fake-indexeddb/auto';
import test from 'node:test';
import assert from 'node:assert/strict';
import {saveSubject,listSubjects} from '../js/subjects.js';
import {saveCard} from '../js/cards.js';
import {readBackup,validateBackup,restoreBackup} from '../js/backup.js';
import {startRound,rateCard,undoRating,rememberSize,counts} from '../js/learning/session.js';
import {prepareChoice,prepareRound} from '../js/learning/session.js';
import {practiceCards} from '../js/learning/practice.js';
import {recommendation,completeRound} from '../js/learning/motivation.js';
import {localDay} from '../js/learning/scheduler.js';

test('Mischung, Tagespause, Fokus und Tageswechsel',()=>{
  const learning=Array.from({length:10},(_,i)=>({id:i,events:[{
    stage:i<5?2:3,difficult:i===1,pausedOn:i===0?10:null,rating:i<5?'partial':'known'
  }]}));
  const select=options=>practiceCards(learning,{learning},{day:10,...options});
  const ids=select({});
  assert.equal(new Set(ids).size,5);
  assert.equal(ids.filter(id=>id<5).length,3);
  assert.deepEqual(select({focused:true}),[1]);
  assert.equal(select({size:20}).length,9);
  assert.ok(select({size:20,day:11}).includes(0));
});

test('Zusatzrunde bleibt nach Sicherung unabhängig, Rücknahme exakt, neue Karten zuerst',async()=>{
  await saveSubject('Bio','leaf');
  const subjectId=(await listSubjects()).subjects[0].id;
  const scope={subjectId,size:3,random:()=>0};
  const add=()=>saveCard({subjectId,frontText:'Frage',backText:'Antwort'});
  const read=async()=> (await readBackup()).data;
  for(let i=0;i<3;i++) await add();
  const first=await startRound(scope);
  for(let i=0;i<3;i++) await rateCard(first,i,'known',10);
  const base=await read();
  const practice=prepareChoice(base,scope);
  assert.ok(practice.practice);
  const saved=await rateCard(practice,0,'again',5);
  await undoRating(practice,0,saved);
  assert.deepEqual(await read(),base);
  await rateCard(practice,0,'again',5);
  await rateCard(practice,1,'partial',10);
  const before=await read();
  const last=await rateCard(practice,2,'known',15);
  await undoRating(practice,2,last);
  assert.deepEqual(await read(),before);
  await rateCard(practice,2,'known',15);
  const backup=await readBackup();
  await restoreBackup(backup);
  const current=await read();
  assert.equal(recommendation(current,scope).total,60);
  assert.deepEqual(current.learning.map(row=>row.events),base.learning.map(row=>row.events));
  for (const day of [localDay(),localDay()+1])
    assert.deepEqual(prepareRound(current,{...scope,day}),prepareRound(base,{...scope,day}));
  backup.data.learning[0].practice[0].seconds=-1;
  assert.throws(()=>validateBackup(backup));
  await add();
  assert.equal(prepareChoice(await read(),scope).ids.length,1);
  assert.ok(!prepareChoice(await read(),scope).practice);
});

for (const [count,seconds,reaction] of [[10,1,'small'],[25,1,'medium'],[50,1,'large'],[10,60,'break'],[30,60,'goal']]) {
  test('Lucy bei '+count+' Bewertungen, '+reaction,()=>{
    const events=Array.from({length:count},(_,i)=>({at:new Date(i*seconds*1000).toISOString(),day:0,round:i===0?1:-i,seconds}));
    const state={learning:[{id:1,events:events.slice(0,1),practice:events.slice(1)}]};
    assert.equal(completeRound(state,{},events.at(-1)),reaction);
  });
}
