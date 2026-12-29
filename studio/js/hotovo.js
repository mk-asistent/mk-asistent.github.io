// Studio – co s hotovým obrázkem: sdílet do Instagramu (příběh s nálepkou Odkaz, hudbou, anketou), uložit, nebo poslat
// přes Asistenta (zveřejní ho sám teď či v zadaný čas, nebo počká na schválení). A stránka Odeslané.

import { IKONY } from '../../js/ikony.js';
import { zmenaOblasti } from '../../js/ucet.js';
import { S, $, esc, hooky, sablona, format, hodnotyStrany, kresliStranu, nactiPismo, zapasNeboPrazdny, prubeh, youtube, motor, prevezmi, doFronty, zFronty, mojeFronta, jeMichal, smiZverejnit, jePripojeno, ulozPraci, toast, okno, kopiruj, chybaHtml } from './jadro.js';
import * as U from './udaje.js';

const KVALITA = 0.92;
let ven = null; // připravené obrázky otevřeného okna: {soubory: [File], urls, nahled, otazka}

const naBlob = (c, q) => new Promise((ok, ne) => c.toBlob((b) => (b ? ok(b) : ne(new Error('Obrázek se nepodařilo uložit.'))), 'image/jpeg', q));
const naData = (b) => new Promise((ok, ne) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => ne(new Error('Obrázek se nepodařilo přečíst.')); r.readAsDataURL(b); });
const umiSdilet = (s) => { try { return !!(navigator.canShare && navigator.canShare({ files: s })); } catch (e) { return false; } };

/** Soubory se kreslí dopředu: iPhone sdílení pustí jen přímo v klepnutí, bez čekání. */
async function priprav() {
  if (!(await nactiPismo())) throw new Error('Nenačetlo se klubové písmo a obrázek by vypadal jinak. Zkontroluj signál a otevři Studio znovu.');
  const p = S.prace, potvrzeni = otazka(p), c = document.createElement('canvas'), soubory = [], zaklad = 'vnorovy-' + (sablona(p.strany[0].sablona).id.replace(/_/g, '-'));
  for (let i = 0; i < p.strany.length; i++) {
    kresliStranu(c, p.strany[i], p.druh, {}, p.zapas);
    soubory.push(new File([await naBlob(c, KVALITA)], zaklad + (p.strany.length > 1 ? '-' + (i + 1) : '') + '.jpg', { type: 'image/jpeg' }));
  }
  const m = document.createElement('canvas'); kresliStranu(c, p.strany[0], p.druh, {}, p.zapas);
  if (otazka(p) !== potvrzeni) return priprav(); // skóre se během kreslení změnilo – věta musí sedět k obrázku
  m.width = 270; m.height = Math.round(270 * c.height / c.width); m.getContext('2d').drawImage(c, 0, 0, m.width, m.height);
  return { soubory, urls: soubory.map((s) => URL.createObjectURL(s)), nahled: m.toDataURL('image/jpeg', 0.6), otazka: potvrzeni };
}

/** Proč obrázek ještě nejde pustit ven: povinná fotka, nezadané skóre, výhra u jiného výsledku. */
function coChybi() {
  const p = S.prace, z = zapasNeboPrazdny(p.zapas), sk = U.skoreZapasu(z, prubeh(z.id)), v = U.vysledekProNas(z, prubeh(z.id));
  for (let i = 0; i < p.strany.length; i++) {
    const s = p.strany[i], t = sablona(s.sablona), kde = p.strany.length > 1 ? 'Strana ' + (i + 1) + ': ' : '';
    if ((t.pole || []).indexOf('foto') >= 0 && !(s.fotky[0] && S.fotky.get(s.fotky[0].id))) return kde + 'chybí fotka. Klepni do obrázku a vyber ji.';
    if (U.maSkore(t) && !sk) return kde + 'není zadané skóre.';
    if (!U.hodiSeVysledku(t, v)) return kde + 'k výsledku ' + sk.join(':') + ' tahle šablona nesedí. Vyber jiný vzhled.';
  }
  return '';
}

