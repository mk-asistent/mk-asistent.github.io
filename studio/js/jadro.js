// Studio – společný stav, spojení s motorem, obrázky a drobné prvky stránky. Stránky (prehled.js, zapas.js, sestava.js,
// editor.js, hotovo.js) si berou věci odsud; navzájem se volají jen přes `hooky`.

import { uloziste, esc } from '../../js/pomocne.js';
import { IKONY } from '../../js/ikony.js';
import { volej, ChybaApi } from '../../js/api.js';
import { znakSoupere } from '../../js/plakat.js';
import { MLADEZ } from '../../js/plakat_data.js';
import { kresli, nactiObrazek, ocistiZnak, vrstvaPantera, ROZMERY, pripravPohyb } from './kresli.js';
import { maPohyb, nactiSeznam } from './pohyb.js';
import * as U from './udaje.js';
import { pripravTabulku, hodnotyTabulky, ukazkovaTabulka } from './tabulka.js';
import { ulozFotku, nactiFotku, uklidFotky, uklidMedia, ulozZasilku, smazZasilku, nactiZasilky } from './pamet.js';

export { esc, uloziste };
export const VERZE_STUDIA = '1.0';
const K = { pripojeni: 'studio.pripojeni', data: 'studio.data', prubeh: 'studio.prubeh', sestavy: 'studio.sestavy', prace: 'studio.prace', vlastni: 'studio.vlastni', trener: 'studio.trener', tymy: 'studio.tymy', sady: 'studio.sady', oslavy: 'studio.oslavy', plan: 'studio.plan', videno: 'studio.videno' };

export const S = {
  data: uloziste.cti(K.data), sablony: [], zdroje: { dres: null, pantery: {} }, nas: null, ukazka: null,
  prubeh: uloziste.cti(K.prubeh) || {},   // {idZapasu: {nase, jejich, goly: [{min, jmeno}]}} – skóre z hřiště
  sestavy: uloziste.cti(K.sestavy) || {}, // {idZapasu: {zaklad, nahradnici, trener, rozestaveni, kdy, tym}}
  vlastni: uloziste.cti(K.vlastni) || [], // zápasy, které v rozlosování nejsou (příprava, turnaj)
  tymy: uloziste.cti(K.tymy) || {},       // {tým: {f: {id, x, y, zoom}, kdy}} – společná fotka týmu; kdy = verze na Disku, 0 = jen v zařízení
  sady: uloziste.cti(K.sady) || {},       // {idZapasu: sada} vybraná tady, dokud ji nemá i motor (pak je v S.data.sady)
  oslavy: uloziste.cti(K.oslavy) || {},   // {tým: {jméno: {vzor, oslava, cislo?}}} zadané tady, dokud je nemá i motor (pak jsou u hráčů v S.data)
  plan: uloziste.cti(K.plan),             // co se chystá (studioPlan): {ted, dily, jine, skupiny, jmena}
  prace: uloziste.cti(K.prace),           // rozdělaná věc: {druh, zapas, aktivni, strany: [{sablona, texty, fotky, panter, zapasy}], popisek}
  fronta: [],                             // co motor ještě nepotvrdil: [{kdo, vzniklo, otazka, data: žádost studioUlozit}]
  odesila: [],                            // co se právě ukládá na pozadí nebo se neuložilo (okno_vydani.js naPozadi)
  zapasId: '', fotky: new Map(), nacitam: false, chyba: '', chybaPlanu: '', oddil: ''
};
export const hooky = {};
export const $ = (sel, kde) => (kde || document).querySelector(sel);
export const $$ = (sel, kde) => Array.from((kde || document).querySelectorAll(sel));

// ---------------------------------------------------------------- spojení

/** Vlastní přístup do Studia (z odkazu) má přednost; v telefonu s Asistentem stačí připojení Asistenta. */
export const pripojeni = () => uloziste.cti(K.pripojeni) || uloziste.cti('asistent.pripojeni');
export const jePripojeno = () => { const p = pripojeni(); return !!(p && (p.demo || (p.url && p.klic))); };
export const jeDemo = () => !!(pripojeni() || {}).demo;
export const jeHost = () => !!uloziste.cti(K.pripojeni);
export const maAsistenta = () => !!uloziste.cti('asistent.pripojeni');
export const jeMichal = () => !!(S.data && S.data.kdo && S.data.kdo.michal);
/** Jméno, když to není ten, kdo se dívá (jinak ''). */
export const nekdoJiny = (jmeno) => (jmeno && jmeno !== ((S.data && S.data.kdo) || {}).jmeno ? jmeno : '');
/** Co naplánoval někdo jiný a tady je to vidět nejvýš den: true u nových klíčů. Poprvé nic nové není. */
export function noveOdJinych(klice) {
  const bylo = uloziste.cti(K.videno), ted = Date.now(), v = {};
  klice.forEach((k) => { v[k] = bylo ? (k in bylo ? bylo[k] : ted) : 0; });
  if (JSON.stringify(v) !== JSON.stringify(bylo)) uloziste.pis(K.videno, v);
  return (k) => ted - (v[k] || 0) < 864e5;
}
/** Co motor umí navíc (studioData → umi); starší motor nic z toho nehlásí. */
export const umi = (co) => ((S.data && S.data.umi) || []).indexOf(co) >= 0;
export const smiZverejnit = () => jeMichal() || !!(S.data && S.data.kdo && S.data.kdo.prava === 'zverejnit');

export function pripoj(p) { zapomenData(); uloziste.pis(K.pripojeni, p); }
export function odpoj() { uloziste.smaz(K.pripojeni); zapomenData(); uklidMedia(); }
function zapomenData() { S.data = S.plan = null; uloziste.smaz(K.data); uloziste.smaz(K.plan); uloziste.smaz(K.videno); }

