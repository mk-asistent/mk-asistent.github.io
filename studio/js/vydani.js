// Studio – okno vydání dílu z plánu (reel nebo karusel): co vyjde, kam, s jakým popiskem, koho označit a kdy. Kdo smí zveřejňovat,
// naplánuje nebo pošle hned; ostatní pošlou návrh, který schválí Michal. Vydává motor Asistenta, stránka může být zavřená.

import { tvar } from '../../js/pomocne.js';
import { IKONY } from '../../js/ikony.js';
import { nactiObrazek } from './kresli.js';
import { S, $, esc, hooky, uloziste, motor, prevezmi, prijmiPlan, nactiPlan, smiZverejnit, jeMichal, toast, okno } from './jadro.js';
import { kamHtml, prepni, poleUctu, otiskObrazku, obrazekDoPribehu, zmensi } from './ig.js';
import { sleduj } from './hotovo.js';
import * as C from './chysta_data.js';
import * as U from './udaje.js';

const POSLEDNI_KAM = 'studio.kam';
const dilPodle = (id) => ((S.plan && S.plan.dily) || []).find((d) => d.id === id);
export const chystaTed = () => C.chystaSe(S.plan, (S.data && S.data.polozky) || [], [], jeMichal(), Date.now());

/** Jak je díl nastavený teď: z plánu, z návrhu (když ho smím vidět), jinak předvyplněné. */
function vychozi(d) {
  const p = C.vydaniDilu(d), vidim = p && p.oznacit, ted = Date.now(), karusel = C.jeKarusel(d);
  const kam = p ? p.kam : (uloziste.cti(POSLEDNI_KAM) || 'oboje');
  return {
    kam: karusel && kam === 'pribeh' ? 'prispevek' : kam, ucty: vidim ? p.oznacit.slice() : [],
    popisek: (vidim && p.popisek) || d.popisek || d.navrhy[0] || '', rezim: 'cas', cas: p && p.kdy > ted ? p.kdy : C.vychoziCas(d, ted)
  };
}

