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
    const tx = db.transaction(['subjects','trash'], change ? 'readwrite' : 'readonly');
    const subjects = tx.objectStore('subjects');
    const trash = tx.objectStore('trash');
    const a = subjects.getAll(), b = trash.getAll();
    let result, failure;
    b.onsuccess = () => {
      try {
        result = {subjects:a.result, trash:b.result};
        if (change) change(result, subjects, trash);
      } catch (error) { failure = error; tx.abort(); }
    };
    tx.oncomplete = () => resolve(result);
    tx.onabort = () => reject(failure || tx.error || new Error('Speichern abgebrochen.'));
  });
}
