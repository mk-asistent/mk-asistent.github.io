// Plakáty – další druhy vedle programu víkendu (Michal 30. 12. 2026): změna termínu, výsledky víkendu, nábor a rozpis domácích
// zápasů. Náhled vlevo, editor a Instagram vpravo. Čisté funkce a HTML obrázků: js/plakat_doplnky.js, vzhled plakat_doplnky.css.
// Modul načte js/plakaty.js až po klepnutí na druh; kreslení, písma a stažení si bere odtamtud.
// Rozepsané zůstává jen v zařízení (KONCEPT) – v náboru jsou jména a telefony trenérů, do repa ani na server nepatří.
// Na Instagram jde obrázek stejnou cestou jako ze Studia (studioUlozit, studioKrok), proto je vidět i ve Studiu → Odeslané.

import { stav, zmeneno, umiMotor } from './stav.js';
import { volej } from './api.js';
import { esc, uloziste } from './pomocne.js';
import { IKONY } from './ikony.js';
import { toast, toastAkce, potvrd, hlavickaKarty, segment, kopiruj } from './ui.js';
import { otevriPanel, obnovPanel } from './panely.js';
import { prednactiPlne } from './fotbal.js';
import * as P from './plakat.js';
import * as D from './plakat_doplnky.js';
import * as pl from './plakaty.js';

const KONCEPT = 'asistent.koncept.plakatDoplnky';
const KRESLIT_PO = 1500;   // ms klidu, než se na iPhonu začne obrázek kreslit dopředu (sdílet jde jen přímo v klepnutí)
const TYPY = [['presun', 'Nový termín'], ['odlozeno', 'Odloženo'], ['zruseno', 'Zrušeno']];
// pole, která jsou na obrázku verzálkami (popisek si je převede sám)
const VERZALKY = /(^|\.)(tym|souper|misto|nadpis|podtitul|vyzva|kat|rocniky|kdy|datum|duvod)$/;

const u = nactiKoncept();  // { format, zmena, zmenaId, vysledky: { sobota: data }, bezTabulky, nabor, rozpis, popisky }
const m = { druh: '', sobota: '', verze: 0, cast: {}, box: null, navrh: {}, obr: null, slib: null, slibKlic: '', casovac: 0, pracuje: false, odeslano: {}, odesila: false, ulozene: {}, kdy: '' };

function nactiKoncept() {
  const v = uloziste.cti(KONCEPT) || {}, obj = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? x : null);
  const zmena = obj(v.zmena), nabor = obj(v.nabor), puv = zmena && D.zPole(zmena.puvodne);
  return { format: obj(v.format) || {}, bezTabulky: !!v.bezTabulky, rozpis: obj(v.rozpis) || {}, popisky: obj(v.popisky) || {}, vysledky: obj(v.vysledky) || {},
    zmena: zmena && !(puv && puv < Date.now() - 14 * 864e5) ? zmena : null, zmenaId: '', // dva týdny po zápase už změna nikoho nezajímá
    nabor: nabor && Array.isArray(nabor.skupiny) && nabor.skupiny.length ? nabor : null };
}
function uloz() {
  const posledni = (o, n) => Object.keys(o).slice(-n).reduce((x, k) => { x[k] = o[k]; return x; }, {});
  u.vysledky = posledni(u.vysledky, 4);
  u.popisky = posledni(u.popisky, 10);
  uloziste.pis(KONCEPT, u);
}

/** Vzhled se připojí až s modulem (start aplikace na něj nečeká). */
export function nactiStyl() {
  if (document.getElementById('plakat-doplnky-css')) return Promise.resolve();
  const l = document.createElement('link');
  l.rel = 'stylesheet';
  l.id = 'plakat-doplnky-css';
  l.href = 'plakat_doplnky.css';
  return new Promise((ok, chyba) => { l.onload = ok; l.onerror = () => { l.remove(); chyba(new Error('styl')); }; document.head.appendChild(l); });
}

// ---------------------------------------------------------------- data: z fotbal.cz, dokud do nich Michal nesáhne

const fotbal = () => (stav.fotbal && stav.fotbal.data) || null;
const nast = () => pl.nastaveni();
const format = () => (D.DRUHY[m.druh].indexOf(u.format[m.druh]) >= 0 ? u.format[m.druh] : D.DRUHY[m.druh][0]);
const cesty = () => Object.assign({ panter: 'studio/pantery/vykukuje_nad.webp' }, pl.cesty());

function vikendy() {
  const v = D.vikendySVysledky(fotbal(), nast(), Date.now());
  if (v.indexOf(m.sobota) < 0) m.sobota = v[0] || P.vychoziVikend(Date.now());
  return v.length ? v : [m.sobota];
}
/** Data otevřeného druhu (jen ke čtení; mění je zmen()). */
function data() {
  const f = fotbal(), n = nast(), ted = Date.now();
  if (m.druh === 'zmena') {
    if (u.zmena) return u.zmena;
    const z = D.zapasyKeZmene(f, n, ted);
    return D.zmenaZeZapasu(f, u.zmenaId || (z[0] && z[0].id), n);
  }
  if (m.druh === 'nabor') return u.nabor || D.naborVychozi();
  if (m.druh === 'rozpis') return D.rozpisDoma(f, n, u.rozpis, ted);
  vikendy();
  const auto = D.vysledkyVikendu(m.sobota, f, n, ted), moje = u.vysledky[m.sobota];
  const d = moje && Array.isArray(moje.zapasy) ? D.doplnVysledky(moje, auto) : auto;
  return u.bezTabulky ? Object.assign({}, d, { tabulky: [] }) : d;
}
const upraveno = () => !!(m.druh === 'zmena' ? u.zmena : m.druh === 'nabor' ? u.nabor : m.druh === 'vysledky' ? u.vysledky[m.sobota] : 0);

