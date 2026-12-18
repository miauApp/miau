// Nummern gehören zum Thema, beziehungsweise zum Fach ohne Thema.
export const numberScope = card => card.topicId ? `topic:${card.topicId}` : `subject:${card.subjectId}`;
export function createNumberAllocator(cards, settings, persist) {
  const counters = new Map(settings.filter(s=>s.key.startsWith('card-number:')).map(s=>[s.key,s.value]));
  const keyFor = card => 'card-number:'+numberScope(card);
  for(const card of cards) if(Number.isSafeInteger(card.number)&&card.number>0) {
    const key=keyFor(card); counters.set(key,Math.max(counters.get(key)||0,card.number));
  }
  function assign(card,old) {
    if(old && numberScope(old)===numberScope(card) && Number.isSafeInteger(old.number)&&old.number>0) return {...card,number:old.number};
    const key=keyFor(card), value=(counters.get(key)||0)+1;
    counters.set(key,value); persist({key,value}); return {...card,number:value};
  }
  return assign;
}
export function migrateNumbers(cards,assign,write) {
  for(const card of [...cards].sort((a,b)=>(a.createdAt||'').localeCompare(b.createdAt||'')||a.id.localeCompare(b.id))) {
    if(!Number.isSafeInteger(card.number)||card.number<1) {const updated=assign(card); Object.assign(card,updated); write(updated);}
  }
}
export function cardSignature(state,card) {
  const name=card.topicId ? state.topics.find(t=>t.id===card.topicId)?.name : state.subjects.find(s=>s.id===card.subjectId)?.name;
  return `${name||'Ohne Zuordnung'} · ${String(card.number).padStart(2,'0')}`;
}
