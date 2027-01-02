// Studio – čisté funkce bez prohlížeče (test testy/test_studio.mjs): zápas → hodnoty do šablon, co se zrovna hodí,
// minuta gólu, sestava z textu snímku, popisky k příspěvku a hotové karusely.

import { DNY, DNY_KR, MESICE, MESICE_1, dm, hhmm, klub, pulnoc, terminDatum, isoDatum, pridejDny } from '../../js/pomocne.js';
import { nazevNaPlakat, vikendZapasu, casZTextu } from '../../js/plakat.js';

export const TYMY = { A: 'A tým', B: 'B tým', dorost: 'Dorost' };
/** Týmy, které v rozlosování nejsou – jdou vybrat u vlastního zápasu. */
export const MLADEZ = ['Starší žáci', 'Mladší žáci', 'Starší přípravka', 'Mladší přípravka', 'Minipřípravka'];
/** Tým → jméno souboru společné fotky: A, B, dorost, „Starší žáci“ → starsi-zaci. */
export const klicTymu = (t) => (TYMY[t] ? t : String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^[^a-z]+|-+$/g, '').slice(0, 20));
export const SKUPINY = [
  ['dnes', 'Den zápasu'], ['zitra', 'Den zápasu'], ['stream', 'Den zápasu'], ['prichod', 'Den zápasu'], ['vykop', 'Den zápasu'],
  ['sestava', 'Sestava'],
  ['gol', 'Během zápasu'], ['inkasovali', 'Během zápasu'], ['polocas', 'Během zápasu'], ['moment', 'Během zápasu'],
  ['konec', 'Po zápase'], ['hrac', 'Po zápase'],
  ['vikend', 'Víkend a klub'], ['klub', 'Víkend a klub'],
  ['karusel', 'Karusel']
];
/** Oddíly na stránce Vytvořit. Sestava patří k zápasu, je jen na stránce Zápas (Michal: „ať se to neplete“). */
export const ODDILY = [...new Set(SKUPINY.map((s) => s[1]))].filter((o) => o !== 'Sestava');
export const oddilSkupiny = (sk) => (SKUPINY.find((s) => s[0] === sk) || [])[1] || 'Víkend a klub';

/** Indexy stran karuselu označených do příběhu, vzestupně ([] = žádnou nikdo neoznačil). Starší rozdělaná práce má jednu v pribehStrana. */
export const vybraneStrany = (p) => (p.pribehStrany || (p.pribehStrana >= 0 ? [p.pribehStrana] : [])).filter((i, j, l) => p.strany[i] && l.indexOf(i) === j).sort((a, b) => a - b);

/** Pole, která jdou v editoru přepsat: popisek a jestli patří k zápasu (ta jsou předvyplněná). */
export const POLE = {
  nadpis: ['Nadpis'], text: ['Text', 'dlouhe'], jmeno: ['Jméno'], cislo: ['Číslo'], strelec: ['Střelec'], minuta: ['Minuta'],
  domaci: ['Domácí', 'zapas'], hoste: ['Hosté', 'zapas'], souper: ['Soupeř', 'zapas'], den: ['Den', 'zapas'], datum: ['Datum', 'zapas'],
  cas: ['Čas', 'zapas'], misto: ['Místo', 'zapas'], tym: ['Tým', 'zapas'], soutez: ['Soutěž', 'zapas'], kolo: ['Kolo', 'zapas'], trener: ['Trenér', 'zapas']
};
export const nazevPole = (p) => p.replace('?', '');
export const maPole = (s, p) => (s.pole || []).some((x) => nazevPole(x) === p);
/** Šablona ukazuje skóre rozehraného nebo odehraného zápasu. */
export const maSkore = (s) => ['gol', 'inkasovali', 'polocas', 'konec', 'hrac'].indexOf(s.skupina) >= 0;

const HODINA = 36e5;
export const cas = (z) => Date.parse(z.zacatek);
const velke = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

// ---------------------------------------------------------------- zápas

/** „SK Podlužan Prušánky“ → „Prušánky“, „FK Hodonín "B"“ → „Hodonín B“ – jako na plakátu, ale s malými písmeny. */
export function nazevSoupere(n) {
  const cely = klub(n) || '', kratky = nazevNaPlakat(n), i = cely.toLocaleUpperCase('cs').indexOf(kratky);
  return i >= 0 && kratky ? cely.slice(i, i + kratky.length) : cely;
}

/** „6. liga dospělí JmKFS (B)“ → „6. liga JmKFS“, „9. liga dospělí sk. C“ → „9. liga“ */
export const kratkaSoutez = (s) => String(s || '').replace(/\s*\([^)]*\)\s*$/, '').replace(/\s+sk\.\s*\S+$/i, '').replace(/\s+dospěl[íý](?:ch)?/i, '').replace(/\s+/g, ' ').trim();

export function skoreZapasu(z, prubeh) {
  if (prubeh) return z.doma ? [prubeh.nase || 0, prubeh.jejich || 0] : [prubeh.jejich || 0, prubeh.nase || 0];
  const m = /^\s*(\d+)\s*[:–-]\s*(\d+)/.exec(z.vysledek || '');
  return m ? [+m[1], +m[2]] : null;
}

/** 'vyhra' | 'remiza' | 'prohra' | '' (bez skóre). */
export function vysledekProNas(z, prubeh) {
  const s = skoreZapasu(z, prubeh);
  if (!s) return '';
  const r = z.doma ? s[0] - s[1] : s[1] - s[0];
  return r > 0 ? 'vyhra' : r < 0 ? 'prohra' : 'remiza';
}

/**
 * Smí na obrázku být panter? Jen k radosti: ne u inkasovaného gólu a ne k prohranému zápasu. Průběžně nepříznivé skóre prohra není –
 * náš gól na 1:2 pořád těší; výsledek a hráč zápasu ale znamenají konec.
 */
