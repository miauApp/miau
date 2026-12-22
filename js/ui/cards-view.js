import {celebrateSaved} from '../cat.js?v=0.3.0-beta.3';
import {cardSignature} from '../card-numbers.js?v=0.3.0-beta.3';
import {activeSubjects,listSubjects} from '../subjects.js?v=0.3.0-beta.3';
import {activeTopics} from '../topics.js?v=0.3.0-beta.3';
import {activeCards,saveCard,transferCard,deleteCard,restoreCard,purgeCard} from '../cards.js?v=0.3.0-beta.3';
import {element,button} from './elements.js?v=0.3.0-beta.3';

let lastAssignment={};
function option(value,text){const node=element('option',text);node.value=value;return node;}
function assignmentFields(state,initial={}) {
  const subject=element('select'),topic=element('select');
  const subjectLabel=element('label',null,'assignment subject-choice');subject.setAttribute('aria-label','Fach');
  const topicLabel=element('label',null,'assignment topic-choice');topic.setAttribute('aria-label','Thema');
  const subjectText=element('span',null,'assignment-text'),topicText=element('span',null,'assignment-text');subjectText.setAttribute('aria-hidden','true');topicText.setAttribute('aria-hidden','true');subjectLabel.append(subjectText,subject);topicLabel.append(topicText,topic);
  function syncLabels(){subjectText.textContent=subject.selectedOptions[0]?.textContent||'Fach auswählen';topicText.textContent=topic.selectedOptions[0]?.textContent||'Ohne Thema';}
  subject.append(option('','Fach auswählen'));
  for(const s of activeSubjects(state)) subject.append(option(s.id,s.name));
  subject.value=initial.subjectId||'';subject.required=true;
  function update(){topic.replaceChildren(option('','Ohne Thema'));for(const t of activeTopics(state,subject.value)) topic.append(option(t.id,t.name));}
  subject.onchange=()=>{update();syncLabels();};topic.onchange=syncLabels;update();topic.value=initial.topicId||'';if(topic.selectedIndex<0)topic.value='';syncLabels();
  return {nodes:[subjectLabel,topicLabel],value:()=>({subjectId:subject.value,topicId:topic.value||null})};
}
export function cardEditor(root,state,initial={},mode='create',refresh=()=>{}) {
  const previous=root.querySelector('form');
  if(previous?.dataset.dirty==='true'&&!confirm('Ungespeicherte Änderungen verwerfen?'))return;
  previous?.remove();
  const form=element('form',null,'stack card-editor');
  const fields=assignmentFields(state,initial);
  form.classList.toggle('text-editor',['create','edit'].includes(mode));
  const status=element('p',null,'form-status');status.setAttribute('role','status');
  const assignments=element('div',null,'assignment-row');assignments.append(...fields.nodes);form.append(assignments,status);
  const front=element('textarea'),back=element('textarea');
  const editing=['create','edit'].includes(mode);
  if(editing) for(const [label,input,value] of [['Vorderseite',front,initial.frontText],['Rückseite',back,initial.backText]]) {
    const wrapper=element('label',label,'panel card-side');input.value=value||'';input.required=true;wrapper.append(input);form.append(wrapper);
  }
  if(editing) {
    const dismiss=button('Tastatur schließen',()=>document.activeElement?.blur(),'keyboard-dismiss');
    dismiss.addEventListener('pointerdown',event=>event.preventDefault());
    form.append(dismiss);
  }
  form.addEventListener('input',()=>{form.dataset.dirty='true';});
  let busy=false;
  async function submit(next){
    if(busy)return;
    if(editing && (!front.value.trim() || !back.value.trim())) {
      status.textContent='Bitte beide Kartenseiten ausfüllen.';
      (!front.value.trim()?front:back).focus(); status.scrollIntoView({block:'nearest'}); return;
    }
    if(!form.reportValidity())return;
    busy=true;const controls=[...form.querySelectorAll('button')];controls.forEach(b=>b.disabled=true);
    try {
      const target=fields.value();
      let result;
      if(editing) result=await saveCard({...target,frontText:front.value,backText:back.value},mode==='edit'?initial.id:null);
      else if(mode==='restore') await restoreCard(initial.entryId,target.subjectId,target.topicId);
      else await transferCard(initial.id,target.subjectId,target.topicId,mode==='copy');
      if(mode==='create')lastAssignment=target;
      if(result?.milestone)celebrateSaved();
      if(!form.isConnected)return;
      form.dataset.dirty='false';
      if(next){front.value='';back.value='';status.textContent='Karte gespeichert.';front.focus();}
      else {form.remove();await refresh(target);}
    } catch(error){status.textContent=error.message;status.scrollIntoView({block:'nearest'});}
    finally{busy=false;controls.forEach(b=>b.disabled=false);}
  }
  if(mode==='create')form.append(button('Speichern & nächste Karte',()=>submit(true),'primary'));
  const save=element('button',mode==='create'?'Speichern & fertig':mode==='restore'?'Wiederherstellen':mode==='copy'?'Kopieren':mode==='move'?'Verschieben':'Speichern');save.type='submit';save.classList.add('primary');
  form.append(save,button('Abbrechen',()=>{if(form.dataset.dirty!=='true'||confirm('Ungespeicherte Änderungen verwerfen?')){form.remove();if(mode==='create')refresh(fields.value());}}));
  form.noValidate=true;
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
  const create=element('a','+ Neue Karte','button');create.href='#create/'+subjectId+(topicId?'/'+topicId:topicId===null?'/none':'');list.append(create);
  const cards=activeCards(state,subjectId,topicId);
  if(!cards.length)list.append(element('p','Noch keine Karten.','muted'));
  for(const card of cards){
    const panel=element('section',null,'subject-panel');const row=element('div',null,'subject-row');
    const info=button(card.frontText,()=>openSingleCard(root,list,state,cards,card.id,refresh),'subject-open card-text');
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

// Freies Blättern verändert weder Karten noch Lernfortschritt.
function openSingleCard(root,list,state,cards,id,refresh) {
  list.hidden=true;
  const panel=element('section',null,'stack single-card-view');root.append(panel);window.scrollTo(0,0);
  let index=cards.findIndex(card=>card.id===id), revealed=false;
  function draw(){
    const card=cards[index];panel.replaceChildren();
    const top=element('div',null,'single-toolbar');
    top.append(button('← Übersicht',()=>{panel.remove();list.hidden=false;}),element('span',`Karte ${index+1} von ${cards.length}`,'muted'));
    const menu=element('div',null,'stack subject-menu');menu.hidden=true;
    const toggle=button('⋯',()=>{menu.hidden=!menu.hidden;toggle.setAttribute('aria-expanded',String(!menu.hidden));});toggle.setAttribute('aria-label','Kartenmenü');toggle.setAttribute('aria-expanded','false');top.append(toggle);
    for(const [label,mode] of [['Bearbeiten','edit'],['Kopieren','copy'],['Verschieben','move']])menu.append(button(label,()=>cardEditor(root,state,card,mode,refresh)));
    menu.append(button('In den Papierkorb',async()=>{if(confirm('Karte in den Papierkorb verschieben?'))try{await deleteCard(card.id);refresh();}catch(error){menu.append(element('p',error.message));}}));
    const face=button('',()=>{revealed=!revealed;updateFace();},'demo-card single-face');
    function updateFace(){face.replaceChildren(element('small',revealed?'Rückseite':'Vorderseite'),element('span',revealed?card.backText:card.frontText,'card-text'),element('small','Antippen zum Umdrehen'),element('small',cardSignature(state,card),'card-signature'));}
    updateFace();
    const controls=element('div',null,'single-toolbar single-controls');
    const prev=button('←',()=>{index--;revealed=false;draw();});prev.disabled=index===0;prev.setAttribute('aria-label','Vorherige Karte');
    const next=button('→',()=>{index++;revealed=false;draw();});next.disabled=index===cards.length-1;next.setAttribute('aria-label','Nächste Karte');controls.append(prev,next);
    panel.append(top,menu,face,controls);
  }draw();
}
