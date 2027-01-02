// Studio – start, adresy stránek (#/chysta, #/sablony, #/zapas, #/ceka, #/sestava, #/hraci, #/odeslane, #/editor), klepnutí a nabídka.

import { IKONY } from '../../js/ikony.js';
import { S, $, $$, esc, hooky, VERZE_STUDIA, nactiZdroje, zdrojeHotove, oslavyDopredu, nactiData, obnovFotky, pripravZnaky, vyberZapas, zapas, jePripojeno, mojeFronta, jeDemo, jeHost, maAsistenta, jeMichal, pripoj, odpoj, toast, okno, prejdi, umi } from './jadro.js';
import { pristupZOdkazu } from './udaje.js';
import { vykresliChysta, klikChysta } from './chysta.js';
import { vykresliHrace, klikHraci } from './oslavy.js';
import { vykresliPrehled, vykresliZapas, klikPrehled, piseSkore } from './prehled.js';
import { vykresliEditor, klikEditor, pisEditor, otevri, otevriKarusel, pokracuj, kresliHned } from './editor.js';
import { vykresliSestavu, klikSestava, pisSestava } from './sestava.js';
import { otevriHotovo } from './hotovo.js';
import { vykresliOdeslane, klikOdeslane } from './polozky.js';
import { vykresliCeka, klikCeka } from './co_nas_ceka.js';
import { chystaTed } from './chysta_ted.js';
import { prednacti } from './media.js';