export function smiPanter(s, z, prubeh, ted) {
  if (s.skupina === 'inkasovali' || s.id === 'konec_prohra') return false;
  if (!z || !(maSkore(s) || s.skupina === 'moment') || vysledekProNas(z, prubeh) !== 'prohra') return true;
  return s.skupina !== 'konec' && s.skupina !== 'hrac' && !z.vysledek && ['zitra', 'dnes', 'pred', 'hraje'].indexOf(faze(z, ted)) >= 0;
}

/** Výsledek slovy z našeho pohledu – na tlačítko před zveřejněním („Vyhráli jsme 3:1, soupeř Dubňany“). */
export function vetaVysledku(s, z, prubeh, souper) {
  const sk = maSkore(s) && skoreZapasu(z, prubeh);
  if (!sk) return '';
  const slova = s.skupina === 'konec' || s.skupina === 'hrac' ? { vyhra: 'Vyhráli jsme', remiza: 'Remíza', prohra: 'Prohráli jsme' } : { vyhra: 'Vedeme', remiza: 'Je to', prohra: 'Prohráváme' };
  return slova[vysledekProNas(z, prubeh)] + ' ' + (z.doma ? sk : sk.slice().reverse()).join(':') + ', soupeř ' + (souper || nazevSoupere(z.doma ? z.hoste : z.domaci));
}

/** Hodnoty do šablon ze zápasu, skóre z hřiště a sestavy. Znaky a fotky doplní stránka. */
export function hodnotyZapasu(z, prubeh, sestava) {
  const t = cas(z), d = new Date(t), nas = z.tym === 'B' ? 'FK Agro Vnorovy B' : 'FK Agro Vnorovy';
  const souper = nazevSoupere(z.doma ? z.hoste : z.domaci), sk = skoreZapasu(z, prubeh) || [0, 0];
  const goly = prubeh ? prubeh.goly || [] : (z.goly || []).filter((g) => g.nase !== false).map((g) => ({ min: g.min, jmeno: g.hrac || g.jmeno || '' }));
  const posledni = goly[goly.length - 1] || {};
  const s = sestava || {};
  return {
    nas, souper, domaci: z.doma ? nas : souper, hoste: z.doma ? souper : nas,
    skore: sk.join(':'), goly_domaci: sk[0], goly_hoste: sk[1],
    tym: TYMY[z.tym] || z.nazevTymu || z.tym || '', soutez: kratkaSoutez(z.soutez), kolo: z.kolo || '',
    den: Number.isFinite(t) ? DNY[d.getDay()] : '', datum: Number.isFinite(t) ? d.getDate() + '. ' + MESICE[d.getMonth()] : '', cas: Number.isFinite(t) ? hhmm(t) : '',
    misto: z.doma && (!z.misto || /vnorov/i.test(z.misto)) ? 'Agro aréna Vnorovy' : z.misto || '',
    strelec: posledni.jmeno || '', minuta: posledni.min || '',
    strelci: goly.filter((g) => g.jmeno).map((g) => ({ min: g.min, jmeno: g.jmeno })),
    zaklad: (s.zaklad || []).filter((p) => p.jmeno), nahradnici: (s.nahradnici || []).filter((p) => p.jmeno), trener: s.trener || '', rozestaveni: s.rozestaveni || ''
  };
}

/** Zápas, který má Studio ukázat: dnešní (nejbližší výkopu), pak skončený před méně než 20 h, jinak další, nakonec poslední. */
export function vychoziZapas(zapasy, ted) {
  const l = zapasy.filter((z) => Number.isFinite(cas(z))).sort((a, b) => cas(a) - cas(b));
  const dnes = l.filter((z) => pulnoc(cas(z)) === pulnoc(ted));
  // druhý dnešní zápas přebírá hodinu před výkopem, do té doby platí ten první
  if (dnes.length) return dnes.filter((z) => cas(z) - ted < HODINA).pop() || dnes[0];
  return l.filter((z) => cas(z) <= ted && ted - cas(z) < 20 * HODINA).pop() || l.find((z) => cas(z) > ted) || l[l.length - 1] || null;
}

/** Nejbližší zápas každého týmu (dnešní, právě skončený, jinak další) – áčko, béčko, dorost, pak ostatní podle času. */
export function nejblizsiZapasy(zapasy, ted) {
  const poradi = Object.keys(TYMY), kde = (z) => { const i = poradi.indexOf(z.tym); return i < 0 ? poradi.length : i; };
  return [...new Set(zapasy.map((z) => z.tym))].map((t) => vychoziZapas(zapasy.filter((z) => z.tym === t), ted)).filter((z) => z && ted - cas(z) < 30 * HODINA)
    .sort((a, b) => kde(a) - kde(b) || cas(a) - cas(b));
}

/** Kde zápas zrovna je: klid · zitra · dnes · pred (do 90 min) · hraje · po (do dalšího večera). */
export function faze(z, ted) {
  if (!z || !Number.isFinite(cas(z))) return 'klid';
  const zbyva = cas(z) - ted;
  if (zbyva > 0) {
    if (pulnoc(cas(z)) === pulnoc(ted)) return zbyva <= 1.5 * HODINA ? 'pred' : 'dnes';
    return pulnoc(cas(z)) === pridejDny(pulnoc(ted), 1) ? 'zitra' : 'klid';
  }
  if (-zbyva < 1.92 * HODINA) return 'hraje';
  return -zbyva < 30 * HODINA ? 'po' : 'klid';
}

