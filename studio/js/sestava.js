// Studio – sestava: jednou vyplněná (ze snímku obrazovky, z vloženého textu, z minulého zápasu nebo ručně), použije ji
// všechny šablony sestavy. Pořadí v základu = místo na hřišti (první je brankář).

import { IKONY } from '../../js/ikony.js';
import { S, $, esc, hooky, zapas, zapasNeboPrazdny, sestava, ulozSestavu, minulaSestava, hraci, motor, prevezmi, toast, okno, sablona, ulozTrenera, uloziste } from './jadro.js';
import { dlHraci } from './prehled.js';
import * as U from './udaje.js';

const ROZESTAVENI = ['4-2-3-1', '4-4-2', '4-3-3', '4-1-4-1', '3-5-2', '3-4-3', '5-3-2', '4-5-1'];
const prazdny = () => ({ jmeno: '', cislo: '', kapitan: false });
let s = null, koren = null, pro = null, navic = [], cekam = false;

function nacti() {
  if (pro === S.zapasId && s) return;
  pro = S.zapasId; navic = [];
  const u = sestava();
  s = u ? JSON.parse(JSON.stringify(u)) : { zaklad: [], nahradnici: [], trener: (uloziste.cti('studio.trener') || {})[zapasNeboPrazdny().tym] || '', rozestaveni: '4-2-3-1' };
}
/** Poznámku „zkontroluj“ nese jen rozpoznaný hráč, dokud ho obsluha nepotvrdí nebo nepřepíše. */
function uloz() {
  s.zaklad.forEach((p, i) => { p.brankar = i === 0; });
  if (s.zaklad.concat(s.nahradnici).some((p) => p.jmeno)) ulozSestavu(s);
}

const radek = (p, i, kde, n) => '<div class="hrac' + (p.jmeno && p.jiste === false ? ' hrac--nejisty' : '') + '"><i>' + (kde === 'zaklad' ? (i ? i + 1 : 'B') : i + 1) + '</i>' +
  '<input class="uzke" inputmode="numeric" maxlength="2" placeholder="č." aria-label="Číslo" data-h="' + kde + '" data-i="' + i + '" data-co="cislo" value="' + esc(p.cislo || '') + '">' +
  '<input list="dl-hraci" autocomplete="off" placeholder="Jméno Příjmení" aria-label="Jméno" data-h="' + kde + '" data-i="' + i + '" data-co="jmeno" value="' + esc(p.jmeno) + '">' +
  '<button class="kulate' + (p.kapitan ? ' je' : '') + '" data-a="hrac" data-h="' + kde + '" data-i="' + i + '" aria-label="' + (p.kapitan ? 'Kapitán. ' : '') + 'Místo, kapitán, odebrat">' + (p.kapitan ? 'K' : '⋯') + '</button></div>';

/** Řada hřiště, kam pořadí v základu patří (podle rozestavení): 0 brankář, pak obrana, záloha, útok. */
function rada(i) {
  const r = String(s.rozestaveni).split('-').map(Number);
  if (!i) return 'brankář';
  let k = 0, n = i;
  while (k < r.length - 1 && n > r[k]) n -= r[k++];
  return (k === 0 ? 'obrana' : k === r.length - 1 ? 'útok' : 'záloha') + ', ' + n + '. zleva';
}
/** Okno hráče: výměna místa s někým jiným, kapitán, odebrání. */
function oknoHrace(kde, i) {
  const l = s[kde], p = l[i], misto = (k, j, x, popis) => '<option value="' + k + ':' + j + '"' + (k === kde && j === i ? ' selected' : '') + '>' + popis + (x.jmeno ? ' · ' + esc(x.jmeno) : '') + '</option>';
  const d = okno('<h2>' + esc(p.jmeno || 'Volné místo') + '</h2><div class="formular"><label>Místo (vymění se s tím, kdo na něm je)<select><optgroup label="Základ">' + s.zaklad.map((x, j) => misto('zaklad', j, x, rada(j))).join('') + '</optgroup><optgroup label="Náhradníci">' + s.nahradnici.map((x, j) => misto('nahradnici', j, x, (j + 1) + '. náhradník')).join('') + '</optgroup></select></label></div>' +
    '<div class="tlacitka"><button class="tl" data-a="kapitan">' + (p.kapitan ? 'Už není kapitán' : 'Je kapitán') + '</button><button class="tl" data-a="pryc">' + IKONY.smazat + 'Odebrat</button></div>', (el) => {
    if (el.dataset.a === 'kapitan') { const je = p.kapitan; s.zaklad.concat(s.nahradnici).forEach((x) => { x.kapitan = false; }); p.kapitan = !je; } else if (kde === 'zaklad') l[i] = prazdny(); else l.splice(i, 1);
    hotovo();
  });
  const hotovo = () => { d.close(); uloz(); vykresliSestavu(koren); };
  $('select', d).addEventListener('change', (e) => { const [k, j] = e.target.value.split(':'); l[i] = s[k][+j]; s[k][+j] = p; hotovo(); });
}

