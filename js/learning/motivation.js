import {rules} from './config.js?v=0.4.0-beta.1';
import {localDay,available} from './scheduler.js?v=0.4.0-beta.1';
import {activeCards} from '../cards.js?v=0.4.0-beta.1';

// Nur sichtbare Abschnitte einer Karte zählen. Bei langem Stillstand
// endet die Messung an der letzten Interaktion plus Inaktivitätsgrenze.
export function studyClock(now=()=>performance.now()) {
  let start=null, elapsed=0;
  function pause() {
    if (start===null) return;
    elapsed+=Math.max(0,Math.min((now()-start)/1000,rules.inactivitySeconds));
    start=null;
  }
  function resume() { if (start===null) start=now(); }
  return {
    pause, resume,
    touch() { if (start!==null) { pause(); resume(); } },
    read() { pause(); return Math.round(elapsed*1000)/1000; },
    reset(seconds=0) { start=null; elapsed=seconds; }
  };
}

function today(state,day) {
  return state.learning.flatMap(row=>row.events.concat(row.practice ?? []).filter(e=>e.day===day))
    .sort((a,b)=>Date.parse(a.at)-Date.parse(b.at) || Math.abs(a.round)-Math.abs(b.round));
}

function timeBudget(events,now) {
  let total=0, unit=0, previous;
  for (const event of events) {
    const end=Date.parse(event.at);
    if ((end-previous)/1000-event.seconds>=rules.inactivitySeconds) unit=0;
    total+=event.seconds;
    unit+=event.seconds;
    if (event.breakOffered) unit=0;
    previous=end;
  }
  if ((now-previous)/1000>=rules.inactivitySeconds) unit=0;
  return {total,unit};
}

// Tageszeit über alle Fächer, Tempo getrennt nach Thema. Alte Nullwerte
// liefern keine Zeitprobe. Nur aktuell verfügbare Karten einplanen.
export function recommendation(state,scope,now=new Date()) {
  const day=localDay(now);
  const {total,unit}=timeBudget(today(state,day),now);
  const histories=new Map(state.learning.map(row=>[row.id,row.events]));
  const round=state.learning.reduce((n,row)=>Math.max(n,row.events.at(-1).round+1),1);
  const groups=new Map();
  for (const card of activeCards(state,scope.subjectId,scope.topicId)) {
    const events=histories.get(card.id) ?? [];
    const last=events.at(-1);
    const group=groups.get(card.topicId) ?? {samples:[],count:0};
    groups.set(card.topicId,group);
    for (const event of events) if (event.seconds>0) group.samples.push(event);
    if (scope.focused && !last?.difficult) continue;
    if (!last || available(last,day,round)) group.count++;
  }
  let count=0, seconds=0, repeats=0;
  for (const group of groups.values()) {
    const samples=group.samples.sort((a,b)=>b.round-a.round).slice(0,rules.sampleSize);
    const pace=samples.length ? samples.reduce((sum,e)=>sum+e.seconds,0)/samples.length : rules.secondsPerCard;
    const share=samples.filter(e=>e.rating!=='known').length/(samples.length||1);
    count+=group.count;
    seconds+=group.count*pace;
    repeats+=group.count*Math.min(rules.maxRepeatShare,share);
  }
  const pace=count ? seconds/count : rules.secondsPerCard;
  const size=scope.size ?? rules.defaultSize;
  const capacity=budget=>Math.max(1,Math.round(budget/(pace*size)));
  const daily=total>=rules.dailySeconds ? 0 :
    Math.min(Math.ceil((count+Math.round(repeats))/size),capacity(rules.dailySeconds-total));
  const rounds=Math.min(daily,Math.ceil(count/size),capacity(rules.sessionSeconds-unit));
  return {rounds,daily,total,pace};
}

// Die letzte Bewertung trägt den Rundenabschluss. Rücknahme und Sicherung
// behandeln ihn dadurch zusammen mit der Bewertung in einer Transaktion.
export function completeRound(state,session,last) {
  const events=today(state,last.day);
  const current=events.filter(e=>e.round===last.round);
  const {total,unit}=timeBudget(events,Date.parse(last.at));
  last.completed=true;
  const previous=events.filter(e=>e.completed && e!==last);
  const goal=total>=rules.dailySeconds && !previous.some(e=>e.goalReached);
  if (goal) last.goalReached=true;
  if (unit>=rules.sessionSeconds) last.breakOffered=true;
  if (goal) return 'goal';
  if (last.breakOffered) return 'break';
  const recent=previous.slice(-rules.quietRounds);
  if (rules.quietRounds && recent.some(e=>e.reaction)) return null;
  let first=false, secure=false, newCard=false;
  const seen=new Set();
  for (const {id,events:history} of state.learning) {
    seen.add(id);
    const event=history.at(-1);
    if (event.round!==last.round || event.day!==last.day) continue;
    if (history.length===1) newCard=true;
    if (!event.wasDifficult || event.rating!=='known') continue;
    const earlier=history.slice(0,-1).filter(e=>e.wasDifficult && e.rating==='known');
    if (!earlier.length) first=true;
    if (event.stage===4 && !earlier.some(e=>e.stage>=4)) secure=true;
  }
  if (secure) return 'secure';
  if (first) return 'first';
  const level=rules.milestones.findLastIndex(n=>events.length>=n && events.length-current.length<n);
  if (level>=0) return ['small','medium','large'][level];
  if (newCard && activeCards(state,session.subjectId,session.topicId).every(c=>seen.has(c.id))) return 'all';
  if (current.some(e=>e.pausedOn===last.day)) return 'rest';
  return null;
}
