import {recommendation,studyClock} from '../learning/motivation.js?v=0.4.0-beta.1';
import {mountCat} from '../cat.js?v=0.4.0-beta.1';

import {pickLucyLine,celebrationText} from '../content/messages.js?v=0.4.0-beta.1';
import {subjectTransaction} from '../database.js?v=0.4.0-beta.1';
import {activeSubjects} from '../subjects.js?v=0.4.0-beta.1';
import {activeTopics} from '../topics.js?v=0.4.0-beta.1';
import {counts,prepareChoice,rateCard,rememberSize,undoRating} from '../learning/session.js?v=0.4.0-beta.1';
import {rules} from '../learning/config.js?v=0.4.0-beta.1';
import {element,button} from './elements.js?v=0.4.0-beta.1';

const quantity=(n,one,many)=>n+' '+(n===1?one:many);

function advice(state,scope,finished=false) {
  const {rounds,total}=recommendation(state,scope);
  if (total>=rules.dailySeconds) return 'Tagesziel geschafft!';
  if (!rounds) return '';
  const count=quantity(rounds,'Runde','Runden');
  return finished ? 'Wie wär’s mit noch '+count+'?' : 'Wir empfehlen noch '+count+'.';
}

function summary({due,fresh}) {
  const parts=[];
  if (due) parts.push(quantity(due,'Karte','Karten')+' zum Wiederholen');
  if (fresh) parts.push(quantity(fresh,'neue Karte','neue Karten'));
  return parts.join(' · ');
}

export async function showCounts(root) {
  const title=root.querySelector('#due-count'), detail=root.querySelector('#new-count');
  try {
    const state=await subjectTransaction(null,true);
    const {due,fresh}=counts(state);
    if (!title.isConnected) return;
    const line=root.querySelector('#lucy-line');
    const freshText=quantity(fresh,'neue Karte','neue Karten');
    title.textContent=due ? quantity(due,'Karte','Karten') :
      fresh ? freshText : prepareChoice(state,{}).practice ? 'Stark! Jetzt kannst du über dich hinauswachsen.' : 'Gerade keine Karten zum Üben';
    line.hidden=!due && !fresh;
    if (!line.hidden) line.textContent=pickLucyLine();
    detail.hidden=!due || !fresh;
    if (!detail.hidden) detail.textContent=freshText;
  } catch { title.textContent='Karten konnten nicht geladen werden.'; }
}

export async function renderLearning(root,preferred={}) {
  document.body.classList.remove('studying');
  const panel=element('section',null,'panel stack learning-options');
  root.replaceChildren(element('h1','Lernrunde auswählen'),panel);
  window.scrollTo(0,0);
  try {
    const state=await subjectTransaction(null,true);
    if (!panel.isConnected) return;
    const subjects=activeSubjects(state);
    if (!subjects.length) {
      const link=element('a','Fach anlegen','button');
      link.href='#cards';
      panel.append(element('p','Lege zuerst ein Fach und eine Karte an.'),link);
      return;
    }
    function field(name) {
      const label=element('label',name), select=element('select');
      label.append(select);
      panel.append(label);
      return select;
    }
    const subject=field('Fach'), topic=field('Thema'), size=field('Karten pro Runde');
    for (const item of subjects) subject.add(new Option(item.name,item.id));
    if (subjects.some(s=>s.id===preferred.subjectId)) subject.value=preferred.subjectId;
    for (const n of rules.sizes) size.add(new Option(String(n),String(n)));
    size.value=String(state.settings.find(s=>s.key==='round-size')?.value ?? rules.defaultSize);
    const focusLabel=element('label',null,'practice-filter'),focus=element('input');
    focus.type='checkbox';
    focus.checked=Boolean(preferred.focused);
    focusLabel.append(focus,'Schwierige Karten gezielt üben');
    const info=element('p',null,'muted');
    info.setAttribute('role','status');
    const start=button('Los geht’s',begin,'primary');
    panel.append(focusLabel,info,start);
    const options=()=>({subjectId:subject.value,topicId:topic.value==='all'?undefined:topic.value==='none'?null:topic.value,
      size:Number(size.value),focused:focus.checked});
    let offeredPractice=false;
    function update() {
      const scope=options(), totals=counts(state,scope);
      const choice=prepareChoice(state,scope);
      const n=choice.ids.length;
      offeredPractice=Boolean(choice.practice);
      if (choice.practice) {
        info.hidden=false;
        info.textContent='Stark! Jetzt kannst du über dich hinauswachsen.';
        start.disabled=false;
        start.textContent='Weiter geht’s!';
        return;
      }
      info.textContent=scope.focused ?
        (n ? quantity(totals.difficult,'schwierige Karte','schwierige Karten')+' zum Üben' : '') : summary(totals);
      info.hidden=!n;
      if (n) info.append(element('span',advice(state,scope),'learning-advice'));
      start.disabled=!n;
      start.textContent=n?'Los geht’s':'Gerade keine Karten verfügbar';
    }
    function listTopics(selected) {
      topic.replaceChildren(new Option('Alle Themen','all'),new Option('Ohne Thema','none'));
      for (const item of activeTopics(state,subject.value)) topic.add(new Option(item.name,item.id));
      if (selected===null) topic.value='none';
      else if (selected && [...topic.options].some(o=>o.value===selected)) topic.value=selected;
      update();
    }
    subject.onchange=()=>listTopics();
    topic.onchange=size.onchange=focus.onchange=update;
    listTopics(preferred.topicId);
    async function begin() {
      const scope=options();
      const controls=[start,subject,topic,size,focus];
      controls.forEach(node=>node.disabled=true);
      try {
        await rememberSize(scope.size);
        const snapshot=await subjectTransaction(null,true);
        if (!panel.isConnected) return;
        const session=prepareChoice(snapshot,scope);
        if (!session.ids.length || (session.practice && !offeredPractice)) return renderLearning(root,scope);
        displayRound(root,snapshot,scope,session);
      } catch(error) {
        controls.forEach(node=>node.disabled=false);
        info.textContent=error.message;
      }
    }
  } catch(error) { panel.textContent=error.message; }
}

