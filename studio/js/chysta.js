// Studio – první stránka „Chystá se“: co čeká na tebe, nejbližší zápasy s hotovými obrázky, co vyjde samo a co čeká na termín.
// Jen nevydané věci; klepnutí na řádek otevře okno, kde se to dá upravit, naplánovat, schválit nebo zrušit.

import { IKONY } from '../../js/ikony.js';
import { S, esc, hooky, zapas, zapasy, prubeh, vyberZapas, sadaPro, sablona, novaStrana, kresliNahled, nahledy, jineSkore, nactiPlan, mojeFronta, jeMichal, smiZverejnit, maAsistenta, chybaHtml, toast } from './jadro.js';
import { kartaZapasu, kresliZnaky, klikPrehled } from './prehled.js';
import { otevriVydani } from './vydani.js';
import { ukaz, ukazZFronty } from './hotovo.js';
import * as C from './chysta_data.js';
import * as U from './udaje.js';

const STITEK = { signal: ['ceka', 'Čeká na signál'], navrh: ['ceka', 'Ke schválení'], chyba: ['chyba', 'Nevyšlo'], bezi: ['plan', 'Zveřejňuje se'] };
const ucty = (n) => (n ? n + (n === 1 ? ' účet' : n < 5 ? ' účty' : ' účtů') : '');

const polozka = (id) => ((S.data && S.data.polozky) || []).find((x) => x.id === id);

function radek(r, ted) {
  const p = r.typ === 'polozka' && polozka(r.id), st = p && jineSkore(p) ? ['chyba', 'Starý výsledek'] : r.stav === 'navrh' && !jeMichal() ? ['ceka', 'Čeká na schválení'] : STITEK[r.stav];
  const kdy = r.kdy ? U.kdyKratce(r.kdy, ted) : '', meta = [C.DRUHY[r.druh] || '', r.kam && r.kam !== 'prispevek' && r.druh !== 'pribeh' ? (r.kam === 'oboje' ? '+ příběh' : 'jen příběh') : '', ucty(r.ucty), r.kdo && r.stav !== 'plan' ? r.kdo : ''].filter(Boolean).join(' · ');
  const termin = r.stav === 'pripraveno' ? (r.kdy ? (r.kdy < ted ? 'mělo vyjít ' : 'plán ') + U.kdyKratce(r.kdy, ted).replace(/ \d+:\d+$/, '') : 'bez termínu') : kdy;
  const lze = r.typ !== 'jine' || (jeMichal() && r.kde !== 'studio');
  return '<button class="radek chy" data-a="chy" data-id="' + esc(r.klic) + '"' + (lze ? '' : ' disabled') + '>' + (r.nahled ? '<img src="' + esc(r.nahled) + '" alt="" loading="lazy">' : '<i class="chy__bez">' + (r.druh === 'reel' ? IKONY.reely : IKONY.obrazek) + '</i>') +
    '<span><b>' + esc(r.nazev) + '</b><small>' + esc(meta) + '</small></span><em>' + (st ? '<i class="stitek stitek--' + st[0] + '">' + st[1] + '</i>' : '') + (termin ? '<time>' + esc(termin) + '</time>' : '') + '</em></button>';
}
const oddil = (nadpis, l, ted, popis) => (l.length ? '<section class="chy-oddil"><h2>' + nadpis + ' <i>' + l.length + '</i></h2>' + (popis ? '<p class="drobne">' + popis + '</p>' : '') + l.map((r) => radek(r, ted)).join('') + '</section>' : '');

/** Krátký popisek pod malým náhledem: k čemu obrázek je, ne jak se jmenuje vzhled. */
const kCemu = (x) => ({ dnes: 'Pozvánka', stream: 'Živě', sestava: 'Sestava' })[x.skupina] || x.nazev.split(/ – |: /)[0];
/** Co se k zápasu hodí a už je vyplněné (soupeř, čas, vzhled zápasu): pár dní předem pozvánka, přenos a sestava, pak podle průběhu. */
function hotoveObrazky(z, ted) {
  const f = U.faze(z, ted), s = U.sada(sadaPro(z)), ids = f === 'klid' ? [s.dnes[0], s.stream[0], s.sestava[0]] : U.hodiSe(f, U.vysledekProNas(z, prubeh(z.id)), s.id);
  return '<div class="pas nz__pas">' + ids.map(sablona).filter((x) => x && x.skupina !== 'vikend').map((x) => '<button class="sab" data-a="nz-obrazek" data-id="' + x.id + '" data-zapas="' + esc(z.id) + '"><canvas data-nahled="' + x.id + '" data-zapas="' + esc(z.id) + '" class="' + (x.pribeh ? 'na-vysku' : '') + '"></canvas><span>' + esc(kCemu(x)) + '</span></button>').join('') + '</div>';
}
const TYDEN = 8 * 864e5;
function zapasyHtml(l, ted) {
  return l.length ? '<section class="chy-oddil"><div class="hodi-hlava"><h2>Nejbližší zápasy</h2><button class="tl tl--male" data-a="nz-prehled">' + IKONY.plus + 'Co nás čeká</button></div>' + l.map((z) => {
    const s = U.nazevSoupere(z.doma ? z.hoste : z.domaci);
    return '<div class="nz"><button class="radek" data-a="nz" data-id="' + esc(z.id) + '"><canvas data-znak="' + esc(s) + '" aria-hidden="true"></canvas><span><b>' + esc((U.TYMY[z.tym] || z.tym) + ' – ' + s) + '</b><small>' + esc(U.kdyKratce(U.cas(z), ted) + (z.doma ? ' · doma' : ' · venku')) + '</small></span>' + IKONY.vpravo + '</button>' + (U.cas(z) - ted < TYDEN ? hotoveObrazky(z, ted) : '') + '</div>';
  }).join('') + '</section>' : '';
}

