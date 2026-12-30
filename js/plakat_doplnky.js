// Plakáty – doplňky k programu víkendu, čisté funkce (bez prohlížeče, test testy/test_plakat_doplnky.mjs): změna termínu,
// výsledky víkendu, nábor a jarní / podzimní rozpis domácích zápasů. Michal je vybral 30. 12. 2026 v Iris; vzhled navrhla
// Astra (Rozběh). Předvyplní se ze zápasů fotbal.cz (stav.fotbal), HTML skládá strany() ke stylům plakat_doplnky.css.
// Stránka, editor a obrázky: js/plakat_doplnky_stranka.js. Texty nesou data-pd-pole = cesta pole v editoru.

import { DNY, DNY_KR, MESICE, pulnoc, pridejDny, terminDatum, hhmm, dm, isoDatum, esc } from './pomocne.js';
import { MLADEZ } from './plakat_data.js';
import { nastaveniPlakatu, nazevNaPlakat, znakSoupere, vikendZapasu, casZTextu } from './plakat.js';

/** Druhy doplňků a jejich formáty (první = výchozí). Výsledky jen na Instagram a Facebook (Michal 30. 12.). */
export const DRUHY = { zmena: ['prispevek', 'pribeh'], vysledky: ['prispevek', 'pribeh'], nabor: ['prispevek', 'pribeh', 'a3'], rozpis: ['prispevek', 'a3'] };
/** Rozměr formátu v px a třída plochy (plakat_doplnky.css). */
export const FORMATY = {
  prispevek: { nazev: 'Příspěvek', w: 1080, h: 1350, trida: 'pd-plocha' },
  pribeh: { nazev: 'Příběh', w: 1080, h: 1920, trida: 'pd-plocha pd-vyska' },
  a3: { nazev: 'Plakát A3', w: 990, h: 1400, trida: 'pd-plocha pd-a3' }
};

const velkymi = (s) => String(s == null ? '' : s).toUpperCase();
const cas = (z) => Date.parse(z.zacatek);
const souperZapasu = (z) => (z.doma ? z.hoste : z.domaci);
const zapasyTymu = (fotbal, n) => ((fotbal && fotbal.zapasy) || []).filter((z) => n.tymy[z.tym] && !isNaN(cas(z)));
/** ms ↔ hodnota pole datetime-local („2027-03-28T15:00“, místní čas) */
export const doPole = (t) => { const d = new Date(t); return isoDatum(t) + 'T' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
export function zPole(s) {
  const x = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{1,2}):(\d{2})/.exec(s || '');
  if (!x) return null;
  const d = new Date(+x[1], +x[2] - 1, +x[3], +x[4], +x[5]); // 31. 2. nebo hodina vynechaná změnou času by se tiše posunuly
  return d.getMonth() === +x[2] - 1 && d.getDate() === +x[3] && d.getHours() === +x[4] && d.getMinutes() === +x[5] ? d.getTime() : null;
}
/** „NEDĚLE 28. 3.“ + „15:00“; bez data prázdné */
const termin = (s) => { const t = zPole(s); return t == null ? { den: '', cas: '' } : { den: velkymi(DNY[new Date(t).getDay()]) + ' ' + dm(t), cas: hhmm(t) }; };
const zaklad = (z, n) => ({ tym: n.tymy[z.tym], souper: nazevNaPlakat(souperZapasu(z)), logo: znakSoupere(souperZapasu(z), n), doma: !!z.doma });

// ---------------------------------------------------------------- změna termínu

/** Zápasy k výběru: přeložené podle fotbal.cz první, pak nejbližší; jen ty, co se ještě nehrály. */
export function zapasyKeZmene(fotbal, nastaveni, ted) {
  const n = nastaveniPlakatu(nastaveni), dnes = pulnoc(ted);
  return zapasyTymu(fotbal, n).filter((z) => z.stav !== 'odehrano' && cas(z) >= dnes)
    .sort((a, b) => (b.puvodniTermin ? 1 : 0) - (a.puvodniTermin ? 1 : 0) || cas(a) - cas(b))
    .map((z) => ({ id: z.id, popis: (z.puvodniTermin ? 'přeloženo · ' : '') + DNY_KR[new Date(cas(z)).getDay()] + ' ' + dm(cas(z)) + ' ' + hhmm(cas(z)) + ' · ' +
      n.tymy[z.tym] + (z.doma ? ' – ' : ' venku – ') + nazevNaPlakat(souperZapasu(z)) }));
}

/** Předvyplněná změna: přeložený zápas má původní i nový termín z fotbal.cz, u jiného se nový doplní ručně. */
export function zmenaZeZapasu(fotbal, id, nastaveni) {
  const n = nastaveniPlakatu(nastaveni);
  const z = zapasyTymu(fotbal, n).find((x) => x.id === id);
  if (!z) return { typ: 'presun', tym: n.tymy.A, souper: '', logo: '', doma: true, puvodne: '', nove: '', misto: velkymi(n.misto), duvod: '' };
  const puv = zPole(z.puvodniTermin);
  return Object.assign({ typ: 'presun' }, zaklad(z, n), { puvodne: doPole(puv != null ? puv : cas(z)), nove: puv != null ? doPole(cas(z)) : '',
    misto: z.doma ? velkymi(n.misto) : velkymi(z.misto), duvod: '' });
}

