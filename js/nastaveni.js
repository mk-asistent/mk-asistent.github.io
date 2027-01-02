// Připojení k motoru (úvodní obrazovka), Nastavení (pošta, kalendáře z iPhonu, vzhled) a barva akcentu.

import { stav, zmeneno, staryMotor, umiMotor, hooky, naPc, umiPlovouci } from './stav.js';
import { volej, pripojeni, jeDemo, ulozPripojeni, zapomenPripojeni } from './api.js';
import { esc, uloziste, kdyKratce } from './pomocne.js';
import { otevriPanel, obnovPanel, jeOtevreny, elementPanelu, zavriAPak } from './panely.js';
import { toast, potvrd, okno, segment, doSchranky } from './ui.js';
import { IKONY } from './ikony.js';
import { smazUlozene as smazKalendar, nactiKalendar } from './kalendar.js';
import { nactiPostu, vsechnyZpravy, stavZpravy } from './posta.js';
import { zapasyHtml } from './udalost.js';
import { tymyHtml as fotbalTymyHtml } from './fotbal.js';
import { DRUHY } from './kalendar.js';
import * as pocasi from './pocasi.js';
import * as ucet from './ucet.js';
import * as wedos from './wedos.js'; // WEDOS – pracovní schránka přímo: oddíl v Nastavení → Pošta (ovládání v js/wedos.js)
import * as skupiny from './ig_skupiny.js'; // Instagram: skupiny lidí k označení (ovládání v js/ig_skupiny.js)

export const VERZE_APLIKACE = '2027-01-02.2';

// předvolby hlavní barvy – tlumené tmavé odstíny jako ve stylu Fixtrack (lesní zelená je výchozí)
const AKCENTY = [['#1f3d2c', 'Lesní zelená'], ['#1d4250', 'Ocelová'], ['#2a3f8f', 'Modrá'], ['#4b2d63', 'Švestková'], ['#7a3a1d', 'Cihlová'], ['#2b2f33', 'Grafitová']];
const BARVY_KALENDARE = ['#2f5bd3', '#0f7c8c', '#2e7a4d', '#a8620c', '#8e5bd3', '#c0392b', '#b5407a', '#37474f'];
const n = { upravaPripojeni: false, ukazKod: false, novaBarva: BARVY_KALENDARE[1], pracuje: false, sekce: 'pripojeni', klicZdravi: '',
  // Studio: seznam přístupů z motoru, rozepsaný nový a odkaz právě vytvořeného (nese klíč – jen v paměti, do zařízení se neukládá)
  studio: null, studioNacitam: false, studioChyba: '', studioJmeno: '', studioPrava: 'zverejnit', studioOdkaz: null,
  upozorneni: null, upozorneniNacitam: false, upozorneniChyba: '', domovDotaz: '', domovVysledky: null, domovChyba: '' };
// Rozbalené návody přežijí překreslení okna (data z motoru dorazí za pár vteřin a okno se překreslí – návod se
// dřív zavřel a stránka „uskočila“ zpět, Michal 5. 10.). Pamatuje se, co Michal sám rozbalil nebo zavřel.
const rozbaleno = {};
function detail(klic, vychozi) {
  const otevreno = klic in rozbaleno ? rozbaleno[klic] : !!vychozi;
  return '<details class="napoveda" data-detail="' + klic + '"' + (otevreno ? ' open' : '') + '>';
}
document.addEventListener('toggle', (e) => {
  const d = e.target;
  if (d && d.matches && d.matches('details[data-detail]')) rozbaleno[d.dataset.detail] = d.open;
}, true); // toggle nebublá – zachytit cestou dolů

// záložky okna Nastavení – vždy je vidět jen jedna
const ZALOZKY = [['pripojeni', 'Připojení'], ['posta', 'Pošta'], ['kalendare', 'Kalendáře'], ['pocasi', 'Počasí'], ['zdravi', 'Zdraví'], ['upozorneni', 'Upozornění'],
  ['instagram', 'Instagram'], ['studio', 'Studio'], ['vzhled', 'Vzhled'], ['aplikace', 'Aplikace']];
const zalozky = () => ZALOZKY.filter((z) => z[0] !== 'studio' || umiMotor('studioPristupy'));

// ---------------------------------------------------------------- vzhled

export function aplikujVzhled() {
  const motiv = uloziste.cti('asistent.motiv') || 'auto';
  if (motiv === 'auto') document.documentElement.removeAttribute('data-motiv');
  else document.documentElement.setAttribute('data-motiv', motiv);
  nastavAkcent(uloziste.cti('asistent.akcent') || AKCENTY[0][0]);
}

function hexNaHsl(hex) {
  const c = parseInt(hex.slice(1), 16);
  const r = ((c >> 16) & 255) / 255, g = ((c >> 8) & 255) / 255, b = (c & 255) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
  let h = 0, s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h *= 60;
  }
  return [Math.round(h), Math.round(s * 100), Math.round(l * 100)];
}

/** Z jedné barvy dopočítá tmavší odstín, jemný nádech a varianty pro tmavý režim. */
function nastavAkcent(hex) {
  const st = document.documentElement.style;
  const jmena = ['--a-l', '--a-l-dark', '--a-l-tint', '--a-d', '--a-d-dark', '--a-d-tint'];
  if (!/^#[0-9a-f]{6}$/i.test(hex) || hex.toLowerCase() === AKCENTY[0][0]) { jmena.forEach((j) => st.removeProperty(j)); return; }
  const [h, s, l] = hexNaHsl(hex);
  const sd = Math.min(s + 10, 90);
  // světlý režim: barva, tmavší pro najetí, jemný nádech; tmavý režim: světlá na text, sytá tmavší na tlačítka
  const hodnoty = [hex, `hsl(${h} ${s}% ${Math.max(l - 7, 6)}%)`, `hsl(${h} ${Math.min(s, 60)}% 94%)`,
    `hsl(${h} ${sd}% 70%)`, `hsl(${h} ${sd}% 34%)`, `hsl(${h} ${sd}% 70% / .15)`];
  jmena.forEach((j, i) => st.setProperty(j, hodnoty[i]));
}

// ---------------------------------------------------------------- úvod – připojení zařízení k motoru

function formularPripojeniHtml(predvyplnit) {
  const p = predvyplnit ? pripojeni() || {} : {};
  return '<div class="fmr">' +
    '<label class="fmr__cely"><span class="label">Adresa motoru</span><input class="field" data-pripojeni-url type="url" inputmode="url" ' +
      'autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="https://script.google.com/macros/s/…/exec" value="' + esc(p.url || '') + '"></label>' +
    '<label class="fmr__cely"><span class="label">Klíč</span><input class="field" data-pripojeni-klic type="password" ' +
      'autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="64 znaků z Apps Scriptu"></label></div>';
}

const ADRESA_MOTORU = /^https:\/\/script\.google\.com\/macros\/(u\/\d+\/)?s\/[\w-]+\/exec$/;

/** „Kód pro připojení“ = adresa motoru#klíč v jednom – na telefonu stačí vložit jednu věc do pole Adresa. */
function rozdelKod(text) {
  const m = /^(\S+?\/exec)[\s#]+(\S{32,})$/.exec(String(text || '').trim());
  return m && ADRESA_MOTORU.test(m[1]) ? { url: m[1], klic: m[2] } : null;
}

/** Kód pro připojení je klíč k poště – v zařízení s účtem ho ukázat až po hesle účtu (stačil by odemčený telefon nebo PC). */
async function ukazKodPripojeni() {
  if (ucet.odhlaseno()) { toast('Nejdřív se přihlas účtem – kód otevírá celou poštu.', true); return; }
  if (ucet.zapnuty()) {
    const heslo = await okno({ nadpis: 'Ukázat kód pro připojení', text: 'Kód otevírá celou poštu. Zadej heslo účtu Asistenta.',
      pole: { popisek: 'Heslo účtu', typ: 'password' }, ano: 'Ukázat' });
    if (!heslo) return;
    try { await ucet.overHeslo(heslo); } catch (e) { toast(e.message, true); return; }
  }
  n.ukazKod = true;
  obnovPanel('nastaveni');
}

async function zkusPripojit(koren, tlacitko) {
  let url = koren.querySelector('[data-pripojeni-url]').value.trim();
  let klic = koren.querySelector('[data-pripojeni-klic]').value.trim();
  const kod = rozdelKod(url);
  if (kod) { url = kod.url; if (!klic) klic = kod.klic; }
  const chyba = koren.querySelector('[data-pripojeni-chyba]');
  const ukaz = (t) => { chyba.textContent = t; chyba.hidden = !t; };
  if (!ADRESA_MOTORU.test(url)) { ukaz('Adresa má tvar https://script.google.com/macros/s/…/exec'); return false; }
  if (klic.length < 32) { ukaz('Klíč je krátký – zkopíruj ho celý.'); return false; }
  tlacitko.disabled = true;
  ukaz('');
  try {
    const info = await volej('info', {}, { url, klic });
    if (!info || !info.verze) throw new Error('Adresa neodpovídá jako motor Asistenta – zkontroluj, že je to nasazení projektu „Asistent“.');
    ulozPripojeni({ url, klic });
    stav.info = info;
    uloziste.pis('asistent.info', info);
    return true;
  } catch (e) {
    ukaz(e.message);
    return false;
  } finally {
    tlacitko.disabled = false;
  }
}

function poleUctuHtml(email) {
  return '<label class="fmr__cely"><span class="label">E-mail</span><input class="field" data-ucet-email type="email" name="email" ' +
      'autocomplete="username" inputmode="email" autocapitalize="off" spellcheck="false" value="' + esc(email || '') + '"></label>' +
    '<label class="fmr__cely"><span class="label">Heslo</span><input class="field" data-ucet-heslo type="password" name="password" ' +
      'autocomplete="current-password" autocapitalize="off" spellcheck="false"></label>';
}

/**
 * Přihlášení účtem (Firebase). Připojené zařízení uloží svou adresu motoru a klíč do účtu (bere je odtud server
 * a další zařízení), nové zařízení si je z účtu načte, ověří motorem a uloží. Vrací 'ucet' | 'pripojeno' | false.
 */
async function prihlasUctem(koren, tlacitko) {
  const email = koren.querySelector('[data-ucet-email]').value.trim();
  const heslo = koren.querySelector('[data-ucet-heslo]').value;
  const chyba = koren.querySelector('[data-ucet-chyba]');
  const ukaz = (t) => { chyba.textContent = t; chyba.hidden = !t; };
  if (!email || !heslo) { ukaz('Napiš e-mail i heslo.'); return false; }
  const popisek = tlacitko.textContent;
  tlacitko.disabled = true;
  tlacitko.textContent = 'Přihlašuji…';
  ukaz('');
  try {
    const zUctu = await ucet.prihlas(email, heslo);
    const mistni = jeDemo() ? null : pripojeni();
    if (mistni && mistni.url && mistni.klic && !stav.chyby.info) {
      if (!zUctu || zUctu.url !== mistni.url || zUctu.klic !== mistni.klic) await ucet.ulozPripojeni(mistni);
      return 'ucet';
    }
    if (!zUctu) {
      ukaz('Přihlášeno, ale v účtu ještě není připojení k motoru. Nejdřív se přihlas na zařízení, kde aplikace jede ' +
        '(Nastavení → Připojení → Účet) – uloží ho tam.');
      return false;
    }
    const info = await volej('info', {}, zUctu);
    if (!info || !info.verze) throw new Error('Motor neodpovídá – zkus to za chvíli.');
    ulozPripojeni(zUctu);
    stav.info = info;
    uloziste.pis('asistent.info', info);
    return 'pripojeno';
  } catch (e) {
    ukaz(e.kod === 'klic' ? 'Klíč motoru v účtu už neplatí – na zařízení, kde aplikace jede, se v Nastavení odhlas a znovu přihlas (uloží platný).'
      : e.message);
    return false;
  } finally {
    tlacitko.disabled = false;
    tlacitko.textContent = popisek;
  }
}

export function vykresliUvod(poPripojeni) {
  const el = document.getElementById('uvod');
  document.getElementById('aplikace').hidden = true;
  el.hidden = false;
  let jinak = !ucet.nastaveno();
  const logo = '<div class="uvod-logo"><span>' + IKONY.dnes + '</span><b>Asistent</b></div>';
  const vykresli = () => {
    // přihlášení účtem (e-mail a heslo), jinak adresa motoru a klíč jako dřív
    el.innerHTML = '<div class="card uvod-karta">' + logo + (!jinak
      ? '<p>Přihlas se účtem Asistenta – adresa motoru a klíč se načtou z účtu a data se ukážou hned.</p>' +
        '<form class="fmr" data-uvod-form>' + poleUctuHtml(ucet.stavUctu().email) +
          '<p class="pruh pruh-varovani fmr__cely" data-ucet-chyba hidden></p>' +
          '<div class="akce fmr__cely"><button type="button" class="odkaz" data-uvod-jinak>Připojit adresou a klíčem</button>' +
          '<button type="submit" class="btn btn--primary" data-uvod-prihlasit>Přihlásit</button></div></form>'
      : '<p>Schránka pro Clauda, pošta a kalendář na jednom místě. Na tomhle zařízení ještě není připojený motor.</p>' +
        formularPripojeniHtml(false) +
        '<p class="napoveda">Adresu (končí /exec) najdeš v Apps Scriptu v Nasadit → Spravovat nasazení, klíč v protokolu po spuštění ' +
          'nastavApi. Na dalším zařízení stačí do Adresy vložit <b>kód pro připojení</b> z Nastavení (obsahuje obojí). ' +
          'Klíč zůstane jen v tomhle zařízení – je to jako heslo k poště.</p>' +
        '<p class="pruh pruh-varovani" data-pripojeni-chyba hidden></p>' +
        '<div class="akce">' + (ucet.nastaveno() ? '<button type="button" class="odkaz" data-uvod-heslem>Přihlásit účtem</button>' : '') +
          '<button type="button" class="odkaz" data-uvod-ukazka>Jen vyzkoušet s ukázkovými daty</button>' +
          '<button type="button" class="btn btn--primary" data-uvod-pripojit>Připojit</button></div>') + '</div>';
    const form = el.querySelector('[data-uvod-form]');
    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault(); // přihlašuje Firebase, formulář se nikam neodesílá
        if (await prihlasUctem(el, form.querySelector('[data-uvod-prihlasit]'))) poPripojeni();
      });
      el.querySelector(ucet.stavUctu().email ? '[data-ucet-heslo]' : '[data-ucet-email]').focus();
    }
  };
  vykresli();
  el.onclick = async (e) => {
    const t = e.target.closest('button');
    if (!t) return;
    if (t.hasAttribute('data-uvod-jinak')) { jinak = true; vykresli(); }
    if (t.hasAttribute('data-uvod-heslem')) { jinak = false; vykresli(); }
    if (t.hasAttribute('data-uvod-ukazka')) { ulozPripojeni({ demo: true }); poPripojeni(); }
    if (t.hasAttribute('data-uvod-pripojit') && await zkusPripojit(el, t)) poPripojeni();
  };
  el.onkeydown = (e) => {
    if (e.key === 'Enter' && e.target.matches('[data-pripojeni-url], [data-pripojeni-klic]')) el.querySelector('[data-uvod-pripojit]').click();
  };
}

