// Studio – obrázky, které už motor má (návrh, naplánovaný, nevydaný, vydaný), a zásilky čekající v zařízení na signál. Všechny se
// otevírají ve stejném okně vydání; co s nimi jde dělat, řídí stav a oprávnění.

import { IKONY } from '../../js/ikony.js';
import { zmenaOblasti } from '../../js/ucet.js';
import { nactiObrazek } from './kresli.js';
import { obrazekDoPribehu, souborZ, stahniSoubory, naIphonu, spoluProMotor } from './ig.js';
import { oknoVydani, naPozadi, volbaZKam } from './okno_vydani.js';
import { obrazkyPolozky, videoPolozky, hned } from './media.js';
import { prohlizec, nahledyHtml } from './prohlizec.js';
import { DRUHY, kontrolaVydani } from './chysta_data.js';
import { S, $, esc, hooky, rozbalPraci, jineSkore, umi, motor, prevezmi, doFronty, zFronty, mojeFronta, nactiPlan, jeMichal, smiZverejnit, toast, chybaHtml } from './jadro.js';
import * as U from './udaje.js';

const BEZI = /^(ceka|nahrava|zverejnuji)$/;
export const polozka = (id) => ((S.data && S.data.polozky) || []).find((p) => p.id === id);
const prekresliSeznam = () => { if (/^(odeslane|chysta)$/.test(document.body.dataset.stranka)) hooky.prekresli(); };

/** Obrázek, který se právě opravuje: dokud nevyšel, oprava ho nahradí; jinak půjde ven jako nový. */
export function opravovany(p) {
  if (p.nahrazuje && !S.data) return { id: p.nahrazuje }; // bez dat z motoru se to ještě neví
  const x = p.nahrazuje && polozka(p.nahrazuje), stav = x && (x.plan || {}).stav;
  if (x && !/^(hotovo|nahrava|zverejnuji)$/.test(stav)) return x;
  delete p.nahrazuje;
  return null;
}

const sleduje = new Set();
/** Posouvá zveřejnění po krocích, dokud nevyjde (nejvýš 4 min); potom ho dodělá spouštěč Asistenta. */
export async function sleduj(id, znovu) {
  if (sleduje.has(id)) return;
  sleduje.add(id);
  try {
    for (let i = 0, od = Date.now(); Date.now() - od < 24e4; i++) {
      const r = await motor('studioKrok', Object.assign({ id, ted: true }, znovu && !i ? { znovu: true } : {}));
      prevezmi({ polozky: r.polozky }); prekresliSeznam();
      const p = polozka(id);
      if (!p || !p.plan || !BEZI.test(p.plan.stav)) { if (p && p.plan && p.plan.stav === 'hotovo') toast(p.plan.pribehChyba ? (p.plan.pribehuVenku ? p.plan.pribehChyba + ' Otevři to a pošli zbylé.' : 'Příspěvek vyšel, příběh ne. Otevři ho a zkus to znovu.') : 'Vyšlo na Instagramu', !!p.plan.pribehChyba); break; }
      await new Promise((ok) => setTimeout(ok, 4000));
    }
  } catch (e) { toast(e.message, true); }
  sleduje.delete(id); prekresliSeznam(); nactiPlan();
}

/** Otevřít znovu a opravit: svůj obrázek, Michal všechny, kdo smí zveřejňovat i cizí návrh. */
const smiUpravit = (p) => !!p.upravit && (p.moje || jeMichal() || (smiZverejnit() && (p.plan || {}).stav === 'navrh'));
async function uprav(p) {
  toast('Otevírám…');
  try {
    const l = p.plan || {}, vyslo = l.stav === 'hotovo';
    await rozbalPraci((await motor('studioPrace', { id: p.id })).prace, { nahrazuje: vyslo ? undefined : p.id, popisek: p.popisek, kam: p.kam, ucty: p.oznacit || [], spolu: p.spoluautori || [], kdy: l.kdy > Date.now() ? l.kdy : 0 });
    hooky.pokracuj();
    toast(vyslo ? 'Ten na Instagramu se nezmění. Oprav ho, pošli znovu a původní tam smaž.' : jineSkore(p) ? 'Výsledek je opravený na ' + jineSkore(p) + '. Zkontroluj a dej Hotovo.' : 'Uprav, co potřebuješ, a dej Hotovo.');
  } catch (e) { toast(e.message, true); }
}

