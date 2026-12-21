import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const version=JSON.parse(read('package.json')).version;
test('Versionsanzeige, Cache und Modulreferenzen stimmen überein',()=>{
  const html=read('index.html'),worker=read('service-worker.js');
  assert.ok(html.includes('Testversion · '+version));
  assert.ok(worker.includes('miau-shell-'+version));
  const paths=['index.html','service-worker.js',...readdirSync(new URL('../js/',import.meta.url),{recursive:true}).filter(p=>p.endsWith('.js')).map(p=>'js/'+p)];
  for(const path of paths)for(const match of read(path).matchAll(/\?v=([\d.a-z-]+)/g))assert.equal(match[1],version,path);
});
