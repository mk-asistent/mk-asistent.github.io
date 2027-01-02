// Hledání v Archeru: jedno místo pro pole na stránce i pro společné Ctrl K (js/hledat.js). Bez diakritiky, všechna slova musí sedět.
// „trident“ → nejdřív stránka Trident, „trident barva“ → její oddíl. Cíl výsledku = { stranka? ('id/oddíl'), zalozka?, fronta?, ukol?,
// mod?, radek?, slova } – otevírá ho otevriVysledek() v js/archero.js.

import { esc } from './pomocne.js';
import { DATA } from './archero_data.js';
import { CIL } from './archero_cil_data.js';
import { STAGE } from './archero_stage.js';
import { FRONTY } from './archero_ukoly_data.js';
import { vsechnyStranky, oddily, texty, norm } from './archero_stranky.js';

const HLAVNI = new Set(['trident', 'athena', 'bossove', 'skilly', 'ss', 'warbracer']); // při stejné shodě první

// co Michal napíše česky, ale na stránce je to anglicky
const JINAK = { trojzubec: 'trident', dyky: 'daggers', zbroj: 'armor', naramek: 'bracelet', prsten: 'ring', stit: 'aegis', drak: 'draci', draka: 'draci', draku: 'draci', tucnak: 'penguin', kapybara: 'capy', jednorozec: 'unicorn', medved: 'bear', zaba: 'frog', fenix: 'phoenix', liska: 'fox',
  hvezdy: '★', totemy: 'totem', dracak: 'dragon', legendarni: 'legendary', epicky: 'epic', mazlicek: 'mazlic', mazlicka: 'mazlic' };

// kdo vlastní stránku nemá → společná stránka, kde o něm je všechno
const KDE_JE = { draci: 'shadex swordian mistarion voideon thunderfrost magmar necrogon geogon infernox glacion jadeon starrite', mazlicci: 'capy penguin unicorn ignitus frog thunderworm nightstar butterfly turtle starfire',
  hrdinove: 'wukong raidara helix onir arthur zeus atreus melinda soulstone trialstone', empyrium: 'scepter die of destiny evernight lamp judgment wings kridla glittersand', sigily: 'arcana swift counter destruction aura arrow shower spinning rim war frenzy',
  drahokamy: 'jewel kunzite tourmaline emerald ruby calaite lapis topaz amber amethyst', runy: 'oltar altar', relikvie: 'aegis shield insight crown', nakupy: 'prismastone stellarite', kupony: 'illunar auristone',
  trident: 'zbran weapon', warbracer: 'naramek', bracer: 'naramek', warplate: 'zbroj', warsignet: 'prsten', band: 'prsten', dring: 'prsten', talisman: 'medailon', enlightenment: 'kniha', laserbat: 'duch', bonewarrior: 'duch',
  // bossové česky
  'boss-giant-umbrella': 'destnik', 'boss-savage-spider': 'pavouk', 'boss-savage-spider-ii': 'pavouk', 'boss-giant-mushroom': 'houba', 'boss-crab-boss': 'krab', 'boss-queen-bee': 'vcela', 'boss-fire-queen-bee': 'vcela', 'boss-medusa': 'meduza',
  'boss-green-bat': 'netopyr', 'boss-giant-owl': 'sova', 'boss-ice-worm': 'cerv', 'boss-giant-octopus': 'chobotnice', 'boss-wasp': 'vosa srsen', 'boss-scythe-pharoah': 'faraon', 'boss-scythe-pharoah-iii': 'faraon', 'boss-skeleton-king': 'kostlivec',
  'boss-giant-skeleton': 'kostlivec', 'boss-shark-man': 'zralok', 'boss-wolfhound': 'vlk', 'boss-scarecrow': 'strasak', 'boss-party-tree': 'strom', 'boss-death-knight': 'rytir', 'boss-cactus': 'kaktus', 'boss-slime': 'sliz' };

let rejstrik = null;
/** Záznam = celá stránka (skupina „Stránky“) nebo jeden oddíl (skupina = název stránky). Vložený oddíl se počítá tam, kde je napsaný;
 *  na hostitelské stránce se najde, jen když dotaz jmenuje i ji („trident boss“). */
