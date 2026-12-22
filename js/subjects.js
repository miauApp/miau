import { subjectTransaction } from './database.js?v=0.3.0-beta.5';
export const icons = {'book':'Buch','math':'Mathematik','globe':'Geografie','leaf':'Biologie','language':'Sprache','music':'Musik','science':'Naturwissenschaft','sport':'Sport','history':'Geschichte','art':'Kunst','computer':'Informatik'};
export function activeSubjects(state) {
  const deleted = new Set(state.trash.filter(item => item.rootType === 'subject').map(item => item.rootId));
  return state.subjects.filter(item => !deleted.has(item.id)).sort((a,b) => a.name.localeCompare(b.name,'de'));
}
export function validateSubject(state, name, icon, id) {
  name = name.trim();
  if (!name || name.length > 80) throw new Error('Bitte einen Fachnamen mit 1 bis 80 Zeichen eingeben.');
  if (!Object.hasOwn(icons,icon)) throw new Error('Bitte ein gültiges Symbol wählen.');
  if (activeSubjects(state).some(item => item.id !== id && item.name.toLocaleLowerCase('de') === name.toLocaleLowerCase('de'))) throw new Error('Dieses Fach gibt es bereits.');
  return name;
}
export const listSubjects = () => subjectTransaction();
export function saveSubject(name, icon, id = null) {
  return subjectTransaction((state, subjects) => {
    name = validateSubject(state,name,icon,id);
    const existing = activeSubjects(state).find(item => item.id === id);
    if (id && !existing) throw new Error('Das Fach ist nicht mehr verfügbar.');
    const now = new Date().toISOString();
    subjects.put({id:id || crypto.randomUUID(), name, icon, createdAt:existing?.createdAt || now, updatedAt:now});
  });
}
export function deleteSubject(id) {
  return subjectTransaction((state, subjects, trash) => {
    if (!activeSubjects(state).some(item => item.id === id)) throw new Error('Das Fach ist nicht mehr verfügbar.');
    trash.add({id:crypto.randomUUID(), rootType:'subject', rootId:id, deletedAt:new Date().toISOString(), affectedIds:[id], previousAssignments:{}});
  });
}
export function restoreSubject(id, name) {
  return subjectTransaction((state, subjects, trash) => {
    const entry = state.trash.find(item => item.id === id && item.rootType === 'subject');
    const subject = state.subjects.find(item => item.id === entry?.rootId);
    if (!subject) throw new Error('Das Fach ist nicht mehr verfügbar.');
    name = validateSubject(state,name,subject.icon,subject.id);
    subjects.put({...subject,name,updatedAt:new Date().toISOString()});
    trash.delete(id);
  });
}
export function purgeSubject(id) {
  return subjectTransaction((state, subjects, trash, topics, cards) => {
    const entry = state.trash.find(item => item.id === id && item.rootType === 'subject');
    if (!entry) throw new Error('Das Fach ist nicht mehr im Papierkorb.');
    // Endgültiges Löschen umfasst auch separat gelöschte Themen des Fachs.
    const cardIds=new Set(state.cards.filter(c=>c.subjectId===entry.rootId).map(c=>c.id));
    for(const id of cardIds) cards.delete(id);
    for(const item of state.trash) if(item.rootType==='card'&&cardIds.has(item.rootId)) trash.delete(item.id);
    const ids = new Set(state.topics.filter(t => t.subjectId === entry.rootId).map(t => t.id));
    for (const topicId of ids) topics.delete(topicId);
    for (const item of state.trash) if (item.rootType === 'topic' && ids.has(item.rootId)) trash.delete(item.id);
    subjects.delete(entry.rootId); trash.delete(id);
  });
}
