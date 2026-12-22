import {subjectTransaction} from './database.js?v=0.4.0-beta.1';
import {activeCards} from './cards.js?v=0.4.0-beta.1';
import {activeSubjects,icons} from './subjects.js?v=0.4.0-beta.1';
import {activeTopics} from './topics.js?v=0.4.0-beta.1';

export const maxBytes=20*1024*1024;
const format='miau-cards';
const key=name=>name.trim().normalize('NFC').toLocaleLowerCase('de');
const validText=value=>typeof value==='string' && value.trim().length>0;
const validName=value=>validText(value) && value.trim().length<=80;
const invalid=()=>{throw new Error('Ungültiges Kartenpaket. Bitte prüfe die Datei.');};

// Ausschließlich aktive Texte, Zuordnung und Herkunft übertragen.
export function exportCards(state,subjectId,topicId) {
  const subject=activeSubjects(state).find(item=>item.id===subjectId);
  const names=new Map(activeTopics(state,subjectId).map(t=>[t.id,t.name]));
  const cards=activeCards(state,subjectId,topicId)
    .sort((a,b)=>a.createdAt.localeCompare(b.createdAt)||a.number-b.number)
    .map(c=>({sourceId:c.importId ?? c.id,topic:names.get(c.topicId) ?? null,
      frontText:c.frontText,backText:c.backText}));
  if (!subject || !cards.length) throw new Error('Hier gibt es keine Karten zum Exportieren.');
  return {format,version:1,subject:subject.name,icon:subject.icon,cards};
}

function parsePackage(file) {
  if (file?.format==='miau-backup') throw new Error('Das ist eine Datensicherung. Wähle eine Datei aus „Karten exportieren“.');
  if (file?.format!==format || file.version!==1 || !validName(file.subject) ||
      typeof file.icon!=='string' || !Object.hasOwn(icons,file.icon) ||
      !Array.isArray(file.cards) || !file.cards.length) invalid();
  return file.cards.map(card=>{
    if (!validText(card?.frontText) || !validText(card.backText) ||
        (card.topic!==null && !validName(card.topic)) ||
        (card.sourceId!==undefined && (!validText(card.sourceId)||card.sourceId.length>256))) invalid();
    return {sourceId:card.sourceId,topic:card.topic?.trim() ?? null,
      frontText:card.frontText.trim(),backText:card.backText.trim()};
  });
}

const questionKey=(topic,front)=>JSON.stringify([topic===null?null:key(topic),front.trim().normalize('NFC')]);

export function previewImport(state,file) {
  const incoming=parsePackage(file);
  const subject=activeSubjects(state).find(s=>key(s.name)===key(file.subject));
  const topics=subject ? activeTopics(state,subject.id) : [];
  const topicNames=new Map(topics.map(t=>[t.id,t.name]));
  const bySource=new Map(), answers=new Map();
  for (const card of activeCards(state)) {
    bySource.set(card.id,card);
    if (card.importId) bySource.set(card.importId,card);
    if (card.subjectId!==subject?.id) continue;
    const id=questionKey(topicNames.get(card.topicId) ?? null,card.frontText);
    if (!answers.has(id)) answers.set(id,new Set());
    answers.get(id).add(card.backText);
  }
  const rows=incoming.map(card=>{
    const existing=card.sourceId && bySource.get(card.sourceId);
    const id=questionKey(card.topic,card.frontText);
    const known=answers.get(id);
    let status='new';
    if (existing) {
      status=existing.frontText===card.frontText && existing.backText===card.backText ? 'duplicate':'changed';
    } else if (known) status=known.has(card.backText)?'duplicate':'changed';
    else {
      answers.set(id,new Set([card.backText]));
      if (card.sourceId) bySource.set(card.sourceId,card);
    }
    return {...card,status};
  });
  return {subject:subject?.name ?? file.subject.trim(),subjectId:subject?.id,icon:file.icon,
    topics:topics.map(t=>[key(t.name),t.id]),rows,count:rows.filter(r=>r.status==='new').length};
}

// Die Vorschau im selben Schreibvorgang nochmals prüfen. Kein teilweise übernommenes Paket.
export async function importCards(file,preview) {
  await subjectTransaction((state,subjects,trash,topics,cards)=>{
    const plan=previewImport(state,file);
    if (JSON.stringify(plan)!==JSON.stringify(preview))
      throw new Error('Der Bestand hat sich geändert. Bitte wähle die Datei erneut aus.');
    if (!plan.count) return;
    const now=new Date().toISOString();
    const create=()=>({id:crypto.randomUUID(),createdAt:now,updatedAt:now});
    const subjectId=plan.subjectId ?? crypto.randomUUID();
    if (!plan.subjectId) subjects.add({...create(),id:subjectId,name:plan.subject,icon:plan.icon});
    const ids=new Map(plan.topics);
    for (const row of plan.rows) {
      if (row.status!=='new') continue;
      let topicId=null;
      if (row.topic!==null) {
        const name=key(row.topic);
        if (!ids.has(name)) {
          const topic={...create(),name:row.topic,subjectId};
          topics.add(topic);
          ids.set(name,topic.id);
        }
        topicId=ids.get(name);
      }
      const card={...create(),subjectId,topicId,frontText:row.frontText,backText:row.backText,
        frontImageId:null,backImageId:null};
      if (row.sourceId) card.importId=row.sourceId;
      cards.put(card);
    }
  });
}