export async function otevriHotovo() {
  const p = S.prace, chybi = coChybi();
  if (chybi) return toast(chybi.charAt(0).toUpperCase() + chybi.slice(1), true);
  const s = sablona(p.strany[0].sablona), z = zapasNeboPrazdny(p.zapas), pribeh = p.druh === 'pribeh', stream = s.skupina === 'stream', y = youtube();
  const navrhy = pribeh ? [] : U.popisky(s, hodnotyStrany(p.strany[0], p.zapas), z);
  if (!pribeh && !p.popisek) p.popisek = navrhy[0];
  const mistni = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4 + 36e5).toISOString().slice(0, 16);
  const d = okno('<h2>Hotovo</h2><div class="pas pas--hotove" data-obrazky>' + p.strany.map(() => '<div class="kostra kostra--' + format(p.druh) + '"></div>').join('') + '</div>' +
    '<div class="tlacitka"><button class="tl tl--hlavni" data-a="sdilet" disabled>' + IKONY.odeslat + (pribeh ? 'Sdílet do příběhu' : 'Sdílet do Instagramu') + '</button><button class="tl" data-a="ulozit" disabled>' + IKONY.stahnout + 'Uložit</button></div>' +
    (stream ? '<section class="postup"><h3>Odkaz na přenos</h3>' + (y ? '<ol><li>Zkopíruj odkaz.</li><li>Sdílej obrázek do příběhu.</li><li>V Instagramu přidej nálepku <b>Odkaz</b>, vlož ho a polož na světlé místo.</li></ol><button class="tl" data-a="yt">' + IKONY.kopirovat + 'Zkopírovat odkaz</button>' : '<p>Odkaz ještě není zadaný. Přidáš ho na stránce Zápas.</p>') + '</section>' : '') +
    (pribeh ? '' : '<section class="formular"><div class="prepinac">' + [0, 1].map((i) => '<button data-a="navrh" data-i="' + i + '" class="' + (p.popisek === navrhy[i] ? 'je' : '') + '">Návrh ' + (i + 1) + '</button>').join('') + '</div><label>Popisek<textarea rows="8" maxlength="2200" data-popisek>\n' + esc(p.popisek) + '</textarea></label><button class="tl tl--male" data-a="popisek">' + IKONY.kopirovat + 'Zkopírovat popisek</button></section>') +
    (jePripojeno() ? '<section class="ig"><h3>' + IKONY.instagram + 'Přes Asistenta</h3><p class="drobne">' + (pribeh ? 'Vyjde bez nálepek a hudby. Když je chceš, dej Sdílet.' : 'Vyjde na klubovém účtu i s popiskem.') + '</p>' +
      (smiZverejnit() ? '<div class="prepinac" data-kdy><button data-a="kdy" data-id="ted" class="je">Teď</button><button data-a="kdy" data-id="cas">V zadaný čas</button></div><input type="datetime-local" aria-label="Kdy zveřejnit" data-cas hidden value="' + mistni + '"><button class="tl tl--tmave" data-a="poslat" disabled>Zveřejnit teď</button>' :
        '<button class="tl tl--tmave" data-a="poslat" disabled>Poslat ke schválení</button>') + '</section>' : ''), (el) => klik(el, d, navrhy), 'okno--hotovo');
  d.addEventListener('input', (e) => { if (e.target.dataset.popisek !== undefined) { p.popisek = e.target.value; ulozPraci(); } });
  d.addEventListener('close', () => { if (ven) ven.urls.forEach((u) => URL.revokeObjectURL(u)); ven = null; });
  await new Promise((ok) => setTimeout(ok, 30)); // okno se nejdřív ukáže
  try {
    const hotove = await priprav();
    if (!d.isConnected) return;
    ven = hotove;
    $('[data-obrazky]', d).innerHTML = ven.urls.map((u, i) => '<img src="' + u + '" alt="Obrázek ' + (i + 1) + '">').join('');
    ['sdilet', 'ulozit', 'poslat'].forEach((a) => { const b = $('[data-a="' + a + '"]', d); if (b) b.disabled = false; });
    if (!umiSdilet(ven.soubory)) $('[data-a="sdilet"]', d).hidden = true;
  } catch (e) { toast(e.message, true); }
}