export function vykresliSestavu(el) {
  koren = el; nacti();
  while (s.zaklad.length < 11) s.zaklad.push(prazdny());
  const z = zapas(), h = z ? U.hodnotyZapasu(z) : null, k = s.zaklad.some((p) => p.jmeno) ? U.kontrolaSestavy(s) : [], min = minulaSestava(), nejiste = s.zaklad.concat(s.nahradnici).filter((p) => p.jmeno && p.jiste === false).length;
  const novi = noviHraci();
  el.innerHTML = '<div class="sestava"><header class="ed-hlava"><button class="kulate" data-a="zpet" aria-label="Zpět">' + IKONY.zpet + '</button><h1>Sestava' + (h ? '<small>' + esc(h.tym + ' – ' + h.souper) + '</small>' : '') + '</h1><button class="tl tl--hlavni" data-a="sestava-hotovo">Hotovo</button></header>' +
    '<div class="tlacitka"><button class="tl tl--tmave" data-a="snimek"' + (cekam ? ' disabled' : '') + '>' + IKONY.foto + (cekam ? 'Čtu snímek…' : 'Ze snímku') + '</button><button class="tl" data-a="text">' + IKONY.psat + 'Vložit text</button>' + (min ? '<button class="tl" data-a="minula">' + IKONY.obnovit + 'Jako minule</button>' : '') + '</div>' +
    (nejiste ? '<p class="hlaska hlaska--pozor">' + IKONY.pozor + '<span>Oranžově označená jména jsem nepřečetl jistě, zkontroluj je.</span><button class="tl tl--male" data-a="potvrdit">Sedí</button></p>' : '') +
    (navic.length ? '<div class="karta"><h2>Další jména ze snímku</h2><p class="drobne">V seznamu hráčů nejsou, nejspíš jde o soupeře. Klepnutím je přidáš.</p><div class="jmena">' + navic.map((p, i) => '<button class="cip" data-a="navic" data-i="' + i + '">+ ' + esc(p.jmeno) + '</button>').join('') + '</div></div>' : '') +
    k.map((x) => '<p class="hlaska">' + IKONY.info + '<span>' + esc(x) + '</span></p>').join('') +
    '<div class="sestava__sloupce"><section class="karta"><h2>Základ</h2>' + s.zaklad.map((p, i) => radek(p, i, 'zaklad')).join('') + '<p class="drobne">Pořadí určuje místo na hřišti. Klepnutím na ⋯ hráče přesuneš.</p>' + '</section>' +
    '<section class="karta"><h2>Náhradníci</h2>' + s.nahradnici.map((p, i) => radek(p, i, 'nahradnici')).join('') + '<button class="tl tl--male" data-a="nahradnik">' + IKONY.plus + 'Přidat náhradníka</button>' +
    '<div class="formular"><label>Trenér<input data-s="trener" autocomplete="off" value="' + esc(s.trener || '') + '"></label><label>Rozestavení<select data-s="rozestaveni">' + ROZESTAVENI.map((r) => '<option' + (r === s.rozestaveni ? ' selected' : '') + '>' + r + '</option>').join('') + '</select></label></div>' +
    (novi.length ? '<button class="tl" data-a="ulozit-hrace">' + IKONY.lide + (novi.length === 1 ? 'Zapamatovat nového hráče' : 'Zapamatovat ' + novi.length + ' nových hráčů') + '</button>' : '') + '<button class="tl tl--male" data-kam="hraci">' + IKONY.hvezda + 'Kdo jak slaví</button></section></div>' + dlHraci() + '</div>';
}

/** Hráči ze sestavy, kteří v seznamu týmu chybí nebo mají jiné číslo. */
function noviHraci() {
  const l = hraci();
  return s.zaklad.concat(s.nahradnici).filter((p) => p.jmeno && p.jiste !== false && !l.some((h) => h.jmeno === p.jmeno && (!p.cislo || String(h.cislo || '') === String(p.cislo))));
}

function prevezmiText(text) {
  const r = U.rozeberSestavu(text, hraci()), n = r.zaklad.length + r.nahradnici.length;
  if (!n) { toast('Žádná jména jsem v textu nenašel.', true); return; }
  navic = r.navic;
  s = { zaklad: r.zaklad, nahradnici: r.nahradnici, trener: r.trener || s.trener, rozestaveni: s.rozestaveni };
  uloz(); vykresliSestavu(koren);
  toast('Načteno ' + r.zaklad.length + ' + ' + r.nahradnici.length + ' hráčů. Zkontroluj čísla.');
}