// ---------------------------------------------------------------- informace z motoru

/** znovu = přímo z motoru, ne z kopie na serveru (po nasazení nové verze motoru – zkontrolujZmeny v app.js). */
export function nactiInfo(znovu) {
  if (stav.nacita.info) return Promise.resolve();
  stav.nacita.info = true;
  return volej('info', znovu ? { znovu: true } : undefined)
    .then((info) => { stav.info = info; stav.chyby.info = null; uloziste.pis('asistent.info', info); })
    .catch((e) => { stav.chyby.info = e; })
    .then(() => { stav.nacita.info = false; zmeneno(); if (jeOtevreny('nastaveni')) obnovPanel('nastaveni'); });
}

// ---------------------------------------------------------------- panel Nastavení

export function otevriNastaveni(sekce) {
  // z pruhu „Motor není připojený“ rovnou formulář s adresou a klíčem
  n.upravaPripojeni = sekce === 'pripojeni' && !!stav.chyby.info;
  n.ukazKod = false;
  n.studioOdkaz = null;
  n.studio = null; // „naposledy“ u přístupů čerstvé při každém otevření okna
  if (sekce && zalozky().some((z) => z[0] === sekce)) n.sekce = sekce;
  else if (staryMotor() || stav.chyby.info) n.sekce = 'pripojeni';
  otevriPanel({ id: 'nastaveni', trida: 'panel-okno panel-nastaveni', titul: 'Nastavení', vykresli: nastaveniHtml });
  nactiInfo();
}

function sekcePripojeni() {
  let h = '<section class="card nast-sekce" data-sekce="pripojeni"><h3>Připojení</h3>';
  if (jeDemo()) {
    h += '<p class="nast-stav"><i></i>Ukázkový režim – data nejsou skutečná.</p>';
  } else if (stav.chyby.info) {
    h += '<p class="nast-stav chyba"><i></i>' + esc(stav.chyby.info.message) + '</p>';
  } else if (stav.info) {
    h += '<p class="nast-stav ok"><i></i>Připojeno · motor ' + esc(stav.info.verze || '') + (stav.info.ucet ? ' · ' + esc(stav.info.ucet) : '') + '</p>';
    if (staryMotor()) h += novaVerzeMotoruHtml();
  } else {
    h += '<p class="nast-stav"><i></i>Ověřuji…</p>';
  }
  if (n.upravaPripojeni || jeDemo()) {
    h += formularPripojeniHtml(!jeDemo()) + '<p class="pruh pruh-varovani" data-pripojeni-chyba hidden></p>' +
      '<div class="akce"><button type="button" class="btn btn--primary" data-nast="ulozit-pripojeni">Uložit a vyzkoušet</button></div>';
  } else {
    if (n.ukazKod) {
      const p = pripojeni() || {};
      h += '<label><span class="label">Kód pro připojení dalšího zařízení</span><input class="field kod-pripojeni" data-kod-pripojeni readonly value="' +
        esc(p.url + '#' + p.klic) + '"></label>' +
        '<p class="napoveda">Je v něm adresa i klíč (heslo k poště). E-mailem ho neposílej – ' + (ucet.zapnuty()
          ? 'na novém zařízení se stačí přihlásit účtem.' : 'na novém zařízení ho vlož do pole Adresa.') + '</p>';
    }
    h += '<div class="akce">' +
      (n.ukazKod ? '<button type="button" class="btn btn--primary btn--sm" data-nast="kopirovat-kod">Kopírovat kód</button>'
        : '<button type="button" class="btn btn--ghost btn--sm" data-nast="kod-zarizeni">Připojit další zařízení</button>') +
      '<button type="button" class="btn btn--ghost btn--sm" data-nast="zmenit-pripojeni">Změnit adresu nebo klíč</button>' +
      '<button type="button" class="btn btn--ghost btn--sm" data-nast="odpojit">Odpojit toto zařízení</button></div>';
  }
  if (!jeDemo()) h += uctuHtml();
  return h + '</section>';
}

function popisChybyUctu(e) {
  const kod = String((e && e.code) || '');
  if (/permission-denied/.test(kod)) return 'Databáze odmítla přístup – přihlas se znovu.';
  if (/unavailable|network/.test(kod)) return 'Firebase není dostupný (síť) – data se berou z motoru.';
  return (e && e.message) || String(e);
}

/** Účet Asistenta (Firebase): přihlášení na dalších zařízeních e-mailem a heslem a data ze serveru hned po otevření. */
function uctuHtml() {
  const u = ucet.stavUctu();
  if (!u.nastaveno) return '';
  let h = '<h3>Účet</h3>';
  if (u.zapnuty && u.prihlasen) {
    const sv = u.server;
    const chyby = (sv && sv.chyby) || [];
    h += '<p class="nast-stav ok"><i></i>Přihlášeno · ' + esc(u.email) + '</p>';
    h += sv && sv.kdy
      ? '<p class="nast-stav ' + (chyby.length ? 'chyba' : 'ok') + '"><i></i>Data ze serveru ' + esc(kdyKratce(sv.kdy)) +
        (u.obnovuje ? ' · obnovuji…' : '') + '</p>' + (chyby.length ? '<p class="napoveda">' + chyby.map(esc).join('<br>') + '</p>' : '')
      : '<p class="nast-stav"><i></i>' + (u.obnovuje ? 'Server chystá první data…' : 'Server zatím data nepřipravil.') + '</p>';
    if (u.chyba) h += '<p class="pruh pruh-varovani">' + esc(popisChybyUctu(u.chyba)) + '</p>';
    h += '<p class="napoveda">Server se motoru ptá každých 10 minut (6–23 h), při otevření aplikace se staršími daty a chvíli po každé změně. ' +
      'Aplikace data ukáže hned, na motor čeká jen u akcí. Na dalším zařízení stačí e-mail a heslo.</p>' +
      '<div class="akce"><button type="button" class="btn btn--ghost btn--sm" data-nast="ucet-obnovit"' + (u.obnovuje ? ' disabled' : '') + '>Obnovit na serveru</button>' +
      '<button type="button" class="btn btn--ghost btn--sm" data-nast="ucet-odhlasit">Odhlásit účet</button></div>';
  } else {
    h += u.zapnuty ? '<p class="nast-stav chyba"><i></i>Přihlášení vypršelo – přihlas se znovu.</p>'
      : '<p class="napoveda">S účtem se na dalším zařízení přihlásíš jen e-mailem a heslem a data se načtou hned – server je pro aplikaci ' +
        'chystá každých 10 minut. Adresa motoru a klíč se po přihlášení uloží do účtu (vidí je jen tvůj účet a server).</p>';
    h += '<form class="fmr" data-ucet-form>' + poleUctuHtml(u.email) + '<p class="pruh pruh-varovani fmr__cely" data-ucet-chyba hidden></p>' +
      '<div class="akce fmr__cely"><button type="submit" class="btn btn--primary btn--sm" data-ucet-prihlasit>Přihlásit účet</button></div></form>';
  }
  return h;
}

// přihlášení účtem v Nastavení (formulář kvůli Klíčence v iPhonu – nabídne uložení hesla)
document.addEventListener('submit', async (e) => {
  const form = e.target;
  if (!form.matches || !form.matches('[data-ucet-form]')) return;
  e.preventDefault();
  const vysledek = await prihlasUctem(form, form.querySelector('[data-ucet-prihlasit]'));
  if (vysledek === 'pripojeno') { location.reload(); return; }
  if (vysledek) { toast('Účet přihlášen ✓'); obnovPanel('nastaveni'); }
});

