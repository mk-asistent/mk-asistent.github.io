// Studio – první stránka „Chystá se“: co čeká na tebe, co vyjde samo, co je hotové a co se ještě vyrábí, a nejbližší zápasy
// s obrázky. Jen nevydané věci; klepnutí na řádek otevře vždycky totéž okno vydání.

import { IKONY } from '../../js/ikony.js';
import { S, esc, hooky, zapas, zapasy, prubeh, vyberZapas, sadaPro, sablona, novaStrana, kresliNahled, nahledy, jineSkore, nactiPlan, mojeFronta, jeMichal, smiZverejnit, maAsistenta, chybaHtml, toast, nekdoJiny, noveOdJinych } from './jadro.js';
import { kartaZapasu, kresliZnaky, klikPrehled } from './prehled.js';
import { otevriVydani, presunProsle } from './vydani.js';
import { oknoVydani, volbaZKam } from './okno_vydani.js';
import { ukaz, ukazZFronty, polozka, naposledVyslo } from './polozky.js';
import { kresliObalku } from './obalky.js';
import * as C from './chysta_data.js';
import * as U from './udaje.js';

const STITEK = { plan: ['ok', 'Uloženo'], signal: ['ceka', 'Čeká na signál'], navrh: ['ceka', 'Ke schválení'], chyba: ['chyba', 'Nevyšlo'], bezi: ['plan', 'Zveřejňuje se'], uklada: ['plan', 'Ukládám…'], neulozeno: ['chyba', 'Neuloženo'] };
const ETAPA = { nachystano: 'klipy nachystané', drahy: 'skládá se' };
const ucty = (n) => (n ? n + (n === 1 ? ' účet' : n < 5 ? ' účty' : ' účtů') : '');
const bezHodin = (t) => t.replace(/ \d+:\d+$/, '');

/** Kdo za tím stojí, když to není ten, kdo se dívá. */
const kdoTo = (r) => { const k = nekdoJiny(r.kdo); return k && ({ navrh: 'navrhuje ', plan: 'plánuje ', bezi: 'plánuje ' }[r.stav] || '') + k; };
const klicNoveho = (r) => r.klic + '@' + r.kdy;
let jeNove = () => false;

function stitek(r) {
  const p = r.typ === 'polozka' && polozka(r.id), tise = S.odesila.find((x) => x.pro === r.klic && x.tise && !x.chyba);
  if (tise) return ['plan', tise.tise];
  if (p && jineSkore(p)) return ['chyba', 'Starý výsledek'];
  if (r.stav === 'navrh' && !jeMichal()) return ['ceka', 'Čeká na schválení'];
  if (r.vzkaz && r.vzkaz.text && !r.vzkaz.vyrizeno) return r.vzkaz.odpoved ? ['ceka', 'Claude odpověděl'] : ['plan', 'Upravuje Claude'];
  if (r.stav === 'plan' && nekdoJiny(r.kdo) && jeNove(klicNoveho(r))) return ['nove', 'Nové'];
  return STITEK[r.stav] || (r.prosly ? ['chyba', 'Termín prošel'] : null);
}
function radek(r, ted) {
  const st = stitek(r), ceka = r.stav === 'pripraveno' || r.stav === 'vyroba', den = r.kdy ? U.kdyKratce(r.kdy, ted) : '';
  const meta = [C.DRUHY[r.druh] || '', r.kam && r.kam !== 'prispevek' && r.druh !== 'pribeh' ? (r.kam === 'oboje' ? '+ příběh' : 'jen příběh') : '', r.stav === 'vyroba' ? ETAPA[r.etapa] || '' : '', ucty(r.ucty), kdoTo(r)].filter(Boolean).join(' · ');
  const termin = ceka ? (r.kdy ? bezHodin(den) : 'bez termínu') : den;
  return '<button class="radek chy" data-a="chy" data-id="' + esc(r.klic) + '">' + (r.nahled ? '<img src="' + esc(r.nahled) + '" alt="" loading="lazy">' : r.typ === 'dil' ? '<canvas data-obalka="' + esc(r.id) + '" aria-hidden="true"></canvas>' : '<i class="chy__bez">' + IKONY.obrazek + '</i>') +
    '<span><b>' + esc(r.nazev) + '</b><small>' + esc(meta) + '</small></span><em>' + (st ? '<i class="stitek stitek--' + st[0] + '">' + st[1] + '</i>' : '') + (termin ? '<time>' + esc(termin) + '</time>' : '') + '</em></button>';
}
const oddil = (nadpis, l, ted, popis) => (l.length ? '<section class="chy-oddil"><h2>' + nadpis + ' <i>' + l.length + '</i></h2>' + (popis ? '<p class="drobne">' + popis + '</p>' : '') + l.map((r) => radek(r, ted)).join('') + '</section>' : '');
const MESIC = 31 * 864e5;
/** Ještě se vyrábí: nejbližší měsíc je vidět, zbytek sbalený. */
function vyrobaHtml(l, ted) {
  const brzy = l.filter((r) => r.kdy && r.kdy < ted + MESIC), dal = l.filter((r) => brzy.indexOf(r) < 0), sbalene = (nazev, x) => (x.length ? '<details class="chy-oddil"><summary>' + nazev + ' <i>' + x.length + '</i></summary>' + x.map((r) => radek(r, ted)).join('') + '</details>' : '');
  return oddil('Ještě se vyrábí', brzy, ted, smiZverejnit() ? 'Klepni a uprav název, popisek nebo termín' + (jeMichal() ? ', nebo napiš Claudovi, co předělat.' : '.') : '') + sbalene(brzy.length ? 'Později' : 'Ještě se vyrábí', dal);
}