function stav(p) {
  const l = p.plan || {}, ted = Date.now();
  if (l.stav === 'navrh' || !l.stav) return ['ceka', 'Čeká na schválení' + (l.kdy && l.kdy > ted ? ' · ' + U.kdyKratce(l.kdy, ted) : '')];
  if (l.stav === 'ceka') return ['plan', l.kdy > ted ? 'Vyjde ' + U.kdyKratce(l.kdy, ted) : 'Vyjde během pár minut'];
  if (l.stav === 'hotovo') return l.pribehChyba ? ['chyba', l.pribehuVenku ? 'Vyšla jen část příběhů' : 'Příběh nevyšel'] : ['ok', 'Vyšlo' + (l.zverejneno ? ' ' + U.kdyKratce(l.zverejneno, ted) : '')];
  if (l.stav === 'chyba') return ['chyba', l.chyba || 'Nepodařilo se zveřejnit'];
  return ['plan', 'Zveřejňuje se…'];
}

/** Náhledy celých obrázků: příspěvek a příběh zvlášť. `data()` = { obrazky, pribeh, pribehDalsi?, video } nebo null, dokud se načítají; `kolik` příběhů to bude. */
function skupiny(druh, data, kolik, v, doPribehu) {
  const l = data ? data.obrazky : [''], vysky = [];
  if (druh === 'pribeh') return [{ id: 'pribeh', nazev: 'Příběh', obrazky: l }];
  if (v.pribeh) vysky.push({ id: 'pribeh', nazev: 'Příběh', obrazky: data ? [data.pribeh || doPribehu || ''].concat((data.pribeh && data.pribehDalsi) || []) : Array(kolik).fill('') });
  return vysky.concat({ id: 'prispevek', nazev: druh === 'karusel' ? 'Karusel' : 'Příspěvek', obrazky: l });
}
/** Společné chování náhledů v okně: zvětšení, přehrání a stažení, dodělaný obrázek do příběhu. `video()` = celé video položky. */
function sNahledy(druh, kolik, nacti, video) {
  let data = null, pribeh = '', l = [], soubor = null;
  const kresli = (kde, v, o) => {
    l = data && data.video ? [{ id: 'pribeh', nazev: 'Video', obrazky: data.obrazky }] : skupiny(druh, data, kolik || 1, v, pribeh); // video je pro příběh i příspěvek jedno
    kde.innerHTML = nahledyHtml(l);
    if (data && data.video) kde.querySelectorAll('.nahled').forEach((b) => { b.dataset.a = 'prehrat'; b.insertAdjacentHTML('beforeend', '<i class="vyd__hraj">' + IKONY.prehrat + '</i>'); });
    if (data && !data.video && v.pribeh && druh !== 'pribeh' && !data.pribeh && !pribeh) nactiObrazek(data.obrazky[0]).then((i) => { pribeh = obrazekDoPribehu(i); if (o && o.isConnected) o.vydani.nahled(); });
  };
  return {
    kresli, data: () => data, pribeh: () => (data && data.pribeh) || pribeh,
    async pribehHotovy() { return pribeh || (pribeh = obrazekDoPribehu(await nactiObrazek((data || (data = await nacti())).obrazky[0]))); },
    spust(o) { Promise.resolve(nacti()).then((r) => { data = r; if (o.isConnected) { o.vydani.nahled(); o.vydani.pata(); } }, (e) => toast(e.message, true)); },
    async stahni() {
      if (!data) return toast('Ještě se načítá.');
      if (!data.video) return stahniSoubory(data.obrazky.concat(data.pribeh || [], data.pribehDalsi || []).map((o, i) => souborZ(o, 'vnorovy-' + (i + 1) + '.jpg')));
      if (!soubor) {
        toast('Stahuju video…');
        try { soubor = new File([await video()], 'vnorovy.mp4', { type: 'video/mp4' }); } catch (e) { return toast(e.message, true); }
        if (naIphonu()) return toast('Video je připravené. Klepni na Stáhnout ještě jednou.'); // sdílení pustí iPhone jen přímo v klepnutí
      }
      stahniSoubory([soubor]);
    },
    async klik(a, el) {
      if (a === 'zvetsit') { const s = l.find((x) => x.id === el.dataset.skupina); prohlizec(s.obrazky, +el.dataset.i); return true; }
      if (a !== 'prehrat') return false;
      el.classList.add('nacita');
      try {
        const okno = el.closest('dialog'), b = await video();
        if (!okno.isConnected || !el.isConnected) return true; // mezitím zavřené
        const v = document.createElement('video'), url = URL.createObjectURL(b);
        okno.addEventListener('close', () => { v.pause(); URL.revokeObjectURL(url); });
        Object.assign(v, { controls: true, playsInline: true, src: url }); el.replaceWith(v); v.play().catch(() => null);
      } catch (e) { toast(e.message, true); el.classList.remove('nacita'); }
      return true;
    }
  };
}