export function vykresliChysta(el) {
  const ted = Date.now(), v = C.chystaSe(S.plan, (S.data && S.data.polozky) || [], mojeFronta(), jeMichal(), ted), z = zapas(), f = U.faze(z, ted);
  const nic = !v.cekaNaTebe.length && !v.vyjde.length && !v.pripravene.length, hraje = /^(dnes|pred|hraje|po)$/.test(f);
  // v sezóně jsou zápasy první (na PC vlevo), v zimě až za vydáváním (na PC vpravo)
  const nejblizsi = U.nejblizsiZapasy(zapasy(), ted).filter((x) => !(hraje && x.id === z.id)), brzy = nejblizsi.some((x) => U.cas(x) - ted < TYDEN);
  el.innerHTML = '<div class="hlava-str"><h1>Chystá se</h1><button class="tl tl--hlavni" data-kam="sablony">' + IKONY.plus + 'Vytvořit</button></div>' + chybaHtml() +
    '<div class="chysta"><div>' + (hraje ? kartaZapasu(z) + '<div class="nz">' + hotoveObrazky(z, ted) + '</div>' : '') +
    (!S.plan ? zapasyHtml(nejblizsi, ted) + '<p class="prazdno">' + (S.chybaPlanu ? esc(S.chybaPlanu) + '<br><button class="tl" data-a="znovu">Zkusit znovu</button>' : 'Načítám, co se chystá…') + '</p></div></div>' :
      (S.chybaPlanu ? '<p class="hlaska hlaska--pozor">' + IKONY.pozor + '<span>Ukazuju naposledy načtený plán. ' + esc(S.chybaPlanu) + '</span></p>' : '') +
      oddil(jeMichal() || smiZverejnit() ? 'Čeká na tebe' : 'K vyřízení', v.cekaNaTebe, ted) + (brzy ? zapasyHtml(nejblizsi, ted) + '</div><div>' : '') + oddil('Vyjde samo', v.vyjde, ted) + (v.vyjde.length || nic ? '' : '<section class="chy-oddil"><h2>Vyjde samo</h2><p class="drobne">Nic není naplánované.</p></section>') +
      oddil('Hotové, čeká na termín', v.pripravene, ted, smiZverejnit() ? 'Klepni, zkontroluj popisek a naplánuj.' : 'Klepni, zkontroluj popisek a pošli ke schválení.') +
      (v.vyroba.length ? '<details class="chy-oddil"><summary>Ještě se vyrábí <i>' + v.vyroba.length + '</i></summary>' + v.vyroba.map((r) => radek(r, ted)).join('') + '</details>' : '') + (brzy ? '' : '</div><div>' + zapasyHtml(nejblizsi, ted)) + '</div></div>' +
      (nic ? '<p class="prazdno">Nic se nechystá. Vytvoř příběh nebo příspěvek ze šablony.</p>' : '')) +
    '<p class="chy-pata"><button class="odkazove" data-kam="odeslane">Co už vyšlo ze Studia</button>' + (jeMichal() && maAsistenta() ? '<a class="odkazove" href="../?otevri=reely">Plán a dráhy v Asistentovi</a>' : '') + '</p>';
  kresliZnaky(el);
  nahledy(el, (c) => { const id = c.dataset.nahled, kde = c.dataset.zapas; kresliNahled(c, novaStrana(id, kde), sablona(id).pribeh ? 'pribeh' : 'prispevek', kde, true); });
}

export function klikChysta(el) {
  if (el.dataset.a === 'znovu') { S.chybaPlanu = ''; nactiPlan(); return hooky.prekresli(); }
  if (el.dataset.a === 'nz') { vyberZapas(el.dataset.id); return hooky.prejdi('sablony'); }
  if (el.dataset.a === 'nz-prehled') return hooky.otevri('prehled');
  if (el.dataset.a === 'nz-obrazek') { vyberZapas(el.dataset.zapas); return hooky.otevri(el.dataset.id); }
  if (el.dataset.a !== 'chy') return klikPrehled(el);
  const klic = el.dataset.id, i = klic.indexOf(':'), typ = klic.slice(0, i), id = klic.slice(i + 1);
  if (typ === 'dil') return otevriVydani(id);
  if (typ === 'fronta') return ukazZFronty(id);
  if (typ === 'polozka') { const p = polozka(id); return p ? ukaz(p) : toast('Tohle už tu není.', true); }
  location.href = '../?otevri=' + (typ === 'plakat' ? 'plakaty' : 'reely');
}