function klik(el, d, navrhy) {
  const a = el.dataset.a;
  if (a === 'sdilet') { // bez jediného await před share()
    navigator.share({ files: ven.soubory }).then(() => toast('Předáno')).catch((e) => { if (e.name !== 'AbortError') toast('Sdílení neprošlo. Podrž prst na obrázku a ulož ho do Fotek.', true); });
    return;
  }
  if (a === 'ulozit') return uloz();
  if (a === 'yt') return kopiruj(youtube(), 'Odkaz');
  if (a === 'popisek') return kopiruj(S.prace.popisek, 'Popisek');
  if (a === 'navrh') { S.prace.popisek = navrhy[+el.dataset.i]; $('[data-popisek]', d).value = S.prace.popisek; ulozPraci(); prepni(el); return; }
  if (a === 'kdy') { prepni(el); const cas = el.dataset.id === 'cas'; $('[data-cas]', d).hidden = !cas; const b = $('[data-a="poslat"]', d); b.textContent = cas ? 'Naplánovat' : 'Zveřejnit teď'; b.dataset.jiste = ''; return; }
  if (a === 'poslat') return posli(el, d);
}
const prepni = (el) => Array.from(el.parentNode.children).forEach((b) => b.classList.toggle('je', b === el));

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

async function posli(el, d) {
  const cas = $('[data-kdy] .je', d), naCas = cas && cas.dataset.id === 'cas', p = S.prace;
  let kdy = Date.now();
  if (naCas) { kdy = new Date($('[data-cas]', d).value).getTime(); if (!(kdy > Date.now())) return toast('Vyber čas v budoucnu.', true); }
  // zveřejnění hned se potvrzuje druhým klepnutím
  if (smiZverejnit() && !naCas && !el.dataset.jiste) { el.dataset.jiste = '1'; el.textContent = ven.otazka; setTimeout(() => { if (el.isConnected && !el.disabled) { el.dataset.jiste = ''; el.textContent = 'Zveřejnit teď'; } }, 5000); return; }
  el.disabled = true; el.textContent = 'Posílám…';
  let data = null, zasilka = null, ulozeno = false;
  try {
    const obrazky = await Promise.all(ven.soubory.map(naData));
    const otisk = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(obrazky.join('|')))), (b) => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
    data = { druh: p.druh, nazev: sablona(p.strany[0].sablona).nazev.replace(/^\d+ — /, ''), obrazky, nahled: ven.nahled, otisk, popisek: p.druh === 'pribeh' ? '' : p.popisek, kdy };
    zasilka = { vzniklo: Date.now(), otazka: ven.otazka, data }; ulozeno = await doFronty(zasilka); // dřív než odejde: iPhone může stránku kdykoli ukončit
    const r = await motor('studioUlozit', data);
    await zFronty(zasilka.id); prevezmi({ polozky: r.polozky }); d.close();
    toast(!smiZverejnit() ? 'Posláno ke schválení' : naCas ? 'Naplánováno' : 'Zveřejňuji…');
    hooky.prejdi('odeslane');
    if (smiZverejnit() && !naCas) sleduj(r.id);
  } catch (e) {
    // bez signálu (nebo se ztracenou odpovědí) zůstane ve frontě a po návratu se nabídne; sám nikdy neodejde
    if (ulozeno && /^(sit|format)$/.test(e.kod)) { d.close(); hooky.prejdi('odeslane'); return toast('Bez signálu. Uložil jsem to, odešleš později.', true); }
    if (ulozeno) await zFronty(zasilka.id);
    toast(e.message, true); el.disabled = false; el.dataset.jiste = ''; el.textContent = 'Zkusit znovu'; }
}

// ---------------------------------------------------------------- Odeslané