const STRANKY = {
  chysta: ['Chystá se', IKONY.cas, vykresliChysta, klikChysta],
  sablony: ['Vytvořit', IKONY.plus, vykresliPrehled, klikPrehled],
  zapas: ['Zápas', IKONY.zapas, vykresliZapas, klikPrehled, piseSkore],
  ceka: ['Co nás čeká', IKONY.kalendar, vykresliCeka, klikCeka],
  sestava: ['Sestava', IKONY.lide, vykresliSestavu, klikSestava, pisSestava],
  odeslane: ['Odeslané', IKONY.instagram, vykresliOdeslane, klikOdeslane],
  hraci: ['Hráči', '', vykresliHrace, klikHraci],
  editor: ['Editor', '', vykresliEditor, klikEditor, pisEditor]
};
const obsah = $('#obsah');
const V_LISTE = { sestava: 'zapas', editor: 'sablony' }; // co v liště svítí na stránkách, které v ní nejsou
let posledni = '', odlozeno = false, pripraveno = false, odkud = '';
const posuny = {}; // stránka → kam byla odrolovaná
/** První stránka je Chystá se; bez připojení, po chybě a se starším motorem (neumí plán) rovnou šablony. */
const prvni = () => (!jePripojeno() || (S.data ? !umi('plan') : S.chyba) ? 'sablony' : 'chysta');
const stranka = () => { const s = location.hash.replace(/^#\//, ''); return STRANKY[s] && !(s === 'chysta' && prvni() !== 'chysta') ? s : prvni(); };

function prekresli() {
  if (!pripraveno) return;
  const s = stranka(), a = document.activeElement;
  // data z motoru nesmějí sebrat klávesnici uprostřed psaní – překreslí se po opuštění pole
  if (s === posledni && a && obsah.contains(a) && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && !prekresli.hned) { odlozeno = true; if (s === 'editor') kresliHned(); return; }
  odlozeno = false;
  document.body.dataset.stranka = s;
  if (s !== posledni) { posuny[posledni] = posledniY; if (s === 'editor' && posledni !== 'sestava') odkud = posledni; }
  STRANKY[s][2](obsah);
  if (s !== posledni) { scrollTo(0, zpatky ? posuny[s] || 0 : 0); posledni = s; zpatky = false; }
  $$('#lista a').forEach((x) => { const je = x.dataset.str === (s === 'editor' && $('#lista [data-str="' + odkud + '"]') ? odkud : V_LISTE[s] || s); x.classList.toggle('je', je); if (je) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current'); });
  $('#lista [data-str="chysta"]').hidden = prvni() !== 'chysta'; $('#lista [data-str="odeslane"]').hidden = prvni() === 'chysta';
  const k = S.data && S.data.kdo;
  $('#kdo').textContent = jeDemo() ? 'Ukázka' : k ? k.jmeno : 'FK Agro Vnorovy';
}
let posledniY = 0, zpatky = false;
addEventListener('scroll', () => { if (stranka() === posledni) posledniY = scrollY; }, { passive: true });
/** Zpět z editoru přesně tam, odkud člověk přišel, i s posunem stránky. */
function zpet() { zpatky = true; prejdi(odkud && odkud !== 'editor' ? odkud : 'sablony'); }
/** Po každém plánu: nejbližší karusely a reely do zařízení, ať se otevřou bez čekání. */
function poPlanu() {
  const v = chystaTed(), dily = (S.plan && S.plan.dily) || [];
  prednacti(v.cekaNaTebe.concat(v.vyjde, v.pripravene).filter((r) => r.typ === 'dil').map((r) => dily.find((d) => d.id === r.id)).filter(Boolean));
}
Object.assign(hooky, { prekresli, prejdi, otevri, otevriKarusel, pokracuj, zpet, poPlanu, hotovo: otevriHotovo, akce });

function akce(el) { if (el.dataset.a === 'pripojit') pripojitOkno(); }

document.addEventListener('click', (e) => {
  const kam = e.target.closest('#obsah [data-kam]');
  if (kam) return prejdi(kam.dataset.kam);
  const el = e.target.closest('#obsah [data-a]');
  if (el && !el.disabled) { prekresli.hned = true; try { STRANKY[stranka()][3](el); } finally { prekresli.hned = false; } }
});
['input', 'change'].forEach((u) => obsah.addEventListener(u, (e) => { const f = STRANKY[stranka()][4]; if (f && (u === 'input') === !/^(checkbox|SELECT)$/.test(e.target.type === 'checkbox' ? 'checkbox' : e.target.tagName)) f(e.target); }));
obsah.addEventListener('focusin', (e) => document.documentElement.classList.toggle('pise', e.target.matches('input:not([type=checkbox]):not([type=range]), textarea') && matchMedia('(pointer: coarse)').matches));
obsah.addEventListener('focusout', () => setTimeout(() => {
  if (obsah.contains(document.activeElement) && document.activeElement.matches('input, textarea')) return;
  document.documentElement.classList.remove('pise');
  if (odlozeno) prekresli();
}, 150));
addEventListener('hashchange', () => { if (!vezmiPristup()) prekresli(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && pripraveno) nactiData(true); });
addEventListener('online', async () => { await nactiData(); if (mojeFronta().length) { toast('Signál je zpátky. Co čeká, můžeš poslat.'); prekresli(); } });

// ---------------------------------------------------------------- přístup a nabídka

function vezmiPristup() {
  const p = pristupZOdkazu(location.hash);
  if (/^#pristup=/.test(location.hash)) history.replaceState(null, '', location.pathname + '#/'); // klíč nezůstane v adrese
  if (!p) return false;
  pripoj(p); toast('Přístup do Studia uložený'); nactiData(); prekresli();
  return true;
}
function pripojitOkno() {
  const d = okno('<h2>Připojit Studio</h2><p>Vlož odkaz, který jsi dostal od správce klubu. Zápasy, hráči a zveřejnění se pak načtou samy.</p><div class="pole-tl"><input type="url" autocomplete="off" aria-label="Odkaz do Studia" placeholder="https://…/studio/#pristup=…"><button class="tl tl--hlavni" data-a="ok">Připojit</button></div><p class="drobne">Když máš Studio přidané na ploše iPhonu, vlož odkaz ještě jednou tady. Plocha si ho ze Safari nepřevezme.</p>', () => {
    const p = pristupZOdkazu($('input', d).value);
    if (!p) return toast('Tenhle odkaz do Studia nesedí. Zkopíruj ho celý.', true);
    pripoj(p); d.close(); toast('Připojeno, načítám zápasy'); nactiData();
  });
}
$('#menu').addEventListener('click', () => {
  const k = S.data && S.data.kdo, r = (a, i, t) => '<button class="radek" data-a="' + a + '">' + i + '<span><b>' + t + '</b></span></button>';
  const d = okno('<h2>Studio</h2><p>' + (jeDemo() ? 'Ukázka s vymyšlenými daty.' : k ? 'Přihlášení: ' + esc(k.jmeno) + (jeMichal() ? '' : k.prava === 'zverejnit' ? ', smí zveřejňovat' : ', posílá ke schválení') : 'Bez připojení.') + '</p><div class="seznam">' +
    (jePripojeno() ? r('znovu', IKONY.obnovit, 'Načíst všechno znovu') : '') + r('hraci', IKONY.lide, 'Kdo jak slaví') + (umi('plan') ? r('odeslane', IKONY.instagram, 'Co už vyšlo ze Studia') : '') + (jeMichal() ? r('pristupy', IKONY.lide, 'Přístup pro někoho dalšího') : '') + (!jePripojeno() || jeHost() ? r('pripojit', IKONY.odkaz, jeHost() ? 'Vložit jiný odkaz' : 'Připojit odkazem') : '') +
    (jeHost() ? r('odpojit', IKONY.zavrit, maAsistenta() ? 'Zpět na moje připojení' : 'Odpojit tohle zařízení') : '') + (maAsistenta() ? r('asistent', IKONY.zpet, 'Do Asistenta') : '') + '</div><p class="drobne">Verze ' + VERZE_STUDIA + '. Zadané skóre, sestavy a rozdělaný obrázek zůstávají v tomhle zařízení.</p>', async (el) => {
    const a = el.dataset.a; d.close();
    if (a === 'znovu') { await nactiData(); toast(S.chyba || 'Načteno', !!S.chyba); }
    if (a === 'hraci' || a === 'odeslane') prejdi(a);
    if (a === 'pripojit') pripojitOkno();
    if (a === 'pristupy') location.href = '../?otevri=studio';
    if (a === 'asistent') location.href = '../';
    if (a === 'odpojit') { odpoj(); vyberZapas(); prekresli(); nactiData(); }
  });
});

// ---------------------------------------------------------------- start

(async () => {
  $('#menu').innerHTML = IKONY.menu;
  $$('#lista a').forEach((x) => { x.innerHTML = STRANKY[x.dataset.str][1] + '<span>' + STRANKY[x.dataset.str][0] + '</span>'; });
  if (/^#pristup=/.test(location.hash)) vezmiPristup();
  const nejde = () => {
    obsah.innerHTML = '<p class="prazdno">Studio se nenačetlo celé. Zkontroluj signál.</p><p class="prazdno"><button class="tl tl--hlavni" id="znovu">Zkusit znovu</button></p>';
    $('#znovu').onclick = () => location.reload();
  };
  try { await nactiZdroje(); } catch (e) { return nejde(); }
  // stránka se ukáže hned z toho, co je v zařízení; obrázky, písmo, znaky a data z motoru se doplní, jak přijdou
  pripraveno = true;
  vyberZapas(S.prace && stranka() === 'editor' ? S.prace.zapas : ''); if (!zapas()) vyberZapas();
  const data = nactiData(); // před vykreslením, ať karta napíše „Načítám zápasy…“
  prekresli();
  zdrojeHotove.catch(nejde);
  await Promise.all([pripravZnaky(), obnovFotky(), zdrojeHotove.catch(() => null)]);
  prekresli();
  window.studioPripraveno = true;
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => null); // až teď: ukládání do zařízení nesmí brzdit první otevření
  await data; oslavyDopredu();
})();