const klubHlava = (p, c) => '<div class="' + p + '-klub"><img src="' + c.znaky + 'vnorovy.png" alt=""><span>FK AGRO VNOROVY</span></div>';
const pole = (cesta, hodnota, trida) => '<span' + (trida ? ' class="' + trida + '"' : '') + ' data-pd-pole="' + cesta + '">' + esc(hodnota) + '</span>';

function zmenaHtml(d, druh, c) {
  const presun = d.typ === 'presun', puv = termin(d.puvodne), nove = termin(d.nove);
  const jenCas = presun && !!nove.den && puv.den === nove.den;
  const l = String(d.souper || '').length;
  const hlavni = presun
    ? '<div class="pdz-rubrika">' + (jenCas ? 'NOVÝ ČAS VÝKOPU' : 'NOVÝ TERMÍN') + '</div>' + pole('nove', nove.den || 'DOPLŇ TERMÍN', 'pdz-novy-den') + pole('nove', nove.cas, 'pdz-novy-cas')
    : '<div class="pdz-stav">' + (d.typ === 'odlozeno' ? 'ODLOŽENO' : 'ZRUŠENO') + '</div><div class="pdz-vysvetleni">' +
      (d.typ === 'odlozeno' ? 'Náhradní termín oznámíme.' : 'Utkání se neodehraje.') + '</div>' + (d.duvod ? pole('duvod', velkymi(d.duvod), 'pdz-duvod') : '');
  return '<div class="pdz pdz-' + druh + '"><div class="pdz-latka"><div class="pdz-stin"></div></div><div class="pdz-obsah">' +
    '<div class="pdz-hlava">' + klubHlava('pdz', c) + '<div class="pdz-nadpis">' + (presun ? (jenCas ? 'ZMĚNA ČASU' : 'ZMĚNA TERMÍNU') : 'ZMĚNA PROGRAMU') + '</div></div>' +
    '<div class="pdz-zapas"><div class="pdz-znak" data-pd-pole="logo">' + (d.logo ? '<img src="' + c.znaky + esc(d.logo) + '" alt="">' : '<span class="pdz-bez-znaku"></span>') + '</div>' +
      '<div class="pdz-dvojice"><div class="pdz-tym">' + pole('tym', d.tym) + '<span class="pdz-poradatel">' + (d.doma ? 'DOMA' : 'VENKU') + '</span></div>' +
      '<div class="pdz-souper pd-dorovnat' + (l > 21 ? ' pdz-velmi-dlouhy' : l > 15 ? ' pdz-dlouhy' : '') + '" data-pd-pole="souper">' + esc(d.souper) + '</div></div></div>' +
    '<div class="pdz-hlavni">' + hlavni + '</div>' +
    '<div class="pdz-puvodni"><span class="pdz-puvodni-label">PŮVODNĚ</span><div class="pdz-skrt">' + pole('puvodne', puv.den) + pole('puvodne', puv.cas) + '</div></div>' +
    '<div class="pdz-pata"><div class="pdz-misto pd-dorovnat">' + pole('misto', d.misto) + '</div><span class="pdz-ucet">@' + esc(velkymi(c.ucet)) + '</span></div>' +
    '</div>' + (druh === 'pribeh' ? '<div class="pdz-spodni-pruh"></div>' : '') + '</div>';
}

// ---------------------------------------------------------------- výsledky víkendu

const odehrany = (z) => z.stav === 'odehrano' && /^\d+:\d+/.test(z.vysledek || '');
const otoc = (s) => s.split(':').reverse().join(':');
/** „17.–18. ŘÍJNA“, přes konec měsíce „31. 10.–1. 11.“ */
function datumVikendu(sobota) {
  const so = terminDatum(sobota), a = new Date(so), ne = pridejDny(so, 1), b = new Date(ne);
  return a.getMonth() === b.getMonth() ? a.getDate() + '.–' + b.getDate() + '. ' + velkymi(MESICE[a.getMonth()]) : dm(so) + '–' + dm(ne);
}

/** Víkendy, kde se už hrálo (i bez výsledku na fotbal.cz – ten chodí až večer), nejnovější první. */
export function vikendySVysledky(fotbal, nastaveni, ted) {
  const n = nastaveniPlakatu(nastaveni), s = {};
  zapasyTymu(fotbal, n).filter((z) => cas(z) <= ted).forEach((z) => { s[vikendZapasu(cas(z))] = true; });
  return Object.keys(s).sort().reverse();
}

