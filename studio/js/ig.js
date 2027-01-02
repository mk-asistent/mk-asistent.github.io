// Studio – díly okna vydání: kam to má vyjít, účty k označení, obrázek do příběhu a otisk obrázků. Skupiny a jména lidí spravuje Michal v Asistentovi (Nastavení → Instagram), sem jen přijdou.

import { IKONY } from '../../js/ikony.js';
import { S, $, esc, umi, toast } from './jadro.js';
import { rozvrzeni, malePlatno, SIRKA, VYSKA } from '../../js/pribeh_obrazek.js';
import * as U from './udaje.js';

export const MAX_UCTU = 20; // jako motor (IG_MAX_OZNACENI) – víc Instagram nevezme
export const MAX_SPOLU = 3; // pozvaní ke společnému příspěvku (motor IG_MAX_SPOLUAUTORU)
/** Pozvaní ke spolupráci do požadavku na motor; starší motor je nezná. */
export const spoluProMotor = (v) => (umi('spoluautori') ? { spoluautori: v.spolu || [] } : null);
const UCET = /^[a-z0-9._]{1,30}$/;

/**
 * Kam to má vyjít: Příběh a Příspěvek se zapínají každý zvlášť, aspoň jeden zůstane. Stejné v editoru i v okně vydání.
 * `v` = { pribeh, prispevek }, `jde` = co vůbec jde, `pevne` = klíč, který vypnout nejde ('vse' = jen ke čtení).
 */
export const kamHtml = (v, jde, pevne) => '<div class="kam" role="group" aria-label="Kam to má vyjít">' + ['pribeh', 'prispevek'].filter((k) => jde[k]).map((k) => {
  const drzi = pevne === 'vse' || pevne === k || !(jde.pribeh && jde.prispevek);
  return '<button type="button" data-a="kam-vyjde" data-id="' + k + '" aria-pressed="' + !!v[k] + '" class="' + (v[k] ? 'je' : '') + '"' + (drzi ? ' aria-disabled="true"' : '') + '><i aria-hidden="true"></i>' + (k === 'pribeh' ? 'Příběh' : 'Příspěvek') + '</button>';
}).join('') + '</div>';

/** Lidé ze skupin a adresáře (a `navic` = vybraní, kteří v nich nejsou): nejdřív se jménem podle abecedy, potom samotné účty. */
const lide = (skupiny, jmena, navic) => [...new Set(skupiny.flatMap((s) => s.ucty).concat(Object.keys(jmena), navic || []))].sort((a, b) => !jmena[a] - !jmena[b] || String(jmena[a] || a).localeCompare(String(jmena[b] || b), 'cs'));

/**
 * Pole účtů v prvku `el`: celá skupina jedním klepnutím, jednotlivci ze seznamu (Vybrat lidi) nebo hledáním podle jména či @účtu.
 * `zmena(ucty)` po každé úpravě; volby = { max, skupiny: false (bez tlačítek skupin), veta }. Obsluhuje se samo (klepnutí ven neprojde),
 * okno se kvůli němu nepřekresluje. Co se nad limit nevešlo, zůstane napsané přímo v poli. Otevřený seznam ukazuje výběr jen fajfkami
 * (celá skupina je jeho první řádek po přepnutí na ni) – jmenovky vybraných a tlačítka skupin jsou vidět, jen když je zavřený.
 */
