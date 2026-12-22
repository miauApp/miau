import {element,button} from './elements.js?v=0.4.0-beta.1';
import {listSubjects,activeSubjects} from '../subjects.js?v=0.4.0-beta.1';
import {activeTopics} from '../topics.js?v=0.4.0-beta.1';
import {exportCards,previewImport,importCards,maxBytes} from '../exchange.js?v=0.4.0-beta.1';

function field(title,input) {
  const label=element('label',title);
  label.append(input);
  return label;
}
const quantity=n=>n===1?'1 Karte':n+' Karten';

export function renderExchange(root) {
  const panel=element('section',null,'panel stack exchange');
  const controls=element('div',null,'actions');
  const body=element('div');
  async function open(mode) {
    const view=element('div',null,'stack');
    body.replaceChildren(view);
    for (const item of controls.children) item.setAttribute('aria-pressed',String(item===mode));
    try {
      if (mode===receive) renderImport(view);
      else renderExport(view,await listSubjects());
    } catch { view.textContent='Karten konnten nicht geladen werden.'; }
  }
  const receive=button('Importieren',()=>open(receive));
  const send=button('Exportieren',()=>open(send));
  controls.append(receive,send);
  panel.append(element('h2','Karten übertragen'),controls,body);
  root.append(panel);
  open(receive);
}

function renderExport(view,state) {
  const subjects=activeSubjects(state);
  if (!subjects.length) { view.textContent='Lege zuerst ein Fach mit Karten an.'; return; }
  const subject=element('select'),topic=element('select'),status=element('p',null,'muted');
  status.setAttribute('role','status');
  for (const s of subjects) subject.add(new Option(s.name,s.id));
  const save=button('Karten exportieren',()=>{
    try {
      const area=topic.value==='all'?undefined:topic.value==='none'?null:topic.value;
      const data=exportCards(state,subject.value,area);
      const blob=new Blob([JSON.stringify(data)],{type:'application/json'});
      if (blob.size>maxBytes) throw new Error('Mehr als 20 MB. Bitte exportiere einzelne Themen.');
      const link=element('a');
      link.href=URL.createObjectURL(blob);
      link.download='miau-Karten-'+data.subject.replace(/[^\p{L}\p{N} _-]/gu,'_')+'.json';
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(()=>URL.revokeObjectURL(link.href),60000);
      status.textContent=quantity(data.cards.length)+' im Paket. Prüfe deine Downloads.';
    } catch (error) {status.textContent=error.message;}
  },'primary');
  function update() {
    topic.replaceChildren(new Option('Ganzes Fach','all'),new Option('Ohne Thema','none'));
    for (const t of activeTopics(state,subject.value)) topic.add(new Option(t.name,t.id));
    status.textContent='';
  }
  subject.onchange=update;
  topic.onchange=()=>{status.textContent='';};
  update();
  view.append(field('Fach',subject),field('Thema',topic),
    element('p','Die Datei enthält lesbare Fragen und Antworten ohne Lernstände.','muted'),save,status);
}

function renderImport(view) {
  const file=element('input'),status=element('p',null,'muted'),preview=element('div',null,'stack');
  file.type='file';
  file.accept='.json,application/json';
  status.setAttribute('role','status');
  view.append(element('p','Neue Karten kommen hinzu. Deine Karten und Lernstände bleiben erhalten.','muted'),
    field('Kartenpaket auswählen',file),status,preview);
  function reset(message) {
    preview.replaceChildren();
    file.value='';
    status.textContent=message;
  }
  file.onchange=async()=>{
    const selected=file.files[0];
    preview.replaceChildren();
    status.textContent='';
    if (!selected) return;
    file.disabled=true;
    try {
      if (selected.size>maxBytes) throw new Error('Bitte wähle ein Kartenpaket bis 20 MB.');
      const data=JSON.parse(await selected.text());
      const plan=previewImport(await listSubjects(),data);
      const changed=plan.rows.filter(row=>row.status==='changed').length;
      const duplicates=plan.rows.length-plan.count-changed;
      status.textContent=plan.subject+(plan.subjectId?'':' (neues Fach)')+' · '+plan.count+' neu · '+
        duplicates+' doppelt · '+changed+' abweichend';
      if (changed) preview.append(element('p','Bei abweichenden Karten bleibt die vorhandene Fassung erhalten.'));
      const list=element('div',null,'exchange-list');
      const labels={new:'Neu',duplicate:'Doppelt',changed:'Abweichend'};
      for (const row of plan.rows) {
        const item=element('details');
        item.append(element('summary',labels[row.status]+' · '+(row.topic ?? 'Ohne Thema')+' · '+row.frontText),
          element('p',row.backText));
        list.append(item);
      }
      preview.append(list);
      const cancel=button('Abbrechen',()=>reset('Nichts importiert.'));
      const accept=button(quantity(plan.count)+' importieren',async()=>{
        file.disabled=accept.disabled=cancel.disabled=true;
        try {
          await importCards(data,plan);
          reset(quantity(plan.count)+' importiert.');
        } catch (error) { reset(error.message); }
        finally { file.disabled=false; }
      },'primary');
      if (plan.count) preview.append(accept);
      else cancel.textContent='Schließen';
      preview.append(cancel);
    } catch (error) { reset(error instanceof SyntaxError?'Die Datei enthält kein gültiges JSON.':error.message); }
    finally { file.disabled=false; }
  };
}
