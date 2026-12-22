import {rules} from './config.js?v=0.3.0-beta.5';
import {localDay} from './scheduler.js?v=0.3.0-beta.5';

// Negative Nummern halten Zusatzrunden von der regulären Zählung getrennt.
export function nextPracticeRound(state) {
  return state.learning.reduce((n,row)=>Math.min(n,(row.practice?.at(-1)?.round ?? 0)-1),-1);
}

export function practiceCards(cards,state,{day=localDay(),size=rules.defaultSize,focused,random=Math.random}) {
  const rows=new Map(state.learning.map(row=>[row.id,row]));
  const unsure=[], secure=[];
  for (const card of cards) {
    const row=rows.get(card.id);
    const last=row?.events.at(-1);
    if (!last || last.pausedOn===day || (focused && !last.difficult)) continue;
    const recent=row.practice?.at(-1);
    const rating=recent?.day===day && recent.at>=last.at ? recent.rating : last.rating;
    const group=last.difficult || last.stage<3 || rating!=='known' ? unsure : secure;
    group.push({id:card.id,time:recent?.at ?? '',tie:random()});
  }
  // Innerhalb jeder Gruppe zuerst die am längsten nicht zusätzlich geübten Karten.
  for (const group of [unsure,secure]) group.sort((a,b)=>a.time.localeCompare(b.time)||a.tie-b.tie);
  const target=Math.max(Math.round(size*rules.practiceShare),size-secure.length);
  const chosen=unsure.slice(0,target);
  const easy=secure.slice(0,size-chosen.length);
  const result=[];
  while (easy.length || chosen.length) {
    if (easy.length) result.push(easy.shift().id);
    const count=Math.ceil(chosen.length/(easy.length+1));
    result.push(...chosen.splice(0,count).map(card=>card.id));
  }
  return result;
}

export function checkPractice(state,session,index) {
  const current=state.learning.filter(row=>row.practice?.at(-1)?.round===session.round);
  const latest=state.learning.reduce((n,row)=>Math.max(n,row.events.at(-1).round),0);
  if (latest+1!==session.regularRound || nextPracticeRound(state)!==session.round-Number(index>0) ||
      current.length!==index || current.some(row=>!session.ids.slice(0,index).includes(row.id)))
    throw new Error('Die Runde hat sich geändert. Bitte öffne die Auswahl erneut.');
}
