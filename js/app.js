import {renderLearning,showCounts} from './ui/learning-view.js?v=0.4.0-beta.1';
import {mountCat,clearCelebration} from './cat.js?v=0.4.0-beta.1';
import {setupUpdates} from './updates.js?v=0.4.0-beta.1';
import {renderCreate} from './ui/cards-view.js?v=0.4.0-beta.1';
import { renderSubjects } from './ui/subjects-view.js?v=0.4.0-beta.1';
import { resolveRoute, renderNavigation } from './ui/navigation.js?v=0.4.0-beta.1';
import { views } from './ui/views.js?v=0.4.0-beta.1';
const view = document.querySelector('#view');
let disposeCat = () => {};
function render() {
  disposeCat();
  document.body.classList.remove('studying');
  view.replaceChildren();
  const route = resolveRoute(location.hash);
  if(route==='start')clearCelebration();
  if (route==='learn') renderLearning(view);
  else if (route==='create'||route.startsWith('create/')) renderCreate(view,route);
  else if (route.startsWith('subject/')) renderSubjects(view, route);
  else if (['cards','settings','trash'].includes(route)) renderSubjects(view, route);
  else view.innerHTML = views[route]();
  document.querySelector('#navigation').innerHTML = renderNavigation(route);
  if (route==='start') showCounts(view);
  disposeCat = mountCat(view.querySelector('[data-mascot]'));
  view.focus({preventScroll: true});
  window.scrollTo(0, 0);
}
let renderedHash=location.hash;
window.addEventListener('hashchange',()=>{
  if(document.body.classList.contains('studying') && !view.querySelector('dialog[data-finished]') &&
     !confirm('Lernrunde beenden? Gespeicherte Bewertungen bleiben erhalten.')){
    history.replaceState(null,'',renderedHash);return;
  }
  if(view.querySelector('form[data-dirty="true"]') && !confirm('Ungespeicherte Änderungen verwerfen?')){history.replaceState(null,'',renderedHash||'#start');return;}
  renderedHash=location.hash;render();
});
window.addEventListener('beforeunload',event=>{if(view.querySelector('form[data-dirty="true"]')){event.preventDefault();event.returnValue='';}});
render();
setupUpdates();
// Nur bei tatsächlich verkleinertem sichtbaren Bereich die Navigation ausblenden.
const viewport = window.visualViewport;
function updateKeyboardLayout() {
  const field = document.activeElement;
  const editing = field?.matches('.card-editor textarea');
  const open = Boolean(editing && viewport && window.innerHeight - viewport.height > 120);
  document.body.classList.toggle('keyboard-open',open);
  if(open) field.scrollIntoView({block:'nearest'});
}
viewport?.addEventListener('resize',updateKeyboardLayout);
document.addEventListener('focusin',updateKeyboardLayout);
document.addEventListener('focusout',()=>requestAnimationFrame(updateKeyboardLayout));
