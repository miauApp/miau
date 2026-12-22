import 'fake-indexeddb/auto';
import test from 'node:test';
import assert from 'node:assert/strict';
import {exportCards,previewImport,importCards} from '../js/exchange.js';
import {listSubjects} from '../js/subjects.js';
import {saveCard,deleteCard,transferCard} from '../js/cards.js';
import {readBackup,restoreBackup,validateBackup} from '../js/backup.js';
import {startRound,rateCard} from '../js/learning/session.js';

const file={format:'miau-cards',version:1,subject:'Bio',icon:'leaf',cards:[
  {topic:'Vögel',frontText:'Frage',backText:'Antwort',sourceId:'pc-1'},
  {topic:null,frontText:'Zweite',backText:'Zwei',sourceId:'pc-2'}
]};
const read=async()=> (await readBackup()).data;

test('Ungültige Pakete und Sicherungen ändern nichts',async()=>{
  const state=await read();
  for (const bad of [null,{format:'miau-backup'},{...file,version:2},{...file,cards:[]},
    {...file,cards:[...file.cards,{topic:null,frontText:' ',backText:'A'}]}])
    await assert.rejects(importCards(bad,{}));
  assert.deepEqual(await read(),state);
});

test('Vorschau, neues Fach, einzelne Themen und Wiederholung ohne Duplikate',async()=>{
  const plan=previewImport(await listSubjects(),file);
  assert.equal(plan.count,2);
  assert.equal((await read()).cards.length,0);
  await importCards(file,plan);
  const state=await read();
  const id=state.subjects[0].id;
  assert.equal(state.topics.length,1);
  assert.equal(state.learning.length,0);
  assert.deepEqual(exportCards(state,id,state.topics[0].id).cards,[file.cards[0]]);
  assert.deepEqual(exportCards(state,id,null).cards,[file.cards[1]]);
  const again=previewImport(state,file);
  assert.equal(again.count,0);
  await importCards(file,again);
  assert.deepEqual(await read(),state);
  const repeated={...file,cards:[file.cards[0],file.cards[0]]};
  assert.equal(previewImport({...state,cards:[]},repeated).count,1);
});

test('Geänderte Fragen und Antworten bleiben mit Lernstand erhalten, neue Karten kommen hinzu',async()=>{
  const state=await read();
  const card=state.cards.find(c=>c.importId==='pc-1');
  await rateCard(await startRound({subjectId:card.subjectId,topicId:card.topicId}),0,'known');
  await saveCard({...card,frontText:'Lokal geändert'},card.id);
  const before=await read();
  const revised={...file,subject:'BIO',cards:[file.cards[0],{...file.cards[1],backText:'Geändert'},
    {topic:'vögel',frontText:'Neu',backText:'Drei'}]};
  const plan=previewImport(before,revised);
  assert.deepEqual(plan.rows.map(c=>c.status),['changed','changed','new']);
  await importCards(revised,plan);
  const backup=await readBackup();
  validateBackup(backup);
  await restoreBackup(backup);
  const after=await read();
  assert.deepEqual(after.learning,before.learning);
  assert.deepEqual(after.cards.find(c=>c.id===card.id),before.cards.find(c=>c.id===card.id));
  assert.equal(after.topics.length,1);
  assert.equal(after.cards.find(c=>c.frontText==='Neu').number,2);
  assert.equal(previewImport(after,revised).count,0);
  assert.throws(()=>validateBackup(file));
});

test('Veraltete Vorschau bricht ab, Kopien haben eigene Herkunft, Papierkorb entfällt im Export',async()=>{
  const state=await read();
  const card=state.cards.find(c=>c.importId==='pc-2');
  const plan=previewImport(state,file);
  await transferCard(card.id,card.subjectId,null,true);
  await deleteCard(card.id);
  const changed=await read();
  assert.equal(exportCards(changed,card.subjectId,null).cards.length,1);
  assert.notEqual(exportCards(changed,card.subjectId,null).cards[0].sourceId,'pc-2');
  const modified={...file,cards:[{...file.cards[1],frontText:'Andere Frage'}]};
  await assert.rejects(importCards(modified,plan));
  assert.deepEqual(await read(),changed);
});