export function otevriVydani(id) {
  const d = dilPodle(id);
  if (!d) return toast('Tohle už v plánu není.', true);
  const p = C.vydaniDilu(d), v = vychozi(d), karusel = C.jeKarusel(d), smi = smiZverejnit(), ted = Date.now(), media = C.maMedia(d);
  const naplanovano = !!p && /^(ceka|chyba)$/.test(p.stav), bezi = !!p && /^(nahrava|zverejnuji)$/.test(p.stav), navrh = !!p && p.stav === 'navrh';
  const cist = bezi || (naplanovano && !smi), snimky = { l: null, slib: null };
  const hlaska = bezi ? ['', 'Právě se zveřejňuje.'] : p && p.stav === 'chyba' ? ['pozor', 'Nevyšlo: ' + (p.chyba || 'Instagram to nepřijal.')] : naplanovano ? ['', 'Vyjde ' + U.kdyKratce(p.kdy, ted) + (cist ? '. Změnu domluv s Michalem.' : '.')] :
    navrh ? ['', jeMichal() ? 'Navrhuje ' + (p.kdo || 'kolega') + ' na ' + U.kdyKratce(p.kdy, ted) + '.' : p.moje ? 'Čeká na schválení. Můžeš to ještě upravit.' : 'Ke schválení už to poslal někdo jiný: ' + p.kdo + '.'] :
      d.pribehVysel ? ['', 'Do příběhu už vyšel ' + U.kdyKratce(d.pribehVysel, ted) + '.'] : !media ? ['', 'Ještě se vyrábí. Popisek a termín jdou nachystat už teď.'] : null;
  const html = '<h2>' + esc(d.nazev) + '</h2><p class="drobne">' + esc([C.DRUHY[karusel ? 'karusel' : 'reel'], karusel ? (d.snimku ? d.snimku + ' ' + tvar(d.snimku, 'snímek', 'snímky', 'snímků') : '') : d.delka ? C.delka(d.delka) : '', U.TYMY[d.tym] || d.tym].filter(Boolean).join(' · ')) + '</p>' +
    (hlaska ? '<p class="hlaska' + (hlaska[0] ? ' hlaska--' + hlaska[0] : '') + '">' + IKONY[hlaska[0] || 'info'] + '<span>' + esc(hlaska[1]) + '</span></p>' : '') +
    '<div class="vyd"><div class="vyd__vlevo' + (karusel ? ' pas pas--snimky' : '') + '" data-nahled>' + nahledHtml(d, karusel) + '</div><div class="vyd__vpravo formular">' +
    (cist ? '<p class="popisek">' + esc(v.popisek) + '</p>' : (media ? '<div>' + kamHtml(v.kam, karusel ? ['prispevek', 'oboje'] : ['prispevek', 'oboje', 'pribeh']) + '<p class="drobne" data-pribeh-info></p></div>' : '') +
      '<div data-popisek-cast><div class="popisek-hlava"><b>Popisek</b>' + (d.navrhy.length ? '<span>' + d.navrhy.map((n, i) => '<button type="button" class="cip" data-a="navrh" data-i="' + i + '">Návrh ' + (i + 1) + '</button>').join('') + '</span>' : '') + '</div><textarea rows="7" maxlength="2200" aria-label="Popisek" data-popisek>\n' + esc(v.popisek) + '</textarea></div>' +
      (media ? '<div data-ucty></div>' : '') +
      '<div><div class="popisek-hlava"><b>Kdy</b></div>' + (media && smi ? '<div class="prepinac" data-kdy><button type="button" data-a="kdy" data-id="cas" class="je">V zadaný čas</button><button type="button" data-a="kdy" data-id="ted">Hned</button></div>' : '') +
        '<input type="datetime-local" aria-label="Kdy má vyjít" data-cas value="' + C.doPole(v.cas) + '"><p class="drobne" data-kolize></p></div>') +
    '</div></div>' + (cist ? '' : '<div class="vyd__pata">' + (media ? '<button class="tl tl--hlavni" data-a="poslat"></button>' : '') +
      (smi && !naplanovano && !navrh ? '<button class="tl" data-a="ulozit">' + (media ? 'Jen uložit' : 'Uložit') + '</button>' : '') +
      (naplanovano || (navrh && (jeMichal() || p.moje)) ? '<button class="tl" data-a="zrusit">' + (navrh ? 'Zahodit návrh' : 'Zrušit plán') + '</button>' : '') + '</div>');
  const o = okno(html, (el) => klik(el), 'okno--vydani'), hlavni = $('[data-a="poslat"]', o);
  let url = '';
  o.addEventListener('close', () => { if (url) URL.revokeObjectURL(url); });
  if (karusel && d.snimku) nactiSnimky();
  if (cist) return;
  if (media) poleUctu($('[data-ucty]', o), v.ucty, 'Koho označit', (u) => { v.ucty = u; });
  o.addEventListener('input', (e) => {
    if (e.target.dataset.popisek !== undefined) { v.popisek = e.target.value; oznacNavrh(); }
    if (e.target.dataset.cas !== undefined) { v.cas = new Date(e.target.value).getTime() || 0; v.casZmenen = true; obnov(); }
  });
  obnov(); oznacNavrh();

  function obnov() {
    const cas = $('[data-cas]', o), info = $('[data-pribeh-info]', o), kdo = C.kolizeDne(chystaTed(), 'dil:' + d.id, v.cas);
    cas.hidden = v.rezim === 'ted';
    $('[data-popisek-cast]', o).hidden = v.kam === 'pribeh' && media;
    if (info) { const t = v.kam !== 'prispevek' ? (karusel ? 'Do příběhu půjde první snímek.' : C.pribehReelu(d)) : ''; info.textContent = t; info.hidden = !t; }
    const k = $('[data-kolize]', o); k.textContent = v.rezim === 'cas' && kdo ? 'Ten den už vychází „' + kdo + '“.' : ''; k.hidden = !k.textContent;
    if (hlavni) { hlavni.dataset.jiste = ''; hlavni.textContent = !smi ? 'Poslat ke schválení' : v.rezim === 'ted' ? 'Zveřejnit hned' : navrh ? 'Schválit a naplánovat' : naplanovano ? 'Uložit změny' : 'Naplánovat'; }
  }
  function oznacNavrh() { o.querySelectorAll('[data-a="navrh"]').forEach((b) => b.classList.toggle('je', d.navrhy[+b.dataset.i] === v.popisek)); }

  function nactiSnimky() {
    if (!snimky.slib) {
      snimky.slib = motor('studioSnimky', { dil: d.id }).then((r) => { snimky.l = r.obrazky; if (o.isConnected) $('[data-nahled]', o).innerHTML = r.obrazky.map((x, i) => '<img src="' + esc(x) + '" alt="Snímek ' + (i + 1) + '">').join(''); return r.obrazky; });
      snimky.slib.catch((e) => { snimky.slib = null; toast(e.message, true); });
    }
    return snimky.slib;
  }

  async function klik(el) {
    const a = el.dataset.a;
    if (a === 'kam-vyjde') { prepni(el); v.kam = el.dataset.id; uloziste.pis(POSLEDNI_KAM, v.kam); return obnov(); }
    if (a === 'kdy') { prepni(el); v.rezim = el.dataset.id; return obnov(); }
    if (a === 'navrh') { v.popisek = d.navrhy[+el.dataset.i]; $('[data-popisek]', o).value = v.popisek; return oznacNavrh(); }
    if (a === 'prehrat') return prehraj(el);
    if (a === 'poslat' && v.rezim === 'ted' && !el.dataset.jiste) { // zveřejnění hned až druhým klepnutím
      el.dataset.jiste = '1'; el.textContent = 'Opravdu zveřejnit na klubový účet?';
      return setTimeout(() => { if (el.isConnected && !el.disabled) obnov(); }, 5000);
    }
    if (v.rezim === 'cas' && a === 'poslat' && !(v.cas > Date.now())) return toast('Vyber čas v budoucnu.', true);
    if (a === 'poslat' && v.kam !== 'pribeh' && !v.popisek.trim()) return toast('Napiš ještě popisek.', true);
    const text = el.textContent;
    el.disabled = true; el.textContent = 'Posílám…';
    try { await ({ poslat, ulozit, zrusit })[a](); o.close(); hooky.prekresli(); } catch (e) { toast(e.message, true); el.disabled = false; el.textContent = text; }
  }

  async function prehraj(el) {
    el.disabled = true; el.classList.add('nacita');
    try {
      const r = await motor('studioReelVideo', { reel: d.reel }), b = atob(r.data), u8 = new Uint8Array(b.length);
      for (let i = 0; i < b.length; i++) u8[i] = b.charCodeAt(i);
      if (!o.isConnected) return;
      url = URL.createObjectURL(new Blob([u8], { type: r.typ }));
      $('[data-nahled]', o).innerHTML = '<video controls playsinline autoplay src="' + url + '"></video>';
    } catch (e) { toast(e.message, true); el.disabled = false; el.classList.remove('nacita'); }
  }

  async function poslat() {
    const hned = v.rezim === 'ted', kdy = hned ? Date.now() : v.cas, popisek = v.kam === 'pribeh' ? '' : v.popisek.trim();
    if (!karusel) {
      const r = await motor('studioReel', { reel: d.reel, kdy, kam: v.kam, popisek, oznacit: v.ucty });
      prevezmi({ polozky: r.polozky }); prijmiPlan(r.plan);
      if (hned) sledujReel(d);
    } else {
      const obrazky = (await nactiSnimky()).slice(0, 10), prvni = await nactiObrazek(obrazky[0]);
      const r = await motor('studioUlozit', Object.assign({ druh: 'karusel', nazev: d.nazev, obrazky, nahled: zmensi(prvni, 270), otisk: await otiskObrazku(obrazky), popisek, kdy, oznacit: v.ucty, dil: d.id }, v.kam === 'oboje' ? { pribeh: obrazekDoPribehu(prvni) } : null));
      prevezmi({ polozky: r.polozky });
      if (hned) sleduj(r.id); else await nactiPlan();
    }
    toast(!smi ? 'Posláno ke schválení' : hned ? 'Zveřejňuji…' : 'Naplánováno na ' + U.kdyKratce(kdy, Date.now()));
  }
  async function ulozit() {
    const [termin, cas] = C.doPole(v.cas).split('T'), zmeny = { dil: d.id };
    if (v.popisek !== d.popisek) zmeny.popisek = v.popisek;
    if (v.casZmenen && v.cas && !d.mimo) Object.assign(zmeny, { termin, cas });
    prijmiPlan((await motor('studioDilUlozit', zmeny)).plan);
    toast('Uloženo');
  }
  async function zrusit() {
    if (d.ig) prijmiPlan((await motor('studioReelZrusit', { reel: d.reel })).plan);
    else { prevezmi({ polozky: (await motor('studioZrusit', { id: p.id })).polozky }); await nactiPlan(); }
    toast(navrh ? 'Návrh zahozený' : 'Plán zrušený');
  }
}