/** Změna dat: pracovní kopie se uloží do zařízení; editor se přestaví, jen když se změnil jeho tvar (jinak by zmizela klávesnice). */
function zmen(fn, prestavet) {
  const d = JSON.parse(JSON.stringify(data()));
  if (m.druh === 'rozpis') {
    if (u.rozpis.sezona !== d.sezona) { u.rozpis.sezona = d.sezona; delete u.rozpis.nadpis; delete u.rozpis.predbezne; }
    fn(u.rozpis);
  } else fn(d);
  if (m.druh === 'zmena') u.zmena = d;
  if (m.druh === 'nabor') u.nabor = d;
  if (m.druh === 'vysledky') { delete u.vysledky[m.sobota]; delete d.tabulky; u.vysledky[m.sobota] = d; }
  if (prestavet) m.verze++;
  uloz();
  prekresli();
}

/** Proč obrázek ještě nemůže ven ('' = může). */
function coChybi() {
  const d = data();
  if (m.druh === 'zmena') {
    const p = D.zPole(d.puvodne), n = D.zPole(d.nove);
    if (!d.souper) return 'Vyber zápas nebo napiš soupeře.';
    if (p == null) return 'Doplň původní termín.';
    if (d.typ === 'presun' && n == null) return 'Doplň nový termín.';
    if (d.typ === 'presun' && n === p) return 'Nový termín je stejný jako původní.';
  }
  if (m.druh === 'vysledky' && !d.zapasy.some(D.naObrazek)) return 'Doplň aspoň jedno skóre.';
  if (m.druh === 'nabor') { const x = D.naborChybi(d); if (x.length) return 'V náboru chybí – ' + x[0] + '.'; }
  if (m.druh === 'rozpis' && !d.zapasy.length) return 'V rozpisu není žádný zápas.';
  return '';
}

// ---------------------------------------------------------------- vykreslení

export function vykresli(box, druh) {
  if (m.druh !== druh || m.box !== box || !box.querySelector('[data-pd-cast]')) {
    m.druh = druh;
    m.box = box;
    m.cast = {};
    // písma a barvy karet jako u programu víkendu; editor před Instagramem – nejdřív vyplnit, pak poslat
    box.innerHTML = '<div class="plakaty-lista" data-pd-cast="lista"></div>' +
      '<div class="plakaty-levy"><div class="pd-obrazky" data-pd-cast="nahled"></div><div data-pd-cast="stav"></div></div>' +
      '<div class="plakaty-mrizka"><section class="card pl-editor" data-pd-cast="editor"></section><section class="card pl-ig" data-pd-cast="ig"></section></div>';
    if (!box.dataset.pdNavesit) { navesit(box); box.dataset.pdNavesit = '1'; }
  }
  if (druh === 'vysledky') prednactiPlne(); // střelci a tabulky jsou jen v plných datech
  prekresli();
}

function cast(jmeno, klic, html) {
  const el = m.box.querySelector('[data-pd-cast="' + jmeno + '"]'), a = document.activeElement;
  if (!el || m.cast[jmeno] === klic) return false;
  if (a && a !== document.body && el.contains(a) && a.matches('input, textarea, select') && jmeno !== 'nahled') return false;
  el.innerHTML = html();
  m.cast[jmeno] = klic;
  return true;
}

function prekresli() {
  if (!m.box || !m.box.isConnected) return;
  const d = data(), f = format(), otisk = P.otisk(JSON.stringify([d, f, cesty()]));
  cast('lista', [m.druh, f, m.pracuje, m.obr && m.obr.klic === otisk].join('|'), listaHtml);
  if (cast('nahled', otisk, () => nahledHtml(d, f))) poNahledu(d, f);
  cast('stav', coChybi(), () => { const c = coChybi(); return c ? '<p class="pl-varovani pd-chybi">' + esc(c) + '</p>' : f === 'a3' ? '<p class="napoveda">Tisk: v dialogu vyber <b>A3</b>, <b>na výšku</b>, okraje <b>žádné</b> a zapni <b>grafiku na pozadí</b>.</p>' : ''; });
  // editor: neupravená data se můžou změnit pod rukama (nová data z fotbal.cz) → přestavět; upravená, jen když se změní tvar nebo něco přijde z fotbal.cz
  cast('editor', [m.druh, m.sobota, m.verze, P.otisk(JSON.stringify(upraveno() ? (d.zapasy || []).map((z) => z.auto || 0) : d)), !!fotbal()].join('|'), () => editorHtml(d));
  cast('ig', JSON.stringify([m.druh, f, klicPopisku(d), m.navrh[m.druh], klicPopisku(d) in u.popisky ? 1 : textPopisku(d), m.odeslano[klicPopisku(d) + f] || 0, m.odesila, umiMotor('studioUlozit')]), () => igHtml(d, f));
  const stary = m.box.querySelector('[data-pd-popisek-stary]');
  if (stary) stary.hidden = !popisekZastaral(d);
  pripravDopredu(otisk);
}

