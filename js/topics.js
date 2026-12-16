import {subjectTransaction} from './database.js';
import {activeSubjects} from './subjects.js';
export function activeTopics(state, subjectId) {
  if (!activeSubjects(state).some(s => s.id === subjectId)) return [];
  const deleted = new Set(state.trash.filter(t => t.rootType === 'topic').map(t => t.rootId));
  return state.topics.filter(t => t.subjectId === subjectId && !deleted.has(t.id)).sort((a,b)=>a.name.localeCompare(b.name,'de'));
}
export function validateTopic(state, subjectId, name, id) {
  if (!activeSubjects(state).some(s=>s.id===subjectId)) throw new Error('Bitte ein verfügbares Fach wählen.');
  name=name.trim();
  if (!name || name.length>80) throw new Error('Bitte einen Themennamen mit 1 bis 80 Zeichen eingeben.');
  if (activeTopics(state,subjectId).some(t=>t.id!==id && t.name.toLocaleLowerCase('de')===name.toLocaleLowerCase('de'))) throw new Error('Dieses Thema gibt es bereits.');
  return name;
}
export function saveTopic(subjectId,name,id=null) {
  return subjectTransaction((state,subjects,trash,topics,cards)=>{
    const old=state.topics.find(t=>t.id===id);
    if(id && (!old || !activeTopics(state,old.subjectId).some(t=>t.id===id))) throw new Error('Thema nicht verfügbar.');
    name=validateTopic(state,subjectId,name,id);
    const now=new Date().toISOString();
    topics.put({id:id||crypto.randomUUID(),subjectId,name,createdAt:old?.createdAt||now,updatedAt:now});
    for(const card of state.cards.filter(c=>c.topicId===id && id!==null)) cards.put({...card,subjectId,updatedAt:now});
  });
}
export function deleteTopic(id) {
  return subjectTransaction((state,subjects,trash)=>{
    const topic=state.topics.find(t=>t.id===id);
    if(!topic || !activeTopics(state,topic.subjectId).some(t=>t.id===id)) throw new Error('Thema nicht verfügbar.');
    if(state.cards.some(c=>c.topicId===id)) throw new Error('Kartenlöschung folgt in Version 0.2.2.');
    trash.add({id:crypto.randomUUID(),rootType:'topic',rootId:id,deletedAt:new Date().toISOString(),affectedIds:[id],previousAssignments:{}});
  });
}
export function restoreTopic(entryId,subjectId,name) {
  return subjectTransaction((state,subjects,trash,topics)=>{
    const entry=state.trash.find(t=>t.id===entryId && t.rootType==='topic');
    const topic=state.topics.find(t=>t.id===entry?.rootId);
    if(!topic) throw new Error('Thema nicht verfügbar.');
    name=validateTopic(state,subjectId,name,topic.id);
    topics.put({...topic,subjectId,name,updatedAt:new Date().toISOString()}); trash.delete(entryId);
  });
}
export function purgeTopic(entryId) {
  return subjectTransaction((state,subjects,trash,topics)=>{
    const entry=state.trash.find(t=>t.id===entryId && t.rootType==='topic');
    if(!entry) throw new Error('Thema nicht im Papierkorb.');
    if(state.cards.some(c=>c.topicId===entry.rootId)) throw new Error('Kartenlöschung folgt später.');
    topics.delete(entry.rootId); trash.delete(entryId);
  });
}
