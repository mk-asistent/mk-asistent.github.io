// Studio – snímky karuselů, videa reelů a celé obrázky položek: stáhnou se jednou a pak jsou v zařízení hned. Motor souběžné
// dotazy stejně řadí za sebe, proto jde všechno jednou řadou a to, na co se člověk právě dívá, má přednost.

import { S, motor, umi } from './jadro.js';
import { nactiMedium, ulozMedium, uklidMedia } from './pamet.js';

const NAHLED = 640; // šířka snímku do okna; originál se bere až pro zvětšení
const MAX_PAMET = 60e6; // kolik médií drží paměť stránky (telefon jich moc neunese); v zařízení zůstávají
const pamet = new Map(), bezi = new Map(); // klíč → { znam, data } · klíč → úloha v řadě
let rada = [], jede = false;

async function dalsi() {
  if (jede || !rada.length) return;
  jede = true;
  const u = rada.shift();
  try { u.ok(await u.fn()); } catch (e) { u.ne(e); }
  jede = false; dalsi();
}
function vRade(klic, fn, predem) {
  const ma = bezi.get(klic);
  if (ma) { if (!predem && rada.indexOf(ma) > 0) { rada = [ma].concat(rada.filter((u) => u !== ma)); } return ma.slib; }
  const u = { fn };
  u.slib = new Promise((ok, ne) => { u.ok = ok; u.ne = ne; });
  bezi.set(klic, u);
  if (predem) rada.push(u); else rada.unshift(u);
  u.slib.catch(() => null).then(() => bezi.delete(klic));
  dalsi();
  return u.slib;
}
const velikost = (d) => (d instanceof Blob ? d.size : typeof d === 'string' ? d.length : (d.obrazky || []).concat(d.pribeh || '').reduce((n, x) => n + x.length, 0));
/** Do paměti stránky; když je jí moc, nejdéle nepoužité ven (příště se vezmou ze zařízení). */
function zapamatuj(klic, x) {
  pamet.delete(klic); pamet.set(klic, x);
  let n = 0; pamet.forEach((y) => { n += velikost(y.data); });
  for (const k of pamet.keys()) { if (n <= MAX_PAMET || k === klic) break; n -= velikost(pamet.get(k).data); pamet.delete(k); }
}
/** `znam` = verze obsahu; `null` = motor ji neřekne, pak se drží jen do zavření stránky. Jiná verze téže věci je jiný požadavek. */
async function nacti(klic, znam, fn, predem) {
  const z = String(znam || '');
  for (const vezmi of [() => pamet.get(klic), () => (znam === null ? null : nactiMedium(klic))]) { const x = await vezmi(); if (x && x.znam === z) { zapamatuj(klic, x); return x.data; } }
  return vRade(klic + '|' + z, async () => {
    const x = { znam: z, data: await fn() };
    zapamatuj(klic, x); if (znam !== null) ulozMedium(klic, x);
    return x.data;
  }, predem);
}
/** Co už je v paměti stránky – okno to ukáže bez jediného čekání. */
export const hned = (klic, znam) => { const x = pamet.get(klic); return x && x.znam === String(znam || '') ? x.data : null; };

const znamSnimku = (d) => (d.snimkyOtisk || d.snimkyZmena || '') + '/' + (d.snimku || '') + (umi('snimky') ? '/m' : '');
export const klicSnimku = (d) => 'snimky:' + d.id;
/** Snímky dílu → { obrazky: [data URL], cisla: [1…] }; `male` = zmenšené, originál umí `snimekVelky`. */
export const snimkyDilu = (d, predem) => nacti(klicSnimku(d), znamSnimku(d), async () => {
  const r = await motor('studioSnimky', Object.assign({ dil: d.id }, umi('snimky') ? { velikost: NAHLED } : null));
  return { obrazky: r.obrazky, cisla: r.cisla || r.obrazky.map((x, i) => i + 1), zmena: r.zmena || 0, otisk: r.otisk || '', male: umi('snimky') };
}, predem);
export const snimkyHned = (d) => hned(klicSnimku(d), znamSnimku(d));
export const snimekVelky = (d, cislo) => nacti('snimek:' + d.id + ':' + cislo, d.snimkyOtisk || d.snimkyZmena, async () => (await motor('studioSnimky', { dil: d.id, cislo })).obrazky[0]);

const naBlob = (base64, typ) => { const b = atob(base64), u8 = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u8[i] = b.charCodeAt(i); return new Blob([u8], { type: typ }); };
/** Video reelu → Blob. Verzi umí říct až novější motor; podle délky by se přestříhaný reel nepoznal. */
export const videoReelu = (d, predem) => nacti('video:' + d.reel, d.reelZmena || null, async () => { const r = await motor('studioReelVideo', { reel: d.reel }); return naBlob(r.data, r.typ); }, predem);
/** Celé obrázky položky Studia → { obrazky, pribeh?, video? }. */
export const obrazkyPolozky = (p) => nacti('polozka:' + p.id, p.otisk, async () => { const r = await motor('studioObrazky', { id: p.id }); return { obrazky: r.obrazky, pribeh: r.pribeh || '', pribehDalsi: r.pribehDalsi || [], video: !!r.video }; });
export const videoPolozky = (p) => nacti('video-polozky:' + p.id, p.otisk, async () => { const r = await motor('studioObrazky', { id: p.id, video: true }); return naBlob(String(r.video).replace(/^data:[^,]*,/, ''), 'video/mp4'); });

/** Smí se stahovat dopředu? 'nic' = mobilní data nebo šetření dat; 'male' = telefon a tablet, které síť neřeknou (iPhone, iPad), tam jen
 *  nejbližší karusel (zmenšený do 1 MB) a videa až po klepnutí; 'vse' = Wi-Fi a počítač (ten síť taky neřekne, pozná se podle myši). */
function sit() {
  const c = navigator.connection || {};
  if (c.saveData || /2g/.test(c.effectiveType || '') || c.type === 'cellular') return 'nic';
  return /^(wifi|ethernet)$/.test(c.type || '') || (!c.type && matchMedia('(hover: hover) and (pointer: fine)').matches) ? 'vse' : 'male';
}
/** Video reelu (1,5–3 MB) se začne stahovat už s otevřením okna jen tam, kde to nic nestojí. */
export const videoDopredu = () => sit() === 'vse';
let casDopredu = 0;
/** Po načtení plánu: nejbližší karusely a reely do zařízení, ať se okno otevře rovnou s nimi. `dily` v pořadí, jak jsou na řadě. */
export function prednacti(dily) {
  clearTimeout(casDopredu);
  casDopredu = setTimeout(async () => {
    const co = sit(), karusely = dily.filter((d) => !d.reel && d.snimku > 1).slice(0, co === 'vse' ? 3 : umi('snimky') ? 1 : 0), reely = co === 'vse' ? dily.filter((d) => d.reel).slice(0, 2) : [];
    uklidMedia(dily.flatMap((d) => [klicSnimku(d), 'video:' + d.reel]).concat(dily.flatMap((d) => Array.from({ length: d.reel ? 0 : d.snimku || 0 }, (x, i) => 'snimek:' + d.id + ':' + (i + 1))), ((S.data && S.data.polozky) || []).flatMap((p) => ['polozka:' + p.id, 'video-polozky:' + p.id])));
    if (co === 'nic') return;
    for (const d of karusely) { if (document.hidden) return; try { await snimkyDilu(d, true); } catch (e) { return; } }
    for (const d of reely) { if (document.hidden) return; try { await videoReelu(d, true); } catch (e) { return; } }
  }, 1500);
}
