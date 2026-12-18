// Updates werden erst nach Zustimmung und ohne offene Formulare aktiviert.
export function canActivateUpdate(clientIds, requesterId) {
  return clientIds.every(id=>id===requesterId);
}
export function setupUpdates() {
  if(!('serviceWorker' in navigator))return;
  const sw=navigator.serviceWorker;
  let registration, banner, applying=false;
  function offer(){
    if(!registration?.waiting||banner||!sw.controller)return;
    banner=document.createElement('section');banner.className='update-banner';banner.setAttribute('role','status');
    const title=document.createElement('strong');title.textContent='Eine neue Version ist da!';
    const message=document.createElement('p');message.textContent='miau. hat etwas Neues für dich. Deine Karteikarten bleiben erhalten.';
    const now=document.createElement('button');now.textContent='Jetzt aktualisieren';
    const later=document.createElement('button');later.textContent='Später';later.className='secondary';
    now.onclick=()=>{
      if(document.querySelector('main form')){message.textContent='Bitte zuerst das geöffnete Formular speichern oder schließen.';return;}
      if(!registration.waiting){message.textContent='Bitte die App erneut öffnen.';return;}
      applying=true;now.disabled=true;later.disabled=true;document.querySelector('main').inert=true;document.querySelector('nav').inert=true;document.querySelector('header').inert=true;registration.waiting.postMessage({type:'ACTIVATE_UPDATE'});
    };
    later.onclick=()=>{banner.remove(); /* Bis zum nächsten Öffnen nicht erneut anzeigen. */};
    sw.addEventListener('message',event=>{if(event.data?.type==='UPDATE_BLOCKED'){applying=false;now.disabled=false;later.disabled=false;for(const node of document.querySelectorAll('main,nav,header'))node.inert=false;message.textContent='Bitte andere miau.-Fenster schließen und erneut versuchen.';}});
    banner.append(title,message,now,later);document.body.insertBefore(banner,document.querySelector('main'));
  }
  sw.addEventListener('controllerchange',()=>{if(applying)location.reload();});
  async function check(){if(registration&&navigator.onLine)try{await registration.update();offer();}catch(error){console.warn('Updateprüfung nicht möglich:',error);}}
  sw.register('./service-worker.js',{updateViaCache:'none'}).then(reg=>{
    registration=reg;offer();reg.addEventListener('updatefound',()=>{const worker=reg.installing;worker?.addEventListener('statechange',()=>{if(worker.state==='installed')offer();});});check();
  }).catch(error=>console.warn('Offline-Basis nicht verfügbar:',error));
  window.addEventListener('online',check);document.addEventListener('visibilitychange',()=>{if(!document.hidden)check();});
}
