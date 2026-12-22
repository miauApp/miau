import {catArt} from './cat-art.js?v=0.3.0-beta.4';
import {moves,durations,createMotion} from './cat-motion.js?v=0.3.0-beta.4';
import {createMessagePicker,rewards} from './content/messages.js?v=0.3.0-beta.4';
const pick = createMessagePicker();
let opened = false, previousReward;
export function mountCat(root, celebration=false) {
  if (!root) return () => {};
  root.innerHTML = catArt + '<p class="mascot-speech" aria-live="polite"></p>';
  const $ = id => root.querySelector('#'+id);
  const speech = root.querySelector('.mascot-speech');
  const {animateTail,animateStretch} = createMotion($);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let lastTap;
  let active=[], generation=0, timer, disposed=false;
  const choose = list => list[Math.floor(Math.random()*list.length)];
  function stop() {
    clearTimeout(timer); generation++;
    active.forEach(a=>a.cancel()); active=[];
  }
  function schedule() {
    clearTimeout(timer);
    if(typeof celebration==='string' || disposed || document.hidden || reduced.matches) return;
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
  function tap(){if(document.hidden)return;speech.textContent=pick('tap');lastTap=choose(Object.keys(moves).filter(name=>name!==lastTap));play(lastTap);}
  function visibility(){stop();schedule();}
  if (typeof celebration==='string') {
    const [names,lines]=rewards[celebration];
    speech.textContent=previousReward=choose(lines.filter(line=>line!==previousReward));
    $('cat').setAttribute('aria-hidden','true');
    $('cat').removeAttribute('tabindex');
    play(choose(names));
    return ()=>{disposed=true;stop();};
  }
  $('cat').addEventListener('click',tap);
  $('cat').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tap();}});
  document.addEventListener('visibilitychange',visibility);
  reduced.addEventListener?.('change',visibility);
  if(celebration){speech.textContent=pick('saved');play(choose(Object.keys(moves)));}
  else if(!opened){speech.textContent=pick('open');opened=true;}
  schedule();
  return ()=>{disposed=true;stop();document.removeEventListener('visibilitychange',visibility);reduced.removeEventListener?.('change',visibility);};
}
export function savedMessage(){return pick('saved');}

// Ein kurzer Auftritt bleibt unabhängig von der Navigation und blockiert keine Eingabe.
export const celebrationDuration = 3000;

// Koordinaten relativ zum Layout-Viewport, auch bei eingeblendeter Tastatur.
export function celebrationInsets(viewport, navigationTop, layoutWidth, layoutHeight) {
  const visibleBottom = viewport.offsetTop + viewport.height;
  const bottom = Math.min(visibleBottom, navigationTop);
  return {right: Math.max(12, layoutWidth - viewport.offsetLeft - viewport.width + 12),
    bottom: Math.max(12, layoutHeight - bottom + 12)};
}
let dismissCelebration=()=>{};
export function clearCelebration(){dismissCelebration();}
export function celebrateSaved(){
  dismissCelebration();
  const root=document.createElement('aside');root.className='mascot mascot-celebration';
  document.body.append(root);const dispose=mountCat(root,true);
  const viewport=window.visualViewport;
  const nav=document.querySelector('#navigation');
  function position(){
    const visible=viewport||{offsetTop:0,offsetLeft:0,width:window.innerWidth,height:window.innerHeight};
    const rect=nav?.getBoundingClientRect();
    const navTop=rect?.height && rect.top>=visible.offsetTop ? rect.top : Infinity;
    const insets=celebrationInsets(visible,navTop,window.innerWidth,window.innerHeight);
    root.style.right=`${insets.right}px`;
    root.style.bottom=`${insets.bottom}px`;
  }
  const observer=new ResizeObserver(position);
  if(nav)observer.observe(nav);
  viewport?.addEventListener('resize',position);
  viewport?.addEventListener('scroll',position);
  window.addEventListener('resize',position);
  window.addEventListener('scroll',position);
  position();
  const timer=setTimeout(()=>dismissCelebration(),celebrationDuration);
  dismissCelebration=()=>{
    clearTimeout(timer);observer.disconnect();
    viewport?.removeEventListener('resize',position);
    viewport?.removeEventListener('scroll',position);
    window.removeEventListener('resize',position);
    window.removeEventListener('scroll',position);
    dispose();root.remove();dismissCelebration=()=>{};
  };
}
