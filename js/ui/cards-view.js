import {activeSubjects,listSubjects} from '../subjects.js';
import {activeTopics} from '../topics.js';
import {activeCards,saveCard,transferCard,deleteCard,restoreCard,purgeCard} from '../cards.js';
import {element,button} from './elements.js';

let lastAssignment={};
function option(value,text){const node=element('option',text);node.value=value;return node;}
function assignmentFields(state,initial={}) {
  const subject=element('select'),topic=element('select');
  const subjectLabel=element('label','Fach','assignment subject-choice');
  const topicLabel=element('label','Thema','assignment topic-choice');
  subjectLabel.append(subject);topicLabel.append(topic);
  subject.append(option('','Fach auswählen'));
  for(const s of activeSubjects(state)) subject.append(option(s.id,s.name));
  subject.value=initial.subjectId||'';subject.required=true;
  function update(){topic.replaceChildren(option('','Ohne Thema'));for(const t of activeTopics(state,subject.value)) topic.append(option(t.id,t.name));}
  subject.onchange=update;update();topic.value=initial.topicId||'';if(topic.selectedIndex<0)topic.value='';
  return {nodes:[subjectLabel,topicLabel],value:()=>({subjectId:subject.value,topicId:topic.value||null})};
}
export function cardEditor(root,state,initial={},mode='create',refresh=()=>{}) {
  const previous=root.querySelector('form');
  if(previous?.dataset.dirty==='true'&&!confirm('Ungespeicherte Änderungen verwerfen?'))return;
  previous?.remove();
  const form=element('form',null,'stack card-editor');
  const fields=assignmentFields(state,initial);
  const status=element('p',null,'muted');status.setAttribute('role','status');
  form.append(...fields.nodes);
  const front=element('textarea'),back=element('textarea');
  const editing=['create','edit'].includes(mode);
  if(editing) for(const [label,input,value] of [['Vorderseite',front,initial.frontText],['Rückseite',back,initial.backText]]) {
    const wrapper=element('label',label,'panel card-side');input.value=value||'';input.required=true;wrapper.append(input);form.append(wrapper);
  }
  form.addEventListener('input',()=>{form.dataset.dirty='true';});
  let busy=false;
  async function submit(next){
    if(busy||!form.reportValidity())return;
    busy=true;const controls=[...form.querySelectorAll('button')];controls.forEach(b=>b.disabled=true);
    try {
      const target=fields.value();
      if(editing) await saveCard({...target,frontText:front.value,backText:back.value},mode==='edit'?initial.id:null);
      else if(mode==='restore') await restoreCard(initial.entryId,target.subjectId,target.topicId);
      else await transferCard(initial.id,target.subjectId,target.topicId,mode==='copy');
      if(mode==='create')lastAssignment=target;
      if(!form.isConnected)return;
      form.dataset.dirty='false';
      if(next){front.value='';back.value='';status.textContent='Karte gespeichert.';front.focus();}
      else {form.remove();refresh(target);}
    } catch(error){status.textContent=error.message;}
    finally{busy=false;controls.forEach(b=>b.disabled=false);}
  }
  if(mode==='create')form.append(button('Speichern & nächste Karte',()=>submit(true),'primary'));
  const save=element('button',mode==='create'?'Speichern & fertig':mode==='restore'?'Wiederherstellen':mode==='copy'?'Kopieren':mode==='move'?'Verschieben':'Speichern');save.type='submit';
  form.append(save,button('Abbrechen',()=>{if(form.dataset.dirty!=='true'||confirm('Ungespeicherte Änderungen verwerfen?')){form.remove();if(mode==='create')refresh(fields.value());}}),status);
  form.onsubmit=e=>{e.preventDefault();submit(false);};
  root.insertBefore(form,root.children[1]||null);form.scrollIntoView({block:'nearest'});return form;
}
export async function renderCreate(host,route){
  const root=element('div',null,'stack');host.replaceChildren(root);root.append(element('h1','Karte erstellen'));
  try{const state=await listSubjects();if(!root.isConnected)return;
    if(!activeSubjects(state).length){const link=element('a','Zuerst ein Fach anlegen','button');link.href='#cards';root.append(link);return;}
    const [,subjectId,topicId]=route.split('/');
    cardEditor(root,state,subjectId?{subjectId,topicId:topicId==='none'?null:topicId}:lastAssignment,'create',target=>{location.hash=target.subjectId?'#subject/'+target.subjectId:'#cards';});
  }catch(error){root.append(element('p',error.message));}
}
export function renderCardList(root,state,subjectId,topicId,refresh){
  const list=element('section',null,'stack');root.append(list);
  const create=element('a','+ Neue Karte','button');create.href='#create/'+subjectId+(topicId?'/'+topicId:'');list.append(create);
  const cards=activeCards(state,subjectId,topicId);
  if(!cards.length)list.append(element('p','Noch keine Karten.','muted'));
  for(const card of cards){
    const panel=element('section',null,'subject-panel');const row=element('div',null,'subject-row');
    const info=button(card.frontText,()=>{const revealed=info.dataset.revealed==='true';info.dataset.revealed=String(!revealed);info.textContent=revealed?card.frontText:card.backText;info.setAttribute('aria-label',(revealed?'Vorderseite: ':'Rückseite: ')+info.textContent+' – umdrehen');},'subject-open card-text');
    const menu=element('div',null,'subject-menu stack');menu.hidden=true;
    const toggle=button('⋯',()=>{menu.hidden=!menu.hidden;toggle.setAttribute('aria-expanded',String(!menu.hidden));});toggle.setAttribute('aria-label','Kartenmenü');toggle.setAttribute('aria-expanded','false');
    for(const [label,mode] of [['Bearbeiten','edit'],['Kopieren','copy'],['Verschieben','move']])menu.append(button(label,()=>cardEditor(root,state,card,mode,refresh)));
    const remove=button('In den Papierkorb',async()=>{if(!confirm('Karte in den Papierkorb verschieben?'))return;remove.disabled=true;try{await deleteCard(card.id);refresh();}catch(e){menu.append(element('p',e.message));remove.disabled=false;}});
    menu.append(remove);row.append(info,toggle);panel.append(row,menu);list.append(panel);
  }
}
export function renderTrashedCard(root,state,entry,refresh){
  const card=state.cards.find(c=>c.id===entry.rootId);if(!card)return;
  const panel=element('section',null,'panel stack');panel.append(element('h2',card.frontText,'card-text'),element('p','Karte','muted'));
  panel.append(button('Wiederherstellen',()=>cardEditor(root,state,{...card,entryId:entry.id},'restore',refresh)));
  const remove=button('Endgültig löschen',async()=>{if(!confirm('Karte endgültig löschen?'))return;remove.disabled=true;try{await purgeCard(entry.id);refresh();}catch(e){panel.append(element('p',e.message));remove.disabled=false;}},'danger');panel.append(remove);root.append(panel);
}
