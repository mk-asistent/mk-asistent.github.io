// Studio – co s hotovým obrázkem: sdílet do Instagramu (příběh s nálepkou Odkaz, hudbou, anketou), uložit, nebo poslat
// přes Asistenta (zveřejní ho sám teď či v zadaný čas, i s příběhem a označenými účty, nebo počká na schválení). A co už vyšlo.

import { IKONY } from '../../js/ikony.js';
import { zmenaOblasti } from '../../js/ucet.js';
import { nactiObrazek } from './kresli.js';
import { kamHtml, prepni, poleUctu, naData, otiskObrazku, obrazekDoPribehu, zmensi } from './ig.js';
import { DRUHY, doPole } from './chysta_data.js';
import { S, $, esc, hooky, sablona, format, hodnotyStrany, pozaStrany, nactiPozu, kresliStranu, nactiPismo, nactiPlan, umi, zabalPraci, rozbalPraci, jineSkore, zapasNeboPrazdny, prubeh, youtube, motor, prevezmi, doFronty, zFronty, mojeFronta, jeMichal, smiZverejnit, jePripojeno, ulozPraci, toast, okno, kopiruj, chybaHtml } from './jadro.js';
import * as U from './udaje.js';

const KVALITA = 0.92;
let ven = null; // připravené obrázky otevřeného okna: {soubory: [File], urls, nahled, otazka}

const naBlob = (c, q) => new Promise((ok, ne) => c.toBlob((b) => (b ? ok(b) : ne(new Error('Obrázek se nepodařilo uložit.'))), 'image/jpeg', q));
const umiSdilet = (s) => { try { return !!(navigator.canShare && navigator.canShare({ files: s })); } catch (e) { return false; } };

/** Soubory se kreslí dopředu: iPhone sdílení pustí jen přímo v klepnutí, bez čekání. */
async function priprav() {
  if (!(await nactiPismo())) throw new Error('Nenačetlo se klubové písmo a obrázek by vypadal jinak. Zkontroluj signál a otevři Studio znovu.');
  const p = S.prace, potvrzeni = otazka(p), c = document.createElement('canvas'), soubory = [], zaklad = 'vnorovy-' + (sablona(p.strany[0].sablona).id.replace(/_/g, '-'));
  for (const s of p.strany) {
    const poza = pozaStrany(s, p.druh, p.zapas);
    await nactiPozu(poza);
    if (poza && !S.zdroje.pantery[poza].img) throw new Error('Nenačetl se panter. Zkontroluj signál a zkus to znovu.');
  }
  for (let i = 0; i < p.strany.length; i++) {
    kresliStranu(c, p.strany[i], p.druh, {}, p.zapas);
    soubory.push(new File([await naBlob(c, KVALITA)], zaklad + (p.strany.length > 1 ? '-' + (i + 1) : '') + '.jpg', { type: 'image/jpeg' }));
  }
  const m = document.createElement('canvas'); kresliStranu(c, p.strany[0], p.druh, {}, p.zapas);
  if (otazka(p) !== potvrzeni) return priprav(); // skóre se během kreslení změnilo – věta musí sedět k obrázku
  m.width = 270; m.height = Math.round(270 * c.height / c.width); m.getContext('2d').drawImage(c, 0, 0, m.width, m.height);
  return { soubory, urls: soubory.map((s) => URL.createObjectURL(s)), nahled: m.toDataURL('image/jpeg', 0.6), otazka: potvrzeni };
}
/** Obrázek do příběhu k příspěvku: stejná šablona na výšku, když ji má; jinak první strana celá na rozmazaném pozadí. */
async function doPribehu() {
  const p = S.prace, st = p.strany[0], c = document.createElement('canvas');
  if (!(sablona(st.sablona) || {}).pribeh) return obrazekDoPribehu(await nactiObrazek(ven.urls[0]));
  await nactiPozu(pozaStrany(st, 'pribeh', p.zapas));
  kresliStranu(c, st, 'pribeh', {}, p.zapas);
  return c.toDataURL('image/jpeg', KVALITA);
}