function zaznamy() {
  if (rejstrik) return rejstrik;
  const r = [];
  const pridej = (skupina, nazev, kusy, cil, obr, navic) => { const text = kusy.filter(Boolean).join(' · '); r.push(Object.assign({ skupina, nazev, text, cil, obr, nn: norm(nazev), nt: norm(text) }, navic)); };
  const parTexty = (p) => p.pary.map(([n, x]) => n + ': ' + x);
  for (const p of vsechnyStranky()) {
    pridej('Stránky', p.nazev, [p.kratce || p.co, p.co].concat(parTexty(p), texty(p.uvod)), { stranka: p.id }, p.ikona, { stranka: true, hlavni: HLAVNI.has(p.id), take: ' ' + (KDE_JE[p.id] || '') });
    oddily(p).filter((o) => o.id !== 'ukoly' && !o.chybi).forEach((o) => pridej(p.nazev, o.n || p.nazev, [o.s].concat(texty(o.bloky)), { stranka: p.id + '/' + o.id }, p.ikona, { oddil: true, vlozeny: !!o.z, take: ' ' + o.id.replace(/-/g, ' ') }));
    if (p.obrazky.length) pridej(p.nazev, 'Snímky ze hry', p.obrazky.map((f) => f.popis), { stranka: p.id + '/snimky' }, p.ikona, { oddil: true });
  }
  Object.entries(DATA.skilly).forEach(([id, s]) => pridej('Skilly', s[0], [s[2], s[3]], { stranka: 'skill-' + id }, 'sk_' + id));
  CIL.setri.forEach((k) => pridej('Klíče a krabice', k.n, [k.mam, k.az, k.proc, k.pojistka], { zalozka: 'zasoby' }, k.o));
  FRONTY.forEach((f) => {
    f.ukoly.forEach((u) => pridej('Úkoly', u.co, [u.kratce, u.jak, u.kde, u.cena, u.zisk, u.az], { zalozka: u.opak === 'den' ? 'farma' : 'dnes', fronta: f.id, ukol: u.id }, u.o));
    f.nedelat.forEach((t) => pridej('Úkoly', f.nazev + ': nedělat', [t], { zalozka: 'dnes', fronta: f.id }, f.o));
  });
  DATA.stav.cisla.forEach((x) => pridej('Čísla účtu', x[0], [x[1], x[2]], { zalozka: 'postava' }));
  DATA.kolekce.forEach((k) => pridej('S kusy v batohu', k.nazev, [k.co], { zalozka: 'postava' }, k.obr));
  DATA.zasoby.forEach((k) => pridej('Materiály', k.nazev, [k.co], { zalozka: 'zasoby' }, k.obr));
  DATA.akce.forEach((a) => pridej('Akce', a.n, [a.t], a.otazka ? { stranka: a.otazka } : { zalozka: 'farma' }, a.o));
  rejstrik = r;
  return r;
}

const REZIM = { n: 'N', normal: 'N', h: 'H', hero: 'H', i: 'I', inferno: 'I' };
const JMENO = { N: 'Normal', H: 'Hero', I: 'Inferno' };
/** „H62“, „inferno 13“ → řádek z přehledu kapitol. */
function kapitola(q) {
  const m = /^(normal|hero|inferno|[nhi])\s*-?\s*(\d{1,3})$/.exec(norm(q).trim());
  if (!m) return [];
  const mod = REZIM[m[1]]; const k = STAGE[mod].find((r) => r[0] === Number(m[2]));
  if (!k) return [];
  return [{ skupina: 'Kapitola', nazev: JMENO[mod] + ' ' + k[0], ukazka: esc(k[1] + ' místností' + (k[6] ? ' · XP ' + k[6] + ' tis. · peří ' + k[7] + ' · Glittersand ' + k[8] : '')),
    cil: { stranka: 'stage', mod, radek: mod + k[0] }, obr: 'st_' + k[3][0] }];
}

/** Úryvek kolem nálezu se zvýrazněnými slovy (už jako bezpečné HTML). */
function ukazka(z, slova) {
  let i = slova.map((s) => z.nt.indexOf(s)).filter((x) => x >= 0).sort((a, b) => a - b)[0];
  if (i === undefined) i = 0;
  let od = Math.max(0, i - 45); if (od) { const m = z.text.indexOf(' ', od); if (m >= 0 && m < i) od = m + 1; }
  const usek = z.text.slice(od, od + 150); const nu = z.nt.slice(od, od + 150);
  const zn = new Array(usek.length).fill(false);
  slova.forEach((s) => { for (let p = nu.indexOf(s); p >= 0; p = nu.indexOf(s, p + s.length)) zn.fill(true, p, p + s.length); });
  let h = od ? '…' : ''; let a = 0;
  while (a < usek.length) { let b = a; while (b < usek.length && zn[b] === zn[a]) b++; const kus = esc(usek.slice(a, b)); h += zn[a] ? '<mark>' + kus + '</mark>' : kus; a = b; }
  return h + (od + 150 < z.text.length ? '…' : '');
}

