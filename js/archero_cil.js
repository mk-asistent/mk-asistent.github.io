// Archero → Cíl (24. 12. 2026): Michal chtěl místo samých „udělej teď“ vidět, kam účet míří, co kvůli tomu nechávat,
// co je krmivo a na co čekají klíče. Čisté funkce data → HTML; data js/archero_cil_data.js. Pohled na postavu
// (postavaHtml) má sloty rozmístěné jako obrazovka Equipment ve hře a používá ho i karta Hero Duel v Poradně.

import { esc } from './pomocne.js';
import { CIL } from './archero_cil_data.js';

const obr = (n) => 'archero/' + n + '.jpg';
const img = (o, w, popis) => '<img src="' + obr(o) + '" alt="' + esc(popis || '') + '" loading="lazy" width="' + w + '" height="' + w + '">';

const LEVE = [['zbran', 'Weapon'], ['ring1', 'Ring 1'], ['spirit1', 'Spirit 1'], ['naramek', 'Bracelet']];
const PRAVE = [['zbroj', 'Armor'], ['ring2', 'Ring 2'], ['spirit2', 'Spirit 2'], ['medailon', 'Locket']];
const ZNACKY = { zmen: 'Změň', nech: 'Nech', nic: 'Neplatí', cil: 'Cíl', mam: 'Mám' };

function slot(s, jmeno, strana) {
  if (!s) return '';
  return '<li class="ar-po__s ar-po__s--' + strana + ' ar-po__s--' + s.z + '">' + img(s.o, 72, s.n) +
    '<div><small>' + esc(jmeno) + ' <i>' + (ZNACKY[s.z] || '') + '</i></small><b>' + esc(s.n) + '</b><span>' + esc(s.t) + '</span></div></li>';
}

/** Postava se sloty kolem: { stred, popis, sloty: { zbran: { o, n, t, z } … kniha }, pod: [{ o, n, t, z, j }] }. */
export function postavaHtml(p) {
  const sloupec = (pole, strana) => '<ul class="ar-po__sl">' + pole.map(([k, n]) => slot(p.sloty[k], n, strana)).join('') + '</ul>';
  return '<div class="ar-po"><div class="ar-po__m">' + sloupec(LEVE, 'l') +
    '<figure class="ar-po__h"><img src="' + obr(p.stred) + '" alt="' + esc(p.popis) + '" loading="lazy" width="440" height="610"><figcaption>' + esc(p.popis) + '</figcaption></figure>' +
    sloupec(PRAVE, 'p') + '</div><ul class="ar-po__pod">' + slot(p.sloty.kniha, 'Spellbook', 'd') + (p.pod || []).map((x) => slot(x, x.j, 'd')).join('') + '</ul></div>';
}

const STAVY = { zustava: ['Zůstane navždy', 'ano'], mezikrok: ['Mezikrok', 'mozna'], chybi: ['Ještě nemám', 'ok'], vymenit: ['Časem vyměnit', 'ne'] };
const radek = (n, t) => t ? '<dt>' + n + '</dt><dd>' + esc(t) + '</dd>' : '';

function systemHtml(s) {
  const st = STAVY[s.z];
  return '<section class="card ar-ci" id="ar-ci-' + esc(s.id) + '"><header>' + img(s.o, 48) + '<div><b>' + esc(s.n) + '</b><small>' + esc(s.cil) + '</small></div>' +
    (st ? '<span class="ar-zn ar-zn--' + st[1] + '">' + st[0] + '</span>' : '') + '</header>' +
    '<dl>' + radek('Teď', s.ted) + radek('Další krok', s.krok) + radek('Chybí', s.chybi) + '</dl>' +
    (s.nech ? '<p class="ar-ci__nech"><b>Nech si:</b> ' + esc(s.nech) + '</p>' : '') +
    (s.krmivo ? '<p class="ar-ci__krm"><b>Můžeš spotřebovat:</b> ' + esc(s.krmivo) + '</p>' : '') +
    (s.odkaz ? '<button type="button" class="btn btn--ghost btn--sm" data-ar-otazka="' + esc(s.odkaz) + '">Podrobně</button>' : '') + '</section>';
}

function setriHtml(k) {
  return '<li class="ar-se ar-se--' + k.z + '">' + img(k.o, 52) + '<div class="ar-se__t"><b>' + esc(k.n) + '</b><span class="ar-se__m cisla">' + esc(k.mam) + '</span></div>' +
    '<dl>' + radek('Kdy', k.az) + radek('Proč', k.proc) + radek('Pojistka', k.pojistka) + '</dl></li>';
}

export function cilHtml() {
  const etapy = CIL.etapy.map((e, i) => '<li class="' + (i === 0 ? 'je-ted' : '') + '"><span class="ar-et__c cisla">' + (i + 1) + '</span><div><small>' + esc(e.kdy) + '</small><b>' + esc(e.n) + '</b><p>' + esc(e.t) + '</p></div></li>').join('');
  return '<section class="card ar-tmava ar-ci-uvod"><h2>' + esc(CIL.titul) + '</h2><p>' + esc(CIL.uvod) + '</p><ol class="ar-et">' + etapy + '</ol></section>' +
    '<section class="card"><h3 class="ar-h">Cílová postava <small>' + esc(CIL.postavaPozn) + '</small></h3>' + postavaHtml(CIL.postava) + '</section>' +
    '<section class="card"><h3 class="ar-h">Než něco spotřebuješ <small>čtyři otázky, na všechno</small></h3><ol class="ar-seznam ar-seznam--velky">' + CIL.pravidla.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ol></section>' +
    '<section class="card"><h3 class="ar-h">Klíče a krabice: na co čekají</h3><ul class="ar-se-m">' + CIL.setri.map(setriHtml).join('') + '</ul></section>' +
    '<h3 class="ar-h">Systém po systému <small>co si nech a co je krmivo</small></h3><div class="ar-ci-m">' + CIL.systemy.map(systemHtml).join('') + '</div>' +
    '<p class="ar-por__zdroj">' + esc(CIL.zdroj) + '</p>';
}