function listaHtml() {
  const f = format(), hotovo = m.obr && m.obr.klic === otiskObrazku();
  return segment(D.DRUHY[m.druh].map((x) => [x, D.FORMATY[x].nazev]), f, 'data-pd-format', 'Formát') +
    '<div class="plakaty-akce">' +
      '<button type="button" class="btn ' + (f === 'a3' ? 'btn--ghost' : 'btn--primary') + '" data-pd-stahnout' + (hotovo ? ' data-pripraveno="1"' : '') + (m.pracuje ? ' disabled' : '') + '>' + IKONY.stahnout + '<span>' +
        (m.pracuje ? 'Připravuji obrázek…' : pl.jeIos() ? 'Sdílet / uložit' : 'Stáhnout obrázek') + '</span></button>' +
      (f === 'a3' ? '<button type="button" class="btn btn--primary" data-pd-tisk>' + IKONY.tisk + '<span>Vytisknout / PDF</span></button>' : '') + '</div>';
}

const stranky = (d, f) => D.strany(m.druh, d, f, cesty());
function nahledHtml(d, f) {
  const F = D.FORMATY[f], l = stranky(d, f);
  if (!l.length) return '<p class="muted small">Náhled se ukáže, až bude vyplněné aspoň jedno skóre.</p>';
  return l.map((h) => '<div class="pd-strana" style="--pd-w:' + F.w + ';--pd-h:' + F.h + '"><div class="' + F.trida + '">' + h + '</div></div>').join('');
}

function poNahledu(d, f) {
  const box = m.box.querySelector('.pd-obrazky');
  box.classList.toggle('pd-obrazky--vic', box.children.length > 1);
  prizpusob();
  box.querySelectorAll('.pd-plocha').forEach(pl.dorovnej);
  // A3 leží připravená mimo obrazovku – tisk pak jde hned z klepnutí (Safari na nic nečeká)
  let t = document.getElementById('pd-tisk');
  if (f !== 'a3') { if (t) t.remove(); return; }
  if (!t) { t = document.createElement('div'); t.id = 'pd-tisk'; t.setAttribute('aria-hidden', 'true'); document.body.appendChild(t); }
  t.innerHTML = '<div class="' + D.FORMATY.a3.trida + '">' + stranky(d, f)[0] + '</div>';
  pl.dorovnej(t);
}

/** Měřítko náhledu: strana se vejde do sloupce i na výšku; víc stran je vedle sebe (v telefonu se posouvají do strany). */
function prizpusob() {
  const box = m.box && m.box.querySelector('.pd-obrazky');
  if (!box || !box.clientWidth) return;
  const st = getComputedStyle(box), F = D.FORMATY[format()], n = Math.min(2, box.children.length || 1);
  const sirka = box.clientWidth - parseFloat(st.paddingLeft) - parseFloat(st.paddingRight), telefon = sirka < 500;
  const naStranu = n < 2 ? sirka : telefon ? sirka * 0.86 : (sirka - 14) / 2;
  box.style.setProperty('--pd-s', Math.min(1, naStranu / F.w, (telefon ? 620 : 720) / F.h).toFixed(4));
}
window.addEventListener('resize', prizpusob);
if (document.fonts && document.fonts.addEventListener) {
  document.fonts.addEventListener('loadingdone', () => document.querySelectorAll('#p-plakaty .pd-plocha, #pd-tisk').forEach(pl.dorovnej));
}

// ---------------------------------------------------------------- editor

const pole = (cesta, hodnota, popis, dalsi) => {
  const x = dalsi || {};
  return '<label' + (x.cely ? ' class="pl-cely"' : '') + '><span class="label">' + popis + '</span><input class="field' + (VERZALKY.test(cesta) ? ' pd-verzalky' : '') + '" type="' + (x.typ || 'text') + '" data-pd-cesta="' + cesta +
    '"' + (x.vypnout ? ' disabled' : '') + ' value="' + esc(hodnota == null ? '' : hodnota) + '"' + (x.vzor ? ' placeholder="' + esc(x.vzor) + '"' : '') + (x.klavesy ? ' inputmode="' + x.klavesy + '"' : '') + ' autocomplete="off" spellcheck="false"></label>';
};
const zaskrt = (atribut, zapnuto, popis) => '<label class="pd-zaskrt"><input type="checkbox" ' + atribut + (zapnuto ? ' checked' : '') + '><span>' + popis + '</span></label>';
const doma = (cesta, d) => '<div><span class="label">Hrajeme</span>' + segment([['1', 'Doma'], ['0', 'Venku']], d ? '1' : '0', 'data-pd-doma="' + cesta + '" data-pd-hodnota', 'Hrajeme') + '</div>';
const vratit = (popis) => (upraveno() ? '<button type="button" class="btn btn--ghost btn--sm" data-pd-vratit>' + IKONY.obnovit + '<span>' + popis + '</span></button>' : '');
const vyber = (atribut, volby, aktivni, popis) => '<label class="pl-cely"><span class="label">' + popis + '</span><select class="field" ' + atribut + '>' +
  volby.map((v) => '<option value="' + esc(v[0]) + '"' + (v[0] === aktivni ? ' selected' : '') + '>' + esc(v[1]) + '</option>').join('') + '</select></label>';

function editorHtml(d) {
  const telo = { zmena: zmenaEditor, vysledky: vysledkyEditor, nabor: naborEditor, rozpis: rozpisEditor }[m.druh](d);
  return hlavickaKarty(IKONY.psat, 'Co na obrázku bude', '') + '<div class="pl-telo">' + telo + '</div>';
}