export function poleUctu(el, vybrane, popis, zmena, volby) {
  const o = Object.assign({ max: MAX_UCTU, skupiny: true, veta: '' }, volby);
  let ucty = vybrane.slice(), hledam = '', cele = false, seznam = false, filtr = '', zbyli = [];
  const castecne = {}; // skupina, která se nevešla celá → koho přidala (další klepnutí na ni je zase ubere, ručně vybraní zůstanou)
  const jmena = () => (S.plan && S.plan.jmena) || {}, skupiny = () => ((S.plan && S.plan.skupiny) || []).filter((s) => s.ucty.length);
  const jmeno = (u) => jmena()[u] || '@' + u, je = (u) => ucty.indexOf(u) >= 0, cela = (s) => s.ucty.every(je);
  const pridej = (l) => {
    const nove = l.filter((u) => !je(u)), volno = Math.max(0, o.max - ucty.length);
    ucty = ucty.concat(nove.slice(0, volno)); zbyli = nove.slice(volno);
    if (zbyli.length) toast(limit, true); // kdo se nevešel, je napsané přímo v poli
    return nove.slice(0, volno);
  };
  const limit = 'Instagram vezme nejvýš ' + o.max + (o.max < 5 ? ' účty' : ' účtů') + '.', plnoText = () => limit + ' ' + (zbyli.length === 1 ? 'Nevešel se ' : 'Nevešli se ') + zbyli.slice(0, 6).map(jmeno).join(', ') + (zbyli.length > 6 ? ' a ' + (zbyli.length - 6) + ' dalších' : '') + '.';
  const radek = (u, text, popisek) => '<button type="button" class="clovek" data-u="clovek" data-id="' + esc(u) + '"><i aria-hidden="true"></i><span><b>' + esc(text) + '</b>' + (popisek ? '<small>' + esc(popisek) + '</small>' : '') + '</span></button>';
  const stavSkupiny = (s) => (castecne[s.id] ? 'mixed' : String(cela(s)));
  /** Seznam lidí: nalezení, nebo (po Vybrat lidi) všichni či jedna skupina. */
  const kresliLidi = () => {
    const h = U.bezDia(hledam.replace(/^@/, '').trim()), box = $('[data-lide]', el), f = $('[data-filtr]', el), sk = skupiny(), jen = seznam && !h && sk.find((s) => s.id === filtr), j = jmena();
    const l = h || seznam ? lide(sk, j, ucty).filter((u) => (h ? U.bezDia(jmeno(u)).indexOf(h) >= 0 || u.indexOf(h) >= 0 : !jen || jen.ucty.indexOf(u) >= 0)) : [];
    f.hidden = !seznam || !!h || sk.length < 2; $('[data-skupiny]', el).hidden = seznam || !!h; $('[data-vybrane]', el).hidden = seznam;
    f.innerHTML = f.hidden ? '' : [{ id: '', nazev: 'Všichni' }].concat(sk).map((s) => '<button type="button" data-u="filtr" data-id="' + esc(s.id) + '" aria-pressed="' + (s.id === (jen ? jen.id : '')) + '" class="' + (s.id === (jen ? jen.id : '') ? 'je' : '') + '">' + esc(s.nazev) + '</button>').join('');
    box.innerHTML = (jen && o.skupiny ? '<button type="button" class="clovek clovek--skupina" data-u="skupina" data-id="' + esc(jen.id) + '"><i aria-hidden="true"></i><span><b>Celá skupina</b><small>' + esc(jen.nazev) + ' · ' + jen.ucty.length + '</small></span></button>' : '') + l.map((u) => radek(u, jmeno(u), j[u] ? '@' + u : '')).join('') + (UCET.test(h) && l.indexOf(h) < 0 ? radek(h, '@' + h, 'přidat účet, který v seznamu není') : '') || (h || seznam ? '<p class="drobne">' + (h ? 'Nikdo takový tu není.' : 'Seznam lidí je prázdný. Doplníš ho v Asistentovi: Nastavení → Instagram.') + '</p>' : '');
    box.hidden = !box.innerHTML; box.scrollTop = 0;
    const t = $('[data-u="seznam"]', el); t.textContent = seznam ? 'Skrýt seznam' : 'Vybrat lidi'; t.setAttribute('aria-expanded', String(seznam));
  };
  /** Kdo je vybraný – jen stav řádků, seznam se při vybírání neposune ani nepřijde o fokus. */
  const oznacLidi = () => el.querySelectorAll('.clovek').forEach((b) => { if (b.dataset.u === 'skupina') return b.setAttribute('aria-pressed', stavSkupiny(skupiny().find((s) => s.id === b.dataset.id))); const x = je(b.dataset.id); b.setAttribute('aria-pressed', String(x)); if (!x && ucty.length >= o.max) b.setAttribute('aria-disabled', 'true'); else b.removeAttribute('aria-disabled'); });
  const obnov = () => {
    const plno = $('[data-plno]', el);
    $('[data-pocet]', el).textContent = ucty.length ? ucty.length + ' z ' + o.max : '';
    plno.hidden = !zbyli.length; $('span', plno).textContent = zbyli.length ? plnoText() : '';
    $('[data-skupiny]', el).innerHTML = !o.skupiny ? '' : skupiny().map((s) => '<button type="button" class="cip' + (cela(s) || castecne[s.id] ? ' je' : '') + '" aria-pressed="' + stavSkupiny(s) + '" data-u="skupina" data-id="' + esc(s.id) + '">' + esc(s.nazev) + ' <i>' + s.ucty.length + '</i></button>').join('');
    const vidno = cele || ucty.length <= 6 ? ucty : ucty.slice(0, 5);
    $('[data-vybrane]', el).innerHTML = vidno.map((u) => '<button type="button" class="cip cip--vybrany" data-u="pryc" data-id="' + esc(u) + '" aria-label="Odebrat ' + esc(jmeno(u)) + '">' + esc(jmeno(u)) + ' ×</button>').join('') +
      (vidno.length < ucty.length ? '<button type="button" class="cip" data-u="cele">a dalších ' + (ucty.length - vidno.length) + '</button>' : '');
    oznacLidi();
  };
  el.innerHTML = '<div class="ucty"><div class="ucty__hlava"><h3>' + popis + '</h3><small data-pocet></small></div><p class="drobne" data-ucty-veta>' + esc(o.veta) + '</p>' +
    '<div class="ucty__hledat"><input type="search" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="' + popis + ': najít člověka nebo účet" placeholder="Jméno nebo @účet"><button type="button" class="tl tl--male" data-u="seznam"></button></div><div class="cipy cipy--okno" data-skupiny></div><div class="prepinac" data-filtr></div><div class="lide" data-lide></div>' +
    '<p class="hlaska hlaska--pozor" data-plno role="status" hidden>' + IKONY.pozor + '<span></span></p><div class="jmena" data-vybrane></div></div>';
  el.addEventListener('input', (e) => { e.stopPropagation(); hledam = e.target.value; kresliLidi(); oznacLidi(); });
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-u]');
    if (!b) return;
    e.stopPropagation();
    const a = b.dataset.u, id = b.dataset.id;
    if (a === 'cele') { cele = true; return obnov(); }
    if (a === 'seznam' || a === 'filtr') {
      if (a === 'filtr') filtr = id; else { seznam = !seznam; hledam = ''; $('input', el).value = ''; }
      kresliLidi(); oznacLidi();
      return a === 'filtr' && $('[data-filtr] .je', el).focus();
    }
    zbyli = [];
    if (a === 'skupina') {
      const s = skupiny().find((x) => x.id === id), jine = skupiny().filter((x) => x !== s && cela(x)).flatMap((x) => x.ucty);
      if (castecne[id] || cela(s)) { const pryc = castecne[id] || s.ucty; ucty = ucty.filter((u) => pryc.indexOf(u) < 0 || jine.indexOf(u) >= 0); delete castecne[id]; } else { const pridani = pridej(s.ucty); if (zbyli.length && pridani.length) castecne[id] = pridani; }
    }
    if (a === 'pryc' || a === 'clovek') Object.keys(castecne).forEach((k) => { castecne[k] = castecne[k].filter((u) => u !== id); }); // od teď ho drží člověk, ne skupina
    if (a === 'pryc' || (a === 'clovek' && je(id))) ucty = ucty.filter((u) => u !== id);
    else if (a === 'clovek') { pridej([id]); if (!seznam && !zbyli.length) { hledam = ''; $('input', el).value = ''; kresliLidi(); } }
    obnov(); zmena(ucty.slice());
  });
  kresliLidi(); obnov();
  return { obnov: () => { kresliLidi(); obnov(); } };
}

