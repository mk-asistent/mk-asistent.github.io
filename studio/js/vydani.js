// Studio – díl z plánu (reel nebo karusel) v okně vydání: co vyjde, kam, s jakým popiskem, koho označit a kdy. Kdo smí zveřejňovat,
// naplánuje nebo pošle hned; ostatní pošlou návrh, který schválí Michal. Vydává motor Asistenta, stránka může být zavřená.

import { tvar } from '../../js/pomocne.js';
import { IKONY } from '../../js/ikony.js';
import { nactiObrazek } from './kresli.js';
import { S, $, esc, hooky, uloziste, motor, prevezmi, prijmiPlan, nactiPlan, umi, smiZverejnit, jeMichal, toast, nekdoJiny } from './jadro.js';
import { otiskObrazku, obrazekDoPribehu, zmensi, spoluProMotor, prepniDoPribehu } from './ig.js';
import { oknoVydani, naPozadi, volbaZKam, kamZVolby } from './okno_vydani.js';
import { chystaTed } from './chysta_ted.js';
import { snimkyDilu, snimkyHned, snimekVelky, videoReelu, videoDopredu } from './media.js';
import { prohlizec, obrazekTl, doPribehuTl } from './prohlizec.js';
import { kresliObalku } from './obalky.js';
import { sleduj } from './polozky.js';
import * as C from './chysta_data.js';
import * as U from './udaje.js';

const POSLEDNI_KAM = 'studio.kam', MAX_SNIMKU = 10;
/** Snímky vybrané do příběhu: víc (pribehSnimky), jeden (pribehSnimek), nebo zatím nic. */
const vybraneDoPribehu = (x) => ((x && x.pribehSnimky) || (x && x.pribehSnimek ? [x.pribehSnimek] : [])).slice();
const dilPodle = (id) => ((S.plan && S.plan.dily) || []).find((d) => d.id === id);

/** Jak je díl nastavený teď: z plánu, z návrhu (když ho smím vidět), z konceptu, jinak předvyplněné. */
function vychozi(d) {
  const p = C.vydaniDilu(d), vidim = p && p.oznacit, ted = Date.now(), k = d.koncept || {}, karusel = C.jeKarusel(d);
  const kam = (p && p.kam) || k.kam || uloziste.cti(POSLEDNI_KAM) || 'oboje', v = volbaZKam(kam);
  if (karusel) v.prispevek = true;
  if (!C.jdeDoPribehu(d)) Object.assign(v, { pribeh: false, prispevek: true });
  const s = snimkyHned(d), cisla = s ? s.cisla : Array.from({ length: d.snimku || 0 }, (x, i) => i + 1), vybrane = (p && p.snimky) || k.snimky;
  return Object.assign(v, {
    ucty: vidim ? p.oznacit.slice() : (k.oznacit || []).slice(), spolu: ((vidim ? p : k).spoluautori || []).slice(), popisek: (vidim && p.popisek) || d.popisek || (d.navrhy || [])[0] || '', rezim: 'cas',
    cas: p && p.kdy > ted ? p.kdy : C.vychoziCas(d, ted),
    snimky: vybrane ? vybrane.filter((c) => !s || cisla.indexOf(c) >= 0) : cisla.slice(0, MAX_SNIMKU), pribehSnimky: vybraneDoPribehu(p || k)
  });
}

