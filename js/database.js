import {createNumberAllocator,migrateNumbers} from './card-numbers.js?v=0.3.0-beta.3';
// Die Datenbank ist unabhängig vom Offline-Cache. Migrationen nur ergänzend durchführen.
const stores = {subjects:'id', topics:'id', cards:'id', images:'id', trash:'id', settings:'key', learning:'id'};
let connection;
export function openDatabase() {
  if (!connection) connection = new Promise((resolve, reject) => {
    const request = indexedDB.open('miau', 2);
    request.onupgradeneeded = () => {
      for (const [name, keyPath] of Object.entries(stores)) {
        if (!request.result.objectStoreNames.contains(name)) request.result.createObjectStore(name, {keyPath});
      }
    };
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error('Bitte andere App-Fenster schließen und neu laden.'));
    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => { db.close(); connection = undefined; };
      resolve(db);
    };
  }).catch(error => { connection = undefined; throw error; });
  return connection;
}
// Alle Änderungen werden erst nach erfolgreichem Transaktionsabschluss bestätigt.
export async function subjectTransaction(change, includeLearning=false) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const names = ['subjects','trash','topics','cards','settings'];
    if (includeLearning) names.push('learning');
    const tx = db.transaction([...new Set([...names,'learning'])], 'readwrite');
    const stores = Object.fromEntries(names.map(name => [name,tx.objectStore(name)]));
    const requests = names.map(name => stores[name].getAll());
    let result, failure;
    requests.at(-1).onsuccess = () => {
      try {
        result = Object.fromEntries(names.map((name,i) => [name,requests[i].result]));
        // Migration und Nummernvergabe erfolgen atomar mit den Kartendaten.
        const assign=createNumberAllocator(result.cards,result.settings,entry=>stores.settings.put(entry));
        migrateNumbers(result.cards,assign,card=>stores.cards.put(card));
        const oldCards=new Map(result.cards.map(card=>[card.id,card]));
        const numberedCards={put(card){const updated=assign(card,oldCards.get(card.id));oldCards.set(card.id,updated);return stores.cards.put(updated);},delete(id){oldCards.delete(id);tx.objectStore('learning').delete(id);return stores.cards.delete(id);}};
        if (change) change(result, stores.subjects, stores.trash, stores.topics, numberedCards, stores.settings, tx.objectStore('learning'));
      } catch (error) { failure = error; tx.abort(); }
    };
    tx.oncomplete = () => resolve(result);
    tx.onabort = () => reject(failure || tx.error || new Error('Speichern abgebrochen.'));
  });
}