function displayRound(root,state,scope,session) {
  const cards=new Map(state.cards.map(card=>[card.id,card]));
  const saved=[];
  let revealed=false, busy=false;
  document.body.classList.add('studying');
  // Nur feste Bedienelemente im HTML. Kartentexte und Namen sind reine Textknoten.
  root.innerHTML=`<div class="study">
    <div class="study-head"><strong>miau<span>.</span></strong><button id="stop">Beenden</button></div>
    <div class="study-tags"><b></b><span></span></div>
    <section><div><i id="bar"></i></div><span id="count" aria-live="polite"></span></section>
    <article><button id="card"><div id="content"></div></button><button id="hint"></button></article>
    <footer hidden><button data-rating="again">Nochmal<br>bitte</button><button data-rating="partial">Teils,<br>teils</button><button data-rating="known">Kann ich!</button></footer>
    <button id="undo">↶ &nbsp; Bewertung zurücknehmen</button>
    <dialog aria-labelledby="dialog-title"><h2 id="dialog-title"></h2><p></p><div></div></dialog>
  </div>`;
  const frame=root.firstElementChild, find=selector=>frame.querySelector(selector);
  const card=find('#card'), content=find('#content'), dialog=find('dialog');
  const total=session.ids.length;
  const clock=studyClock();
  let dismissCat=()=>{}, shown=false;
  function syncClock() {
    if (document.hidden || dialog.open || busy || !frame.isConnected) clock.pause();
    else clock.resume();
  }
  document.addEventListener('visibilitychange',syncClock);
  window.addEventListener('pagehide',clock.pause);
  window.addEventListener('pageshow',syncClock);
  frame.addEventListener('pointerdown',clock.touch);
  frame.addEventListener('keydown',clock.touch);
  card.addEventListener('scroll',clock.touch,true);
  const observer=new MutationObserver(()=>{
    if (frame.isConnected) return;
    observer.disconnect();
    dismissCat();
    document.removeEventListener('visibilitychange',syncClock);
    window.removeEventListener('pagehide',clock.pause);
    window.removeEventListener('pageshow',syncClock);
  });
  observer.observe(root,{childList:true});
  dialog.onclose=()=>{dismissCat(); syncClock();};
  syncClock();
  window.scrollTo(0,0);

  function draw() {
    const index=saved.length;
    const item=cards.get(session.ids[index]);
    find('.study-tags b').textContent=state.subjects.find(s=>s.id===item.subjectId).name;
    find('.study-tags span').textContent=state.topics.find(t=>t.id===item.topicId)?.name ?? 'Ohne Thema';
    find('#bar').style.width=(index+1)*100/total+'%';
    find('#count').textContent='Karte '+(index+1)+' von '+total;
    card.classList.toggle('back',revealed);
    content.textContent='';
    if (revealed) {
      const answer=element('div',null,'answer');
      answer.append(element('p',item.backText));
      content.append(element('small',item.frontText),answer);
    } else content.textContent=item.frontText;
    find('#hint').textContent=revealed?'Zurück zur Frage':'Zum Umdrehen tippen';
    find('footer').hidden=!revealed;
    find('#undo').disabled=!index;
    card.scrollTop=0;
    card.focus({preventScroll:true});
  }
  async function commit(change) {
    if (busy) return;
    busy=true;
    clock.pause();
    try { await change(); }
    catch(error) { if(frame.isConnected) window.alert(error.message); }
    finally { busy=false; syncClock(); }
  }
  function undo() {
    if (!saved.length) return;
    commit(async()=>{
      await undoRating(session,saved.length-1,saved.at(-1));
      if (!frame.isConnected) return;
      clock.reset(saved.pop().seconds);
      dialog.close();
      revealed=true;
      draw();
    });
  }
  function finish(done) {
    if (!frame.isConnected) return;
    clock.pause();
    dismissCat();
    dialog.querySelector('aside')?.remove();
    dialog.toggleAttribute('data-finished',done);
    find('h2').textContent=done?'Runde geschafft!':'Runde beenden?';
    find('dialog > p').textContent=done?quantity(total,'Karte','Karten')+' geübt':'Deine bisherigen Bewertungen bleiben gespeichert.';
    const actions=find('dialog div');
    const exit=button('Zur Auswahl',()=>{if(!busy) renderLearning(root,scope);});
    const back=button(done?'Letzte Bewertung zurücknehmen':'Weiterlernen',done?undo:()=>dialog.close());
    actions.replaceChildren();
    if (done) {
      const last=saved.at(-1);
      const note=find('dialog > p');
      const addLine=text=>note.append(element('span',text));
      const paused=saved.filter(e=>e.pausedOn===last.day).length;
      if (paused) addLine(quantity(paused,'Karte pausiert','Karten pausieren')+' bis morgen.');
      if (last.goalReached) addLine('Tagesziel geschafft! Für heute reicht’s.');
      else if (last.breakOffered) addLine('Zeit für eine Pause?');
      if (last.reaction && !shown) {
        shown=true;
        const cat=element('aside',null,'mascot');
        note.before(cat);
        dismissCat=mountCat(cat,last.reaction);
        const extra=celebrationText(last.reaction,rules.milestones);
        if (extra) cat.querySelector('.mascot-speech').append(' '+extra);
      }
      if (last.breakOffered || last.goalReached) {
        exit.textContent=last.goalReached?'Für heute fertig':'Pause machen';
        exit.id='restart';
      }
      actions.append(exit,back);
      // Erst anbieten, wenn tatsächlich eine weitere Runde möglich ist.
      subjectTransaction(null,true).then(snapshot=>{
        if (!dialog.open || !exit.isConnected) return;
        const choice=prepareChoice(snapshot,scope);
        if (!choice.ids.length) {
          if (!last.goalReached && !last.breakOffered) addLine('Für diese Auswahl ist gerade alles geschafft.');
          return;
        }
        if (choice.practice) addLine('Stark! Jetzt kannst du über dich hinauswachsen.');
        else if (!last.goalReached && !last.breakOffered) addLine(advice(snapshot,scope,true));
        const next=button(choice.practice?'Weiter geht’s!':'Nächste Runde',()=>commit(async()=>{
          const latest=await subjectTransaction(null,true);
          if (!frame.isConnected) return;
          const nextSession=prepareChoice(latest,scope);
          if (nextSession.practice && !choice.practice) return renderLearning(root,scope);
          if (nextSession.ids.length) displayRound(root,latest,scope,nextSession);
          else renderLearning(root,scope);
        }));
        if (last.breakOffered || last.goalReached) exit.after(next);
        else { next.id='restart'; actions.prepend(next); }
      }).catch(()=>{
        if (exit.isConnected) addLine('Bitte öffne die Auswahl erneut.');
      });
    } else {
      back.id='restart';
      actions.append(back,exit);
    }
    dialog.oncancel=event=>{if(done || busy) event.preventDefault();};
    dialog.showModal();
  }
  find('#stop').onclick=()=>{if(!busy) finish(false);};
  find('#undo').onclick=undo;
  card.onclick=find('#hint').onclick=()=>{if(!busy){revealed=!revealed;draw();}};
  for (const rating of frame.querySelectorAll('[data-rating]')) {
    rating.onclick=()=>{
      if (!revealed || dialog.open || saved.length>=total) return;
      commit(async()=>{
        const event=await rateCard(session,saved.length,rating.dataset.rating,clock.read());
        clock.reset();
        if (!frame.isConnected) return;
        saved.push(event);
        revealed=false;
        if (saved.length===total) finish(true);
        else draw();
      });
    };
  }
  draw();
}