const sleduje = new Set();
const polozka = (id) => ((S.data && S.data.polozky) || []).find((p) => p.id === id);
const BEZI = /^(ceka|nahrava|zverejnuji)$/;
/** Posouvá zveřejnění po krocích, dokud nevyjde (nejvýš 4 min); potom ho dodělá spouštěč Asistenta. */
async function sleduj(id, znovu) {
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
  sleduje.delete(id); prekresliOdeslane();
}
function prekresliOdeslane() { if (location.hash === '#/odeslane') hooky.prekresli(); }

function stav(p) {
  const l = p.plan || {}, ted = Date.now();
  if (l.stav === 'navrh' || !l.stav) return ['ceka', 'Čeká na schválení' + (l.kdy && l.kdy > ted ? ' · ' + U.kdyKratce(l.kdy, ted) : '')];
  if (l.stav === 'ceka') return ['plan', l.kdy > ted ? 'Vyjde ' + U.kdyKratce(l.kdy, ted) : 'Vyjde během pár minut'];
  if (l.stav === 'hotovo') return ['ok', 'Vyšlo' + (l.zverejneno ? ' ' + U.kdyKratce(l.zverejneno, ted) : '')];
  if (l.stav === 'chyba') return ['chyba', l.chyba || 'Nepodařilo se zveřejnit'];
  return ['plan', 'Zveřejňuje se…'];
}
const DRUHY = { pribeh: 'Příběh', prispevek: 'Příspěvek', karusel: 'Karusel' };

