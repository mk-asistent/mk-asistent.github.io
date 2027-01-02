// Studio – jediné okno, ve kterém se něco vydává: obrázek z editoru, reel, karusel, návrh od kolegy i zásilka, která čeká na signál.
// Vždy stejné pořadí: náhled · Kam · Popisek · Koho označit · Spolupráce · Kdy · tlačítka dole. Co se vydává a kam se to pošle, dodá volající.

import { IKONY } from '../../js/ikony.js';
import { S, $, esc, hooky, smiZverejnit, umi, toast, okno, kopiruj, nactiPlan, jePripojeno } from './jadro.js';
import { kamHtml, poleUctu, MAX_SPOLU } from './ig.js';
import { tvar } from '../../js/pomocne.js';
import { doPole, kolizeDne, volnyDen } from './chysta_data.js';
import { chystaTed } from './chysta_ted.js';
import * as U from './udaje.js';

export const kamZVolby = (v) => (v.pribeh && v.prispevek ? 'oboje' : v.pribeh ? 'pribeh' : 'prispevek');
export const volbaZKam = (kam) => ({ pribeh: kam !== 'prispevek', prispevek: kam !== 'pribeh' });

const ZNAK = { ok: 'fajfka', ceka: 'cas', bezi: 'cas', pozor: 'pozor', info: 'info' }, NEULOZENO = [{ st: 'pozor', text: 'Změny ještě nejsou uložené. Dokud je neuložíš, platí to, co bylo naplánované předtím.' }];
/** Co je uložené, co už vyšlo a co ne (kontrolaVydani) – vždy na stejném místě pod názvem. */
const kontrolaHtml = (l) => (l && l.length ? '<ul class="kontrola">' + l.map((r) => '<li class="kontrola--' + r.st + '">' + IKONY[ZNAK[r.st]] + '<span>' + esc(r.text) + '</span></li>').join('') + '</ul>' : '');

/**
 * x = {
 *   klic            klíč řádku v Chystá se (kvůli „ten den už vychází“), nazev, meta, hlaska?: [druh, text], kontrola?: [{ st, text }] (kontrolaVydani), neulozeno: hodnoty se minule nepodařilo uložit,
 *   stav            'novy' | 'koncept' | 'navrh' | 'plan' | 'chyba' | 'signal' | 'vyroba' | 'bezi' | 'ven'
 *   jde             { pribeh, prispevek } co vůbec jde; pevne = 'prispevek' (karusel je příspěvek vždycky)
 *   v               { pribeh, prispevek, popisek, ucty, spolu, rezim: 'ted' | 'cas', cas } výchozí hodnoty (spolu = pozvaní ke společnému příspěvku)
 *   navrhy          [popisek, …]; sUcty = jde označovat; zamceno = jen ke čtení; meni = co jde měnit u odeslané věci ({ kam, popisek, ucty, kdy })
 *   nahled(kde, v, o)   vykreslí náhled vlevo (volá se i po změně Kam)
 *   popisKam(v)     věta pod volbou Kam; pribehu(v) = kolik příběhů vyjde za sebou (bez ní jeden)
 *   otazka(v)       věta pro potvrzení zveřejnění hned; brani(v) = proč to ještě nejde ('' = jde)
 *   pred, navic     HTML nad poli a pod nimi (odkaz na přenos, vzkaz Claudovi…); prejmenovat(nazev) = jde změnit název
 *   bezPopisku      popisek neznáme, neukazuje se
 *   vedlejsi        [{ id, text, ikona?, hlavni?, nebezpecne? }] tlačítka vedle hlavního
 *   klik(a, el, o, v)   obsluha vedlejších tlačítek a všeho v náhledu; true = vyřízeno
 *   psal(v)         po každé změně (uložit rozdělané)
 *   poslat(v)       vydání na pozadí – okno se zavře hned (hooky.naPozadi)
 * }
 */
