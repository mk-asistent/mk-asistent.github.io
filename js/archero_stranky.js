// Archero → stránky témat (2. 1. 2027, Michal: „když kliknu na danou věc, chci to mít normálně jako jednu stránku“).
// Jedno téma = jedna stránka #archero/<id>, oddíl #archero/<id>/<oddil>. Čisté funkce data → model stránky, bez HTML;
// zobrazuje js/archero.js, prohledává js/archero_hledat.js. Každý text je napsaný jen jednou: kde se hodí i jinde, vloží se odkazem.
//   karta   { id, skupina, ikona, nazev, co, kratce, bloky, obrazky?, zdroj?, slot? (klíč v CIL.postava.sloty), cilStranka? (id) }
//   bloky   { kapitola } začne skupinu oddílů · { nadpis, id?, podrobne? } začne oddíl · { vic, id?, s?, bloky } = podrobný oddíl
//           { vloz: [id stránky, id oddílu], nadpis? } = oddíl odjinud · { ukoly: true } = úkoly k tématu · { odkaz } = souvisí (dole)
//           { vyroba: … } = výroba kusu výbavy obrázkem (js/archero_vyroba.js)
//           { kroky: […] } = číslovaný postup · { utoky: [[název, jak ho poznáš, co udělat]] } = útoky bosse
//           ostatní bloky patří do posledního oddílu, před prvním oddílem do úvodu pod krátkou odpověď

import { DATA } from './archero_data.js';
import { CIL } from './archero_cil_data.js';
import { BOSSOVE } from './archero_boss_data.js';
import { FRONTY } from './archero_ukoly_data.js';
import { textyVyroby } from './archero_vyroba.js';

export const ZALOZKA = { 'Postava': 'postava', 'Výbava': 'postava', 'Jak hrát': 'postava', 'Bossové': 'postava', 'Skilly': 'postava', 'Farmení': 'farma', 'Nákupy': 'zasoby', 'Slovníky': 'zasoby' };
/** Stará id, která můžou být v oblíbených nebo v uložených odkazech. */
const STARE = { athena_hra: 'trident', systemy: 'sigily' };

export const slug = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48).replace(/-+$/, '');
const SIROKE = ['stage', 'tiery', 'tierKarty', 'eventy', 'eventyMimo', 'postava', 'bossove'];

const KARTY = new Map(DATA.poradna.concat(BOSSOVE).map((k) => [k.id, k]));
const pary = (x) => [['Teď', x.ted], ['Cíl', x.cil && (x.cil.n || x.cil)], ['Další krok', x.krok], ['Chybí', x.chybi], ['Nech si', x.nech], ['Můžeš spotřebovat', x.krmivo]].filter((p) => p[1]);

/** Karta skillu složená z tier listu a dvojic na stránce Skilly. */
function kartaSkillu(id) {
  const s = (DATA.skilly || {})[id]; if (!s) return null;
  const B = KARTY.get('skilly').bloky, vse = B.flatMap((b) => b.bloky || [b]);
  const tier = vse.flatMap((b) => b.tiery || []).find((t) => t.s.includes(id)), kombo = vse.flatMap((b) => b.kombo || []).filter((k) => k.s.includes(id));
  const rady = vse.filter((b) => b.rada && b.rada.includes(id));
  const jistota = { o: 'Anglický název je z roku 2023, ve hře ještě neověřený.', w: 'Anglický název je podle názvu obrázku na wiki, ve hře ještě neověřený.', p: 'Anglický název jsem nenašel. Poznáš ho podle ikony, pošli snímek a doplním ho.' }[s[1]];
  const bloky = [{ nadpis: 'Jak moc ho chtít', id: 'proc' }, s[3]].concat(tier ? [{ pary: [['Tier', tier.t], ['Co to znamená', tier.popis]] }] : [], jistota ? [{ pozor: jistota }] : []);
  const sedi = kombo.filter((k) => !k.ne), nesedi = kombo.filter((k) => k.ne);
  if (sedi.length) bloky.push({ nadpis: 'K čemu sedí', id: 'sedi' }, { kombo: sedi });
  if (nesedi.length) bloky.push({ nadpis: 'Co k němu nebrat', id: 'nesedi' }, { kombo: nesedi });
  if (rady.length) bloky.push({ nadpis: 'Kdy ho brát přednostně', id: 'poradi' }, ...rady);
  return { id: 'skill-' + id, skupina: 'Skilly', ikona: 'sk_' + id, nazev: s[0], co: s[2], kratce: s[2], bloky: bloky.concat({ odkaz: [['skilly', 'Všechny skilly'], ['trident/skilly', 'Skilly k Tridentu']] }) };
}
const SEKCE = {
  kniha: () => ({ id: 'kniha', skupina: 'Slovníky', ikona: 'i_book', nazev: 'Kniha znalostí', co: 'Jak fungují systémy hry', kratce: DATA.knihaUvod, bloky: DATA.kniha.flatMap((k) => [{ nadpis: k.nazev, id: k.id }, k.kratce].concat(k.body || [])) }),
  zdroje: () => ({ id: 'zdroje', skupina: 'Slovníky', ikona: 'x_oracle', nazev: 'Zdroje', co: 'Weby, videa a lidé, ze kterých to je', bloky: DATA.zdroje.flatMap((s) => [{ nadpis: s.skupina, id: s.id }, { zdroje: s.polozky }]) })
};
export const SKUPINA_SEKCI = ['kniha', 'zdroje'];

