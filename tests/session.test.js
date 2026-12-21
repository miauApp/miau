import 'fake-indexeddb/auto';
import test from 'node:test';
import assert from 'node:assert/strict';
import {saveSubject,listSubjects} from '../js/subjects.js';
import {saveCard} from '../js/cards.js';
import {readBackup,validateBackup,restoreBackup} from '../js/backup.js';
import {startRound,rateCard,undoRating,rememberSize,counts} from '../js/learning/session.js';

test('Rundengröße bleibt nach Wiederherstellung erhalten',async()=>{
  await rememberSize(15);
  const backup=await readBackup();
  await rememberSize(3);
  await restoreBackup(backup);
  assert.equal((await readBackup()).data.settings.find(s=>s.key==='round-size').value,15);
  backup.data.settings.find(s=>s.key==='round-size').value=0;
  assert.throws(()=>validateBackup(backup));
  assert.throws(()=>rememberSize(4));
});

test('Rücknahme entfernt die Tagespause und stellt die Historie exakt wieder her',async()=>{
  await saveSubject('Bio','leaf');
  const subjectId=(await listSubjects()).subjects[0].id;
  await saveCard({subjectId,frontText:'Frage',backText:'Antwort'});
  const scope={subjectId,topicId:null};
  const first=await startRound(scope);
  const event=await rateCard(first,0,'known');
  await undoRating(first,0,event);
  assert.deepEqual(counts((await readBackup()).data,scope),{due:0,fresh:1,difficult:0});
  await rateCard(first,0,'again');
  await rateCard(await startRound(scope),0,'again');
  const before=await readBackup(), third=await startRound(scope);
  const pause=await rateCard(third,0,'again');
  assert.equal((await startRound(scope)).ids.length,0);
  await assert.rejects(undoRating(first,0,event));
  await undoRating(third,0,pause);
  assert.deepEqual((await readBackup()).data,before.data);
  assert.equal((await startRound(scope)).ids.length,1);
  await rateCard(third,0,'partial');
  await assert.rejects(undoRating(third,0,pause));
});

test('Frühere Bewertung derselben Runde bleibt vor versehentlicher Rücknahme geschützt',async()=>{
  await saveSubject('Mathe','math');
  const subjectId=(await listSubjects()).subjects.find(s=>s.name==='Mathe').id;
  for (const frontText of ['A','B']) await saveCard({subjectId,frontText,backText:'Antwort'});
  const session=await startRound({subjectId});
  assert.equal(session.ids.length,2);
  const a=await rateCard(session,0,'partial');
  const b=await rateCard(session,1,'known');
  await assert.rejects(undoRating(session,0,a));
  await undoRating(session,1,b);
  await undoRating(session,0,a);
  assert.equal(counts((await readBackup()).data,{subjectId}).fresh,2);
});