function sekcePosty() {
  const p = (stav.info && stav.info.posta) || {};
  let h = '<section class="card nast-sekce" data-sekce="posta"><h3>Pošta</h3>';
  h += '<p>Osobní: <b>' + esc(p.osobniAdresa || '—') + '</b></p>';
  h += '<div class="fmr"><label><span class="label">Pracovní adresa</span><input class="field" data-nast-pracovni type="email" inputmode="email" ' +
    'autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="jmeno@firma.cz" value="' + esc(p.pracovniAdresa || '') + '"></label>' +
    '<div><button type="button" class="btn btn--ghost" data-nast="ulozit-postu">Uložit</button></div></div>';
  if (p.pracovniAdresa && !wedos.zapnuto()) { // WEDOS: odesílá server přímo, Gmail „Odesílat poštu jako“ netřeba
    h += '<p class="nast-stav ' + (p.lzeOdesilatZPracovni ? 'ok' : 'chyba') + '"><i></i>' +
      (p.lzeOdesilatZPracovni ? 'Odpovědi na pracovní poštu půjdou z pracovní adresy.' : 'Z pracovní adresy zatím odesílat nejde – Gmail ji nemá v „Odesílat poštu jako“.') + '</p>';
    // odesílání z pracovní adresy = alias v Gmailu (ověřený); motor ho jen přečte, nastavit ho musí Michal (heslo k pracovní schránce)
    if (!p.lzeOdesilatZPracovni) {
      h += '<ol class="napoveda kroky"><li>Gmail na počítači → ozubené kolo → <b>Zobrazit všechna nastavení</b> → <b>Účty a import</b> → ' +
        'Odesílat poštu jako → <b>Přidat další e-mailovou adresu</b>.</li>' +
        '<li>Jméno a adresa <b>' + esc(p.pracovniAdresa) + '</b> → Další → SMTP server <b>wes1-smtp.wedos.net</b>, port <b>587</b> (TLS), ' +
        'uživatelské jméno = celá adresa, heslo k pracovní schránce (zadáš jen ty).</li>' +
        '<li>Gmail pošle <b>ověřovací kód</b> na pracovní adresu – přijde přes přeposílání z WEDOSu; kód zadej nebo klikni na odkaz.</li>' +
        '<li>Pak tady <b>Zkontrolovat znovu</b>.</li></ol>' +
        '<div class="akce"><button type="button" class="btn btn--ghost" data-nast="znovu-info">Zkontrolovat znovu</button></div>';
    }
  }
  if (!wedos.zapnuto()) h += detail('posta-pracovni') + '<summary>Jak dostat pracovní poštu do aplikace</summary><ol>' + // WEDOS: přeposílání netřeba
    '<li>WEDOS WebMail → Nastavení → Filtry → Vytvořit: Všechny zprávy, akce <b>Přeposlat zprávu na</b> tvůj Gmail a tlačítkem + druhá akce ' +
    '<b>Zkopírovat zprávu do → Příchozí pošta</b> (jinak WEDOS přeposlané maže). Gmail sám poštu z jiných serverů od 2026 nestahuje.</li>' +
    '<li>V Gmailu: Nastavení → Účty a import → <b>Přidat další e-mailovou adresu</b> (Odesílat poštu jako) → SMTP serveru WEDOS ' +
    '(wes1-smtp.wedos.net, login celá adresa, heslo zadáš jen ty).</li>' +
    '<li>Sem napiš pracovní adresu a ulož. Aplikace pak pracovní poštu oddělí a odpovídá z ní.</li></ol>' +
    '<p>Přeposíláním se firemní e-maily ukládají i v osobním účtu Google – je to rozhodnutí firmy, ne aplikace.</p></details>';
  // ---- WEDOS – pracovní schránka přímo (server IMAP/SMTP): celý oddíl i jeho tlačítka jsou v js/wedos.js
  h += wedos.nastaveniHtml();
  // podpis na konec e-mailu – vloží se do psaní (nový e-mail i odpověď), před odesláním jde upravit
  const podpisy = p.podpisy || {};
  const jmeno = uloziste.cti('asistent.jmeno') || '';
  h += '<h3>Podpis</h3><p class="napoveda">Vloží se na konec nového e-mailu i odpovědi; před odesláním ho můžeš upravit.' +
    (staryMotor() ? ' Uložit ho půjde po nasazení nové verze motoru.' : '') + '</p>' +
    '<label><span class="label">Osobní</span><textarea class="field" rows="3" data-nast-podpis="osobni" placeholder="S pozdravem&#10;' + esc(jmeno || 'Jméno') + '">' +
      esc(podpisy.osobni || '') + '</textarea></label>' +
    (p.pracovniAdresa || wedos.zapnuto() ? '<label><span class="label">Pracovní · ' + esc(wedos.zapnuto() ? wedos.pracovniAdresa() : p.pracovniAdresa) + '</span><textarea class="field" rows="5" data-nast-podpis="pracovni" ' +
      'placeholder="S pozdravem&#10;&#10;' + esc(jmeno || 'Jméno Příjmení') + '&#10;pozice · firma&#10;telefon · web">' + esc(podpisy.pracovni || '') + '</textarea></label>' : '') +
    '<div class="akce"><button type="button" class="btn btn--primary" data-nast="ulozit-podpisy"' + (staryMotor() ? ' disabled' : '') + '>Uložit podpis</button></div>';
  // návrhy odpovědí od Clauda: motor dá konverzace „čeká na tebe“ na Disk, naplánovaná úloha k nim napíše návrh
  if (umiMotor('navrhyNastavit')) {
    const r = p.navrhyOdpovedi || 'obe';
    h += '<h3>Návrhy odpovědí od Clauda</h3><p class="napoveda">U konverzací, které čekají na tvou odpověď, připraví Claude návrh (naplánovaná úloha ' +
      '„Návrhy odpovědí“). Text e-mailů jde jen přes tvůj Disk a Clauda; odesíláš vždycky ty.</p>' +
      '<div class="segment" role="group" aria-label="Návrhy odpovědí">' + [['obe', 'Osobní i pracovní'], ['osobni', 'Jen osobní'], ['vypnuto', 'Vypnuto']].map((x) =>
        '<button type="button" class="chip" data-nast-navrhy="' + x[0] + '" aria-pressed="' + (r === x[0]) + '">' + x[1] + '</button>').join('') + '</div>';
  }
  return h + '</section>';
}

function sekceKalendaru() {
  const kalendare = (stav.info && stav.info.kalendare) || [];
  let h = '<section class="card nast-sekce" data-sekce="kalendare"><h3>Kalendáře</h3>';
  if (kalendare.length) {
    h += '<ul class="kal-polozky">' + kalendare.map((k) => '<li class="kal-polozka" style="--b:' + esc(k.barva) + '"><i class="tecka-kal"></i>' +
      '<span class="grow"><b>' + esc(k.nazev) + '</b><small>' + (k.zdroj === 'icloud' ? 'z iPhonu (iCloud) · jen čtení' : 'Google' + (k.zapis ? ' · zápis' : ' · jen čtení')) + '</small></span>' +
      (staryMotor() ? '' : '<select class="field field--sm" data-nast-kal-druh="' + esc(k.id) + '" aria-label="Druh kalendáře ' + esc(k.nazev) + '">' +
        DRUHY.map((d) => '<option value="' + d[0] + '"' + ((k.druh || 'osobni') === d[0] ? ' selected' : '') + '>' + d[1] + '</option>').join('') + '</select>') +
      (k.zdroj === 'icloud' ? '<button type="button" class="btn btn--ghost btn--sm" data-nast-kal-odebrat="' + esc(k.id) + '">Odebrat</button>' : '') +
      '<label class="prepinac" title="Ukazovat v aplikaci"><input type="checkbox" data-nast-kal-zobrazit="' + esc(k.id) + '"' + (k.skryty ? '' : ' checked') +
      ' aria-label="Ukazovat ' + esc(k.nazev) + '"><span></span></label></li>').join('') + '</ul>';
  } else {
    h += '<p class="muted">Zatím žádný kalendář.</p>';
  }
  h += '<h3>Přidat kalendář z iPhonu</h3>' +
    '<div class="napoveda"><ol><li>V iPhonu otevři <b>Kalendář</b> → dole <b>Kalendáře</b> → ⓘ u kalendáře.</li>' +
    '<li>Zapni <b>Veřejný kalendář</b> → <b>Sdílet odkaz</b> → <b>Kopírovat</b>.</li>' +
    '<li>Odkaz vlož sem. Kdo odkaz zná, kalendář přečte – nikomu ho neposílej; zůstane jen v motoru.</li></ol></div>' +
    '<div class="fmr"><label><span class="label">Název</span><input class="field" data-nast-kal-nazev type="text" placeholder="např. Rodina"></label>' +
    '<label class="fmr__cely"><span class="label">Odkaz</span><input class="field" data-nast-kal-odkaz type="url" inputmode="url" autocomplete="off" ' +
      'autocapitalize="off" spellcheck="false" placeholder="webcal://p…-caldav.icloud.com/published/…"></label></div>' +
    '<div class="spread"><div class="barvy" role="group" aria-label="Barva kalendáře">' + BARVY_KALENDARE.map((b) => '<button type="button" class="barva" style="--b:' + b +
      '" data-nast-kal-barva="' + b + '" aria-pressed="' + (b === n.novaBarva) + '" aria-label="Barva ' + b + '"></button>').join('') + '</div>' +
    '<button type="button" class="btn btn--primary" data-nast="pridat-kalendar">Přidat</button></div>';
  h += '<h3>Zápis a zápasy</h3>' +
    '<p class="napoveda">Nové události a zápasy se zapisují do kalendářů Google (iCloud jde jen číst). V iPhonu je uvidíš vedle iCloudu, když si ' +
    'jednou přidáš účet Google: Nastavení → Aplikace → Kalendář → Účty kalendářů → Přidat účet → Google (stejný účet jako Gmail).</p>' +
    (fotbalTymyHtml() || zapasyHtml(false));
  return h + '</section>';
}

function sekceVzhledu() {
  const motiv = uloziste.cti('asistent.motiv') || 'auto';
  const akcent = uloziste.cti('asistent.akcent') || AKCENTY[0][0];
  return '<section class="card nast-sekce" data-sekce="vzhled"><h3>Vzhled</h3>' +
    segment([['auto', 'Podle zařízení'], ['svetly', 'Světlý'], ['tmavy', 'Tmavý']], motiv, 'data-nast-motiv', 'Motiv') +
    '<div class="barvy" role="group" aria-label="Barva aplikace">' + AKCENTY.map((a) => '<button type="button" class="barva" style="--b:' + a[0] +
      '" data-nast-akcent="' + a[0] + '" aria-pressed="' + (a[0] === akcent) + '" title="' + esc(a[1]) + '" aria-label="' + esc(a[1]) + '"></button>').join('') + '</div>' +
    // jméno jen v tomhle zařízení (do veřejného kódu nepatří) – na telefonu nahoře a v pozdravu
    '<div class="fmr"><label><span class="label">Jméno</span><input class="field" data-nast-jmeno type="text" autocomplete="given-name" ' +
      'placeholder="např. Michal" value="' + esc(uloziste.cti('asistent.jmeno') || '') + '"></label>' +
    '<label><span class="label">Oslovení v pozdravu</span><input class="field" data-nast-osloveni type="text" autocomplete="off" ' +
      'placeholder="např. Michale" value="' + esc(uloziste.cti('asistent.osloveni') || '') + '"></label></div></section>';
}

function sekceAplikace() {
  return '<section class="card nast-sekce" data-sekce="aplikace"><h3>Aplikace</h3>' +
    '<p>Verze ' + VERZE_APLIKACE + '. Nové verze se načtou samy při dalším otevření.</p>' +
    '<div class="akce"><button type="button" class="btn btn--ghost btn--sm" data-nast="smazat-data">Smazat uložená data v zařízení</button></div>' +
    (naPc() ? sekcePc() : '') + '</section>';
}

