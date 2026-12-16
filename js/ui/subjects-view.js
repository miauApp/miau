import {icons, activeSubjects, listSubjects, saveSubject, deleteSubject, restoreSubject, purgeSubject} from '../subjects.js';
const paths = {book:'M3 4h7l2 2 2-2h7v15h-7l-2 2-2-2H3z M12 6v15',math:'M4 7h8 M8 3v8 M15 15h6 M15 19h6',globe:'M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20 M2 12h20 M12 2c-7 6-7 14 0 20 M12 2c7 6 7 14 0 20',leaf:'M4 20C2 5 13 3 21 3c0 12-5 18-17 17 M4 20l12-12',language:'M3 4h18v13H9l-6 4z M7 9h10 M7 13h7',music:'M9 18V5l12-2v13 M9 18a3 3 0 1 1-6 0a3 3 0 1 1 6 0 M21 16a3 3 0 1 1-6 0a3 3 0 1 1 6 0',science:'M9 3h6 M10 3v7L4 20h16l-6-10V3 M7 15h10',sport:'M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20 M8 9l4-3 4 3-2 5h-4z M12 6V2 M8 9L3 7 M16 9l5-2 M10 14l-4 6 M14 14l4 6',history:'M3 9h18L12 3z M5 10v9 M10 10v9 M14 10v9 M19 10v9 M3 21h18',art:'M4 17L17 4l3 3L7 20H4z',computer:'M3 4h18v13H3z M12 17v4 M7 21h10'};
function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function button(text, action, className='secondary') {
  const node = element('button',text,className); node.type='button'; node.addEventListener('click',action); return node;
}
function symbol(icon) {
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
  const refresh = () => { if(root.isConnected) renderSubjects(host,mode); };
  async function perform(action, control) {
    control.disabled=true;
    try { await action(); refresh(); } catch(error) { status.textContent=error.message; control.disabled=false; }
  }
  if(mode==='settings') {
    const link=element('a','Papierkorb','button secondary'); link.href='#trash'; root.append(link,element('p','Datensicherung folgt in Version 0.2.5. Bitte nur Testdaten verwenden.','muted')); return;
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
    if(mode==='trash') {
      const back=element('a','← Einstellungen'); back.href='#settings'; root.append(back);
      const entries=state.trash.filter(item=>item.rootType==='subject');
      if(!entries.length) root.append(element('p','Der Papierkorb ist leer.','muted'));
      for(const entry of entries) {
        const subject=state.subjects.find(item=>item.id===entry.rootId); if(!subject) continue;
        const panel=element('section',null,'panel stack'); panel.append(element('h2',subject.name),button('Wiederherstellen',()=>editor(subject,entry)));
        const remove=button('Endgültig löschen',()=>{if(confirm(`„${subject.name}“ endgültig löschen? Dies kann nicht rückgängig gemacht werden.`)) perform(()=>purgeSubject(entry.id),remove);},'danger'); panel.append(remove); root.append(panel);
      }
      return;
    }
    root.append(button('+ Fach hinzufügen',()=>editor(),'primary'));
    const subjects=activeSubjects(state);
    if(!subjects.length) root.append(element('p','Noch keine Fächer. Lege dein erstes Fach an.','muted'));
    for(const subject of subjects) {
      const panel=element('section',null,'subject-panel'); const row=element('div',null,'subject-row'); const info=element('div',null,'subject-info'); info.append(element('strong',subject.name),element('small','0 Karten')); row.append(symbol(subject.icon),info);
      const menu=element('div',null,'subject-menu stack'); menu.hidden=true;
      const toggle=button('⋯',()=>{menu.hidden=!menu.hidden; toggle.setAttribute('aria-expanded',String(!menu.hidden));}); toggle.setAttribute('aria-label',`Menü für ${subject.name}`); toggle.setAttribute('aria-expanded','false'); row.append(toggle);
      menu.append(button('Bearbeiten',()=>editor(subject)));
      const remove=button('In den Papierkorb',()=>{if(confirm(`„${subject.name}“ in den Papierkorb verschieben?`)) perform(()=>deleteSubject(subject.id),remove);}); menu.append(remove); panel.append(row,menu); root.append(panel);
    }
    root.append(element('p','Themen und Karteikarten folgen in den nächsten Versionen.','muted'));
  } catch(error) { status.textContent='Daten konnten nicht geladen werden: '+error.message; root.append(button('Erneut versuchen',refresh)); }
}
