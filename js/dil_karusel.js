// Karusel z Plánu na Instagram (Michal 31. 12. 2026: „přidej ta tlačítka“): v okně dílu Zveřejnit teď, Naplánovat, Uložit změny a Zrušit plán.
// Obrázky jdou stejnou cestou jako ze Studia (studioUlozit → plán motoru, vyjdou i se zavřenou aplikací), proto jsou i ve Studiu → Odeslané.
// - Díl a jeho položka ve Studiu patří k sobě podle otisku z id dílu; nové znění se stejným otiskem nahradí v motoru to, které ještě nevyšlo.
// - Motor stav karuselu mezi díly nepočítá → doplní ho sKaruselem() (karta i okno), po vyjití se díl jednou označí „Vyšlo“ jako ručně.
// Čte se studioData, jen když je v plánu nevyšlý karusel se snímky (nejvýš jednou za 5 min, kolem vyjití za minutu).

import { volej, jeDemo } from './api.js';
import { umiMotor, zmeneno } from './stav.js';
import { esc, uloziste, tvar } from './pomocne.js';
import { IKONY } from './ikony.js';
import { toast, potvrd } from './ui.js';
import { ucetIg } from './reely.js';
import * as P from './ig_prubeh.js';

const ULOZISTE = 'asistent.data.karusely';
const MAX_SNIMKU = 10;          // jako motor (MAX_KARUSEL) – Instagram víc nevezme
const POPISEK_MAX = 2200;
const CIST_PO = 5 * 60e3, CIST_PO_BRZY = 60e3;
const KROK_PO = 4000, KROKY_NEJDEL = 4 * 60e3;

const s = { polozky: (!jeDemo() && uloziste.cti(ULOZISTE)) || {}, dily: [], cteno: 0, nacita: false, oznaceno: {}, naPlan: null };
const f = {}; // id dílu → { kdy (jen změněný čas), odesila: 'ted' | 'plan' | 'zrusit' | '', chyba }
const snimku = (d) => d.snimku + ' ' + tvar(d.snimku, 'snímek', 'snímky', 'snímků');
const formular = (d) => (f[d.id] = f[d.id] || { kdy: '', odesila: '', chyba: '' });

/** Stálý otisk dílu (16 hex znaků – víc motor k porovnání nepotřebuje). */
export function otisk(id) {
  let a = 2166136261, b = 5381;
  for (const z of 'dil:' + id) { const c = z.codePointAt(0); a = Math.imul(a ^ c, 16777619) >>> 0; b = (Math.imul(b, 33) ^ c) >>> 0; }
  return a.toString(16).padStart(8, '0') + b.toString(16).padStart(8, '0');
}

const lze = (d) => !!d && d.format === 'karusel' && d.snimku > 1 && umiMotor('studioUlozit');
const polozka = (d) => s.polozky[otisk(d.id)] || null;
const rozepsano = (d) => !!f[d.id] && !!f[d.id].odesila;

/** Díl se stavem karuselu na Instagramu (naplánováno, vyšlo, nepovedlo se); ostatní díly beze změny. */
export function sKaruselem(d) {
  if (!lze(d)) return d;
  const r = Object.assign({}, d, { karuselIg: true }), x = d.stav === 'vyveseno' ? null : polozka(d);
  if (x) Object.assign(r, x.plan.stav === 'hotovo' ? { stav: 'vyveseno' } : { stav: 'naplanovano', planKdy: x.plan.kdy, chybaIg: x.plan.stav === 'chyba' });
  return r;
}

// ---------------------------------------------------------------- čtení

function prijmi(polozky) {
  const znam = new Set(s.dily.map((d) => otisk(d.id))), n = {};
  // motor řadí od nejnovější – platí první
  (polozky || []).forEach((x) => { const o = x.dil ? otisk(x.dil) : x.otisk; if (x.druh === 'karusel' && x.moje && znam.has(o) && !n[o]) n[o] = { id: x.id, popisek: x.popisek, vytvoreno: x.vytvoreno, plan: x.plan || {} }; });
  s.polozky = n;
  s.cteno = Date.now();
  if (!jeDemo()) uloziste.pis(ULOZISTE, n);
  s.dily.forEach(oznacVyslo);
}

/** Vyšlý karusel zapíše do plánu dílů (platí i potom, co ho Studio časem vyřadí). */
function oznacVyslo(d) {
  const x = polozka(d);
  if (d.stav === 'vyveseno' || !x || x.plan.stav !== 'hotovo' || s.oznaceno[d.id]) return;
  s.oznaceno[d.id] = true;
  volej('reelyPlanUlozit', { dil: { id: d.id, zmeny: { hotovo: true } } }).then((p) => s.naPlan(p), () => { delete s.oznaceno[d.id]; });
}

function nacti() {
  if (s.nacita) return;
  s.nacita = true;
  volej('studioData').then((x) => prijmi(x && x.polozky), () => { s.cteno = Date.now(); }).then(() => { s.nacita = false; zmeneno(); });
}