export function oknoVydani(x) {
  const v = Object.assign({ ucty: [], spolu: [], popisek: '', rezim: 'cas', cas: 0 }, x.v), smi = smiZverejnit(), navrhy = x.navrhy || [], meni = x.meni || { kam: true, popisek: true, ucty: true, kdy: true };
  const lze = !x.zamceno && x.stav !== 'bezi' && x.stav !== 'ven', media = x.stav !== 'vyroba', spoluprace = media && x.sUcty && x.jde.prispevek && (umi('spoluautori') || !lze);
  const html = '<h2 data-nazev><span>' + esc(x.nazev) + '</span>' + (x.prejmenovat ? '<button type="button" class="kulate kulate--male" data-a="prejmenovat" aria-label="Přejmenovat">' + IKONY.psat + '</button>' : '') + '</h2>' + (x.meta ? '<p class="drobne vyd__meta">' + esc(x.meta) + '</p>' : '') +
    (x.hlaska ? '<p class="hlaska' + (x.hlaska[0] ? ' hlaska--' + x.hlaska[0] : '') + '">' + IKONY[x.hlaska[0] === 'pozor' ? 'pozor' : 'info'] + '<span>' + esc(x.hlaska[1]) + '</span></p>' : '') + kontrolaHtml(x.kontrola && x.neulozeno ? NEULOZENO : x.kontrola) +
    '<div class="vyd"><div class="vyd__vlevo" data-nahled></div><div class="vyd__vpravo formular">' + (x.pred || '') +
    (media && (x.jde.pribeh || x.jde.prispevek) ? '<section><h3>Kam</h3><div data-kam></div><p class="drobne" data-kam-info></p></section>' : '') +
    '<section data-popisek-cast><div class="popisek-hlava"><h3>Popisek</h3><span>' + (lze && meni.popisek ? navrhy.map((n, i) => '<button type="button" class="cip" data-a="navrh" data-i="' + i + '">Návrh ' + (i + 1) + '</button>').join('') : '') + '<button type="button" class="kulate kulate--male" data-a="kopie-popisku" aria-label="Zkopírovat popisek">' + IKONY.kopirovat + '</button></span></div>' +
      (lze && meni.popisek ? '<textarea rows="7" maxlength="2200" aria-label="Popisek" data-popisek>\n' + esc(v.popisek) + '</textarea>' : '<p class="popisek">' + esc(v.popisek || 'Bez popisku.') + '</p>') + '<div data-popisek-pozor></div></section>' +
    (media && x.sUcty ? '<section data-ucty></section>' : '') + (spoluprace ? '<section data-spolu></section>' : '') +
    (lze && meni.kdy ? '<section><h3>' + (media ? 'Kdy' : 'Termín') + '</h3>' + (media && smi ? '<div class="prepinac" data-kdy><button type="button" data-a="kdy" data-id="ted">Hned</button><button type="button" data-a="kdy" data-id="cas">Naplánovat</button></div>' : '') +
      '<input type="datetime-local" aria-label="Kdy má vyjít" data-cas><p class="drobne" data-kolize></p></section>' : '') + (x.navic || '') +
    '</div></div><div class="vyd__pata" data-pata></div>';
  const o = okno(html, (el) => klik(el), 'okno--vydani'), n = $('[data-nahled]', o), ucty = $('[data-ucty]', o), spolu = $('[data-spolu]', o), pole = [];
  const jenKeCteni = (kde, nadpis, l) => { const j = (S.plan && S.plan.jmena) || {}; if (l.length) kde.innerHTML = '<h3>' + nadpis + '</h3><p>' + esc(l.map((u) => j[u] || '@' + u).join(', ')) + '</p>'; else kde.remove(); };
  if (ucty) { if (lze && meni.ucty) pole.push(poleUctu(ucty, v.ucty, 'Koho označit', (u) => { v.ucty = u; zmena(); })); else jenKeCteni(ucty, 'Označení', v.ucty); }
  if (spolu) { if (lze && meni.ucty) pole.push(poleUctu(spolu, v.spolu, 'Spolupráce', (u) => { v.spolu = u; zmena(); }, { max: MAX_SPOLU, skupiny: false, veta: 'Koho pozvat ke společnému příspěvku. Když pozvání v Instagramu přijme, příspěvek bude i na jeho profilu.' })); else jenKeCteni(spolu, 'Spolupráce', v.spolu); }
  if (pole.length && !S.plan && jePripojeno()) nactiPlan().then(() => o.isConnected && pole.forEach((p) => p.obnov()));
  const cas = $('[data-cas]', o);
  if (cas) { cas.value = doPole(v.cas || Date.now() + 36e5); v.cas = v.cas || new Date(cas.value).getTime(); }
  o.addEventListener('input', (e) => {
    const t = e.target.dataset;
    if (t.popisek !== undefined) { v.popisek = e.target.value; oznacNavrh(); zmena(); }
    if (t.cas !== undefined) { v.cas = new Date(e.target.value).getTime() || 0; v.casZmenen = true; zmena(); }
  });
  o.vydani = { v, zmeneno, nahled: () => { x.nahled(n, v, o); obnov(); }, pata, popisek: (text) => { v.popisek = text; $('[data-popisek]', o).value = text; oznacNavrh(); zmena(); } };
  o.vydani.nahled(); oznacNavrh();
  return o;

  function zmena() { if (x.psal) x.psal(v); zmeneno(); obnov(); }
  /** U naplánované věci nahoře stojí „Uloženo“ – jakmile se v okně něco změní, už to není pravda. */
  function zmeneno() { const k = $('.kontrola', o); if (k && lze) k.outerHTML = kontrolaHtml(NEULOZENO); }
  function pribehu() { return x.pribehu ? x.pribehu(v) : 1; }
  function hlavniText() {
    if (!smi) return x.stav === 'navrh' ? 'Uložit změny' : 'Poslat ke schválení';
    const ted = v.rezim === 'ted' || !meni.kdy;
    if (x.stav === 'navrh') return ted ? 'Schválit a zveřejnit' : 'Schválit a naplánovat';
    if (x.stav === 'chyba' && ted) return 'Zkusit znovu';
    if (x.stav === 'plan') return ted ? 'Zveřejnit nyní' : 'Uložit změny';
    return ted ? 'Zveřejnit' : 'Naplánovat';
  }
  /** Kdy a kam, přímo na tlačítku: čas je v okně výš a na telefonu není vidět. */
  function souhrn() {
    const n = pribehu(), kam = v.pribeh && v.prispevek ? (n > 1 ? 'i ' + n + ' ' + tvar(n, 'příběh', 'příběhy', 'příběhů') : 'obojí') : v.pribeh ? 'jen příběh' : 'jen příspěvek';
    return '<small>' + (v.rezim === 'ted' && smi ? 'hned' : v.cas ? esc(U.kdyKratce(v.cas, Date.now())) : 'vyber termín') + ' · ' + kam + '</small>';
  }
  function obnov() {
    const kam = $('[data-kam]', o), info = $('[data-kam-info]', o), ted = v.rezim === 'ted' && smi;
    if (kam) kam.innerHTML = kamHtml(v, x.jde, lze && meni.kam ? x.pevne || '' : 'vse');
    if (info) { info.textContent = (x.popisKam && x.popisKam(v)) || ''; info.hidden = !info.textContent; }
    $('[data-popisek-cast]', o).hidden = !!x.bezPopisku || (media && !v.prispevek);
    if (spolu) spolu.hidden = !v.prispevek; // příběh společný být nemůže
    const uv = ucty && $('[data-ucty-veta]', ucty); if (uv) uv.textContent = v.pribeh && v.prispevek ? 'Označení půjde do ' + (pribehu() > 1 ? 'prvního ' : '') + 'příběhu, ať to lidé můžou sdílet dál.' : v.pribeh ? 'Zmíníme je v příběhu.' : '';
    o.querySelectorAll('[data-kdy] button').forEach((b) => { const je = (b.dataset.id === 'ted') === ted; b.classList.toggle('je', je); b.setAttribute('aria-pressed', String(je)); });
    if (cas) {
      cas.hidden = ted && media;
      const k = $('[data-kolize]', o), ch = chystaTed(), kdo = !ted && (v.prispevek || !media) ? kolizeDne(ch, x.klic, v.cas) : '';
      const volny = kdo || (!ted && v.cas < Date.now()) ? volnyDen(ch, x.klic, v.cas, Date.now()) : 0;
      k.innerHTML = (kdo ? 'Ten den už vychází „' + esc(kdo) + '“. ' : !ted && v.cas < Date.now() ? 'Tenhle čas už prošel. ' : '') + (volny ? '<button type="button" class="odkazove" data-a="volny" data-id="' + volny + '">Dát na ' + esc(U.kdyKratce(volny, Date.now())) + '</button>' : '');
      k.hidden = !k.innerHTML;
    }
    pata();
  }
  function pata() {
    const nebezpecne = (x.vedlejsi || []).filter((t) => t.nebezpecne), klidne = (x.vedlejsi || []).filter((t) => !t.nebezpecne), tl = (t) => '<button class="tl' + (t.nebezpecne ? ' tl--pryc' : t.hlavni ? ' tl--hlavni' : '') + '" data-a="' + t.id + '"' + (t.ceka ? ' disabled' : '') + '>' + (t.ikona || '') + t.text + '</button>';
    $('[data-pata]', o).innerHTML = (lze && media && x.poslat ? '<button class="tl tl--hlavni" data-a="poslat"><span>' + hlavniText() + souhrn() + '</span></button>' : '') + klidne.map(tl).join('') + nebezpecne.map(tl).join('');
  }
  function prejmenuj() {
    const h = $('[data-nazev]', o), i = document.createElement('input');
    i.value = x.nazev; i.maxLength = 80; i.setAttribute('aria-label', 'Název');
    h.replaceChildren(i); i.focus(); i.select();
    i.addEventListener('keydown', (e) => { if (e.key === 'Enter') i.blur(); });
    i.addEventListener('blur', () => { const t = i.value.trim(); const stary = x.nazev, s = document.createElement('span'), ukaz = (n) => { x.nazev = n; s.textContent = n; }; ukaz(t || stary); h.replaceChildren(s); if (x.nazev !== stary) Promise.resolve(x.prejmenovat(t)).then((ulozeno) => { if (ulozeno === false) ukaz(stary); }); });
  }
  function oznacNavrh() { o.querySelectorAll('[data-a="navrh"]').forEach((b) => b.classList.toggle('je', navrhy[+b.dataset.i] === v.popisek)); }
  async function klik(el) {
    const a = el.dataset.a;
    if (a === 'kam-vyjde') {
      if (!lze || !meni.kam || x.pevne === el.dataset.id) return;
      if (v[el.dataset.id] && !v[el.dataset.id === 'pribeh' ? 'prispevek' : 'pribeh']) return toast('Aspoň jedno musí zůstat.');
      v[el.dataset.id] = !v[el.dataset.id]; zmena(); return o.vydani.nahled();
    }
    if (a === 'prejmenovat') return prejmenuj();
    if (a === 'kdy') { v.rezim = el.dataset.id; return zmena(); }
    if (a === 'volny') { v.cas = +el.dataset.id; v.rezim = 'cas'; v.casZmenen = true; cas.value = doPole(v.cas); return zmena(); }
    if (a === 'navrh') return o.vydani.popisek(navrhy[+el.dataset.i]);
    if (a === 'kopie-popisku') return kopiruj(v.popisek, 'Popisek');
    if (a !== 'poslat') return x.klik(a, el, o, v);
    const hned = smi && v.rezim === 'ted';
    if (!hned && meni.kdy && !(v.cas > Date.now())) return toast('Vyber čas v budoucnu.', true);
    if (v.prispevek && !v.popisek.trim() && meni.popisek) return toast('Napiš ještě popisek.', true);
    const chybi = x.brani && x.brani(v); if (chybi) return toast(chybi, true);
    if (hned && !el.dataset.jiste) { // zveřejnění hned až druhým klepnutím
      el.dataset.jiste = '1'; el.textContent = (x.otazka && x.otazka(v)) || 'Opravdu zveřejnit na klubový účet?';
      setTimeout(() => { if (el.isConnected) pata(); }, 5000);
      return;
    }
    // od téhle chvíle platí to, co je v okně teď; okno se zavře a zbytek běží na pozadí
    const w = JSON.parse(JSON.stringify(v));
    if (!w.prispevek) w.spolu = [];
    w.kam = kamZVolby(w); w.hned = hned; w.kdy = hned ? Date.now() : w.cas;
    o.close(); x.poslat(w); hooky.prekresli();
  }
}

/**
 * Co se právě ukládá do motoru: v Chystá se je to vidět hned, nikdo nečeká. Když to nevyjde, zůstane to nahoře s důvodem a `znovu()`
 * okno otevře se stejnými hodnotami. `radek.tise` = text místo přesunu řádku („Ukládám…“). `prace(r)` vrací větu, co se povedlo.
 */
export async function naPozadi(radek, prace, znovu) {
  const r = Object.assign({}, radek, { klic: 'pozadi:' + radek.klic, pro: radek.klic, znovu });
  S.odesila = S.odesila.filter((y) => y.pro !== radek.klic).concat(r);
  hooky.prekresli();
  try { const text = await prace(r); S.odesila = S.odesila.filter((y) => y !== r); if (text) toast(text); } catch (e) { r.chyba = e.message; toast(e.message, true); }
  hooky.prekresli();
}