/** Proč obrázek ještě nejde pustit ven: povinná fotka, nezadané skóre, výhra u jiného výsledku. */
function coChybi() {
  const p = S.prace, z = zapasNeboPrazdny(p.zapas), sk = U.skoreZapasu(z, prubeh(z.id)), v = U.vysledekProNas(z, prubeh(z.id));
  for (let i = 0; i < p.strany.length; i++) {
    const s = p.strany[i], t = sablona(s.sablona), kde = p.strany.length > 1 ? 'Strana ' + (i + 1) + ': ' : '';
    if ((t.pole || []).indexOf('foto') >= 0 && !(s.fotky[0] && S.fotky.get(s.fotky[0].id))) return kde + 'chybí fotka. Klepni do obrázku a vyber ji.';
    if (U.maPole(t, 'zapasy') && !hodnotyStrany(s, p.zapas).zapasy.length) return kde + 'není tu žádný zápas.';
    if (U.maSkore(t) && !sk) return kde + 'není zadané skóre.';
    if (!U.hodiSeVysledku(t, v)) return kde + 'k výsledku ' + sk.join(':') + ' tahle šablona nesedí. Vyber jiný vzhled.';
  }
  return '';
}

/** Obrázek, který se právě opravuje: dokud nevyšel, oprava ho nahradí; jinak půjde ven jako nový. */
function opravovany(p) {
  const x = p.nahrazuje && polozka(p.nahrazuje), stav = x && (x.plan || {}).stav;
  if (x && !/^(hotovo|nahrava|zverejnuji)$/.test(stav)) return x;
  delete p.nahrazuje;
  return null;
}
const textPoslat = (p, naCas) => (!smiZverejnit() ? 'Poslat ke schválení' : !naCas ? 'Zveřejnit teď' : p.nahrazuje && ((polozka(p.nahrazuje) || {}).plan || {}).stav === 'ceka' ? 'Uložit opravu' : 'Naplánovat');

