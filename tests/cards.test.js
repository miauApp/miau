import {test} from 'node:test';
import assert from 'node:assert/strict';
import {activeCards,validateCard,validateAssignment,transferredCard} from '../js/cards.js';
const state={subjects:[{id:'a',name:'Bio'},{id:'b',name:'Mathe'}],topics:[{id:'t',subjectId:'a',name:'Vögel'}],cards:[{id:'1',subjectId:'a',topicId:'t'},{id:'2',subjectId:'a',topicId:null},{id:'3',subjectId:'b',topicId:null}],trash:[]};
const data={subjectId:'a',topicId:'t',frontText:' Frage ',backText:' Antwort '};
test('Textseiten werden getrimmt',()=>assert.deepEqual(validateCard(state,data),{...data,frontText:'Frage',backText:'Antwort'}));
test('Beide Seiten erforderlich',()=>{for(const key of ['frontText','backText'])assert.throws(()=>validateCard(state,{...data,[key]:'  '}));});
test('Thema optional',()=>assert.equal(validateCard(state,{...data,topicId:null}).topicId,null));
test('Fremdes Thema abgelehnt',()=>assert.throws(()=>validateAssignment(state,'b','t')));
test('Fehlendes Fach abgelehnt',()=>assert.throws(()=>validateAssignment(state,'z',null)));
test('Fachfilter',()=>assert.deepEqual(activeCards(state,'a').map(c=>c.id),['1','2']));
test('Themenfilter',()=>assert.deepEqual(activeCards(state,'a','t').map(c=>c.id),['1']));
test('Ohne Thema',()=>assert.deepEqual(activeCards(state,'a',null).map(c=>c.id),['2']));
for(const [rootType,rootId,expected] of [['subject','a',['3']],['topic','t',['2','3']],['card','1',['2','3']]])test('Papierkorb: '+rootType,()=>assert.deepEqual(activeCards({...state,trash:[{rootType,rootId}]}).map(c=>c.id),expected));
test('Gelöschtes Thema nicht als Ziel',()=>assert.throws(()=>validateAssignment({...state,trash:[{rootType:'topic',rootId:'t'}]},'a','t')));

test('Verschieben behält ID und Lernstand, alter Themenfilter ist leer',()=>{
 const original={...state.cards[0],frontText:'Frage',backText:'Antwort',createdAt:'alt',learningState:{box:3}};
 const before={...state,cards:[original,...state.cards.slice(1)]};
 const moved=transferredCard(before,'1','b',null,null,'neu');
 const after={...before,cards:before.cards.map(c=>c.id===moved.id?moved:c)};
 assert.equal(after.cards.length,before.cards.length);assert.equal(moved.id,original.id);assert.equal(moved.createdAt,'alt');assert.deepEqual(moved.learningState,original.learningState);
 assert.equal(activeCards(after,'a','t').length,0);assert.equal(activeCards(after,'b',null).filter(c=>c.id==='1').length,1);
});
test('Kopie erhält neue ID und lässt Original unverändert',()=>{const copy=transferredCard(state,'1','b',null,'neu');assert.equal(copy.id,'neu');assert.equal(state.cards[0].subjectId,'a');});
