// Die Datenbank ist unabhängig vom Offline-Cache. Migrationen nur ergänzend durchführen.
const stores = {subjects:'id', topics:'id', cards:'id', images:'id', trash:'id', settings:'key'};
let connection;
export function openDatabase() {
  if (!connection) connection = new Promise((resolve, reject) => {
    const request = indexedDB.open('miau', 1);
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
export async function subjectTransaction(change) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const names = ['subjects','trash','topics','cards'];
    const tx = db.transaction(names, change ? 'readwrite' : 'readonly');
    const stores = Object.fromEntries(names.map(name => [name,tx.objectStore(name)]));
    const requests = names.map(name => stores[name].getAll());
    let result, failure;
    requests.at(-1).onsuccess = () => {
      try {
        result = Object.fromEntries(names.map((name,i) => [name,requests[i].result]));
        if (change) change(result, stores.subjects, stores.trash, stores.topics, stores.cards);
      } catch (error) { failure = error; tx.abort(); }
    };
    tx.oncomplete = () => resolve(result);
    tx.onabort = () => reject(failure || tx.error || new Error('Speichern abgebrochen.'));
  });
}
