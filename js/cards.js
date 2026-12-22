import {subjectTransaction} from './database.js?v=0.4.0-beta.1';
import {activeSubjects} from './subjects.js?v=0.4.0-beta.1';
import {activeTopics} from './topics.js?v=0.4.0-beta.1';

// Gelöschte Eltern verbergen ihre Karten, ohne deren Identität zu verändern.
export function activeCards(state, subjectId, topicId = undefined) {
  const deleted = new Set(state.trash.filter(e=>e.rootType==='card').map(e=>e.rootId));
  const subjects = new Set(activeSubjects(state).map(s=>s.id));
  return state.cards.filter(c=>subjects.has(c.subjectId) && !deleted.has(c.id) &&
    (!c.topicId || activeTopics(state,c.subjectId).some(t=>t.id===c.topicId)) &&
    (subjectId===undefined || c.subjectId===subjectId) && (topicId===undefined || c.topicId===topicId));
}
export function validateAssignment(state, subjectId, topicId) {
  if (!activeSubjects(state).some(s=>s.id===subjectId)) throw new Error('Bitte ein verfügbares Fach wählen.');
  if (topicId && !activeTopics(state,subjectId).some(t=>t.id===topicId)) throw new Error('Bitte ein gültiges Thema wählen.');
}
export function validateCard(state, data) {
  const {subjectId, topicId=null, frontText, backText}=data;
  validateAssignment(state,subjectId,topicId);
  if(typeof frontText!=='string'||typeof backText!=='string'||!frontText.trim()||!backText.trim()) throw new Error('Bitte beide Kartenseiten ausfüllen.');
  return {subjectId,topicId:topicId||null,frontText:frontText.trim(),backText:backText.trim()};
}
function requireCard(state,id) {
  const card=activeCards(state).find(c=>c.id===id);
  if(!card) throw new Error('Karte nicht verfügbar.');
  return card;
}
export async function saveCard(data,id=null) {
  let milestone=false;
  await subjectTransaction((state,subjects,trash,topics,cards,settings)=>{
    const old=id?requireCard(state,id):null;
    const now=new Date().toISOString();
    cards.put({...old,...validateCard(state,data),id:id||crypto.randomUUID(),frontImageId:null,backImageId:null,createdAt:old?.createdAt||now,updatedAt:now});
    if(!id){const value=(state.settings.find(s=>s.key==='created-card-count')?.value||0)+1; settings.put({key:'created-card-count',value}); milestone=value%5===0;}
  });
  return {milestone};
}
// Eine Verschiebung behält die Identität; nur eine Kopie erhält eine neue ID.
export function transferredCard(state,id,subjectId,topicId,copyId=null,now=new Date().toISOString()) {
  const old=requireCard(state,id); validateAssignment(state,subjectId,topicId);
  const card={...old,subjectId,topicId:topicId||null,id:copyId||id,createdAt:copyId?now:old.createdAt,updatedAt:now};
  if (copyId) delete card.importId;
  return card;
}
export function transferCard(id,subjectId,topicId,copy=false) {
  return subjectTransaction((state,subjects,trash,topics,cards)=>{
    cards.put(transferredCard(state,id,subjectId,topicId,copy?crypto.randomUUID():null));
  });
}
export function deleteCard(id) {
  return subjectTransaction((state,subjects,trash)=>{
    requireCard(state,id);
    trash.add({id:crypto.randomUUID(),rootType:'card',rootId:id,deletedAt:new Date().toISOString(),affectedIds:[id],previousAssignments:{}});
  });
}
export function restoreCard(entryId,subjectId,topicId) {
  return subjectTransaction((state,subjects,trash,topics,cards)=>{
    const entry=state.trash.find(e=>e.id===entryId&&e.rootType==='card');
    const card=state.cards.find(c=>c.id===entry?.rootId);
    if(!card) throw new Error('Karte nicht verfügbar.');
    validateAssignment(state,subjectId,topicId);
    cards.put({...card,subjectId,topicId:topicId||null,updatedAt:new Date().toISOString()}); trash.delete(entryId);
  });
}
export function purgeCard(entryId) {
  return subjectTransaction((state,subjects,trash,topics,cards)=>{
    const entry=state.trash.find(e=>e.id===entryId&&e.rootType==='card');
    if(!entry) throw new Error('Karte nicht im Papierkorb.');
    cards.delete(entry.rootId); trash.delete(entryId);
  });
}
