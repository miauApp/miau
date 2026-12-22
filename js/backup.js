import {openDatabase} from './database.js?v=0.4.0-beta.1';
import {validHistory} from './learning/history.js?v=0.4.0-beta.1';
import {rules} from './learning/config.js?v=0.4.0-beta.1';
const legacyNames=['subjects','topics','cards','images','trash','settings'];
const names=[...legacyNames,'learning'];
const validText=v=>typeof v==='string'&&v.trim().length>0;
const integer=v=>Number.isSafeInteger(v)&&v>=0;
export function validateBackup(file){
  const fail=()=>{throw new Error('Ungültige oder nicht unterstützte Sicherungsdatei.');};
  if(file?.format!=='miau-backup'||![1,2].includes(file.formatVersion)||file.schemaVersion!==file.formatVersion||!file.data)fail();
  const d=file.data;
  const expected=file.formatVersion===1?legacyNames:names;
  if(Object.keys(d).length!==expected.length)fail();
  for(const name of expected){
    if(!Array.isArray(d[name]))fail();
    const keys=new Set();for(const row of d[name]){const key=row?.[name==='settings'?'key':'id'];if(!validText(key)||keys.has(key))fail();keys.add(key);}
  }
  if(d.images.length)fail(); // Fotokarten sind in dieser Version noch nicht unterstützt.
  const subjects=new Set(d.subjects.map(s=>s.id)),topics=new Map(d.topics.map(t=>[t.id,t.subjectId]));
  const dates=r=>validText(r.createdAt)&&validText(r.updatedAt)&&Number.isFinite(Date.parse(r.createdAt))&&Number.isFinite(Date.parse(r.updatedAt));
  for(const s of d.subjects)if(!validText(s.name)||!validText(s.icon)||!dates(s))fail();
  for(const t of d.topics)if(!validText(t.name)||!subjects.has(t.subjectId)||!dates(t))fail();
  const numbers=new Set();
  for(const c of d.cards){const key=JSON.stringify([c.topicId||c.subjectId,c.number]);if((c.importId!==undefined&&(!validText(c.importId)||c.importId.length>256))||!subjects.has(c.subjectId)||(c.topicId!==null&&topics.get(c.topicId)!==c.subjectId)||!validText(c.frontText)||!validText(c.backText)||c.frontImageId!=null||c.backImageId!=null||!dates(c)||!integer(c.number)||!c.number||numbers.has(key))fail();numbers.add(key);}
  const roots={subject:subjects,topic:new Set(topics.keys()),card:new Set(d.cards.map(c=>c.id))};
  for(const t of d.trash)if(!Object.hasOwn(roots,t.rootType)||!roots[t.rootType].has(t.rootId)||!Array.isArray(t.affectedIds)||!validText(t.deletedAt)||!t.previousAssignments||typeof t.previousAssignments!=='object')fail();
  for(const s of d.settings){
    if(file.formatVersion===2 && s.key==='round-size' && rules.sizes.includes(s.value)) continue;
    if(!(s.key==='created-card-count'||s.key.startsWith('card-number:'))||!integer(s.value))fail();
  }
  if(file.formatVersion===2) {
    for(const row of d.learning) if(!roots.card.has(row.id)||!validHistory(row.events)||
      (row.practice!==undefined && !validHistory(row.practice,true)))fail();
  }
  return d;
}
export async function readBackup(){
  const db=await openDatabase();
  return new Promise((resolve,reject)=>{const tx=db.transaction(names,'readonly');const requests=names.map(n=>tx.objectStore(n).getAll());tx.onabort=()=>reject(tx.error);tx.oncomplete=()=>resolve({format:'miau-backup',formatVersion:2,schemaVersion:2,exportedAt:new Date().toISOString(),data:Object.fromEntries(names.map((n,i)=>[n,requests[i].result]))});});
}
export async function restoreBackup(file){
  const data={learning:[],...validateBackup(structuredClone(file))},db=await openDatabase();
  return new Promise((resolve,reject)=>{const tx=db.transaction(names,'readwrite');tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error||new Error('Wiederherstellung abgebrochen.'));try{for(const n of names){const store=tx.objectStore(n);store.clear();for(const row of data[n])store.add(row);}}catch(error){tx.abort();reject(error);}});
}

// Lokale Uhrzeit, mit Sekunden und Millisekunden zur Unterscheidung naher Exporte.
export function backupFilename(date = new Date(), precaution = false) {
  const pad = (value, length = 2) => String(value).padStart(length, '0');
  const day = `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}`;
  const time = `${pad(date.getHours())}-${pad(date.getMinutes())}-${pad(date.getSeconds())}-${pad(date.getMilliseconds(),3)}`;
  return `${day}_${time}_miau-${precaution?'vorsicherung':'sicherung'}.json`;
}