export async function otevriHotovo() {
  const p = S.prace, chybi = coChybi();
  if (chybi) return toast(chybi.charAt(0).toUpperCase() + chybi.slice(1), true);
  const s = sablona(p.strany[0].sablona), z = zapasNeboPrazdny(p.zapas), pribeh = p.druh === 'pribeh', stream = s.skupina === 'stream', y = youtube();
  const h = hodnotyStrany(p.strany[0], p.zapas), navrhy = pribeh ? [] : U.popisky(s, h, z);
  // nepřepsaný návrh se drží skóre a údajů; vlastní text zůstává a jen upozorní na starý výsledek
  if (!p.popisek && p.navrh === undefined) p.navrh = 0;
  if (!pribeh && p.navrh !== undefined) p.popisek = navrhy[p.navrh];
  const stareSkore = !pribeh && p.navrh === undefined && U.maSkore(s) && p.skorePopisku && p.skorePopisku !== h.skore && p.popisek.indexOf(p.skorePopisku) >= 0;
  const opravuju = opravovany(p), sUcty = jePripojeno() && umi('oznacit'), volba = { kam: pribeh ? 'pribeh' : sUcty && p.kam === 'oboje' ? 'oboje' : 'prispevek', ucty: p.ucty || [] };
  const vhodny = p.kdy === undefined ? U.vhodnyCas(s.skupina, z, Date.now()) : p.kdy, naCas = smiZverejnit() && vhodny > Date.now(), mistni = doPole(naCas ? vhodny : Date.now() + 36e5);
  const d = okno('<h2>' + (opravuju ? 'Oprava' : 'Hotovo') + '</h2>' + (opravuju ? '<p class="drobne">Nahradí obrázek, který už je odeslaný.</p>' : '') + '<div class="pas pas--hotove" data-obrazky>' + p.strany.map(() => '<div class="kostra kostra--' + format(p.druh) + '"></div>').join('') + '</div>' +
    '<div class="tlacitka"><button class="tl tl--hlavni" data-a="sdilet" disabled>' + IKONY.odeslat + (pribeh ? 'Sdílet do příběhu' : 'Sdílet do Instagramu') + '</button><button class="tl" data-a="ulozit" disabled>' + IKONY.stahnout + 'Uložit</button></div>' +
    (stream ? '<section class="postup"><h3>Odkaz na přenos</h3>' + (y ? '<ol><li>Zkopíruj odkaz.</li><li>Sdílej obrázek do příběhu.</li><li>V Instagramu přidej nálepku <b>Odkaz</b>, vlož ho a polož na světlé místo.</li></ol><button class="tl" data-a="yt">' + IKONY.kopirovat + 'Zkopírovat odkaz</button>' : '<p>Odkaz ještě není zadaný. Přidáš ho na stránce Zápas.</p>') + '</section>' : '') +
    (pribeh ? '' : '<section class="formular"><div class="prepinac">' + [0, 1].map((i) => '<button data-a="navrh" data-i="' + i + '" class="' + (p.navrh === i ? 'je' : '') + '">Návrh ' + (i + 1) + '</button>').join('') + '</div>' +
      (stareSkore ? '<p class="hlaska hlaska--pozor">' + IKONY.pozor + '<span>V popisku je pořád ' + esc(p.skorePopisku) + '.</span><button class="tl tl--male" data-a="popisek-skore">Opravit na ' + esc(h.skore) + '</button></p>' : '') + '<label>Popisek<textarea rows="8" maxlength="2200" data-popisek>\n' + esc(p.popisek) + '</textarea></label><button class="tl tl--male" data-a="popisek">' + IKONY.kopirovat + 'Zkopírovat popisek</button></section>') +
    (jePripojeno() ? '<section class="ig"><h3>' + IKONY.instagram + 'Přes Asistenta</h3><p class="drobne">' + (pribeh ? 'Vyjde bez nálepek a hudby. Když je chceš, dej Sdílet.' : 'Vyjde na klubovém účtu i s popiskem.') + '</p>' +
      (sUcty ? (pribeh ? '' : kamHtml(volba.kam, ['prispevek', 'oboje']) + '<div class="do-pribehu" data-do-pribehu hidden></div>') + '<div data-ucty></div>' : '') +
      (smiZverejnit() ? '<div class="prepinac" data-kdy><button data-a="kdy" data-id="ted" class="' + (naCas ? '' : 'je') + '">Teď</button><button data-a="kdy" data-id="cas" class="' + (naCas ? 'je' : '') + '">V zadaný čas</button></div><input type="datetime-local" aria-label="Kdy zveřejnit" data-cas' + (naCas ? '' : ' hidden') + ' value="' + mistni + '">' : '') +
      '<button class="tl tl--tmave" data-a="poslat" disabled>' + textPoslat(p, naCas) + '</button>' + '</section>' : ''), (el) => klik(el, d, navrhy, volba), 'okno--hotovo');
  const pole = sUcty && poleUctu($('[data-ucty]', d), volba.ucty, pribeh ? 'Koho zmínit' : 'Koho označit', (u) => { volba.ucty = u; });
  if (pole && !S.plan) nactiPlan().then(() => d.isConnected && pole.obnov()); // skupiny účtů přijdou s plánem
  d.addEventListener('input', (e) => { if (e.target.dataset.popisek !== undefined) { p.popisek = e.target.value; delete p.navrh; p.skorePopisku = h.skore; ulozPraci(); } });
  d.addEventListener('close', () => { if (ven) ven.urls.forEach((u) => URL.revokeObjectURL(u)); ven = null; });
  await new Promise((ok) => setTimeout(ok, 30)); // okno se nejdřív ukáže
  try {
    const hotove = await priprav();
    if (!d.isConnected) return;
    ven = hotove;
    $('[data-obrazky]', d).innerHTML = ven.urls.map((u, i) => '<img src="' + u + '" alt="Obrázek ' + (i + 1) + '">').join('');
    ['sdilet', 'ulozit', 'poslat'].forEach((a) => { const b = $('[data-a="' + a + '"]', d); if (b) b.disabled = false; });
    if (volba.kam === 'oboje') ukazDoPribehu(d);
    if (!umiSdilet(ven.soubory)) $('[data-a="sdilet"]', d).hidden = true;
  } catch (e) { toast(e.message, true); }
}