export async function motor(akce, data) {
  try { return await volej(akce, data || {}, pripojeni()); } catch (e) {
    if (e.kod === 'klic') throw new ChybaApi('Přístup do Studia už neplatí. Požádej o nový odkaz.', 'klic');
    if (/^Neznámá akce/.test(e.message)) throw new ChybaApi('Zápasy z rozpisu a zveřejnění se zapnou s novou verzí motoru. Šablony, vlastní zápas a sdílení fungují už teď.', 'stary');
    throw e;
  }
}

/** Změněná část dat od motoru (položky, hráči, YouTube) – hned do stavu i do zařízení. */
let zapisu = 0; // kolikrát se mezitím něco zapsalo: čtení, které začalo dřív, nesmí vrátit starý stav
export function prevezmi(zmeny) {
  if (zmeny.polozky && !zmeny.kdo) zapisu++;
  S.data = Object.assign({}, S.data, zmeny);
  uloziste.pis(K.data, S.data);
  if (zmeny.polozky) srovnejFrontu();
}

// Fronta: zásilka se uloží do zařízení dřív, než odejde, a zmizí, až ji motor potvrdí (odpověď se může ztratit, i když ji přijal –
// pak se pozná podle otisku v seznamu odeslaných). Sama nikdy neodchází.
const kdoJsem = () => { const k = (S.data && S.data.kdo) || {}; return k.id || k.jmeno || ''; };
/** Jen zásilky přihlášeného člověka; cizí v zařízení počkají na svého. */
export const mojeFronta = () => S.fronta.filter((x) => x.kdo === kdoJsem());
export async function doFronty(x) {
  x.kdo = kdoJsem(); x.id = [x.data.druh, x.data.otisk, x.kdo].join('|');
  if (!x.data.zasilka) x.data.zasilka = Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, '0')).join(''); // podle něj motor pozná totéž i po ztracené odpovědi
  if (!(await ulozZasilku(x))) return false;
  S.fronta = S.fronta.filter((y) => y.id !== x.id).concat(x);
  return true;
}
/** Ze stránky zmizí hned; kdyby ji zařízení nesmazalo, příště ji vyřadí srovnejFrontu. */
export function zFronty(id) {
  S.fronta = S.fronta.filter((x) => x.id !== id);
  return smazZasilku(id);
}
function srovnejFrontu() {
  const l = (S.data && S.data.polozky) || [];
  mojeFronta().filter((x) => l.some((p) => U.jeOdeslana(x, p))).forEach((x) => zFronty(x.id));
}

/** Proč se nenačetla data (bez signálu, neplatný přístup) – nahoře na stránkách, které z nich žijí. */
export const chybaHtml = () => (!jePripojeno() ? '<p class="hlaska"><span>Studio jede bez připojení. Obrázky jdou dělat a sdílet, zápasy a hráči se nenačtou.</span><button class="tl tl--male" data-a="pripojit">Připojit</button></p>' : '') + (S.chyba ? '<p class="hlaska hlaska--pozor">' + IKONY.pozor + '<span>' + esc(S.chyba) + (S.data ? ' Ukazuju poslední načtená data.' : '') + '</span></p>' : '');
let nacteno = 0;
/** Data z motoru; `jenStara` = jen když jsou starší než půl minuty (návrat do okna). Plán přijde rovnou s nimi z mezipaměti motoru a na pozadí se ověří. */
export async function nactiData(jenStara) {
  if (!jePripojeno() || S.nacitam || (jenStara && Date.now() - nacteno < 3e4)) return;
  S.nacitam = true;
  const od = zapisu; let plan;
  try {
    const r = await motor('studioData', { plan: true });
    plan = r.plan; delete r.plan;
    if (od !== zapisu) { plan = null; r.polozky = S.data.polozky; }
    prevezmi(r); S.chyba = ''; nacteno = Date.now();
  } catch (e) { S.chyba = e.message; }
  S.nacitam = false;
  if (!S.chyba) { posliSady(); posliOslavy(); posliVlastni(); }
  if (plan) ulozPlan(plan);
  if (!S.chyba) nactiPlan();
  if (!S.zapasId || !zapas()) vyberZapas();
  await pripravZnaky();
  if (hooky.prekresli) hooky.prekresli();
}

/** Plán z odpovědi na zápis. */
export function prijmiPlan(plan) { zapisu++; ulozPlan(plan); }
function ulozPlan(plan) { S.plan = plan; S.chybaPlanu = ''; uloziste.pis(K.plan, plan); if (hooky.poPlanu) hooky.poPlanu(); }
let ctuPlan = null;
/** Co se chystá (díly, plakáty, skupiny účtů). Starší motor to neumí – stránka se pak ani nenabízí. Beze změny motor pošle jen „platí dál“. */
export function nactiPlan() {
  if (!umi('plan')) return Promise.resolve();
  if (!ctuPlan) {
    const od = zapisu;
    ctuPlan = motor('studioPlan', S.plan && S.plan.otisk ? { znam: S.plan.otisk } : {}).then((r) => { if (od !== zapisu) return true; if (r.beze_zmeny) S.chybaPlanu = ''; else ulozPlan(r); }, (e) => { S.chybaPlanu = e.message; })
      .then((znovu) => { ctuPlan = null; if (znovu) return nactiPlan(); if (hooky.prekresli) hooky.prekresli(); });
  }
  return ctuPlan;
}

// ---------------------------------------------------------------- zápas

