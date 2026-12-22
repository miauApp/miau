import {renderExchange} from "./exchange-view.js?v=0.4.0-beta.1";
import {renderBackup} from "./backup-view.js?v=0.4.0-beta.1";
const quantity=(n,singular,plural)=>`${n} ${n===1?singular:plural}`;
import {element,button} from './elements.js?v=0.4.0-beta.1';
import {activeCards} from '../cards.js?v=0.4.0-beta.1';
import {renderCardList,renderTrashedCard} from './cards-view.js?v=0.4.0-beta.1';
import {activeTopics,saveTopic,deleteTopic,restoreTopic,purgeTopic} from '../topics.js?v=0.4.0-beta.1';
import {icons, activeSubjects, listSubjects, saveSubject, deleteSubject, restoreSubject, purgeSubject} from '../subjects.js?v=0.4.0-beta.1';
const paths = {folder:'M3 5h7l2 3h9v12H3z',layers:'M3 8l9-5 9 5-9 5z M3 12l9 5 9-5 M3 16l9 5 9-5',inbox:'M3 5h18v15H3z M3 13h5l2 3h4l2-3h5',book:'M3 4h7l2 2 2-2h7v15h-7l-2 2-2-2H3z M12 6v15',math:'M4 7h8 M8 3v8 M15 15h6 M15 19h6',globe:'M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20 M2 12h20 M12 2c-7 6-7 14 0 20 M12 2c7 6 7 14 0 20',leaf:'M4 20C2 5 13 3 21 3c0 12-5 18-17 17 M4 20l12-12',language:'M3 4h18v13H9l-6 4z M7 9h10 M7 13h7',music:'M9 18V5l12-2v13 M9 18a3 3 0 1 1-6 0a3 3 0 1 1 6 0 M21 16a3 3 0 1 1-6 0a3 3 0 1 1 6 0',science:'M9 3h6 M10 3v7L4 20h16l-6-10V3 M7 15h10',sport:'M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20 M8 9l4-3 4 3-2 5h-4z M12 6V2 M8 9L3 7 M16 9l5-2 M10 14l-4 6 M14 14l4 6',history:'M3 9h18L12 3z M5 10v9 M10 10v9 M14 10v9 M19 10v9 M3 21h18',art:'M4 17L17 4l3 3L7 20H4z',computer:'M3 4h18v13H3z M12 17v4 M7 21h10'};
export function symbol(icon) {
  const node = element('span',null,'subject-symbol');
  // Nur fest definierte SVG-Pfade, niemals Nutzereingaben als HTML.
  node.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[icon] || paths.book}"/></svg>`;
  return node;
}
export async function renderSubjects(host, mode='cards') {
  const root = element('div',null,'stack'); host.replaceChildren(root);
  const heading = element('h1',mode==='trash'?'Papierkorb':mode==='settings'?'Einstellungen':'Meine Fächer');
  const status = element('p',null,'muted'); status.setAttribute('role','status');
  root.append(heading,status);
  const refresh = () => { if(root.isConnected) return renderSubjects(host,mode); };
  async function perform(action, control) {
    control.disabled=true;
    try { await action(); refresh(); } catch(error) { status.textContent=error.message; control.disabled=false; }
  }
  if(mode==='settings') {
    const link=element('a','Papierkorb','button secondary'); link.href='#trash'; root.append(link); renderExchange(root); renderBackup(root); return;
  }
  function editor(subject, entry) {
    const old = root.querySelector('form'); if(old) old.remove();
    const form=element('form',null,'panel stack');
    const label=element('label','Fachname'); const input=element('input'); input.required=true; input.maxLength=80; input.value=subject?.name || ''; label.append(input);
    const iconLabel=element('label','Symbol'); const select=element('select');
    for(const [key,name] of Object.entries(icons)) { const option=element('option',name); option.value=key; select.append(option); }
    select.value=subject?.icon || 'book'; iconLabel.append(select);
    const preview=symbol(select.value); select.onchange=()=>preview.replaceChildren(...symbol(select.value).childNodes);
    const save=element('button',entry?'Wiederherstellen':'Speichern'); save.type='submit';
    form.append(element('h2',entry?'Fach wiederherstellen':subject?'Fach bearbeiten':'Neues Fach'),label);
    if(!entry) form.append(iconLabel,preview);
    form.append(save,button('Abbrechen',()=>form.remove()));
    form.onsubmit=event=>{event.preventDefault(); perform(()=>entry?restoreSubject(entry.id,input.value):saveSubject(input.value,select.value,subject?.id),save);};
    root.insertBefore(form,status.nextSibling); input.focus();
  }
  try {
    const state=await listSubjects(); if(!root.isConnected) return;
    function topicEditor(topic,entry,subjectId, moving=false) {
      root.querySelector('form')?.remove();
      const form=element('form',null,'panel stack');
      const label=element('label','Themenname'); const input=element('input'); input.required=true; input.maxLength=80; input.value=topic?.name||''; label.append(input);
      const target=element('select'); const targetLabel=element('label','Zielfach'); targetLabel.append(target);
      for(const subject of activeSubjects(state)) { const option=element('option',subject.name); option.value=subject.id; target.append(option); }
      target.value=subjectId; target.required=true;
      const save=element('button',entry?'Wiederherstellen':'Speichern'); save.type='submit';
      form.append(element('h2',entry?'Thema wiederherstellen':moving?'Thema verschieben':topic?'Thema bearbeiten':'Neues Thema'),label);
      if(entry||moving) form.append(targetLabel);
      form.append(save,button('Abbrechen',()=>form.remove()));
      form.onsubmit=e=>{e.preventDefault(); perform(()=>entry?restoreTopic(entry.id,target.value,input.value):saveTopic(target.value,input.value,topic?.id),save);};
      root.insertBefore(form,status.nextSibling); input.focus();
    }
    if(mode.startsWith('subject/')) {
      const [,id,filter]=mode.split('/'); const subject=activeSubjects(state).find(s=>s.id===id);
      const back=element('a','← Meine Fächer'); back.href='#cards'; root.prepend(back);
      if(!subject) { heading.textContent='Fach nicht verfügbar'; return; }
      heading.textContent=subject.name;
      const topics=activeTopics(state,id);
      if(filter){const topicId=filter==='all'?undefined:filter==='none'?null:filter; if(topicId && !topics.some(t=>t.id===topicId)){heading.textContent='Thema nicht verfügbar';return;} back.href='#subject/'+id;back.textContent='← '+subject.name;back.className='context-subject';const context=element('div',null,'card-context');const topicName=filter==='all'?'Alle Karten':filter==='none'?'Ohne Thema':topics.find(t=>t.id===filter).name;context.append(back,element('span',topicName,'context-topic'));root.prepend(context);heading.textContent='Karteikarten';heading.className='card-list-heading';status.textContent=quantity(activeCards(state,id,topicId).length,'Karte','Karten');renderCardList(root,state,id,topicId,refresh);return;}
      heading.classList.add('context-subject','subject-heading');heading.prepend(symbol(subject.icon)); back.className='context-back'; const context=element('div',null,'card-context subject-context'); context.append(back,heading); root.prepend(context); const summary=element('div',null,'subject-row'); summary.append(element('p',`${quantity(topics.length,'Thema','Themen')} · ${quantity(activeCards(state,id).length,'Karte','Karten')}`,'muted')); root.append(summary);
      const actions=element('div',null,'actions'); const create=element('a','+ Neue Karte','button secondary'); create.href='#create/'+id; actions.append(button('+ Neues Thema',()=>topicEditor(null,null,id),'primary'),create); root.append(actions);
      function cardRow(name,topic) {
        const panel=element('section',null,'subject-panel'); const row=element('div',null,'subject-row');
        if(topic)panel.classList.add('topic-panel');
        const info=button(name,()=>{location.hash='#subject/'+id+'/'+(topic?topic.id:name==='Alle Karten'?'all':'none');},'subject-open');
        info.append(element('small',quantity(activeCards(state,id,topic?topic.id:name==='Alle Karten'?undefined:null).length,'Karte','Karten'))); row.append(symbol(topic?'folder':name==='Alle Karten'?'layers':'inbox'),info);
        if(topic) {
          const menu=element('div',null,'subject-menu stack'); menu.hidden=true;
          const toggle=button('⋯',()=>{menu.hidden=!menu.hidden; toggle.setAttribute('aria-expanded',String(!menu.hidden));}); toggle.setAttribute('aria-label',`Menü für ${name}`); toggle.setAttribute('aria-expanded','false'); row.append(toggle);
          menu.append(button('Bearbeiten',()=>topicEditor(topic,null,id)),button('Verschieben',()=>topicEditor(topic,null,id,true)));
          const remove=button('In den Papierkorb',()=>{if(confirm(`Thema „${name}“ mit seinen Karten in den Papierkorb verschieben?`)) perform(()=>deleteTopic(topic.id),remove);}); if(activeCards(state,id,topic.id).length) menu.append(button('Thema löschen, Karten behalten',()=>{if(confirm('Thema löschen und Karten ohne Thema behalten?'))perform(()=>deleteTopic(topic.id,true),remove);})); menu.append(remove); panel.append(row,menu);
        } else panel.append(row);
        root.append(panel);
      }
      cardRow('Alle Karten'); for(const topic of topics) cardRow(topic.name,topic); cardRow('Ohne Thema'); return;
    }
    if(mode==='trash') {
      const back=element('a','← Einstellungen'); back.href='#settings'; root.append(back);
      const entries=state.trash.filter(item=>['subject','topic','card'].includes(item.rootType));
      if(!entries.length) root.append(element('p','Der Papierkorb ist leer.','muted'));
      for(const entry of entries) {
        if(entry.rootType==='card'){renderTrashedCard(root,state,entry,refresh);continue;}
        if(entry.rootType==='topic') {
          const topic=state.topics.find(t=>t.id===entry.rootId); if(!topic) continue;
          const panel=element('section',null,'panel stack');
          panel.append(element('h2',topic.name),element('p','Thema · '+(state.subjects.find(s=>s.id===topic.subjectId)?.name||'Unbekanntes Fach'),'muted'));
          panel.append(button('Wiederherstellen',()=>topicEditor(topic,entry,topic.subjectId)));
          const remove=button('Endgültig löschen',()=>{if(confirm(`Thema „${topic.name}“ mit zugehörigen Karten endgültig löschen?`)) perform(()=>purgeTopic(entry.id),remove);},'danger');
          panel.append(remove); root.append(panel); continue;
        }
        const subject=state.subjects.find(item=>item.id===entry.rootId); if(!subject) continue;
        const panel=element('section',null,'panel stack'); panel.append(element('h2',subject.name),element('p','Fach','muted'),button('Wiederherstellen',()=>editor(subject,entry)));
        const remove=button('Endgültig löschen',()=>{if(confirm(`„${subject.name}“ mit allen zugehörigen Themen und Karten endgültig löschen? Dies kann nicht rückgängig gemacht werden.`)) perform(()=>purgeSubject(entry.id),remove);},'danger'); panel.append(remove); root.append(panel);
      }
      return;
    }
    root.append(button('+ Fach hinzufügen',()=>editor(),'primary'));
    const subjects=activeSubjects(state);
    if(!subjects.length) root.append(element('p','Noch keine Fächer. Lege dein erstes Fach an.','muted'));
    for(const subject of subjects) {
      const panel=element('section',null,'subject-panel'); const row=element('div',null,'subject-row'); panel.classList.add('subject-overview-panel'); const info=element('a',null,'subject-info subject-open'); info.href='#subject/'+subject.id; info.append(element('strong',subject.name),element('small',`${quantity(activeTopics(state,subject.id).length,'Thema','Themen')} · ${quantity(activeCards(state,subject.id).length,'Karte','Karten')}`)); row.append(symbol(subject.icon),info);
      const menu=element('div',null,'subject-menu stack'); menu.hidden=true;
      const toggle=button('⋯',()=>{menu.hidden=!menu.hidden; toggle.setAttribute('aria-expanded',String(!menu.hidden));}); toggle.setAttribute('aria-label',`Menü für ${subject.name}`); toggle.setAttribute('aria-expanded','false'); row.append(toggle);
      menu.append(button('Bearbeiten',()=>editor(subject)));
      const remove=button('In den Papierkorb',()=>{if(confirm(`„${subject.name}“ mit seinen Themen und Karten in den Papierkorb verschieben?`)) perform(()=>deleteSubject(subject.id),remove);}); menu.append(remove); panel.append(row,menu); root.append(panel);
    }

  } catch(error) { status.textContent='Daten konnten nicht geladen werden: '+error.message; root.append(button('Erneut versuchen',refresh)); }
}