function ukazDoPribehu(d) {
  const kde = $('[data-do-pribehu]', d); kde.hidden = false;
  if (ven) doPribehu().then((o) => { kde.innerHTML = '<img src="' + o + '" alt="Obrázek do příběhu"><p class="drobne">Takhle půjde do příběhu.</p>'; }, (e) => toast(e.message, true));
}
function klik(el, d, navrhy, volba) {
  const a = el.dataset.a;
  if (a === 'kam-vyjde') {
    prepni(el); volba.kam = el.dataset.id;
    if (volba.kam === 'oboje') ukazDoPribehu(d); else $('[data-do-pribehu]', d).hidden = true;
    return;
  }
  if (a === 'popisek-skore') {
    const p = S.prace, nove = hodnotyStrany(p.strany[0], p.zapas).skore;
    p.popisek = p.popisek.split(p.skorePopisku).join(nove); p.skorePopisku = nove; $('[data-popisek]', d).value = p.popisek; ulozPraci();
    return el.closest('.hlaska').remove();
  }
  if (a === 'sdilet') { // bez jediného await před share()
    navigator.share({ files: ven.soubory }).then(() => toast('Předáno')).catch((e) => { if (e.name !== 'AbortError') toast('Sdílení neprošlo. Podrž prst na obrázku a ulož ho do Fotek.', true); });
    return;
  }
  if (a === 'ulozit') return uloz();
  if (a === 'yt') return kopiruj(youtube(), 'Odkaz');
  if (a === 'popisek') return kopiruj(S.prace.popisek, 'Popisek');
  if (a === 'navrh') { S.prace.navrh = +el.dataset.i; S.prace.popisek = navrhy[S.prace.navrh]; $('[data-popisek]', d).value = S.prace.popisek; ulozPraci(); prepni(el); return; }
  if (a === 'kdy') { prepni(el); const cas = el.dataset.id === 'cas'; $('[data-cas]', d).hidden = !cas; const b = $('[data-a="poslat"]', d); b.textContent = textPoslat(S.prace, cas); b.dataset.jiste = ''; return; }
  if (a === 'poslat') return posli(el, d, volba);
}

/** Na iPhonu v aplikaci na ploše stahování nefunguje – tam uloží přes Sdílet → Uložit obrázek. */
function uloz() {
  if (/iPhone|iPad/.test(navigator.userAgent)) {
    if (umiSdilet(ven.soubory)) { navigator.share({ files: ven.soubory }).catch(() => {}); return toast('Zvol Uložit obrázek'); }
    return toast('Podrž prst na obrázku a zvol Přidat do Fotek.');
  }
  ven.soubory.forEach((s, i) => { const o = document.createElement('a'); o.href = ven.urls[i]; o.download = s.name; document.body.appendChild(o); o.click(); o.remove(); });
  toast(ven.soubory.length > 1 ? 'Uloženo ' + ven.soubory.length + ' obrázků' : 'Uloženo');
}

/** Poslední kontrola před zveřejněním: řekne výsledek slovy. */
function otazka(p) {
  const z = zapasNeboPrazdny(p.zapas), veta = p.strany.map((s) => U.vetaVysledku(sablona(s.sablona), z, prubeh(z.id), hodnotyStrany(s, p.zapas).souper)).find(Boolean);
  return veta ? veta + '. Zveřejnit?' : 'Opravdu zveřejnit na klubový účet?';
}

async function posli(el, d, volba) {
  const cas = $('[data-kdy] .je', d), naCas = cas && cas.dataset.id === 'cas', p = S.prace;
  let kdy = (!smiZverejnit() && U.vhodnyCas(sablona(p.strany[0].sablona).skupina, zapasNeboPrazdny(p.zapas), Date.now())) || Date.now(); // u návrhu jen doporučení pro toho, kdo schvaluje
  if (naCas) { kdy = new Date($('[data-cas]', d).value).getTime(); if (!(kdy > Date.now())) return toast('Vyber čas v budoucnu.', true); }
  // zveřejnění hned se potvrzuje druhým klepnutím
  if (smiZverejnit() && !naCas && !el.dataset.jiste) { el.dataset.jiste = '1'; el.textContent = ven.otazka; setTimeout(() => { if (el.isConnected && !el.disabled) { el.dataset.jiste = ''; el.textContent = 'Zveřejnit teď'; } }, 5000); return; }
  el.disabled = true; el.textContent = 'Posílám…';
  let data = null, zasilka = null, ulozeno = false;
  try {
    const obrazky = await Promise.all(ven.soubory.map(naData));
    const otisk = await otiskObrazku(obrazky);
    data = { druh: p.druh, nazev: sablona(p.strany[0].sablona).nazev.replace(/^\d+ — /, ''), obrazky, nahled: ven.nahled, otisk, popisek: p.druh === 'pribeh' ? '' : p.popisek, kdy };
    if (volba.ucty.length) data.oznacit = volba.ucty;
    if (volba.kam === 'oboje') data.pribeh = await doPribehu();
    if (umi('upravit')) { // ať jde obrázek i po odeslání znovu otevřít a opravit
      Object.assign(p, { kam: volba.kam, ucty: volba.ucty, kdy: naCas ? kdy : 0 });
      const z = zapasNeboPrazdny(p.zapas), sk = U.skoreZapasu(z, prubeh(z.id)), zabaleno = zabalPraci(p);
      Object.assign(data, z.id ? { zapas: z.id } : null, sk && p.strany.some((s) => /^(konec|hrac)$/.test(sablona(s.sablona).skupina)) ? { skore: sk.join(':') } : null, // gól a poločas mají skóre své chvíle, to nezastará
        zabaleno ? { prace: zabaleno } : null, opravovany(p) ? { nahrazuje: p.nahrazuje } : null);
    }
    zasilka = { vzniklo: Date.now(), otazka: ven.otazka, data }; ulozeno = await doFronty(zasilka); // dřív než odejde: iPhone může stránku kdykoli ukončit
    if (ulozeno && p.zasilka && p.zasilka !== zasilka.id) await zFronty(p.zasilka); // opravená verze nahrazuje tu, která čekala na signál
    const r = await motor('studioUlozit', data);
    await zFronty(zasilka.id); prevezmi({ polozky: r.polozky }); delete p.zasilka; delete p.nahrazuje; ulozPraci(); d.close();
    toast(!smiZverejnit() ? 'Posláno ke schválení' : data.nahrazuje && naCas ? 'Oprava uložená' : naCas ? 'Naplánováno' : 'Zveřejňuji…');
    hooky.prejdi(domu());
    if (smiZverejnit() && !naCas) sleduj(r.id);
  } catch (e) {
    // bez signálu (nebo se ztracenou odpovědí) zůstane ve frontě a po návratu se nabídne; sám nikdy neodejde
    if (ulozeno && /^(sit|format)$/.test(e.kod)) { d.close(); hooky.prejdi(domu()); return toast('Bez signálu. Uložil jsem to, odešleš později.', true); }
    if (ulozeno) await zFronty(zasilka.id);
    if (/^Původní obrázek mezitím vyšel/.test(e.message)) { delete p.nahrazuje; ulozPraci(); }
    toast(e.message, true); el.disabled = false; el.dataset.jiste = ''; el.textContent = 'Zkusit znovu'; }
}