/** Naši střelci „Novák 12, 67, Dvořák 80“ (příjmení z „Příjmení Jméno“; stejné příjmení s iniciálou; vlastní gól soupeře „vlastní 33“). */
export function strelci(detail, doma) {
  const goly = ((detail && detail.goly) || []).filter((g) => g.strana === (doma ? 'domaci' : 'hoste') && (String(g.hrac || '').trim() || /vlastn/i.test(g.pozn || '')));
  const hraci = {}, poradi = [];
  goly.forEach((g) => {
    const kdo = /vlastn/i.test(g.pozn || '') ? 'vlastní' : String(g.hrac || '').trim();
    if (!hraci[kdo]) { hraci[kdo] = []; poradi.push(kdo); }
    if (g.min != null) hraci[kdo].push(g.min);
  });
  const prijmeni = (j) => j.split(/\s+/)[0];
  return poradi.map((j) => {
    const stejne = j !== 'vlastní' && poradi.some((x) => x !== j && prijmeni(x) === prijmeni(j));
    return (j === 'vlastní' ? j : prijmeni(j) + (stejne ? ' ' + (j.split(/\s+/)[1] || '').charAt(0) + '.' : '')) + (hraci[j].length ? ' ' + hraci[j].join(', ') : '');
  }).join(', ');
}

/** Přípravky góly nepočítají – vždy jen „ODEHRÁNO“, i kdyby tam skóre nebo střelce někdo napsal. */
export const bezSkore = (z) => /P[ŘR][ÍI]PRAV/.test(velkymi(z.tym));
const maSkore = (z) => !bezSkore(z) && /^\s*\d+\s*:\s*\d+\s*$/.test(z.skore || '');
const skoreText = (z) => z.skore.replace(/\s/g, '');
/** Zápas patří na obrázek: má skóre, nebo je to přípravka. */
export const naObrazek = (z) => !!z.souper && (maSkore(z) || bezSkore(z));
/** Zápasy na obrázek a do popisku: { …zápas, i: místo v editoru }; dodatečně přišlé se zařadí ke svým (poradi). */
const zapasyNaObrazek = (d) => d.zapasy.map((z, i) => Object.assign({}, z, { i }, bezSkore(z) ? { skore: '', strelci: '' } : null)).filter(naObrazek)
  .sort((a, b) => (a.poradi == null ? 99 : a.poradi) - (b.poradi == null ? 99 : b.poradi) || a.i - b.i);

/** Výkop zápasu mládeže z textu („NEDĚLE“ + „14:00“, „SO 10:00“, „PÁ 16. 10.“ + „16:45“) → ms */
function vykopMladeze(sobota, den, cs) {
  const so = terminDatum(sobota), x = velkymi(den), c = /(\d{1,2}):(\d{2})/.exec(cs || den || '');
  if (/\d\.\s*\d/.test(x)) return casZTextu(x, cs, new Date(so).getFullYear());
  return new Date(pridejDny(so, /^NE/.test(x) ? 1 : /^P/.test(x) ? -1 : 0)).setHours(c ? +c[1] : 0, c ? +c[2] : 0); // i v neděli se změnou času
}

/** Předvyplněné výsledky víkendu: muži a dorost z fotbal.cz, mládež z rozlosování (skóre doplní Michal) – jen co se už hrálo.
 *  Střelci jen u mužů, u dorostu a dětí je Michal případně dopíše. Tabulka jen k poslednímu odehranému víkendu (starší
 *  fotbal.cz nevede). klic = totožnost zápasu, auto = co dal fotbal.cz, zname = zápasy, které už v rozepsaných byly. */
export function vysledkyVikendu(sobota, fotbal, nastaveni, ted) {
  const n = nastaveniPlakatu(nastaveni), tymy = Object.keys(n.tymy);
  const muzi = zapasyTymu(fotbal, n).filter((z) => cas(z) <= ted && vikendZapasu(cas(z)) === sobota)
    .sort((a, b) => tymy.indexOf(a.tym) - tymy.indexOf(b.tym) || cas(a) - cas(b))
    .map((z) => { const skore = odehrany(z) ? /^\d+:\d+/.exec(z.vysledek)[0] : '';
      return Object.assign(zaklad(z, n), { klic: z.id, poradi: tymy.indexOf(z.tym), skore: z.doma ? skore : otoc(skore), strelci: z.tym === 'dorost' ? '' : strelci((fotbal.detaily || {})[z.id], z.doma) }); });
  const m = MLADEZ[sobota] || {}, radek = (r, doma, vykop) => ({ vykop, klic: 'mladez:' + r[0] + ':' + r[1], poradi: tymy.length, tym: r[0], souper: r[1], logo: r[2], doma, skore: '', strelci: '' });
  const mladez = (m.doma || []).map((r) => radek(r, true, vykopMladeze(sobota, r[3], r[4]))).concat((m.venku || []).map((r) => radek(r, false, vykopMladeze(sobota, r[3]))))
    .concat((m.tyden || []).map((r) => radek([r[0], r[2], znakSoupere(r[2], n)], !!r[1], vykopMladeze(sobota, r[3], r[4]))))
    .filter((r) => r.vykop + 36e5 <= ted).map((r) => { delete r.vykop; return r; }); // hodina po výkopu = odehráno
  const zapasy = muzi.concat(mladez).map((z) => Object.assign(z, { auto: { skore: z.skore, strelci: z.strelci } }));
  const posledni = vikendySVysledky(fotbal, nastaveni, ted)[0] === sobota, tab = (posledni && fotbal && fotbal.tabulky) || {};
  return { nadpis: 'VÝSLEDKY VÍKENDU', datum: datumVikendu(sobota), zapasy, zname: zapasy.map((z) => z.klic),
    tabulky: tymy.map((t) => { const r = ((tab[t] || {}).celkem || []).find((x) => /vnorov/i.test(x.klub)); return r && r.poradi && r.body != null ? { tym: n.tymy[t], misto: r.poradi + '.', body: String(r.body) } : null; }).filter(Boolean) };
}

