import {practiceCards,nextPracticeRound,checkPractice} from './practice.js?v=0.4.0-beta.1';
import {completeRound} from './motivation.js?v=0.4.0-beta.1';
import {subjectTransaction} from '../database.js?v=0.4.0-beta.1';
import {activeCards} from '../cards.js?v=0.4.0-beta.1';
import {evaluate,planRound,localDay,available} from './scheduler.js?v=0.4.0-beta.1';
import {rules} from './config.js?v=0.4.0-beta.1';

// Die letzte Leistung wird je Lernbereich ermittelt. Die globale Nummer verhindert doppelte Bewertungen.
export function prepareRound(state, {subjectId,topicId,...options}) {
  const cards=activeCards(state,subjectId,topicId);
  const histories=new Map(state.learning.map(row=>[row.id,row.events]));
  const round=nextRound(state);
  const latest=cards.map(card=>histories.get(card.id)?.at(-1)).filter(Boolean);
  const previousRound=latest.reduce((max,event)=>Math.max(max,event.round),0);
  const previous=latest.filter(event=>event.round===previousRound).map(event=>event.rating);
  const selected=planRound(cards,histories,{...options,round,previous});
  // Wenn nach dieser Runde nichts mehr ansteht, ist die Einheit kurz.
  const remaining=cards.filter(card=>!selected.includes(card));
  const hasMore=planRound(remaining,histories,{...options,round:round+1,random:()=>0}).length>0;
  return {round,ids:selected.map(card=>card.id),subjectId,topicId,
    short:options.remainingRounds<=rules.shortUnitRounds || !hasMore};
}

// Nur nach ausdrücklicher Auswahl eine Zusatzrunde zulassen.
export function prepareChoice(state,scope) {
  const regular=prepareRound(state,scope);
  if (regular.ids.length) return regular;
  const cards=activeCards(state,scope.subjectId,scope.topicId);
  const ids=practiceCards(cards,state,scope);
  return {...regular,ids,practice:ids.length>0,regularRound:regular.round,round:nextPracticeRound(state)};
}

export async function startRound(options) {
  return prepareRound(await subjectTransaction(null,true),options);
}

// Eine Bewertung pro Transaktion. Bei veraltetem Fenster keine neueren Daten überschreiben.
export async function rateCard(session,index,rating,seconds=0,at=new Date()) {
  let saved;
  await subjectTransaction((state,subjects,trash,topics,cards,settings,learning)=>{
    const id=session.ids[index];
    if (!activeCards(state,session.subjectId,session.topicId).some(card=>card.id===id))
      throw new Error('Karte nicht verfügbar.');
    const existing=state.learning.find(row=>row.id===id);
    if (session.practice) {
      checkPractice(state,session,index);
      const day=localDay(at);
      if (!existing || existing.events.at(-1).pausedOn===day || !Object.hasOwn(rules.points,rating) ||
          !Number.isFinite(seconds) || seconds<0) throw new Error('Bewertung ist nicht möglich.');
      saved={at:at.toISOString(),day,round:session.round,rating,seconds};
      existing.practice ??= [];
      existing.practice.push(saved);
      if (index===session.ids.length-1) saved.reaction=completeRound(state,session,saved);
      learning.put(existing);
      return;
    }
    const current=state.learning.filter(row=>row.events.at(-1).round===session.round);
    if (current.length!==index || current.some(row=>!session.ids.slice(0,index).includes(row.id)) ||
        state.learning.some(row=>row.events.at(-1).round>session.round))
      throw new Error('Die Runde hat sich geändert.');
    const events=state.learning.find(row=>row.id===id)?.events ?? [];
    saved=evaluate(events,{rating,round:session.round,short:session.short,seconds,at});
    const row={...existing,id,events:[...events,saved]};
    if (index===session.ids.length-1) {
      const learningRows=state.learning.filter(item=>item.id!==id).concat(row);
      saved.reaction=completeRound({...state,learning:learningRows},session,saved);
    }
    learning.put(row);
  },true);
  return saved;
}

function nextRound(state) {
  return state.learning.reduce((next,row)=>Math.max(next,row.events.at(-1).round+1),1);
}

export function counts(state,options={},day=localDay()) {
  const latest=new Map(state.learning.map(row=>[row.id,row.events.at(-1)]));
  const round=nextRound(state);
  let fresh=0,due=0,difficult=0;
  for (const card of activeCards(state,options.subjectId,options.topicId)) {
    const event=latest.get(card.id);
    if (!event) fresh++;
    else if (available(event,day,round)) {
      due++;
      if (event.difficult) difficult++;
    }
  }
  return {fresh,due,difficult};
}

export function rememberSize(size) {
  if (!rules.sizes.includes(size)) throw new Error('Ungültige Rundengröße.');
  return subjectTransaction((state,subjects,trash,topics,cards,settings)=>{
    settings.put({key:'round-size',value:size});
  });
}

// Nur das zuletzt geschriebene Ereignis der offenen Runde darf entfallen.
// Damit werden auch Fehlerserie, Tagespause und Fälligkeit atomar zurückgesetzt.
export function undoRating(session,index,expected) {
  return subjectTransaction((state,subjects,trash,topics,cards,settings,learning)=>{
    const id=session.ids[index];
    const row=state.learning.find(item=>item.id===id);
    if (session.practice) {
      checkPractice(state,session,index+1);
      const last=row?.practice?.at(-1);
      if (!last || last.at!==expected.at || last.rating!==expected.rating || last.round!==expected.round)
        throw new Error('Die Runde hat sich geändert.');
      row.practice.pop();
      if (!row.practice.length) delete row.practice;
      learning.put(row);
      return;
    }
    const events=row?.events;
    const latest=events?.at(-1);
    const current=state.learning.filter(row=>row.events.at(-1).round===session.round);
    if (!latest || latest.round!==session.round || latest.at!==expected.at ||
        latest.rating!==expected.rating || nextRound(state)!==session.round+1 ||
        current.length!==index+1 || current.some(row=>!session.ids.slice(0,index+1).includes(row.id)))
      throw new Error('Die Runde hat sich geändert. Bitte öffne die Auswahl erneut.');
    if (events.length===1) learning.delete(id);
    else learning.put({...row,events:events.slice(0,-1)});
  },true);
}