/** Sady: šablony, které k sobě ladí. První je výchozí – jde i bez fotek a panter zůstane vzácný (Michal: jen když je radost). Zápas drží jednu od pozvánky po výsledek; remíza, prohra a hráč zápasu jsou společné. */
export const SADY = [
  { id: 'dres', nazev: 'Dres', popis: 'Velké písmo na dresu. Hotové i bez fotek.', dnes: ['dnes_znaky'], stream: ['stream_pismo'], sestava: ['sestava_spolecne'],
    gol: ['gol_pismo'], polocas: ['polocas_pismo'], vyhra: ['konec_vyhra_pismo'], moment: ['moment_pohlednice'] },
  { id: 'fotka', nazev: 'Fotka', popis: 'Velká fotka a pod řezem skóre pořád na stejném místě.', dnes: ['dnes_rez'], stream: ['stream_rez'], sestava: ['sestava_tvar'],
    gol: ['gol_foto'], polocas: ['polocas_foto'], vyhra: ['konec_vyhra_foto'], moment: ['moment_pres_celou'] },
  { id: 'panter', nazev: 'Panter', popis: 'Bílá karta a za ní panter. V celé kráse jen u prvního gólu a u výhry.', dnes: ['dnes_panter'], stream: ['stream_panter'], sestava: ['sestava_tym', 'sestava_usi'],
    gol: ['gol_panter', 'gol_za_skore'], polocas: ['polocas_tabule'], vyhra: ['konec_vyhra_panter'], moment: ['moment_pohlednice'] }
];
export const sada = (id) => SADY.find((s) => s.id === id) || SADY[0];
const DIL_SADY = { dnes: 'dnes', stream: 'stream', sestava: 'sestava', gol: 'gol', polocas: 'polocas', konec: 'vyhra', moment: 'moment' };
/** Stejná věc ve všech třech vzhledech: [{ id sady, nazev, sablona, je }]. Prázdné = vzhledy nemá (remíza, přehledy, klub). */
export function vzhledy(s, idSady) {
  const k = DIL_SADY[s.skupina];
  if (!k || (k === 'vyhra' && s.id.indexOf('konec_vyhra') !== 0)) return [];
  const ma = SADY.filter((x) => x[k].indexOf(s.id) >= 0), ted = ma.find((x) => x.id === idSady) || ma[0];
  return SADY.map((x) => ({ id: x.id, nazev: x.nazev, sablona: x === ted ? s.id : x[k][0], je: x === ted }));
}
/** K čemu obrázek je, ne jak se jmenuje vzhled: „Pozvánka“, „Gól“, „Tabulka“. */
export const kCemu = (s) => ({ dnes: 'Pozvánka', stream: 'Přenos', sestava: 'Sestava', gol: 'Gól', inkasovali: 'Inkasovali', polocas: 'Poločas', konec: 'Výsledek', hrac: 'Hráč zápasu', moment: 'Ze hřiště' })[s.skupina] || (/^tabulka_/.test(s.id) ? 'Tabulka' : s.nazev.split(/ – |: /)[0]);
/** Co jde i do příspěvků, když se začíná: přehledy, výsledky a klubové věci obojí, průběh zápasu jen do příběhu. */
export const vychoziKam = (s) => (!s.prispevek ? 'pribeh' : !s.pribeh ? 'prispevek' : /^(vikend|konec|hrac|klub)$/.test(s.skupina) ? 'oboje' : 'pribeh');
/** Sada zápasu: vybraná, jinak ta, kterou měl tým v posledním dřívějším zápase. `sady` = {idZapasu: idSady}. */
export function sadaZapasu(z, sady, zapasy) {
  const zna = (id) => SADY.some((s) => s.id === sady[id]);
  if (zna(z.id)) return sady[z.id];
  const l = zapasy.filter((x) => x.tym === z.tym && zna(x.id) && cas(x) < cas(z)).sort((a, b) => cas(b) - cas(a));
  return l.length ? sady[l[0].id] : SADY[0].id;
}
/** Šablona ke kolikátému našemu gólu: první dostane tu hlavní, další už klidnější. */
export const sablonaGolu = (idSady, nase) => { const l = sada(idSady).gol; return l[Math.min(Math.max(nase, 1), l.length) - 1]; };
export const sablonyKonce = (vysledek, idSady) => (vysledek === 'remiza' || vysledek === 'prohra' ? ['konec_' + vysledek] : sada(idSady).vyhra.concat(vysledek ? [] : ['konec_remiza', 'konec_prohra']));
/** Celý zápas v jedné sadě, jak jde za sebou. */
export const celaSada = (idSady, vysledek) => { const s = sada(idSady); return [].concat(s.dnes, s.stream, s.sestava, s.gol, s.polocas, sablonyKonce(vysledek || 'vyhra', idSady), 'hrac_zapasu'); };

const HODI_SE = { klid: ['prehled', 'program', 'vysledky', 'narozeniny'], zitra: ['#dnes', '#stream', 'program', 'prehled'], dnes: ['#dnes', '#stream', '#sestava'], pred: ['#sestava', '#stream', '#dnes'],
  hraje: ['#gol', '#polocas', '#moment'], po: ['KONEC', 'hrac_zapasu', '#moment', 'vysledky'] };
export const hodiSe = (f, vysledek, idSady) => (HODI_SE[f] || HODI_SE.klid).flatMap((id) => (id === 'KONEC' ? sablonyKonce(vysledek, idSady) : id[0] === '#' ? sada(idSady)[id.slice(1)] : [id]));
/** Závěrečné šablony jen podle výsledku – po prohře se nenabízí radost. */
export const hodiSeVysledku = (s, vysledek) => s.skupina !== 'konec' || !vysledek || s.id.indexOf('konec_' + vysledek) === 0;
/** Šablony ze sady zápasu první, zbytek v původním pořadí. */
export const sadaPrvni = (l, idSady) => { const v = celaSada(idSady).concat(sada(idSady).moment); return l.filter((s) => v.indexOf(s.id) >= 0).concat(l.filter((s) => v.indexOf(s.id) < 0)); };