function zmenaEditor(d) {
  const z = D.zapasyKeZmene(fotbal(), nast(), Date.now());
  return '<div class="pl-mrizka">' + vyber('data-pd-zapas', [['', u.zmena ? '— vyplněno ručně —' : '— vyplním ručně —']].concat(z.map((x) => [x.id, x.popis])), u.zmena ? '' : u.zmenaId || (z[0] || {}).id || '', 'Zápas') +
    '<div class="pl-cely">' + segment(TYPY, d.typ, 'data-pd-typ', 'Co se děje') + '</div>' +
    pole('puvodne', d.puvodne, 'Původní termín', { typ: 'datetime-local' }) + (d.typ === 'presun' ? pole('nove', d.nove, 'Nový termín', { typ: 'datetime-local' }) : pole('duvod', d.duvod, 'Důvod (nemusí být)', { vzor: 'nezpůsobilý terén' })) +
    pole('tym', d.tym, 'Náš tým') + pole('souper', d.souper, 'Soupeř') + pl.znakVyber('data-pd-cesta="logo"', d.logo, 'Znak soupeře') + doma('doma', d.doma) + pole('misto', d.misto, 'Hřiště', { cely: true }) + '</div>' + vratit('Začít znovu');
}

function vysledkyEditor(d) {
  const v = vikendy();
  return '<div class="pl-mrizka">' + vyber('data-pd-vikend', v.map((s) => [s, P.popisVikendu(s)]), m.sobota, 'Víkend') + '</div>' +
    '<p class="napoveda">Muži a dorost se vyplní z fotbal.cz, mládeži doplň skóre. Zápas bez skóre na obrázku nebude, přípravky tam budou jako odehrané. Naše góly piš první, i venku.</p>' +
    d.zapasy.map((z, i) => {
      const c = 'zapasy.' + i + '.';
      return '<div class="pl-karta"><div class="pl-karta__hlava"><b>' + esc(z.tym || 'Zápas') + (z.souper ? ' – ' + esc(z.souper) : '') + '</b><button type="button" class="btn btn--ghost btn--sm" data-pd-smazat="zapasy.' + i + '">' + IKONY.smazat + '<span>Smazat</span></button></div>' +
        '<div class="pl-mrizka pd-skore">' + pole(c + 'skore', z.skore, 'Skóre', { vzor: '2:1', vypnout: D.bezSkore(z) }) + pole(c + 'strelci', z.strelci, 'Naši střelci', { vzor: 'Novák 12, 67', vypnout: D.bezSkore(z) }) + '</div>' +
        '<details class="pd-vic"' + (z.souper ? '' : ' open') + '><summary>Tým, soupeř, znak</summary><div class="pl-mrizka">' + pole(c + 'tym', z.tym, 'Tým') + pole(c + 'souper', z.souper, 'Soupeř') +
          pl.znakVyber('data-pd-cesta="' + c + 'logo"', z.logo, 'Znak') + doma(c + 'doma', z.doma) + '</div></details></div>';
    }).join('') +
    '<button type="button" class="btn btn--ghost btn--sm pl-pridat" data-pd-pridat="zapasy">' + IKONY.plus + '<span>Přidat zápas</span></button>' +
    '<div class="pl-mrizka">' + pole('nadpis', d.nadpis, 'Nadpis') + pole('datum', d.datum, 'Datum') + '</div>' +
    zaskrt('data-pd-tabulky', !u.bezTabulky, 'Dole ukázat pořadí v tabulkách (jen u posledního víkendu)') + vratit('Vrátit podle fotbal.cz');
}

function naborEditor(d) {
  return '<p class="napoveda">Jména a telefony zůstávají jen v tomhle zařízení. Než nábor vyvěsíš, ať trenéři souhlasí s číslem na obrázku.</p>' +
    d.skupiny.map((g, i) => {
      const c = 'skupiny.' + i + '.';
      return '<div class="pl-karta"><div class="pl-karta__hlava"><b>' + esc(g.kat || 'Kategorie') + '</b>' + (d.skupiny.length > 1 ? '<button type="button" class="btn btn--ghost btn--sm" data-pd-smazat="skupiny.' + i + '">' + IKONY.smazat + '<span>Smazat</span></button>' : '') + '</div>' +
        '<div class="pl-mrizka">' + pole(c + 'kat', g.kat, 'Kategorie') + pole(c + 'rocniky', g.rocniky, 'Ročníky', { vzor: '2016–2017' }) + pole(c + 'kdy', g.kdy, 'Trénink', { cely: true, vzor: 'úterý a čtvrtek 16:30' }) +
          pole(c + 'trener', g.trener, 'Komu zavolat') + pole(c + 'tel', g.tel, 'Telefon', { klavesy: 'tel' }) + '</div></div>';
    }).join('') +
    (d.skupiny.length < D.NEJVIC_SKUPIN ? '<button type="button" class="btn btn--ghost btn--sm pl-pridat" data-pd-pridat="skupiny">' + IKONY.plus + '<span>Přidat kategorii</span></button>' : '') +
    '<div class="pl-mrizka">' + pole('nadpis', d.nadpis, 'Nadpis') + pole('podtitul', d.podtitul, 'Nad nadpisem') + pole('misto', d.misto, 'Kde') + pole('vezmi', d.vezmi, 'Co s sebou') + pole('vyzva', d.vyzva, 'Výzva dole', { cely: true }) + '</div>' + vratit('Začít znovu');
}