/** Položka Studia v okně vydání. `w` = hodnoty, které se minule nepodařilo uložit. */
export function ukaz(p, w) {
  const l = p.plan || {}, ted = Date.now(), navrh = !l.stav || l.stav === 'navrh', michal = jeMichal(), smi = smiZverejnit(), vyslo = l.stav === 'hotovo', nove = !vyslo && jineSkore(p), reel = p.druh === 'reel';
  const s = navrh ? 'navrh' : l.stav === 'chyba' ? 'chyba' : vyslo ? 'ven' : l.stav === 'ceka' ? 'plan' : 'bezi';
  const zmenit = umi('zmenit') && !reel && (michal || (p.moje && (navrh || smi))), kdy = zmenit || michal, kam = p.kam || (p.druh === 'pribeh' ? 'pribeh' : 'prispevek');
  const n = sNahledy(p.druh, p.pribehu, () => (reel ? { obrazky: [p.nahled], pribeh: '' } : obrazkyPolozky(p)), () => videoPolozky(p));
  const kdo = p.kdo && !p.moje ? p.kdo : '', kontrola = navrh || s === 'chyba' ? null : kontrolaVydani(Object.assign({ pribehu: p.pribehu, oznacit: p.oznacit, spoluautori: p.spoluautori, pribehZnovu: p.pribehZnovu && ((polozka(p.pribehZnovu) || {}).plan || {}) }, l), kam, ted, (t) => U.kdyKratce(t, ted));
  const veta = s === 'chyba' ? 'Nevyšlo: ' + (l.chyba || 'Instagram to nepřijal.') : navrh ? (p.moje && !michal ? 'Čeká na schválení.' : 'Navrhuje ' + (kdo || 'kolega') + (l.kdy > ted ? ' na ' + U.kdyKratce(l.kdy, ted) : '') + '.') : '';
  const o = oknoVydani({
    klic: 'polozka:' + p.id, nazev: p.nazev, stav: s, meta: [DRUHY[p.druh], p.pocet > 1 ? p.pocet + ' ' + (p.pocet < 5 ? 'snímky' : 'snímků') : '', kdo].filter(Boolean).join(' · '),
    hlaska: nove ? ['pozor', 'Na obrázku je ' + p.skore + ', výsledek je teď ' + nove + '. ' + veta] : veta ? [s === 'chyba' ? 'pozor' : '', veta] : null, kontrola, neulozeno: !!w,
    zamceno: !(kdy || (s === 'chyba' && smi)), meni: { kam: zmenit, popisek: zmenit, ucty: zmenit, kdy },
    jde: { pribeh: true, prispevek: p.druh !== 'pribeh' }, pevne: p.druh === 'pribeh' ? 'pribeh' : 'prispevek', sUcty: true,
    v: Object.assign(volbaZKam(kam), { ucty: (p.oznacit || []).slice(), spolu: (p.spoluautori || []).slice(), popisek: p.popisek || '', rezim: l.kdy > ted || navrh ? 'cas' : 'ted', cas: l.kdy > ted ? l.kdy : ted + 36e5 }, w || {}),
    pribehu: () => p.pribehu || 1, nahled: n.kresli, otazka: () => (nove ? 'Na obrázku je ' + p.skore + '. Opravdu zveřejnit?' : ''),
    vedlejsi: [
      umi('pribehznovu') && vyslo && l.pribehChyba && (michal || (p.moje && smi)) ? { id: 'pribeh-znovu', text: l.pribehuVenku ? 'Poslat zbylé příběhy' : 'Zkusit znovu příběh', hlavni: true } : null,
      smiUpravit(p) && s !== 'bezi' ? { id: 'upravit', text: nove ? 'Opravit výsledek' : vyslo ? 'Upravit a poslat znovu' : 'Upravit obrázek', hlavni: !!nove } : null,
      /^https:\/\//.test(l.odkaz || '') ? { id: 'otevrit', text: 'Otevřít na Instagramu' } : null,
      reel ? null : { id: 'stahnout', text: 'Stáhnout', ikona: IKONY.stahnout },
      (p.moje || michal) && !/^(ven|bezi)$/.test(s) ? { id: 'zrusit', text: navrh ? 'Zahodit návrh' : 'Zrušit plán', nebezpecne: true } : null
    ].filter(Boolean),
    async klik(a, el, d) {
      if (await n.klik(a, el)) return;
      if (a === 'stahnout') return n.stahni();
      if (a === 'otevrit') return window.open(l.odkaz, '_blank', 'noopener');
      d.close();
      if (a === 'upravit') return uprav(p);
      if (a === 'zrusit') return zrus(p);
      if (a === 'pribeh-znovu') return naPozadi(Object.assign(radek(p, {}), { tise: 'Posílám příběh…' }), async () => { const r = await motor('studioPribehZnovu', { id: p.id }); prevezmi({ polozky: r.polozky }); sleduj(r.id); return l.pribehuVenku ? 'Posílám zbylé příběhy…' : 'Posílám příběh znovu…'; });
    },
    poslat(v) {
      naPozadi(radek(p, v), async () => {
        if (s === 'chyba' && v.hned && !zmenit) { sleduj(p.id, true); return 'Zkouším to znovu…'; }
        if (zmenit) {
          const z = { id: p.id, kdy: v.kdy, oznacit: v.ucty };
          if (p.druh !== 'pribeh') Object.assign(z, { popisek: v.popisek.trim() }, spoluProMotor(v));
          if (v.kam !== kam) Object.assign(z, { kam: v.kam }, v.pribeh && !p.video && !(n.data() || {}).pribeh ? { pribeh: await n.pribehHotovy() } : null); // animace má pro obojí jedno video
          if (navrh && michal) z.schvalit = true;
          prevezmi({ polozky: (await motor('studioZmenit', z)).polozky });
        } else prevezmi({ polozky: (await motor('studioSchvalit', { id: p.id, kdy: v.kdy })).polozky });
        zmenaOblasti(['zmeny']);
        if (v.hned && !reel) sleduj(p.id, s === 'chyba'); else nactiPlan();
        return !smi ? 'Návrh upravený' : v.hned ? 'Zveřejňuji…' : navrh ? 'Schváleno na ' + U.kdyKratce(v.kdy, Date.now()) : 'Vyjde ' + U.kdyKratce(v.kdy, Date.now());
      }, () => { const x = polozka(p.id); if (x) ukaz(x, v); });
    }
  });
  n.spust(o);
}
const radek = (p, v) => ({ klic: 'polozka:' + p.id, nazev: p.nazev, nahled: p.nahled || '', druh: p.druh, kdy: v.kdy || 0, kam: v.kam || p.kam, ucty: (v.ucty || p.oznacit || []).length });
function zrus(p) {
  naPozadi(Object.assign(radek(p, { kdy: (p.plan || {}).kdy }), { tise: 'Ruším…' }), async () => { prevezmi({ polozky: (await motor('studioZrusit', { id: p.id })).polozky }); zmenaOblasti(['zmeny']); nactiPlan(); return 'Zrušeno'; }, () => ukaz(p));
}