/** Rozepsané výsledky + co mezitím přišlo: skóre a střelci se doplní tam, kam Michal nesáhl, později odehrané zápasy přibudou
 *  na konec (pořadí polí v editoru se nehne) a co Michal smazal, se nevrátí. */
export function doplnVysledky(moje, auto) {
  const zname = moje.zname || [], zapasy = moje.zapasy.map((z) => {
    // ručně přidaný zápas, který fotbal.cz dodá až potom, je tentýž – nezdvojí se
    const a = auto.zapasy.find((x) => (z.klic ? x.klic === z.klic : zname.indexOf(x.klic) < 0 && x.tym === z.tym && x.souper === z.souper));
    if (!a) return z;
    const bylo = z.auto || { skore: '', strelci: '' }, vem = (k) => ((z[k] || '') === bylo[k] ? a[k] : z[k]);
    return Object.assign({}, z, { klic: a.klic, poradi: a.poradi, auto: a.auto, skore: vem('skore'), strelci: vem('strelci') });
  });
  const nove = auto.zapasy.filter((a) => zname.indexOf(a.klic) < 0 && !zapasy.some((z) => z.klic === a.klic));
  return Object.assign({}, moje, { tabulky: auto.tabulky, zapasy: zapasy.concat(nove), zname: zname.concat(auto.zname.filter((k) => zname.indexOf(k) < 0)) });
}

// ---------------------------------------------------------------- nábor

/** Kategorie sezóny 2026/2027; časy, trenéři a telefony jsou osobní údaje – drží se jen v zařízení (nikdy v kódu). */
export const naborVychozi = () => ({
  nadpis: 'POJĎ HRÁT FOTBAL!', podtitul: 'NÁBOR HRÁČŮ 2027', misto: 'AGRO ARÉNA VNOROVY', vezmi: 'Stačí tenisky, pití a dobrá nálada.', vyzva: 'PŘIJĎ SI TO ZKUSIT',
  skupiny: [['MINIPŘÍPRAVKA', '2020 A MLADŠÍ'], ['MLADŠÍ PŘÍPRAVKA', '2018–2019'], ['STARŠÍ PŘÍPRAVKA', '2016–2017'], ['MLADŠÍ A STARŠÍ ŽÁCI', '2012–2015']]
    .map((x) => ({ kat: x[0], rocniky: x[1], kdy: '', trener: '', tel: '' }))
});
export const NEJVIC_SKUPIN = 5;

/** „ÚTERÝ A ČTVRTEK 16:30“ → [dny, čas] */
const denACas = (s) => { const m = /^(.*?)\s+(\d{1,2}[:.]\d{2})$/.exec(String(s || '').trim()); return m ? [m[1], m[2].replace('.', ':')] : [String(s || ''), '']; };

function naborHtml(d, druh, c) {
  const jedna = d.skupiny.length === 1, titul = String(d.nadpis || '').trim();
  const dva = /^(.*?)\s+(FOTBAL[!?.]?)$/i.exec(titul);
  const telo = (g, i) => {
    const p = 'skupiny.' + i + '.', x = denACas(g.kdy), den = velkymi(x[0]), dl = g.kat.length > 17;
    if (jedna) {
      return '<div class="pdn-singleData"><div class="pdn-singleAge">' + pole(p + 'kat', g.kat, 'pdn-category' + (dl ? ' pdn-long' : '')) + pole(p + 'rocniky', g.rocniky, 'pdn-years') + '</div>' +
        '<div class="pdn-singleTime" data-pd-pole="' + p + 'kdy"><span class="pdn-day' + (den.length > 12 ? ' pdn-long' : '') + '">' + esc(den) + '</span><span class="pdn-hour">' + esc(x[1]) + '</span></div>' +
        '<div class="pdn-singleContact"><div><small>VOLEJTE TRENÉROVI</small>' + pole(p + 'trener', g.trener, 'pdn-trainer') + '</div>' + pole(p + 'tel', g.tel, 'pdn-phone') + '</div></div>';
    }
    return '<div class="pdn-group"><div class="pdn-age"><b class="pd-dorovnat' + (dl ? ' pdn-long' : '') + '" data-pd-pole="' + p + 'kat">' + esc(g.kat) + '</b>' + pole(p + 'rocniky', g.rocniky, 'pdn-years') + '</div>' +
      '<div class="pdn-training" data-pd-pole="' + p + 'kdy"><span class="pdn-day pd-dorovnat">' + esc(den) + '</span><span class="pdn-hour">' + esc(x[1]) + '</span></div>' +
      '<div class="pdn-contact">' + pole(p + 'trener', g.trener, 'pdn-trainer pd-dorovnat') + pole(p + 'tel', g.tel, 'pdn-phone pd-dorovnat') + '</div></div>';
  };
  return '<div class="pdn pdn-' + druh + ' pdn-' + (jedna ? 'single' : 'multi') + '"><div class="pdn-hero"><div class="pdn-cloth"></div><div class="pdn-shade"></div>' +
    '<div class="pdn-brand"><img src="' + c.znaky + 'vnorovy.png" alt=""><span>FK AGRO VNOROVY</span></div>' +
    '<div class="pdn-intro"><div class="pdn-subtitle">' + pole('podtitul', d.podtitul) + '</div>' +
      '<div class="pdn-headline' + (titul.length <= 11 ? ' pdn-short' : '') + '" data-pd-pole="nadpis">' + (dva ? esc(dva[1]) + '<br>' + esc(dva[2]) : esc(titul)) + '</div></div>' +
    '<div class="pdn-mascot"><img src="' + c.panter + '" alt=""></div></div>' +
    '<div class="pdn-venue"><span class="pdn-key">KDE</span><i class="pdn-bar"></i>' + pole('misto', d.misto, 'pdn-place') + '</div>' +
    '<div class="pdn-content">' + (jedna ? telo(d.skupiny[0], 0) : '<div class="pdn-columns"><span>PRO KOHO</span><span>TRÉNINK</span><span>KOMU ZAVOLAT</span></div><div class="pdn-groups">' + d.skupiny.map(telo).join('') + '</div>') + '</div>' +
    '<div class="pdn-note"><i class="pdn-accent"></i>' + pole('vezmi', d.vezmi, 'pdn-copy') + '</div>' +
    '<div class="pdn-foot">' + pole('vyzva', d.vyzva, 'pdn-call') + '<span class="pdn-handle">@' + esc(velkymi(c.ucet)) + '</span></div></div>';
}

