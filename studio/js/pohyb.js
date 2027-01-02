// Pohyby pantera. Atlas pantery/pohyb/<id>.webp = snímky jedné oslavy v mřížce; pantery/pohyby.json říká, kde snímek leží na statickém
// obrázku téže pózy (`ram`, body obrázku), kolik jich je a jak rychle běží. Stahuje se až při použití a jen jednou: soubor zůstane
// v mezipaměti zařízení (studio-pohyb), rozbalené jsou v paměti nejvýš tři – jeden má rozbalený kolem 60 MB.

const SLOZKA = new URL('../pantery/', import.meta.url).href, MEZIPAMET = 'studio-pohyb', V_PAMETI = 3;
export const PAUZA_MS = 800; // jednorázová oslava na konci chvíli podrží poslední snímek

let seznam = null, pohyby = null;
const pamet = new Map(), nacita = new Map(); // id → rozbalený pohyb (poslední použitý na konci), id → Promise

/** Přehled pohybů (bez obrázků): po načtení jde synchronně ptát přes `maPohyb`. Bez sítě prázdný, příště se zkusí znovu. */
export function nactiSeznam() {
  if (!seznam) {
    seznam = fetch(SLOZKA + 'pohyby.json').then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then((d) => { pohyby = d; return d; });
    seznam.catch(() => { seznam = null; });
  }
  return seznam.catch(() => ({}));
}
export const maPohyb = (id) => !!(pohyby && Object.prototype.hasOwnProperty.call(pohyby, id));

/** Rozbalený pohyb, jestli už je v paměti (jinak null) – pro kreslení, které nečeká. */
export function hotovyPohyb(id) {
  const p = pamet.get(id);
  if (p) { pamet.delete(id); pamet.set(id, p); }
  return p || null;
}

/** Načte pohyb → { ram, snimek, sloupcu, snimku, fps, smycka, klid, cislo?, img }, nebo null (póza pohyb nemá, chybí síť). */
export async function nactiPohyb(id) {
  if (pamet.has(id)) return hotovyPohyb(id);
  if (!maPohyb(id)) { await nactiSeznam(); if (!maPohyb(id)) return null; }
  if (!nacita.has(id)) nacita.set(id, rozbal(id).catch(() => null).then((p) => { nacita.delete(id); return p; }));
  return nacita.get(id);
}

async function rozbal(id) {
  const z = pohyby[id], img = await obrazek(await soubor(SLOZKA + 'pohyb/' + id + '.webp', otisk(JSON.stringify(z))));
  const p = Object.assign({ id, img }, z);
  pamet.set(id, p);
  while (pamet.size > V_PAMETI) { const k = pamet.keys().next().value, stary = pamet.get(k); pamet.delete(k); if (stary.img.close) stary.img.close(); }
  return p;
}
const otisk = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = (Math.imul(h, 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };

/** Soubor z mezipaměti zařízení, jinak ze sítě. Přepracovaný atlas má v seznamu jiná čísla, a tedy i jinou adresu; stará se smaže. */
async function soubor(url, verze) {
  const adresa = url + '?v=' + verze, sklad = self.caches ? await caches.open(MEZIPAMET).catch(() => null) : null;
  const ulozeny = sklad && await sklad.match(adresa).catch(() => null);
  if (ulozeny) return ulozeny.blob();
  const r = await fetch(adresa);
  if (!r.ok) throw new Error('HTTP ' + r.status);
  if (sklad) {
    const kopie = r.clone();
    sklad.delete(url, { ignoreSearch: true }).then(() => sklad.put(adresa, kopie)).catch(() => { /* plné zařízení – příště znovu ze sítě */ });
  }
  return r.blob();
}

async function obrazek(blob) {
  if (self.createImageBitmap) { try { return await createImageBitmap(blob); } catch (e) { /* starší Safari webp takhle neumí */ } }
  const url = URL.createObjectURL(blob);
  try {
    const i = new Image(); i.src = url;
    await i.decode();
    return i;
  } finally { URL.revokeObjectURL(url); }
}

/** Jedno kolo pohybu v ms (jednorázová oslava i s pauzou na konci). */
export const kolo = (p) => p.snimku / p.fps * 1000 + (p.smycka ? 0 : PAUZA_MS);
/** Čas snímku, na kterém pohyb vypadá jako statický obrázek – náhled videa, zastavené přehrávání. */
export const casKlidu = (p) => (p.klid + 0.5) / p.fps * 1000;
/** Kde má začít video: smyčka na statickém obrázku (první snímek je zároveň náhled a konec na něj naváže), oslava od začátku. */
export const zacatekVidea = (p) => (p.smycka ? casKlidu(p) : 0);
/** Délka videa v sekundách: celá kola, co nejblíž sedmi sekundám. */
export function delkaVidea(p) {
  const k = kolo(p) / 1000;
  return Math.max(1, Math.round(7 / k)) * k;
}

/** Snímek v čase t (ms): { i, x, y, w, h } = pořadí a výřez v atlasu. */
export function snimekPohybu(p, t) {
  const v = ((t % kolo(p)) + kolo(p)) % kolo(p), i = Math.min(p.snimku - 1, Math.floor(v * p.fps / 1000 + 1e-6)), [w, h] = p.snimek;
  return { i, x: (i % p.sloupcu) * w, y: Math.floor(i / p.sloupcu) * h, w, h };
}

/** Nakreslí snímek na místo statického obrázku; `ctx` je v bodech toho obrázku. → snímek (kvůli číslu na dresu) */
export function kresliSnimek(ctx, p, t) {
  const s = snimekPohybu(p, t);
  ctx.drawImage(p.img, s.x, s.y, s.w, s.h, p.ram[0], p.ram[1], p.ram[2], p.ram[3]);
  return s;
}

export const bezPohybu = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Přehrává na plátně: `nakresli(t)` dostane čas v ms, první je `od` (casKlidu – pohyb se rozběhne ze statického obrázku bez skoku).
 *  Běží jen, když je plátno vidět; kdo má v zařízení vypnuté animace, dostane jen ten první snímek. → { stop, bezi } */
export function prehravej(platno, nakresli, od) {
  let id = 0, cas = od || 0, minule = 0, vidi = false, konec = false;
  const krok = (ted) => {
    id = 0;
    if (konec) return;
    if (!platno.isConnected) return stop();
    cas += minule ? Math.min(100, ted - minule) : 0; minule = ted;
    nakresli(cas);
    id = requestAnimationFrame(krok);
  };
  const srovnej = () => {
    const ma = vidi && !document.hidden && !konec;
    if (ma && !id) { minule = 0; id = requestAnimationFrame(krok); } else if (!ma && id) { cancelAnimationFrame(id); id = 0; }
  };
  const pozor = new IntersectionObserver((l) => { vidi = l[l.length - 1].isIntersecting; srovnej(); });
  function stop() { konec = true; if (id) cancelAnimationFrame(id); id = 0; pozor.disconnect(); document.removeEventListener('visibilitychange', srovnej); }
  if (bezPohybu()) { nakresli(cas); return { stop, bezi: () => false }; }
  pozor.observe(platno); document.addEventListener('visibilitychange', srovnej);
  return { stop, bezi: () => !!id };
}