export function vykresliOdeslane(el) {
  const l = ((S.data && S.data.polozky) || []).slice().sort((a, b) => ((b.plan || {}).stav === 'navrh') - ((a.plan || {}).stav === 'navrh') || (b.vytvoreno || 0) - (a.vytvoreno || 0));
  const ceka = mojeFronta().map((x) => '<article class="karta polozka"><button data-a="fronta-ukaz" data-id="' + esc(x.id) + '" aria-label="Ukázat celé"><img src="' + esc(x.data.nahled) + '" alt=""></button><div><b>' + esc(x.data.nazev) + '</b><small>' + DRUHY[x.data.druh] + ' · ' + esc(U.kdyKratce(x.vzniklo, Date.now())) + '</small><span class="stitek stitek--ceka">Čeká na signál</span>' +
    '<div class="tlacitka"><button class="tl tl--male tl--hlavni" data-a="fronta-poslat" data-id="' + esc(x.id) + '">' + (!smiZverejnit() ? 'Poslat ke schválení' : x.data.kdy > Date.now() ? 'Naplánovat' : 'Zveřejnit teď') + '</button><button class="tl tl--male" data-a="fronta-pryc" data-id="' + esc(x.id) + '">Zahodit</button></div></div></article>').join('');
  el.innerHTML = '<h1>Odeslané</h1>' + chybaHtml() + (ceka ? '<div class="odeslane">' + ceka + '</div>' : '') + (l.length ? '<div class="odeslane">' + l.map((p) => {
    const [t, text] = stav(p), navrh = !p.plan || !p.plan.stav || p.plan.stav === 'navrh', b = (a, n, tr) => '<button class="tl tl--male ' + (tr || '') + '" data-a="' + a + '" data-id="' + esc(p.id) + '">' + n + '</button>';
    return '<article class="karta polozka"><button data-a="ukaz" data-id="' + esc(p.id) + '" aria-label="Ukázat celé"><img src="' + esc(p.nahled || '') + '" alt=""></button><div><b>' + esc(p.nazev) + '</b><small>' + DRUHY[p.druh] + (p.pocet > 1 ? ' · ' + p.pocet + ' stran' : '') + (p.kdo ? ' · ' + esc(p.kdo) : '') + '</small><span class="stitek stitek--' + t + '">' + esc(text) + '</span>' +
      '<div class="tlacitka">' + (navrh && jeMichal() ? b('schvalit', 'Schválit', 'tl--hlavni') : '') + (t === 'chyba' && smiZverejnit() ? b('znovu', 'Zkusit znovu') : '') + (p.plan && p.plan.odkaz ? '<a class="tl tl--male" target="_blank" rel="noopener" href="' + esc(/^https:\/\//.test(p.plan.odkaz) ? p.plan.odkaz : '#') + '">Otevřít</a>' : '') +
      ((p.moje || jeMichal()) && t !== 'ok' ? b('zrusit', navrh ? 'Zahodit' : 'Zrušit') : '') + '</div></div></article>';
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
    const r = await motor('studioUlozit', Object.assign({}, x.data, { kdy: naCas ? x.data.kdy : Date.now() }));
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
  if (a === 'fronta-ukaz') { const x = mojeFronta().find((y) => y.id === id); return x && okno('<h2>' + esc(x.data.nazev) + '</h2><div class="pas pas--hotove">' + x.data.obrazky.map((o, i) => '<img src="' + esc(o) + '" alt="Obrázek ' + (i + 1) + '">').join('') + '</div>' + (x.data.popisek ? '<p class="popisek">' + esc(x.data.popisek) + '</p>' : ''), null, 'okno--hotovo'); }
  if (a === 'fronta-pryc') { await zFronty(id); return prekresliOdeslane(); }
  if (!p) return hooky.akce(el);
  if (a === 'ukaz') return ukaz(p);
  if (a === 'schvalit') return schval(p);
  if (a === 'znovu') return sleduj(id, true);
  if (a === 'zrusit') {
    el.disabled = true;
    try { prevezmi({ polozky: (await motor('studioZrusit', { id })).polozky }); zmenaOblasti(['zmeny']); toast('Zrušeno'); } catch (e) { toast(e.message, true); }
    return prekresliOdeslane();
  }
  return hooky.akce(el);
}

async function ukaz(p) {
  const d = okno('<h2>' + esc(p.nazev) + '</h2><div class="pas pas--hotove" data-obrazky><div class="kostra kostra--' + format(p.druh) + '"></div></div>' + (p.popisek ? '<p class="popisek">' + esc(p.popisek) + '</p>' : '') + (jeMichal() && p.plan && p.plan.stav === 'navrh' ? '<div class="tlacitka"><button class="tl tl--hlavni" data-a="ok">Schválit</button></div>' : ''), () => { d.close(); schval(p); }, 'okno--hotovo');
  try {
    const r = await motor('studioObrazky', { id: p.id });
    $('[data-obrazky]', d).innerHTML = r.obrazky.map((o, i) => '<img src="' + esc(o) + '" alt="Obrázek ' + (i + 1) + '">').join('');
  } catch (e) { toast(e.message, true); }
}

function schval(p) {
  const navrzeno = p.plan && p.plan.kdy > Date.now() ? p.plan.kdy : Date.now() + 36e5, v = new Date(navrzeno - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
  const d = okno('<h2>Kdy má vyjít?</h2><p>' + esc(DRUHY[p.druh] + ' „' + p.nazev + '“' + (p.kdo ? ' od: ' + p.kdo : '')) + '</p><button class="tl tl--tmave" data-a="ted">Zveřejnit teď</button><div class="pole-tl"><input type="datetime-local" aria-label="Kdy zveřejnit" value="' + v + '"><button class="tl" data-a="cas">Naplánovat</button></div>', async (el) => {
    const ted = el.dataset.a === 'ted', kdy = ted ? Date.now() : new Date($('input', d).value).getTime();
    if (!ted && !(kdy > Date.now())) return toast('Vyber čas v budoucnu.', true);
    el.disabled = true;
    try { prevezmi({ polozky: (await motor('studioSchvalit', { id: p.id, kdy })).polozky }); zmenaOblasti(['zmeny']); d.close(); prekresliOdeslane(); toast(ted ? 'Zveřejňuji…' : 'Schváleno a naplánováno'); if (ted) sleduj(p.id); } catch (e) { toast(e.message, true); el.disabled = false; }
  });
}