// ---------------------------------------------------------------- Asistent na PC (Michal 18. 10.: „widget na PC … oznámení na e-maily“)
/** „Teď na ikoně: 3 = 1 hoří + 2 nové k odpovědi“ – ať je jasné, čeho je číslo (Michal 18. 10.). */
function odznakRozpadHtml(rezim) {
  if (rezim === 'vypnuto') return '';
  // stejné počítání jako js/pc_vyber.js rozpadIkony (tady bez importu, ať Nastavení nenačítá modul oznámení při startu)
  const r = { hori: 0, nove: 0, ostatni: 0 };
  vsechnyZpravy().forEach((m) => {
    if (!m || m.tiche || m.vedomi) return;
    const st = stavZpravy(m);
    if (st === 'hori') r.hori++;
    else if (st === 'ceka' || st === 'otazka') { if (m.neprectena) r.nove++; else r.ostatni++; }
  });
  r.celkem = rezim === 'hori' ? r.hori : rezim === 'pozornost' ? r.hori + r.nove + r.ostatni : r.hori + r.nove;
  const casti = [r.hori + ' hoří'];
  if (rezim !== 'hori') casti.push(r.nove + ' nových k odpovědi');
  if (rezim === 'pozornost') casti.push(r.ostatni + ' přečtených k odpovědi');
  return '<p class="nast-odznak-rozpad"><b>Teď na ikoně: ' + r.celkem + '</b> = ' + casti.join(' + ') +
    (rezim !== 'pozornost' && r.ostatni ? ' <span class="napoveda">(dalších ' + r.ostatni + ' přečtených čeká na odpověď v Poště)</span>' : '') + '</p>';
}

// Instalace jako aplikace (Chrome / Edge), odznak na ikoně, oznámení ve Windows, mini okno a plovoucí okno. Volby jsou v zařízení
// (asistent.pc); chování v js/pc.js (odznak, oznámení) a js/mini.js (mini stránka, plovoucí okno) – načtou se až po startu.

const PC = 'asistent.pc';
const PC_VYCHOZI = { odznak: 'nove', oznameni: false, druhy: {}, predmet: false, ticho: true };
/** Volby PC v zařízení: odznak ('pozornost' | 'hori' | 'vypnuto'), oznameni (zapnutá), druhy { druh: false = vypnutý },
 *  predmet (i předmět v oznámení a mini okně), ticho (22–6 nic). */
export function pcNastaveni() {
  const v = uloziste.cti(PC) || {};
  return Object.assign({}, PC_VYCHOZI, v, { druhy: Object.assign({}, v.druhy) });
}
function ulozPc(zmena) {
  uloziste.pis(PC, Object.assign(pcNastaveni(), zmena));
  if (hooky.pc) hooky.pc.zmenaNastaveni(); else nactiPcModul();
  zmeneno();
}
/** Modul odznaku a oznámení (js/pc.js) – po zapnutí v Nastavení, když ho app.js po startu nenačetl. */
function nactiPcModul() {
  return hooky.nactiPc ? hooky.nactiPc() : import('./pc.js').then((m) => { if (!hooky.pc) m.spust({}); return m; });
}
/** Běží jako nainstalovaná aplikace ve vlastním okně (ne v záložce prohlížeče)? */
export function nainstalovano() {
  return ['standalone', 'window-controls-overlay', 'minimal-ui'].some((m) => window.matchMedia('(display-mode: ' + m + ')').matches);
}
// druhy oznámení – stejné jako js/pc_vyber.js DRUHY (tady bez importu, ať Nastavení nenačítá modul oznámení při startu)
const DRUHY_OZNAMENI = [['hori', 'Pošta – hoří', 'nová konverzace, která hoří'],
  ['ceka', 'Pošta – čeká na tebe', 'nepřečtená konverzace, která čeká na odpověď (i otázky)'],
  ['hlidani', 'Hlídaní odesílatelé', 'e-mail od někoho, koho hlídáš'],
  ['jidlo', 'Claude se ptá k jídlu', 'otázka k jídlu, které jsi zapsal'],
  ['instagram', 'Instagram', 'reel, plakát nebo příběh vyšel – nebo nevyšel'],
  ['doplnek', 'Připomínka doplňku', 've stejný čas jako upozornění do iPhonu, když doplněk není odškrtnutý']];

function sekcePc() {
  const n = pcNastaveni();
  const app = nainstalovano();
  const instalace = window.asistentInstalace;
  let h = '<h3>Na tomhle PC</h3>' +
    (app ? '<p class="nast-stav ok"><i></i>Běží jako aplikace ve vlastním okně</p>'
      : '<p class="nast-stav"><i></i>Otevřené v prohlížeči' + (instalace ? ' – jde nainstalovat jako aplikace' : '') + '</p>') +
    (!app && instalace ? '<div class="akce"><button type="button" class="btn btn--primary btn--sm" data-nast="pc-instalovat">' + IKONY.plus + '<span>Nainstalovat na PC</span></button></div>' : '') +
    detail('pc-instalace', !app) + '<summary>Jak ji mít jako aplikaci ve Windows (Chrome nebo Edge)</summary><ol class="kroky">' +
    '<li><b>Nainstalovat:</b> tlačítko výš, nebo v Chromu vpravo v adresním řádku ikona <b>Nainstalovat</b> (monitor se šipkou) – případně ⋮ → ' +
      '<b>Přenést, sdílet a nainstalovat</b> → <b>Nainstalovat stránku jako aplikaci</b>. V Edgi ⋯ → <b>Aplikace</b> → <b>Nainstalovat tento web jako aplikaci</b>.</li>' +
    '<li><b>Připnout na hlavní panel:</b> když aplikace běží, klepni pravým na její ikonu dole v hlavním panelu → <b>Připnout na hlavní panel</b>.</li>' +
    '<li><b>Spouštět po zapnutí PC:</b> do adresního řádku Chromu napiš <code>chrome://apps</code> → pravým na <b>Asistent</b> → ' +
      '<b>Spustit aplikaci při přihlášení</b> (anglicky „Start app when you sign in“). V Edgi <code>edge://apps</code> → ⋯ u Asistenta → ' +
      '<b>Automaticky spustit při přihlášení zařízení</b>.</li>' +
    '<li><b>Rychlé akce:</b> pravým na ikonu v hlavním panelu → Pošta, Přehled, Mini okno, Nový zápis jídla.</li>' +
    '<li>Totéž na pracovním i domácím PC – volby níž si pamatuje každé PC samo.</li></ol></details>';
  // odznak na ikoně (Badging API) – jen nainstalovaná aplikace, dokud běží
  if ('setAppBadge' in navigator) {
    h += '<h3>Odznak na ikoně</h3>' +
      segment([['nove', 'Hoří + nové k odpovědi'], ['pozornost', 'Vše k vyřízení'], ['hori', 'Jen hoří'], ['vypnuto', 'Vypnuto']], n.odznak, 'data-nast-odznak', 'Odznak na ikoně') +
      odznakRozpadHtml(n.odznak) +
      '<p class="napoveda">Číslo na ikoně v hlavním panelu. Výchozí: e-maily, které hoří, a <b>nepřečtené</b>, které čekají na tvou odpověď ' +
      '(přečtené čekající jsou v Poště, na ikonu nejdou). Jen u nainstalované aplikace, dokud běží – i minimalizovaná.</p>';
  }
  h += '<h3>Oznámení ve Windows</h3>' + oznameniHtml(n);
  // mini okno a plovoucí okno (js/mini.js)
  h += '<h3>Mini okno</h3><p class="napoveda">Malý přehled 360 × 640: co hoří a čeká v poště, dnešní program, pití a doplňky s tlačítky, ' +
    'další zápas, Instagram, počasí a připravenost. <b>Plovoucí okno</b> zůstane vždy navrchu i nad jinými programy a obnovuje se samo. ' +
    'V aplikaci přepne na mini <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>A</kbd> (v záložce Chromu tu zkratku bere Chrome – v nainstalované aplikaci jde).</p>' +
    '<div class="akce"><button type="button" class="btn btn--ghost btn--sm" data-nast="pc-mini-okno">Otevřít mini okno</button>' +
    '<button type="button" class="btn btn--ghost btn--sm" data-nast="pc-mini-sem">Přepnout sem na mini</button>' +
    (umiPlovouci() ? '<button type="button" class="btn btn--primary btn--sm" data-nast="pc-plovouci">Plovoucí okno – vždy navrchu</button>' : '') + '</div>';
  return h;
}

function oznameniHtml(n) {
  const o = typeof Notification === 'function' ? Notification.permission : '';
  if (!o) return '<p class="nast-stav chyba"><i></i>Tenhle prohlížeč oznámení neumí.</p>';
  if (o === 'denied') {
    return '<p class="nast-stav chyba"><i></i>Oznámení jsou v prohlížeči zakázaná</p>' +
      '<ol class="napoveda kroky"><li>V aplikaci ⋮ (v Chromu ikona vlevo v adresním řádku) → <b>Nastavení webu</b> / <b>Oprávnění</b> → <b>Oznámení: Povolit</b>.</li>' +
      '<li>Ve Windows Nastavení → Systém → <b>Oznámení</b> → zapnutý <b>Google Chrome</b> (nebo Edge) a vypnuté <b>Nerušit</b>.</li>' +
      '<li>Pak sem a <b>Zkontrolovat znovu</b>.</li></ol>' +
      '<div class="akce"><button type="button" class="btn btn--ghost btn--sm" data-nast="pc-oznameni-znovu">Zkontrolovat znovu</button></div>';
  }
  if (o !== 'granted' || !n.oznameni) {
    return '<p class="nast-stav"><i></i>Vypnuto</p><p class="napoveda">Přijde oznámení ve Windows, když začne hořet e-mail, přijde nový, který čeká na ' +
      'tebe, napíše hlídaný odesílatel, Claude se zeptá k jídlu, reel nebo plakát vyjde (nebo nevyjde) a připomínka doplňku. Prohlížeč se po klepnutí ' +
      'zeptá na povolení.</p>' + bezUctu() +
      '<div class="akce"><button type="button" class="btn btn--primary btn--sm" data-nast="pc-oznameni-zapnout">Zapnout oznámení</button></div>';
  }
  return '<p class="nast-stav ok"><i></i>Zapnuto – dokud aplikace běží (i minimalizovaná)</p>' + bezUctu() +
    '<div class="nast-druhy">' + DRUHY_OZNAMENI.map((d) => '<label class="prepinac-radek"><span><b>' + d[1] + '</b><small>' + d[2] + '</small></span>' +
      '<span class="prepinac"><input type="checkbox" data-nast-pc-druh="' + d[0] + '"' + (n.druhy[d[0]] === false ? '' : ' checked') + ' aria-label="' + d[1] + '"><span></span></span></label>').join('') + '</div>' +
    '<h4>Co ukazovat v oznámeních a v mini okně</h4>' +
    segment([['ne', 'Jen odesílatel a stav'], ['ano', 'I předmět']], n.predmet ? 'ano' : 'ne', 'data-nast-pc-predmet', 'Co ukazovat') +
    '<p class="napoveda">Výchozí je jen kdo a v jakém stavu – PC v práci vidí i ostatní. „I předmět“ přidá předmět e-mailu, otázku k jídlu, název reelu a doplňku.</p>' +
    '<label class="prepinac-radek"><span><b>Tiché hodiny 22–6</b><small>v noci nic nevyskočí (a ráno nepřijde najednou)</small></span>' +
      '<span class="prepinac"><input type="checkbox" data-nast-pc-ticho' + (n.ticho ? ' checked' : '') + ' aria-label="Tiché hodiny"><span></span></span></label>' +
    '<div class="akce"><button type="button" class="btn btn--ghost btn--sm" data-nast="pc-oznameni-vypnout">Vypnout</button>' +
    '<button type="button" class="btn btn--primary btn--sm" data-nast="pc-oznameni-test">Zkušební oznámení</button></div>';
}

/** Bez účtu se data obnovují jen při otevření a Obnovit – oznámení by chodila pozdě. */
function bezUctu() {
  return ucet.nastaveno() && !ucet.zapnuty() && !jeDemo()
    ? '<p class="pruh pruh-varovani">Oznámení potřebují data živě ze serveru – přihlas se účtem (záložka Připojení → Účet). Bez něj se pošta obnoví jen při otevření a Obnovit.</p>' : '';
}