export async function klikSestava(el) {
  const a = el.dataset.a, i = +el.dataset.i;
  if (a === 'zpet') return history.length > 1 ? history.back() : hooky.prejdi('sablony');
  if (a === 'sestava-hotovo') {
    uloz();
    const p = S.prace, vE = p && p.zapas === S.zapasId && p.strany.some((x) => (sablona(x.sablona) || {}).skupina === 'sestava');
    return vE ? hooky.prejdi('editor') : hooky.otevri('sestava_tym');
  }
  if (a === 'snimek') { const v = $('#vstup-snimek'); v.value = ''; return v.click(); }
  if (a === 'text') {
    const d = okno('<h2>Vložit sestavu</h2><p>Zkopíruj ji odkudkoli, třeba ze zprávy. Stačí jména pod sebou, čísla se najdou sama.</p><textarea rows="12" aria-label="Text sestavy"></textarea><div class="tlacitka"><button class="tl tl--hlavni" data-a="nacist">Načíst</button></div>', () => { const t = $('textarea', d).value; d.close(); prevezmiText(t); });
    return $('textarea', d).focus();
  }
  if (a === 'minula') { const m = minulaSestava(); s = { zaklad: JSON.parse(JSON.stringify(m.zaklad)), nahradnici: JSON.parse(JSON.stringify(m.nahradnici)), trener: m.trener, rozestaveni: m.rozestaveni }; }
  else if (a === 'potvrdit') s.zaklad.concat(s.nahradnici).forEach((p) => { p.jiste = true; });
  else if (a === 'navic') { const p = navic.splice(i, 1)[0]; const volne = s.zaklad.findIndex((x) => !x.jmeno); if (volne >= 0) s.zaklad[volne] = p; else s.nahradnici.push(p); }
  else if (a === 'nahradnik') s.nahradnici.push(prazdny());
  else if (a === 'hrac') return oknoHrace(el.dataset.h, i);
  else if (a === 'ulozit-hrace') return ulozHrace(el);
  else return hooky.akce(el);
  uloz(); vykresliSestavu(koren);
}

async function ulozHrace(el) {
  const mapa = new Map(hraci().map((h) => [h.jmeno, Object.assign({}, h)]));
  noviHraci().forEach((p) => mapa.set(p.jmeno, Object.assign(mapa.get(p.jmeno) || { jmeno: p.jmeno }, p.cislo ? { cislo: +p.cislo } : {})));
  el.disabled = true;
  try { prevezmi(await motor('studioHraci', { tym: zapasNeboPrazdny().tym, hraci: [...mapa.values()] })); toast('Hráči uložení do seznamu týmu'); vykresliSestavu(koren); } catch (e) { toast(e.message, true); el.disabled = false; }
}

export function pisSestava(el) {
  if (el.dataset.s) { s[el.dataset.s] = el.value; if (el.dataset.s === 'trener') ulozTrenera(el.value.trim()); return uloz(); }
  if (!el.dataset.h) return;
  const p = s[el.dataset.h][+el.dataset.i];
  if (!p) return;
  p[el.dataset.co] = el.dataset.co === 'cislo' ? el.value.replace(/\D/g, '') : el.value.trim();
  if (el.dataset.co === 'jmeno') { p.jiste = true; el.closest('.hrac').classList.remove('hrac--nejisty'); const z = hraci().find((h) => h.jmeno === p.jmeno); if (z && z.cislo && !p.cislo) { p.cislo = z.cislo; $('[data-co="cislo"]', el.closest('.hrac')).value = z.cislo; } }
  uloz();
}

// ---------------------------------------------------------------- snímek obrazovky → text (čte ho motor)

const MAX = 1800;
document.getElementById('vstup-snimek').addEventListener('change', async (e) => {
  const f = e.target.files && e.target.files[0];
  if (!f) return;
  cekam = true; vykresliSestavu(koren);
  const url = URL.createObjectURL(f);
  try {
    const img = await new Promise((ok, ne) => { const o = new Image(); o.onload = () => ok(o); o.onerror = () => ne(new Error('Snímek se nepodařilo otevřít.')); o.src = url; });
    const k = Math.min(1, MAX / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
    const v = await motor('studioSestava', { obrazek: c.toDataURL('image/jpeg', 0.88) });
    cekam = false; prevezmiText(v.text);
  } catch (chyba) { toast(chyba.message, true); }
  URL.revokeObjectURL(url);
  if (cekam) cekam = false;
  if (location.hash === '#/sestava') vykresliSestavu(koren);
});