/** Co se k zápasu hodí a už je vyplněné (soupeř, čas, vzhled zápasu): pár dní předem pozvánka, přenos a sestava, pak podle průběhu. */
function hotoveObrazky(z, ted) {
  const f = U.faze(z, ted), s = U.sada(sadaPro(z)), ids = f === 'klid' ? [s.dnes[0], s.stream[0], s.sestava[0]] : U.hodiSe(f, U.vysledekProNas(z, prubeh(z.id)), s.id);
  return '<div class="pas nz__pas">' + ids.map(sablona).filter((x) => x && x.skupina !== 'vikend').map((x) => '<button class="sab" data-a="nz-obrazek" data-id="' + x.id + '" data-zapas="' + esc(z.id) + '"><canvas data-nahled="' + x.id + '" data-zapas="' + esc(z.id) + '" class="' + (x.pribeh ? 'na-vysku' : '') + '"></canvas><span>' + (x.skupina === 'gol' ? 'Obrázek ke gólu' : esc(U.kCemu(x))) + '</span></button>').join('') + '</div>';
}
const TYDEN = 8 * 864e5;
function zapasyHtml(l, ted) {
  return l.length ? '<section class="chy-oddil"><h2>Nejbližší zápasy</h2>' + l.map((z) => {
    const s = U.nazevSoupere(z.doma ? z.hoste : z.domaci);
    return '<div class="nz"><button class="radek" data-a="nz" data-id="' + esc(z.id) + '"><canvas data-znak="' + esc(s) + '" aria-hidden="true"></canvas><span><b>' + esc((U.TYMY[z.tym] || z.tym) + ' – ' + s) + '</b><small>' + esc(U.kdyKratce(U.cas(z), ted) + (z.doma ? ' · doma' : ' · venku')) + '</small></span>' + IKONY.vpravo + '</button>' + (U.cas(z) - ted < TYDEN ? hotoveObrazky(z, ted) : '') + '</div>';
  }).join('') + '</section>' : '';
}

const ted_ = () => C.chystaSe(S.plan, (S.data && S.data.polozky) || [], mojeFronta(), jeMichal(), Date.now(), S.odesila);
export function vykresliChysta(el) {
  const ted = Date.now(), v = ted_(), z = zapas(), f = U.faze(z, ted), smi = smiZverejnit();
  if (S.plan && S.data) jeNove = noveOdJinych(v.vyjde.filter((r) => r.stav === 'plan' && nekdoJiny(r.kdo)).map(klicNoveho));
  const naposled = naposledVyslo();
  const nic = !v.cekaNaTebe.length && !v.vyjde.length && !v.pripravene.length && !v.keSchvaleni.length && !v.vyroba.length, hraje = /^(dnes|pred|hraje|po)$/.test(f), prosle = smi ? C.posunProsle(v, ted).length : 0;
  // v sezóně jsou zápasy první (na PC vlevo), v zimě až za vydáváním (na PC vpravo)
  const nejblizsi = U.nejblizsiZapasy(zapasy(), ted).filter((x) => !(hraje && x.id === z.id)), brzy = nejblizsi.some((x) => U.cas(x) - ted < TYDEN), zap = zapasyHtml(nejblizsi, ted);
  const vlevo = oddil(smi ? 'Čeká na tebe' : 'K vyřízení', v.cekaNaTebe, ted) + oddil('Čeká na schválení', v.keSchvaleni, ted) + (v.vyjde.length || nic ? oddil('Vyjde samo', v.vyjde, ted) : '<section class="chy-oddil"><h2>Vyjde samo</h2><p class="drobne">Nic není naplánované.</p></section>') +
    oddil('Hotové, čeká na termín', v.pripravene, ted, smi ? 'Klepni, zkontroluj popisek a naplánuj.' : 'Klepni, zkontroluj popisek a pošli ke schválení.');
  el.innerHTML = '<h1>Chystá se</h1>' + chybaHtml() + (S.plan && S.chybaPlanu ? '<p class="hlaska hlaska--pozor">' + IKONY.pozor + '<span>Ukazuju naposledy načtený plán. ' + esc(S.chybaPlanu) + '</span></p>' : '') +
    (prosle ? '<p class="hlaska hlaska--pozor">' + IKONY.pozor + '<span>' + (prosle === 1 ? 'Jeden termín prošel' : prosle + (prosle < 5 ? ' termíny prošly' : ' termínů prošlo')) + ' a nic nevyšlo.</span><button class="tl tl--male" data-a="prosle">Dát na volné dny</button></p>' : '') +
    '<div class="chysta"><div>' + (hraje ? kartaZapasu(z) + '<div class="nz">' + hotoveObrazky(z, ted) + '</div>' : '') +
    (!S.plan ? zap + '<p class="prazdno">' + (S.chybaPlanu ? esc(S.chybaPlanu) + '<br><button class="tl" data-a="znovu">Zkusit znovu</button>' : 'Načítám, co se chystá…') + '</p></div></div>' :
      (brzy ? zap + '</div><div>' + vlevo + vyrobaHtml(v.vyroba, ted) : vlevo + '</div><div>' + vyrobaHtml(v.vyroba, ted) + zap) + '</div></div>' +
      (nic ? '<p class="prazdno">Nic se nechystá. Vytvoř příběh nebo příspěvek ze šablony.</p>' : '')) +
    '<p class="chy-pata"><button class="odkazove" data-kam="odeslane">Co už vyšlo' + (naposled ? ', naposled ' + esc(U.kdyKratce(naposled, ted)) : '') + '</button>' + (jeMichal() && maAsistenta() ? '<a class="odkazove" href="../?otevri=reely">Plán a dráhy v Asistentovi</a>' : '') + '</p>';
  kresliZnaky(el);
  const dily = (S.plan && S.plan.dily) || [];
  el.querySelectorAll('canvas[data-obalka]').forEach((c) => kresliObalku(c, dily.find((d) => d.id === c.dataset.obalka)));
  nahledy(el, (c) => { const id = c.dataset.nahled, kde = c.dataset.zapas; kresliNahled(c, novaStrana(id, kde), sablona(id).pribeh ? 'pribeh' : 'prispevek', kde, true); });
}