/** Obrázek připravený dopředu má vyjít až v den zápasu: pozvánka a přenos v 9:00 (brzký výkop o 3 hodiny dřív), sestava hodinu před
 *  výkopem. 0 = nemá doporučený čas, zápas je dnes nebo dál, než jde plánovat (motor: 60 dní). */
export function vhodnyCas(skupina, z, ted) {
  const t = z ? cas(z) : NaN;
  if (!(t > ted) || pulnoc(t) === pulnoc(ted) || t - ted > 59 * 864e5) return 0;
  return skupina === 'sestava' ? t - HODINA : skupina === 'dnes' || skupina === 'stream' ? Math.min(new Date(t).setHours(9, 0, 0, 0), t - 3 * HODINA) : 0;
}

/** Minuta právě padlého gólu (přestávka 15 min); po skončení a dlouho předem prázdná. */
export function minutaGolu(z, ted) {
  const m = Math.floor((ted - cas(z)) / 6e4) + 1;
  if (!(m > 0 && m < 130)) return '';
  if (m <= 45) return m;
  if (m <= 62) return m <= 49 ? '45+' + (m - 45) : 45;
  return m - 17 <= 90 ? m - 17 : '90+' + Math.min(9, m - 107);
}

/** Zápasy celého víkendu (sobota, neděle a okolní dny) pro Program a Výsledky. */
export function zapasyVikendu(zapasy, z, prubehy) {
  if (!z || !Number.isFinite(cas(z))) return [];
  const v = vikendZapasu(cas(z));
  return zapasy.filter((x) => Number.isFinite(cas(x)) && vikendZapasu(cas(x)) === v).sort((a, b) => cas(a) - cas(b)).slice(0, 6).map((x) => {
    const t = cas(x), sk = skoreZapasu(x, prubehy && prubehy[x.id]);
    return { tym: TYMY[x.tym] || x.nazevTymu || '', souper: nazevSoupere(x.doma ? x.hoste : x.domaci), doma: !!x.doma, den: DNY_KR[new Date(t).getDay()] + ' ' + dm(t), cas: hhmm(t), skore: sk ? sk.join(':') : '' };
  });
}

/** „27.–28. března“ */
export function datumVikendu(z) {
  if (!z || !Number.isFinite(cas(z))) return '';
  const a = new Date(terminDatum(vikendZapasu(cas(z)))), b = new Date(pridejDny(a.getTime(), 1));
  return a.getMonth() === b.getMonth() ? a.getDate() + '.–' + b.getDate() + '. ' + MESICE[b.getMonth()] : a.getDate() + '. ' + MESICE[a.getMonth()] + ' – ' + b.getDate() + '. ' + MESICE[b.getMonth()];
}

// ---------------------------------------------------------------- přehled zápasů v kartičkách (týden, měsíc, příprava)

const MLADEZ_PLAKAT = { 'ST. ŽÁCI': 'Starší žáci', 'ML. ŽÁCI': 'Mladší žáci', 'ST. PŘÍPRAVKA': 'Starší přípravka', 'ML. PŘÍPRAVKA': 'Mladší přípravka' };
/** „VESELÍ NAD MORAVOU“ → „Veselí nad Moravou“, „HR. LHOTA/LIPOV“ → „Hr. Lhota/Lipov“ */
const zVerzalek = (s) => String(s || '').toLocaleLowerCase('cs').replace(/(^|[\s/-])(\p{L})/gu, (m, a, b) => a + b.toLocaleUpperCase('cs')).replace(/(\S\s)(Nad|Pod|U|N\.)(?=\s)/g, (m, a, b) => a + b.toLowerCase());
/** Mládež z rozlosování na plakát (js/plakat_data.js MLADEZ: sobota → doma, venku, tyden) jako zápasy. */
export function mladezZapasy(mladez) {
  return Object.keys(mladez || {}).flatMap((so) => {
    const m = mladez[so], rok = +so.slice(0, 4), sobota = terminDatum(so);
    const zapas = (r, doma, t) => { const s = zVerzalek(r), nas = 'FK Agro Vnorovy'; return { souper: s, doma, domaci: doma ? nas : s, hoste: doma ? s : nas, zacatek: new Date(t).toISOString() }; };
    const vikend = (den, cs) => { const c = /(\d{1,2}):(\d{2})/.exec(cs) || [0, 0, 0], d = new Date(pridejDny(sobota, /^ne/i.test(den) ? 1 : /^p[aá]/i.test(den) ? -1 : 0)); d.setHours(+c[1], +c[2]); return d.getTime(); };
    return (m.doma || []).map((r) => Object.assign({ tym: r[0] }, zapas(r[1], true, vikend(r[3], r[4])))).concat((m.venku || []).map((r) => Object.assign({ tym: r[0] }, zapas(r[1], false, vikend(r[3], r[3])))),
      (m.tyden || []).map((r) => Object.assign({ tym: r[0] }, zapas(r[2], !!r[1], casZTextu(r[3], r[4], rok)))));
  }).filter((z) => Number.isFinite(cas(z))).map((z) => Object.assign(z, { id: 'ml:' + z.tym + z.zacatek, tym: MLADEZ_PLAKAT[z.tym] || zVerzalek(z.tym), mladez: true }));
}