export const zapasy = () => { const l = (S.data && S.data.zapasy) || []; return l.concat(S.vlastni.filter((x) => !l.some((z) => z.id === x.id))); };
let mladezni = null;
/** Do přehledu týdne a měsíce i mládež z rozlosování na plakát (js/plakat_data.js). */
export const zapasyVsech = () => zapasy().concat(mladezni || (mladezni = U.mladezZapasy(MLADEZ)));
export const zapas = () => zapasy().find((z) => z.id === S.zapasId) || null;
/** Bez dat (první spuštění na hřišti bez signálu) se dá kreslit dál – údaje se dopíší v editoru. */
export const zapasNeboPrazdny = (id) => zapasy().find((z) => z.id === (id || S.zapasId)) || { id: '', tym: 'A', zacatek: '', domaci: 'FK Agro Vnorovy', hoste: 'Soupeř', doma: true, misto: '', vysledek: '' };
export function vyberZapas(id) {
  const z = id ? { id } : U.vychoziZapas(zapasy(), Date.now());
  S.zapasId = z ? z.id : '';
}
export const prubeh = (id) => S.prubeh[id || S.zapasId] || null;
/** Výsledek z fotbal.cz, když je jiný než skóre zadané na hřišti. */
export const oficialniSkore = (z) => { const o = prubeh(z.id) && U.skoreZapasu(z), t = o && U.skoreZapasu(z, prubeh(z.id)); return o && o.join(':') !== t.join(':') ? o : null; };
/** Skóre z hřiště: změna se hned uloží do zařízení. Poprvé vyjde z výsledku, když už ho zápas má. */
export function zmenPrubeh(fn) {
  const z = zapas();
  if (!z) return;
  const sk = U.skoreZapasu(z, S.prubeh[z.id]) || [0, 0];
  const p = S.prubeh[z.id] || { nase: z.doma ? sk[0] : sk[1], jejich: z.doma ? sk[1] : sk[0], goly: U.hodnotyZapasu(z).strelci };
  fn(p);
  p.nase = Math.max(0, p.nase); p.jejich = Math.max(0, p.jejich); p.kdy = Date.now();
  S.prubeh[z.id] = p;
  uloziste.pis(K.prubeh, S.prubeh);
}
export function smazPrubeh() { delete S.prubeh[S.zapasId]; uloziste.pis(K.prubeh, S.prubeh); }
export const sestava = (id) => S.sestavy[id || S.zapasId] || null;
export function ulozSestavu(s) {
  const z = zapasNeboPrazdny();
  S.sestavy[z.id] = Object.assign({}, s, { kdy: Date.now(), tym: z.tym });
  // v zařízení stačí posledních dvacet
  Object.keys(S.sestavy).sort((a, b) => S.sestavy[b].kdy - S.sestavy[a].kdy).slice(20).forEach((k) => delete S.sestavy[k]);
  uloziste.pis(K.sestavy, S.sestavy);
}
/** Poslední uložená sestava téhož týmu z jiného zápasu. */
export function minulaSestava() {
  const z = zapasNeboPrazdny();
  return Object.keys(S.sestavy).filter((k) => k !== z.id && S.sestavy[k].tym === z.tym).map((k) => S.sestavy[k]).sort((a, b) => b.kdy - a.kdy)[0] || null;
}
export const hraci = (tym) => {
  const t = tym || zapasNeboPrazdny().tym, tady = S.oslavy[t] || {}, l = (((S.data && S.data.hraci) || {})[t] || []).map((h) => (tady[h.jmeno] ? Object.assign({}, h, tady[h.jmeno]) : h));
  return l.concat(Object.keys(tady).filter((j) => !l.some((h) => h.jmeno === j)).map((j) => Object.assign({ jmeno: j }, tady[j])));
};
/** Kdo jak slaví: uloží se hned do zařízení a odejde, jakmile to motor umí (i po návratu signálu). */
export function ulozOslavu(tym, jmeno, zmena) {
  S.oslavy[tym] = Object.assign({}, S.oslavy[tym], { [jmeno]: Object.assign({}, (S.oslavy[tym] || {})[jmeno], zmena) });
  uloziste.pis(K.oslavy, S.oslavy);
  return posliOslavy();
}
let posilamOslavy = false;
async function posliOslavy() {
  if (!umi('oslavy') || posilamOslavy) return;
  posilamOslavy = true;
  try {
    for (const tym of Object.keys(S.oslavy)) {
      const l = S.oslavy[tym];
      prevezmi(await motor('studioHraci', { tym, hraci: Object.keys(l).map((jmeno) => Object.assign({ jmeno }, l[jmeno])) }));
      if (S.oslavy[tym] === l) { delete S.oslavy[tym]; uloziste.pis(K.oslavy, S.oslavy); }
    }
  } catch (e) { /* zůstane v zařízení */ }
  posilamOslavy = false;
}
/** Zápas mimo rozlosování: hned do zařízení a pak do motoru, ať ho vidí všichni. Bez signálu odejde s dalším načtením. */
export function ulozVlastni(z) {
  S.vlastni = S.vlastni.filter((x) => x.id !== z.id).concat(z); uloziste.pis(K.vlastni, S.vlastni);
  if (S.data && S.data.zapasy) S.data.zapasy = S.data.zapasy.filter((x) => x.id !== z.id); // než ho motor potvrdí, platí verze odsud
  return posliVlastni();
}
function zapomenVlastni(id) { S.vlastni = S.vlastni.filter((x) => x.id !== id); uloziste.pis(K.vlastni, S.vlastni); }
export async function smazVlastni(id) {
  if (umi('zapasy') && ((S.data && S.data.zapasy) || []).some((z) => z.id === id)) prevezmi(await motor('studioZapas', { smazat: id }));
  zapomenVlastni(id);
}
let posilamVlastni = false;
async function posliVlastni() {
  if (!umi('zapasy') || posilamVlastni) return;
  posilamVlastni = true;
  for (const z of S.vlastni.filter((x) => /^v[0-9a-z]{4,20}$/.test(x.id))) {
    try { prevezmi(await motor('studioZapas', { zapas: z })); if (S.vlastni.indexOf(z) >= 0) zapomenVlastni(z.id); } catch (e) { break; }
  }
  posilamVlastni = false;
}
export const youtube = () => { const y = (S.data && S.data.youtube) || {}; return (y.zapasy || {})[S.zapasId] || y.vychozi || ''; };