/** Co v náboru chybí, než půjde ven: ['MINIPŘÍPRAVKA: trénink, telefon'] */
export const naborChybi = (d) => d.skupiny.map((g) => {
  const x = [['kat', 'název'], ['kdy', 'čas tréninku'], ['trener', 'trenér'], ['tel', 'telefon']].filter((k) => !String(g[k[0]] || '').trim()).map((k) => k[1]);
  return x.length ? (g.kat || 'Kategorie bez názvu') + ': ' + x.join(', ') : '';
}).filter(Boolean);

// ---------------------------------------------------------------- rozpis domácích zápasů

/** Domácí zápasy pololetí, ve kterém je nejbližší domácí zápas (po sezóně poslední odehrané). Skládá se vždy znovu z fotbal.cz –
 *  když svaz rozlosování změní, změní se i rozpis. volby: { tymy: ['A', 'B', 'dorost'], misto?, sezona, predbezne, nadpis? } –
 *  předběžný a nadpis platí jen pro svou sezónu, další pololetí začne zase jako předběžné. */
export function rozpisDoma(fotbal, nastaveni, volby, ted) {
  const n = nastaveniPlakatu(nastaveni), v = volby || {};
  const tymy = Array.isArray(v.tymy) ? v.tymy : Object.keys(n.tymy);
  const doma = zapasyTymu(fotbal, n).filter((z) => z.doma && tymy.indexOf(z.tym) >= 0).sort((a, b) => cas(a) - cas(b));
  const ref = doma.find((z) => cas(z) >= pulnoc(ted)) || doma[doma.length - 1];
  const pul = (t) => { const d = new Date(t); return d.getFullYear() + (d.getMonth() < 6 ? 'j' : 'p'); };
  const ktere = ref ? pul(cas(ref)) : pul(ted), jaro = ktere.endsWith('j'), sezona = (jaro ? 'JARO ' : 'PODZIM ') + ktere.slice(0, 4), plati = v.sezona === sezona;
  return {
    nadpis: (plati && v.nadpis) || (jaro ? 'JARO DOMA' : 'PODZIM DOMA'), sezona, misto: v.misto || velkymi(n.misto), predbezne: !(plati && v.predbezne === false),
    zapasy: doma.filter((z) => pul(cas(z)) === ktere)
      .sort((a, b) => cas(a) - cas(b) || Object.keys(n.tymy).indexOf(a.tym) - Object.keys(n.tymy).indexOf(b.tym))
      .map((z) => Object.assign(zaklad(z, n), { t: cas(z), den: velkymi(DNY_KR[new Date(cas(z)).getDay()]), datum: dm(cas(z)), cas: hhmm(cas(z)) }))
  };
}

/** Rozdělení na strany příspěvku: víkend zůstává pohromadě, co nejméně stran a na každé podobně řádků. */
export function strankuj(radky, limit) {
  const skupiny = [];
  radky.forEach((z) => {
    const s = skupiny[skupiny.length - 1];
    if (s && vikendZapasu(s[0].t) === vikendZapasu(z.t) && s.length < limit) s.push(z); else skupiny.push([z]);
  });
  const n = skupiny.length, dp = [];
  dp[n] = { cena: 0, strany: [] };
  for (let i = n - 1; i >= 0; i--) {
    let strana = [];
    for (let j = i; j < n; j++) {
      strana = strana.concat(skupiny[j]);
      if (strana.length > limit) break;
      const cena = 1000 + (limit - strana.length) ** 2 + dp[j + 1].cena;
      if (!dp[i] || cena < dp[i].cena) dp[i] = { cena, strany: [strana].concat(dp[j + 1].strany) };
    }
  }
  return n ? dp[0].strany : [[]];
}

