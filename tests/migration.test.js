import 'fake-indexeddb/auto';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readBackup,restoreBackup,validateBackup} from '../js/backup.js';
import {startRound,rateCard} from '../js/learning/session.js';
import {transferCard,deleteCard,purgeCard} from '../js/cards.js';
import {subjectTransaction} from '../js/database.js?v=0.3.0-beta.4';

test('Update aus Schema 1, Lernen, Sicherung und Kartenlebenszyklus',async()=>{
  const date=new Date().toISOString();
  const base={createdAt:date,updatedAt:date};
  const data={subjects:['s','t'].map(id=>({...base,id,name:id,icon:'book'})),topics:[],
    cards:[{...base,id:'c',subjectId:'s',topicId:null,number:1,frontText:'Frage',backText:'Antwort'}],
    trash:[],images:[],settings:[{key:'created-card-count',value:1}]};
  await new Promise((resolve,reject)=>{
    const request=indexedDB.open('miau',1);
    request.onerror=()=>reject(request.error);
    request.onupgradeneeded=()=>{
      for(const [name,rows] of Object.entries(data)){
        const store=request.result.createObjectStore(name,{keyPath:name==='settings'?'key':'id'});
        for(const row of rows)store.add(row);
      }
    };
    request.onsuccess=()=>{request.result.close();resolve();};
  });
  assert.deepEqual((await readBackup()).data,{...data,learning:[]});
  const options={subjectId:'s'};
  for(let i=0;i<3;i++){
    const session=await startRound(options);
    assert.deepEqual(session.ids,['c']);
    await rateCard(session,0,'again',12);
    await assert.rejects(rateCard(session,0,'known'));
  }
  assert.deepEqual((await startRound(options)).ids,[]);
  const backup=await readBackup();
  validateBackup(backup);
  const broken=structuredClone(backup);
  broken.data.learning[0].events[0].stage=9;
  await assert.rejects(restoreBackup(broken));
  assert.deepEqual((await readBackup()).data,backup.data);
  await assert.rejects(subjectTransaction((state,subjects,trash,topics,cards)=>{
    cards.delete('c');throw Error('Abbruch');
  }));
  assert.deepEqual((await readBackup()).data,backup.data);
  await transferCard('c','t',null,true);
  await transferCard('c','t',null);
  const moved=(await readBackup()).data;
  assert.equal(moved.cards.length,2);
  assert.deepEqual(moved.learning,backup.data.learning);
  await deleteCard('c');
  const trashed=(await readBackup()).data;
  assert.deepEqual(trashed.learning,backup.data.learning);
  await purgeCard(trashed.trash[0].id);
  assert.deepEqual((await readBackup()).data.learning,[]);
  // Schreibfehler nach dem Leeren erzwingen, um den vollständigen Rollback zu prüfen.
  const beforeFailure=(await readBackup()).data;
  const original=IDBObjectStore.prototype.add;
  try {
    IDBObjectStore.prototype.add=function(row) {
      if(this.name==='learning')throw Error('Simulierter Schreibfehler');
      return original.call(this,row);
    };
    await assert.rejects(restoreBackup(backup),/Schreibfehler/);
  } finally { IDBObjectStore.prototype.add=original; }
  assert.deepEqual((await readBackup()).data,beforeFailure);
  await restoreBackup(JSON.parse(JSON.stringify(backup)));
  assert.deepEqual((await readBackup()).data,backup.data);
  await restoreBackup({format:'miau-backup',formatVersion:1,schemaVersion:1,data});
  assert.deepEqual((await readBackup()).data,{...data,learning:[]});
});
