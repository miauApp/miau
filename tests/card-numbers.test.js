import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createNumberAllocator,migrateNumbers,cardSignature} from '../js/card-numbers.js';
const card=(id,topicId='t',subjectId='s')=>({id,topicId,subjectId,frontText:'Frage',backText:'Antwort',createdAt:id});
test('Migration sortiert chronologisch, erhält Inhalte und ist wiederholbar',()=>{
 const cards=[card('2'),card('1'),card('3',null)],settings=[];
 const assign=createNumberAllocator(cards,settings,s=>settings.push(s));
 migrateNumbers(cards,assign,()=>{});assert.deepEqual(cards.map(c=>c.number),[2,1,1]);assert.equal(cards[0].frontText,'Frage');
 migrateNumbers(cards,assign,()=>assert.fail('Erneute Migration'));assert.equal(cards[0].number,2);
});
test('Bearbeiten und Wiederherstellen im selben Thema behalten Nummer',()=>{
 const old={...card('1'),number:4};const assign=createNumberAllocator([old],[],()=>{});
 assert.equal(assign({...old,frontText:'Neu'},old).number,4);
});
test('Kopieren und Verschieben erhalten neue Nummer im Ziel',()=>{
 const old={...card('1'),number:4},target={...card('2','u'),number:8};const assign=createNumberAllocator([old,target],[],()=>{});
 assert.equal(assign({...old,id:'copy'}).number,5);assert.equal(assign({...old,topicId:'u'},old).number,9);
});
test('Zähler überlebt endgültiges Löschen und Neustart',()=>{
 const settings=[];const assign=createNumberAllocator([],[],s=>settings.push(s));assert.equal(assign(card('1')).number,1);
 assert.equal(createNumberAllocator([],settings,()=>{})(card('2')).number,2);
});
test('Themenwechsel zu Ohne Thema vergibt eigene Nummer; Fachwechsel des ganzen Themas nicht',()=>{
 const old={...card('1'),number:4};const assign=createNumberAllocator([old],[],()=>{});
 assert.equal(assign({...old,subjectId:'other'},old).number,4);assert.equal(assign({...old,topicId:null},old).number,1);
});
test('Signatur nutzt aktuellen Namen und zweistellige Mindestbreite',()=>{
 const state={topics:[{id:'t',name:'Vögel'}],subjects:[{id:'s',name:'Bio'}]};assert.equal(cardSignature(state,{...card('1'),number:4}),'Vögel · 04');assert.equal(cardSignature(state,{...card('1',null),number:100}),'Bio · 100');
});