function rozpisEditor(d) {
  const n = P.nastaveniPlakatu(nast()), tymy = Array.isArray(u.rozpis.tymy) ? u.rozpis.tymy : Object.keys(n.tymy);
  return '<p class="napoveda">' + (d.zapasy.length ? 'Zápasů: ' + d.zapasy.length + '. ' : '') + 'Skládá se z fotbal.cz. Když svaz termíny změní, změní se rozpis sám.</p>' +
    '<span class="label">Čí zápasy</span><div class="pd-tymy">' + Object.keys(n.tymy).map((t) => zaskrt('data-pd-tym="' + esc(t) + '"', tymy.indexOf(t) >= 0, esc(n.tymy[t]))).join('') + '</div>' +
    zaskrt('data-pd-predbezne', d.predbezne, 'Označit jako předběžný rozpis (dokud není rozlosování konečné)') +
    '<div class="pl-mrizka">' + pole('nadpis', d.nadpis, 'Nadpis') + pole('misto', d.misto, 'Hřiště') + '</div>';
}

// ---------------------------------------------------------------- popisek a Instagram

const klicPopisku = (d) => m.druh + ':' + (m.druh === 'zmena' ? d.souper + d.puvodne : m.druh === 'vysledky' ? m.sobota : m.druh === 'rozpis' ? d.sezona : '');
const textPopisku = (d) => { const k = klicPopisku(d); return k in u.popisky ? u.popisky[k].text : D.popisky(m.druh, d)[m.navrh[m.druh] || 0]; };
/** Ručně upravený popisek se sám nemění – když se mezitím změnily údaje, ze kterých vznikl, musí ho Michal zkontrolovat. */
const podkladPopisku = (d) => P.otisk(JSON.stringify([D.popisky(m.druh, d), d.skupiny, d.misto, d.duvod, (d.zapasy || []).map((z) => z.t)]));
const popisekZastaral = (d) => { const p = u.popisky[klicPopisku(d)]; return !!p && p.podklad !== podkladPopisku(d); };