const nahledHtml = (d, karusel) => (karusel ? (d.nahled ? '<img src="' + esc(d.nahled) + '" alt="">' : '') + (d.snimku ? '<div class="kostra"></div>' : '') :
  (d.nahled ? '<img src="' + esc(d.nahled) + '" alt="">' : '<div class="kostra kostra--pribeh"></div>') + (d.reel ? '<button class="vyd__hraj" data-a="prehrat" aria-label="Přehrát reel">' + IKONY.prehrat + '</button>' : ''));

const sleduje = new Set();
/** Posouvá zveřejnění reelu, dokud nevyjde (nejvýš 4 min); potom ho dodělá spouštěč Asistenta. */
async function sledujReel(d) {
  if (sleduje.has(d.reel)) return;
  sleduje.add(d.reel);
  try {
    for (const od = Date.now(); Date.now() - od < 24e4;) {
      const r = await motor('studioReelKrok', { reel: d.reel, ted: true }), x = dilPodle(d.id);
      if (r.ig.stav === 'hotovo') { toast(d.nazev + ': vyšlo na Instagramu'); break; }
      if (x) { x.ig = Object.assign({}, x.ig, r.ig); prijmiPlan(S.plan); hooky.prekresli(); }
      if (!/^(ceka|nahrava|zverejnuji)$/.test(r.ig.stav)) break;
      await new Promise((ok) => setTimeout(ok, 4000));
    }
  } catch (e) { toast(e.message, true); }
  sleduje.delete(d.reel); nactiPlan();
}