/** Mini okno jako samostatné malé okno (v nainstalované aplikaci okno aplikace bez lišty prohlížeče). Volat přímo v klepnutí. */
export function otevriMiniOkno() {
  const w = window.open('./#mini', 'asistent-mini', 'popup,width=380,height=700');
  if (!w) toast('Prohlížeč okno zablokoval – povol vyskakovací okna pro Asistenta', true);
  return w;
}

/** Motor bez seznamu akcí = starší kód. Nové věci (počasí, zdraví…) ukáže až Nová verze nasazení. */
function novaVerzeMotoruHtml() {
  return '<div class="pruh pruh-varovani"><b>Motor je starší verze</b> – počasí a další novinky ukáže až nový kód.</div>' +
    '<ol class="napoveda kroky"><li>Otevři projekt motoru na script.google.com a vlož do <b>Kód.gs</b> nový kód z GitHubu (apps-script/Kod.gs).</li>' +
    '<li><b>Uložit</b> (Ctrl+S).</li><li><b>Nasadit → Spravovat nasazení</b> → tužka → Verze: <b>Nová verze</b> → Nasadit. Adresa zůstane stejná.</li>' +
    '<li>Tady v aplikaci klepni na Obnovit.</li></ol>';
}

function sekcePocasi() {
  const misto = (stav.info && stav.info.pocasi && stav.info.pocasi.misto) || (stav.pocasi && stav.pocasi.misto);
  let h = '<section class="card nast-sekce" data-sekce="pocasi"><h3>Počasí · ČHMÚ</h3>';
  if (staryMotor()) return h + '<p>Počasí ukáže nová verze motoru.</p>' + novaVerzeMotoruHtml() + '</section>';
  const zap = pocasi.polohaZapnuta();
  h += '<label class="prepinac-radek"><span><b>Podle mé polohy</b><small>na tomhle zařízení – výstrahy pro obec, kde jsi, nejbližší řeka, předpověď kraje a teplota teď</small></span>' +
    '<span class="prepinac"><input type="checkbox" data-nast-poloha' + (zap ? ' checked' : '') + '><span></span></span></label>' +
    (zap && stav.chybaPolohy ? '<p class="nast-stav chyba"><i></i>' + esc(stav.chybaPolohy) + '</p>' : '') +
    '<p class="napoveda">Poloha (zaokrouhlená na ~1 km) jde jen tvému motoru, mapové službě ČÚZK (kód obce) a Open-Meteo (teplota teď). ' +
    'Motor si pamatuje poslední místo pro ranní upozornění – po vypnutí ho zapomene.</p>' +
    '<p>Teď: <b>' + esc(pocasi.nazevMista() || misto || (jeDemo() ? 'Veselí nad Moravou (ukázka)' : '—')) + '</b>' +
      (stav.pocasi && stav.pocasi.domov ? ' <span class="tag">domov</span>' : stav.pocasi && stav.pocasi.podlePolohy ? ' <span class="tag">podle polohy</span>' : '') + '</p>' +
    (umiMotor('pocasiDomov') ? domovHtml(misto) : '') +
    '<p class="napoveda">Na Přehledu je jen to důležité: výstrahy ČHMÚ pro tvoje místo (bouřky, vedro, mráz, povodně, smog), povodňový stupeň ' +
    'na řece a krátká předpověď kraje na dnes až tři dny. Klepnutím na kartu Počasí se otevře celý přehled.</p>' +
    '<p class="napoveda">Data: Český hydrometeorologický ústav (otevřená data, CC BY 4.0). Motor je stahuje šetrně – ' +
    'jen když se změní, přehled drží 15 minut.</p>';
  return h + '</section>';
}

/** Domov pro počasí: obec podle jména (Open-Meteo, jen název – žádná poloha), uloží se v motoru pro všechna zařízení. */
function domovHtml(misto) {
  const domov = !!(stav.info && stav.info.pocasi && stav.info.pocasi.domov);
  const v = n.domovVysledky;
  return '<div class="nast-domov"><h4>Domov</h4>' +
    '<p>' + (domov ? 'Domov: <b>' + esc(misto) + '</b> <button type="button" class="odkaz" data-nast="domov-zrusit">zrušit</button>'
      : 'Domov není nastavený – bez polohy se ukazuje ' + esc(misto || 'výchozí místo') + '.') + '</p>' +
    '<p class="napoveda">V okolí domova (do 8 km) ukáže počasí pro domov, i když telefon nebo PC hlásí polohu o pár km vedle ' +
    '(poloha podle Wi-Fi). Dál od domova podle skutečné polohy, s vypnutou polohou vždy domov. Platí pro všechna zařízení.</p>' +
    '<div class="nast-domov__hledat"><input class="field" data-domov-hledat maxlength="60" placeholder="obec, např. Strážnice" value="' + esc(n.domovDotaz || '') + '">' +
    '<button type="button" class="btn btn--sm" data-nast="domov-najit">Najít</button></div>' +
    (n.domovChyba ? '<p class="nast-stav chyba"><i></i>' + esc(n.domovChyba) + '</p>' : '') +
    (v ? (v.length ? '<ul class="nast-domov__vysledky">' + v.map((x, i) => '<li><button type="button" class="btn btn--ghost btn--sm" data-nast="domov-vybrat" data-index="' + i + '">' +
      '<b>' + esc(x.nazev) + '</b>' + (x.kde ? '<small>' + esc(x.kde) + '</small>' : '') + '</button></li>').join('') + '</ul>'
      : '<p class="napoveda">Nic nenalezeno – zkus jiný tvar názvu.</p>') : '') +
    '</div>';
}

// Enter v poli domova = Najít
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' || !e.target || !e.target.matches || !e.target.matches('[data-domov-hledat]')) return;
  e.preventDefault();
  const b = e.target.closest('.nast-domov').querySelector('[data-nast="domov-najit"]');
  if (b) b.click();
});