// ---------------------------------------------------------------- obrázky

/** Po klepnutí na Do příběhu: přidá nebo ubere snímek, poslední zůstane (příběh se vypíná v Kam). Starší motor pošle do příběhu jen jeden, tam se vybraný vymění. */
export function prepniDoPribehu(vybrane, co) {
  if (!umi('pribehy')) return [co];
  if (vybrane.indexOf(co) < 0) return vybrane.concat(co).sort((a, b) => a - b);
  if (vybrane.length > 1) return vybrane.filter((x) => x !== co);
  toast('Aspoň jeden snímek v příběhu zůstane. Celý příběh vypneš v části Kam.');
  return vybrane;
}

export const naData = (b) => new Promise((ok, ne) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => ne(new Error('Obrázek se nepodařilo přečíst.')); r.readAsDataURL(b); });
/** Stejné obrázky = stejný otisk (32 znaků) → motor pozná, že jde o totéž. */
/** Obrázek z motoru (data URL) jako soubor – hned, bez čekání: iPhone pustí sdílení jen přímo v klepnutí. */
export function souborZ(data, nazev, typ) {
  const s = atob(data.slice(data.indexOf(',') + 1)), u8 = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) u8[i] = s.charCodeAt(i);
  return new File([u8], nazev, { type: typ || 'image/jpeg' });
}
export const naIphonu = () => /iPhone|iPad/.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent)); // iPad se hlásí jako Mac
export const umiSdilet = (s) => { try { return !!(navigator.canShare && navigator.canShare({ files: s })); } catch (e) { return false; } };
/** Stáhnout do zařízení. Na iPhonu a iPadu v aplikaci na ploše stahování nefunguje – tam uloží přes Sdílet → Uložit obrázek. */
export function stahniSoubory(soubory) {
  const video = /^video/.test(soubory[0].type);
  if (naIphonu()) {
    if (umiSdilet(soubory)) { navigator.share({ files: soubory }).catch(() => {}); return toast(video ? 'Zvol Uložit video' : 'Zvol Uložit obrázek'); }
    return toast(video ? 'Podrž prst na videu a ulož ho.' : 'Podrž prst na obrázku a zvol Přidat do Fotek.');
  }
  soubory.forEach((s) => { const o = document.createElement('a'), url = URL.createObjectURL(s); o.href = url; o.download = s.name; document.body.appendChild(o); o.click(); o.remove(); setTimeout(() => URL.revokeObjectURL(url), 6e4); });
  toast(soubory.length > 1 ? 'Staženo ' + soubory.length + ' obrázků' : 'Staženo');
}
export async function otiskObrazku(obrazky) {
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(obrazky.join('|')))), (b) => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
}
/** Obrázek příspěvku do příběhu 1080 × 1920: celý uprostřed, za ním tentýž rozmazaný (zmenšení a zpětné zvětšení jako v Asistentovi). */
export function platnoDoPribehu(img) {
  const c = document.createElement('canvas'), x = c.getContext('2d'), r = rozvrzeni(img.naturalWidth || img.width, img.naturalHeight || img.height);
  c.width = SIRKA; c.height = VYSKA; x.imageSmoothingQuality = 'high';
  if (!r.plne) {
    const m = document.createElement('canvas'), v = malePlatno(), k = v.w / SIRKA;
    m.width = v.w; m.height = v.h;
    m.getContext('2d').drawImage(img, r.pozadi.x * k, r.pozadi.y * k, r.pozadi.w * k, r.pozadi.h * k);
    x.drawImage(m, 0, 0, SIRKA, VYSKA);
    x.fillStyle = 'rgba(12, 13, 17, .42)'; x.fillRect(0, 0, SIRKA, VYSKA);
  }
  x.drawImage(img, r.popredi.x, r.popredi.y, r.popredi.w, r.popredi.h);
  return c;
}
export const obrazekDoPribehu = (img) => platnoDoPribehu(img).toDataURL('image/jpeg', 0.92);
export function zmensi(img, sirka) {
  const c = document.createElement('canvas'), w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
  c.width = sirka; c.height = Math.round(sirka * h / w);
  const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.6);
}