/** Vzhled zápasu (sada šablon) – jeden pro celý zápas a pro všechny, kdo ho dělají. */
export const sadaPro = (z) => U.sadaZapasu(z, Object.assign({}, S.data && S.data.sady, S.sady), zapasy());
export const sadaTed = () => sadaPro(zapas() || { id: '' });
export function vyberSadu(id) { S.sady[S.zapasId] = id; uloziste.pis(K.sady, S.sady); return posliSady(); }
/** Bez signálu zůstane volba v zařízení a odejde s dalším načtením. Vlastní zápasy motor nezná. */
async function posliSady() {
  const zna = ((S.data && S.data.zapasy) || []).map((z) => z.id);
  for (const id of Object.keys(S.sady).filter((k) => zna.indexOf(k) >= 0)) {
    const sada = S.sady[id];
    try { prevezmi(await motor('studioSada', { zapas: id, sada })); } catch (e) { return; }
    if (S.sady[id] === sada) { delete S.sady[id]; uloziste.pis(K.sady, S.sady); }
  }
}

// ---------------------------------------------------------------- obrázky

const znaky = new Map(); // soubor → obrázek
export function znakPro(nazev) {
  if (/vnorov/i.test(nazev || '')) return S.nas;
  const f = nazev && znakSoupere(nazev);
  return (f && znaky.get(f)) || null;
}
async function nactiZnak(nazev) {
  if (!nazev || /vnorov/i.test(nazev)) return;
  const f = znakSoupere(nazev);
  if (!f || znaky.has(f)) return;
  const maly = 'znaky/' + f.replace(/\.\w+$/, '.webp'); // pětkrát menší soubor, na obrázek bohatě stačí; původní jen když malý ještě není
  try { znaky.set(f, ocistiZnak(await nactiObrazek(maly).catch(() => nactiObrazek('../plakat/znaky/' + f)))); } catch (e) { /* bez znaku se nakreslí kroužek se zkratkou */ }
}
/** Znaky vybraného zápasu, celého jeho víkendu, nejbližších zápasů, přehledů a jmen, která obsluha přepsala. */
export async function pripravZnaky(jmena) {
  const z = zapas(), vse = (jmena || []).slice();
  if (z) { vse.push(z.domaci, z.hoste); U.zapasyVikendu(zapasy(), z).forEach((x) => vse.push(x.souper)); }
  U.nejblizsiZapasy(zapasy(), Date.now()).forEach((x) => vse.push(x.domaci, x.hoste));
  [{ obdobi: null }].concat((S.prace && S.prace.strany.filter((s) => s.sablona === 'prehled')) || []).forEach((s) => (s.zapasy || prehledStrany(s).zapasy).forEach((x) => vse.push(x.souper)));
  ((S.prace && S.prace.strany) || []).filter((s) => jeTabulka(sablona(s.sablona))).forEach((s) => { const t = tabulkaStrany(s, S.prace.zapas); if (t) S.data.tabulky[t.tym].forEach((r) => vse.push(r.klub)); });
  await Promise.all([...new Set(vse)].map(nactiZnak).concat(tymovaZeZarizeni()));
  srovnejTymovou();
}

/** Šablony a seznam pantera stačí k vykreslení stránky; obrázky a písmo se donačtou (`zdrojeHotove`) a náhledy se kreslí až s nimi. */
export let zdrojeHotove = Promise.resolve();
export async function nactiZdroje() {
  const json = (u) => fetch(u).then((r) => { if (!r.ok) throw new Error('Nenačetlo se ' + u); return r.json(); });
  const [sablony, pozy] = await Promise.all([json('sablony.json'), json('pantery/pantery.json')]);
  Object.assign(S, { sablony, zdroje: { dres: null, pantery: pozy } });
  nactiSeznam(); // které pózy se umí hýbat
  zdrojeHotove = Promise.all([nactiObrazek('obr/dres.webp'), nactiObrazek('obr/znak.webp'), nactiObrazek('obr/ukazka.webp'), nactiPismo()].concat(
    Object.keys(pozy).filter((p) => !pozy[p].oslava && !pozy[p].pozdeji).map((p) => nactiObrazek('pantery/male/' + p + '.webp').then((img) => { if (!velkaPoza(p)) Object.assign(pozy[p], { img, maly: true }); }, () => nactiPozu(p))))) // do dlaždic stačí malý panter, velkého si vezme až editor; oslavy a pózy zpoza dlaždice až když jsou potřeba
    .then(([dres, nas, ukazka]) => { S.zdroje.dres = dres; Object.assign(S, { nas, ukazka }); hotove = true; });
}
let hotove = false; // obrázky i písmo jsou v paměti, může se kreslit

/** Velkou pózu načte až při prvním použití. → true, když se právě teď načetla (je co překreslit). */
export async function nactiPozu(id) {
  const m = id && S.zdroje.pantery[id];
  if (!m || velkaPoza(id)) return false;
  if (!m.nacita) m.nacita = nactiObrazek('pantery/' + id + '.webp').then((img) => { m.img = img; m.maly = false; }, () => { m.nacita = null; });
  await m.nacita;
  return velkaPoza(id);
}

export const velkaPoza = (id) => { const m = S.zdroje.pantery[id]; return !!(m && m.img && !m.maly); };

/** V den zápasu velké pózy šablon a oslavy jeho hráčů do zařízení, ať jde gól složit i na hřišti bez signálu. Jednou stažené už zůstanou. */
export async function oslavyDopredu() {
  const ted = Date.now(), dnes = zapasyVsech().filter((z) => U.cas(z) > ted - 3 * 36e5 && U.cas(z) < ted + 24 * 36e5).map((z) => z.tym);
  if (!dnes.length || (navigator.connection || {}).saveData) return;
  const pozy = S.zdroje.pantery, zaklad = Object.keys(pozy).filter((p) => !pozy[p].oslava && !pozy[p].pozdeji);
  for (const id of new Set(zaklad.concat(dnes.flatMap((t) => hraci(t)).map((h) => h.oslava)))) if (id && pozy[id]) await fetch('pantery/' + id + '.webp').catch(() => null);
}