/** Úkoly, které patří k tématu: jmenovitě (`stranka`), podle odkazu úkolu, jinak podle odkazu celé fronty. */
export function ukolyKTematu(id) {
  return FRONTY.flatMap((f) => f.ukoly.map((u) => ({ f, u }))).filter(({ f, u }) => u.opak !== 'den' && [].concat(u.stranka || u.otazka || f.otazka).map((x) => x.split('/')[0]).includes(id));
}

function rozdel(k) {
  const kapitoly = [{ n: '', oddily: [] }], uvod = [], souvisi = []; let akt = null;
  const novy = (o) => { kapitoly[kapitoly.length - 1].oddily.push(o); return o; };
  for (const b of k.bloky || []) {
    if (b && b.kapitola) { kapitoly.push({ n: b.kapitola, oddily: [] }); akt = null; }
    else if (b && b.vic) { novy({ id: b.id || slug(b.vic), adresaZNazvu: !b.id, n: b.vic, s: b.s || '', bloky: b.bloky, podrobne: true }); akt = null; }
    else if (b && b.vloz) { novy({ id: b.id || b.vloz[0] + '-' + b.vloz[1], n: b.nadpis || '', s: b.s || '', vloz: b.vloz, podrobne: !!b.podrobne }); akt = null; }
    else if (b && b.ukoly) { novy({ id: 'ukoly', n: b.nadpis || 'Co udělat', bloky: [{ ukoly: k.id }] }); akt = null; }
    else if (b && b.nadpis && !b.mensi) akt = novy({ id: b.id || slug(b.nadpis), adresaZNazvu: !b.id, n: b.nadpis, s: b.s || '', bloky: [], podrobne: !!b.podrobne });
    else if (b && b.odkaz) souvisi.push(...b.odkaz);
    else (akt ? akt.bloky : uvod).push(b);
  }
  return { uvod, souvisi, kapitoly: kapitoly.filter((x) => x.oddily.length) };
}

const hotove = new Map();
/** Model stránky, nebo null. Vložené oddíly mají obsah z původní stránky a `z` = odkud jsou. */
export function stranka(id) {
  if (!id) return null;
  id = STARE[id] || id;
  if (hotove.has(id)) return hotove.get(id);
  const k = KARTY.get(id) || (SEKCE[id] && SEKCE[id]()) || (id.startsWith('skill-') && kartaSkillu(id.slice(6)));
  if (!k) return null;
  const r = rozdel(k);
  const s = k.slot && (k.slot === 'hrdina' ? CIL.postava.hrdina : CIL.postava.sloty[k.slot]), sys = CIL.systemy.find((x) => x.karta === id);
  const misto = !s && Object.values(CIL.postava.sloty).find((x) => x.cil && x.cil.n === k.nazev); // kus, na který se teprve šetří
  const p = Object.assign({ id, nazev: k.nazev, ikona: k.ikona, co: k.co || '', kratce: k.kratce || '', skupina: k.skupina, zalozka: ZALOZKA[k.skupina] || 'postava', obrazky: k.obrazky || [], zdroj: k.zdroj || '',
    pary: k.pary || (s ? pary(s) : misto ? [['Nahradí', misto.n + ', ' + misto.ted], ...pary({ ...misto, ted: '', cil: null })] : sys ? pary(sys) : []), cilStranka: k.cilStranka || '', bloky: k.bloky }, r);
  hotove.set(id, p); // před vkládáním, ať se dvě stránky můžou vkládat navzájem
  p.kapitoly.forEach((kap) => kap.oddily.forEach((o) => {
    if (o.vloz) { const z = stranka(o.vloz[0]), zo = z && oddil(z, o.vloz[1]); if (zo && !zo.vloz) Object.assign(o, { bloky: zo.bloky, n: o.n || zo.n, s: o.s || zo.s, z: z.id }); else o.chybi = true; }
    o.siroky = (o.bloky || []).some((b) => b && SIROKE.some((x) => b[x]));
  }));
  return p;
}
export const oddily = (p) => p.kapitoly.flatMap((k) => k.oddily);
export const oddil = (p, id) => oddily(p).find((o) => o.id === id);
/** „trident/barvy“ → { id, oddil } */
export const rozlozCil = (cil) => { const [id, o] = String(cil || '').split('/'); return { id: STARE[id] || id, oddil: o || '' }; };