/** `w` = hodnoty, se kterými se to minule nepodařilo uložit (okno se otevře s nimi). */
export function otevriVydani(id, w) {
  const d = dilPodle(id);
  if (!d) return toast('Tohle už v plánu není.', true);
  const p = C.vydaniDilu(d), karusel = C.jeKarusel(d), smi = smiZverejnit(), michal = jeMichal(), ted = Date.now(), media = C.maMedia(d), vych = vychozi(d);
  const bezi = !!p && /^(nahrava|zverejnuji)$/.test(p.stav), navrh = !!p && p.stav === 'navrh', naplanovano = !!p && /^(ceka|chyba)$/.test(p.stav);
  const planuje = naplanovano ? nekdoJiny(p.kdo) : '', cizi = !!(p && p.id && !p.moje && !michal); // položku Studia smí měnit jen ten, kdo ji poslal, a Michal; reel každý, kdo smí zveřejnit
  const stav = !media ? 'vyroba' : bezi ? 'bezi' : navrh ? 'navrh' : p && p.stav === 'chyba' ? 'chyba' : naplanovano ? 'plan' : 'novy', zamceno = bezi || (!media && !smi) || (naplanovano && (!smi || cizi)) || (navrh && !smi && !p.moje);
  // co je vybrané v motoru (k porovnání, jestli stačí změna, nebo jdou snímky znovu) a jestli výběr někdo udělal, nebo je to zatím „všechny“
  let puvodni = String(vych.snimky), vybrano = !!(w || (p && p.snimky) || (d.koncept || {}).snimky);
  /** Které snímky jdou do příběhu: označené v pořadí karuselu, bez označení první. Starší motor umí jen jeden. */
  const doPribehu = (v) => { const l = v.snimky.filter((c) => v.pribehSnimky.indexOf(c) >= 0); return l.length && umi('pribehy') ? l : (l.length ? l : v.snimky).slice(0, 1); }, puvodniPribeh = String(doPribehu(vych));
  const snimkuDoPribehu = (v) => { const n = doPribehu(v).length; return !umi('pribehy') ? 'do příběhu snímek, který označíš.' : n > 1 ? 'do příběhu ' + n + ' ' + tvar(n, 'snímek', 'snímky', 'snímků') + ' za sebou.' : 'do příběhu jeden snímek. Můžeš jich označit víc.'; };
  /** Výběr podle snímků, které na Disku opravdu jsou (číslo může chybět). */
  const srovnej = (v, s) => { v.snimky = vybrano ? v.snimky.filter((c) => s.cisla.indexOf(c) >= 0) : s.cisla.slice(0, MAX_SNIMKU); if (!vybrano) puvodni = String(v.snimky); };
  const kontrola = bezi || stav === 'plan' ? C.kontrolaVydani(p, p.kam, ted, (t) => U.kdyKratce(t, ted)) : null;
  const hlaska = bezi ? null : stav === 'chyba' ? ['pozor', 'Nevyšlo: ' + (p.chyba || 'Instagram to nepřijal.')] : stav === 'plan' ? (zamceno || planuje ? ['', [planuje && 'Plánuje ' + planuje + '.', zamceno && (smi ? 'Změnu domluvte spolu.' : 'Změnu domluv s Michalem.')].filter(Boolean).join(' ')] : null) :
    navrh ? ['', michal ? 'Navrhuje ' + (p.kdo || 'kolega') + ' na ' + U.kdyKratce(p.kdy, ted) + '.' : p.moje ? 'Čeká na schválení. Můžeš to ještě upravit.' : 'Ke schválení už to poslal někdo jiný: ' + p.kdo + '.'] :
      d.pribehVysel ? ['', 'Do příběhu už vyšel ' + U.kdyKratce(d.pribehVysel, ted) + '.'] : !media ? ['', 'Ještě se vyrábí' + (C.ETAPY[d.stav] ? ': ' + C.ETAPY[d.stav] : '') + '.' + (smi ? ' Název, popisek a termín jdou nachystat už teď.' : '')] : null;
  let url = '', video = null, snimky = karusel ? snimkyHned(d) : null;
  const o = oknoVydani({
    klic: 'dil:' + d.id, nazev: d.nazev, stav, zamceno, hlaska, kontrola, neulozeno: !!w, v: Object.assign(vych, w || {}), navrhy: d.navrhy || [], sUcty: media,
    meta: [C.DRUHY[karusel ? 'karusel' : 'reel'], karusel ? (d.snimku ? d.snimku + ' ' + tvar(d.snimku, 'snímek', 'snímky', 'snímků') : '') : d.delka ? C.delka(d.delka) : '', U.TYMY[d.tym] || d.tym].filter(Boolean).join(' · '),
    jde: { pribeh: C.jdeDoPribehu(d), prispevek: true }, pevne: karusel ? 'prispevek' : '',
    popisKam: (v) => (karusel ? 'Karusel jde do příspěvků' + (v.pribeh ? ', ' + snimkuDoPribehu(v) : '.') : !C.jdeDoPribehu(d) || v.pribeh ? C.pribehReelu(d) : ''),
    pribehu: (v) => (karusel ? doPribehu(v).length : 1), nahled, klik, poslat, prejmenovat: smi && umi('nazev') && !d.mimo ? prejmenuj : null,
    brani: (v) => (karusel && v.snimky.length < 2 ? 'Karusel potřebuje aspoň dva snímky.' : ''),
    navic: vzkazHtml(d),
    vedlejsi: [
      smi && !naplanovano && !navrh ? { id: 'ulozit', text: !media ? 'Uložit změny' : umi('koncept') ? 'Uložit koncept' : 'Uložit popisek a termín', hlavni: !media } : null,
      naplanovano && !zamceno ? { id: 'zrusit', text: 'Zrušit plán', nebezpecne: true } : null,
      navrh && (michal || p.moje) ? { id: 'zrusit', text: 'Zahodit návrh', nebezpecne: true } : null
    ].filter(Boolean)
  });
  o.addEventListener('close', () => { if (url) URL.revokeObjectURL(url); });
  if (karusel && d.snimku && !snimky) snimkyDilu(d).then((s) => { snimky = s; srovnej(o.vydani.v, s); if (o.isConnected) o.vydani.nahled(); }, (e) => toast(e.message, true));
  // na počítači a Wi-Fi se video začne stahovat hned s oknem, ať po klepnutí rovnou hraje; jinde až po klepnutí
  if (d.reel && videoDopredu()) pripravVideo().catch(() => null);

  function pripravVideo() {
    return videoReelu(d).then((b) => {
      video = b;
      const tl = o.isConnected && $('.vyd__hraj', o);
      if (tl && tl.classList.contains('nacita')) hraj();
    });
  }
  function hraj() {
    url = url || URL.createObjectURL(video);
    const v = document.createElement('video');
    Object.assign(v, { controls: true, playsInline: true, src: url, poster: d.nahled || '' });
    $('[data-hraje]', o).replaceChildren(v);
    v.play().catch(() => null); // když prohlížeč nepustí zvuk sám, zůstane tlačítko přehrávače
  }

  function nahled(kde, v) {
    if (!karusel) {
      if (kde.firstElementChild) return; // video se změnou Kam nemění
      kde.innerHTML = '<div class="vyd__video" data-hraje>' + (d.nahled ? '<img src="' + esc(d.nahled) + '" alt="">' : '<canvas data-obalka></canvas>') + (d.reel ? '<button type="button" class="vyd__hraj" data-a="prehrat" aria-label="Přehrát reel">' + IKONY.prehrat + '</button>' : '') + '</div>';
    } else if (!snimky) {
      kde.innerHTML = d.snimku ? '<div class="snimky">' + Array.from({ length: Math.min(d.snimku, 10) }, (x, i) => '<div class="snimek">' + (!i && d.nahled ? '<img src="' + esc(d.nahled) + '" alt="">' : '<div class="kostra"></div>') + '</div>').join('') + '</div>' : '<div class="vyd__video"><canvas data-obalka></canvas></div>';
    } else {
      const poradi = (c) => v.snimky.indexOf(c) + 1, pribehove = doPribehu(v), jeVPribehu = (c) => pribehove.indexOf(c) >= 0;
      kde.innerHTML = '<h3>Vybráno ' + v.snimky.length + ' z ' + snimky.cisla.length + '</h3><div class="snimky">' + snimky.cisla.map((c, i) => '<div class="snimek' + (poradi(c) ? '' : ' snimek--bez') + '">' + obrazekTl(snimky.obrazky[i], i, 'snímek ' + c) +
        (zamceno ? (poradi(c) ? '<i>' + poradi(c) + '</i>' : '') : '<button type="button" class="snimek__cislo" data-a="snimek" data-id="' + c + '" aria-pressed="' + !!poradi(c) + '" aria-label="Snímek ' + c + (poradi(c) ? ' vynechat' : ' přidat') + '">' + (poradi(c) || '+') + '</button>') + (!v.pribeh || !poradi(c) ? '' : !zamceno ? doPribehuTl(c, jeVPribehu(c)) : jeVPribehu(c) ? '<small>i do příběhu</small>' : '') + '</div>').join('') + '</div>' +
        '<p class="drobne">Klepnutím na snímek ho zvětšíš' + (zamceno ? '.' : ', klepnutím na číslo vynecháš.') + (snimky.cisla.length > MAX_SNIMKU ? ' Instagram vezme nejvýš ' + MAX_SNIMKU + '.' : '') + '</p>';
    }
    const c = $('[data-obalka]', kde); if (c) kresliObalku(c, d);
  }

  async function klik(a, el, okno, v) {
    if (a === 'zvetsit') return prohlizec(snimky.obrazky, +el.dataset.i, snimky.male ? (i) => snimekVelky(d, snimky.cisla[i]) : null);
    if (a === 'snimek') {
      const c = +el.dataset.id, i = v.snimky.indexOf(c); vybrano = true;
      if (i >= 0) v.snimky.splice(i, 1); else if (v.snimky.length >= MAX_SNIMKU) return toast('Instagram vezme nejvýš ' + MAX_SNIMKU + ' snímků. Nejdřív jiný vynech.', true); else { v.snimky.push(c); v.snimky.sort((x, y) => x - y); }
      okno.vydani.zmeneno(); return okno.vydani.nahled();
    }
    if (a === 'do-pribehu') { v.pribehSnimky = prepniDoPribehu(doPribehu(v), +el.dataset.id); okno.vydani.zmeneno(); return okno.vydani.nahled(); }
    if (a === 'prehrat') {
      if (video) return hraj();
      el.classList.add('nacita'); el.setAttribute('aria-label', 'Načítám video');
      return pripravVideo().catch((e) => { toast(e.message, true); el.classList.remove('nacita'); });
    }
    if (a === 'ulozit') { okno.close(); return uloz(v); }
    if (a === 'zrusit') { okno.close(); return zrus(); }
    if (a === 'vzkaz') return posliVzkaz(el, okno);
  }

  const radek = (kdy, kam, ucty) => ({ klic: 'dil:' + d.id, nazev: d.nazev, nahled: d.nahled || '', druh: karusel ? 'karusel' : 'reel', tym: d.tym, kdy, kam, ucty });
  function poslat(v) {
    uloziste.pis(POSLEDNI_KAM, v.kam);
    naPozadi(radek(v.kdy, v.kam, v.ucty.length), async () => {
      const popisek = v.kam === 'pribeh' ? '' : v.popisek.trim();
      if (!karusel) {
        const r = await motor('studioReel', Object.assign({ reel: d.reel, kdy: v.kdy, kam: v.kam, popisek, oznacit: v.ucty }, spoluProMotor(v)));
        prevezmi({ polozky: r.polozky }); prijmiPlan(r.plan);
        if (v.hned) sledujReel(d);
      } else {
        const r = await posliKarusel(v, popisek);
        prevezmi({ polozky: r.polozky });
        const x = (r.polozky || []).find((y) => y.id === r.id), cil = dilPodle(d.id);
        if (x && cil) cil.studio = Object.assign({}, x.plan, { id: x.id, druh: x.druh, kdo: x.kdo, moje: x.moje, kam: x.kam || v.kam, popisek: x.popisek, oznacit: x.oznacit || [], spoluautori: x.spoluautori || [], snimky: v.snimky, snimkyOtisk: (snimky && snimky.otisk) || d.snimkyOtisk, pribehSnimky: doPribehu(v), pribehu: x.pribehu }, x.plan ? null : { stav: 'navrh' }); // v seznamu hned, plán z motoru to za chvíli potvrdí
        if (v.hned) sleduj(r.id); else nactiPlan();
      }
      return !smi ? 'Posláno ke schválení' : v.hned ? 'Zveřejňuji…' : 'Naplánováno na ' + U.kdyKratce(v.kdy, Date.now());
    }, () => otevriVydani(d.id, v));
  }
  async function posliKarusel(v, popisek) {
    const cely = async (c) => { const s = snimky || (snimky = await snimkyDilu(d)); return s.male ? snimekVelky(d, c) : s.obrazky[s.cisla.indexOf(c)]; };
    if (!vybrano) { snimky = snimky || await snimkyDilu(d); srovnej(v, snimky); } // odesláno dřív, než se snímky načetly
    const pribeh = async () => {
      if (v.kam !== 'oboje') return null;
      const cisla = doPribehu(v), l = [];
      for (const c of cisla) l.push(obrazekDoPribehu(await nactiObrazek(await cely(c))));
      return Object.assign({ pribeh: l[0], pribehSnimek: cisla[0] }, l.length > 1 ? { pribehDalsi: l.slice(1), pribehSnimky: cisla } : null);
    };
    const stejne = p && p.id && (navrh || naplanovano) && umi('zmenit') && String(v.snimky) === puvodni && (!d.snimkyOtisk || p.snimkyOtisk === d.snimkyOtisk); // překreslené snímky jdou znovu celé
    if (stejne) return motor('studioZmenit', Object.assign({ id: p.id, kdy: v.kdy, popisek, oznacit: v.ucty, kam: v.kam }, spoluProMotor(v), navrh && michal ? { schvalit: true } : null, p.kam === v.kam && String(doPribehu(v)) === puvodniPribeh ? null : await pribeh()));
    const data = Object.assign({ druh: 'karusel', nazev: d.nazev, popisek, kdy: v.kdy, oznacit: v.ucty, dil: d.id }, spoluProMotor(v), await pribeh(), p && p.id && (navrh || naplanovano) ? { nahrazuje: p.id } : null);
    // motor si snímky vezme sám z Disku; starší je potřebuje poslat celé
    if (umi('karusel')) return motor('studioUlozit', Object.assign(data, { zDilu: true, snimky: v.snimky, zmena: (snimky && snimky.zmena) || d.snimkyZmena, snimkyOtisk: (snimky && snimky.otisk) || d.snimkyOtisk }));
    const obrazky = []; for (const c of v.snimky) obrazky.push(await cely(c));
    return motor('studioUlozit', Object.assign(data, { obrazky, nahled: zmensi(await nactiObrazek(obrazky[0]), 270), otisk: await otiskObrazku(obrazky) }));
  }
  function uloz(v) {
    const [termin, cas] = C.doPole(v.cas).split('T'), zmeny = { dil: d.id }, l = v.pribehSnimky.length ? doPribehu(v) : [], pribeh = Object.assign({ pribehSnimek: l[0] || 0 }, l.length > 1 ? { pribehSnimky: l } : null);
    if (v.popisek !== d.popisek) zmeny.popisek = v.popisek;
    if (v.casZmenen && v.cas && !d.mimo) Object.assign(zmeny, { termin, cas });
    if (umi('koncept') && media) Object.assign(zmeny, { kam: kamZVolby(v), oznacit: v.ucty }, spoluProMotor(v), karusel && (vybrano || l.length) ? Object.assign({ snimky: v.snimky, snimkyOtisk: d.snimkyOtisk }, pribeh) : null);
    // v seznamu platí hned, motor to potvrdí za chvíli
    if (zmeny.popisek !== undefined) d.popisek = v.popisek;
    if (zmeny.termin) Object.assign(d, { termin, cas });
    if (zmeny.kam) d.koncept = Object.assign({ kam: zmeny.kam, oznacit: v.ucty, spoluautori: v.spolu, snimky: zmeny.snimky }, pribeh);
    naPozadi(Object.assign(radek(v.cas), { tise: 'Ukládám…' }), async () => { prijmiPlan((await motor('studioDilUlozit', zmeny)).plan); return 'Uloženo'; }, () => otevriVydani(d.id, v));
  }
  function zrus() {
    naPozadi(Object.assign(radek(p.kdy, p.kam), { tise: 'Ruším…' }), async () => {
      if (d.ig) prijmiPlan((await motor('studioReelZrusit', { reel: d.reel })).plan);
      else { prevezmi({ polozky: (await motor('studioZrusit', { id: p.id })).polozky }); const cil = dilPodle(d.id); if (cil) delete cil.studio; nactiPlan(); }
      return navrh ? 'Návrh zahozený' : 'Plán zrušený';
    }, () => otevriVydani(d.id));
  }
  function prejmenuj(nazev) {
    const stary = d.nazev; d.nazev = nazev || d.puvodniNazev || stary; hooky.prekresli();
    return motor('studioDilUlozit', { dil: d.id, nazev }).then((r) => { prijmiPlan(r.plan); toast('Název uložený'); return true; }, (e) => { d.nazev = stary; toast(e.message, true); return false; }).then((ulozeno) => { hooky.prekresli(); return ulozeno; });
  }
}