// ---------------------------------------------------------------- Odeslané

/** Kam po odeslání: kde je vidět, jestli to vyšlo. */
const domu = () => (umi('plan') ? 'chysta' : 'odeslane');
const sleduje = new Set();
const polozka = (id) => ((S.data && S.data.polozky) || []).find((p) => p.id === id);
const BEZI = /^(ceka|nahrava|zverejnuji)$/;
/** Posouvá zveřejnění po krocích, dokud nevyjde (nejvýš 4 min); potom ho dodělá spouštěč Asistenta. */
export async function sleduj(id, znovu) {
  if (sleduje.has(id)) return;
  sleduje.add(id);
  try {
    for (let i = 0, od = Date.now(); Date.now() - od < 24e4; i++) {
      const r = await motor('studioKrok', Object.assign({ id, ted: true }, znovu && !i ? { znovu: true } : {}));
      prevezmi({ polozky: r.polozky }); prekresliOdeslane();
      const p = polozka(id);
      if (!p || !p.plan || !BEZI.test(p.plan.stav)) { if (p && p.plan && p.plan.stav === 'hotovo') toast('Vyšlo na Instagramu'); break; }
      await new Promise((ok) => setTimeout(ok, 4000));
    }
  } catch (e) { toast(e.message, true); }
  sleduje.delete(id); prekresliOdeslane(); nactiPlan();
}
function prekresliOdeslane() { if (/^(odeslane|chysta)$/.test(document.body.dataset.stranka)) hooky.prekresli(); }

function stav(p) {
  const l = p.plan || {}, ted = Date.now();
  if (l.stav === 'navrh' || !l.stav) return ['ceka', 'Čeká na schválení' + (l.kdy && l.kdy > ted ? ' · ' + U.kdyKratce(l.kdy, ted) : '')];
  if (l.stav === 'ceka') return ['plan', l.kdy > ted ? 'Vyjde ' + U.kdyKratce(l.kdy, ted) : 'Vyjde během pár minut'];
  if (l.stav === 'hotovo') return ['ok', 'Vyšlo' + (l.zverejneno ? ' ' + U.kdyKratce(l.zverejneno, ted) : '')];
  if (l.stav === 'chyba') return ['chyba', l.chyba || 'Nepodařilo se zveřejnit'];
  return ['plan', 'Zveřejňuje se…'];
}