/** Plakát, příběh z fotky nebo obrázek někoho jiného: vlastní okno jen ke čtení, změna tam, kde to vzniklo. */
function ukazJine(r) {
  const kde = { plakat: 'plakaty', pribeh: 'reely' }[r.kde], ted = Date.now(), kdo = nekdoJiny(r.kdo);
  const veta = r.stav === 'navrh' ? 'Navrhuje ' + (kdo || 'kolega') + (r.kdy > ted ? ' na ' + U.kdyKratce(r.kdy, ted) : '') + '. Čeká, až to Michal schválí.' : kdo && r.stav === 'plan' ? 'Plánuje ' + kdo + '. Kdyby se to s něčím potkalo, domluvte se spolu.' : '';
  const o = oknoVydani({
    klic: r.klic, nazev: r.nazev, stav: 'bezi', meta: C.DRUHY[r.druh] || '', zamceno: true, bezPopisku: true,
    hlaska: r.stav === 'chyba' ? ['pozor', 'Nevyšlo' + (kdo ? '. Posílá to ' + kdo : '') + '.'] : veta ? ['', veta] : null, kontrola: C.kontrolaVydani({ stav: r.stav === 'plan' ? 'ceka' : r.stav === 'bezi' ? 'zverejnuji' : '', kdy: r.kdy }, r.kam, Date.now(), (t) => U.kdyKratce(t, Date.now())), jde: { pribeh: true, prispevek: r.druh !== 'pribeh' }, v: volbaZKam(r.kam),
    nahled: (el) => { el.innerHTML = r.nahled ? '<div class="vyd__video"><img src="' + esc(r.nahled) + '" alt=""></div>' : '<p class="prazdno">' + (kde ? 'Náhled je v Asistentovi.' : 'Náhled chybí.') + '</p>'; },
    vedlejsi: kde && jeMichal() && maAsistenta() ? [{ id: 'asistent', text: 'Otevřít v Asistentovi', hlavni: true }] : [], klik: () => { location.href = '../?otevri=' + kde; }
  });
  return o;
}

export function klikChysta(el) {
  const a = el.dataset.a;
  if (a === 'znovu') { S.chybaPlanu = ''; nactiPlan(); return hooky.prekresli(); }
  if (a === 'prosle') return presunProsle();
  if (a === 'nz') { vyberZapas(el.dataset.id); return hooky.prejdi('zapas'); }
  if (a === 'nz-obrazek') { vyberZapas(el.dataset.zapas); return hooky.otevri(el.dataset.id); }
  if (a !== 'chy') return klikPrehled(el);
  const klic = el.dataset.id, i = klic.indexOf(':'), typ = klic.slice(0, i), id = klic.slice(i + 1);
  if (typ === 'dil') return otevriVydani(id);
  if (typ === 'fronta') return ukazZFronty(id);
  if (typ === 'polozka') { const p = polozka(id); return p ? ukaz(p) : toast('Tohle už tu není.', true); }
  const v = ted_(), r = v.vyjde.concat(v.cekaNaTebe, v.keSchvaleni).find((x) => x.klic === klic);
  if (!r) return hooky.prekresli();
  if (r.typ !== 'pozadi') return ukazJine(r);
  if (!r.chyba) return toast('Ještě se ukládá, za chvíli to půjde otevřít.');
  S.odesila = S.odesila.filter((x) => x.klic !== klic); // znovu se otevře se stejnými hodnotami
  if (r.znovu) r.znovu(); hooky.prekresli();
}
