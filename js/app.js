import {renderCreate} from './ui/cards-view.js';
import { renderSubjects } from './ui/subjects-view.js';
import { resolveRoute, renderNavigation } from './ui/navigation.js';
import { views } from './ui/views.js';
const view = document.querySelector('#view');
function render() {
  const route = resolveRoute(location.hash);
  if (route==='create'||route.startsWith('create/')) renderCreate(view,route);
  else if (route.startsWith('subject/')) renderSubjects(view, route);
  else if (['cards','settings','trash'].includes(route)) renderSubjects(view, route);
  else view.innerHTML = views[route]();
  document.querySelector('#navigation').innerHTML = renderNavigation(route);
  const card = document.querySelector('#demo-card');
  if (card) {
    let revealed = false;
    card.addEventListener('click', () => {
      revealed = !revealed;
      document.querySelector('#card-side').textContent = revealed ? 'Rückseite' : 'Vorderseite';
      document.querySelector('#card-text').textContent = revealed ? 'Paris' : 'Was ist die Hauptstadt von Frankreich?';
      card.setAttribute('aria-label', revealed ? 'Rückseite: Paris. Karte umdrehen' : 'Vorderseite: Was ist die Hauptstadt von Frankreich? Karte umdrehen');
    });
  }
  view.focus({preventScroll: true});
  window.scrollTo(0, 0);
}
let renderedHash=location.hash;
window.addEventListener('hashchange',()=>{
  if(view.querySelector('form[data-dirty="true"]') && !confirm('Ungespeicherte Änderungen verwerfen?')){history.replaceState(null,'',renderedHash||'#start');return;}
  renderedHash=location.hash;render();
});
window.addEventListener('beforeunload',event=>{if(view.querySelector('form[data-dirty="true"]')){event.preventDefault();event.returnValue='';}});
render();
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./service-worker.js').catch(error => console.warn('Offline-Basis nicht verfügbar:', error));
}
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