const pondeli = (t) => pridejDny(pulnoc(t), -((new Date(t).getDay() + 6) % 7));
const klicObdobi = (typ, t) => (typ === 'mesic' ? isoDatum(t).slice(0, 7) : isoDatum(pondeli(t)));
const rozsah = (a, b) => { const x = new Date(a), y = new Date(b), m = (d) => MESICE[d.getMonth()]; return pulnoc(a) === pulnoc(b) ? x.getDate() + '. ' + m(x) : x.getDate() + '.' + (x.getMonth() === y.getMonth() ? '–' : ' ' + m(x) + ' – ') + y.getDate() + '. ' + m(y); };
/** Zápasy mimo rozlosování, které nejsou turnaj = příprava. */
const priprava = (z) => !!z.vlastni && !/turnaj|poh[aá]r/i.test(z.soutez || '');
const vTymu = (z, tym) => !tym || (tym === 'mladez' ? !TYMY[z.tym] : z.tym === tym);
/** Období, která mají od dneška nějaký zápas: [{ klic, nazev, pocet }] – týdny „23.–29. března“, nebo měsíce „březen 2027“. */
export function obdobiSeZapasy(zapasy, typ, tym, ted) {
  const od = klicObdobi(typ, ted), pocty = {};
  zapasy.filter((z) => vTymu(z, tym)).forEach((z) => { const k = klicObdobi(typ, cas(z)); if (k >= od) pocty[k] = (pocty[k] || 0) + 1; });
  return Object.keys(pocty).sort().map((k) => ({ klic: k, pocet: pocty[k], nazev: typ === 'mesic' ? MESICE_1[+k.slice(5) - 1] + ' ' + k.slice(0, 4) : rozsah(terminDatum(k), pridejDny(terminDatum(k), 6)) }));
}
/**
 * Přehled: volba { typ: 'tyden' | 'mesic' | 'priprava', od?: klíč období, tym?: '' | 'A' | 'B' | 'dorost' | 'mladez' | jiný tým }.
 * → { nadpis, datum, od, zapasy: [{ tym, stitek, souper, doma, den, cas }] }. Bez `od` nejbližší období, ve kterém se hraje.
 * Odehraný zápas má místo času výsledek.
 */
export function prehledZapasu(zapasy, volba, ted, prubehy) {
  const o = volba || {}, typ = o.typ || 'tyden', l = zapasy.filter((z) => Number.isFinite(cas(z)) && vTymu(z, o.tym)).sort((a, b) => cas(a) - cas(b));
  let vyber, od = '', nadpis = 'CO NÁS ČEKÁ', datum = '';
  if (typ === 'priprava') {
    vyber = l.filter((z) => priprava(z) && cas(z) >= pulnoc(ted)); nadpis = 'PŘÍPRAVA';
    if (vyber.length) datum = rozsah(cas(vyber[0]), cas(vyber[vyber.length - 1]));
  } else {
    const obdobi = obdobiSeZapasy(l, typ, '', ted);
    od = (obdobi.find((x) => x.klic === o.od) || obdobi[0] || { klic: klicObdobi(typ, ted) }).klic;
    // po víkendu se rovnou nabídne další týden, v neděli večer už nemá smysl ten končící
    if (typ === 'tyden' && !o.od && obdobi[1] && !l.some((z) => klicObdobi(typ, cas(z)) === od && cas(z) > ted)) od = obdobi[1].klic;
    vyber = l.filter((z) => klicObdobi(typ, cas(z)) === od);
    if (typ === 'mesic') { nadpis = MESICE_1[+od.slice(5) - 1].toLocaleUpperCase('cs'); datum = od.slice(0, 4); } else datum = rozsah(terminDatum(od), pridejDny(terminDatum(od), 6));
  }
  const jeden = new Set(vyber.map((z) => z.tym)).size === 1, jmeno = (z) => TYMY[z.tym] || z.nazevTymu || z.tym || '';
  if (jeden) datum = [jmeno(vyber[0]), datum].filter(Boolean).join(' · ');
  return { nadpis, datum, od, zapasy: vyber.map((z) => {
    const t = cas(z), sk = t + 72e5 < ted && skoreZapasu(z, prubehy && prubehy[z.id]), d = new Date(t);
    return { tym: jmeno(z), stitek: jeden ? (z.kolo ? z.kolo + '. kolo' : priprava(z) ? 'Příprava' : kratkaSoutez(z.soutez) || jmeno(z)) : jmeno(z), souper: nazevSoupere(z.doma ? z.hoste : z.domaci), doma: !!z.doma,
      den: DNY_KR[d.getDay()] + ' ' + dm(t), cas: sk ? sk.join(':') : d.getHours() || d.getMinutes() ? hhmm(t) : '' };
  }) };
}

export function kdyKratce(t, ted) {
  const d = Math.round((pulnoc(t) - pulnoc(ted)) / 864e5);
  return (d === 0 ? 'dnes' : d === 1 ? 'zítra' : d === -1 ? 'včera' : DNY_KR[new Date(t).getDay()] + ' ' + dm(t)) + ' ' + hhmm(t);
}

// ---------------------------------------------------------------- sestava z textu

export const bezDia = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