function rozpisHtml(d, druh, c) {
  const tisk = druh === 'a3';
  const radek = (z, pred) => {
    const l = z.souper.length, novyMesic = pred && new Date(pred.t).getMonth() !== new Date(z.t).getMonth();
    return '<div class="pdr-row' + (pred && vikendZapasu(pred.t) === vikendZapasu(z.t) ? ' pdr-same' : '') + (novyMesic ? ' pdr-monthStart' : '') + '">' +
      '<div class="pdr-date"><b>' + z.den + '</b>' + z.datum + '</div><span class="pdr-time">' + z.cas + '</span><span class="pdr-team">' + esc(z.tym) + '</span>' +
      '<div class="pdr-logo' + (z.logo ? '' : ' pdr-empty') + '">' + (z.logo ? '<img src="' + c.znaky + esc(z.logo) + '" alt="">' : '') + '</div>' +
      '<div class="pdr-opponent' + (l > 19 ? ' pdr-xlong' : l > 12 ? ' pdr-long' : '') + '">' + esc(z.souper) + '</div></div>';
  };
  const listy = tisk ? [d.zapasy] : strankuj(d.zapasy, 8);
  return listy.map((zapasy, i) => {
    const k = zapasy.length, hustota = tisk ? (k >= 19 ? ' pdr-dense' : k <= 13 ? ' pdr-roomy' : '') : k <= 6 ? ' pdr-airy' : '';
    return '<div class="pdr pdr-' + druh + hustota + '"><div class="pdr-hd">' + (tisk ? '' : '<div class="pdr-cloth"></div><div class="pdr-shade"></div>') +
      '<div class="pdr-brand"><img src="' + c.znaky + 'vnorovy.png" alt=""><span class="pdr-club">FK AGRO VNOROVY</span><span class="pdr-season">' + esc(d.sezona) + '</span></div>' +
      '<div class="pdr-title" data-pd-pole="nadpis">' + esc(d.nadpis) + '</div><div class="pdr-place">' + pole('misto', d.misto) + (d.predbezne ? '<span class="pdr-predbezne">PŘEDBĚŽNÝ ROZPIS</span>' : '') + '</div>' +
      (listy.length > 1 ? '<div class="pdr-page">' + (i + 1) + ' / ' + listy.length + '</div>' : '') + '</div>' +
      '<div class="pdr-sheet"><div class="pdr-columns"><span>DATUM</span><span>ČAS</span><span>TÝM</span><span class="pdr-last">SOUPEŘ</span></div>' +
      '<div class="pdr-lines">' + zapasy.map((z, j) => radek(z, zapasy[j - 1])).join('') + '</div></div>' +
      '<div class="pdr-footer"><div><div class="pdr-handle">@' + esc(velkymi(c.ucet)) + '</div>' + (tisk ? '<div class="pdr-printtext">Aktuální časy a změny najdete na našem Instagramu.</div>' : '') + '</div><i></i>' +
      (tisk ? '<img class="pdr-qr" src="' + c.qr + '" alt="">' : '<span class="pdr-hint">' + (i + 1 < listy.length ? 'DALŠÍ ZÁPASY →' : 'ULOŽ SI ROZPIS') + '</span>') + '</div></div>';
  });
}

// ---------------------------------------------------------------- společné

/** HTML stran obrázku (pole; víc stran = rozpis nebo plné výsledky). c = { znaky, qr, panter, ucet } */
export function strany(druh, d, format, c) {
  if (druh === 'zmena') return [zmenaHtml(d, format, c)];
  if (druh === 'nabor') return [naborHtml(d, format, c)];
  if (druh === 'rozpis') return rozpisHtml(d, format, c);
  return vysledkyHtml(d, format, c);
}

