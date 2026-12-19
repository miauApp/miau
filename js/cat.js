import {catArt} from './cat-art.js?v=0.2.2.4';
import {moves,durations,createMotion} from './cat-motion.js?v=0.2.2.4';
import {createMessagePicker} from './content/messages.js?v=0.2.2.4';
const pick = createMessagePicker();
let opened = false;
export function mountCat(root) {
  if (!root) return () => {};
  root.innerHTML = catArt + '<p class="mascot-speech" aria-live="polite"></p>';
  const $ = id => root.querySelector('#'+id);
  const speech = root.querySelector('.mascot-speech');
  const {animateTail,animateStretch} = createMotion($);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let active=[], generation=0, timer, disposed=false;
  const choose = list => list[Math.floor(Math.random()*list.length)];
  function stop() {
    clearTimeout(timer); generation++;
    active.forEach(a=>a.cancel()); active=[];
  }
  function schedule() {
    clearTimeout(timer);
    if(disposed || document.hidden || reduced.matches) return;
    timer=setTimeout(()=>{
      const names=Object.keys(moves).filter(n=>n!=='Schockreaktion'||Math.random()<.25);
      if(Math.random()<.12) speech.textContent=pick('idle');
      play(choose(names));
    }, 12000+Math.random()*18000);
  }
  async function play(name) {
    stop();
    if(disposed || document.hidden || reduced.matches || !$('cat').animate) return;
    const token=generation, duration=durations[name], tracks=[...moves[name]];
    if(['Kopf schief','Schlafen'].includes(name)) tracks.push(['tongue',[{opacity:0,offset:0},{opacity:0,offset:.35},{opacity:1,offset:.48},{opacity:1,offset:.85},{opacity:0}]]);
    active=name==='Strecken'?[animateStretch(duration)]:name==='Schwanzwedeln'?[animateTail(duration)]:tracks.map(([id,frames])=>$(id).animate(frames.map(f=>typeof f==='string'?{transform:f}:f),{duration,easing:'ease-in-out',fill:'none'}));
    await Promise.allSettled(active.map(a=>a.finished));
    if(token===generation){active=[];schedule();}
  }
  function tap(){if(document.hidden)return;speech.textContent=pick('tap');play(choose(['Pfote zum Bildschirm','Herzchen','Kopf schief']));}
  function visibility(){stop();schedule();}
  $('cat').addEventListener('click',tap);
  $('cat').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tap();}});
  document.addEventListener('visibilitychange',visibility);
  reduced.addEventListener?.('change',visibility);
  if(!opened){speech.textContent=pick('open');opened=true;}
  schedule();
  return ()=>{disposed=true;stop();document.removeEventListener('visibilitychange',visibility);reduced.removeEventListener?.('change',visibility);};
}
export function savedMessage(){return pick('saved');}
