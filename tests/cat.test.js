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
