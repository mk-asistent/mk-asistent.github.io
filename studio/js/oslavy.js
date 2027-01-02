// Studio – stránka Hráči: kdo je čí fanoušek a jak proto panter slaví jeho gól. Oslavu si pak šablony gólu a hráče zápasu
// berou samy podle střelce (jadro.js hodnotyStrany). Ukládá se k hráči v motoru, do té doby v zařízení.

import { IKONY } from '../../js/ikony.js';
import { S, $, esc, hooky, hraci, ulozOslavu, umi, toast, okno, zapasNeboPrazdny, chybaHtml } from './jadro.js';
import { prijmeni } from './kresli.js';
import * as U from './udaje.js';

let tym = '';

/** „Haaland · meditace“; vlastní oblíbený hráč má přednost před tím, podle koho je póza. */
export function oslavaText(poza, vzor) {
  const m = S.zdroje.pantery[poza] || {}, kdo = vzor || m.vzor || '';
  return [kdo ? prijmeni(kdo) : '', m.jak].filter(Boolean).join(' · ');
}
const pozy = () => Object.keys(S.zdroje.pantery).filter((p) => S.zdroje.pantery[p].oslava);
const tymy = () => Object.keys(U.TYMY).concat(Object.keys((S.data && S.data.hraci) || {}), Object.keys(S.oslavy)).filter((t, i, l) => l.indexOf(t) === i);

export function vykresliHrace(el) {
  const vse = tymy();
  if (vse.indexOf(tym) < 0) tym = vse.indexOf(zapasNeboPrazdny().tym) >= 0 ? zapasNeboPrazdny().tym : vse[0];
  const l = hraci(tym).slice().sort((a, b) => (a.cislo || 99) - (b.cislo || 99) || a.jmeno.localeCompare(b.jmeno, 'cs')), ma = l.filter((h) => h.oslava).length;
  el.innerHTML = '<div class="hlava-str"><h1>Kdo jak slaví</h1><button class="tl tl--male" data-a="pridat">' + IKONY.plus + 'Přidat člověka</button></div>' + chybaHtml() +
    '<p>Vyber každému oblíbeného hráče. Když dá gól, panter v příběhu slaví stejně.</p>' +
    '<div class="prepinac prepinac--tymy">' + vse.map((t) => '<button data-a="tym" data-id="' + esc(t) + '" class="' + (t === tym ? 'je' : '') + '">' + esc(U.TYMY[t] || t) + '</button>').join('') + '</div>' +
    (l.length ? '<p class="drobne">' + ma + ' z ' + l.length + ' má svoji oslavu.' + (S.oslavy[tym] && !umi('oslavy') ? ' Zatím jsou jen v tomhle zařízení.' : '') + '</p><div class="seznam seznam--hraci">' + l.map((h) =>
      '<button class="radek" data-a="hrac" data-id="' + esc(h.jmeno) + '"><em class="cislo">' + esc(h.cislo || '–') + '</em><span><b>' + esc(h.jmeno) + '</b><small>' + (h.oslava ? esc(oslavaText(h.oslava, h.vzor)) : 'Vybrat oblíbeného hráče') + '</small></span>' +
      (h.oslava && S.zdroje.pantery[h.oslava] ? '<img src="pantery/male/' + esc(h.oslava) + '.webp" alt="" loading="lazy">' : IKONY.vpravo) + '</button>').join('') + '</div>' :
      '<p class="prazdno">Tenhle tým tu zatím nikoho nemá. Přidej první lidi, nebo zadej sestavu.</p>');
}

function vyberOslavu(h) {
  const dl = (id, m) => '<button class="sab poza' + (h.oslava === id ? ' je' : '') + '" data-a="oslava" data-id="' + id + '"><img src="pantery/male/' + id + '.webp" alt="" loading="lazy"><span>' + esc(m.vzor || 'Panter') + '<small>' + esc(m.jak) + '</small></span></button>';
  const d = okno('<h2>' + esc(h.jmeno) + '</h2><div class="formular"><label>Oblíbený hráč<input data-vzor maxlength="40" autocomplete="off" placeholder="Doplní se podle oslavy, jde přepsat" value="' + esc(h.vzor || '') + '"></label></div><div class="mrizka mrizka--male">' + pozy().map((p) => dl(p, S.zdroje.pantery[p])).join('') + '</div>' +
    (h.oslava ? '<button class="odkazove" data-a="zadna">Bez oslavy</button>' : ''), (el) => {
    const id = el.dataset.a === 'zadna' ? '' : el.dataset.id, m = S.zdroje.pantery[id] || {}, psal = $('[data-vzor]', d).value.trim();
    // jméno, které patřilo k minulé oslavě, se s novou vymění; vlastní zůstane
    const vzor = !id ? '' : psal && psal !== (S.zdroje.pantery[h.oslava] || {}).vzor ? psal : m.vzor || '';
    d.close(); uloz(h.jmeno, { oslava: id, vzor });
    toast(id ? h.jmeno + ': ' + oslavaText(id, vzor) : h.jmeno + ' je bez oslavy');
  }, 'okno--siroke');
  $('[data-vzor]', d).addEventListener('change', (e) => { if (h.oslava) uloz(h.jmeno, { oslava: h.oslava, vzor: e.target.value.trim() }); });
}
function uloz(jmeno, zmena) { ulozOslavu(tym, jmeno, zmena).then(() => hooky.prekresli()); hooky.prekresli(); }

function pridej() {
  const d = okno('<h2>Přidat člověka</h2><form class="formular"><label>Jméno a příjmení<input name="jmeno" required maxlength="40" autocomplete="off"></label><label>Číslo dresu<input name="cislo" inputmode="numeric" maxlength="2" placeholder="nepovinné"></label><button class="tl tl--hlavni">Dál na oslavu</button></form>');
  $('form', d).addEventListener('submit', (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target)), jmeno = f.jmeno.replace(/\s+/g, ' ').trim(), cislo = +f.cislo.replace(/\D/g, '');
    if (!/^\p{L}[\p{L} .'’-]{1,39}$/u.test(jmeno)) return toast('Jméno smí mít jen písmena, nejmíň dvě.', true);
    d.close(); uloz(jmeno, cislo ? { cislo } : {});
    vyberOslavu(hraci(tym).find((h) => h.jmeno === jmeno) || { jmeno });
  });
  $('input', d).focus();
}

export function klikHraci(el) {
  const a = el.dataset.a;
  if (a === 'tym') { tym = el.dataset.id; return hooky.prekresli(); }
  if (a === 'pridat') return pridej();
  if (a === 'hrac') { const h = hraci(tym).find((x) => x.jmeno === el.dataset.id); return h && vyberOslavu(h); }
  return hooky.akce(el);
}