// ---------------------------------------------------------------- vzkaz Claudovi

const umiVzkaz = () => jeMichal() && umi('vzkaz');
const vzkazStav = (z) => (z && z.text ? '<p class="vzkaz"><b>Ty:</b> ' + esc(z.text) + '</p>' + (z.odpoved ? '<p class="vzkaz vzkaz--claude"><b>Claude:</b> ' + esc(z.odpoved) + '</p>' : '<p class="drobne">Čeká na Clauda' + (z.kdy ? ', posláno ' + esc(U.kdyKratce(z.kdy, Date.now())) : '') + '.</p>') : '');
/** „Něco nesedí?“ – co má Claude na dílu předělat. Jen Michal; pole je u každého dílu na stejném místě. */
const vzkazHtml = (d) => (umiVzkaz() ? '<section data-vzkaz><h3>Co má Claude upravit</h3>' + vzkazStav(d.vzkaz) + '<textarea rows="3" maxlength="1000" aria-label="Vzkaz Claudovi" placeholder="Třeba: druhý gól zkrátit, v titulku má být Kyjov…" data-vzkaz-text></textarea><button type="button" class="tl tl--male" data-a="vzkaz" data-id="' + esc(d.id) + '">' + IKONY.odeslat + 'Poslat Claudovi</button></section>' : '');
async function posliVzkaz(el, o) {
  const pole = $('[data-vzkaz-text]', o), text = pole.value.trim(), id = el.dataset.id;
  if (!text) return pole.focus();
  el.disabled = true; el.textContent = 'Posílám…';
  try { prijmiPlan((await motor('studioVzkaz', { dil: id, text })).plan); toast('Poslané Claudovi'); hooky.prekresli(); if (o.isConnected) $('[data-vzkaz]', o).outerHTML = vzkazHtml(dilPodle(id) || { id, vzkaz: { text } }); } catch (e) { toast(e.message, true); el.disabled = false; el.textContent = 'Zkusit znovu'; }
}

/** Díly s prošlým termínem rozloží na volné dny (jeden příspěvek denně); v seznamu hned, do motoru postupně. */
export async function presunProsle() {
  const l = C.posunProsle(chystaTed(), Date.now());
  for (const x of l) { const d = dilPodle(x.id), t = C.doPole(x.kdy).split('T'); Object.assign(d, { termin: t[0], cas: t[1] }); }
  hooky.prekresli(); toast(l.length === 1 ? 'Termín posunutý' : 'Termíny posunuté na volné dny');
  try { for (const x of l) { const [termin, cas] = C.doPole(x.kdy).split('T'), r = await motor('studioDilUlozit', { dil: x.id, termin, cas }); if (x === l[l.length - 1]) prijmiPlan(r.plan); } } catch (e) { toast(e.message, true); nactiPlan(); }
}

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