/** Zásilka, která čeká na signál: stejné okno, jen obrázky jsou v zařízení. Sama nikdy neodejde. */
export function ukazZFronty(id, w) {
  const x = mojeFronta().find((y) => y.id === id);
  if (!x) return toast('Tohle už odeslané je.');
  const d = x.data, ted = Date.now(), pozde = !!d.nahrazuje && !!S.data && !opravovany({ nahrazuje: d.nahrazuje });
  const n = sNahledy(d.druh, 1 + (d.pribehDalsi || []).length, () => ({ obrazky: d.obrazky, pribeh: d.druh === 'pribeh' || d.video ? '' : d.pribeh || '', pribehDalsi: d.pribehDalsi, video: !!d.video }), async () => souborZ(d.video, 'vnorovy.mp4', 'video/mp4'));
  const o = oknoVydani({
    klic: 'fronta:' + id, nazev: d.nazev, stav: 'signal', meta: DRUHY[d.druh], hlaska: pozde ? ['pozor', PUVODNI_VYSLO] : ['', 'Čeká na signál. Samo to neodejde.'],
    jde: { pribeh: d.druh === 'pribeh' || !!d.pribeh, prispevek: d.druh !== 'pribeh' }, pevne: 'vse', meni: { kam: false, popisek: true, ucty: true, kdy: true }, sUcty: umi('oznacit'),
    v: Object.assign({ pribeh: d.druh === 'pribeh' || !!d.pribeh, prispevek: d.druh !== 'pribeh', popisek: d.popisek || '', ucty: (d.oznacit || []).slice(), spolu: (d.spoluautori || []).slice(), rezim: d.kdy > ted ? 'cas' : 'ted', cas: d.kdy > ted ? d.kdy : ted + 36e5 }, w || {}),
    pribehu: () => 1 + (d.pribehDalsi || []).length, nahled: n.kresli, otazka: () => (pozde ? 'Opravdu zveřejnit jako další?' : x.otazka),
    vedlejsi: [d.prace ? { id: 'upravit', text: 'Upravit obrázek' } : null, { id: 'stahnout', text: 'Stáhnout', ikona: IKONY.stahnout }, { id: 'pryc', text: 'Zahodit', nebezpecne: true }].filter(Boolean),
    async klik(a, el, okno) {
      if (await n.klik(a, el)) return;
      if (a === 'stahnout') return n.stahni();
      okno.close();
      if (a === 'pryc') { await zFronty(id); toast('Zahozeno'); return prekresliSeznam(); }
      try { await rozbalPraci(d.prace, { zasilka: x.id, nahrazuje: d.nahrazuje }); hooky.pokracuj(); } catch (e) { toast(e.message, true); }
    },
    poslat: (v) => posliZFronty(x, Object.assign(v, { jakoDalsi: pozde }))
  });
  n.spust(o);
}
const PUVODNI_VYSLO = 'Původní obrázek mezitím vyšel nebo ve Studiu není. Tohle by vyšlo jako další příspěvek.';
/** Odeslání z fronty: nejdřív se zeptá motoru, jestli to minule přece jen nepřijal (prevezmi ji pak z fronty vyřadí). */
function posliZFronty(x, v) {
  const smel = smiZverejnit(), d = x.data;
  naPozadi({ klic: 'fronta:' + x.id, nazev: d.nazev, nahled: d.nahled, druh: d.druh, kdy: v.kdy, kam: v.kam, ucty: v.ucty.length }, async () => {
    let zapsano = true;
    try {
      prevezmi(await motor('studioData'));
      if (!mojeFronta().some((y) => y.id === x.id)) return 'Tohle už odeslané je.';
      if (smiZverejnit() !== smel) throw new Error('Mezitím se změnilo tvoje oprávnění. Zkontroluj to a pošli znovu.');
      const data = Object.assign({}, d, { kdy: v.kdy, popisek: d.druh === 'pribeh' ? '' : v.popisek, oznacit: v.ucty }, spoluProMotor(v));
      if (data.nahrazuje && !opravovany(data) && !v.jakoDalsi) throw new Error(PUVODNI_VYSLO); // o dalším příspěvku rozhodne člověk, ne výpadek
      x.data = data; zapsano = await doFronty(x); // fronta si pamatuje přesně to, co odešlo – kdyby se ztratila odpověď
      const r = await motor('studioUlozit', data);
      await zFronty(x.id); prevezmi({ polozky: r.polozky });
      if (smel && v.hned) sleduj(r.id);
      return !smel ? 'Posláno ke schválení' : v.hned ? 'Zveřejňuji…' : 'Naplánováno na ' + U.kdyKratce(v.kdy, Date.now());
    } catch (e) { if (!/^(sit|format)$/.test(e.kod)) throw e; toast(zapsano ? 'Pořád bez signálu. Čeká to dál.' : 'Pořád bez signálu. V zařízení není místo, před dalším odesláním zkontroluj text.', true); return ''; }
  }, () => ukazZFronty(x.id, v));
}