function igHtml(d, f) {
  const hlava = hlavickaKarty(IKONY.instagram, 'Instagram', '@' + esc(cesty().ucet)) + '<div class="pl-telo">';
  if (f === 'a3') return hlava + '<p class="napoveda">Plakát A3 je na tisk. Na Instagram přepni nahoře na Příspěvek' + (D.DRUHY[m.druh].indexOf('pribeh') >= 0 ? ' nebo Příběh' : '') + '.</p></div>';
  const o = m.odeslano[klicPopisku(d) + f], pribeh = f === 'pribeh', vlastni = klicPopisku(d) in u.popisky;
  const kdy = m.kdy && D.zPole(m.kdy) > Date.now() ? m.kdy : (m.kdy = pl.doPole(Math.ceil(Date.now() / 36e5 + 0.5) * 36e5));
  return hlava + (o ? '<p class="' + (o.stav === 'chyba' ? 'pl-chyba' : 'pl-ceka') + '" role="status" data-pd-odeslano="' + o.stav + '">' + (o.stav === 'chyba' ? '' : IKONY[o.stav === 'hotovo' ? 'hotovo' : 'cas']) + '<span>' + esc(o.text) +
      (/^https:\/\/(www\.)?instagram\.com\//.test(o.odkaz || '') ? ' <a href="' + esc(o.odkaz) + '" target="_blank" rel="noopener">Otevřít</a>' : '') + '</span></p>' : '') +
    (umiMotor('studioUlozit')
      ? '<div class="pl-ig__akce"><button type="button" class="btn btn--plan" data-pd-odeslat="ted"' + (m.odesila ? ' disabled' : '') + '>' + IKONY.odeslat + '<span>Zveřejnit teď</span></button></div>' +
        '<div class="pd-kdy"><label><span class="label">Nebo v zadaný čas</span><input type="datetime-local" class="field" data-pd-kdy value="' + esc(kdy) + '"></label>' +
        '<button type="button" class="btn btn--ghost" data-pd-odeslat="cas"' + (m.odesila ? ' disabled' : '') + '>' + IKONY.cas + '<span>Naplánovat</span></button></div>'
      : '<p class="napoveda">Odeslání z aplikace tenhle motor ještě neumí. Stáhni obrázek a přidej ho v Instagramu.</p>') +
    (pribeh ? '<p class="napoveda">Příběh vyjde bez popisku.</p>'
      : '<div class="pl-ig__popisek"><span class="label">Popisek</span>' + segment([['0', 'Návrh 1'], ['1', 'Návrh 2']], vlastni ? '' : String(m.navrh[m.druh] || 0), 'data-pd-navrh', 'Návrhy popisku') + '</div>' +
        '<p class="pl-varovani" data-pd-popisek-stary hidden>Údaje na obrázku se od tvojí úpravy popisku změnily. Zkontroluj ho, nebo vezmi nový návrh.</p>' +
        '<textarea class="odpoved" data-pd-popisek rows="8" aria-label="Popisek">' + esc(textPopisku(d)) + '</textarea>' +
        '<button type="button" class="btn btn--ghost btn--sm" data-pd-kopirovat>' + IKONY.kopirovat + '<span>Kopírovat popisek</span></button>') +
    '<p class="napoveda">Na Facebook: stáhni obrázek nahoře a přidej ho tam.' + (umiMotor('studioUlozit') ? ' Co je naplánované, najdeš a zrušíš ve <a href="studio/#/odeslane">Studiu → Odeslané</a>.' : '') + '</p></div>';
}

// ---------------------------------------------------------------- obrázky: stažení, sdílení, tisk

const otiskObrazku = () => P.otisk(JSON.stringify([data(), format(), cesty()]));

/** Obrázek se kreslí pár vteřin a data z fotbal.cz se mezitím můžou obnovit – starou podobu nestahovat. */
const cerstve = (h) => { if (h.klic !== otiskObrazku()) throw new Error('Údaje se mezitím změnily. Zkus to znovu.'); return h; };

/** Obrázky otevřeného druhu a formátu: { klic, soubory: [File], nahledy: [malý JPEG] }. Stejná podoba se kreslí jen jednou. */
function obrazky() {
  const klic = otiskObrazku();
  if (m.obr && m.obr.klic === klic) return Promise.resolve(m.obr);
  if (m.slib && m.slibKlic === klic) return m.slib;
  const f = format(), F = D.FORMATY[f], l = stranky(data(), f), jmeno = 'vnorovy_' + m.druh + (m.druh === 'vysledky' ? '_' + m.sobota : '') + (f === 'prispevek' ? '' : '_' + f);
  const slib = pl.vRade(async () => {
    const soubory = [], nahledy = [];
    for (let i = 0; i < l.length; i++) {
      const c = await pl.vykresliPlatno(l[i], F.trida, F.w, F.h, f === 'a3' ? 3 : 1);
      soubory.push(new File([await pl.jpegZPlatna(c, 0.92)], jmeno + (l.length > 1 ? '_' + (i + 1) : '') + '.jpg', { type: 'image/jpeg' }));
      const n = document.createElement('canvas');
      n.width = 270; n.height = Math.round(270 * c.height / c.width);
      n.getContext('2d').drawImage(c, 0, 0, n.width, n.height);
      nahledy.push(n.toDataURL('image/jpeg', 0.6));
    }
    return { klic, soubory, nahledy };
  });
  m.slib = slib;
  m.slibKlic = klic;
  slib.then((h) => { m.obr = h; }, () => null).then(() => { if (m.slib === slib) m.slib = null; prekresli(); });
  return slib;
}

/** iPhone: obrázek dopředu v klidu – navigator.share smí jen přímo v klepnutí. */
function pripravDopredu(klic) {
  if (!pl.jeIos() || coChybi() || (m.obr && m.obr.klic === klic) || m.slibKlic === klic) return;
  clearTimeout(m.casovac);
  m.casovac = setTimeout(() => { if (stav.pohled === 'plakaty' && m.box.isConnected && !m.box.hidden && !coChybi()) obrazky().catch(() => null); }, KRESLIT_PO);
}

function stahnout() {
  const chybi = coChybi();
  if (chybi) { toast(chybi, true); return; }
  if (pl.jeIos()) {
    const h = m.obr && m.obr.klic === otiskObrazku() ? m.obr : null;
    let slib = null;
    if (h && navigator.share && navigator.canShare && navigator.canShare({ files: h.soubory })) { try { slib = navigator.share({ files: h.soubory }); } catch (e) { slib = null; } }
    if (slib) Promise.resolve(slib).catch((e) => { if (!e || e.name !== 'AbortError') ukazObrazky(); });
    else ukazObrazky();
    return;
  }
  m.pracuje = true;
  prekresli();
  obrazky().then((h) => cerstve(h).soubory.forEach((s) => pl.stahni(s, s.name))).catch((e) => toast((e && e.message) || 'Obrázek se nepovedl.', true))
    .then(() => { m.pracuje = false; prekresli(); });
}

/** Náhrada za sdílení: obrázky přes celou obrazovku, podržet prst → Přidat do Fotek (jde vždy, i v aplikaci na ploše). */
function ukazObrazky() {
  const o = { urls: null, chyba: '' };
  otevriPanel({ id: 'pd-obrazky', trida: 'panel-okno panel-obrazek', titul: 'Uložit obrázek',
    vykresli: () => (o.chyba ? '<p class="pruh pruh-varovani">' + esc(o.chyba) + '</p>' : !o.urls ? '<p class="muted" role="status">Připravuji obrázek…</p>'
      : '<div class="pl-obrazek"><p class="pl-obrazek__navod">' + IKONY.stahnout + '<span>Podrž prst na obrázku → <b>Přidat do Fotek</b>.</span></p>' + o.urls.map((x, i) => '<img src="' + x + '" alt="Obrázek ' + (i + 1) + '">').join('') + '</div>'),
    paticka: () => '<div class="akce"><button type="button" class="btn btn--ghost" data-zavrit-panel>Zavřít</button></div>' });
  obrazky().then((h) => Promise.all(cerstve(h).soubory.map(pl.dataZBlobu))).then((urls) => { o.urls = urls; }, (e) => { o.chyba = (e && e.message) || 'Obrázek se nepovedl.'; }).then(() => obnovPanel('pd-obrazky'));
}

async function tiskni() {
  const chybi = coChybi();
  if (chybi) { toast(chybi, true); return; }
  if (!(document.fonts && document.fonts.check && document.fonts.check('800 40px "Barlow Condensed"'))) await pl.pripravPisma();
  document.documentElement.classList.add('tisk-doplnku');
  window.print();
}
// i Ctrl+P na stránce s A3 vytiskne jen plakát
window.addEventListener('beforeprint', () => { if (stav.pohled === 'plakaty' && m.box && !m.box.hidden && document.getElementById('pd-tisk')) document.documentElement.classList.add('tisk-doplnku'); });
window.addEventListener('afterprint', () => document.documentElement.classList.remove('tisk-doplnku'));

// ---------------------------------------------------------------- odeslání na Instagram (motor jako u Studia)

async function odesli(hned) {
  if (m.odesila) return; // dvojí klepnutí nesmí poslat totéž dvakrát
  m.odesila = true;
  try { await posli(hned); } finally { m.odesila = false; prekresli(); }
}

async function posli(hned) {
  // obrázek i popisek z jedněch dat: co se změní během potvrzení, zastaví odeslání
  const chybi = coChybi(), d = data(), f = format(), druh = m.druh, klic = klicPopisku(d) + f, otisk0 = otiskObrazku(), pribeh = f === 'pribeh', popisek = pribeh ? '' : textPopisku(d).trim();
  if (chybi) { toast(chybi, true); return; }
  const kdy = hned ? Date.now() : D.zPole(m.kdy);
  if (!hned && !(kdy > Date.now())) { toast('Vyber čas v budoucnu.', true); return; }
  const n = stranky(d, f).length, co = pribeh ? (n > 1 ? n + ' příběhy' : 'Příběh') : n > 1 ? 'Příspěvek se ' + n + ' obrázky' : 'Příspěvek';
  const kdyText = hned ? 'hned' : new Date(kdy).toLocaleString('cs-CZ', { weekday: 'short', day: 'numeric', month: 'numeric', hour: 'numeric', minute: '2-digit' });
  if (!(await potvrd(hned ? 'Zveřejnit teď na Instagram?' : 'Naplánovat na Instagram?', { ikona: IKONY.instagram, text: co + ' vyjde ' + kdyText + ' na @' + cesty().ucet + '.' + (!pribeh && popisekZastaral(d) ? ' Pozor: popisek jsi psal k jiným údajům, než jsou teď na obrázku.' : ''), ano: hned ? 'Zveřejnit' : 'Naplánovat' }))) return;
  if (m.druh !== druh || otiskObrazku() !== otisk0) { toast('Údaje se mezitím změnily. Zkontroluj obrázek a pošli ho znovu.', true); return; }
  const hlas = (s, text, odkaz) => { m.odeslano[klic] = { stav: s, text, odkaz }; prekresli(); };
  hlas('bezi', 'Připravuji obrázky…');
  try {
    const h = await obrazky(), urls = await Promise.all(h.soubory.map(pl.dataZBlobu)), kusy = pribeh ? urls.map((x) => [x]) : [urls], ids = [];
    if (klicPopisku(data()) + format() === klic && otiskObrazku() !== otisk0) throw new Error('Údaje se mezitím změnily, nic neodešlo. Zkontroluj obrázek a pošli ho znovu.');
    hlas('bezi', 'Posílám…');
    for (const [i, o] of kusy.entries()) {
      const otisk = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(o.join('|')))), (b) => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
      // opakování po výpadku: co se už uložilo (nebo i vyšlo), se neposílá podruhé, jen se dotáhne
      const bylo = hned && otisk in m.ulozene && (await volej('studioData')).polozky.find((x) => x.id === m.ulozene[otisk] && ['ceka', 'nahrava', 'zverejnuji', 'hotovo'].indexOf((x.plan || {}).stav) >= 0);
      const id = bylo ? bylo.id : (await volej('studioUlozit', { druh: pribeh ? 'pribeh' : o.length > 1 ? 'karusel' : 'prispevek', nazev: { zmena: 'Změna termínu', vysledky: 'Výsledky víkendu', nabor: 'Nábor', rozpis: 'Rozpis doma' }[druh],
        obrazky: o, nahled: h.nahledy[i], otisk, popisek, kdy: kdy + i * 1000 })).id; // druhá strana příběhu až po první
      if (hned) m.ulozene[otisk] = id;
      ids.push(id);
    }
    if (!hned) { hlas('hotovo', 'Naplánováno na ' + kdyText + '.'); toast('Naplánováno'); return; }
    let odkaz = '';
    for (const id of ids) {
      hlas('bezi', 'Zveřejňuji…');
      odkaz = await dotahni(id);
      if (odkaz == null) { hlas('ceka', 'Instagram obrázek ještě zpracovává. Dodělá se samo, stav uvidíš ve Studiu → Odeslané.'); return; }
    }
    m.ulozene = {};
    hlas('hotovo', 'Vyšlo na Instagramu.', odkaz);
    toast('Vyšlo na Instagramu');
  } catch (e) {
    hlas('chyba', (e && e.message) || 'Nepodařilo se to odeslat.');
  }
}
/** Posouvá zveřejnění po krocích, dokud nevyjde → odkaz; po 4 min null = dodělá ho spouštěč motoru. */
async function dotahni(id) {
  for (let od = Date.now(); Date.now() - od < 24e4;) {
    const x = ((await volej('studioKrok', { id, ted: true })).polozky || []).find((p) => p.id === id), plan = (x && x.plan) || {};
    if (plan.stav === 'hotovo') return plan.odkaz || '';
    if (plan.stav === 'chyba') throw new Error(plan.chyba || 'Instagram to nepřijal.');
    await new Promise((ok) => setTimeout(ok, 4000));
  }
  return null;
}