const REZY = ['600 40px', '700 40px', '800 40px', 'italic 700 40px', 'italic 800 40px'].map((f) => f + ' "Barlow Condensed"'), ZNAKY = 'ĚŠČŘŽÝÁÍÉÚŮĎŤŇabc0123';
/** Písmo pro plátno: → true, když jsou všechny řezy i s háčky načtené. Kreslit jde i bez něj, ven takový obrázek nesmí (hotovo.js). */
export function nactiPismo() {
  return Promise.race([Promise.all(REZY.map((f) => document.fonts.load(f, ZNAKY))).then((l) => l.every((r) => r.length > 0)), new Promise((ok) => setTimeout(ok, 6000, false))]).catch(() => false);
}

const MAX_FOTKY = 2400;
/** Fotka z telefonu → plátno nejvýš 2 400 px, uložené i v zařízení. Vrací {id, x, y, zoom}. */
export async function pridejFotku(soubor) {
  const url = URL.createObjectURL(soubor);
  try {
    return pridejObrazek(await nactiObrazek(url).catch(() => { throw new Error('Tuhle fotku telefon neumí otevřít. Zkus jinou (JPG nebo PNG).'); }));
  } finally { URL.revokeObjectURL(url); }
}
const zapisy = new Map(); // fotky, které se teď ukládají do zařízení: id → Promise<true | false>
function pridejObrazek(img) {
  const c = naPlatno(img), id = 'f' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  S.fotky.set(id, c);
  zapisy.set(id, new Promise((ok) => c.toBlob((b) => ok(b ? ulozFotku(id, b) : false), 'image/jpeg', 0.92)));
  return { id, x: 0, y: 0, zoom: 1 };
}
function naPlatno(img, max) {
  const w = img.naturalWidth || img.width, h = img.naturalHeight || img.height, k = Math.min(1, (max || MAX_FOTKY) / Math.max(w, h)), c = document.createElement('canvas');
  c.width = Math.round(w * k); c.height = Math.round(h * k);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return c;
}
async function zeZarizeni(id) {
  const b = await nactiFotku(id);
  if (!b) return;
  const url = URL.createObjectURL(b);
  try { S.fotky.set(id, await nactiObrazek(url)); } catch (e) { /* poškozená se vynechá */ } finally { URL.revokeObjectURL(url); }
}
/** Fotka z rozdělaného obrázku, který přišel z motoru: do paměti i do zařízení pod stejným id. */
export async function vlozFotku(id, dataUrl) {
  if (!S.fotky.has(id)) await zeZarizeni(id);
  if (S.fotky.has(id)) return;
  const c = naPlatno(await nactiObrazek(dataUrl));
  S.fotky.set(id, c);
  c.toBlob((b) => b && ulozFotku(id, b), 'image/jpeg', 0.92);
}
/** Zmenšené JPEG všech fotek práce: { id: data URL } – jdou s obrázkem do motoru, ať ho jde později opravit i na jiném zařízení. */
export function fotkyProMotor(p, max, kvalita) {
  const ven = {};
  p.strany.forEach((s) => (s.fotky || []).filter((f) => f && S.fotky.get(f.id)).forEach((f) => { ven[f.id] = naPlatno(S.fotky.get(f.id), max).toDataURL('image/jpeg', kvalita); }));
  return ven;
}
/** Rozdělaný obrázek i se skóre, sestavou a fotkami jako text – jde s ním do motoru, ať ho jde kdykoli otevřít a opravit. Když je moc
 *  velký, zmenší fotky; '' = nevejde se ani tak (obrázek vyjde, jen pak nepůjde upravit). */
export function zabalPraci(p) {
  const z = zapasNeboPrazdny(p.zapas), cista = Object.assign({}, p);
  ['nahrazuje', 'zasilka'].forEach((k) => delete cista[k]);
  for (const [max, kvalita] of [[1920, 0.86], [1280, 0.78]]) {
    const t = JSON.stringify({ v: 1, prace: cista, prubeh: prubeh(z.id), sestava: sestava(z.id), zapas: z.vlastni ? z : null, fotky: fotkyProMotor(p, max, kvalita) });
    if (t.length < 11.5e6) return t;
  }
  return '';
}
/** Zabalený obrázek zpátky mezi rozdělané; `navic` = { nahrazuje?, zasilka?, kam, ucty, spolu, kdy }. Novější skóre a sestava z tohohle zařízení zůstanou. */
export async function rozbalPraci(text, navic) {
  const b = JSON.parse(text), p = b.prace;
  if (!p || !Array.isArray(p.strany) || !p.strany.length || !p.strany.every((s) => sablona(s.sablona))) throw new Error('Tenhle obrázek už otevřít nejde. Vytvoř ho znovu ze šablony.');
  for (const id of Object.keys(b.fotky || {})) await vlozFotku(id, b.fotky[id]);
  if (b.zapas && !zapasy().some((z) => z.id === b.zapas.id)) { S.vlastni.push(b.zapas); uloziste.pis(K.vlastni, S.vlastni); }
  const novejsi = (kam, x) => x && p.zapas && !((kam[p.zapas] || {}).kdy >= (x.kdy || 0));
  if (novejsi(S.prubeh, b.prubeh)) { S.prubeh[p.zapas] = b.prubeh; uloziste.pis(K.prubeh, S.prubeh); }
  if (novejsi(S.sestavy, b.sestava)) { S.sestavy[p.zapas] = b.sestava; uloziste.pis(K.sestavy, S.sestavy); }
  S.prace = Object.assign(p, { aktivni: 0 }, navic);
  if (p.zapas) vyberZapas(p.zapas);
  ulozPraci();
}
/** Odeslaný obrázek má jiné skóre, než jaké platí teď (oprava na hřišti nebo fotbal.cz): → platné „3:1“, jinak ''. */
export function jineSkore(p) {
  const z = p.zapas && zapasy().find((x) => x.id === p.zapas), sk = z && p.skore && U.skoreZapasu(z, S.prubeh[z.id]);
  return sk && sk.join(':') !== p.skore ? sk.join(':') : '';
}
const fotkyPrace = () => (S.prace ? S.prace.strany.flatMap((s) => (s.fotky || []).filter(Boolean).map((f) => f.id)) : []);
/** Po startu: fotky rozdělané práce zpátky do paměti, ostatní pryč. */
export async function obnovFotky() {
  const ids = [...new Set(fotkyPrace())];
  await Promise.all(ids.map(zeZarizeni));
  S.fronta = await nactiZasilky(); srovnejFrontu();
  uklidFotky(ids.concat(Object.values(S.tymy).map((t) => t.f.id)));
}