/** Všechny napsané stránky (bez skladaných skillů) – pro hledání a kontroly. */
export const vsechnyStranky = () => [...KARTY.keys()].concat(SKUPINA_SEKCI).map(stranka);
export const strankySkupiny = (skupina) => [...KARTY.values()].filter((k) => k.skupina === skupina).map((k) => stranka(k.id));
/** Název bosse → jeho obrázek (k názvům v tabulkách a seznamech). */
export const obrazkyBossu = () => BOSSOVE.map((k) => [k.nazev, k.ikona]);
export const idSkillu = () => Object.keys(DATA.skilly || {});
/** Stránka kusu výbavy, který má Michal na sobě (klíč v CIL.postava.sloty). */
export const strankaSlotu = (slot) => { const k = [...KARTY.values()].find((x) => x.slot === slot); return k ? k.id : ''; };

// ---------------------------------------------------------------- texty pro hledání a odkazy mezi stránkami

/** Bez diakritiky a malými písmeny, znak po znaku – délka textu sedí a jde zvýraznit místo nálezu. */
export const norm = (s) => String(s == null ? '' : s).replace(/[^\x00-\x7f]/g, (z) => z.normalize('NFD').charAt(0)).toLowerCase();
const VYNECH = new Set(['o', 'z', 'd', 'obr', 'foto', 'id', 'ikona', 'odkaz', 'volne', 'ne', 'cislovat', 'url', 'znamka', 'kam', 'vloz', 'ukoly', 'stranky', 'siroke', 'podrobne', 'velke']);
/** Všechny texty bloku (tabulky, karty, seznamy); id skillů se převedou na názvy. */
export function texty(b) {
  if (b == null || typeof b === 'boolean') return [];
  if (typeof b !== 'object') return [DATA.skilly[b] ? DATA.skilly[b][0] : String(b)];
  if (Array.isArray(b)) return b.flatMap(texty);
  if (b.vyroba) return textyVyroby(b.vyroba);
  return Object.entries(b).flatMap(([k, v]) => VYNECH.has(k) ? [] : texty(v));
}

const ZMINEK = 12;
let proZminky = null;
/** Kde jinde se o tématu píše: oddíly cizích stránek, které ho jmenují (karta.slova, jinak název) a na téhle stránce nejsou vložené. */
export function zminky(p) {
  const k = KARTY.get(p.id); if (!k || !(k.slova || p.skupina === 'Výbava' || p.skupina === 'Bossové')) return [];
  proZminky = proZminky || vsechnyStranky().filter((s) => s.skupina !== 'Slovníky').flatMap((s) => oddily(s).filter((o) => !o.z && o.n && o.id !== 'ukoly').map((o) => ({ s, o, nn: norm(o.n), nt: norm(texty(o.bloky).join(' ')) })));
  const slova = (k.slova || [p.nazev]).map(norm), ma = new Set(oddily(p).filter((o) => o.z).map((o) => o.vloz.join('/')));
  return proZminky.map((x) => ({ x, b: slova.reduce((b, w) => b + (x.nn.includes(w) ? 10 : 0) + Math.min(5, x.nt.split(w).length - 1), 0) }))
    .filter(({ x, b }) => b > 0 && x.s.id !== p.id && !ma.has(x.s.id + '/' + x.o.id)).sort((a, b) => b.b - a.b).slice(0, ZMINEK)
    .map(({ x }) => ({ n: x.s.nazev + ': ' + x.o.n, cil: x.s.id + '/' + x.o.id }));
}
