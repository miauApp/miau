import {test} from 'node:test';
import assert from 'node:assert/strict';
import {messages,createMessagePicker} from '../js/content/messages.js';
import {moves,durations} from '../js/cat-motion.js';
import {catArt} from '../js/cat-art.js';
test('81 Sprüche in acht Situationen, keine direkte Wiederholung',()=>{
 assert.equal(Object.keys(messages).length,8);
 assert.equal(Object.values(messages).flat().length,81);
 const pick=createMessagePicker(()=>0);
 for(const key of Object.keys(messages)){const a=pick(key),b=pick(key);assert.ok(messages[key].includes(a));assert.notEqual(a,b);}
 assert.equal(pick('missing'),'');
});
test('Alle 14 Bewegungen besitzen Dauer und vorhandene SVG-Ziele',()=>{
 assert.equal(Object.keys(moves).length,14);
 for(const [name,tracks] of Object.entries(moves)){assert.ok(durations[name]>0);for(const [id] of tracks)assert.ok(catArt.includes(`id="${id}"`));}
});

import {celebrationDuration,celebrationInsets} from '../js/cat.js';
test('Kartenauftritt dauert drei Sekunden',()=>assert.equal(celebrationDuration,3000));
test('Kartenauftritt bleibt über der Navigation',()=>{
 assert.deepEqual(celebrationInsets({offsetTop:0,offsetLeft:0,width:390,height:844},760,390,844),{right:12,bottom:96});
});
test('Kartenauftritt folgt sichtbarem Bereich bei Tastatur und Scrollversatz',()=>{
 assert.deepEqual(celebrationInsets({offsetTop:120,offsetLeft:0,width:390,height:400},Infinity,390,844),{right:12,bottom:336});
});

import {lucyLines,pickLucyLine,celebrationText} from '../js/content/messages.js';
test('17 unterschiedliche Lucy-Sprüche ohne direkte Wiederholung',()=>{
  assert.equal(new Set(lucyLines).size,17);
  assert.ok(lucyLines.every(line=>line.includes('Lucy')));
  assert.notEqual(pickLucyLine(()=>0),pickLucyLine(()=>0));
});
test('Lucy nennt den konfigurierten Meilenstein',()=>{
  for (const [index,key] of ['small','medium','large'].entries())
    assert.equal(celebrationText(key,[10,25,50]),'Schon '+[10,25,50][index]+' Karten geübt!');
  assert.equal(celebrationText('break',[10,25,50]),'');
});