/** Volá stránka plánu při každém vykreslení: dily = díly z motoru, naPlan = převzetí nového plánu. */
export function hlidej(dily, naPlan) {
  s.dily = dily.filter((d) => lze(d) && !d.zruseno);
  s.naPlan = naPlan;
  const nevysle = s.dily.filter((d) => d.stav !== 'vyveseno');
  if (!nevysle.length || nevysle.some(rozepsano)) return;
  const brzy = nevysle.some((d) => { const x = polozka(d); return x && P.naRade(x.plan, Date.now()); });
  if (Date.now() - s.cteno > (brzy ? CIST_PO_BRZY : CIST_PO)) nacti();
}

// ---------------------------------------------------------------- zobrazení v okně dílu

const doPole = (t) => { const d = new Date(t); return new Date(t - d.getTimezoneOffset() * 60e3).toISOString().slice(0, 16); };

/** Čas v poli: co Michal změnil → čas plánu → termín dílu → příští celá hodina. */
function kdyDoPole(d, terminDilu) {
  const m = formular(d), x = polozka(d);
  if (m.kdy) return m.kdy;
  if (x && P.ceka(x.plan)) return doPole(x.plan.kdy);
  return Date.parse(terminDilu) > Date.now() ? terminDilu : doPole(Math.ceil(Date.now() / 36e5 + 0.5) * 36e5);
}

/** Co se od naplánování změnilo (v plánu na Instagramu zůstává staré znění, dokud se změny neuloží). */
function zmenenoOdPlanu(d, popisek) {
  const x = polozka(d);
  if (!x || !P.ceka(x.plan)) return '';
  return [popisek.trim() !== String(x.popisek || '').trim() ? 'popisek' : '', d.snimkyZmena > x.vytvoreno ? 'snímky' : ''].filter(Boolean).join(' a ');
}

/** Části okna dílu { prubeh, instagram, akce } jako u reelu, nebo null (není karusel, motor to neumí). */
export function instagramKaruselu(d, terminDilu, popisek) {
  if (!lze(d)) return null;
  const x = polozka(d), p = x ? x.plan : null, m = formular(d), ted = Date.now();
  const bezi = P.rozpracovana(p) || m.odesila === 'ted', ceka = P.ceka(p), venku = d.stav === 'vyveseno' || (p && p.stav === 'hotovo');
  const prubeh = p && P.ukazatKroky(p, ted) ? '<div class="ig-prubeh" data-dk-prubeh="' + esc(p.stav) + '">' + P.krokyHtml(p, { ted, video: false }) + '</div>' : '';
  const naIg = p && /^https:\/\/(www\.)?instagram\.com\//.test(p.odkaz || '')
    ? '<a class="btn btn--ghost" href="' + esc(p.odkaz) + '" target="_blank" rel="noopener noreferrer">' + IKONY.odkaz + '<span>Na Instagramu</span></a>' : '';
  const tl = (atribut, trida, ikona, text) => '<button type="button" class="btn ' + trida + '" ' + atribut + (bezi || m.odesila ? ' disabled' : '') + '>' + ikona + '<span>' + text + '</span></button>';
  // díl ručně označený „Vyšlo“, ale plán na Instagramu dál platí → vyšel by podruhé
  if (venku && ceka) return { prubeh, instagram: '<p class="pruh pruh-varovani" data-dk-podruhe>Díl je označený Vyšlo, ale plán na Instagramu pořád platí a karusel by vyšel znovu. Když už venku je, zruš plán.</p>',
    akce: tl('data-dk-zrusit', 'btn--ghost', IKONY.zavrit, m.odesila === 'zrusit' ? 'Ruším…' : 'Zrušit plán') };
  if (venku) return { prubeh, instagram: '', akce: naIg };
  if (d.snimku > MAX_SNIMKU) return { prubeh, akce: '', instagram: '<p class="pruh pruh-varovani">Instagram vezme nejvýš ' + MAX_SNIMKU + ' snímků, karusel jich má ' + d.snimku + '.</p>' };
  const zmena = zmenenoOdPlanu(d, popisek || '');
  return {
    prubeh,
    instagram: '<section class="reel-detail__cast reel-ig"><div class="reel-ig__hlava"><span class="label">' + IKONY.instagram + 'Instagram ' + esc(ucetIg()) + '</span>' +
        (ceka ? '<span class="tag tag--plan">naplánováno</span>' : '') + '</div>' +
      '<label><span class="label">' + (ceka ? 'Vyjde' : 'Naplánovat na') + '</span><input class="field" type="datetime-local" data-dk-kdy data-pole="dk-kdy" value="' + esc(kdyDoPole(d, terminDilu)) + '"></label>' +
      '<p class="napoveda">Karusel, ' + snimku(d) + ' s popiskem nahoře. Naplánovaný vyjde do 10 minut po zadaném čase, i když je aplikace zavřená.</p>' +
      (zmena ? '<p class="pruh pruh-varovani" data-dk-zmena>Změna od naplánování: ' + zmena + '. Na Instagram půjde až po Uložit změny.</p>' : '') +
      (m.chyba ? '<p class="pruh pruh-varovani" data-dk-chyba>' + esc(m.chyba) + '</p>' : '') + '</section>',
    akce: tl('data-dk-ted', 'btn--plan', IKONY.odeslat, bezi ? 'Zveřejňuji…' : 'Zveřejnit teď') +
      (P.rozpracovana(p) ? '' : tl('data-dk-plan', 'btn--ghost', IKONY.kalendar, m.odesila === 'plan' ? 'Ukládám…' : ceka ? 'Uložit změny' : 'Naplánovat') +
        (p ? tl('data-dk-zrusit', 'btn--ghost', IKONY.zavrit, m.odesila === 'zrusit' ? 'Ruším…' : 'Zrušit plán') : ''))
  };
}

