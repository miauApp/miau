import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import vm from 'node:vm';
const source=readFileSync(new URL('../service-worker.js',import.meta.url),'utf8');
function worker({fail=false,clients=[]}={}){
 const handlers={},deleted=[],messages=[];let activated=false,installed=[];
 const self={registration:{scope:'https://example.test/'},addEventListener:(name,fn)=>handlers[name]=fn,clients:{matchAll:async()=>clients},skipWaiting:async()=>{activated=true;}};
 const caches={open:async()=>({addAll:async requests=>{installed=requests;if(fail)throw Error('offline');}}),delete:async key=>deleted.push(key)};
 vm.runInNewContext(source,{self,caches,Request:class{constructor(url,options){this.url=url;this.options=options;}}});
 async function run(name,event={}){let promise;handlers[name]({...event,waitUntil:p=>promise=p});await promise;}
 return {run,deleted,messages,get activated(){return activated;},get installed(){return installed;}};
}
test('Installation lädt vollständige vorhandene Dateien ohne HTTP-Cache',async()=>{const w=worker();await w.run('install');assert.ok(w.installed.length>20);for(const r of w.installed){assert.equal(r.options.cache,'reload');assert.ok(existsSync(new URL('../'+r.url.slice(2).split('?')[0],import.meta.url)));}assert.equal(w.activated,false);});
test('Fehlgeschlagener Download entfernt nur neuen Cache',async()=>{const w=worker({fail:true});await assert.rejects(w.run('install'));assert.deepEqual(w.deleted,['miau-shell-0.4.0-beta.1']);});
test('Andere App-Fenster blockieren sofortige Aktivierung',async()=>{const w=worker({clients:[{id:'other',url:'https://example.test/'}]});await w.run('message',{data:{type:'ACTIVATE_UPDATE'},source:{id:'me',postMessage:m=>w.messages.push(m.type)}});assert.equal(w.activated,false);assert.deepEqual(w.messages,['UPDATE_BLOCKED']);});
test('Zustimmung bei einzigem Fenster aktiviert Update',async()=>{const w=worker({clients:[{id:'me',url:'https://example.test/'}]});await w.run('message',{data:{type:'ACTIVATE_UPDATE'},source:{id:'me'}});assert.equal(w.activated,true);});