// ---------------------------------------------------------------- společná fotka týmu

export const klicTymu = (zapasId) => { const z = zapasId ? zapasNeboPrazdny(zapasId) : zapas(); return z ? U.klicTymu(z.tym) : ''; }; // bez zápasu tým neznáme
/** Šablona se společnou fotkou ji dostane sama, když ji tým vybraného zápasu má. Odebranou fotku (`bezFotky`) nevrací. */
export function sFotkouTymu(st, zapasId) {
  const t = S.tymy[klicTymu(zapasId)];
  if (t && (sablona(st.sablona) || {}).fotkaTymu && !st.fotky[0] && !st.bezFotky) st.fotky[0] = Object.assign({}, t.f);
  return st;
}
async function tymovaZeZarizeni() {
  const k = klicTymu(), t = S.tymy[k];
  if (!t || S.fotky.has(t.f.id)) return;
  await zeZarizeni(t.f.id);
  if (!S.fotky.has(t.f.id)) { delete S.tymy[k]; uloziste.pis(K.tymy, S.tymy); } // zařízení ji mezitím smazalo – stáhne se znovu
}
/** → true, když je fotka i na Disku (uvidí ji ostatní); false = zatím jen v zařízení. */
export async function ulozTymovou(f) {
  const k = klicTymu();
  if (!k) throw new Error('Nejdřív vyber zápas, ať vím, kterého týmu fotka je.');
  if ((await zapisy.get(f.id)) === false) throw new Error('Fotka se do telefonu neuložila, asi v něm není místo.');
  const t = S.tymy[k];
  S.tymy[k] = { f: Object.assign({}, f), kdy: t && t.f.id === f.id ? t.kdy : 0, od: Date.now() };
  uloziste.pis(K.tymy, S.tymy);
  await srovnejTymovou();
  return !!(S.tymy[k] && S.tymy[k].kdy);
}
let srovnavam = false;
/** Fotku uloženou tady pošle na Disk, novější z Disku (od druhého člověka) stáhne. Starý motor `tymy` nemá – zůstává v zařízení. */
async function srovnejTymovou() {
  const k = klicTymu(), t = S.tymy[k], naDisku = S.data && S.data.tymy;
  if (!k || !naDisku || srovnavam || (t ? t.kdy && (naDisku[k] || t.kdy) === t.kdy : !naDisku[k])) return;
  srovnavam = true;
  try {
    if (t && !t.kdy && !(naDisku[k] > t.od)) { // novější z Disku vyhrává
      prevezmi(await motor('studioFotkaTymuUlozit', { tym: k, obrazek: naPlatno(S.fotky.get(t.f.id)).toDataURL('image/jpeg', 0.9) }));
      t.kdy = S.data.tymy[k];
    } else {
      const r = await motor('studioFotkaTymu', { tym: k }), img = await nactiObrazek(r.obrazek);
      if (S.tymy[k] !== t) { srovnavam = false; return srovnejTymovou(); } // mezitím si tu člověk uložil jinou
      S.tymy[k] = { f: pridejObrazek(img), kdy: naDisku[k] };
      if (S.prace && S.prace.zapas === S.zapasId) { S.prace.strany.forEach((s) => sFotkouTymu(s)); ulozPraci(); }
      if (hooky.prekresli) hooky.prekresli();
    }
    uloziste.pis(K.tymy, S.tymy);
  } catch (e) { /* bez signálu: zkusí se při příštím načtení */ }
  srovnavam = false;
}

// ---------------------------------------------------------------- rozdělaná práce a kreslení

export const sablona = (id) => S.sablony.find((s) => s.id === id);
export const format = (druh) => (druh === 'pribeh' ? 'pribeh' : 'prispevek');
/** Bez `zapasId` pro vybraný zápas. */
export const novaStrana = (id, zapasId) => sFotkouTymu({ sablona: id, texty: {}, fotky: [], panter: {} }, zapasId);
let casovac = 0;
export function ulozPraci() { clearTimeout(casovac); casovac = setTimeout(() => (S.prace ? uloziste.pis(K.prace, S.prace) : uloziste.smaz(K.prace)), 250); }

/** Co ukazuje šablona Co nás čeká: `obdobi` strany = { typ, od, tym }, bez něj nejbližší týden s nějakým zápasem. */
export const prehledStrany = (st) => U.prehledZapasu(zapasyVsech(), st.obdobi, Date.now(), S.prubeh);

const mistoPantera = (u) => ({ dx: (u || {}).dx || 0, dy: (u || {}).dy || 0, vel: (u || {}).vel || 1 });
/**
 * Strana v daném formátu: kde je fotka a panter, se u příběhu a příspěvku ladí zvlášť (`jinde`). Co ještě laděné není, má výchozí místo.
 * `st.format` = formát, pro který platí `fotky` a `panter` strany.
 */
export function proFormat(st, druh) {
  const f = format(druh);
  if (!st.format) return Object.assign(st, { format: f });
  if (st.format === f) return st;
  const j = (st.jinde || {})[f] || {}, fotky = (st.fotky || []).map((x, i) => { const s = (j.fotky || [])[i]; return x && Object.assign({}, x, s && s.id === x.id ? s : { x: 0, y: 0, zoom: 1 }); });
  return Object.assign({}, st, { format: f, fotky, panter: Object.assign({}, st.panter, j.panter || { dx: 0, dy: 0 }),
    jinde: Object.assign({}, st.jinde, { [st.format]: { fotky: (st.fotky || []).map((x) => x && { id: x.id, x: x.x, y: x.y, zoom: x.zoom, cela: x.cela }), panter: mistoPantera(st.panter) } }) });
}