const HASHTAGY = '#fkagrovnorovy #vnorovy #fotbal';
const mala = (s) => String(s || '').toLowerCase().replace(/(^|[\s\-/(])(\p{L})/gu, (m, a, b) => a + b.toUpperCase());
const tymVety = (t) => ({ 'A-TÝM': 'A-tým', 'ST. ŽÁCI': 'Starší žáci', 'ML. ŽÁCI': 'Mladší žáci', 'ST. PŘÍPRAVKA': 'Starší přípravka', 'ML. PŘÍPRAVKA': 'Mladší přípravka' })[velkymi(t)] || mala(t);
const obec = (s) => mala(s).replace(/ Nad /g, ' nad ').replace(/^Hr\. /, 'Hr. ');

/** Dva návrhy popisku z vyplněných údajů: věcný a hravější (Michal 15. 10.: vždy dva). Výsledky nikdy nehodnotí. */
export function popisky(druh, d) {
  const konec = '\n\n' + HASHTAGY;
  if (druh === 'zmena') {
    const kdo = tymVety(d.tym) + (d.doma ? ' doma' : ' venku') + ' – ' + obec(d.souper), n = termin(d.nove), nove = zPole(d.nove) == null ? '…' : n.den.toLowerCase() + ' v ' + n.cas;
    return (d.typ === 'presun' ? ['Pozor, změna! ⚠️\n\n' + kdo + '\nNově se hraje: ' + nove + '.', 'Přepiš si to v kalendáři. 📅\n\n' + kdo + ' se hraje jindy, než jsme psali: ' + nove + '.\n\nTak ať nedorazíš na prázdné hřiště.']
      : d.typ === 'odlozeno' ? ['Zápas se odkládá. ⚠️\n\n' + kdo + '\nNáhradní termín oznámíme.', 'Tentokrát si počkáme. ⏳\n\n' + kdo + ' se odkládá. Jakmile budeme znát nový termín, dáme vědět.']
        : ['Zápas se neodehraje. ⚠️\n\n' + kdo, 'Tenhle zápas si z kalendáře škrtni. ✏️\n\n' + kdo + ' se neodehraje.']).map((t) => t + konec);
  }
  if (druh === 'vysledky') {
    const radky = zapasyNaObrazek(d).map((z) => tymVety(z.tym) + ' – ' + obec(z.souper) + ' ' + (maSkore(z) ? skoreText(z) : 'odehráno') + (z.strelci ? ' (' + z.strelci + ')' : '')).join('\n');
    return ['Výsledky víkendu ' + d.datum.toLowerCase() + ' ⚽\n\n' + radky + '\n\nDíky za podporu! ❤️🖤' + konec,
      'Víkend máme za sebou, tady je v číslech. 👇\n\n' + radky + '\n\nByl jsi u některého z nich? Napiš do komentářů. ❤️🖤' + konec];
  }
  if (druh === 'nabor') {
    return ['Pojď hrát fotbal! ⚽\n\nHledáme nové kluky a holky. Přijď si to zkusit na trénink, časy a kontakty jsou na obrázku. ' + d.vezmi + konec,
      'Máš doma někoho, kdo kope do všeho, co se kutálí? ⚽\n\nPřiveď ho na trénink. ' + d.vezmi + ' O zbytek se postaráme my.' + konec];
  }
  const zmeny = d.predbezne ? ' Rozpis je předběžný, termíny se ještě můžou změnit.' : '';
  return ['Domácí zápasy – ' + d.sezona.toLowerCase() + ' 📅\n\nUlož si rozpis, ať ti nic neuteče.' + zmeny + konec,
    'Už víš, co budeš dělat o víkendech? My jo. 😄\n\nTady jsou naše domácí zápasy.' + zmeny + ' Uvidíme se na hřišti! ❤️🖤' + konec];
}

// ---------------------------------------------------------------- výsledky: HTML (šablona vysledky_ig.html)
// Jeden zápas = velké skóre, dva = karty, víc = řádky; co se nevejde na jednu stranu, rozdělí se na dvě. Výška se odhaduje
// podle šablony (písma v px, střelci se lámou po ~40–50 znacích), ať to jde bez prohlížeče; test hlídá, že nic nepřeteče.

const REZIMY = { // [znaků střelců na řádek, výška s mezerami bez střelců, příplatek za střelce, výška řádku střelců, nejmenší výška]
  jeden: [50, 540, 90, 46, 0], dva: [56, 287, 23, 39, 318], tri: [36, 137, 11, 38, 182], volny: [40, 130, 8, 36, 141], bezny: [48, 103, 5, 33, 108], kompakt: [48, 92, 5, 32, 101]
};
const vyskaRezimu = (zapasy, r) => zapasy.reduce((v, z) => {
  const [znaku, zaklad, navic, radek, min] = REZIMY[r], n = Math.ceil(String(z.strelci || '').length / znaku);
  return v + Math.max(min, zaklad + (n ? navic + n * radek : 0));
}, 0);
const rezimZapasu = (zapasy, misto) => ({ 1: ['jeden', 'bezny'], 2: ['dva', 'volny', 'bezny'], 3: ['tri', 'volny', 'bezny', 'kompakt'], 4: ['volny', 'bezny', 'kompakt'], 5: ['volny', 'bezny', 'kompakt'] }[zapasy.length] ||
  ['bezny', 'kompakt']).find((r) => vyskaRezimu(zapasy, r) <= misto);
function rozdelVysledky(zapasy, misto) {
  const rezim = rezimZapasu(zapasy, misto);
  if (rezim || zapasy.length === 1) return [{ zapasy, rezim: rezim || 'kompakt' }];
  const pul = Math.ceil(zapasy.length / 2);
  return rozdelVysledky(zapasy.slice(0, pul), misto).concat(rozdelVysledky(zapasy.slice(pul), misto));
}

function vysledkyHtml(d, druh, c) {
  const pribeh = druh === 'pribeh', tabulky = d.tabulky || [];
  const zapasy = zapasyNaObrazek(d);
  if (!zapasy.length) return [];
  const cesta = (z, k) => 'zapasy.' + z.i + '.' + k;
  const znak = (z) => '<div class="pdv-znak" data-pd-pole="' + cesta(z, 'logo') + '">' + (z.logo ? '<img src="' + c.znaky + esc(z.logo) + '" alt="">'
    : '<div class="pdv-nahrada"><span>' + esc(velkymi(z.souper.split(/\s+/).length > 1 ? z.souper.split(/\s+/).slice(0, 2).map((x) => x.charAt(0)).join('') : z.souper.slice(0, 2))) + '</span></div>') + '</div>';
  const meta = (z) => '<div class="pdv-meta">' + pole(cesta(z, 'tym'), z.tym, 'pdv-tym') + '<i class="pdv-oddelovac"></i><span class="pdv-hriste">' + (z.doma ? 'DOMA' : 'VENKU') + '</span></div>';
  const souper = (z) => pole(cesta(z, 'souper'), z.souper, 'pdv-souper' + (z.souper.length > 19 ? ' pdv-velmi-dlouhy' : z.souper.length > 12 ? ' pdv-dlouhy' : ''));
  const skore = (z) => {
    if (!maSkore(z)) return pole(cesta(z, 'skore'), 'ODEHRÁNO', 'pdv-odehrano');
    const s = skoreText(z), dvoj = s.split(':').filter((x) => x.length > 1).length;
    return pole(cesta(z, 'skore'), s, 'pdv-skore' + (dvoj > 1 ? ' pdv-obe' : dvoj ? ' pdv-dvoj' : ''));
  };
  const goly = (z) => (z.strelci ? pole(cesta(z, 'strelci'), z.strelci, 'pdv-strelci') : '');
  const radek = (z) => '<div class="pdv-radek">' + znak(z) + '<div class="pdv-info">' + meta(z) + souper(z) + goly(z) + '</div>' + skore(z) + '</div>';
  const kresli = {
    jeden: (z) => '<div class="pdv-detail">' + meta(z) + '<div class="pdv-duel"><div class="pdv-znak"><img src="' + c.znaky + 'vnorovy.png" alt=""></div>' + skore(z) + znak(z) + '</div>' +
      '<div class="pdv-tymy"><span class="pdv-agro">VNOROVY –</span>' + souper(z) + '</div>' + (z.strelci ? '<div class="pdv-goly"><div class="pdv-popis">STŘELCI VNOROV</div>' + goly(z) + '</div>' : '') + '</div>',
    dva: (z) => '<div class="pdv-karta">' + meta(z) + '<div class="pdv-karta-hlavni">' + znak(z) + souper(z) + skore(z) + '</div>' + goly(z) + '</div>'
  };
  const bodu = (b) => (Number(b) === 1 ? ' bod' : Number(b) >= 2 && Number(b) <= 4 ? ' body' : ' bodů');
  const spodek = tabulky.length
    ? '<div class="pdv-tabulky' + (tabulky.length === 1 ? ' pdv-solo' : '') + '"><div class="pdv-tab-nadpis">V TABULKÁCH</div><div class="pdv-tab-list">' + tabulky.map((t) =>
      '<div class="pdv-tab"><span class="pdv-misto">' + esc(t.misto) + '</span><div class="pdv-text"><span class="pdv-nazev">' + esc(t.tym) + '</span><span class="pdv-body">' + esc(t.body) + bodu(t.body) + '</span></div></div>').join('') +
      '</div>' + (tabulky.length === 1 ? '<div class="pdv-ucet">@' + esc(velkymi(c.ucet)) + '</div>' : '') + '</div>'
    : '<div class="pdv-paticka"><span class="pdv-carka"></span><span>FK AGRO VNOROVY</span><i></i><span>@' + esc(velkymi(c.ucet)) + '</span></div>';
  // místo na zápasy: strana − hlavička − spodek − červená linka, legenda a okraje (a v příběhu bezpečná oblast 290 px)
  const misto = (pribeh ? 1920 - 530 - 290 : 1350 - 280) - (tabulky.length ? 108 : 48) - 78;
  const listy = rozdelVysledky(zapasy, misto);
  return listy.map((l, i) => '<div class="pdv pdv-' + druh + '"><div class="pdv-hlava"><div class="pdv-latka"></div><div class="pdv-zavoj"></div><div class="pdv-hlava-obsah">' +
    '<div class="pdv-znacka"><div class="pdv-klub-znak"><img src="' + c.znaky + 'vnorovy.png" alt=""></div><span class="pdv-klub">FK AGRO VNOROVY</span>' +
      (listy.length > 1 ? '<span class="pdv-strana">' + (i + 1) + ' / ' + listy.length + '</span>' : '') + '</div>' +
    '<div class="pdv-nadpis' + (d.nadpis.length > 19 ? ' pdv-dlouhy' : '') + '">' + pole('nadpis', d.nadpis) + '</div><div class="pdv-datum">' + pole('datum', d.datum) + '</div></div></div>' +
    '<div class="pdv-papir"><div class="pdv-legenda"><span class="pdv-nazev">JAK JSME HRÁLI</span><span class="pdv-cara"></span><span class="pdv-nase">NAŠE GÓLY VŽDY PRVNÍ</span></div>' +
    '<div class="pdv-seznam pdv-' + l.rezim + (l.rezim === 'tri' ? ' pdv-volny' : '') + '">' + l.zapasy.map(kresli[l.rezim] || radek).join('') + '</div></div>' + spodek +
    (pribeh ? '<div class="pdv-bezpeci"><div class="pdv-latka"></div></div>' : '') + '</div>');
}