/** Skloněný název stránky nebo věci → tvar, pod kterým je napsaná („Tridentu“ → trident, „Atheny“ → athena). */
let nazvySlov = null;
function zakladniTvar(s) {
  if (!nazvySlov) nazvySlov = new Set(vsechnyStranky().map((p) => norm(p.nazev)).concat(Object.values(KDE_JE)).join(' ').split(/[^a-z]+/).filter((w) => w.length > 3));
  if (nazvySlov.has(s) || s.length < 5) return s;
  const spolecne = (w) => { let i = 0; while (i < w.length && w[i] === s[i]) i++; return i; };
  const m = [...nazvySlov].map((w) => [w, spolecne(w)]).filter(([w, n]) => n >= 4 && w.length - n <= 1 && s.length - n <= 2).sort((a, b) => b[1] - a[1])[0];
  return m ? m[0] : s;
}

function najdi(slova) {
  const zacatekSlova = (t, s) => { const i = t.indexOf(s); return i >= 0 && (i === 0 || !/[a-z0-9]/.test(t[i - 1])); };
  return zaznamy().map((z) => {
    // slovo z názvu stránky platí i pro její oddíly („trident barva“ najde oddíl Barvy), samotné ale oddíl nevybere
    const stranka = z.oddil ? norm(z.skupina) : '', vlastni = slova.filter((s) => z.nn.includes(s) || z.nt.includes(s) || (z.take || '').includes(' ' + s));
    if (z.vlozeny && !slova.some((s) => !z.nn.includes(s) && stranka.includes(s))) return null;
    if (!vlastni.length || !slova.every((s) => vlastni.includes(s) || stranka.includes(s))) return null;
    const vId = (s) => s.length > 2 && (z.take || '').includes(' ' + s);
    const body = slova.reduce((b, s) => b + (zacatekSlova(z.nn, s) ? 10 : z.nn.includes(s) || vId(s) ? 6 : 0) + (zacatekSlova(z.nt, s) ? 2 : z.nt.includes(s) ? 1 : 0) + (stranka.includes(s) ? 4 : 0), 0);
    const vNadpisu = z.oddil && slova.length > 1 && slova.every((s) => z.nn.includes(s) || vId(s) || stranka.includes(s)) && slova.some((s) => zacatekSlova(z.nn, s) || vId(s)) ? 14 + (stranka === slova[0] ? 16 : stranka.startsWith(slova[0]) ? 6 : 0) : 0; // první slovo = o čem to má být
    return { z, body: body + vNadpisu + (z.stranka && slova.every((s) => z.nn.includes(s) || vId(s)) ? 30 + (z.hlavni ? 5 : 0) + (z.nn === slova.join(' ') ? 5 : 0) : 0) };
  }).filter(Boolean).sort((a, b) => b.body - a.body);
}

/** Výsledky seřazené podle shody: [{ skupina, nazev, ukazka (HTML), cil, obr, oddil }]; skupiny v pořadí nejlepšího nálezu. */
export function hledejArchero(dotaz) {
  const puvodni = norm(dotaz).split(/[\s,;„“"()]+/).filter((s) => s.length > 1 || /\d/.test(s)); // jednopísmenné předložky nic nezúží
  if (!puvodni.length) return [];
  // jak to napsal · česky → jak je to ve hře · jiná koncovka („trident barva“ → Barvy Tridentu); u jednoho slova jen když nic přesného není
  const kmen = (s) => JINAK[s] || (s.length > 5 ? s.slice(0, -2) : s.length > 4 ? s.slice(0, -1) : s), nalezy = new Map();
  const pridej = (slova, min) => najdi(slova).forEach((n) => { const m = nalezy.get(n.z), body = n.body - min; if (!m || m.body < body) nalezy.set(n.z, { z: n.z, slova, body }); });
  pridej(puvodni, 0); const vHre = puvodni.map((s) => JINAK[s] || zakladniTvar(s)); if (vHre.join() !== puvodni.join()) pridej(vHre, 0);
  if (puvodni.length > 1 || !nalezy.size) pridej(puvodni.map(kmen), 3);
  return kapitola(dotaz).concat([...nalezy.values()].sort((a, b) => b.body - a.body).map(({ z, slova }) => ({ skupina: z.skupina, nazev: z.nazev, ukazka: ukazka(z, slova), obr: z.obr, oddil: !!z.oddil, cil: Object.assign({ slova }, z.cil) })));
}
