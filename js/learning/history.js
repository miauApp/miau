// Gespeicherte Abstände bleiben auch nach späterer Anpassung der Regeln lesbar.
export function validHistory(events,practice=false) {
  if (!Array.isArray(events) || !events.length) return false;
  let previous;
  for (const event of events) {
    if (!event || typeof event.at !== 'string' || !Number.isFinite(Date.parse(event.at)) ||
        !Number.isFinite(event.seconds) || event.seconds < 0 ||
        !['again','partial','known'].includes(event.rating)) return false;
    if (['completed','breakOffered','goalReached'].some(key=>
      event[key]!==undefined && typeof event[key]!=='boolean')) return false;
    if (event.reaction!=null && !['first','secure','small','medium','large','rest','all','break','goal'].includes(event.reaction)) return false;
    if ((event.breakOffered || event.goalReached || event.reaction) && !event.completed) return false;
    if (practice) {
      if (!Number.isSafeInteger(event.round) || event.round>=(previous?.round ?? 0) ||
          !Number.isSafeInteger(event.day) || Math.abs(Date.parse(event.at)/86400000-event.day)>2 ||
          Object.keys(event).some(key=>!['at','day','round','rating','seconds','completed','breakOffered','goalReached','reaction'].includes(key)) ||
          (event.reaction!=null && !['small','medium','large','break','goal'].includes(event.reaction))) return false;
      previous=event;
      continue;
    }
    const {day,round,stage,interval,dueDay,dueRound,streak,misses,lastSuccess,pausedOn}=event;
    if (![day,round,stage,interval,dueDay,dueRound,streak,misses].every(Number.isSafeInteger) ||
        round <= (previous?.round ?? 0) || dueRound <= round || dueDay < day ||
        Math.abs(Date.parse(event.at)/86400000-day)>2 ||
        typeof event.difficult !== 'boolean' || typeof event.wasDifficult !== 'boolean') return false;
    const known=event.rating==='known', again=event.rating==='again';
    if (known ? interval<0 || stage!==Math.min(5,3+interval) || dueDay===day
              : interval!==-1 || stage!==(again?1:2) || dueDay!==day) return false;
    if (lastSuccess !== (known ? day : previous?.lastSuccess ?? null) ||
        streak !== (again ? (previous?.streak ?? 0)+1 : 0) ||
        misses !== (previous?.day===day ? previous.misses : 0)+Number(again) ||
        previous?.pausedOn===day || (pausedOn!==null && (pausedOn!==day || !again)) ||
        (event.difficult && !again) ||
        event.wasDifficult !== Boolean(previous?.wasDifficult || event.difficult)) return false;
    previous=event;
  }
  return true;
}