// ---------------------------------------------------------------- ovládání (posluchače jen na téhle části stránky)

function navesit(box) {
  new ResizeObserver(prizpusob).observe(box);
  box.addEventListener('click', (e) => {
    const nahled = e.target.closest('.pd-obrazky [data-pd-pole]');
    if (nahled) { pl.ukazPole(box.querySelector('.pl-editor [data-pd-cesta="' + nahled.dataset.pdPole + '"]')); return; }
    const b = e.target.closest('button');
    if (b) klik(b);
  });
  ['input', 'change'].forEach((typ) => box.addEventListener(typ, (e) => vstup(e.target, typ)));
}

function klik(b) {
  const x = b.dataset;
  if (x.pdFormat) { u.format[m.druh] = x.pdFormat; uloz(); prekresli(); }
  else if ('pdStahnout' in x) stahnout();
  else if ('pdTisk' in x) tiskni();
  else if (x.pdTyp) zmen((d) => { d.typ = x.pdTyp; }, true);
  else if (x.pdDoma) zmen((d) => { P.nastavCestu(d, x.pdDoma, x.pdHodnota === '1'); if (m.druh === 'zmena') d.misto = x.pdHodnota === '1' ? P.nastaveniPlakatu(nast()).misto.toUpperCase() : d.souper; }, true);
  else if (x.pdSmazat) zmen((d) => { const [kde, i] = x.pdSmazat.split('.'); d[kde].splice(Number(i), 1); }, true);
  else if (x.pdPridat) zmen((d) => { d[x.pdPridat].push(x.pdPridat === 'zapasy' ? { tym: '', souper: '', logo: '', doma: true, skore: '', strelci: '' } : { kat: '', rocniky: '', kdy: '', trener: '', tel: '' }); }, true);
  else if ('pdVratit' in x) {
    const vysledky = m.druh === 'vysledky', co = vysledky ? m.sobota : m.druh, zaloha = vysledky ? u.vysledky[co] : u[co];
    if (vysledky) delete u.vysledky[co]; else u[co] = null;
    m.verze++; uloz(); prekresli();
    toastAkce('Úpravy zahozené', 'Vrátit', () => { (vysledky ? u.vysledky : u)[co] = zaloha; m.verze++; uloz(); prekresli(); });
  } else if (x.pdNavrh) { const d = data(), k = klicPopisku(d), stary = u.popisky[k]; delete u.popisky[k]; m.navrh[m.druh] = Number(x.pdNavrh); m.cast.ig = ''; uloz(); prekresli();
    if (stary) toastAkce('Tvůj text nahradil návrh', 'Vrátit', () => { u.popisky[k] = stary; m.cast.ig = ''; uloz(); prekresli(); });
  } else if ('pdKopirovat' in x) kopiruj(textPopisku(data()), 'Popisek zkopírovaný');
  else if (x.pdOdeslat) odesli(x.pdOdeslat === 'ted');
}