function vzdalenost(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let r = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const n = [i];
    for (let j = 1; j <= b.length; j++) n[j] = Math.min(r[j] + 1, n[j - 1] + 1, r[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    r = n;
  }
  return r[b.length];
}
/** OCR občas splete písmeno: krátké slovo musí sedět přesně, od 5 písmen smí jedna chyba, od 8 dvě. */
function sedi(a, b) { const d = b.length >= 8 ? 2 : b.length >= 5 ? 1 : 0; return a === b || (d > 0 && vzdalenost(a, b, d) <= d); }

const NEJMENO = /^(fk|sk|tj|fc|agro|vnorovy|sestava|sestavy|zakladni|zaklad|nahradnik|nahradnici|lavicka|stridani|stridajici|trener|treneri|vedouci|asistent|kapitan|brankar|obrance|zaloznik|utocnik|obrana|zaloha|utok|domaci|hoste|zapas|kolo|liga|rozhodci|delegat|dres|cislo|hrac|hraci|jmeno|minuta|gol|goly|karta|karty|cervena|zluta|dorost|muzi|tym)$/;
const ZACATEK = [[/nahradni|stridaj|lavic/, 'nahradnici'], [/zakladn|zahajovac|start\w* sestav|^sestava/, 'zaklad'], [/trener/, 'trener'], [/vedouci|rozhodci|delegat|asistent/, 'nic']];

/**
 * Text ze snímku (nebo vložený) + známí hráči [{jmeno: 'Adam Novák', cislo?}] → { zaklad, nahradnici, trener, navic }.
 * Hráč = { jmeno, cislo, kapitan, brankar, jiste }. `navic` = jména, která v seznamu hráčů nejsou, když se jinak většina
 * našla (druhý tým na snímku) – stránka je nabídne k přidání.
 */
export function rozeberSestavu(text, hraci) {
  const znami = (hraci || []).map((h) => { const s = bezDia(h.jmeno).split(/[\s.]+/).filter(Boolean); return { h, krestni: s[0] || '', prijmeni: s.slice(1).length ? s.slice(1) : s }; });
  const ven = { zaklad: [], nahradnici: [], trener: '', navic: [] }, videno = new Set();
  let oddil = '', cekaCislo = '';
  const radky = String(text || '').split(/\r?\n/).map((r) => r.replace(/[|•·;,\t]+/g, ' ').replace(/\s+/g, ' ').trim()).filter(Boolean);
  radky.forEach((radek) => {
    const cisty = bezDia(radek);
    const z = ZACATEK.find((x) => x[0].test(cisty));
    if (z) oddil = z[1];
    if (oddil === 'nic') { if (z) return; oddil = 'nahradnici'; }
    const slova = radek.split(' '), cista = slova.map((s) => bezDia(s).replace(/[^a-z0-9.'-]/g, ''));
    const pouzita = new Array(slova.length).fill(false), nalezy = [];
    // známí hráči: příjmení (i dvouslovné), křestní nebo iniciála těsně vedle
    for (let i = 0; i < slova.length; i++) {
      if (pouzita[i]) continue;
      let nej = null;
      znami.forEach((k) => {
        const n = k.prijmeni.length;
        if (i + n > slova.length || !k.prijmeni.every((p, j) => !pouzita[i + j] && sedi(cista[i + j].replace(/\.$/, ''), p))) return;
        const vedle = [i - 1, i + n].filter((j) => j >= 0 && j < slova.length && !pouzita[j]);
        const cele = vedle.find((j) => sedi(cista[j].replace(/\.$/, ''), k.krestni) && cista[j].length > 1);
        const inic = vedle.find((j) => /^[a-z]\.?$/.test(cista[j]) && cista[j][0] === k.krestni[0]);
        const jine = cele === undefined && inic === undefined && vedle.some((j) => /^[a-z'-]{3,}$/.test(cista[j]) && !NEJMENO.test(cista[j]) && /^\p{Lu}/u.test(slova[j]));
        const body = n * 2 + (cele !== undefined ? 3 : inic !== undefined ? 2 : 0) - (jine ? 2 : 0) + (k.prijmeni.every((p, j) => cista[i + j] === p) ? 0.5 : 0);
        if (!nej || body > nej.body) nej = { k, n, body, kr: cele !== undefined ? cele : inic, stejne: false, jine };
        else if (body === nej.body) nej.stejne = true;
      });
      if (!nej) continue;
      for (let j = 0; j < nej.n; j++) pouzita[i + j] = true;
      if (nej.kr !== undefined) pouzita[nej.kr] = true;
      nalezy.push({ od: Math.min(i, nej.kr === undefined ? i : nej.kr), do: Math.max(i + nej.n - 1, nej.kr === undefined ? 0 : nej.kr), jmeno: nej.k.h.jmeno, vychoziCislo: nej.k.h.cislo, znamy: true, jiste: !nej.stejne && !nej.jine });
      i += nej.n - 1;
    }
    // neznámá jména: dvě a víc slov s velkým písmenem za sebou
    for (let i = 0; i < slova.length; i++) {
      let j = i;
      while (j < slova.length && !pouzita[j] && /^\p{Lu}[\p{L}'’-]*\.?$/u.test(slova[j]) && !NEJMENO.test(cista[j].replace(/\.$/, '')) && !/^\(?[bck]\)?$/i.test(slova[j])) j++;
      if (j - i >= 2 && j - i <= 4) nalezy.push({ od: i, do: j - 1, jmeno: slova.slice(i, j).map(hezky).join(' '), znamy: false, jiste: false });
      i = Math.max(i, j - (j > i ? 1 : 0));
    }
    nalezy.sort((a, b) => a.od - b.od);
    const cisla = cista.map((c, i) => (!pouzita[i] && /^\d{1,2}\.?$/.test(c) && +c.replace('.', '') > 0 ? { i, c: +c.replace('.', '') } : null)).filter(Boolean);
    if (!nalezy.length) { cekaCislo = cisla.length === 1 && slova.length === 1 ? cisla[0].c : ''; return; }
    nalezy.forEach((n, k) => {
      const klic = bezDia(n.jmeno);
      if (videno.has(klic)) return;
      if (oddil === 'trener') { if (!ven.trener) ven.trener = n.jmeno; videno.add(klic); if (k === nalezy.length - 1) oddil = ven.zaklad.length >= 11 ? 'nahradnici' : ''; return; }
      videno.add(klic);
      const pred = k ? nalezy[k - 1].do : -1, za = k < nalezy.length - 1 ? nalezy[k + 1].od : slova.length;
      const vlevo = cisla.filter((c) => c.i < n.od && c.i > pred).pop(), vpravo = cisla.find((c) => c.i > n.do && c.i < za);
      const okoli = cista.slice(n.do + 1, za).join(' ') + ' ' + cista.slice(pred + 1, n.od).join(' ') + ' ' + slova.slice(pred + 1, za).join(' ');
      const hrac = { jmeno: n.jmeno, cislo: vlevo ? vlevo.c : cekaCislo || (vpravo ? vpravo.c : n.vychoziCislo || ''), kapitan: /\((c|k)\)|(^|\s)(c|k)(\s|$)|kapitan/i.test(okoli), brankar: /\((b|g|gk)\)|(^|\s)gk(\s|$)|brankar/i.test(bezDia(okoli)), jiste: n.jiste, znamy: n.znamy };
      cekaCislo = '';
      (oddil === 'nahradnici' || ven.zaklad.length >= 11 ? ven.nahradnici : ven.zaklad).push(hrac);
    });
  });
  const vsichni = ven.zaklad.concat(ven.nahradnici);
  if (vsichni.filter((h) => h.znamy).length >= 8) {
    ven.navic = vsichni.filter((h) => !h.znamy);
    // bez jmen druhého týmu; kdo zbyl v základu nad 11, jde mezi náhradníky
    const jen = (l) => l.filter((h) => h.znamy);
    ven.zaklad = jen(ven.zaklad); ven.nahradnici = jen(ven.nahradnici);
    if (!/nahradni|stridaj|lavic/.test(bezDia(text)) && ven.zaklad.length < 11) ven.zaklad = ven.zaklad.concat(ven.nahradnici.splice(0, 11 - ven.zaklad.length));
  }
  if (ven.zaklad.length && !ven.zaklad.some((h) => h.brankar)) ven.zaklad[0].brankar = true;
  return ven;
}
const hezky = (s) => (s.length > 2 && s === s.toLocaleUpperCase('cs') ? s.charAt(0) + s.slice(1).toLocaleLowerCase('cs') : s);

/** Co na sestavě nesedí (před odesláním): počet, dvakrát stejné číslo nebo jméno, chybějící čísla. */
export function kontrolaSestavy(s) {
  const z = (s.zaklad || []).filter((p) => p.jmeno), n = (s.nahradnici || []).filter((p) => p.jmeno), vse = z.concat(n), ven = [];
  if (z.length !== 11) ven.push('V základu je ' + z.length + ' hráčů místo 11.');
  const dvakrat = (l) => [...new Set(l.filter((x, i) => x && l.indexOf(x) !== i))];
  dvakrat(vse.map((p) => p.jmeno)).forEach((j) => ven.push(j + ' je v sestavě dvakrát.'));
  dvakrat(vse.map((p) => String(p.cislo || ''))).forEach((c) => ven.push('Číslo ' + c + ' mají dva hráči.'));
  const bez = vse.filter((p) => !p.cislo).length;
  if (bez && bez < vse.length) ven.push('Bez čísla: ' + vse.filter((p) => !p.cislo).map((p) => p.jmeno).join(', ') + '.');
  return ven;
}

// ---------------------------------------------------------------- popisky

const ZNACKY = '\n\n❤️🖤 #fkagrovnorovy #vnorovy #fotbal #slovácko';
/** Dvě varianty popisku (věcná a hravější). Prohra bez hodnocení týmu – jen výsledek a poděkování. */
export function popisky(s, h, z) {
  const zapas = h.domaci + ' – ' + h.hoste, kdy = velke(h.den) + ' ' + h.datum + ' | ' + h.cas, info = zapas + '\n🗓️ ' + kdy + (h.misto ? '\n📍 ' + h.misto : '');
  const goly = (h.strelci || []).length ? '\n⚽ ' + h.strelci.map((g) => (g.min ? g.min + '. ' : '') + g.jmeno).join(', ') : '', doma = !z || z.doma;
  const vys = zapas + ' ' + h.skore + goly, jmena = (l) => (l || []).map((p) => p.jmeno).join(', ');
  const d = {
    dnes: ['Dnes hrajeme!\n\n' + info + '\n\nPřijďte nás podpořit.', (doma ? 'Dneska doma, dneska spolu.' : 'Dneska na cestě, ale nikdy sami.') + '\n\n' + info + '\n\nKdo ' + (doma ? 'přijde' : 'jede s námi') + '?'],
    stream: ['Zápas můžete sledovat živě na YouTube.\n\n' + info + '\n\nOdkaz najdete v profilu.', 'Nemůžete k hřišti? Hřiště přijde za vámi.\n\n' + info + '\n\nŽivý přenos na YouTube, odkaz v profilu.'],
    sestava: ['Naše dnešní sestava.\n\n' + (h.zaklad && h.zaklad.length ? jmena(h.zaklad) + (h.nahradnici && h.nahradnici.length ? '\n\nNáhradníci: ' + jmena(h.nahradnici) : '') + '\n\n' : '') + info, 'Jedenáctka je venku. Kdo dá dnes první gól?\n\n' + info],
    hrac: ['Hráč zápasu: ' + (h.jmeno || '') + '\n\n' + vys, (h.jmeno || 'Hráč zápasu') + ' dnes zářil. Souhlasíte s volbou?\n\n' + vys],
    vikend: s.id === 'vysledky' ? ['Výsledky našich týmů z tohoto víkendu.', 'Jeden víkend, jeden klub. Který zápas vás bavil nejvíc?'] : ['Program našich týmů na tento víkend.\n\nPřijďte nás podpořit.', 'Plán na víkend? Máme ho za vás.\n\nKterý zápas si nenecháte ujít?']
  };
  if (s.skupina === 'konec') {
    const v = s.id.indexOf('prohra') >= 0 ? 'prohra' : s.id.indexOf('remiza') >= 0 ? 'remiza' : 'vyhra';
    d.konec = { vyhra: ['Výhra!\n\n' + vys + '\n\nDěkujeme za podporu.', (doma ? 'Body zůstávají doma.' : 'Body jedou s námi domů.') + '\n\n' + vys + '\n\nKterý moment byl nejlepší?'],
      remiza: ['Remíza.\n\n' + vys + '\n\nDěkujeme za podporu.', 'Dělíme se o body.\n\n' + vys + '\n\nDíky všem u hřiště.'],
      prohra: ['Konec zápasu.\n\n' + zapas + ' ' + h.skore + '\n\nDěkujeme za podporu.', zapas + ' ' + h.skore + '\n\nDíky všem, kdo byli s námi. Uvidíme se u dalšího zápasu.'] }[v];
  }
  if (s.id === 'prehled') {
    const l = (h.zapasy || []).map((x) => '🗓️ ' + [velke(x.den), x.cas].filter(Boolean).join(' ') + ' · ' + (x.tym || x.stitek || 'FK Agro') + ' – ' + x.souper + (x.doma ? ' (doma)' : ' (venku)')).join('\n');
    d.vikend = [velke(String(h.nadpis || '').toLocaleLowerCase('cs')) + (h.datum ? ' · ' + h.datum : '') + '\n\n' + l + '\n\nPřijďte nás podpořit.', 'Kam na Agro? Máme to hezky pohromadě. 👇\n\n' + l + '\n\nNa který zápas se chystáte?'];
  }
  if (h.tabulka) {
    const my = h.tabulka.radky.find((r) => r.my), body = (n) => n + (n === 1 ? ' bod' : n > 1 && n < 5 ? ' body' : ' bodů'), kde = [h.tabulka.nazevTymu, h.tabulka.soutez].filter(Boolean).join(' · ');
    const vety = my ? my.poradi + '. místo, ' + body(my.body) + (my.skore ? ', skóre ' + my.skore : '') + '.' : '';
    d.vikend = ['Tabulka: ' + kde + '\n\n' + vety + '\n\nDíky, že jste s námi.', 'Jak si stojíme? 👀\n\n' + kde + '\n' + vety + '\n\nKolikátí budeme na konci sezony? Tipněte si do komentářů.'];
  }
  const x = d[s.skupina === 'zitra' ? 'dnes' : s.skupina] || [h.nadpis || '', h.text || ''];
  return x.map((t) => (t ? t + ZNACKY : ZNACKY.trim()));
}

// ---------------------------------------------------------------- karusely

export const KARUSELY = [
  { id: 'zapas', nazev: 'Zápas v obrazech', popis: 'titul, fotky, výsledek, závěr', strany: ['k_titul_foto', 'k_foto_cela', 'k_foto_cela', 'KONEC', 'k_zaver'] },
  { id: 'vikend', nazev: 'Víkend klubu', popis: 'výsledky všech týmů a fotky', strany: ['k_titul_pismo', 'vysledky', 'k_foto_popisek', 'k_foto_popisek', 'k_zaver'] },
  { id: 'tym', nazev: 'Představení týmu', popis: 'fotka týmu, číslo a pozvánka', strany: ['k_titul_foto', 'k_foto_popisek', 'k_cislo', 'k_zaver'] },
  { id: 'fotky', nazev: 'Jen fotky', popis: 'vybereš víc fotek, každá dostane stranu', strany: ['k_foto_cela', 'k_foto_cela', 'k_zaver'] }
];
/** Strany karuselu; bez zadaného skóre se strana s výsledkem vynechá (jinak by hlásila výhru 0:0). */
export const stranyKaruselu = (id, vysledek, idSady) => (KARUSELY.find((k) => k.id === id) || KARUSELY[0]).strany.filter((s) => s !== 'KONEC' || vysledek).map((s) => (s === 'KONEC' ? sablonyKonce(vysledek, idSady)[0] : s));

// ---------------------------------------------------------------- přístup z odkazu

/** Odkaz „…/studio/#pristup=…“ → { url, klic }, nebo null. Pustí jen adresu Apps Scriptu a klíč Studia. */
export function pristupZOdkazu(text) {
  const m = /#pristup=([^&\s]+)/.exec(String(text || ''));
  if (!m) return null;
  try {
    const p = JSON.parse(atob(decodeURIComponent(m[1])));
    return /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(p.url) && /^st_[0-9a-f]{64}$/.test(p.klic) ? { url: p.url, klic: p.klic } : null;
  } catch (e) { return null; }
}

/** YouTube odkaz k zápasu: jen https a youtube.com / youtu.be. */
export const jeYoutube = (s) => /^https:\/\/((www\.|m\.)?youtube\.com|youtu\.be)\/\S+$/i.test(String(s || '').trim());

/**
 * Je zásilka z fronty `x` { vzniklo, data } už v motoru jako položka `p`? Stejný obrázek nestačí: starší položka s jiným popiskem, lidmi
 * nebo časem je jiná věc a zásilka musí čekat dál. Jistota je číslo zásilky, které motor u položky vrátí; bez něj (starší motor) musí
 * sedět všechno, co odešlo. Hodiny zařízení se schválně neporovnávají, můžou jít špatně.
 */
export function jeOdeslana(x, p) {
  const d = x.data, lide = (l) => (l || []).map((u) => String(u).toLowerCase()).sort().join(), text = (t) => String(t || '').replace(/\r/g, '').trim(), l = p.plan || {}, kam = d.druh === 'pribeh' ? 'pribeh' : d.pribeh ? 'oboje' : 'prispevek';
  if (!p.moje || p.id === d.nahrazuje || p.druh !== d.druh || p.otisk !== d.otisk) return false;
  if (d.zasilka && p.zasilka) return p.zasilka === d.zasilka;
  return text(p.popisek) === text(d.popisek) && lide(p.oznacit) === lide(d.oznacit) && lide(p.spoluautori) === lide(d.spoluautori) && (!p.kam || p.kam === kam) && !(l.stav === 'ceka' && Math.abs(l.kdy - d.kdy) > 6e4);
}