/** Tabulka soutěže na straně: vybraný tým, jinak tým zápasu, jinak áčko. null = tabulku tohohle týmu Studio nemá. */
export const maTabulky = () => Object.keys((S.data && S.data.tabulky) || {}).filter((t) => S.data.tabulky[t] && S.data.tabulky[t].length);
export function tabulkaStrany(st, zapasId) {
  const ma = maTabulky(), t = [st.tym, zapasNeboPrazdny(zapasId).tym, 'A'].concat(ma).find((x) => ma.indexOf(x) >= 0);
  if (!t) return null;
  const z = zapasy().find((x) => x.tym === t && x.soutez && !x.vlastni), r = pripravTabulku(S.data.tabulky[t], t, { nazevTymu: U.TYMY[t] || t, soutez: z && z.soutez, kdy: S.data.tabulkyKdy });
  r.radky.forEach((x) => { x.znak = x.my ? S.nas : znakPro(x.klub); });
  return r;
}
export const jeTabulka = (s) => /^tabulka_/.test((s || {}).id || '');

/** Všechny hodnoty jedné strany: zápas, skóre, sestava, přepsané texty, fotky a znaky. */
export function hodnotyStrany(st, zapasId) {
  const z = zapasNeboPrazdny(zapasId), h = U.hodnotyZapasu(z, S.prubeh[z.id], S.sestavy[z.id]), s = sablona(st.sablona) || {};
  if (!h.trener) h.trener = (uloziste.cti(K.trener) || {})[z.tym] || '';
  if (!h.rozestaveni) delete h.rozestaveni; // platí výchozí ze šablony
  const pr = s.id === 'prehled' && prehledStrany(st);
  if (s.skupina === 'vikend') h.datum = pr ? pr.datum : U.datumVikendu(z);
  if (pr) h.nadpis = pr.nadpis;
  if (jeTabulka(s)) { const t = tabulkaStrany(st, zapasId); if (t) Object.assign(h, hodnotyTabulky(t)); }
  // prázdný vlastní text šablony (nadpis, místo pozvánky) nechá platit výchozí; údaje zápasu mají přednost jen když jsou
  if (s.vychozi && s.vychozi.misto && s.skupina === 'klub') { delete h.misto; h.datum = h.cas = h.den = ''; }
  if (U.maPole(s, 'jmeno') && s.skupina !== 'hrac') h.cislo = '';
  Object.keys(st.texty || {}).forEach((k) => { h[k] = st.texty[k]; });
  h.zapasy = (st.zapasy || (pr ? pr.zapasy : U.zapasyVikendu(zapasy(), z, S.prubeh))).map((x) => Object.assign({ znak: znakPro(x.souper) }, x));
  h.fotky = [0, 1].map((i) => { const f = (st.fotky || [])[i], img = f && S.fotky.get(f.id); return img ? Object.assign({}, f, { img }) : null; });
  const u = st.panter || {}, kdo = panterPro(s, h), hrac = kdo && hraci(z.tym).find((x) => x.jmeno === kdo), vS = kdo && h.zaklad.concat(h.nahradnici).find((x) => x.jmeno === kdo);
  h.panter = Object.assign({}, u, { poza: u.poza || (hrac && hrac.oslava) || '', cislo: u.bezCisla ? '' : (vS && vS.cislo) || (hrac && hrac.cislo) || '' }, U.smiPanter(s, z, S.prubeh[z.id], Date.now()) ? null : { skryt: true });
  h.znaky = { nas: S.nas, souper: znakPro(h.souper), domaci: znakPro(h.domaci), hoste: znakPro(h.hoste) };
  return h;
}
/** Čí oslavu panter předvádí: střelec posledního gólu, u hráče zápasu on sám. */
const panterPro = (s, h) => (s.skupina === 'gol' ? h.strelec : s.skupina === 'hrac' ? h.jmeno : '') || '';
/** Póza, která se na straně opravdu kreslí ('' = panter na ní není). */
export function pozaStrany(st, druh, zapasId) {
  const vse = hodnotyStrany(st, zapasId), h = vse.panter, v = vrstvaPantera(sablona(st.sablona) || {}, format(druh), h, vse);
  return !v || h.skryt ? '' : (S.zdroje.pantery[h.poza] && h.poza) || v.poza;
}
export const kresliStranu = (platno, st, druh, volby, zapasId) => kresli(platno, sablona(st.sablona), format(druh), hodnotyStrany(proFormat(st, druh), zapasId), S.zdroje, volby);

/** Strana připravená na pohyb pantera: { kresli(ctx, cas), zahod() }. */
export const pohybStrany = (st, druh, volby, zapasId) => pripravPohyb(sablona(st.sablona), format(druh), hodnotyStrany(proFormat(st, druh), zapasId), S.zdroje, volby);
/** Má se strana hýbat? Jde jen jeden obrázek na výšku s pózou, která pohyb má. */
export const jeAnimace = (p) => { const s = p.strany[0], t = sablona(s.sablona) || {}; return p.strany.length === 1 && p.druh !== 'karusel' && !!(s.panter || {}).pohyb && !!t.pribeh && maPohyb(pozaStrany(s, 'pribeh', p.zapas)); };