// ---------------------------------------------------------------- Co už vyšlo

/** Vydané mimo položky Studia (reely, plakáty, příběhy z fotky) z posledních dnů, jak je hlásí plán motoru. */
const vysloJinde = () => (S.plan && S.plan.vyslo) || [];
/** Kdy naposledy něco opravdu vyšlo (ms), 0 = nevím. */
export const naposledVyslo = () => Math.max(0, ...((S.data && S.data.polozky) || []).filter((p) => (p.plan || {}).stav === 'hotovo').map((p) => p.plan.zverejneno || 0), ...vysloJinde().map((x) => x.zverejneno || 0));
function ukazVydane(x) {
  const ted = Date.now(), odkaz = /^https:\/\//.test(x.odkaz || '') ? x.odkaz : '';
  oknoVydani({
    klic: 'vyslo:' + x.id, nazev: x.nazev, stav: 'ven', zamceno: true, bezPopisku: true, sUcty: true, meta: [DRUHY[x.druh || x.typ], U.TYMY[x.tym] || x.tym, x.kdo].filter(Boolean).join(' · '),
    kontrola: kontrolaVydani(x, x.kam, ted, (t) => U.kdyKratce(t, ted)), jde: { pribeh: true, prispevek: x.typ !== 'pribeh' && x.druh !== 'pribeh' }, v: Object.assign(volbaZKam(x.kam), { ucty: x.oznacit || [], spolu: x.spoluautori || [] }),
    nahled: (el) => { el.innerHTML = x.nahled ? '<div class="vyd__video"><img src="' + esc(x.nahled) + '" alt=""></div>' : ''; },
    vedlejsi: odkaz ? [{ id: 'otevrit', text: 'Otevřít na Instagramu', hlavni: true }] : [], klik: () => window.open(odkaz, '_blank', 'noopener')
  });
}