function vstup(t, typ) {
  const x = t.dataset, hotovo = typ === 'change';
  if (x.pdCesta && (typ === 'input' || t.tagName === 'SELECT')) {
    const hodnota = VERZALKY.test(x.pdCesta) ? t.value.toUpperCase() : t.value;
    zmen((d) => {
      if (x.pdCesta === 'souper' && !d.doma && d.misto === d.souper) { // venku se hraje u soupeře
        d.misto = hodnota;
        m.box.querySelector('[data-pd-cesta="misto"]').value = hodnota;
      }
      const o = x.pdCesta.split('.').slice(0, -1).reduce((a, k) => a[k], d), byl = o.souper; // zápas, kterému pole patří
      P.nastavCestu(d, x.pdCesta, hodnota);
      if (/souper$/.test(x.pdCesta)) { // znak podle soupeře; znak předchozího klubu u nového nezůstane, ručně vybraný ano
        const z = P.znakSoupere(hodnota, nast()), v = m.box.querySelector('[data-pd-cesta="' + x.pdCesta.replace(/souper$/, 'logo') + '"]');
        if (z || o.logo === P.znakSoupere(byl, nast())) { o.logo = z; if (v) v.value = z; }
      }
      if (/\.tym$/.test(x.pdCesta)) ['skore', 'strelci'].forEach((k) => { m.box.querySelector('[data-pd-cesta="' + x.pdCesta.replace(/tym$/, k) + '"]').disabled = D.bezSkore(o); });
    });
  } else if ('pdPopisek' in x) { const d = data(); u.popisky[klicPopisku(d)] = { text: t.value, podklad: podkladPopisku(d) }; uloz(); prekresli(); }
  else if ('pdKdy' in x) m.kdy = t.value;
  else if (!hotovo) return;
  else if ('pdZapas' in x) { u.zmenaId = t.value; u.zmena = t.value ? null : D.zmenaZeZapasu(null, '', nast()); t.blur(); m.verze++; uloz(); prekresli(); }
  else if ('pdVikend' in x) { m.sobota = t.value; t.blur(); m.verze++; prekresli(); }
  else if ('pdTabulky' in x) { u.bezTabulky = !t.checked; uloz(); prekresli(); }
  else if ('pdPredbezne' in x) zmen((v) => { v.predbezne = t.checked; });
  else if (x.pdTym) { const n = Object.keys(P.nastaveniPlakatu(nast()).tymy), byly = Array.isArray(u.rozpis.tymy) ? u.rozpis.tymy : n; zmen((v) => { v.tymy = n.filter((k) => (k === x.pdTym ? t.checked : byly.indexOf(k) >= 0)); }); }
}