const UKAZKA_SKORE = { konec: [2, 1], konec_remiza: [1, 1], konec_prohra: [1, 2], gol: [1, 0], inkasovali: [0, 1] }; // naše góly první
const velke = document.createElement('canvas');
/** Malý náhled šablony: kreslí se v plné velikosti do společného plátna a zmenší se. Místo chybějící fotky ukázkové hřiště. */
export function kresliNahled(cil, st, druh, zapasId, sUkazkou) {
  const s = sablona(st.sablona), f = format(druh);
  if (!s || !s[f]) return;
  const h = hodnotyStrany(st.format ? proFormat(st, druh) : st, zapasId);
  if (sUkazkou) {
    if (jeTabulka(s) && !h.tabulka) Object.assign(h, hodnotyTabulky(ukazkovaTabulka()));
    h.fotky = h.fotky.map((x) => x || { img: S.ukazka });
    if (!h.zaklad.length) h.zaklad = UKAZKA_HRACU.slice(0, 11);
    if (!h.nahradnici.length) h.nahradnici = UKAZKA_HRACU.slice(11);
    if (!h.zapasy.length) h.zapasy = [{ tym: 'A tým', souper: h.souper, doma: true, den: h.den, cas: h.cas, skore: h.skore, znak: h.znaky.souper }];
    if (!h.jmeno) h.jmeno = 'Jméno Příjmení';
    // bez zadaného skóre ukázkové, které k šabloně sedí (výhra není 0:0)
    const z = zapasNeboPrazdny(zapasId), vz = !U.skoreZapasu(z, S.prubeh[z.id]) && (UKAZKA_SKORE[s.id] || UKAZKA_SKORE[s.skupina]);
    if (vz) { [h.goly_domaci, h.goly_hoste] = z.doma ? vz : [vz[1], vz[0]]; h.skore = h.goly_domaci + ':' + h.goly_hoste; }
  }
  const poza = (S.zdroje.pantery[h.panter.poza] || {}).img ? 1 : 0, klic = f + poza + s.id + JSON.stringify(h, (k, x) => (x instanceof Element ? x.src || x.width + 'x' + x.height : x)), mam = kreslene.get(klic);
  if (!mam && jenPamet) return;
  const [W, H] = ROZMERY[f], c = mam || document.createElement('canvas');
  if (!mam) {
    kresli(velke, s, f, h, S.zdroje, {});
    c.width = 300; c.height = Math.round(300 * H / W);
    const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(velke, 0, 0, c.width, c.height);
  }
  kreslene.delete(klic); kreslene.set(klic, c); // naposledy použité na konec
  if (kreslene.size > MAX_KRESLENYCH) kreslene.delete(kreslene.keys().next().value);
  cil.width = c.width; cil.height = c.height; cil.getContext('2d').drawImage(c, 0, 0); cil.dataset.hotovo = '1';
}
const kreslene = new Map(), MAX_KRESLENYCH = 60; // hotové malé náhledy: po novém vykreslení stránky jsou vidět hned, nekreslí se znovu
let jenPamet = false;
const UKAZKA_HRACU = Array.from({ length: 16 }, (_, i) => ({ jmeno: 'Hráč ' + (i + 1), cislo: i + 1, brankar: i === 0 }));

/** Náhledy se kreslí postupně, jak se objevují na obrazovce, ať stránka reaguje hned. */
let fronta = [], bezi = false;
const pozorovatel = new IntersectionObserver((l) => l.forEach((e) => { if (e.isIntersecting) { pozorovatel.unobserve(e.target); fronta.push(e.target); dalsi(); } }), { rootMargin: '300px' });
function dalsi() {
  if (bezi) return;
  const c = fronta.shift();
  if (!c) return;
  bezi = true;
  setTimeout(() => { if (c.isConnected && c._kresli) { try { c._kresli(); } catch (e) { console.error(e); } } bezi = false; dalsi(); }, 0);
}
export function nahledy(kde, fn) {
  $$('canvas[data-nahled]', kde).forEach((c) => {
    if (hotove) { jenPamet = true; try { fn(c); } finally { jenPamet = false; } if (c.dataset.hotovo) return; }
    c._kresli = () => fn(c);
    zdrojeHotove.then(() => pozorovatel.observe(c), () => null);
  });
}

// ---------------------------------------------------------------- drobnosti stránky

// Otevřené okno (<dialog>) leží nad celou stránkou, i nad hláškou – ta se proto stěhuje do toho, které je navrchu, a po zavření zpátky.
const hlaskaNavrch = () => { const t = $('#toast'), kam = Array.from(document.querySelectorAll('dialog[open]')).pop() || document.body; if (t.parentNode !== kam) kam.appendChild(t); return t; };
/** Zavřené okno pryč ze stránky; hláška, která v něm zrovna je, zůstane vidět. */
export const uklidOkno = (d) => d.addEventListener('close', () => { if (d.contains($('#toast'))) hlaskaNavrch(); d.remove(); });
let casToastu = 0;
export function toast(text, chyba) {
  const t = hlaskaNavrch(), vv = window.visualViewport;
  t.style.setProperty('--toast-y', (vv ? vv.offsetTop : 0) + 'px'); // s klávesnicí na iPhonu je vidět jen část okna
  t.textContent = text; t.className = 'toast je' + (chyba ? ' toast--chyba' : '');
  clearTimeout(casToastu); casToastu = setTimeout(() => { t.className = 'toast'; }, chyba ? 6000 : 3000);
}
export async function kopiruj(text, co) {
  try { await navigator.clipboard.writeText(text); toast(co + ' zkopírován'); return true; } catch (e) { toast('Zkopírovat se nepodařilo. Podrž text a zvol Kopírovat.', true); return false; }
}
/** Okno zespodu (telefon) / uprostřed (PC). `akce(el, udalost)` dostane každé klepnutí na [data-a]. */
export function okno(html, akce, trida) {
  const d = document.createElement('dialog');
  d.className = 'okno ' + (trida || ''); d.innerHTML = '<div class="okno__obal"><button class="kulate okno__zavrit" data-zavrit aria-label="Zavřít">×</button>' + html + '</div>';
  d.addEventListener('click', (e) => {
    if (e.target === d || e.target.closest('[data-zavrit]')) { d.close(); return; }
    const el = e.target.closest('[data-a]');
    if (el && akce) akce(el, e);
  });
  uklidOkno(d);
  document.body.appendChild(d); d.showModal();
  return d;
}
export const ulozTrenera = (jmeno) => uloziste.pis(K.trener, Object.assign(uloziste.cti(K.trener) || {}, { [zapasNeboPrazdny().tym]: jmeno }));
export function prejdi(kam) { if (location.hash === '#/' + kam) { if (hooky.prekresli) hooky.prekresli(); } else location.hash = '#/' + kam; }
