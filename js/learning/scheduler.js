import {rules} from './config.js?v=0.3.0-beta.3';

// Lokales Kalenderdatum als fortlaufende Tagesnummer, unabhängig von Sommerzeit.
export function localDay(date = new Date()) {
  return Date.UTC(date.getFullYear(),date.getMonth(),date.getDate()) / 86400000;
}

export function evaluate(history, {rating, round, at = new Date(), seconds = 0, short = false}, config = rules) {
  const day = localDay(at);
  const last = history.at(-1);
  if (!Object.hasOwn(config.points,rating) || !Number.isSafeInteger(round) || round < 1 ||
      !Number.isFinite(seconds) || seconds < 0 || (last && round <= last.round) ||
      last?.pausedOn === day) throw new Error('Bewertung ist nicht möglich.');
  const known = rating === 'known';
  const again = rating === 'again';
  const streak = again ? (last?.streak ?? 0)+1 : 0;
  const misses = (last?.day === day ? last.misses : 0) + Number(again);
  let interval = last?.interval ?? -1;
  // Nach einem Fehler zunächst wieder mit einem Tag Abstand einsteigen.
  if (!known) interval = -1;
  else if (interval < 0) interval = 0;
  else if (last.lastSuccess !== day) interval = Math.min(interval+1,config.days.length-1);
  const delay = rating === 'partial' && !short ? config.partialDelay : 1;
  return {
    at:at.toISOString(), day, round, rating, seconds,
    stage:known ? Math.min(5,3+interval) : again ? 1 : 2,
    interval, dueDay:day+(known ? config.days[interval] : 0), dueRound:round+delay,
    lastSuccess:known ? day : last?.lastSuccess ?? null,
    streak, misses, pausedOn:misses >= config.pauseAfter ? day : null,
    difficult:streak >= config.difficultAfter,
    wasDifficult:Boolean(last?.wasDifficult || streak >= config.difficultAfter)
  };
}

export function newShare(ratings, config = rules) {
  const score = ratings.reduce((sum,key)=>sum+config.points[key],0)/(ratings.length || 1);
  return config.newShares.find(([minimum])=>score >= minimum)[1];
}

export function available(last, day, round, lead=Infinity, config=rules) {
  if (last.pausedOn === day || round <= last.round) return false;
  if (last.stage < 3) return day > last.day || round >= last.dueRound;
  const factor = lead >= 0 ? config.examFactors.find(([limit])=>lead <= limit)?.[1] ?? 1 : 1;
  const gap = Math.floor((last.dueDay-last.day)*factor);
  // Auch am Vortag höchstens eine erfolgreiche Wiederholung je Tag.
  return day >= last.day + Math.max(1,gap);
}

function arrange(reviews, fresh, random) {
  for (let i=reviews.length-1;i>0;i--) {
    const j=Math.floor(random()*(i+1));
    [reviews[i],reviews[j]]=[reviews[j],reviews[i]];
  }
  const easy = reviews.filter(item=>!item.last.difficult);
  const difficult = reviews.filter(item=>item.last.difficult);
  const takeKnown = () => {
    const index = easy.findIndex(item=>item.last.lastSuccess !== null);
    return index < 0 ? null : easy.splice(index,1)[0].card;
  };
  const first = takeKnown(), end = takeKnown();
  const middle = easy.map(item=>item.card);
  // Gleichmäßige Lücken, Erstellungsreihenfolge bleibt erhalten.
  const length = middle.length+fresh.length;
  fresh.forEach((card,i)=>middle.splice(Math.floor((i+1)*length/(fresh.length+1)),0,card));
  difficult.forEach(({card},i)=>middle.splice(Math.round((i+1)*(length+1)/(difficult.length+1))-1+i,0,card));
  return [first,...middle,end].filter(Boolean);
}

// Aufrufer übergibt ausschließlich aktive Karten des gewählten Bereichs.
export function planRound(cards, histories, {
  day=localDay(), round, size=rules.defaultSize, previous=[], examDay=null,
  remainingRounds=1, focused=false, random=Math.random
}, config=rules) {
  if (!config.sizes.includes(size) || !Number.isSafeInteger(round) || round<1)
    throw new Error('Ungültige Runde.');
  const lead = examDay === null ? Infinity : examDay-day;
  const fresh=[], reviews=[];
  for (const card of new Map(cards.map(c=>[c.id,c])).values()) {
    const last=histories.get(card.id)?.at(-1);
    if (!last) { if (!focused) fresh.push(card); continue; }
    if (focused && !last.difficult || !available(last,day,round,lead,config)) continue;
    const priority = last.dueDay < day ? 0 : last.stage < 3 ? last.stage : 3;
    reviews.push({card,last,priority});
  }
  fresh.sort((a,b)=>a.createdAt.localeCompare(b.createdAt));
  reviews.sort((a,b)=>a.priority-b.priority || a.last.dueDay-b.last.dueDay);
  let slots = focused ? size : Math.max(1,Math.floor(size*config.difficultShare));
  const eligible = reviews.filter(item=>!item.last.difficult || slots-- > 0);
  const count = Math.min(size,eligible.length+fresh.length);
  const target = lead > config.targetLead ? config.targetLead : config.latestLead;
  const daysLeft = Math.max(1,lead-target+1);
  const minimum = lead>=0 && lead<=config.examFactors.at(-1)[0]
    ? Math.ceil(Math.ceil(fresh.length/daysLeft)/Math.max(1,remainingRounds)) : 0;
  const wanted = Math.max(1,Math.round(count*newShare(previous,config)),minimum,count-eligible.length);
  // Eine fällige schwierige Karte erhält auch bei knappem Prüfungstermin Platz.
  const difficult = eligible.find(item=>item.last.difficult);
  const selected = fresh.slice(0,Math.min(wanted,count-Number(Boolean(difficult))));
  const chosen = eligible.slice(0,count-selected.length);
  if (difficult && !chosen.includes(difficult)) chosen[chosen.length-1]=difficult;
  return arrange(chosen,selected,random);
}