export function vykresliOdeslane(el) {
  // nevydané věci má stránka Chystá se (když ji motor umí), tady pak zůstává jen to, co vyšlo
  const chysta = umi('plan'), l = ((S.data && S.data.polozky) || []).filter((p) => !chysta || (p.plan || {}).stav === 'hotovo').sort((a, b) => ((b.plan || {}).stav === 'navrh') - ((a.plan || {}).stav === 'navrh') || (b.vytvoreno || 0) - (a.vytvoreno || 0));
  const karta = (a, id, nahled, nazev, meta, st) => '<button class="karta polozka" data-a="' + a + '" data-id="' + esc(id) + '"><img src="' + esc(nahled || '') + '" alt="" loading="lazy"><span><b>' + esc(nazev) + '</b><small>' + esc(meta) + '</small><i class="stitek stitek--' + st[0] + '">' + esc(st[1]) + '</i></span></button>';
  const ceka = (chysta ? [] : mojeFronta()).map((x) => karta('fronta-ukaz', x.id, x.data.nahled, x.data.nazev, DRUHY[x.data.druh] + ' · ' + U.kdyKratce(x.vzniklo, Date.now()), ['ceka', 'Čeká na signál']));
  const venku = l.map((p) => ({ kdy: (p.plan || {}).zverejneno || 0, html: karta('ukaz', p.id, p.nahled, p.nazev, DRUHY[p.druh] + (p.pocet > 1 ? ' · ' + p.pocet + ' snímků' : '') + (p.kdo ? ' · ' + p.kdo : ''), stav(p)) })).concat(vysloJinde().map((x) => ({ kdy: x.zverejneno || 0, html: karta('ukaz-vydane', x.typ + ':' + x.id, x.nahled, x.nazev, [DRUHY[x.druh || x.typ], x.kdo].filter(Boolean).join(' · '), stav({ plan: x })) })));
  if (chysta) venku.sort((a, b) => b.kdy - a.kdy);
  el.innerHTML = '<h1>' + (chysta ? 'Co už vyšlo' : 'Odeslané') + '</h1>' + chybaHtml() + (ceka.length || venku.length ? '<div class="odeslane">' + ceka.concat(venku.map((x) => x.html)).join('') + '</div>' : '<p class="prazdno">Co pošleš přes Studio, uvidíš tady i s tím, jestli to vyšlo.</p>');
}
export function klikOdeslane(el) {
  const a = el.dataset.a, id = el.dataset.id, p = polozka(id);
  if (a === 'fronta-ukaz') return ukazZFronty(id);
  if (a === 'ukaz' && p) return ukaz(p);
  if (a === 'ukaz-vydane') { const x = vysloJinde().find((y) => y.typ + ':' + y.id === id); return x && ukazVydane(x); }
  return hooky.akce(el);
}
