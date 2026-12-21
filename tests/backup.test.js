import {test} from 'node:test';
import assert from 'node:assert/strict';
import {validateBackup} from '../js/backup.js';
const date='2026-12-20T10:00:00Z';
const fixture=()=>({format:'miau-backup',formatVersion:1,schemaVersion:1,data:{subjects:[{id:'s',name:'Bio',icon:'leaf',createdAt:date,updatedAt:date}],topics:[],cards:[{id:'c',subjectId:'s',topicId:null,frontText:'Frage',backText:'Antwort',number:1,createdAt:date,updatedAt:date}],images:[],trash:[],settings:[{key:'created-card-count',value:5}]}});
test('Textkarten-Sicherung bleibt unverändert',()=>{const f=fixture();assert.deepEqual(validateBackup(JSON.parse(JSON.stringify(f))),f.data);});
test('Unbekannte Versionen werden abgelehnt',()=>{const f=fixture();f.formatVersion=2;assert.throws(()=>validateBackup(f));});
test('Fehlende Eltern werden abgelehnt',()=>{const f=fixture();f.data.subjects=[];assert.throws(()=>validateBackup(f));});
test('Doppelte IDs werden abgelehnt',()=>{const f=fixture();f.data.cards.push(f.data.cards[0]);assert.throws(()=>validateBackup(f));});
test('Ungültiger Zähler wird abgelehnt',()=>{const f=fixture();f.data.settings[0].value=-1;assert.throws(()=>validateBackup(f));});

import {backupFilename} from '../js/backup.js';
test('Sicherung beginnt mit lokalem Datum und Uhrzeit',()=>{
 assert.equal(backupFilename(new Date(2026,0,2,3,4,5,6)),'2026-01-02_03-04-05-006_miau-sicherung.json');
});
test('Vorsicherung ist eindeutig benannt',()=>{
 assert.equal(backupFilename(new Date(2026,11,21,7,17,0),true),'2026-12-21_07-17-00-000_miau-vorsicherung.json');
});