/** Otevřít znovu a opravit: svůj obrázek, Michal všechny, kdo smí zveřejňovat i cizí návrh. */
const smiUpravit = (p) => !!p.upravit && (p.moje || jeMichal() || (smiZverejnit() && (p.plan || {}).stav === 'navrh'));
async function uprav(p) {
  toast('Otevírám…');
  try {
    const l = p.plan || {}, vyslo = l.stav === 'hotovo';
    await rozbalPraci((await motor('studioPrace', { id: p.id })).prace, { nahrazuje: vyslo ? undefined : p.id, popisek: p.popisek, kam: p.kam, ucty: p.oznacit || [], kdy: l.kdy > Date.now() ? l.kdy : 0 });
    hooky.pokracuj();
    toast(vyslo ? 'Ten na Instagramu se nezmění. Oprav ho, pošli znovu a původní tam smaž.' : jineSkore(p) ? 'Výsledek je opravený na ' + jineSkore(p) + '. Zkontroluj a dej Hotovo.' : 'Uprav, co potřebuješ, a dej Hotovo.');
  } catch (e) { toast(e.message, true); }
}

export function vykresliOdeslane(el) {
  // nevydané věci má stránka Chystá se (když ji motor umí), tady pak zůstává jen to, co vyšlo
  const chysta = umi('plan'), l = ((S.data && S.data.polozky) || []).filter((p) => !chysta || (p.plan || {}).stav === 'hotovo').sort((a, b) => ((b.plan || {}).stav === 'navrh') - ((a.plan || {}).stav === 'navrh') || (b.vytvoreno || 0) - (a.vytvoreno || 0));
  const ceka = (chysta ? [] : mojeFronta()).map((x) => '<article class="karta polozka"><button data-a="fronta-ukaz" data-id="' + esc(x.id) + '" aria-label="Ukázat celé"><img src="' + esc(x.data.nahled) + '" alt=""></button><div><b>' + esc(x.data.nazev) + '</b><small>' + DRUHY[x.data.druh] + ' · ' + esc(U.kdyKratce(x.vzniklo, Date.now())) + '</small><span class="stitek stitek--ceka">Čeká na signál</span>' +
    '<div class="tlacitka"><button class="tl tl--male tl--hlavni" data-a="fronta-poslat" data-id="' + esc(x.id) + '">' + (!smiZverejnit() ? 'Poslat ke schválení' : x.data.kdy > Date.now() ? 'Naplánovat' : 'Zveřejnit teď') + '</button><button class="tl tl--male" data-a="fronta-pryc" data-id="' + esc(x.id) + '">Zahodit</button></div></div></article>').join('');
  el.innerHTML = '<h1>' + (chysta ? 'Co už vyšlo ze Studia' : 'Odeslané') + '</h1>' + chybaHtml() + (ceka ? '<div class="odeslane">' + ceka + '</div>' : '') + (l.length ? '<div class="odeslane">' + l.map((p) => {
    const [t, text] = stav(p), navrh = !p.plan || !p.plan.stav || p.plan.stav === 'navrh', b = (a, n, tr) => '<button class="tl tl--male ' + (tr || '') + '" data-a="' + a + '" data-id="' + esc(p.id) + '">' + n + '</button>';
    return '<article class="karta polozka"><button data-a="ukaz" data-id="' + esc(p.id) + '" aria-label="Ukázat celé"><img src="' + esc(p.nahled || '') + '" alt=""></button><div><b>' + esc(p.nazev) + '</b><small>' + DRUHY[p.druh] + (p.pocet > 1 ? ' · ' + p.pocet + ' stran' : '') + (p.kdo ? ' · ' + esc(p.kdo) : '') + '</small><span class="stitek stitek--' + t + '">' + esc(text) + '</span>' +
      '<div class="tlacitka">' + (navrh && jeMichal() ? b('schvalit', 'Schválit', 'tl--hlavni') : '') + (t === 'chyba' && smiZverejnit() ? b('znovu', 'Zkusit znovu') : '') + (p.plan && p.plan.odkaz ? '<a class="tl tl--male" target="_blank" rel="noopener" href="' + esc(/^https:\/\//.test(p.plan.odkaz) ? p.plan.odkaz : '#') + '">Otevřít</a>' : '') +
      (smiUpravit(p) ? b('upravit', 'Upravit') : '') + ((p.moje || jeMichal()) && t !== 'ok' ? b('zrusit', navrh ? 'Zahodit' : 'Zrušit') : '') + '</div></div></article>';
  }).join('') + '</div>' : ceka ? '' : '<p class="prazdno">Co pošleš přes Asistenta, uvidíš tady i s tím, jestli to vyšlo.</p>');
}

/** Odeslání z fronty: nejdřív se zeptá motoru, jestli to minule přece jen nepřijal (prevezmi ji pak z fronty vyřadí). */
async function posliZFronty(id, naCas) {
  const smel = smiZverejnit();
  try {
    prevezmi(await motor('studioData'));
    const x = mojeFronta().find((y) => y.id === id);
    if (!x) return toast('Tohle už odeslané je.');
    if (smiZverejnit() !== smel) return toast('Mezitím se změnilo tvoje oprávnění. Zkontroluj to a pošli znovu.', true);
    if (naCas && !(x.data.kdy > Date.now())) return toast('Zadaný čas mezitím uplynul. Potvrď zveřejnění hned.', true);
    const data = Object.assign({}, x.data, { kdy: naCas ? x.data.kdy : Date.now() });
    opravovany(data); // co mezitím vyšlo, už nahradit nejde – oprava půjde jako nová
    const r = await motor('studioUlozit', data);
    await zFronty(id); prevezmi({ polozky: r.polozky });
    toast(!smiZverejnit() ? 'Posláno ke schválení' : naCas ? 'Naplánováno' : 'Zveřejňuji…');
    if (smiZverejnit() && !naCas) sleduj(r.id);
  } catch (e) { toast(e.message, true); }
}

export async function klikOdeslane(el) {
  const a = el.dataset.a, id = el.dataset.id, p = polozka(id);
  if (a === 'fronta-poslat') {
    const x = mojeFronta().find((y) => y.id === id), naCas = !!x && x.data.kdy > Date.now();
    if (x && smiZverejnit() && !naCas && !el.dataset.jiste) { el.dataset.jiste = '1'; el.textContent = x.otazka; setTimeout(() => { if (el.isConnected && !el.disabled) prekresliOdeslane(); }, 5000); return; }
    el.disabled = true; el.textContent = 'Posílám…'; await posliZFronty(id, naCas); return prekresliOdeslane();
  }
  if (a === 'fronta-ukaz') return ukazZFronty(id);
  if (a === 'fronta-pryc') { await zFronty(id); return prekresliOdeslane(); }
  if (!p) return hooky.akce(el);
  if (a === 'ukaz') return ukaz(p);
  if (a === 'schvalit') return schval(p);
  if (a === 'znovu') return sleduj(id, true);
  if (a === 'upravit') return uprav(p);
  if (a === 'zrusit') {
    el.disabled = true;
    return zrus(id);
  }
  return hooky.akce(el);
}

const tlacitko = (a, n, tr) => '<button class="tl ' + (tr || '') + '" data-a="' + a + '">' + n + '</button>';
/** Zásilka, která čeká na signál: celé obrázky a odeslání nebo zahození. */
export function ukazZFronty(id) {
  const x = mojeFronta().find((y) => y.id === id);
  if (!x) return;
  const naCas = x.data.kdy > Date.now(), text = !smiZverejnit() ? 'Poslat ke schválení' : naCas ? 'Naplánovat' : 'Zveřejnit teď';
  const d = okno('<h2>' + esc(x.data.nazev) + '</h2><p class="hlaska">' + IKONY.info + '<span>Čeká na signál. Samo to neodejde.</span></p><div class="pas pas--hotove">' + x.data.obrazky.map((o, i) => '<img src="' + esc(o) + '" alt="Obrázek ' + (i + 1) + '">').join('') + '</div>' + (x.data.popisek ? '<p class="popisek">' + esc(x.data.popisek) + '</p>' : '') +
    '<div class="tlacitka">' + tlacitko('poslat', text, 'tl--hlavni') + (x.data.prace ? tlacitko('upravit', 'Upravit') : '') + tlacitko('pryc', 'Zahodit') + '</div>', async (el) => {
    if (el.dataset.a === 'upravit') {
      d.close();
      try { await rozbalPraci(x.data.prace, { zasilka: x.id, nahrazuje: x.data.nahrazuje }); hooky.pokracuj(); } catch (e) { toast(e.message, true); }
      return;
    }
    if (el.dataset.a === 'pryc') { d.close(); await zFronty(id); return prekresliOdeslane(); }
    if (smiZverejnit() && !naCas && !el.dataset.jiste) { el.dataset.jiste = '1'; el.textContent = x.otazka; return; }
    el.disabled = true; el.textContent = 'Posílám…'; await posliZFronty(id, naCas); d.close(); prekresliOdeslane();
  }, 'okno--hotovo');
}

/** Položka Studia: celé obrázky, popisek a co s ní jde dělat. */
export async function ukaz(p) {
  const [t, text] = stav(p), navrh = !p.plan || !p.plan.stav || p.plan.stav === 'navrh', ucty = (p.oznacit || []).map((u) => ((S.plan && S.plan.jmena) || {})[u] || '@' + u);
  const nove = t !== 'ok' && jineSkore(p);
  const tl = (navrh && jeMichal() ? tlacitko('schvalit', 'Schválit', nove ? '' : 'tl--hlavni') : '') + (smiUpravit(p) ? tlacitko('upravit', nove ? 'Opravit výsledek' : 'Upravit', nove ? 'tl--hlavni' : '') : '') + (t === 'chyba' && smiZverejnit() ? tlacitko('znovu', 'Zkusit znovu', 'tl--hlavni') : '') + ((p.moje || jeMichal()) && t !== 'ok' ? tlacitko('zrusit', navrh ? 'Zahodit návrh' : 'Zrušit plán') : '');
  const d = okno('<h2>' + esc(p.nazev) + '</h2><p><span class="stitek stitek--' + t + '">' + esc(text) + '</span></p>' + (nove ? '<p class="hlaska hlaska--pozor">' + IKONY.pozor + '<span>Na obrázku je ' + esc(p.skore) + ', výsledek je teď ' + esc(nove) + '.</span></p>' : '') + '<div class="pas pas--hotove" data-obrazky><div class="kostra kostra--' + format(p.druh) + '"></div></div>' + (p.popisek ? '<p class="popisek">' + esc(p.popisek) + '</p>' : '') +
    (ucty.length ? '<p class="drobne">Označení: ' + esc(ucty.join(', ')) + '</p>' : '') + (tl ? '<div class="tlacitka">' + tl + '</div>' : ''), async (el) => {
    const a = el.dataset.a;
    if (a === 'zrusit') { el.disabled = true; await zrus(p.id); return d.close(); }
    d.close();
    if (a === 'upravit') return uprav(p);
    if (a === 'schvalit') schval(p); else sleduj(p.id, true);
  }, 'okno--hotovo');
  if (p.druh === 'reel') { $('[data-obrazky]', d).innerHTML = p.nahled ? '<img src="' + esc(p.nahled) + '" alt="">' : ''; return; }
  try {
    const r = await motor('studioObrazky', { id: p.id });
    $('[data-obrazky]', d).innerHTML = r.obrazky.concat(r.pribeh || []).map((o, i) => '<img src="' + esc(o) + '" alt="Obrázek ' + (i + 1) + '">').join('');
  } catch (e) { toast(e.message, true); }
}
async function zrus(id) {
  try { prevezmi({ polozky: (await motor('studioZrusit', { id })).polozky }); zmenaOblasti(['zmeny']); toast('Zrušeno'); nactiPlan(); } catch (e) { toast(e.message, true); }
  prekresliOdeslane();
}

function schval(p) {
  const navrzeno = p.plan && p.plan.kdy > Date.now() ? p.plan.kdy : Date.now() + 36e5, v = new Date(navrzeno - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
  const d = okno('<h2>Kdy má vyjít?</h2><p>' + esc(DRUHY[p.druh] + ' „' + p.nazev + '“' + (p.kdo ? ' od: ' + p.kdo : '')) + '</p><button class="tl tl--tmave" data-a="ted">Zveřejnit teď</button><div class="pole-tl"><input type="datetime-local" aria-label="Kdy zveřejnit" value="' + v + '"><button class="tl" data-a="cas">Naplánovat</button></div>', async (el) => {
    const ted = el.dataset.a === 'ted', kdy = ted ? Date.now() : new Date($('input', d).value).getTime();
    if (!ted && !(kdy > Date.now())) return toast('Vyber čas v budoucnu.', true);
    el.disabled = true;
    try { prevezmi({ polozky: (await motor('studioSchvalit', { id: p.id, kdy })).polozky }); zmenaOblasti(['zmeny']); d.close(); prekresliOdeslane(); toast(ted ? 'Zveřejňuji…' : 'Schváleno a naplánováno'); nactiPlan(); if (ted && p.druh !== 'reel') sleduj(p.id); } catch (e) { toast(e.message, true); el.disabled = false; }
  });
}
