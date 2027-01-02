// Studio – fotky v zařízení (IndexedDB). iPhone stránku na pozadí klidně ukončí (třeba když se otevře foťák); rozdělaná
// práce je v localStorage a její fotky tady, takže se po návratu nic neztratí. Bez úložiště se fotky drží jen v paměti.

const DB = 'studio', SKLAD = 'fotky';
let spojeni = null;

function db() {
  if (!spojeni) {
    spojeni = new Promise((ok, ne) => {
      const r = indexedDB.open(DB, 1);
      r.onupgradeneeded = () => r.result.createObjectStore(SKLAD);
      r.onsuccess = () => ok(r.result);
      r.onerror = () => ne(r.error);
    });
    spojeni.catch(() => { spojeni = null; });
  }
  return spojeni;
}

function dotaz(rezim, fn) {
  return db().then((d) => new Promise((ok, ne) => {
    const t = d.transaction(SKLAD, rezim), r = fn(t.objectStore(SKLAD));
    t.oncomplete = () => ok(r && r.result);
    t.onerror = t.onabort = () => ne(t.error);
  }));
}

export const ulozFotku = (id, blob) => dotaz('readwrite', (s) => s.put(blob, id)).then(() => true, () => false);
// Zásilky čekající na motor: každá má svůj záznam (id = člověk, druh a otisk obrázků), dvě okna ani dva lidé si je nepřepíšou. true = zapsáno.
const ZASILKA = 'fronta:';
export const ulozZasilku = (x) => dotaz('readwrite', (s) => s.put(x, ZASILKA + x.id)).then(() => true, () => false);
export const smazZasilku = (id) => dotaz('readwrite', (s) => s.delete(ZASILKA + id)).then(() => true, () => false);
export const nactiZasilky = () => dotaz('readonly', (s) => s.getAll(IDBKeyRange.bound(ZASILKA, ZASILKA + '\uffff'))).catch(() => []);
export const nactiFotku = (id) => dotaz('readonly', (s) => s.get(id)).catch(() => null);
// Stažené snímky karuselů a videa reelů (media.js): { znam, data }, `znam` se změní s novou podobou.
const MEDIUM = 'media:';
export const nactiMedium = (klic) => dotaz('readonly', (s) => s.get(MEDIUM + klic)).then((x) => x || null, () => null);
export const ulozMedium = (klic, x) => dotaz('readwrite', (s) => s.put(x, MEDIUM + klic)).then(() => true, () => false);
/** Nechá jen média s danými klíči; bez nich (odpojení) smaže všechna. */
export const uklidMedia = (nechat) => dotaz('readonly', (s) => s.getAllKeys(IDBKeyRange.bound(MEDIUM, MEDIUM + '\uffff')))
  .then((l) => Promise.all((l || []).filter((k) => !nechat || nechat.indexOf(k.slice(MEDIUM.length)) < 0).map((k) => dotaz('readwrite', (s) => s.delete(k)))))
  .catch(() => null);
/** Smaže fotky, které už žádná rozdělaná práce nepoužívá. */
export const uklidFotky = (nechat) => dotaz('readonly', (s) => s.getAllKeys())
  .then((klice) => Promise.all((klice || []).filter((k) => !/^(fronta|media):/.test(k) && nechat.indexOf(k) < 0).map((k) => dotaz('readwrite', (s) => s.delete(k)))))
  .catch(() => null);