function sekceZdravi() {
  let h = '<section class="card nast-sekce" data-sekce="zdravi"><h3>Zdraví · WHOOP</h3>';
  if (staryMotor()) return h + '<p>Zdraví ukáže nová verze motoru.</p>' + novaVerzeMotoruHtml() + '</section>';
  const w = (stav.zdravi && stav.zdravi.whoop) || {};
  const motor = (pripojeni() || {}).url || 'https://script.google.com/macros/s/…/exec';
  h += '<p class="nast-stav ' + (w.propojeno ? 'ok' : w.nastaveno ? '' : 'chyba') + '"><i></i>' +
    (w.propojeno ? 'Propojeno' + (w.sync && w.sync.kdy ? ' · data z ' + new Date(w.sync.kdy).toLocaleString('cs-CZ', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' }) : '')
      : w.nastaveno ? 'Nastaveno, ještě nepropojeno' : 'Zatím nenastaveno') + '</p>' +
    (w.sync && w.sync.chyba ? '<p class="pruh pruh-varovani">' + esc(w.sync.chyba) + '</p>' : '') +
    // nejčastější chyba propojení: adresa pro návrat (redirect) ve WHOOP nebo ve vlastnosti motoru není přesně adresa motoru
    (w.nastaveno && !w.propojeno && !jeDemo() ? '<p class="napoveda">Když WHOOP hlásí <i>„redirect_uri … does not match“</i>: v developer-dashboard.whoop.com ' +
      '(aplikace → <b>Redirect URLs</b>) i ve vlastnosti skriptu <code>WHOOP_REDIRECT_URI</code> musí být <b>přesně</b> tahle adresa motoru – bez mezer ' +
      'a lomítka na konci:</p><div class="akce"><code class="adresa-motoru">' + esc(motor) + '</code>' +
      '<button type="button" class="btn btn--ghost btn--sm" data-nast="kopirovat-adresu">Kopírovat adresu</button></div>' : '') +
    '<div class="akce">' + (w.propojeno ? '<button type="button" class="btn btn--ghost btn--sm" data-nast="whoop-odpojit">Odpojit WHOOP</button>' : '') +
    (w.nastaveno || jeDemo() ? '<button type="button" class="btn btn--primary btn--sm" data-zdravi="propojit">' + (w.propojeno ? 'Propojit znovu' : 'Propojit WHOOP') + '</button>' : '') + '</div>' +
    detail('whoop', !w.nastaveno) + '<summary>Jak nastavit WHOOP (jednou, na PC, asi 10 minut)</summary><ol class="kroky">' +
    '<li>Otevři <a href="https://developer-dashboard.whoop.com" target="_blank" rel="noopener">developer-dashboard.whoop.com</a> a přihlas se účtem WHOOP. ' +
      '<b>Get Started</b> → název týmu (např. „Michal – osobní“) → <b>Create Team</b>.</li>' +
    '<li><b>Apps → Create</b>: Name <code>Asistent</code>, Contacts tvůj e-mail, Privacy Policy URL <code>https://mk-asistent.github.io/soukromi.html</code>, ' +
      'Redirect URL přesně adresa motoru: <code>' + esc(motor) + '</code> (bez # a parametrů), Scopes: read:recovery, read:cycles, read:sleep, read:workout, ' +
      'read:body_measurement. Webhooks nech prázdné → <b>Create</b>.</li>' +
    '<li>V detailu aplikace jsou <b>Client ID</b> a <b>Client Secret</b>. Nikam je neposílej (chat, e-mail, Disk) – rovnou do motoru:</li>' +
    '<li>script.google.com → projekt motoru → ⚙ Nastavení projektu → <b>Vlastnosti skriptu</b> → Přidat: <code>WHOOP_CLIENT_ID</code>, ' +
      '<code>WHOOP_CLIENT_SECRET</code> a <code>WHOOP_REDIRECT_URI</code> (= stejná adresa motoru jako výš) → Uložit.</li>' +
    '<li>Tady klepni na <b>Propojit WHOOP</b> → přihlas se → <b>Allow</b>. Data za 30 dní se načtou sama.</li></ol></details>';
  // výsledek posledního spuštění zkratky (motor ho drží 6 h) – zkratka sama běží potichu
  const pa = stav.zdravi && stav.zdravi.apple && stav.zdravi.apple.posledni;
  const cas = (t) => new Date(t).toLocaleString('cs-CZ', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' });
  const den = (s) => String(s || '').split('-').reverse().slice(0, 2).map(Number).join('. ') + '.';
  h += '<h3>Apple Watch – zkratka v iPhonu</h3>' +
    '<p class="napoveda">Data ze Zdraví jdou číst jen při odemčeném iPhonu, proto je posílá zkratka, když otevřeš aplikaci WHOOP ' +
    '(ráno stejně koukáš na připravenost). Zkratka má vlastní klíč – umí jen zapsat data Zdraví, poštu neotevře.</p>' +
    (pa ? '<p class="nast-stav ' + (pa.ok ? 'ok' : 'chyba') + '"><i></i>Poslední zpráva ze zkratky ' + esc(cas(pa.kdy)) + ': ' +
        (pa.ok ? 'uloženo ' + pa.ulozeno + ' dní (' + esc(den(pa.od)) + ' – ' + esc(den(pa.do)) + ')' : esc(pa.chyba)) + '</p>' +
      (pa.pole && pa.pole.length ? '<p class="napoveda">Přišla pole: ' + esc(pa.pole.join(', ')) + '</p>' : '') +
      (pa.ukazka ? '<pre class="ukazka-zkratky">' + esc(Object.keys(pa.ukazka).map((k) => k + ': ' + pa.ukazka[k]).join('\n')) + '</pre>' : '') : '') +
    (n.klicZdravi ? '<label><span class="label">Klíč pro zkratku (pole „klic“)</span><input class="field kod-pripojeni" data-klic-zdravi readonly value="' + esc(n.klicZdravi) + '"></label>' +
      '<div class="akce"><button type="button" class="btn btn--ghost btn--sm" data-nast="zdravi-klic-novy">Vyrobit nový</button>' +
      '<button type="button" class="btn btn--ghost btn--sm" data-nast="kopirovat-adresu">Kopírovat adresu motoru</button>' +
      '<button type="button" class="btn btn--primary btn--sm" data-nast="zdravi-klic-kopirovat">Kopírovat klíč</button></div>'
      : '<div class="akce"><button type="button" class="btn btn--ghost btn--sm" data-nast="kopirovat-adresu">Kopírovat adresu motoru</button>' +
        '<button type="button" class="btn btn--ghost btn--sm" data-nast="zdravi-klic">Ukázat klíč pro zkratku</button></div>') +
    detail('zkratka-zdravi') + '<summary>Jak udělat zkratku „Zdraví do Asistenta“</summary><ol class="kroky">' +
    '<li>Aplikace <b>Zkratky</b> → <b>+</b> → název <code>Zdraví do Asistenta</code>. Na každý údaj stačí <b>dvě akce</b>:' +
      '<br>① <b>Najít vzorky zdravotních dat</b> – Typ (Steps, Aktivní energie, Minuty cvičení, Klidová tepová frekvence, Chůze a běh…), ' +
      'Datum začátku je v posledních 7 dnech, <b>Seskupit podle: Den</b>, Doplnit chybějící vypnout. Musí tam stát „<b>Najít</b>“ – když se ' +
      'ukáže „Filtrovat položky…“, napojila se na předchozí akci: klepni na modré „Vzorky zdravotních dat“ hned za „typu“ → Vymazat.' +
      '<br>② <b>Nastavit proměnnou</b> – jméno <code>kroky</code> (pak <code>energie</code>, <code>cviceni</code>, <code>klidovy_tep</code>, ' +
      '<code>vzdalenost</code>, <code>stani</code>, <code>hrv</code>, <code>vo2max</code>).</li>' +
    '<li>Na konec <b>Načíst obsah URL</b>: adresa motoru (tlačítko výš) → Metoda POST → Tělo požadavku JSON → pole typu Text: <code>klic</code> = klíč ' +
      'pro zkratku, <code>akce</code> = <code>zdraviApple</code>. Pro každou proměnnou <b>dvě pole</b>: <code>kroky</code> = proměnná kroky → klepni na ni ' +
      '→ <b>Hodnota</b>; <code>kroky_dny</code> = proměnná kroky → <b>Datum začátku</b>. Stejně <code>energie</code> + <code>energie_dny</code> atd.</li>' +
    '<li>Zkratku jednou spusť (▶). iPhone se zeptá na <b>přístup ke Zdraví</b> → zapni všechny údaje → Povolit. <i>Teprve potom</i> se Zkratky objeví ' +
      'v aplikaci Zdraví → profil → Soukromí → Aplikace (tam jde přístup později změnit) – dřív tam nejsou.</li>' +
    '<li>Automatizace → <b>+</b> → Vytvořit osobní automatizaci → <b>Aplikace</b> → WHOOP → je otevřená → <b>Spustit okamžitě</b> → zkratka výš.</li>' +
    '<li>Chyba <b>„Protected health data is inaccessible“</b> = iPhone byl při běhu zkratky zamčený (Zdraví se zamčením zavře). Automatizace musí ' +
      'být „Aplikace → WHOOP → je otevřená“ – ne podle času, budíku ani nabíječky – a po otevření WHOOP nech iPhone pár vteřin odemčený. ' +
      'Jedno selhání nevadí: zkratka posílá vždy 7 dní, chybějící den doplní příště.</li></ol></details>';
  return h + '</section>';
}

// Upozornění do iPhonu přes ntfy: zapnutí bez editoru motoru (téma vyrobí motor, hlídá každých 10 minut se spouštěčem Instagramu)
function sekceUpozorneni() {
  let h = '<section class="card nast-sekce" data-sekce="upozorneni"><h3>Upozornění do iPhonu</h3>';
  if (staryMotor()) return h + '<p>Upozornění ukáže nová verze motoru.</p>' + novaVerzeMotoruHtml() + '</section>';
  if (!umiMotor('upozorneniZapnout')) return h + '<p>Zapnutí upozornění ukáže nová verze motoru.</p></section>';
  h += '<p class="napoveda">Do 10 minut: 🔥 nová konverzace, která hoří (6–22 h), ⚠ výstraha ČHMÚ (oranžová a vyšší), reel zveřejněný ' +
    'na Instagramu, nebo když nevyšel. Ráno souhrn dne, připomínka doplňku, když ho do nastaveného času neodškrtneš (režim doplňků), v neděli večer přehled týdne. Jde to přes službu ntfy.sh – ' +
    'posílají se jen počty a časy, žádná jména, předměty, texty ani údaje o zdraví. ' +
    '<b>Asistent tě z upozornění nikdy nežádá o heslo</b> – kdyby takové přišlo, je podvržené.</p>';
  const u = n.upozorneni;
  if (!u) {
    if (n.upozorneniChyba) {
      return h + '<p class="nast-stav chyba"><i></i>' + esc(n.upozorneniChyba) + '</p>' +
        '<div class="akce"><button type="button" class="btn btn--ghost btn--sm" data-nast="upozorneni-nacist">Zkusit znovu</button></div></section>';
    }
    if (!n.upozorneniNacitam) setTimeout(nactiUpozorneni);
    return h + '<p class="muted">Načítám…</p></section>';
  }
  if (!u.zapnuto) {
    return h + '<p class="nast-stav"><i></i>Vypnuto</p>' +
      '<div class="akce"><button type="button" class="btn btn--primary btn--sm" data-nast="upozorneni-zapnout">Zapnout upozornění</button></div></section>';
  }
  return h + '<p class="nast-stav ok"><i></i>Zapnuto – motor hlídá každých 10 minut</p>' +
    '<label><span class="label">Téma pro aplikaci ntfy (funguje jako heslo – nikam ho neposílej)</span>' +
    '<input class="field kod-pripojeni" data-ntfy-tema readonly value="' + esc(u.tema) + '"></label>' +
    '<ol class="kroky napoveda"><li>V iPhonu nainstaluj z App Store aplikaci <b>ntfy</b>.</li>' +
    '<li>V ntfy klepni na <b>+</b> → do pole <b>Topic</b> vlož téma (Kopírovat téma) → server nech <b>ntfy.sh</b> → Subscribe → <b>povol oznámení</b>.</li>' +
    '<li>Klepni na <b>Poslat zkušební</b> – do pár vteřin přijde „Zkušební upozornění ✓“.</li></ol>' +
    '<div class="akce"><button type="button" class="btn btn--ghost btn--sm" data-nast="upozorneni-vypnout">Vypnout</button>' +
    '<button type="button" class="btn btn--ghost btn--sm" data-nast="upozorneni-test">Poslat zkušební</button>' +
    '<button type="button" class="btn btn--primary btn--sm" data-nast="upozorneni-kopirovat">Kopírovat téma</button></div></section>';
}

// Instagram: skupiny lidí k označení u reelů, plakátů a příběhů (Michal 16. 10.) – stejná správa jako okno Skupiny na stránce Reely
function sekceInstagramu() {
  const h = '<section class="card nast-sekce" data-sekce="instagram"><h3>Skupiny k označení</h3>';
  if (staryMotor() || !skupiny.umi()) return h + '<p>Skupiny lidí k označení ukáže nová verze motoru.</p>' + (staryMotor() ? novaVerzeMotoruHtml() : '') + '</section>';
  return h + skupiny.spravaHtml() + '</section>';
}

// Studio (studio/, od 30. 12.): samostatná stránka na příběhy, příspěvky a karusely klubu, kterou smí používat i někdo další.
// Každý má vlastní klíč (jen v odkazu, motor drží otisk) a motor s ním pustí jen akce Studia (STUDIO_AKCE v Kod.gs).
const PRAVA_STUDIA = [['navrh', 'Jen připraví, já schválím'], ['zverejnit', 'Smí zveřejnit']];

function sekceStudia() {
  let h = '<section class="card nast-sekce" data-sekce="studio"><h3>Kdo smí do Studia</h3>' +
    '<p class="napoveda">Studio je samostatná stránka na příběhy, příspěvky a karusely klubu. Koho přidáš, uvidí jen ji – zápasy, hráče a svoje příspěvky. ' +
    'K poště, kalendáři, zdraví ani ničemu dalšímu z Asistenta se nedostane.</p>';
  if (n.studioOdkaz) {
    h += '<div class="nast-odkaz" data-studio-novy><p><b>Odkaz pro ' + esc(n.studioOdkaz.jmeno) + '</b> – ukáže se jen teď.</p>' +
      '<input class="field kod-pripojeni" data-studio-odkaz readonly aria-label="Odkaz do Studia" value="' + esc(n.studioOdkaz.odkaz) + '">' +
      '<p class="napoveda">Odkaz je jako klíč: kdo ho má, dostane se do Studia. Pošli ho jen tomu, pro koho je. Když se ztratí, přístup zruš a přidej znovu.</p>' +
      '<div class="akce"><button type="button" class="btn btn--ghost btn--sm" data-nast="studio-hotovo">Hotovo, schovat</button>' +
      (typeof navigator.share === 'function' ? '<button type="button" class="btn btn--ghost btn--sm" data-nast="studio-sdilet">Sdílet</button>' : '') +
      '<button type="button" class="btn btn--primary btn--sm" data-nast="studio-kopirovat">Kopírovat odkaz</button></div></div>';
  }
  if (!n.studio) {
    if (n.studioChyba) {
      return h + '<p class="nast-stav chyba"><i></i>' + esc(n.studioChyba) + '</p>' +
        '<div class="akce"><button type="button" class="btn btn--ghost btn--sm" data-nast="studio-nacist">Zkusit znovu</button></div></section>';
    }
    if (!n.studioNacitam) setTimeout(nactiPristupy);
    return h + '<p class="muted">Načítám…</p></section>';
  }
  h += n.studio.length ? '<ul class="kal-polozky">' + n.studio.map((x) => '<li class="kal-polozka kal-polozka--studio"><span class="grow"><b>' + esc(x.jmeno) + '</b><small>' +
      (x.naposledy ? 'naposledy ' + esc(kdyKratce(x.naposledy)) : 'odkaz zatím nikdo neotevřel') + '</small></span>' +
      '<select class="field field--sm" data-nast-studio-prava="' + esc(x.id) + '" aria-label="Co smí ' + esc(x.jmeno) + '">' +
      PRAVA_STUDIA.map((v) => '<option value="' + v[0] + '"' + (x.prava === v[0] ? ' selected' : '') + '>' + v[1] + '</option>').join('') + '</select>' +
      '<button type="button" class="btn btn--ghost btn--sm" data-nast-studio-zrusit="' + esc(x.id) + '" aria-label="Zrušit přístup – ' + esc(x.jmeno) + '">Zrušit</button></li>').join('') + '</ul>'
    : '<p class="muted">Zatím jen ty.</p>';
  return h + '<h3>Přidat přístup</h3>' +
    '<label><span class="label">Jméno</span><input class="field" data-nast-studio-jmeno type="text" maxlength="40" autocomplete="off" placeholder="kdo bude příspěvky dělat" value="' + esc(n.studioJmeno) + '"></label>' +
    segment(PRAVA_STUDIA, n.studioPrava, 'data-nast-studio-nove', 'Co smí') +
    '<div class="akce"><button type="button" class="btn btn--ghost" data-studio>Otevřít Studio</button>' +
    '<button type="button" class="btn btn--primary" data-nast="studio-pridat">Přidat přístup</button></div></section>';
}

function nactiPristupy() {
  if (n.studioNacitam) return;
  n.studioNacitam = true;
  volej('studioPristupy')
    .then((d) => { n.studio = d.pristupy; n.studioChyba = ''; })
    .catch((e) => { n.studioChyba = e.message; })
    .finally(() => { n.studioNacitam = false; if (n.sekce === 'studio') obnovPanel('nastaveni'); });
}

/** Odkaz do Studia: adresa motoru a klíč jen za # – prohlížeč je tak nikdy neposílá na server ani do záznamů. */
function odkazStudia(klic) {
  const adresa = new URL('studio/', location.href.split(/[?#]/)[0]).href;
  return adresa + '#pristup=' + encodeURIComponent(btoa(JSON.stringify({ url: (pripojeni() || {}).url || '', klic })));
}

/** Ovládání záložky Studio; true = klepnutí patřilo sem. */
function klikStudia(el, panel) {
  const akce = el.dataset.nast;
  if (el.dataset.nastStudioNove) { n.studioPrava = el.dataset.nastStudioNove; obnovPanelPoli(); return true; }
  if (el.dataset.nastStudioZrusit) {
    const x = (n.studio || []).find((y) => y.id === el.dataset.nastStudioZrusit);
    if (!x) return true;
    potvrd('Zrušit přístup – ' + x.jmeno + '?', { text: 'Odkaz přestane platit hned. Co už je naplánované, vyjde – zastavit se to dá ve Studiu.',
      ton: 'nebezpeci', ano: 'Zrušit přístup', ne: 'Nechat' }).then((ano) => {
      if (!ano) return;
      volej('studioPristupZrusit', { id: x.id }).then((d) => {
        n.studio = d.pristupy;
        if (n.studioOdkaz && n.studioOdkaz.id === x.id) n.studioOdkaz = null;
        toast('Přístup zrušený');
        obnovPanelPoli();
      }).catch((e) => toast(e.message, true));
    });
    return true;
  }
  if (akce === 'studio-nacist') { n.studioChyba = ''; nactiPristupy(); obnovPanel('nastaveni'); return true; }
  if (akce === 'studio-pridat') {
    const jmeno = panel.querySelector('[data-nast-studio-jmeno]').value.trim();
    if (!jmeno) { toast('Napiš jméno', true); return true; }
    el.disabled = true;
    volej('studioPristupNovy', { jmeno, prava: n.studioPrava })
      .then((d) => {
        n.studio = d.pristupy;
        n.studioOdkaz = { id: d.id, jmeno, odkaz: odkazStudia(d.pristup) };
        n.studioJmeno = '';
        n.studioPrava = 'zverejnit';
        obnovPanel('nastaveni');
        const novy = elementPanelu('nastaveni') && elementPanelu('nastaveni').querySelector('[data-studio-novy]');
        if (novy) novy.scrollIntoView({ block: 'nearest' });
      })
      // po ztracené odpovědi může přístup v seznamu být (bez odkazu) – ukázat skutečný stav, ať ho jde zrušit
      .catch((e) => { el.disabled = false; toast(e.message, true); nactiPristupy(); });
    return true;
  }
  if (akce === 'studio-hotovo') { n.studioOdkaz = null; obnovPanelPoli(); return true; }
  if (akce === 'studio-kopirovat') {
    doSchranky(n.studioOdkaz.odkaz).then((ok) => {
      if (ok) { toast('Odkaz zkopírovaný – pošli ho jen tomu, pro koho je'); return; }
      panel.querySelector('[data-studio-odkaz]').select();
      toast('Označeno – zkopíruj');
    });
    return true;
  }
  if (akce === 'studio-sdilet') { // hned v klepnutí – později by ho Safari odmítlo; zavřená nabídka není chyba
    navigator.share({ title: 'Studio FK Agro Vnorovy', url: n.studioOdkaz.odkaz }).catch((e) => { if (e.name !== 'AbortError') toast('Sdílení nejde – použij Kopírovat', true); });
    return true;
  }
  return false;
}

function nactiUpozorneni() {
  if (n.upozorneniNacitam) return;
  n.upozorneniNacitam = true;
  volej('upozorneni')
    .then((u) => { n.upozorneni = u; n.upozorneniChyba = ''; })
    .catch((e) => { n.upozorneniChyba = e.message; })
    .finally(() => { n.upozorneniNacitam = false; if (n.sekce === 'upozorneni') obnovPanel('nastaveni'); });
}

function nastaveniHtml() {
  const s = zalozky().some((z) => z[0] === n.sekce) ? n.sekce : 'pripojeni';
  const obsah = { pripojeni: sekcePripojeni, posta: sekcePosty, kalendare: sekceKalendaru, pocasi: sekcePocasi, zdravi: sekceZdravi,
    upozorneni: sekceUpozorneni, instagram: sekceInstagramu, studio: sekceStudia, vzhled: sekceVzhledu, aplikace: sekceAplikace }[s]();
  return '<div class="nast-zalozky" role="tablist" aria-label="Části nastavení">' + zalozky().map((z) =>
    '<button type="button" class="chip" role="tab" data-nast-sekce="' + z[0] + '" aria-selected="' + (z[0] === s) + '" aria-pressed="' + (z[0] === s) + '">' + z[1] +
    (z[0] === 'pripojeni' && (staryMotor() || stav.chyby.info) ? ' <i class="tecka"></i>' : '') + '</button>').join('') + '</div>' +
    '<div class="nast">' + obsah + '</div>';
}

function poZmeneKalendaru(kalendare) {
  if (stav.info) stav.info.kalendare = kalendare;
  smazKalendar();
  nactiKalendar(true);
  obnovPanel('nastaveni');
  zmeneno();
}

// ---------------------------------------------------------------- ovládání

export function klikNastaveni(el) {
  const panel = elementPanelu('nastaveni');
  const akce = el.dataset.nast;
  if (el.dataset.nastSekce) {
    n.sekce = el.dataset.nastSekce;
    n.studioOdkaz = null;
    obnovPanel('nastaveni');
    const telo = panel && elementPanelu('nastaveni').querySelector('.panel-telo');
    if (telo) telo.scrollTop = 0;
    return true;
  }
  if (klikStudia(el, panel)) return true;
  if (el.dataset.nastNavrhy) {
    el.disabled = true;
    volej('navrhyNastavit', { rezim: el.dataset.nastNavrhy })
      .then((posta) => { if (stav.info) stav.info.posta = posta; uloziste.pis('asistent.info', stav.info); toast('Uloženo ✓'); obnovPanel('nastaveni'); })
      .catch((e) => { el.disabled = false; toast(e.message, true); });
    return true;
  }
  if (akce === 'ucet-obnovit') { ucet.obnovNaServeru(true); return true; }
  if (el.dataset.nastOdznak) { ulozPc({ odznak: el.dataset.nastOdznak }); obnovPanel('nastaveni'); return true; }
  if (el.dataset.nastPcPredmet) { ulozPc({ predmet: el.dataset.nastPcPredmet === 'ano' }); obnovPanel('nastaveni'); return true; }
  if (akce === 'pc-instalovat') {
    const e = window.asistentInstalace;
    if (!e) { obnovPanel('nastaveni'); return true; }
    e.prompt();
    Promise.resolve(e.userChoice).then((v) => {
      if (v && v.outcome === 'accepted') { window.asistentInstalace = null; toast('Asistent je nainstalovaný – najdeš ho v nabídce Start'); }
      obnovPanel('nastaveni');
    }).catch(() => obnovPanel('nastaveni'));
    return true;
  }
  if (akce === 'pc-oznameni-zapnout') {
    // povolení se ptá přímo v klepnutí (prohlížeč jinak dotaz schová); oprávnění nikdy samo bez klepnutí
    const o = typeof Notification === 'function' ? Notification.permission : '';
    Promise.resolve(o && o !== 'granted' ? Notification.requestPermission() : o).then((v) => {
      if (v === 'granted') { ulozPc({ oznameni: true }); toast('Oznámení zapnutá – nové věci přijdou do Windows'); }
      else toast(v === 'denied' ? 'Oznámení jsou zakázaná – návod je v Nastavení' : 'Bez povolení oznámení nepůjdou', true);
      obnovPanel('nastaveni');
    });
    return true;
  }
  if (akce === 'pc-oznameni-vypnout') { ulozPc({ oznameni: false }); obnovPanel('nastaveni'); toast('Oznámení vypnutá'); return true; }
  if (akce === 'pc-oznameni-znovu') { obnovPanel('nastaveni'); return true; }
  if (akce === 'pc-oznameni-test') {
    nactiPcModul().then(() => hooky.pc.zkusebni()).then((ok) => { if (!ok) toast('Oznámení se nepodařilo ukázat – zkontroluj povolení', true); });
    return true;
  }
  if (akce === 'pc-mini-okno') { otevriMiniOkno(); return true; }
  if (akce === 'pc-mini-sem') { zavriAPak(() => { if (hooky.prepniMini) hooky.prepniMini(true); }); return true; }
  if (akce === 'pc-plovouci') { // přes app.js (hooky.mini) – aplikace pak plovoucí okno obnovuje po každém překreslení
    (hooky.mini ? hooky.mini() : import('./mini.js')).then((m) => m.plovouci()).catch((e) => toast(e.message, true));
    return true;
  }
  if (akce === 'ucet-odhlasit') {
    potvrd('Odhlásit účet?', { text: 'Toto zařízení zůstane připojené k motoru, jen bez dat ze serveru (načítá se zase jen z motoru).', ano: 'Odhlásit' })
      .then((ano) => { if (ano) ucet.odhlas().then(() => { n.ukazKod = false; toast('Účet odhlášen'); obnovPanel('nastaveni'); }); });
    return true;
  }
  if (akce === 'kopirovat-adresu') {
    const adresa = (pripojeni() || {}).url || '';
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(adresa).then(() => toast('Adresa motoru zkopírovaná'), () => toast(adresa));
    else toast(adresa);
    return true;
  }
  if (akce === 'domov-najit') {
    const pole = panel && panel.querySelector('[data-domov-hledat]');
    n.domovDotaz = pole ? pole.value.trim() : '';
    if (n.domovDotaz.length < 2) { toast('Napiš název obce', true); return true; }
    el.disabled = true;
    pocasi.hledejDomov(n.domovDotaz)
      .then((v) => { n.domovVysledky = v; n.domovChyba = ''; })
      .catch((e) => { n.domovVysledky = null; n.domovChyba = 'Hledání teď nejde (' + e.message + ') – zkus to za chvíli.'; })
      .then(() => obnovPanel('nastaveni'));
    return true;
  }
  if (akce === 'domov-vybrat') {
    const m = (n.domovVysledky || [])[Number(el.dataset.index)];
    if (!m) return true;
    el.disabled = true;
    pocasi.ulozDomov(m)
      .then((r) => { toast('Domov: ' + r.misto + ' ✓'); n.domovVysledky = null; n.domovDotaz = ''; obnovPanel('nastaveni'); })
      .catch((e) => { el.disabled = false; toast(e.message, true); });
    return true;
  }
  if (akce === 'domov-zrusit') {
    pocasi.ulozDomov(null).then(() => { toast('Domov zrušený'); obnovPanel('nastaveni'); }).catch((e) => toast(e.message, true));
    return true;
  }
  if (akce === 'zmenit-pripojeni') { n.upravaPripojeni = true; obnovPanel('nastaveni'); return true; }
  if (akce === 'kod-zarizeni') { ukazKodPripojeni(); return true; }
  if (akce === 'kopirovat-kod') {
    const pole = panel.querySelector('[data-kod-pripojeni]');
    const hotovo = () => toast('Kód zkopírovaný – jinde než v novém zařízení ho nenechávej');
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(pole.value).then(hotovo, () => { pole.select(); toast('Označeno – zkopíruj Ctrl+C'); });
    else { pole.select(); toast('Označeno – zkopíruj Ctrl+C'); }
    return true;
  }
  if (akce === 'ulozit-pripojeni') {
    zkusPripojit(panel, el)
      .then((ok) => (ok && ucet.prihlasen() ? ucet.ulozPripojeni(pripojeni()).then(() => ok, () => ok) : ok)) // nový klíč i do účtu
      .then((ok) => { if (ok) { toast('Připojeno ✓'); location.reload(); } });
    return true;
  }
  if (akce === 'odpojit') {
    potvrd('Odpojit toto zařízení?', { text: 'Smaže se adresa motoru, klíč i uložená data v tomhle zařízení. Na ostatních zařízeních se nic nemění.',
      ton: 'nebezpeci', ano: 'Odpojit' }).then((ano) => {
      if (!ano) return;
      ucet.odhlas().then(() => {
        window.asistentBezSnimku = true;
        uloziste.klice('asistent.').forEach((k) => uloziste.smaz(k));
        zapomenPripojeni();
        location.reload();
      });
    });
    return true;
  }
  if (akce === 'smazat-data') {
    window.asistentBezSnimku = true; // snímek stránky (asistent.data.snimek) se smaže s daty a před přenačtením už neuloží
    uloziste.klice('asistent.data.').concat(uloziste.klice('asistent.koncept.')).forEach((k) => uloziste.smaz(k));
    toast('Uložená data smazána');
    Promise.all([ucet.zapnuty() ? ucet.smazMezipamet() : null, new Promise((hotovo) => setTimeout(hotovo, 600))]).then(() => location.reload());
    return true;
  }
  if (akce === 'znovu-info') {
    el.disabled = true;
    nactiInfo().then(() => {
      const p = (stav.info && stav.info.posta) || {};
      toast(p.lzeOdesilatZPracovni ? 'Pracovní adresa funguje ✓' : 'Gmail ji pořád nemá – zkontroluj ověření adresy', !p.lzeOdesilatZPracovni);
    });
    return true;
  }
  if (akce === 'ulozit-postu') {
    const adresa = panel.querySelector('[data-nast-pracovni]').value.trim();
    el.disabled = true;
    volej('nastavPostu', { pracovniAdresa: adresa })
      .then((posta) => {
        if (stav.info) stav.info.posta = posta;
        uloziste.pis('asistent.info', stav.info);
        toast('Uloženo ✓');
        nactiPostu(true);
        obnovPanel('nastaveni');
      })
      .catch((e) => { el.disabled = false; toast(e.message, true); });
    return true;
  }
  if (akce === 'ulozit-podpisy') {
    const cti = (u) => { const t = panel.querySelector('[data-nast-podpis="' + u + '"]'); return t ? t.value : ((stav.info && stav.info.posta && stav.info.posta.podpisy) || {})[u] || ''; };
    el.disabled = true;
    volej('podpisyUlozit', { podpisy: { osobni: cti('osobni'), pracovni: cti('pracovni') } })
      .then((posta) => { if (stav.info) stav.info.posta = posta; uloziste.pis('asistent.info', stav.info); toast('Podpis uložen ✓'); obnovPanel('nastaveni'); })
      .catch((e) => { el.disabled = false; toast(e.message, true); });
    return true;
  }
  if (akce === 'zdravi-klic' || akce === 'zdravi-klic-novy') {
    const novy = akce === 'zdravi-klic-novy';
    (novy ? potvrd('Vyrobit nový klíč?', { text: 'Starý přestane platit – ve zkratce ho pak vyměň.', ano: 'Vyrobit' }) : Promise.resolve(true)).then((ano) => {
      if (!ano) return;
      volej('zdraviKlic', { novy }).then((d) => { n.klicZdravi = d.klic; obnovPanel('nastaveni'); }).catch((e) => toast(e.message, true));
    });
    return true;
  }
  if (akce === 'upozorneni-zapnout' || akce === 'upozorneni-test') {
    const zapnout = akce === 'upozorneni-zapnout';
    el.disabled = true;
    volej(zapnout ? 'upozorneniZapnout' : 'upozorneniTest')
      .then((d) => {
        if (zapnout) n.upozorneni = { zapnuto: d.zapnuto, tema: d.tema };
        if (zapnout) toast('Upozornění zapnutá – přidej téma v aplikaci ntfy a pošli zkušební');
        else toast(d.odeslano ? 'Zkušební upozornění odesláno – mělo by přijít do pár vteřin' : 'Upozornění se nepodařilo odeslat (ntfy.sh)', !d.odeslano);
        obnovPanel('nastaveni');
      })
      .catch((e) => { el.disabled = false; toast(e.message, true); });
    return true;
  }
  if (akce === 'upozorneni-kopirovat') {
    const pole = panel.querySelector('[data-ntfy-tema]');
    const hotovo = () => toast('Téma zkopírované – v ntfy ho vlož do pole Topic');
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(pole.value).then(hotovo, () => { pole.select(); toast('Označeno – zkopíruj'); });
    else { pole.select(); toast('Označeno – zkopíruj'); }
    return true;
  }
  if (akce === 'upozorneni-vypnout') {
    potvrd('Vypnout upozornění?', { text: 'Motor přestane posílat. Po novém zapnutí vznikne jiné téma – v ntfy ho pak přidáš znovu.', ano: 'Vypnout' }).then((ano) => {
      if (!ano) return;
      volej('upozorneniVypnout').then((u) => { n.upozorneni = u; obnovPanel('nastaveni'); toast('Upozornění vypnutá'); }).catch((e) => toast(e.message, true));
    });
    return true;
  }
  if (akce === 'upozorneni-nacist') { n.upozorneniChyba = ''; nactiUpozorneni(); obnovPanel('nastaveni'); return true; }
  if (akce === 'zdravi-klic-kopirovat') {
    const pole = panel.querySelector('[data-klic-zdravi]');
    const hotovo = () => toast('Klíč zkopírovaný – vlož ho do zkratky do pole klic');
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(pole.value).then(hotovo, () => { pole.select(); toast('Označeno – zkopíruj'); });
    else { pole.select(); toast('Označeno – zkopíruj'); }
    return true;
  }
  if (akce === 'whoop-odpojit') {
    potvrd('Odpojit WHOOP?', { text: 'Motor zapomene přístup; uložená data zůstanou na tvém Disku.', ano: 'Odpojit' }).then((ano) => {
      if (!ano) return;
      volej('whoopOdpojit').then((w) => { if (stav.zdravi) stav.zdravi.whoop = w; obnovPanel('nastaveni'); zmeneno(); toast('WHOOP odpojen'); }).catch((e) => toast(e.message, true));
    });
    return true;
  }
  if (akce === 'pridat-kalendar') {
    const odkaz = panel.querySelector('[data-nast-kal-odkaz]').value.trim();
    const nazev = panel.querySelector('[data-nast-kal-nazev]').value.trim();
    if (!odkaz) { toast('Vlož odkaz na kalendář.'); return true; }
    el.disabled = true;
    el.textContent = 'Ověřuji…';
    volej('kalendarPridat', { nazev, odkaz, barva: n.novaBarva })
      .then((kalendare) => { toast('Kalendář přidán ✓'); poZmeneKalendaru(kalendare); })
      .catch((e) => { el.disabled = false; el.textContent = 'Přidat'; toast(e.message, true); });
    return true;
  }
  if (el.dataset.nastKalOdebrat) {
    const id = el.dataset.nastKalOdebrat;
    potvrd('Odebrat kalendář z aplikace?', { text: 'V iPhonu zůstane, jen ho tu přestaneš vidět.', ano: 'Odebrat' }).then((ano) => {
      if (ano) volej('kalendarOdebrat', { id }).then(poZmeneKalendaru).catch((e) => toast(e.message, true));
    });
    return true;
  }
  if (el.dataset.nastKalBarva) { n.novaBarva = el.dataset.nastKalBarva; obnovPanelPoli(); return true; }
  if (el.dataset.nastMotiv) {
    if (el.dataset.nastMotiv === 'auto') uloziste.smaz('asistent.motiv'); else uloziste.pis('asistent.motiv', el.dataset.nastMotiv);
    aplikujVzhled();
    obnovPanelPoli();
    return true;
  }
  if (el.dataset.nastAkcent) { uloziste.pis('asistent.akcent', el.dataset.nastAkcent); aplikujVzhled(); obnovPanelPoli(); return true; }
  return false;
}

/** Rozepsané jméno nového přístupu přežije překreslení okna (seznam i data z motoru dorazí za pár vteřin). */
export function vstupNastaveni(e) {
  if (!e.target.matches || !e.target.matches('[data-nast-studio-jmeno]')) return false;
  n.studioJmeno = e.target.value;
  return true;
}

/** Překreslí panel, ale rozepsané hodnoty v polích nechá. */
function obnovPanelPoli() {
  const panel = elementPanelu('nastaveni');
  if (!panel) return;
  const hodnoty = {};
  panel.querySelectorAll('input[type="text"], input[type="url"], input[type="email"], input[type="password"]').forEach((i) => {
    const klic = Object.keys(i.dataset)[0];
    if (klic) hodnoty[klic] = i.value;
  });
  obnovPanel('nastaveni');
  Object.keys(hodnoty).forEach((klic) => {
    const i = elementPanelu('nastaveni').querySelector('[data-' + klic.replace(/[A-Z]/g, (z) => '-' + z.toLowerCase()) + ']');
    if (i) i.value = hodnoty[klic];
  });
}

export function zmenaNastaveni(e) {
  const t = e.target;
  // jméno a oslovení se ukládají jen v zařízení
  if (t.dataset && (t.dataset.nastJmeno !== undefined || t.dataset.nastOsloveni !== undefined)) {
    const klic = t.dataset.nastJmeno !== undefined ? 'asistent.jmeno' : 'asistent.osloveni';
    if (t.value.trim()) uloziste.pis(klic, t.value.trim().slice(0, 40)); else uloziste.smaz(klic);
    zmeneno();
    return true;
  }
  if (t.dataset && t.dataset.nastKalDruh) {
    volej('kalendarUpravit', { id: t.dataset.nastKalDruh, druh: t.value }).then(poZmeneKalendaru).catch((chyba) => toast(chyba.message, true));
    return true;
  }
  if (t.dataset && t.dataset.nastStudioPrava) {
    volej('studioPristupUpravit', { id: t.dataset.nastStudioPrava, prava: t.value })
      .then((d) => { n.studio = d.pristupy; toast(t.value === 'zverejnit' ? 'Uloženo ✓ – odteď smí zveřejnit' : 'Uloženo ✓ – odteď jen připraví'); })
      .catch((chyba) => toast(chyba.message, true))
      .then(obnovPanelPoli);
    return true;
  }
  if (t.dataset && t.dataset.nastPcDruh) {
    const druhy = pcNastaveni().druhy;
    if (t.checked) delete druhy[t.dataset.nastPcDruh]; else druhy[t.dataset.nastPcDruh] = false;
    ulozPc({ druhy });
    return true;
  }
  if (t.matches && t.matches('[data-nast-pc-ticho]')) { ulozPc({ ticho: t.checked }); return true; }
  if (t.matches && t.matches('[data-nast-poloha]')) {
    // první zapnutí = iPhone / prohlížeč se zeptá na povolení polohy
    pocasi.nastavPolohu(t.checked).then(() => {
      toast(t.checked ? (stav.chybaPolohy ? stav.chybaPolohy : 'Počasí podle polohy: ' + ((stav.pocasi && stav.pocasi.misto) || 'zapnuto')) : 'Počasí zase pro výchozí místo', !!(t.checked && stav.chybaPolohy));
      if (jeOtevreny('nastaveni')) obnovPanel('nastaveni');
    });
    return true;
  }
  if (!t.dataset || !t.dataset.nastKalZobrazit) return false;
  volej('kalendarUpravit', { id: t.dataset.nastKalZobrazit, skryty: !t.checked })
    .then(poZmeneKalendaru)
    .catch((chyba) => { t.checked = !t.checked; toast(chyba.message, true); });
  return true;
}