export function zmenKdy(d, hodnota) { formular(d).kdy = hodnota; }

// ---------------------------------------------------------------- odeslání

/** Malý náhled do seznamu ve Studiu (motor bere do 40 000 znaků). */
async function nahled(src) {
  try {
    const i = new Image();
    i.src = src;
    await i.decode();
    const c = document.createElement('canvas');
    c.width = 240;
    c.height = Math.round(240 * i.naturalHeight / i.naturalWidth);
    c.getContext('2d').drawImage(i, 0, 0, c.width, c.height);
    const u = c.toDataURL('image/jpeg', 0.7);
    return u.length < 40000 ? u : '';
  } catch (e) { return ''; }
}

/** Jedna akce naráz; stav tlačítek a chyba patří k dílu. */
async function prace(d, co, fn) {
  const m = formular(d);
  if (m.odesila) return; // dvojí klepnutí nesmí poslat totéž dvakrát
  m.odesila = co;
  m.chyba = '';
  zmeneno();
  try { await fn(m); } catch (e) {
    m.chyba = (e && e.message) || 'Nepovedlo se to odeslat.';
    toast(m.chyba, true);
    nacti(); // skutečný stav z motoru (mohlo to mezitím vyjít, nebo plán zmizel jinde)
  } finally { m.odesila = ''; zmeneno(); }
}

/** hned = Zveřejnit teď, jinak na čas z pole. o = { popisek, kdy, snimky: [data URL] | null (ještě se načítají) }. */
export function odesli(d, hned, o) {
  const popisek = String(o.popisek || '').trim(), kdy = hned ? Date.now() : Date.parse(o.kdy);
  const chyba = !popisek ? 'Napiš popisek, nebo vyber návrh.' : popisek.length > POPISEK_MAX ? 'Popisek je delší než 2 200 znaků.'
    : !o.snimky || o.snimky.length !== d.snimku ? 'Snímky se ještě načítají, zkus to za chvilku.' : !hned && !(kdy > Date.now()) ? 'Vyber čas v budoucnu.' : '';
  if (chyba) { toast(chyba, true); return Promise.resolve(); }
  return prace(d, hned ? 'ted' : 'plan', async (m) => {
    if (hned && !(await potvrd('Zveřejnit hned?', { ikona: IKONY.instagram, ton: 'ok', text: d.nazev + ' – karusel, ' + snimku(d) + ' na ' + ucetIg() + ' teď.', ano: 'Zveřejnit teď', ne: 'Počkat' }))) return;
    const x = polozka(d);
    let id = x && x.id;
    // co už motor beze změny má, se znovu neposílá, jen se zveřejní
    if (!(hned && x && (P.rozpracovana(x.plan) || (P.ceka(x.plan) && !zmenenoOdPlanu(d, popisek))))) {
      const r = await volej('studioUlozit', { druh: 'karusel', nazev: d.nazev, obrazky: o.snimky, nahled: await nahled(o.snimky[0]), otisk: otisk(d.id), popisek, kdy, dil: d.id });
      id = r.id;
      prijmi(r.polozky);
    }
    m.kdy = '';
    if (!hned) { toast('Naplánováno na ' + new Date(kdy).toLocaleString('cs-CZ', { weekday: 'short', day: 'numeric', month: 'numeric', hour: 'numeric', minute: '2-digit' })); return; }
    for (const od = Date.now(); Date.now() - od < KROKY_NEJDEL;) {
      prijmi((await volej('studioKrok', { id, ted: true })).polozky);
      zmeneno();
      const p = (polozka(d) || { plan: {} }).plan;
      if (p.stav === 'hotovo') { toast('Karusel je na Instagramu'); return; }
      if (p.stav === 'chyba') throw new Error(p.chyba || 'Instagram to nepřijal.');
      await new Promise((ok) => setTimeout(ok, KROK_PO));
    }
    toast('Instagram karusel ještě zpracovává, dodělá se samo');
  });
}

export function zrus(d) {
  const x = polozka(d);
  if (!x) return Promise.resolve();
  return prace(d, 'zrusit', async () => { prijmi((await volej('studioZrusit', { id: x.id })).polozky); toast('Plán zrušený, karusel nevyjde'); });
}
