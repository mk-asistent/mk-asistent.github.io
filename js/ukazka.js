// Ukázková data a napodobený motor – pro vyzkoušení aplikace bez připojení (a pro náhled vzhledu).
// Všechno je vymyšlené; nic se nikam neposílá.

import { pulnoc, pridejDny } from './pomocne.js';
import { pouzij as cestakyPouzij } from './cestaky_vypocet.js';
import * as RP from './reely_plan.js';

const H = 36e5;
const ted = Date.now();
const dnes = pulnoc(ted);
const den = (posun, hod = 0, min = 0) => pridejDny(dnes, posun) + (hod * 60 + min) * 6e4;
const iso = (t) => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const kopie = (o) => JSON.parse(JSON.stringify(o));
// Tréninky v ukázce (vymyšlené cviky)
const treninkyUkazka = [
  { id: 'UkazkaRondo1', nazev: 'Rondo 4 na 2 se změnou strany', kratce: 'Rychlá kombinace ve čtverci. **Hlava nahoře a první dotyk od sebe.**', druh: 'přihrávky', zamereni: ['přihrávky a kombinace', 'rozcvička'],
    forma: 'průpravné cvičení', kategorie: ['dorost', 'dospělí'], hraci: '6–8', prostor: '12 × 12 m', delka: '10–15 min', intenzita: 'střední', pomucky: ['kužely', 'rozlišováky'],
    organizace: ['Čtyři hráči po stranách čtverce, dva uprostřed. Po 8 přihrávkách bod.'], body: ['Postavení těla otevřené do hřiště.', 'Přihrávka do lepší nohy.'],
    varianty: ['Na dva doteky.', 'Po zisku míče obránci kontrují do malé branky.'], autor: '@ukazka', pripraveno: '2026-11-15T10:00:00+01:00',
    kroky: ['Hráč 1 přihraje hráči 2 na druhou stranu čtverce.', 'Hráč 2 jedním dotykem pošle míč hráči 3.', 'Obránce, který míč získá, si mění místo s tím, kdo chyboval.'],
    planek: { vyrez: [0, 0, 20, 20], hriste: 'trava', prvky: [
      { t: 'cone', x: 4, y: 4 }, { t: 'cone', x: 16, y: 4 }, { t: 'cone', x: 4, y: 16 }, { t: 'cone', x: 16, y: 16 },
      { t: 'p', side: 'home', num: '1', x: 10, y: 3 }, { t: 'p', side: 'home', num: '2', x: 17, y: 10 }, { t: 'p', side: 'home', num: '3', x: 10, y: 17 },
      { t: 'p', side: 'home', num: '4', x: 3, y: 10 }, { t: 'p', side: 'away', x: 9, y: 9 }, { t: 'p', side: 'away', x: 12, y: 12 }, { t: 'ball', x: 11, y: 4.3 },
      { t: 'pass', x1: 10, y1: 3, x2: 17, y2: 10, krok: 1 }, { t: 'pass', x1: 17, y1: 10, x2: 10, y2: 17, krok: 2 }, { t: 'run', x1: 9, y1: 9, x2: 13, y2: 14, krok: 3 }] } },
  { id: 'UkazkaZakonceni2', nazev: 'Zakončení po kombinaci křídlem', kratce: 'Útok po křídle a střela z první. **Náběh do prostoru mezi stopera a beka.**', druh: 'střelba', zamereni: ['střelba a zakončení'],
    forma: 'herní cvičení', kategorie: ['dorost'], hraci: '10–14', prostor: 'půlka hřiště', delka: '15–20 min', intenzita: 'vysoká', pomucky: ['branky', 'kužely'],
    organizace: ['Dvě skupiny střídavě z obou křídel.'], body: ['Načasování náběhu.'], autor: '@ukazka', pripraveno: '2026-11-14T10:00:00+01:00' },
  { id: 'UkazkaKondice3', nazev: 'Intervalové běhy s míčem', kratce: '**Krátké úseky s maximální rychlostí**, mezi nimi vedení míče.', druh: 'kondice', zamereni: ['kondice'],
    forma: 'kondiční cvičení', kategorie: ['dospělí'], hraci: 'libovolně', delka: '12 min', intenzita: 'vysoká', autor: '@ukazka', pripraveno: '2026-11-13T10:00:00+01:00' },
  { id: 'UkazkaPrihravky4', nazev: 'Přihrávky v trojúhelníku s doběhem', kratce: 'Přihrávka a doběh za míčem. **První dotyk do směru další přihrávky.**', druh: 'přihrávky',
    zamereni: ['přihrávky a kombinace', 'technika'], forma: 'průpravné cvičení', kategorie: ['dorost'], hraci: '6–9', delka: '10 min', intenzita: 'nízká', autor: '@ukazka',
    pripraveno: '2026-11-12T10:00:00+01:00' },
  { id: 'UkazkaStrelba5', nazev: 'Střelba po obrátce', kratce: 'Zpracování zády k bráně a střela. **Obrátka přes rameno, kam se dívám.**', druh: 'střelba',
    zamereni: ['střelba a zakončení'], forma: 'průpravné cvičení', kategorie: ['dorost', 'dospělí'], hraci: '8–12', delka: '15 min', intenzita: 'střední', autor: '@ukazka',
    pripraveno: '2026-11-11T10:00:00+01:00' }];
const treninkyMoje = { UkazkaRondo1: { hvezdy: 5, oblibene: true } };
let treninkyVerze = 1; // otisk ukázky: změna mého = nový otisk
const treninkyUpravy = {}; // Michalovy úpravy karet v ukázce
const treninkySmazane = new Set(); // cviky „v koši“ v ukázce
let treninkyUpravyVerze = 1;
/** Karta s úpravou (jako motor TRENINKY_.spoj): upraveno, puvodni. */
function treninkSUpravou(c) {
  const u = treninkyUpravy[c.id], o = kopie(c);
  if (!u) return o;
  o.upraveno = Object.keys(u);
  o.puvodni = {};
  o.upraveno.forEach((k) => { o.puvodni[k] = c[k] === undefined ? null : kopie(c[k]); const v = u[k]; if (v === '' || v === false || (Array.isArray(v) && !v.length)) delete o[k]; else o[k] = kopie(v); });
  return o;
}
const TRENINKY_DRUHY = ['rozcvička', 'rychlost a koordinace', 'technika', 'přihrávky', 'střelba', '1 na 1', 'obrana', 'hra', 'zahrávání', 'kondice', 'brankáři', 'ostatní'];

const SNIMEK_UKAZKA = '/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAwAP/bAEMACCgoLygvNzc3Nzc3QTxBQ0NDQUFBQUNDQ0hISFVVVUhISENDSEhQUFVVXF9cV1dVV19fZGRkeHhzc4yMkaysz//EAE0AAQEAAAAAAAAAAAAAAAAAAAAHAQEBAQAAAAAAAAAAAAAAAAAAAwQQAQAAAAAAAAAAAAAAAAAAAAARAQAAAAAAAAAAAAAAAAAAAAD/wAARCAEcAKADASIAAhEAAxEA/9oADAMBAAIRAxEAPwCYgJsIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//2Q=='; // vymyšlený snímek k tipům v Rešerších AI
let hnedUkazky = null; // žádost „Odpovědět hned“ v ukázce
// malé PDF (2 strany A4, vymyšlený text) pro náhled přílohy
const UKAZKOVE_PDF = 'JVBERi0xLjQKMSAwIG9iago8PCAvVHlwZSAvQ2F0YWxvZyAvUGFnZXMgMiAwIFIgPj4KZW5kb2JqCjIgMCBvYmoKPDwgL1R5cGUgL1BhZ2VzIC9LaWRzIFszIDAgUiA1IDAgUl0gL0NvdW50IDIgPj4KZW5kb2JqCjMgMCBvYmoKPDwgL1R5cGUgL1BhZ2UgL1BhcmVudCAyIDAgUiAvTWVkaWFCb3ggWzAgMCA1OTUgODQyXSAvUmVzb3VyY2VzIDw8IC9Gb250IDw8IC9GMSA3IDAgUiA+PiA+PiAvQ29udGVudHMgNCAwIFIgPj4KZW5kb2JqCjQgMCBvYmoKPDwgL0xlbmd0aCAxODkgPj4Kc3RyZWFtCkJUIC9GMSAyMiBUZiA2MCA3NjAgVGQgKFByZWRhdmFjaSBwcm90b2tvbCAtIHVrYXprYSkgVGogL0YxIDEzIFRmIDAgLTM0IFRkIChTdHJhbmEgMSB6ZSAyKSBUaiAwIC0yMiBUZCAoVnlteXNsZW5hIGRhdGEgcHJvIG5haGxlZCBwcmlsb2h5LikgVGogRVQKMC4xMiAwLjI0IDAuMTcgUkcgMyB3IDYwIDY5MCBtIDUzNSA2OTAgbCBTCmVuZHN0cmVhbQplbmRvYmoKNSAwIG9iago8PCAvVHlwZSAvUGFnZSAvUGFyZW50IDIgMCBSIC9NZWRpYUJveCBbMCAwIDU5NSA4NDJdIC9SZXNvdXJjZXMgPDwgL0ZvbnQgPDwgL0YxIDcgMCBSID4+ID4+IC9Db250ZW50cyA2IDAgUiA+PgplbmRvYmoKNiAwIG9iago8PCAvTGVuZ3RoIDE3OCA+PgpzdHJlYW0KQlQgL0YxIDIyIFRmIDYwIDc2MCBUZCAoU291cGlzIHZhZCAtIHVrYXprYSkgVGogL0YxIDEzIFRmIDAgLTM0IFRkIChTdHJhbmEgMiB6ZSAyKSBUaiAwIC0yMiBUZCAoTmFobGVkIFBERiB2IGFwbGlrYWNpIEFzaXN0ZW50LikgVGogRVQKMC4xMiAwLjI0IDAuMTcgUkcgMyB3IDYwIDY5MCBtIDUzNSA2OTAgbCBTCmVuZHN0cmVhbQplbmRvYmoKNyAwIG9iago8PCAvVHlwZSAvRm9udCAvU3VidHlwZSAvVHlwZTEgL0Jhc2VGb250IC9IZWx2ZXRpY2EgPj4KZW5kb2JqCnhyZWYKMCA4CjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDAwOSAwMDAwMCBuIAowMDAwMDAwMDU4IDAwMDAwIG4gCjAwMDAwMDAxMjEgMDAwMDAgbiAKMDAwMDAwMDI0NyAwMDAwMCBuIAowMDAwMDAwNDg2IDAwMDAwIG4gCjAwMDAwMDA2MTIgMDAwMDAgbiAKMDAwMDAwMDg0MCAwMDAwMCBuIAp0cmFpbGVyCjw8IC9TaXplIDggL1Jvb3QgMSAwIFIgPj4Kc3RhcnR4cmVmCjkxMAolJUVPRgo=';

const schranka = {
  nove: [
    // diktát, který aplikace pozná sama (Rozpoznáno: událost) – „zítra“ od chvíle diktátu
    { id: 'n3', slozka: 'NOVE', kdy: ted - 0.2 * H, odkud: 'iPhone', typ: '', stav: '', shrnuti: '', termin: '',
      text: 'Zítra v 18 večeře s rodiči u Martina. Vzít víno.', vlakno: [] },
    { id: 'n1', slozka: 'NOVE', kdy: ted - 0.4 * H, odkud: 'iPhone', typ: '', stav: '', shrnuti: '', termin: '',
      text: 'Zjisti, jestli jde z ArcGIS Pro exportovat půdorys rovnou do PDF s legendou po patrech, ať to nemusím skládat ručně.', vlakno: [] },
    { id: 'n2', slozka: 'NOVE', kdy: ted - 3 * H, odkud: 'aplikace', typ: '', stav: '', shrnuti: '', termin: '',
      text: 'Připrav seznam věcí na sobotní zápas dorostu.', vlakno: [] }
  ],
  ceka: [
    { id: 'c1', slozka: 'CEKA', kdy: ted - 26 * H, odkud: 'iPhone', typ: 'ukol-claude', stav: 'rozhodni',
      shrnuti: 'Přehled fotek na webu – přidat filtr podle technologie', termin: '',
      text: 'Na přehled fotek by se hodil filtr podle technologie, ať vidím jen VZT.',
      vlakno: [{ kdo: 'Claude', kdy: iso(ted - 20 * H) + ' 07:31', text: 'Připravil jsem plán ve 4 krocích (filtr nad maticí, zapamatování volby, počty v záhlaví, mobil). Mění to web, takže čekám na tvé ano.' }] },
    { id: 'c2', slozka: 'CEKA', kdy: ted - 50 * H, odkud: 'iPhone', typ: 'ukol-michal', stav: 'tvuj-ukol',
      shrnuti: 'Zavolat kvůli objednávce lešení', termin: iso(den(0)), text: 'Připomeň mi zavolat kvůli lešení.', vlakno: [] },
    { id: 'c3', slozka: 'CEKA', kdy: ted - 30 * H, odkud: 'aplikace', typ: 'ukol-michal', stav: 'tvuj-ukol',
      shrnuti: 'Objednat dresy pro dorost', termin: iso(den(4)), text: 'Do pátku objednat dresy pro dorost.', vlakno: [] },
    { id: 'c4', slozka: 'CEKA', kdy: ted - 80 * H, odkud: 'iPhone', typ: 'ukol-michal', stav: 'tvuj-ukol',
      shrnuti: 'Poslat kolegům návod k zásuvkám', termin: iso(den(-1)), text: 'Poslat kolegům návod k zásuvkám.', vlakno: [] },
    { id: 'c5', slozka: 'CEKA', kdy: ted - 70 * H, odkud: 'iPhone', typ: 'napad', stav: 'napad', tema: 'fotbal',
      shrnuti: '3D taktická tabule pro dorost', termin: '', text: 'Nápad: taktická tabule ve 3D, hráči jako figurky.', vlakno: [] },
    // návrhy z diktátu – Claude je připravil, Michal jedním klepnutím otevře předvyplněné
    { id: 'c6', slozka: 'CEKA', kdy: ted - 0.8 * H, odkud: 'iPhone', typ: 'udalost', stav: 'rozhodni', tema: 'prace',
      shrnuti: 'Schůzka s Petrem kvůli předání 2. NP', termin: '',
      navrh: { typ: 'udalost', nazev: 'Schůzka – předání 2. NP', zacatek: iso(den(3)) + 'T10:00', konec: iso(den(3)) + 'T11:00', misto: 'stavba',
        hoste: ['Investor – stavba'], pozvat: true, popis: 'Projít soupis vad.' },
      text: 'Pozvi investora na schůzku ve čtvrtek v deset na stavbu, projdeme soupis vad.',
      vlakno: [{ kdo: 'Claude', kdy: iso(ted) + ' 07:31', text: 'Připravil jsem návrh události s pozvánkou – stačí ji otevřít a uložit.' }] },
    { id: 'c7', slozka: 'CEKA', kdy: ted - 1.5 * H, odkud: 'iPhone', typ: 'email', stav: 'rozhodni', tema: 'fotbal',
      shrnuti: 'E-mail trenérovi – nepřijdu na trénink', termin: '',
      navrh: { typ: 'email', komu: ['Trenér dorostu'], predmet: 'Úterní trénink', text: 'Ahoj,\n\nv úterý na trénink nedorazím, mám pracovní schůzku. Rozcvičku vezme Honza.\n\nDíky' },
      text: 'Napiš trenérovi, že v úterý nepřijdu na trénink, rozcvičku vezme Honza.',
      vlakno: [{ kdo: 'Claude', kdy: iso(ted) + ' 07:32', text: 'Připravil jsem e-mail – zkontroluj ho a odešli.' }] }
  ],
  hotovo: [
    { id: 'h1', slozka: 'HOTOVO', kdy: ted - 22 * H, odkud: 'iPhone', typ: 'dotaz', stav: 'hotovo',
      shrnuti: 'Kolik místností má budova ve 2. NP', termin: '', text: 'Kolik místností je ve druhém patře?',
      vlakno: [{ kdo: 'Claude', kdy: iso(ted - 20 * H) + ' 07:32', text: 'Podle tabulky místností je ve 2. NP 48 místností, z toho 6 technických.' }] }
  ],
  // moje poznámky „pro mě“ (zkratka Pro mě, aplikace) – Claude je nečte
  moje: [
    { id: 'm1', kdy: ted - 1.5 * H, odkud: 'iPhone', text: 'Koupit dárek k narozeninám babičky – něco na zahradu.' },
    { id: 'm2', kdy: ted - 27 * H, odkud: 'iPhone', text: 'Zjistit cenu zimních pneumatik a přezout do konce října.' },
    { id: 'm3', kdy: ted - 4 * 24 * H, odkud: 'aplikace', text: 'Film na víkend: projít seznam doporučení od kamaráda.\nVzít i popcorn.' }
  ]
};
const mojeHotove = [], smazaneMoje = {}; // hotové moje poznámky (MOJE/HOTOVO) a smazané (koš) – kvůli Vrátit

// návrhy odpovědí od Clauda (v ukázce jeden – na dotaz svazu)
const navrhyOdpovedi = { t4: { zpravaId: 'z-t4', text: 'Dobrý den,\n\nneděle 10:15 nám vyhovuje, autobus objednáme o hodinu dřív.\n\nDěkuji',
  kdy: new Date(ted - H).toISOString(), poznamka: '' } };
let rezimNavrhu = 'obe';
const posta = {
  osobni: [
    { id: 't1', ucet: 'osobni', stav: 'ceka', od: 'Trenér dorostu', predmet: 'Sobotní zápas – sraz v 8:30', ukazka: 'Ahoj, sraz je výjimečně dřív, autobus jede z náměstí. Vezměte si prosím oba dresy.', kdy: ted - 1.2 * H, neprectena: true, pocet: 2, odkaz: '#', stitky: ['Fotbal', 'Fotbal/Dorost'] },
    { id: 't2', ucet: 'osobni', stav: 'info', aktualizace: true, od: 'Banka', predmet: 'Výpis z účtu za září', ukazka: 'Váš výpis je připraven v internetovém bankovnictví.', kdy: ted - 5 * H, neprectena: true, pocet: 1, odkaz: '#', stitky: ['Účty'] },
    { id: 't3', ucet: 'osobni', stav: 'info', aktualizace: true, od: 'Google', predmet: 'Bezpečnostní upozornění', ukazka: 'Nové přihlášení na zařízení Windows.', kdy: ted - 28 * H, neprectena: false, pocet: 1, odkaz: '#' },
    { id: 't4', ucet: 'osobni', stav: 'otazka', navrh: true, od: 'Fotbalový svaz', predmet: 'Změna termínu utkání dorostu', ukazka: 'Utkání 10. kola se přesouvá na neděli 10:15. Stihnete to i s autobusem?', kdy: ted - 75 * H, neprectena: false, pocet: 1, odkaz: '#', stitky: ['Fotbal'] }
  ],
  pracovni: [
    { id: 'p1', ucet: 'pracovni', stav: 'hori', od: 'Investor – stavba', predmet: 'Předávací protokol 2. NP', ukazka: 'Dobrý den, posílám protokol k připomínkám – potřebuji je nejpozději zítra, předání je ve středu.', kdy: ted - 2 * H, neprectena: true, pocet: 1, odkaz: '#' },
    { id: 'p2', ucet: 'pracovni', stav: 'resi', od: 'Kolega z kanceláře', predmet: 'Re: Výkresy SLN', ukazka: 'Díky, opravené výkresy jsem nahrál na disk.', kdy: ted - 30 * H, neprectena: false, pocet: 3, odkaz: '#' }
,
    { id: 'p3', ucet: 'pracovni', stav: 'cekas', od: 'Já → Dodavatel lešení', predmet: 'Objednávka lešení – fasáda', ukazka: 'Dobrý den, posílám objednávku, potvrďte prosím termín montáže.', kdy: ted - 52 * H, neprectena: false, pocet: 1, odkaz: '#' }
  ],
  pracovniAdresa: 'prace@firma.example',
  firemni: null,
  pocty: { promo: 2, socialni: 0, fora: 1 },
  // přehled od Clauda (v aplikaci píše naplánovaná úloha do POSTA_PREHLED.json)
  prehled: { vytvoreno: new Date(ted - 2 * H).toISOString(), prosel: 14,
    dulezite: [{ id: 't3', od: 'Google', predmet: 'Bezpečnostní upozornění', proc: 'Nové přihlášení na Windows – jestli jsi to nebyl ty, změň heslo.', kategorie: 'aktualizace' }],
    zajimave: [{ id: 'k1', od: 'Obchod s doplňky', predmet: 'Dárek k svátku: 200 Kč na nákup', proc: 'Kredit 200 Kč na doplňky, které stejně kupuješ – platí do neděle.', kategorie: 'promo' }],
    ostatni: [{ skupina: 'Cestovky a výlety', pocet: 2, text: 'Zájezdy a slevy na vstupenky – nic, co by spěchalo.' },
      { skupina: 'Oznámení', pocet: 3, text: 'Výpis z banky, potvrzení a novinky služeb.' }] },
  ted
};

const zpravyVlaken = {
  t1: { predmet: 'Sobotní zápas – sraz v 8:30', ucet: 'osobni', zpravy: [
    { id: 'z11', od: 'Já', odAdresa: 'ja@example.com', odeMe: true, komu: 'Trenér dorostu <trener@example.com>', kdy: ted - 30 * H,
      text: 'Ahoj, v kolik je v sobotu sraz?', html: '' },
    { id: 'z12', od: 'Trenér dorostu', odAdresa: 'trener@example.com', odeMe: false, komu: 'ja@example.com', kdy: ted - 1.2 * H,
      text: 'Ahoj,\n\nsraz je výjimečně dřív, v 8:30 u hřiště, autobus jede z náměstí v 8:45.\nVezměte si prosím oba dresy a kartičky.\n\nRozpis: https://example.com/rozpis\n\nDíky, trenér', html: '' }
  ] },
  t2: { predmet: 'Výpis z účtu za září', ucet: 'osobni', zpravy: [
    { id: 'z21', od: 'Banka', odAdresa: 'info@banka.example', odeMe: false, komu: 'ja@example.com', kdy: ted - 5 * H, text: 'Váš výpis je připraven.',
      html: '<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto"><div style="background:#0b5cad;color:#fff;padding:18px 22px;border-radius:8px 8px 0 0;font-size:20px;font-weight:bold">Banka</div><div style="border:1px solid #dde3ea;border-top:0;padding:22px;border-radius:0 0 8px 8px"><p>Dobrý den,</p><p>váš <b>výpis z účtu za září</b> je připraven v internetovém bankovnictví.</p><p style="margin:26px 0"><a href="https://example.com" style="background:#0b5cad;color:#fff;padding:10px 18px;border-radius:6px;text-decoration:none">Zobrazit výpis</a></p><p style="color:#667;font-size:13px">Tento e-mail je automaticky generován, neodpovídejte na něj.</p></div></div>' }
  ] },
  t3: { predmet: 'Bezpečnostní upozornění', ucet: 'osobni', zpravy: [
    { id: 'z31', od: 'Google', odAdresa: 'no-reply@accounts.example', odeMe: false, komu: 'ja@example.com', kdy: ted - 28 * H, text: 'Nové přihlášení na zařízení Windows. Pokud jste to byli vy, nemusíte nic dělat.', html: '' }
  ] },
  t4: { predmet: 'Změna termínu utkání dorostu', ucet: 'osobni', zpravy: [
    { id: 'z41', od: 'Fotbalový svaz', odAdresa: 'svaz@example.com', odeMe: false, komu: 'ja@example.com', kdy: ted - 75 * H, text: 'Utkání 10. kola se přesouvá na neděli 10:15. Stihnete to i s autobusem?', html: '' }
  ] },
  p1: { predmet: 'Předávací protokol 2. NP', ucet: 'pracovni', zpravy: [
    { id: 'z51', od: 'Investor – stavba', odAdresa: 'investor@example.com', odeMe: false, komu: 'prace@firma.example', kopie: 'vedouci@firma.example', kdy: ted - 2 * H,
      text: 'Dobrý den,\n\nposílám předávací protokol k připomínkám. Připomínky potřebuji nejpozději zítra, předání je ve středu v 9:00.\n\nS pozdravem\nInvestor', html: '',
      prilohy: [{ nazev: 'Predavaci_protokol_2NP.pdf', velikost: 482133 }, { nazev: 'Soupis_vad.xlsx', velikost: 23011 }] }
  ] },
  p3: { predmet: 'Objednávka lešení – fasáda', ucet: 'pracovni', zpravy: [
    { id: 'z71', od: 'Já', odAdresa: 'prace@firma.example', odeMe: true, komu: 'Dodavatel lešení <leseni@example.com>', kdy: ted - 52 * H,
      text: 'Dobrý den,\n\nposílám objednávku lešení na fasádu. Potvrďte prosím termín montáže.\n\nDěkuji', html: '' }
  ] },
  p2: { predmet: 'Re: Výkresy SLN', ucet: 'pracovni', zpravy: [
    { id: 'z61', od: 'Já', odAdresa: 'prace@firma.example', odeMe: true, komu: 'kolega@firma.example', kdy: ted - 50 * H, text: 'Ahoj, můžeš prosím opravit výkresy SLN ve 3. NP?', html: '' },
    { id: 'z62', od: 'Kolega z kanceláře', odAdresa: 'kolega@firma.example', odeMe: false, komu: 'prace@firma.example', kdy: ted - 40 * H, text: 'Jasně, do zítřka.', html: '' },
    { id: 'z63', od: 'Kolega z kanceláře', odAdresa: 'kolega@firma.example', odeMe: false, komu: 'prace@firma.example', kdy: ted - 30 * H, text: 'Díky, opravené výkresy jsem nahrál na disk.', html: '' }
  ] }
};

const kalendare = [
  { id: 'g-osobni', nazev: 'Osobní', barva: '#2f5bd3', zdroj: 'google', skryty: false, zapis: true, druh: 'osobni' },
  { id: 'ics-prace', nazev: 'Práce', barva: '#0f7c8c', zdroj: 'icloud', skryty: false, druh: 'prace' },
  { id: 'ics-fotbal', nazev: 'Fotbal', barva: '#2e7a4d', zdroj: 'icloud', skryty: false, druh: 'fotbal' },
  { id: 'ics-rodina', nazev: 'Rodina', barva: '#a8620c', zdroj: 'icloud', skryty: false, druh: 'rodina' }
];
/** Druh nového kalendáře podle názvu – stejně jako motor (odhadDruhu_). */
function odhadDruhu(nazev) {
  const n = String(nazev || '').toLowerCase();
  if (/⚽|fotbal|zápas|zapas|trénink|trenink|dorost|klub|liga/.test(n)) return 'fotbal';
  if (/práce|prace|pracovn|work|firma|kancel|projekt/.test(n)) return 'prace';
  if (/rodin|family|děti|deti|domácnost/.test(n)) return 'rodina';
  if (/svátk|svatk|narozen|holiday/.test(n)) return 'ostatni';
  return 'osobni';
}
const podpisy = { osobni: 'Michal', pracovni: 'S pozdravem\n\nJméno Příjmení\npozice · firma' };
// kontakty pro našeptávač (komu jsem psal)
const kontakty = [{ j: 'Trenér dorostu', a: 'trener@example.com', n: 12 }, { j: 'Kolega z kanceláře', a: 'kolega@firma.example', n: 9 },
  { j: 'Investor – stavba', a: 'investor@example.com', n: 4 }, { j: '', a: 'rodic1@example.com', n: 2 }];
// štítky Gmailu: Fotbal a Účty i se staršími (archivovanými) konverzacemi
const stitkyGmailu = { 'Fotbal': ['t1', 't4', 'a1'], 'Fotbal/Dorost': ['t1'], 'Účty': ['t2', 'a2'] };
const archivovane = [
  { id: 'a1', ucet: 'osobni', stav: 'resi', od: 'Rozhodčí', predmet: 'Zápis o utkání 8. kola', ukazka: 'V příloze zápis, prosím o kontrolu sestavy.', kdy: ted - 9 * 24 * H, neprectena: false, pocet: 2, odkaz: '#', stitky: ['Fotbal'] },
  { id: 'a2', ucet: 'osobni', stav: 'info', od: 'Elektřina', predmet: 'Vyúčtování za září', ukazka: 'Vyúčtování je k dispozici v zákaznickém portálu.', kdy: ted - 12 * 24 * H, neprectena: false, pocet: 1, odkaz: '#', stitky: ['Účty'] }
];
const skupinyHostu = [{ nazev: 'Dorost – rodiče', adresy: ['rodic1@example.com', 'rodic2@example.com', 'rodic3@example.com'] }];
// oblíbení (sekce Svátky) – svátek se v kalendáři a v týdnu na Dnes zvýrazní ★; vymyšlení lidé: Petra a pár jmen, která
// mají svátek v příštích dnech (ať je v ukázce vždy vidět ★ v týdnu i „Brzy má svátek“). Import je tady u svátků schválně
// (importy se stejně načtou první) – ať se úpravy ukázky z různých oblastí nepletou.
import { hlavniJmeno } from './jmeniny.js';
const jmenoZa = (dni) => { for (let i = dni; i < dni + 7; i++) { const j = hlavniJmeno(den(i)); if (/^\p{L}+$/u.test(j)) return j; } return ''; };
const jmeninyUkazka = [{ jmeno: 'Petra', kdo: 'kamarádka' }].concat([[2, 'soused'], [11, 'z práce'], [23, 'sestřenice']]
  .map(([dni, kdo]) => ({ jmeno: jmenoZa(dni), kdo })).filter((o, i, s) => o.jmeno && o.jmeno !== 'Petra' && s.findIndex((x) => x.jmeno === o.jmeno) === i));
// záložky jako v Gmailu: Promoakce a Fóra (Sociální sítě prázdné)
const kategorieUkazka = {
  promo: [
    { id: 'k1', ucet: 'osobni', stav: 'info', od: 'Obchod s doplňky', predmet: 'Dárek k svátku: 200 Kč na nákup', ukazka: 'K svátku od nás máte kredit 200 Kč, platí do neděle.', kdy: ted - 3 * H, neprectena: true, pocet: 1, odkaz: '#' },
    { id: 'k2', ucet: 'osobni', stav: 'info', od: 'Cestovní kancelář', predmet: 'Lyžování v Alpách od 9 990 Kč', ukazka: 'Poslední volná místa na prosincové zájezdy.', kdy: ted - 20 * H, neprectena: true, pocet: 1, odkaz: '#' },
    { id: 'k3', ucet: 'osobni', stav: 'info', od: 'Aquapark', predmet: 'Vstupenky se slevou 30 %', ukazka: 'Jen tento týden online.', kdy: ted - 30 * H, neprectena: false, pocet: 1, odkaz: '#' }
  ],
  socialni: [],
  fora: [{ id: 'k4', ucet: 'osobni', stav: 'info', od: 'Fanklub', predmet: 'Nový příspěvek: rozpis zápasů', ukazka: 'Přidali jsme rozpis podzimní části.', kdy: ted - 10 * H, neprectena: true, pocet: 1, odkaz: '#' }]
};
const vsechnyKategorie = () => [].concat(...Object.values(kategorieUkazka));
const presunuteOdkud = new Map(); // id → seznam, odkud ji přesun do skupiny vyřadil (Vrátit ji tam vrátí)
// Beru na vědomí jako motor (POSTA_VEDOMI): id → čas poslední zprávy; s ním je konverzace informace „bereš na vědomí“
const vedomiUkazka = {};
const sVedomim = (seznam) => seznam.map((m) => (vedomiUkazka[m.id] === m.kdy
  ? Object.assign({}, m, { vedomi: true, puvodniStav: m.stav, puvodniDuvod: m.duvod || '', stav: 'info', duvod: 'bereš na vědomí', termin: null }) : m));
/** Hotovo / spam / koš v ukázce: pryč z Doručené (a ze záložek), Vrátit ji vrátí tam, kde byla. */
function vyradUkazka(m) {
  [posta.osobni, posta.pracovni].concat(Object.values(kategorieUkazka)).forEach((s) => { const j = s.indexOf(m); if (j >= 0) { s.splice(j, 1); presunuteOdkud.set(m.id, s); } });
}
function vratUkazka(m) {
  const kam = presunuteOdkud.get(m.id);
  if (kam && kam.indexOf(m) < 0) kam.unshift(m);
  const j = archivovane.indexOf(m);
  if (j >= 0 && kam) archivovane.splice(j, 1);
}
/** Detail konverzace v ukázce (nic neoznačí jako přečtené): napsané zprávy, jinak jedna zpráva z náhledu souhrnu. */
function detailUkazky(id) {
  const souhrn = vsechnyKategorie().concat(posta.osobni, posta.pracovni, archivovane).find((m) => m.id === id);
  const v = zpravyVlaken[id] || (souhrn ? { predmet: souhrn.predmet, ucet: souhrn.ucet || 'osobni', zpravy: [{ id: 'z-' + souhrn.id, od: souhrn.od,
    odAdresa: 'info@example.com', odeMe: false, komu: 'ja@example.com', kdy: souhrn.kdy, text: souhrn.ukazka, html: '' }] } : null);
  if (!v) return null;
  const navrh = navrhyOdpovedi[id] ? { navrhOdpovedi: navrhyOdpovedi[id] } : {};
  return kopie(Object.assign({ id, odkaz: '#', vDorucenych: true, skryto: 0 }, v, navrh));
}
const vlastni = [];         // události zapsané v ukázce
const smazane = new Set();  // smazané nebo přepsané ukázkové události
let citac = 0;

/** Ukázkové události pro libovolný rozsah – opakované po týdnech, pár jednorázových kolem dneška, plus zapsané. */
function udalostiVRozsahu(od, doDne) {
  const kal = (id) => kalendare.find((k) => k.id === id);
  const vysledek = [];
  const pridej = (id, nazev, zacatek, konec, celodenni, misto, popis, opakovana) => {
    const k = kal(id);
    const idUdalosti = id + '-' + nazev + '|' + zacatek;
    if (!k || k.skryty || smazane.has(idUdalosti) || !(zacatek < doDne && konec > od)) return;
    vysledek.push({ id: idUdalosti, nazev, zacatek, konec, celodenni: !!celodenni, misto: misto || '', popis: popis || '',
      kalendar: k.nazev, kalendarId: k.id, barva: k.barva, zdroj: k.zdroj, opakovana: !!opakovana });
  };
  for (let t = pulnoc(od); t < doDne; t = pridejDny(t, 1)) {
    const d = new Date(t).getDay();
    const v = (h, m) => t + (h * 60 + m) * 6e4;
    if (d === 1) pridej('ics-prace', 'Porada týmu', v(8, 30), v(9, 15), false, 'kancelář', 'Program: stav zakázek, plán týdne.', true);
    if (d === 2 || d === 4) pridej('ics-fotbal', 'Trénink dorostu', v(17, 0), v(18, 30), false, 'hřiště', '', true);
    if (d === 6) pridej('ics-fotbal', 'Zápas dorostu', v(10, 15), v(12, 0), false, 'venku', '', true);
    if (d === 3) pridej('ics-prace', 'Pasportizace – obchůzka', v(13, 0), v(16, 0), false, 'stavba', '', true);
  }
  vlastni.forEach((u) => {
    const k = kal(u.kalendarId);
    if (k && !k.skryty && u.zacatek < doDne && u.konec > od) vysledek.push(Object.assign({}, u, { kalendar: k.nazev, barva: k.barva, zdroj: k.zdroj }));
  });
  pridej('g-osobni', 'Zubař', den(2, 14, 0), den(2, 14, 45), false, 'Poliklinika');
  pridej('ics-rodina', 'Narozeniny – babička', den(3), den(4), true);
  pridej('g-osobni', 'Servis auta', den(6, 7, 30), den(6, 8, 30), false, 'autoservis');
  pridej('ics-rodina', 'Dovolená', den(12), den(17), true, 'hory');
  pridej('ics-prace', 'Předání 2. NP', den(5, 9, 0), den(5, 11, 0), false, 'stavba', 'Předávací protokol – vzít výtisk.');
  pridej('ics-prace', 'Školení BOZP', den(5, 10, 0), den(5, 12, 30), false, 'zasedačka');
  pridej('g-osobni', 'Svátky', den(-3), den(-2), true);
  return vysledek.sort((a, b) => (a.zacatek - b.zacatek) || (b.celodenni - a.celodenni));
}

const smazanePolozky = {}; // „Vrátit“ po smazání

/** Fotbal v ukázce: tři týmy klubu, poslední výsledky a nejbližší zápasy kolem dneška (jako FOTBAL.json z nástroje). */
const fotbalZapas = (tym, posunDni, hod, domaci, hoste, vysledek, misto) => {
  const t = new Date(pridejDny(dnes, posunDni) + hod * H);
  const z = t.getTimezoneOffset();
  const iso = t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0') + 'T' +
    String(t.getHours()).padStart(2, '0') + ':' + String(t.getMinutes()).padStart(2, '0') + ':00' + (z <= 0 ? '+' : '-') +
    String(Math.floor(Math.abs(z) / 60)).padStart(2, '0') + ':' + String(Math.abs(z) % 60).padStart(2, '0');
  return { id: tym + posunDni, tym, zacatek: iso, domaci, hoste, doma: /Vnorovy/.test(domaci), misto, vysledek, stav: vysledek ? 'odehrano' : 'naplanovano', url: '#' };
};
// odehrané = minulý víkend (vždy před dneškem, i v sobotu a v neděli), budoucí = nejbližší víkend po dnešku
const denTydne = new Date(dnes).getDay();
const minulaNedele = -((denTydne + 7) % 7 || 7);
const pristiSobota = ((6 - denTydne + 7) % 7) || 7;
const fotbalUkazka = {
  verze: 1, aktualizovano: new Date(ted - 3 * H).toISOString(), zdroj: 'fotbal.cz', klub: 'FK Agro Vnorovy',
  tymy: [{ klic: 'A', nazev: 'A-tým', soutez: '6. liga dospělí', barva: '#2e7a4d' }, { klic: 'B', nazev: 'B-tým', soutez: '9. liga dospělí', barva: '#0f7c8c' },
    { klic: 'dorost', nazev: 'Dorost', soutez: '5. liga starší dorost', barva: '#a8620c' }],
  zapasy: [
    fotbalZapas('A', minulaNedele - 1, 16.5, 'FK Agro Vnorovy', 'TJ Lysovice', '1:3', 'Vnorovy'),
    fotbalZapas('A', pristiSobota, 15, 'FK Šardice', 'FK Agro Vnorovy', '', 'Šardice'),
    fotbalZapas('B', minulaNedele, 15, 'Vnorovy B', 'Nová Lhota', '8:0', 'Vnorovy'),
    fotbalZapas('B', pristiSobota + 1, 15, 'Vnorovy B', 'Veselí n. Moravou B', '', 'Vnorovy'),
    fotbalZapas('dorost', minulaNedele, 10.25, 'FC Kyjov 1919', 'FK Agro Vnorovy', '4:1', 'Kyjov'),
    fotbalZapas('dorost', pristiSobota + 1, 12.25, 'FK Agro Vnorovy', 'TJ Sokol Těšany', '', 'Vnorovy')
  ]
};
// tabulky a detaily odehraných zápasů – hráči jsou VYMYŠLENÍ (skutečná jména z fotbal.cz do veřejného repa nepatří)
(function () {
  const tab = (radky) => radky.map((r, i) => ({ poradi: i + 1, klub: r[0], z: r[1], v: r[2], r: r[3], p: r[4], skore: r[5], body: r[6] }));
  const tabulky = {
    A: [['FK Šardice', 9, 8, 1, 0, '30:8', 25], ['TJ Lysovice', 9, 7, 0, 2, '33:14', 21], ['FK Mutěnice', 9, 6, 1, 2, '18:10', 19], ['FK Milotice', 9, 5, 2, 2, '15:9', 17],
      ['FC Kyjov 1919', 9, 4, 3, 2, '14:12', 15], ['FK Baník Dubňany', 9, 4, 1, 4, '15:16', 13], ['FK Agro Vnorovy', 9, 3, 1, 5, '16:20', 10], ['FK Židlochovice', 9, 3, 0, 6, '18:22', 9],
      ['SK Vojkovice', 9, 2, 1, 6, '12:21', 7], ['TJ START Brno', 9, 1, 2, 6, '8:30', 5]],
    B: [['Veselí n. Moravou B', 8, 6, 1, 1, '21:8', 19], ['Vnorovy B', 8, 6, 0, 2, '35:12', 18], ['Lipov', 8, 4, 1, 3, '17:15', 13], ['Petrov', 8, 4, 0, 4, '16:14', 12],
      ['Kozojídky', 8, 3, 1, 4, '13:16', 10], ['Suchov', 8, 2, 1, 5, '14:24', 7], ['Nová Lhota', 8, 0, 0, 8, '3:40', 0]],
    dorost: [['TJ Sokol Těšany', 9, 7, 1, 1, '22:7', 22], ['FC Kyjov 1919', 9, 7, 0, 2, '35:12', 21], ['TJ Sokol Lanžhot', 9, 5, 2, 2, '20:13', 17], ['FK Agro Vnorovy', 9, 4, 1, 4, '19:18', 13],
      ['TJ Slavoj Rohatec', 9, 4, 0, 5, '21:24', 12], ['FK Hodonín B', 9, 3, 1, 5, '25:21', 10], ['Dubňany/Mutěnice', 9, 1, 1, 7, '9:28', 4]]
  };
  fotbalUkazka.tabulky = {};
  Object.keys(tabulky).forEach((k) => {
    const celkem = tab(tabulky[k]);
    // doma / venku v ukázce zhruba polovina zápasů (jen aby se dalo přepínat)
    const pul = (r, i) => ({ poradi: i + 1, klub: r.klub, z: Math.ceil(r.z / 2), v: Math.ceil(r.v / 2), r: Math.floor(r.r / 2), p: Math.floor(r.p / 2), skore: r.skore, body: Math.ceil(r.body / 2) });
    fotbalUkazka.tabulky[k] = { celkem, doma: celkem.map(pul), venku: celkem.slice().reverse().map(pul), aktualizovano: fotbalUkazka.aktualizovano };
  });
  const g = (min, hrac, strana, pozn) => ({ min, hrac, strana, pozn: pozn || '' });
  const k = (min, hrac, barva, strana) => ({ min, hrac, barva, strana });
  const detaily = {
    A: { polocas: '0:2', goly: [g(23, 'Horák Pavel', 'hoste'), g(41, 'Horák Pavel', 'hoste'), g(67, 'Svoboda Tomáš', 'domaci'), g(80, 'Beneš Ondřej', 'hoste', 'penalta')],
      karty: [k(35, 'Dvořák Martin', 'zluta', 'domaci'), k(72, 'Král Lukáš', 'zluta', 'hoste')], divaku: 160 },
    B: { polocas: '4:0', goly: [g(5, 'Procházka Adam', 'domaci'), g(18, 'Procházka Adam', 'domaci'), g(27, 'Veselý Jakub', 'domaci'), g(44, 'Marek Filip', 'domaci'),
      g(52, 'Procházka Adam', 'domaci'), g(60, 'Pokorný Vít', 'domaci'), g(77, 'Veselý Jakub', 'domaci'), g(88, 'Kučera Daniel', 'domaci')], karty: [], divaku: 45 },
    dorost: { polocas: '2:1', goly: [g(15, 'Černý Matěj', 'domaci'), g(33, 'Bartoš Šimon', 'hoste'), g(40, 'Mach Vojtěch', 'domaci'), g(70, 'Mach Vojtěch', 'domaci'), g(86, 'Hájek Adam', 'domaci')],
      karty: [k(61, 'Zeman Tobiáš', 'zluta', 'hoste'), k(83, 'Zeman Tobiáš', 'cervena', 'hoste')], divaku: 40 }
  };
  fotbalUkazka.detaily = {};
  fotbalUkazka.zapasy.filter((z) => z.vysledek).forEach((z) => { if (detaily[z.tym]) fotbalUkazka.detaily[z.id] = detaily[z.tym]; });
  fotbalUkazka.tymy.forEach((t) => { t.url = 'https://www.fotbal.cz/souteze/'; t.urlTabulka = 'https://www.fotbal.cz/souteze/'; });
})();
let fotbalVKalendari = ['dorost'];

/** Reely v ukázce: tři reely z minulého víkendu (hráči vymyšlení), náhled = jednoduchá deska se skóre. */
const deska = (skore, barva) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 160">' +
  '<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + barva + '"/><stop offset="1" stop-color="#111"/></linearGradient></defs>' +
  '<rect width="90" height="160" fill="url(#g)"/><text x="45" y="86" fill="#fff" font-family="Impact,Arial" font-size="26" text-anchor="middle">' + skore + '</text>' +
  '<text x="45" y="104" fill="#d5ee5e" font-family="Arial" font-size="7" font-weight="700" text-anchor="middle" letter-spacing="1">VNOROVY</text></svg>');
const reel = (id, posunDni, tym, tymNazev, domaci, hoste, skore, soutez, o) => Object.assign({
  id, nazev: domaci + ' – ' + hoste + ' ' + skore, varianta: '', tymy: [tym], tymNazev, datum: iso(pridejDny(dnes, posunDni)),
  vyrobeno: iso(pridejDny(dnes, posunDni + 1)) + 'T09:30', delka: 0, velikost: 0, video: true, odkaz: '', popisek: '', nahled: '',
  zapasy: [{ datum: iso(pridejDny(dnes, posunDni)), tym, domaci, hoste, souper: /Vnorovy/.test(domaci) ? hoste : domaci, skore, soutez }]
}, o);
const reelyUkazka = [
  reel('reel_benfika_nova-lhota', minulaNedele, 'B', 'B-tým', 'Vnorovy B', 'Nová Lhota', '8:0', '9. liga dospělí', {
    delka: 82.3, velikost: 54.6, odkaz: 'https://drive.google.com/drive/my-drive', nahled: deska('8:0', '#0f7c8c'),
    popisek: 'Adam Procházka a jeho hattrick. ⚽⚽⚽\n\nBéčko doma přejelo Novou Lhotu 8:0 a drží se na čele tabulky.\n\n' +
      'Další zápas: neděle 15:00 doma proti Veselí B. Přijďte fandit! 💚\n\n#fkagrovnorovy #benfika #fotbal' }),
  reel('reel_dorost_kyjov', minulaNedele, 'dorost', 'Dorost', 'Kyjov 1919', 'Vnorovy', '4:1', '5. liga starší dorost', {
    delka: 53.7, velikost: 59.6, odkaz: 'https://drive.google.com/drive/my-drive', nahled: deska('4:1', '#a8620c'),
    popisek: 'V Kyjově to tentokrát nevyšlo, čestný gól dal Matěj Černý. 💪\n\nV neděli doma proti Těšanům!\n\n#fkagrovnorovy #dorost' }),
  reel('reel_a-tym_lysovice', minulaNedele - 1, 'A', 'A-tým', 'Vnorovy', 'Lysovice', '1:3', '6. liga dospělí', { delka: 47.2, velikost: 24.1 })
];
const reelyZverejneno = { reel_dorost_kyjov: iso(pridejDny(dnes, minulaNedele + 1)) };
const reelyPlan = {}, reelyPopisky = {};
// úpravy popisků z aplikace (motor: REELY/upravy.json) a 2 návrhy od Clauda u béčka (vymyšlené texty)
const reelyUpravy = {};
const reelyNavrhy = { 'reel_benfika_nova-lhota': { varianty: ['Béčko doma přejelo Novou Lhotu 8:0 a drží se na čele tabulky. ⚽\n\nDalší zápas: neděle 15:00 doma proti Veselí B.\n\n#fkagrovnorovy #benfika',
  'Osm gólů, nula obdržených a pořád první! 🔥 Benfika nezastavitelná.\n\nV neděli v 15:00 zase doma – přijďte fandit! 💚\n\n#fkagrovnorovy #benfika #fotbal'], kdy: ted - 3 * H } };
// příběhy z fotek (motor: REELY/pribehy, PRIBEHY_PLAN) – v ukázce se fotka jen „nahraje“, nikam nic nejde
const pribehyUkazka = [], pribehyPlan = {};
// Studio (stránka studio/, motor: STUDIO_AKCE, REELY/studio) – jména hráčů i lidí s přístupem VYMYŠLENÁ, nikam nic nejde.
// Dnešní zápas je tu navíc (fotbalUkazka má jen minulý a příští víkend), ať jde vyzkoušet skóre z hřiště i sestava.
const studioDnes = fotbalZapas('A', 0, 15, 'FK Agro Vnorovy', 'FK Mutěnice', '', 'Vnorovy');
const studioHraciUkazka = {
  A: [[1, 'Vít Brankář'], [2, 'Jan Vymyšlený'], [3, 'Petr Příkladný'], [4, 'Tomáš Svoboda'], [5, 'Martin Dvořák'], [6, 'Karel Zkušební'], [7, 'Adam Ukázkový'], [8, 'Ondřej Beneš'], [9, 'Pavel Horák'],
    [10, 'Filip Desítka'], [11, 'Jakub Křídelní'], [12, 'Marek Náhradník'], [14, 'David Střídající'], [15, 'Lukáš Král'], [17, 'Šimon Mladý']],
  B: [[7, 'Adam Procházka'], [9, 'Jakub Veselý'], [10, 'Filip Marek'], [4, 'Vít Pokorný'], [8, 'Daniel Kučera']],
  dorost: [[10, 'Vojtěch Mach'], [9, 'Matěj Černý'], [7, 'Adam Hájek'], [5, 'Šimon Bartoš']]
};
Object.keys(studioHraciUkazka).forEach((t) => { studioHraciUkazka[t] = studioHraciUkazka[t].map((h) => ({ jmeno: h[1], cislo: h[0] })); });
const studioYoutubeUkazka = { vychozi: '', zapasy: {} }, studioSadyUkazka = {};
const studioTymyUkazka = {}; // společné fotky týmů { tym: { obrazek, kdy } }
const tymyUkazka = () => Object.fromEntries(Object.keys(studioTymyUkazka).map((k) => [k, studioTymyUkazka[k].kdy]));
const STUDIO_JA = 'Michal', STUDIO_OBRAZEK = 'data:image/jpeg;base64,' + SNIMEK_UKAZKA;
const studioPristupyUkazka = [{ id: 'p_ukazka000001', jmeno: 'Kája Zkušební', prava: 'navrh', vytvoreno: ted - 9 * 24 * H, naposledy: ted - 2 * H }];
const studioUkazka = [
  { id: 'studio_' + '1'.repeat(32), druh: 'prispevek', nazev: 'Pozvánka na zápas', popisek: 'Dnes hrajeme doma! ⚽ Přijďte fandit.\n\n#fkagrovnorovy', kdo: 'Kája Zkušební', vytvoreno: ted - 2 * H,
    obrazky: [STUDIO_OBRAZEK], plan: { stav: 'navrh', kdy: den(1, 18) } },
  { id: 'studio_' + '2'.repeat(32), druh: 'karusel', nazev: 'Víkend klubu', popisek: 'Jak dopadl víkend? Listujte. 👉', kdo: STUDIO_JA, vytvoreno: ted - 30 * H,
    obrazky: [STUDIO_OBRAZEK, STUDIO_OBRAZEK, STUDIO_OBRAZEK], pribeh: STUDIO_OBRAZEK, kam: 'oboje', plan: { stav: 'hotovo', kdy: ted - 29 * H, zverejneno: ted - 29 * H, odkaz: '', pribehChyba: 'Instagram příběh odmítl: ukázka chyby' } }
];
const studioPribehu = (x) => { const n = x.druh === 'pribeh' ? x.obrazky.length : 1 + (x.pribehDalsi || []).length; return n > 1 ? { pribehu: n } : null; };
const studioPolozky = () => studioUkazka.map((x) => { const o = Object.assign(kopie(x), { nahled: x.nahled || x.obrazky[0], moje: x.kdo === STUDIO_JA, pocet: x.obrazky.length }, x.prace ? { upravit: true } : null, x.druh !== 'pribeh' && (x.pribeh || x.video) ? { maPribeh: true } : null, studioPribehu(x), x.video ? { video: true } : null); ['obrazky', 'pribeh', 'pribehDalsi', 'prace'].forEach((k) => delete o[k]); return o; })
  .sort((a, b) => b.vytvoreno - a.vytvoreno);
// co se chystá (motor: studioPlan) – vymyšlené díly: hotový reel, delší reel po termínu, karusel se 2 snímky, naplánovaný a nevyrobený
const studioDilyUkazka = [
  { id: 'su1', nazev: 'Béčko – Soupeř P', tym: 'B', format: 'reel', termin: iso(pridejDny(dnes, 2)), cas: '17:00', stav: 'reel', reel: 'reel_benfika_souperp', delka: 42, pribehDelka: 0, reelZmena: ted - 50 * H, nahled: deska('5:2', '#0f7c8c'), popisek: '',
    navrhy: ['Béčko doma nad Soupeřem P. ⚽ Góly Hráč 2 a Hráč 5.\n\n#fkagrovnorovy #benfika', 'Šest gólů, jeden reel. 🎬 Béčko a Soupeř P – pusťte si to.\n\n#fkagrovnorovy #benfika'] },
  { id: 'su2', nazev: 'Dorost – Soupeř I', tym: 'dorost', format: 'reel', termin: iso(pridejDny(dnes, -3)), cas: '17:00', stav: 'reel', reel: 'reel_dorost_souperi', delka: 94, pribehDelka: 15, reelZmena: ted - 20 * H, nahled: deska('4:0', '#a8620c'),
    popisek: 'Dorost doma přejel Soupeře I! ⚽\n\n#fkagrovnorovy #dorost', navrhy: [], vzkaz: { text: 'Zkrať začátek a na konec dej znak.', kdy: ted - 26 * H, odpoved: 'Začátek je o 2 s kratší, na konci je znak.', vyrizeno: ted - 20 * H } },
  { id: 'su3', nazev: 'Podzim v číslech', tym: '', format: 'karusel', termin: iso(pridejDny(dnes, 5)), cas: '', stav: 'nachystano', snimku: 3, cisla: [1, 2, 4], snimkyZmena: ted - 5 * H, snimkyOtisk: 'ukazka000001', nahled: STUDIO_OBRAZEK, popisek: '',
    navrhy: ['Podzim v číslech: 102 gólů za tři týmy. 📊\n\n#fkagrovnorovy', 'Kolik gólů padlo po 80. minutě? Listujte. ➡️\n\n#fkagrovnorovy'] },
  { id: 'su4', nazev: 'Áčko – Soupeř F', tym: 'A', format: 'reel', termin: iso(pridejDny(dnes, 1)), cas: '18:00', stav: 'naplanovano', reel: 'reel_a-tym_souperf', delka: 58, pribehDelka: 0, reelZmena: ted - 70 * H, nahled: deska('3:1', '#2e7a4d'),
    popisek: 'Áčko vyhrálo nad Soupeřem F. 💪\n\n#fkagrovnorovy', navrhy: [], ig: { stav: 'ceka', kdy: den(1, 18), kam: 'oboje', oznacit: ['hrac_ukazka1', 'trener_ukazka'], kdo: 'Kája Zkušební' } },
  { id: 'su5', nazev: 'Hráč 1: nejlepší střelec', tym: 'A', format: 'reel', termin: iso(pridejDny(dnes, 20)), cas: '', stav: 'plan', popisek: '', navrhy: [] }
];
// co vyšlo mimo obrázky Studia v posledních dnech (motor: plány Instagramu)
const studioVysloUkazka = [{ typ: 'reel', id: 'reel_a-tym_souperd', nazev: 'Áčko – Soupeř D', tym: 'A', nahled: deska('2:0', '#2e7a4d'), stav: 'hotovo', kdy: den(-1, 18), zverejneno: den(-1, 18) + 3 * 6e4, kam: 'oboje', odkaz: 'https://www.instagram.com/fkagrovnorovy/', kroky: { zverejnuji: den(-1, 18) + 2 * 6e4 }, oznacit: ['hrac_ukazka1', 'hrac_ukazka2'], neoznaceni: ['hrac_ukazka2'] }];
const studioPlanBezOtisku = () => kopie({ ted: Date.now(), skupiny: skupinyUkazka, jmena: jmenaUkazka, jine: [{ typ: 'plakat', id: 'ukazka', stav: 'ceka', kdy: den(3, 18), kam: 'oboje', nazev: 'Plakát na víkend', kdo: STUDIO_JA }],
  vyslo: studioVysloUkazka.concat(studioDilyUkazka.filter((d) => d.ig && d.ig.stav === 'hotovo').map((d) => Object.assign({ typ: 'reel', id: d.reel, nazev: d.nazev, nahled: d.nahled, tym: d.tym }, d.ig))),
  dily: studioDilyUkazka.filter((d) => !(d.ig && d.ig.stav === 'hotovo')).map((d) => {
    const x = studioUkazka.find((y) => y.dil === d.id && y.plan.stav !== 'hotovo');
    return Object.assign({}, d, x ? { studio: Object.assign({ id: x.id, druh: x.druh, kdo: x.kdo, moje: x.kdo === STUDIO_JA, kam: x.kam, popisek: x.popisek, oznacit: x.oznacit || [], spoluautori: x.spoluautori || [] }, x.snimky ? { snimky: x.snimky, snimkyOtisk: x.snimkyOtisk || '' } : null, x.pribehSnimek ? { pribehSnimek: x.pribehSnimek } : null, x.pribehSnimky ? { pribehSnimky: x.pribehSnimky } : null, studioPribehu(x), x.plan) } : null);
  }).filter((d) => !studioUkazka.some((x) => x.dil === d.id && x.plan.stav === 'hotovo')) });
// otisk plánu jako v motoru (beze změny → stránka ho nedostane znovu)
const studioPlanUkazka = () => { const p = studioPlanBezOtisku(); let a = 5381; for (const z of JSON.stringify([p.dily, p.jine, p.vyslo, p.skupiny, p.jmena])) a = (Math.imul(a, 33) ^ z.charCodeAt(0)) >>> 0; return Object.assign(p, { otisk: a.toString(16).padStart(32, '0') }); };
// ligové tabulky (motor: FOTBAL.json) – soupeři vymyšlení
const studioTabulkaUkazka = (my, misto, tymu) => Array.from({ length: tymu }, (_, i) => {
  const v = Math.max(0, 11 - i), r = i % 3, p = Math.max(0, 13 - v - r);
  return { poradi: i + 1, klub: i + 1 === misto ? my : 'Soupeř ' + 'ABCDEFGHIJKLMNOP'[i], z: v + r + p, v, r, p, skore: (40 - 2 * i) + ':' + (12 + 2 * i), body: 3 * v + r };
});
const studioTabulkyUkazka = { A: studioTabulkaUkazka('FK Agro Vnorovy', 4, 14), B: studioTabulkaUkazka('FK Agro Vnorovy B', 1, 10), dorost: studioTabulkaUkazka('FK Agro Vnorovy', 6, 13) };
const studioDilUkazky = (klic, id) => { const d = studioDilyUkazka.find((x) => x[klic] === id); if (!d) throw new Error('Díl už v plánu není.'); return d; };
const studioNajdi = (id) => { const x = studioUkazka.find((y) => y.id === id); if (!x) throw new Error('Položka už není.'); return x; };
const studioVlastniUkazka = []; // zápasy mimo rozlosování (motor: studioZapas)
const studioZapasyUkazka = () => fotbalUkazka.zapasy.concat(studioDnes).map((z) => {
  const t = fotbalUkazka.tymy.find((x) => x.klic === z.tym), d = fotbalUkazka.detaily[z.id];
  return Object.assign({ id: z.id, tym: z.tym, nazevTymu: t.nazev, soutez: t.soutez, kolo: 10, zacatek: z.zacatek, domaci: z.domaci, hoste: z.hoste, doma: z.doma, misto: z.misto, vysledek: z.vysledek, stav: z.stav },
    d ? { polocas: d.polocas, goly: d.goly.map((g) => ({ min: g.min, hrac: g.hrac.split(' ').reverse().join(' '), nase: (g.strana === 'domaci') === z.doma, pozn: g.pozn })) } : null);
}).concat(kopie(studioVlastniUkazka)).sort((a, b) => Date.parse(a.zacatek) - Date.parse(b.zacatek));
// skupiny lidí k označení (motor: REELY/skupiny.json) – jen vymyšlená jména, skutečná jsou jen na Michalově Disku
const skupinyUkazka = [{ id: 'sk_ukazka0001', nazev: 'Dorost – hráči', ucty: ['hrac_ukazka1', 'hrac_ukazka2', 'hrac_ukazka3'], barva: 'zelena' },
  { id: 'sk_ukazka0002', nazev: 'Trenéři', ucty: ['trener_ukazka'], barva: 'modra' }];
// jména u účtů (motor: skupiny.json → jmena, 22. 11.) – vymyšlená; hrac_ukazka3 schválně bez jména (čip jen @účet)
const jmenaUkazka = { hrac_ukazka1: 'Ondra Vymyšlený', hrac_ukazka2: 'Šimon Ukázkový', trener_ukazka: 'Trenér Příkladný', fanousek_ukazka: 'Fanda Bez Skupiny' };
// lidé bez účtu (motor: skupiny.json → bezUctu, 22. 11.) – vymyšlení hráči, účet se doplní v adresáři
const bezUctuUkazka = [{ id: 'bu_ukazka01', jmeno: 'Adam Nevyplněný', skupiny: ['sk_ukazka0001'] }, { id: 'bu_ukazka02', jmeno: 'Bořek Bezúčtový', skupiny: ['sk_ukazka0001'] },
  { id: 'bu_ukazka03', jmeno: 'Cyril Zatímní', skupiny: [] }];
const skupinyVse = () => kopie({ skupiny: skupinyUkazka, jmena: jmenaUkazka, bezUctu: bezUctuUkazka });
/** Změna jmen jako motor (SKUPINY_.ulozJmena): null / prázdné = smazat, jméno jeden řádek nejvýš 40 znaků. */
function ulozJmenaUkazky(zmeny) {
  if (!zmeny || typeof zmeny !== 'object' || Array.isArray(zmeny)) throw new Error('Chybí jména.');
  const nova = Object.assign({}, jmenaUkazka);
  Object.keys(zmeny).forEach((k) => {
    const u = String(k).trim().replace(/^@/, '');
    if (!/^[a-z0-9._]{1,30}$/i.test(u)) throw new Error('Neplatné jméno účtu na Instagramu: ' + u);
    const j = String(zmeny[k] == null ? '' : zmeny[k]).replace(/\s+/g, ' ').trim();
    if (j.length > 40) throw new Error('Jméno u @' + u.toLowerCase() + ' je nejvýš 40 znaků.');
    if (j) nova[u.toLowerCase()] = j; else delete nova[u.toLowerCase()];
  });
  Object.keys(jmenaUkazka).forEach((k) => delete jmenaUkazka[k]);
  Object.assign(jmenaUkazka, nova);
}
/** Uložení skupiny jako motor (SKUPINY_.uloz): nová / přejmenování / členové, jména bez @ malými, nejvýš 50 a 30 skupin. */
function ulozSkupinuUkazky(d) {
  const nazev = d.nazev == null ? null : String(d.nazev).replace(/\s+/g, ' ').trim();
  let s = d.id ? skupinyUkazka.find((x) => x.id === d.id) : null;
  const nova = !s;
  if (nova && skupinyUkazka.length >= 30) throw new Error('Skupin může být nejvýš 30.');
  if (nova || nazev != null) {
    if (!nazev) throw new Error('Napiš název skupiny.');
    if (skupinyUkazka.some((x) => x !== s && x.nazev.toLowerCase() === nazev.toLowerCase())) throw new Error('Skupina „' + nazev + '“ už je.');
  }
  if (nova) { s = { id: d.id || 'sk_' + Date.now().toString(36), nazev, ucty: [], barva: d.barva || 'fialova' }; skupinyUkazka.push(s); } else if (nazev) s.nazev = nazev;
  if (d.ucty != null) {
    const ucty = [];
    (Array.isArray(d.ucty) ? d.ucty : String(d.ucty).split(/[\s,;]+/)).map((u) => String(u).trim().replace(/^@/, '')).filter(Boolean).forEach((u) => {
      if (!/^[a-z0-9._]{1,30}$/i.test(u)) throw new Error('Neplatné jméno účtu na Instagramu: ' + u);
      if (ucty.indexOf(u.toLowerCase()) < 0) ucty.push(u.toLowerCase());
    });
    if (ucty.length > 50) throw new Error('Ve skupině může být nejvýš 50 účtů.');
    s.ucty = ucty;
  }
  if (d.jmena != null) ulozJmenaUkazky(d.jmena);
  return { skupiny: kopie(skupinyUkazka), skupina: kopie(s), jmena: kopie(jmenaUkazka), bezUctu: kopie(bezUctuUkazka) };
}
/** Reel, jak ho vrací motor: s úpravou popisku a návrhy od Clauda. */
const reelUkazky = (r) => {
  const u = reelyUpravy[r.id], n = reelyNavrhy[r.id];
  return Object.assign({}, r, u ? { popisek: u, upraveno: true, puvodni: r.popisek } : {}, n ? { navrhy: kopie(n) } : {});
};
/** Průběh zveřejňování jako akce igStav motoru (spouštěč „běžel“ před 4 minutami). */
const igUkazka = () => kopie({ ted: Date.now(), spoustec: Date.now() - 4 * 60e3, reely: reelyPlan, plakaty: plakatyUkazka.plan, pribehy: pribehyPlan,
  zverejneno: reelyZverejneno, popiskyPlanu: reelyPopisky });
// Plakáty v ukázce: výchozí nastavení, bez ručních úprav, k nejbližšímu víkendu už popisek „od Clauda“ (vymyšlený),
// Instagram propojený na ukázkový účet; obrázky se jen „nahrají“ (v paměti zůstane, že jsou).
const plakatVikendUkazky = iso(pridejDny(dnes, denTydne === 0 ? -1 : 6 - denTydne));
const plakatyUkazka = { nastaveni: {}, kola: {}, plan: {}, obrazky: {}, popisky: { [plakatVikendUkazky]: {
  text: 'Víkend ve Vnorovech! ⚽\n\nV neděli hraje doma béčko i dorost – přijďte fandit, ať je Agro Aréna plná. 💪\n\n#fkagrovnorovy #fotbal',
  zdroj: 'claude', kdy: ted - 5 * H, styl: '', pozadano: 0, cekaNaClauda: false } } };
let upozorneniUkazka = { zapnuto: false, tema: '' };

/** Váha v ukázce: občasné ranní vážení za poslední měsíc (vymyšlené hodnoty). */
let vahaUkazka = [[-33, 81.3], [-26, 81.0], [-19, 80.7], [-12, 80.9], [-6, 80.5], [-1, 80.2]].map((x) => ({ kdy: den(x[0], 6, 40 + x[0] % 7), kg: x[1] }));
// odškrtnuté doplňky (v aplikaci ZDRAVI/DOPLNKY.json na Disku): včera všechno kromě hořčíku
const doplnkyUkazka = { [iso(den(-1))]: { multivitamin: true, kreatin: true, omega3: true } };
// pití a jídlo (v aplikaci ZDRAVI/PITI_JIDLO.json; diktované zapisuje Claude) – posledních pár dní, ať jsou ve sloupcích týdne
// voda i bílkoviny (vymyšlená jídla); včerejšek zhodnotil Claude. Dnes jídla ve všech stavech (16. 10.): z diktátu, odhad
// aplikace (Claude zkontroluje), ✓ Claude s rozpadem a ❓ Claude se ptá (odpověď = akce jidloOdpoved níž)
const pitiUkazka = { [iso(den(0))]: { piti: [{ id: 'p1', kdy: den(0, 8), ml: 250 }, { id: 'c-1', kdy: den(0, 10), ml: 500, claude: true }],
  jidlo: [{ id: 'c-2', kdy: den(0, 7.5), co: 'Tvaroh s ovocem', bilkoviny: 28, kcal: 300, claude: true, poznamka: 'tvaroh 250 g ~28 g, ovoce ~100 g' },
    { id: 'j-u10', kdy: den(0, 9.5), co: 'Banán a rohlík', bilkoviny: 5, kcal: 230, odhad: 'mistni' },
    { id: 'j-u11', kdy: den(0, 11), co: 'Kuskus s cizrnou', bilkoviny: 22, kcal: 520, odhad: 'claude', poznamka: 'kuskus ~200 g ~8 g, cizrna ~120 g ~10 g, olej ~10 g',
      otazka: { text: 'Kolik toho bylo – půl boxu, nebo celý?', moznosti: ['půl boxu', 'celý box', 'talíř'], kdy: den(0, 11.5) } }] },
  [iso(den(-1))]: { piti: [{ id: 'p0', kdy: den(-1, 9), ml: 1750 }], jidlo: [{ id: 'j-u1', kdy: den(-1, 12.5), co: 'Kuřecí prsa s rýží', bilkoviny: 52, kcal: 640,
      odhad: 'claude', poznamka: 'kuřecí prsa ~200 g ~47 g, rýže ~200 g ~5 g' },
    { id: 'j-u2', kdy: den(-1, 19), co: '3 vejce a chleba', bilkoviny: 27, kcal: 480, odhad: 'claude', poznamka: '3 vejce ~19 g, 2 krajíce chleba ~8 g' }],
    hodnoceni: { znamka: 'B', text: 'Bílkovin 79 g ze 130 – oběd dobrý, k večeři přidej tvaroh nebo kuře. Vody 1,75 l, zkus aspoň 2,5 l.', kdy: den(-1, 21.75) } },
  [iso(den(-2))]: { piti: [{ id: 'p-u2', kdy: den(-2, 10), ml: 2250 }], jidlo: [{ id: 'j-u5', kdy: den(-2, 8), co: 'Vločky s mlékem', bilkoviny: 15, kcal: 380 },
    { id: 'j-u3', kdy: den(-2, 13), co: 'Guláš s knedlíkem', bilkoviny: 46, kcal: 920 }, { id: 'j-u4', kdy: den(-2, 20), co: 'Skyr a banán', bilkoviny: 16, kcal: 190 }] },
  [iso(den(-3))]: { piti: [{ id: 'p-u3', kdy: den(-3, 10), ml: 2750 }], jidlo: [{ id: 'j-u8', kdy: den(-3, 8), co: 'Míchaná vejce a rohlík', bilkoviny: 22, kcal: 420 },
    { id: 'j-u6', kdy: den(-3, 13), co: 'Losos s bramborem', bilkoviny: 38, kcal: 560 }, { id: 'j-u9', kdy: den(-3, 16), co: 'Proteinová tyčinka', bilkoviny: 20, kcal: 200 },
    { id: 'j-u7', kdy: den(-3, 19), co: 'Tvaroh s ořechy', bilkoviny: 35, kcal: 420 }] } };

// jídla a recepty, které se Claude „naučil“ (ve skutečnosti ZDRAVI/JIDLA_MICHAL.json jen na Disku) – vymyšlené: místní odhad
// je bere přednostně („¾ boxu kuskusu s cizrnou“, „ranní kaše“)
const JIDLA_UKAZKA = { polozky: [
  { id: 'box_obed', nazev: 'Box na oběd', typ: 'nadoba', vzory: ['box', 'obědový box'], ml: 800, pozn: 'ukázka' },
  { id: 'kuskus_cizrna', nazev: 'Kuskus s cizrnou', vzory: ['kuskus s cizrnou', 'cizrnový kuskus'], jednotka: 'box', nadoba: 'box_obed', porce: 0.5, g: 320,
    bilkoviny: 22, kcal: 520, pozn: 'ukázka: ½ boxu' },
  { id: 'ranni_kase', nazev: 'Ovesná kaše s proteinem a borůvkami', vzory: ['ranní kaše', 'proteinová kaše s borůvkami'], jednotka: 'miska', g: 350,
    bilkoviny: 32, kcal: 480, pozn: 'ukázka' }] };

/** Auto v ukázce: vymyšlené auto, tankování zhruba každé dva týdny s kolísající cenou nafty, pár výdajů (nic skutečného). */
const autoUkazka = (() => {
  const t = [], n = [];
  let km = 20000;
  for (let i = 0; i < 24; i++) {
    const kdy = pulnoc(den(-350 + i * 14));
    const cena = Math.round((33 + 6 * Math.sin(i / 3.2) + (i > 10 && i < 15 ? 7 : 0)) * 10) / 10;
    const litry = 34 + (i * 7) % 11;
    km += 640 + (i * 53) % 220;
    t.push({ list: 'tankovani', radek: i + 2, datum: kdy, datumText: '', polozka: 'Tankování', kategorie: 'Palivo', castka: Math.round(litry * cena),
      km: i % 5 === 3 ? null : km, kdo: 'M', poznamka: i % 4 === 1 ? 'Pumpa u dálnice' : 'Pumpa ve městě', cenaLitr: cena, litry });
  }
  const vydaj = (posun, kategorie, castka, polozka, kdo) => n.push({ list: 'naklady', radek: n.length + 2, datum: pulnoc(den(posun)), datumText: '', polozka: polozka || '',
    kategorie, castka, km: null, kdo: kdo || 'M', poznamka: '' });
  n.push({ list: 'naklady', radek: 2, datum: pulnoc(den(-365)), datumText: '', polozka: '', kategorie: 'Koupě auta', castka: 420000, km: 19500, kdo: '', poznamka: 'Ukázkové auto' });
  vydaj(-364, 'Pojištění', 9800, '', 'M');
  vydaj(-300, 'Myčka', 150, 'Myčka');
  vydaj(-210, 'Nákup doplňků', 189, 'Směs do ostřikovačů');
  vydaj(-150, 'Servis', 4200, 'Výměna oleje', 'K');
  vydaj(-90, 'Myčka', 180, 'Myčka');
  vydaj(-20, 'Parkování', 60, 'Parkování centrum');
  return { nastaveno: true, nazev: 'Ukázkové auto - Rodina', odkaz: '', tankovani: t, naklady: n,
    kategorie: ['Servis', 'Servis - PNEU', 'STK', 'Pojištění', 'Dálniční známka', 'Parkování', 'Myčka', 'Nákup doplňků', 'Doplňková výbava'],
    platili: { Michal: 210000, Katka: 240000 }, ted,
    // Co řešit: zima teď, přezutí naplánované v kalendáři (motor: AUTO_.pripominky s termíny z kalendáře a odloženími)
    pripominky: [{ id: 'zima', klic: 'zima-ukazka', nazev: 'Připravit auto na zimu', text: 'Zimní směs do ostřikovačů, nové stěrače, kontrola baterie a nemrznoucí kapaliny.',
      od: pulnoc(den(-10)), do: pulnoc(den(30)), stav: 'ted', hotovo: false },
    { id: 'pneu-zimni', klic: 'pneu-zimni-ukazka', nazev: 'Přezout na zimní pneumatiky', text: 'Objednej pneuservis.', od: pulnoc(den(-3)), do: pulnoc(den(30)),
      stav: 'naplanovano', stavPak: 'ted', hotovo: false, plan: { kdy: den(4, 8), nazev: 'Přezutí – pneuservis' } }],
    odlozene: [] };
})();

/** Zdraví v ukázce: 30 dní připravenosti, spánku a zátěže; zápas v sobotu, trénink út a čt (sedí s kalendářem), posilovna v pondělí. */
function zdraviUkazka() {
  const nahoda = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  const dnyZ = [], treninky = [];
  for (let i = 29; i >= 0; i--) {
    const t = pridejDny(dnes, -i);
    const dt = new Date(t).getDay();
    const zapas = dt === 6, trenink = dt === 2 || dt === 4, posilovna = dt === 1;
    const skore = Math.max(18, Math.min(96, Math.round(42 + nahoda(i, 1) * 50 - (dt === 0 ? 14 : 0))));
    const spanek = Math.round((6.5 + nahoda(i, 2) * 1.9) * 60) * 6e4;
    const konec = t + (6 * 60 + 5) * 6e4, bdeni = Math.round((12 + nahoda(i, 5) * 20)) * 6e4;
    const zatez = +(4 + nahoda(i, 3) * 4 + (zapas ? 9 : trenink ? 6 : posilovna ? 3 : 0)).toFixed(1);
    const kroky = Math.round(6500 + nahoda(i, 6) * 5000 + (zapas || trenink ? 3500 : 0));
    dnyZ.push({ den: iso(t),
      whoop: {
        pripravenost: { skore, hrv: Math.round(58 + skore * 0.32 + nahoda(i, 4) * 8), klidovyTep: Math.round(57 - skore * 0.08), spo2: 96.4, teplota: 33.8, kalibrace: false },
        spanek: { start: konec - spanek - bdeni, konec, celkem: spanek, hluboky: Math.round(spanek * 0.21), rem: Math.round(spanek * 0.24), lehky: Math.round(spanek * 0.55),
          bdeni, probuzeni: Math.round(5 + nahoda(i, 7) * 8), vykon: Math.round(78 + nahoda(i, 8) * 20), konzistence: 80, efektivita: 93.5, dech: 15.1, potreba: 8 * H },
        zatez: { probiha: i === 0, kroky, zatez: i === 0 ? 6.2 : zatez, kcal: Math.round(2100 + zatez * 80), tepPrumer: 68, tepMax: zapas ? 189 : 150 }
      },
      apple: { kroky: i === 0 ? Math.round(kroky * 0.45) : kroky, energie: Math.round(380 + zatez * 32), cviceni: Math.round(18 + zatez * 3.5), stani: 11,
        vzdalenost: +(kroky * 0.00076).toFixed(2), klidovyTep: Math.round(58 - skore * 0.08), vo2max: i === 6 ? 42.3 : undefined }
    });
    const pridej = (sport, hod, min, delkaMin, z, tep, tepMax) => {
      const start = t + (hod * 60 + min) * 6e4;
      if (start > Date.now()) return;
      treninky.push({ id: 'w' + i + sport, den: iso(t), start, konec: start + delkaMin * 6e4, sport, zatez: z, tepPrumer: tep, tepMax,
        kcal: Math.round(z * 62), vzdalenost: sport === 'soccer' ? Math.round(6000 + nahoda(i, 9) * 4000) : null,
        zony: sport === 'soccer' ? [4, 12, 22, 28, 22, 8] : [6, 20, 24, 8, 2, 0] });
    };
    if (zapas) pridej('soccer', 10, 15, 105, +(15 + nahoda(i, 10) * 2).toFixed(1), 154, 191);
    if (trenink) pridej('soccer', 17, 0, 90, +(11 + nahoda(i, 11) * 2).toFixed(1), 138, 178);
    if (posilovna) pridej('weightlifting', 19, 0, 60, 7.8, 112, 151);
  }
  // týdenní shrnutí od Clauda za minulý týden (vymyšlený text – ve skutečnosti ho píše Claude v neděli večer)
  const nedele = pridejDny(dnes, -((new Date(dnes).getDay() + 7) % 7 || 7));
  const tydenni = { tyden: 'ukazka', od: iso(pridejDny(nedele, -6)), do: iso(nedele), kdy: nedele + 19 * H, odeslano: true,
    text: 'Solidní týden – **bílkoviny** jsi měl u cíle ve třech dnech ze sedmi, voda kolem 2 litrů.\n\n- Doplňky: večerní hořčík chyběl dvakrát.\n' +
      '- Spánek se proti minulému týdnu prodloužil o čtvrt hodiny.\n- Na příští týden: k večeři přidej tvaroh nebo kuře.' };
  return { vytvoreno: Date.now(), dny: dnyZ, treninky: treninky.sort((a, b) => b.start - a.start), vaha: kopie(vahaUkazka), doplnky: kopie(doplnkyUkazka),
    pitiJidlo: kopie(pitiUkazka), tydenni, jidlaMichal: kopie(JIDLA_UKAZKA),
    whoop: { nastaveno: true, propojeno: true, sync: { kdy: Date.now() - 12 * 6e4, chyba: '' } }, apple: { kdy: Date.now() - 3 * H },
    // obecný ukázkový režim doplňků (skutečný je jen v ZDRAVI_REZIM.json na Disku); hlavni = počítají se do plnění
    rezim: { kofeinDo: '14:00', treninkDny: [2, 4], zapasTymy: ['dorost'], hlavni: ['multivitamin', 'kreatin', 'omega3', 'horcik'], polozky: [
      { id: 'multivitamin', nazev: 'Multivitamin', davka: '1 tbl po snídani', kdy: 'rano' },
      { id: 'kreatin', nazev: 'Kreatin', davka: '5 g ke snídani', kdy: 'rano' },
      { id: 'omega3', nazev: 'Omega-3', davka: '2 tob k jídlu', kdy: 'obed' },
      { id: 'vitaminc', nazev: 'Vitamin C', davka: '1 tbl odpoledne', kdy: 'obed' }, // vedlejší – ukazuje se, nepočítá se
      { id: 'protein', nazev: 'Protein', davka: 'po zátěži', kdy: 'po', jen: 'zatez' },
      { id: 'elektrolyty', nazev: 'Elektrolyty', davka: 'během zápasu', kdy: 'zapas', jen: 'zapas' },
      { id: 'horcik', nazev: 'Hořčík', davka: '1 kps večer', kdy: 'vecer' }] } };
}

function najdiPolozku(id) {
  if (smazanePolozky[id]) { const x = smazanePolozky[id]; delete smazanePolozky[id]; schranka[x.sk].unshift(x.p); }
  for (const sk of ['nove', 'ceka', 'hotovo']) {
    const p = schranka[sk].find((x) => x.id === id);
    if (p) return { p, sk };
  }
  throw new Error('Položka nenalezena.');
}

// Knihovna (CLAUDE_SCHRANKA/KNIHOVNA přes motor): vymyšlené filmy, seriál a knižní série jen pro ukázku – žádné skutečné
// hodnocení ani tituly; rešerše o modré obloze je obecně známá fyzika. Čekající požadavek ukazuje „Claude připravuje…“.
const isoCas = (t) => new Date(t).toISOString();
const knihovnaUkazka = {
  karty: [
    { id: 'film-expedice-polarka', druh: 'film', nazev: 'Expedice Polárka', original: 'Expedice Polárka', rok: 2021,
      tvurci: [{ role: 'režie', jmena: ['Eva Ukázková'] }, { role: 'hrají', jmena: ['Jan Vymyšlený', 'Petra Testová', 'Ota Příkladný'] }],
      zanry: ['dobrodružný', 'rodinný'], delka: '104 min', zeme: 'Česko', obrazek: null,
      hodnoceni: [{ zdroj: 'ČSFD', hodnota: '78 %' }, { zdroj: 'IMDb', hodnota: '7,1/10' }],
      kratce: 'Tři sourozenci se vydají za dědečkem na polární stanici a cestou zjistí, že mapa, kterou dostali, vede jinam. (vymyšlený film pro ukázku)',
      obsah: 'Na začátku zimních prázdnin dostanou tři sourozenci starou mapu a dopis od dědečka, který léta pracuje na polární stanici. Vydají se za ním – vlakem, lodí a nakonec na saních.\n\nCesta je víc o tom, jak spolu vyjít, než o mrazu. Konec neprozradíme.',
      proc: 'Pohodový film na neděli s rodinou – krásné záběry ledu, žádné násilí, děti od osmi let. Hodina a tři čtvrtě.',
      zajimavosti: ['Scény na ledu se natáčely ve studiu s umělým sněhem.', 'Psí spřežení vedl skutečný musher.', 'Hudbu nahrál dětský sbor.'],
      oceneni: ['Cena diváků na festivalu dětských filmů (ukázka)'],
      kdeSledovat: { text: 'V ukázce nikde – u skutečných filmů tu Claude napíše streamovací službu, dabing nebo titulky.', overeno: iso(ted) },
      souvisi: [{ id: 'reserse-proc-je-obloha-modra', proc: 'polární záře a barvy oblohy' }],
      stitky: ['zima', 'rodina'], odkazy: [], zdroje: [], pripraveno: isoCas(ted - 30 * H),
      herci: [
        { jmeno: 'Jan Vymyšlený', postava: 'dědeček Arnošt', o: 'Ukázkový herec – u skutečného filmu tu bude, odkud ho znáš a jak se na roli připravoval. Pro roli se naučil řídit psí spřežení.' },
        { jmeno: 'Petra Testová', postava: 'Bára, nejstarší sestra', o: 'Ve filmu debutuje; na konkurz přišla s kamarádkou a roli dostala ona.' },
        { jmeno: 'Ota Příkladný', postava: 'Kuba, prostřední bratr', o: 'Dětský herec z divadelního kroužku – většinu scén na ledu si zahrál sám.' },
        { jmeno: 'Lenka Vzorová', postava: 'kapitánka lodi', o: 'Vedlejší role, ale diváci si ji zamilovali – v pokračování má dostat víc prostoru.' }],
      lide: [{ jmeno: 'Eva Ukázková', role: 'režie a scénář', o: 'Druhý celovečerní film; scénář psala podle vlastních dětských zážitků z hor.' },
        { jmeno: 'Marek Hudební', role: 'hudba', o: 'Hudbu nahrál s dětským sborem a malým smyčcovým souborem.' }],
      fakta: [{ co: 'Rozpočet', hodnota: '38 mil. Kč' }, { co: 'Natáčecích dní', hodnota: '46' }, { co: 'Diváků v kinech', hodnota: '412 000' }, { co: 'Psů ve spřežení', hodnota: '8' }],
      sekce: [
        { id: 'vznik', nadpis: 'Jak film vznikal', odstavce: ['Ukázkový text sekce – u skutečného filmu tu Claude vlastními slovy popíše, jak film vznikal: odkud přišel nápad, jak dlouho se psal scénář a co bylo při natáčení nejtěžší.', 'Scény na ledu se točily ve studiu s umělým sněhem, záběry krajiny na severu Norska během dvou týdnů.'], body: ['natáčení: zima 2020', 'studio: 3 týdny', 'exteriéry: 2 týdny'] },
        { id: 'hudba', nadpis: 'Hudba a zvuk', odstavce: ['Hlavní motiv zpívá dětský sbor; vítr a praskání ledu se nahrávaly zvlášť na skutečném jezeře.'] },
        { id: 'svet', nadpis: 'Svět příběhu', odstavce: ['Polární stanice ve filmu je vymyšlená, ale vychází ze skutečných výzkumných stanic – malé buňky, generátor, meteorologické přístroje a hodně trpělivosti.'] }],
      citaty: [{ text: 'Mapa nelže, jen ukazuje jinou cestu.', kdo: 'dědeček Arnošt' }, { text: 'Kdo se bojí zimy, ten nikdy neviděl polárku.', kdo: 'Bára' }],
      podobne: [{ nazev: 'Maják', rok: 2019, proc: 'Když tě baví tajemství a drsná příroda – seriál ze stejné ukázky.', id: 'serial-majak' },
        { nazev: 'Ledová cesta', rok: 2018, proc: 'Vymyšlený tip – další rodinné dobrodružství na severu.' },
        { nazev: 'Vlak do Laponska', rok: 2022, proc: 'Vymyšlený tip – cesta přes celou Skandinávii vlakem.' }] },
    { id: 'serial-majak', druh: 'serial', nazev: 'Maják', rok: 2019, roky: '2019–2022',
      tvurci: [{ role: 'tvůrce', jmena: ['Tomáš Smyšlený'] }, { role: 'hrají', jmena: ['Lucie Ukázková', 'Karel Vzorový'] }],
      zanry: ['mysteriózní', 'drama'], delka: '3 řady · 18 dílů po 50 min', zeme: 'Česko', obrazek: null,
      hodnoceni: [{ zdroj: 'ČSFD', hodnota: '84 %' }],
      kratce: 'Nová správkyně majáku na ostrově zjistí, že se ve vsi něco tají. (vymyšlený seriál pro ukázku)',
      obsah: 'Lucie přijme práci správkyně starého majáku na malém ostrově. Místní jsou milí, ale o jedné bouřlivé noci před dvaceti lety nikdo nechce mluvit.',
      proc: 'Pomalé, atmosférické, každá řada uzavírá jeden příběh. Ideální na zimní večery.',
      zajimavosti: ['Každá řada se odehrává v jiném ročním období.', 'Maják ve skutečnosti stojí ve studiu.'],
      serie: { nazev: 'Maják', poradi: 'Řady sledovat popořadě – druhá navazuje na konec první.',
        dily: [{ nazev: '1. řada', rok: 2019, delka: '300 min', pozn: '6 dílů' }, { nazev: '2. řada', rok: 2021, delka: '300 min', pozn: '6 dílů' },
          { nazev: '3. řada', rok: 2022, delka: '300 min', pozn: '6 dílů' }] },
      kdeSledovat: { text: 'Ukázka – u skutečného seriálu tu bude, kde ho teď v Česku sledovat.', overeno: iso(ted) },
      stitky: ['ostrov'], pripraveno: isoCas(ted - 5 * 24 * H),
      herci: [{ jmeno: 'Lucie Ukázková', postava: 'Lucie, správkyně majáku', o: 'Ukázková herečka – roli si vybrala kvůli natáčení u moře.' },
        { jmeno: 'Karel Vzorový', postava: 'rybář Vojta', o: 'Ve všech třech řadách; mluví málo, ale ví nejvíc.' }],
      fakta: [{ co: 'Řad', hodnota: '3' }, { co: 'Dílů', hodnota: '18' }, { co: 'Délka dílu', hodnota: '50 min' }],
      sekce: [{ id: 'atmosfera', nadpis: 'Proč má takovou atmosféru', odstavce: ['Ukázka – každá řada se odehrává v jiném ročním období a má vlastní barvu obrazu: podzimní šeď, zimní modrá a letní světlo.'] }],
      podobne: [{ nazev: 'Expedice Polárka', rok: 2021, proc: 'Rodinná výprava na sever ze stejné ukázky.', id: 'film-expedice-polarka' }] },
    { id: 'kniha-kroniky-udoli', druh: 'kniha', nazev: 'Kroniky Údolí', rok: 2015, roky: '2015–2020',
      tvurci: [{ role: 'autor', jmena: ['Marta Vymyšlená'] }, { role: 'ilustrace', jmena: ['Petr Kreslený'] }],
      zanry: ['fantasy', 'pro mládež'], stran: 320, obrazek: null,
      hodnoceni: [{ zdroj: 'Databáze knih', hodnota: '86 %' }],
      kratce: 'Chlapec z horské vesnice se stane učněm strážců Údolí. (vymyšlená série pro ukázku)',
      obsah: 'Dvanáctiletý Matěj se nedostane do kovářského učení, o které stál – místo toho si ho vybere tichý strážce hranic Údolí. Učí se stopovat, střílet z luku a hlavně trpělivosti.',
      proc: 'Čtivé, dobrodružné, kapitoly tak akorát na večer. Od 10 let, baví i dospělé.',
      zajimavosti: ['Autorka psala první díl pro svého syna.', 'Mapa Údolí je na předsádce každého dílu.'],
      serie: { nazev: 'Kroniky Údolí', poradi: 'Číst popořadě – díly na sebe přímo navazují.',
        dily: [{ nazev: 'Učeň strážců', rok: 2015 }, { nazev: 'Most přes Bystrou', rok: 2016 }, { nazev: 'Zimní hlídka', rok: 2018 }, { nazev: 'Návrat do Údolí', rok: 2020 }] },
      kdeSledovat: { text: 'Ukázka – u skutečné knihy tu bude, kde ji půjčit nebo koupit (i e-kniha a audiokniha).', overeno: iso(ted) },
      stitky: ['fantasy'], pripraveno: isoCas(ted - 2 * 24 * H),
      lide: [{ jmeno: 'Marta Vymyšlená', role: 'autorka', o: 'Ukázková autorka – první díl psala večer pro syna, nakladatel ho vydal až po letech.' },
        { jmeno: 'Petr Kreslený', role: 'ilustrace', o: 'Nakreslil mapu Údolí a obálky všech dílů.' }],
      postavy: [{ jmeno: 'Matěj', o: 'Dvanáctiletý učeň strážců, tvrdohlavý a zvědavý.' }, { jmeno: 'Strážce Hron', o: 'Tichý učitel, který víc ukazuje, než mluví.' },
        { jmeno: 'Alena', o: 'Matějova kamarádka z kovárny – nejlepší lučištnice ve vsi.' }, { jmeno: 'Rytíř Bořek', o: 'Velitel hradu, který strážcům moc nevěří.' }],
      fakta: [{ co: 'Dílů', hodnota: '4' }, { co: 'Stran 1. dílu', hodnota: '320' }, { co: 'Věk čtenáře', hodnota: 'od 10 let' }, { co: 'Prodaných výtisků', hodnota: '120 000' }],
      sekce: [{ id: 'svet', nadpis: 'Svět Údolí', odstavce: ['Ukázka – Údolí je malé království mezi horami; strážci hlídají průsmyky a nosí zprávy. Bez magie, o to víc stopování a lukostřelby.'] },
        { id: 'autorka', nadpis: 'Autorka a jak psala', odstavce: ['Ukázkový text – u skutečné knihy tu bude, kdo je autor, jak kniha vznikla a jak ji přijali čtenáři.'] }],
      citaty: [{ text: 'Strážce nevyhrává silou, ale trpělivostí.', kdo: 'Strážce Hron' }],
      podobne: [{ nazev: 'Lesní hlídka', rok: 2012, proc: 'Vymyšlený tip – další dobrodružství pro mladé čtenáře.' }, { nazev: 'Ukázková kniha o vesmíru', proc: 'Čeká ve frontě u Clauda (ukázka stavu „připravuje“).' }] }
  ],
  reserse: [{ id: 'reserse-proc-je-obloha-modra', nazev: 'Proč je obloha modrá', kratce: 'Molekuly vzduchu rozptylují modré světlo mnohem víc než červené – proto modrá přichází ze všech stran oblohy.',
    stitky: ['fyzika', 'příroda'], pripraveno: isoCas(ted - 3 * H) },
    // Rešerše AI (záložka od 25. 10.): vymyšlené tipy z odkazů a AI tipy dne ve dvou týdnech
    { id: 'reserse-tip-ukazkovy-plugin', nazev: 'Ukázkový plugin na přehled úloh', kratce: '✅ Zkusit – oficiální, zdarma, ušetří ruční přepisování úkolů (vymyšlená ukázka).',
      stitky: ['tip', 'AI', 'claude-code'], pripraveno: isoCas(ted - 5 * H) },
    { id: 'reserse-ai-tipy-ukazka-1', nazev: 'AI tipy z X – ukázka', kratce: '🧩 Vzít kousek – ze tří tipů se hodí jen třetí: kratší zadání pro agenty (vymyšlená ukázka).',
      stitky: ['AI tipy', 'X'], pripraveno: isoCas(ted - 27 * H) },
    { id: 'reserse-tip-ukazkovy-reel', nazev: 'Reel „10 skrytých funkcí“', kratce: '❌ Ne – reklama na placený kurz, funkce v ní nejsou (vymyšlená ukázka).',
      stitky: ['tip', 'AI'], pripraveno: isoCas(ted - 50 * H) },
    { id: 'reserse-ai-tipy-ukazka-2', nazev: 'AI tipy z X – starší ukázka', kratce: '⏸ Později – zajímavé, ale až bude čas na úklid skillů (vymyšlená ukázka).',
      stitky: ['AI tipy', 'X'], pripraveno: isoCas(ted - 9 * 24 * H) }],
  moje: { 'film-expedice-polarka': { stav: 'hotovo', hodnoceni: 4, poznamka: 'Pěkné na neděli s rodinou.' }, 'kniha-kroniky-udoli': { stav: 'rozpracovane' } },
  pozadavky: [{ id: 'p-' + iso(ted).replace(/-/g, '') + '-0930-uk', druh: 'kniha', text: 'Ukázková kniha o vesmíru', kdy: isoCas(ted - 0.4 * H) }],
  chybne: []
};
const reserseUkazka = {
  'reserse-proc-je-obloha-modra': {
    id: 'reserse-proc-je-obloha-modra', nazev: 'Proč je obloha modrá', otazka: 'Proč je obloha přes den modrá a při západu slunce do červena?',
    kratce: 'Sluneční světlo je směs všech barev. Molekuly vzduchu rozptylují krátké vlnové délky (modrou) mnohem víc než dlouhé (červenou), takže modré světlo k nám přichází ze všech stran oblohy.\n\nPři západu slunce jde světlo k očím delší cestou atmosférou – modrá se cestou rozptýlí pryč a zbude oranžová a červená.',
    sekce: [
      { nadpis: 'Bílé světlo je směs barev', odstavce: ['Když světlo projde hranolem, rozloží se na duhu. Každá barva má jinou vlnovou délku – fialová a modrá krátkou, červená dlouhou.'] },
      { nadpis: 'Rayleighův rozptyl', odstavce: ['Molekuly dusíku a kyslíku jsou mnohem menší než vlnová délka světla. Na takových částicích roste rozptyl se čtvrtou mocninou kratší vlnové délky.'],
        body: ['modrá (kolem 450 nm) se rozptýlí zhruba 6× víc než červená (kolem 700 nm)', 'rozptýlené světlo přichází ze všech směrů – celá obloha svítí modře'] },
      { nadpis: 'Proč ne fialová?', odstavce: ['Fialová se rozptyluje ještě víc, ale Slunce jí vyzařuje méně, část se pohltí vysoko v atmosféře a naše oči jsou na ni málo citlivé.'] },
      { nadpis: 'Západy slunce a mraky', odstavce: ['Nízko nad obzorem jde světlo atmosférou mnohokrát delší cestou, takže modrá „dojde“ a zbude teplá barva. Mraky jsou bílé, protože kapky vody jsou velké a rozptylují všechny barvy stejně.'] }
    ],
    pojmy: [{ pojem: 'Vlnová délka', vysvetleni: 'Vzdálenost mezi dvěma vrcholy vlny; u viditelného světla zhruba 400–700 nanometrů.' },
      { pojem: 'Rayleighův rozptyl', vysvetleni: 'Rozptyl světla na částicích mnohem menších, než je vlnová délka – silně závisí na barvě.' },
      { pojem: 'Mieův rozptyl', vysvetleni: 'Rozptyl na větších částicích (kapky, prach) – skoro stejný pro všechny barvy, proto jsou mraky bílé.' }],
    casovaOsa: [{ kdy: '1859', co: 'John Tyndall zkoumá rozptyl světla na drobných částicích.' }, { kdy: '1871', co: 'Lord Rayleigh vysvětlí, proč se modré světlo rozptyluje víc.' },
      { kdy: '1910', co: 'Albert Einstein dopočítá rozptyl na kolísání hustoty vzduchu.' }],
    cisla: [{ hodnota: '≈ 6×', co: 'víc se rozptýlí modrá než červená' }, { hodnota: '78 %', co: 'vzduchu tvoří dusík – hlavní rozptylovač' }, { hodnota: '400–700 nm', co: 'rozsah viditelného světla' }],
    dalsiOtazky: ['Proč jsou mraky bílé a bouřkové šedé?', 'Jakou barvu má obloha na Marsu?'],
    souvisi: [{ id: 'film-expedice-polarka', proc: 'barvy polární oblohy' }],
    zdroje: [{ nazev: 'Wikipedie – Rayleighův rozptyl', url: 'https://cs.wikipedia.org/wiki/Rayleigh%C5%AFv_rozptyl' }, { nazev: 'NASA Space Place – Why Is the Sky Blue?', url: 'https://spaceplace.nasa.gov/blue-sky/' }],
    stitky: ['fyzika', 'příroda'], pripraveno: isoCas(ted - 3 * H)
  }
};
const knihovnaKopie = () => kopie(Object.assign({}, knihovnaUkazka, { ted: Date.now() }));

let domovUkazka = ''; // domov pro počasí v ukázce (Nastavení → Počasí → Domov)

// Vzdělávání v ukázce: vymyšlený kurz (skutečné kurzy jsou jen na Disku ve VZDELAVANI/kurzy)
const vzdelavaniUkazka = { kurzy: [{
  id: 'ukazkovy-kurz', nazev: 'Ukázkový kurz trenéra', poradatel: 'Vymyšlená akademie · on-line kurz', odkaz: 'https://example.com/kurz',
  uroven: 'vstupní kurz', proKoho: 'trenéři mládeže', stav: 'splneno', splneno: '2030-10-18', vysledek: '9 / 10', test: '10 otázek · 30 minut · hranice 80 %',
  shrnuti: 'Krátký vymyšlený kurz o tom, jak vést trénink dětí: hodně hry, málo stání a čekání, bezpečí na prvním místě. Hlavní myšlenka: dítě se učí hraním.',
  zasady: ['Víc hry, méně stání ve frontě.', 'Každé cvičení má jasný cíl.', 'Chvalte snahu, ne jen výsledek.', 'Bezpečí hřiště zkontrolovat před tréninkem.', 'Krátké vysvětlení, hned hrát.', 'Každý hráč hodně dotyků s míčem.'],
  temata: [
    { id: 'hra-a-radost', nazev: 'Hra a radost', veta: 'Proč je hra nejlepší učitel a jak udržet děti v pohybu.',
      myslenky: [{ nadpis: 'Hra učí sama', text: 'V malé hře dítě řeší skutečné situace – kam přihrát, kdy vystřelit. Naučí se víc než ve frontě u kužele.' },
        { nadpis: 'Málo čekání', text: 'Když stojí víc dětí než hraje, cvičení se rozdělí do více skupin nebo se zmenší hřiště.' },
        { nadpis: 'Úspěch pro každého', text: 'Pravidla se dají upravit tak, aby i slabší hráč zažil gól nebo dobrou přihrávku.' },
        { nadpis: 'Trenér jako průvodce', text: 'Méně přerušovat, víc se ptát: co jsi viděl, co zkusíš příště?' }],
      cisla: [{ hodnota: '3+1', popis: 'malá hra: tři hráči a brankář' }, { hodnota: '70 %', popis: 'času tréninku v pohybu s míčem' }, { hodnota: '2 min', popis: 'nejdelší vysvětlování najednou' }],
      tabulky: [{ nazev: 'Malé hry podle věku', sloupce: ['Věk', 'Hra', 'Hřiště'], radky: [['6–7 let', '3+0', '20 × 15 m'], ['8–9 let', '4+1', '30 × 20 m'], ['10–11 let', '5+1', '40 × 25 m']] }],
      doPraxe: ['Začít trénink hrou, ne rozcvičkou ve frontě.', 'Hřiště zmenšit, když se hráči míjejí s míčem.', 'Po hře se zeptat jednou otázkou, co fungovalo.'],
      pozor: [{ text: 'Ukázková data – čísla jsou vymyšlená a neplatí pro žádnou soutěž.', zdroj: 'ukázka' }],
      otazky: [{ o: 'Co dělat, když v cvičení čeká víc dětí, než jich hraje?', a: 'Rozdělit je do více skupin nebo zmenšit hřiště.', proc: 'Čekání bere čas na míči a děti se nudí.' },
        { o: 'Jak dlouho nejvýš vysvětlovat najednou?', a: 'Asi dvě minuty, pak hned hrát.', proc: 'Děti si dlouhý výklad nezapamatují, naučí je to až hra.' },
        { o: 'Proč upravovat pravidla malé hry?', a: 'Aby úspěch zažil každý hráč.', proc: 'Úspěch drží motivaci a chuť chodit na trénink.' }],
      zdroje: [{ nazev: 'Ukázkový zdroj – malé hry', url: 'https://example.com/male-hry' }, { nazev: 'Ukázkový zdroj – trénink dětí', url: 'https://example.com/trenink' }] },
    { id: 'trenink-krok-za-krokem', nazev: 'Trénink krok za krokem', veta: 'Jak poskládat jednu tréninkovou jednotku od rozcvičení po závěr.',
      myslenky: [{ nadpis: 'Jeden cíl', text: 'Každý trénink má jedno hlavní téma, ke kterému míří všechna cvičení.' },
        { nadpis: 'Od jednoduchého ke hře', text: 'Nejdřív cvičení s málo rozhodnutími, na konci hra se vším.' },
        { nadpis: 'Čas na pití', text: 'Krátké přestávky plánovat dopředu, ne až když děti nemůžou.' },
        { nadpis: 'Závěr s otázkou', text: 'Na konci krátce shrnout, co se dnes povedlo.' }],
      cisla: [{ hodnota: '60–75', popis: 'minut trvá trénink mladších hráčů' }, { hodnota: '4', popis: 'části tréninku' }],
      tabulky: [],
      doPraxe: ['Napsat si cíl tréninku na jeden řádek.', 'Připravit kužely a míče před příchodem dětí.', 'Hru nechat na konec, ať se těší.'],
      pozor: [],
      otazky: [{ o: 'Kolik hlavních témat má mít jeden trénink?', a: 'Jedno.', proc: 'Víc témat najednou děti rozptyluje.' },
        { o: 'Co patří na konec tréninku?', a: 'Hra a krátké shrnutí.', proc: 'Hra spojí naučené, shrnutí ho připomene.' },
        { o: 'Kdy plánovat přestávky na pití?', a: 'Dopředu, pravidelně během tréninku.', proc: 'Děti si o pití často samy neřeknou.' }],
      zdroje: [{ nazev: 'Ukázkový zdroj – plán tréninku', url: 'https://example.com/plan' }, { nazev: 'Ukázkový zdroj – části jednotky', url: 'https://example.com/casti' }] },
    { id: 'bezpeci', nazev: 'Bezpečí a zdraví', veta: 'Co zkontrolovat před tréninkem a jak reagovat při zranění.',
      myslenky: [{ nadpis: 'Kontrola hřiště', text: 'Branky ukotvené, na trávníku nic ostrého, dost vody.' },
        { nadpis: 'Lékárnička po ruce', text: 'Lékárnička a telefon na rodiče vždy u hřiště.' },
        { nadpis: 'Při zranění klid', text: 'Hru zastavit, hráče nepřesouvat, zavolat pomoc.' },
        { nadpis: 'Teplo a zima', text: 'V horku víc přestávek, v zimě delší rozehřátí.' }],
      cisla: [{ hodnota: '155', popis: 'záchranná služba' }, { hodnota: '112', popis: 'tísňové volání v celé EU' }],
      tabulky: [],
      doPraxe: ['Před tréninkem obejít hřiště.', 'Mít v telefonu kontakty na rodiče.', 'Branky vždy ukotvit.'],
      pozor: [{ text: 'Neukotvená branka se může převrhnout – vždy zkontrolovat.', zdroj: '' }],
      otazky: [{ o: 'Co zkontrolovat na hřišti před tréninkem?', a: 'Ukotvení branek, povrch a vodu.', proc: 'Většině úrazů se dá předejít kontrolou.' },
        { o: 'Jaké číslo má záchranná služba?', a: '155 (nebo 112).', proc: 'Při vážném zranění se volá hned.' }],
      zdroje: [{ nazev: 'Ukázkový zdroj – bezpečné hřiště', url: 'https://example.com/hriste' }, { nazev: 'Ukázkový zdroj – první pomoc', url: 'https://example.com/prvni-pomoc' }] }],
  coDal: [{ nazev: 'Pokračovací kurz', popis: 'Další stupeň pro trenéry starších žáků (ukázka).', odkaz: 'https://example.com/dalsi' },
    { nazev: 'Kurz první pomoci', popis: 'Praktický kurz na půl dne (ukázka).', odkaz: 'https://example.com/prvni-pomoc-kurz' }],
  zdroje: [{ nazev: 'Ukázková akademie – e-learning', url: 'https://example.com/kurz' }]
}] };

// Cesťáky v ukázce: vymyšlené zápasy, sazba a vzdálenosti (skutečné jsou jen na Disku v CESTAKY)
const archeroStavy = {}; // Archero: zaškrtnuté úkoly v ukázce
const cestakyUkazka = {
  obdobi: [{ id: 'podzim', nazev: 'Podzim 2030', kratce: 'Podz. 30' }, { id: 'jaro', nazev: 'Jaro 2031', kratce: 'Jaro 31' }],
  tymy: [{ id: 'A', nazev: 'Áčko', kratce: 'A' }, { id: 'D', nazev: 'Dorost', kratce: 'Dor' }],
  vychozi: { sazba: 3, auta: 3, pohary: false },
  zapasy: [
    { id: 'A-2030-08-18', tym: 'A', obdobi: 'podzim', datum: '2030-08-18', souper: 'Soupeř A', hriste: 'Obec A', km: 18 },
    { id: 'A-2030-09-01', tym: 'A', obdobi: 'podzim', datum: '2030-09-01', souper: 'Soupeř B', hriste: 'Obec B', km: 64 },
    { id: 'A-2030-09-15', tym: 'A', obdobi: 'podzim', datum: '2030-09-15', souper: 'Soupeř C', hriste: 'Obec C', km: 27, bus: true },
    { id: 'A-2030-07-28-pohar', tym: 'A', obdobi: 'podzim', datum: '2030-07-28', souper: 'Soupeř D (pohár)', hriste: 'Obec D', km: 21, pohar: true },
    { id: 'D-2030-08-24', tym: 'D', obdobi: 'podzim', datum: '2030-08-24', souper: 'Soupeř E', hriste: 'Obec E', km: 35 },
    { id: 'D-2030-09-21', tym: 'D', obdobi: 'podzim', datum: '2030-09-21', souper: 'Soupeř F', hriste: 'Obec F', km: 12 },
    { id: 'A-2031-04-05', tym: 'A', obdobi: 'jaro', datum: '2031-04-05', souper: 'Soupeř G', hriste: 'Obec G', km: 80 },
    { id: 'D-2031-04-12', tym: 'D', obdobi: 'jaro', datum: '2031-04-12', souper: 'Soupeř H', hriste: 'Obec H', km: 44 }]
};
let cestakyStav = { nastaveni: { sazba: 3, auta: 3, pohary: false }, upravy: { 'A-2030-09-01': { auta: 4 } }, kdy: new Date(ted - 2 * H).toISOString() };

// Reely → Plán v ukázce: vymyšlený zimní plán, zápasy a výroba (skutečné jsou jen na Disku v REELY). Termíny kolem dneška.
const dP = (n) => iso(pridejDny(dnes, n));
const planZapasy = [];
const planDetaily = {};
[['A', 'Áčko'], ['dorost', 'Dorost'], ['B', 'Béčko']].forEach(([tym], t) => {
  for (let i = 0; i < 6; i++) {
    const id = 'uk-' + tym + '-' + i;
    const doma = i % 2 === 0;
    const nase = (i * 3 + t) % 5, jejich = (i + 2 * t) % 3;
    planZapasy.push({ id, tym, zacatek: dP(-80 + i * 12 + t) + 'T15:00:00+01:00', domaci: doma ? 'FK Domov' : 'TJ Soupeř ' + 'ABCDEFGHIJKLMNOPQR'[t * 6 + i],
      hoste: doma ? 'TJ Soupeř ' + 'ABCDEFGHIJKLMNOPQR'[t * 6 + i] : 'FK Domov', doma, vysledek: doma ? nase + ':' + jejich : jejich + ':' + nase });
    planDetaily[id] = { goly: Array.from({ length: nase }, (_, g) => ({ min: 10 + g * 17, hrac: ['Sokol', 'Beran', 'Kos', 'Vrána', 'Liška', 'Holub', 'Zajíc'][(g + i) % 7] + ' Jan', strana: doma ? 'domaci' : 'hoste' })) };
  }
});
const planAudit = { zapasy: {}, mimo: [{ id: 'mimo_uk_zaci', tym: 'zaci', tymNazev: 'Žáci', datum: dP(-8), domaci: 'Domov', hoste: 'Soupeř Z', stav: 'chybi', poznamka: 'výsledek doplnit', veo: 'ukazka-zapas-zaku' }] };
planZapasy.forEach((z, i) => {
  const s = ['na_ig', 'na_ig', 'chybi', 'bez_zaznamu', 'na_ig', 'chybi'][i % 6];
  planAudit.zapasy[z.id] = { veo: s === 'bez_zaznamu' ? null : 'ukazka', ig: s === 'na_ig' ? iso(pridejDny(Date.parse(z.zacatek), 1)) : null, stav: i === 9 ? 'nedavat' : s };
});
const planPlan = RP.plan({
  nazev: 'Zimní plán (ukázka)', editor: { pc: 'http://127.0.0.1:8080/editor.html', mobil: 'http://127.0.0.1:8080/editor.html' },
  vlny: [{ id: 'v1', nazev: 'Vlna 1 · Dohráváme podzim' }, { id: 'v2', nazev: 'Vlna 2 · Střelci' }, { id: 'v3', nazev: 'Jaro' }],
  dily: [
    { id: 'u1', nazev: 'Áčko – Soupeř C', popis: 'Tři góly, vlastní výhra.', vlna: 'v1', termin: dP(-6), format: 'reel', tym: 'A', zapasy: ['uk-A-2'], klipu: 3, reel: 'reel_a-tym_lysovice' },
    { id: 'u2', nazev: 'Dorost – Soupeř I', vlna: 'v1', termin: dP(2), format: 'reel', tym: 'dorost', zapasy: ['uk-dorost-2'], klipu: 4, reel: 'reel_dorost_souperi' },
    { id: 'u3', nazev: 'Béčko – Soupeř P', vlna: 'v1', termin: dP(6), format: 'reel', tym: 'B', zapasy: ['uk-B-5'], klipu: 6, reel: 'reel_benfika_souperp' },
    { id: 'u4', nazev: 'Áčko – Soupeř F', vlna: 'v1', termin: dP(13), format: 'reel', tym: 'A', zapasy: ['uk-A-5'], klipu: 2, reel: 'reel_a-tym_souperf' },
    { id: 'u5', nazev: 'Žáci – Soupeř Z', vlna: 'v1', termin: dP(16), format: 'reel', tym: 'zaci', zapasy: ['mimo_uk_zaci'], reel: 'reel_zaci_souperz' },
    { id: 'u6', nazev: 'Hráč 1: nejlepší střelec', popis: 'Všechny góly podzimu.', vlna: 'v2', termin: dP(20), format: 'reel', reel: 'reel_hrac1' },
    { id: 'u7', nazev: 'Podzim v číslech', vlna: 'v2', termin: dP(27), format: 'karusel' },
    { id: 'u8', nazev: 'Gól podzimu – anketa', vlna: 'v2', termin: dP(34), format: 'pribeh' },
    { id: 'u9', nazev: 'Béčko – Soupeř M', vlna: 'v1', termin: dP(-20), format: 'reel', tym: 'B', zapasy: ['uk-B-0'], reel: 'reel_benfika_nova-lhota' },
    { id: 'u10', nazev: 'Dorost – Soupeř G', vlna: 'v1', termin: dP(-30), format: 'reel', tym: 'dorost', zapasy: ['uk-dorost-0'], reel: 'reel_dorost_kyjov' },
    { id: 'u11', nazev: 'Odpočet do jara', vlna: 'v3', termin: null, format: 'karusel' }],
  napady: [{ id: 'un1', nazev: 'Hattricky podzimu', popis: 'Hráč 1, Hráč 3 a Hráč 5 – každý tři góly v zápase.' },
    { id: 'un2', nazev: 'Do poslední minuty', popis: 'Góly po 85. minutě, které rozhodly.' },
    { id: 'un3', nazev: 'Kdo to dá?', popis: 'Video se zastaví před střelou, odpověď do komentářů.' },
    { id: 'un4', nazev: 'Představení maskota', popis: 'Lehčí díl mezi zápasy.' }]
});
// karusel u7: poznámka ke snímku 1 odeslaná a vyřízená (odpověď v ukVyrizeno), ke snímku 2 uložená, ještě neodeslaná (vymyšlené)
let planMoje = RP.moje({ dily: { u4: { poznamka: 'Dát hudbu ze hřiště' },
  u7: { snimky: { 1: { text: 'Větší číslo gólů, ať je vidět i v náhledu', kdy: ted - 30 * H, odeslano: ted - 29 * H }, 2: { text: 'Jinou fotku – tahle je rozmazaná', kdy: ted - H } } },
  u2: { popisek: 'Dorost doma přejel Soupeře I! ⚽\n\nHráč 1 dvakrát, Hráč 3 jednou.\n\n#fkagrovnorovy #dorost' } } }, planPlan);
// okno dílu v ukázce: 2 návrhy u béčka a u karuselu, 2 snímky karuselu (vymyšlené)
const ukNavrhy = {
  reel_benfika_souperp: { varianty: ['Béčko doma nad Soupeřem P. ⚽ Góly Hráč 2 a Hráč 5.\n\n#fkagrovnorovy #benfika',
    'Šest gólů, šest drah, jeden reel. 🎬 Béčko a Soupeř P – pusťte si to.\n\n#fkagrovnorovy #benfika'], kdy: new Date(ted - 3 * H).toISOString() },
  dil_u7: { varianty: ['Podzim v číslech: 102 gólů za tři týmy. 📊\n\n#fkagrovnorovy', 'Kolik gólů padlo po 80. minutě? Listujte. ➡️\n\n#fkagrovnorovy'],
    kdy: new Date(ted - 5 * H).toISOString() } };
const ukSnimky = ['/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAwAP/bAEMACBAQExATFhYWFhYWGhgaGxsbGhoaGhsbGx0dHSIiIh0dHRsbHR0gICIiJSYlIyMiIyYmKCgoMDAuLjg4OkVFU//EAE0AAQEAAAAAAAAAAAAAAAAAAAAGAQEBAQAAAAAAAAAAAAAAAAAABQYQAQAAAAAAAAAAAAAAAAAAAAARAQAAAAAAAAAAAAAAAAAAAAD/wAARCACHAGwDASIAAhEAAxEA/9oADAMBAAIRAxEAPwCHAVWuAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//Z', '/9j/4AAQSkZJRgABAgAAAQABAAD//gAPTGF2YzYzLjEuMTAwAP/bAEMACBAQExATFhYWFhYWGhgaGxsbGhoaGhsbGx0dHSIiIh0dHRsbHR0gICIiJSYlIyMiIyYmKCgoMDAuLjg4OkVFU//EAEwAAQEAAAAAAAAAAAAAAAAAAAAGAQEBAAAAAAAAAAAAAAAAAAAABhABAAAAAAAAAAAAAAAAAAAAABEBAAAAAAAAAAAAAAAAAAAAAP/AABEIAIcAbAMBIgACEQADEQD/2gAMAwEAAhEDEQA/AJoBVJQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//9k='];
const planVyroba = { dily: {
  reel_dorost_souperi: { datum: planZapasy.find((z) => z.id === 'uk-dorost-2').zacatek.slice(0, 10), klipu: 4, drahRucne: 4, deska: true, popisek: true, reel: false },
  reel_benfika_souperp: { datum: planZapasy.find((z) => z.id === 'uk-B-5').zacatek.slice(0, 10), klipu: 6, drahRucne: 2, deska: true, popisek: false, reel: false },
  'reel_a-tym_souperf': { datum: planZapasy.find((z) => z.id === 'uk-A-5').zacatek.slice(0, 10), klipu: 2, drahRucne: 0, deska: false, popisek: false, reel: false } } };
// editor drah v ukázce: dva klipy dílu „Áčko – Soupeř F“, video = 2 s zkušebního obrazu 160 × 90 (ffmpeg testsrc), dráhy jen v paměti
export const MINI_VIDEO = 'AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAARdbW9vdgAAAGxtdmhkAAAAAAAAAAAAAAAAAAAD6AAAB9AAAQAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAA4h0cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAABAAAAAAAAB9AAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAKAAAABaAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAAfQAAAIAAABAAAAAAMAbWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAAA8AAAAeABVxAAAAAAALWhkbHIAAAAAAAAAAHZpZGUAAAAAAAAAAAAAAABWaWRlb0hhbmRsZXIAAAACq21pbmYAAAAUdm1oZAAAAAEAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAAmtzdGJsAAAAw3N0c2QAAAAAAAAAAQAAALNhdmMxAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAKAAWgBIAAAASAAAAAAAAAABFExhdmM2My4xLjEwMCBsaWJ4MjY0AAAAAAAAAAAAAAAAGP//AAAAOWF2Y0MBZAAM/+EAG2dkAAyscgRCjfkwEQAAAwABAAADAB4PFCmEYAEAB2joQ4OSyLD9+PgAAAAAEHBhc3AAAAABAAAAAQAAABRidHJ0AAAAAAAAKPQAAAAAAAAAGHN0dHMAAAAAAAAAAQAAAB4AAAQAAAAAFHN0c3MAAAAAAAAAAQAAAAEAAAC4Y3R0cwAAAAAAAAAVAAAAAQAACAAAAAABAAAgAAAAAAEAAAwAAAAAAgAAAAAAAAADAAAEAAAAAAEAABQAAAAAAQAACAAAAAABAAAAAAAAAAEAAAQAAAAAAQAAGAAAAAABAAAIAAAAAAEAAAAAAAAAAgAABAAAAAABAAAgAAAAAAEAAAwAAAAAAgAAAAAAAAADAAAEAAAAAAEAABwAAAAAAQAADAAAAAACAAAAAAAAAAIAAAQAAAAAHHN0c2MAAAAAAAAAAQAAAAEAAAAeAAAAAQAAAIxzdHN6AAAAAAAAAAAAAAAeAAAFkwAAAJ0AAAAfAAAAFgAAABYAAAANAAAAEQAAABQAAABsAAAAFAAAABcAAAASAAAAoQAAABcAAAASAAAAFAAAABcAAAChAAAAFgAAABYAAAAXAAAAEQAAABIAAAAUAAAAdwAAABoAAAARAAAADgAAABEAAAAWAAAAFHN0Y28AAAAAAAAAAQAABI0AAABhdWR0YQAAAFltZXRhAAAAAAAAACFoZGxyAAAAAAAAAABtZGlyYXBwbAAAAAAAAAAAAAAAACxpbHN0AAAAJKl0b28AAAAcZGF0YQAAAAEAAAAATGF2ZjYzLjEuMTAwAAAACGZyZWUAAApFbWRhdAAAArAGBf//rNxF6b3m2Ui3lizYINkj7u94MjY0IC0gY29yZSAxNjUgcjMyMjMgMDQ4MGNiMCAtIEguMjY0L01QRUctNCBBVkMgY29kZWMgLSBDb3B5bGVmdCAyMDAzLTIwMjUgLSBodHRwOi8vd3d3LnZpZGVvbGFuLm9yZy94MjY0Lmh0bWwgLSBvcHRpb25zOiBjYWJhYz0xIHJlZj0xNiBkZWJsb2NrPTE6MDowIGFuYWx5c2U9MHgzOjB4MTMzIG1lPXVtaCBzdWJtZT0xMCBwc3k9MSBwc3lfcmQ9MS4wMDowLjAwIG1peGVkX3JlZj0xIG1lX3JhbmdlPTI0IGNocm9tYV9tZT0xIHRyZWxsaXM9MiA4eDhkY3Q9MSBjcW09MCBkZWFkem9uZT0yMSwxMSBmYXN0X3Bza2lwPTEgY2hyb21hX3FwX29mZnNldD0tMiB0aHJlYWRzPTMgbG9va2FoZWFkX3RocmVhZHM9MSBzbGljZWRfdGhyZWFkcz0wIG5yPTAgZGVjaW1hdGU9MSBpbnRlcmxhY2VkPTAgYmx1cmF5X2NvbXBhdD0wIGNvbnN0cmFpbmVkX2ludHJhPTAgYmZyYW1lcz04IGJfcHlyYW1pZD0yIGJfYWRhcHQ9MiBiX2JpYXM9MCBkaXJlY3Q9MyB3ZWlnaHRiPTEgb3Blbl9nb3A9MCB3ZWlnaHRwPTIga2V5aW50PTI1MCBrZXlpbnRfbWluPTE1IHNjZW5lY3V0PTQwIGludHJhX3JlZnJlc2g9MCByY19sb29rYWhlYWQ9NjAgcmM9Y3JmIG1idHJlZT0xIGNyZj00MC4wIHFjb21wPTAuNjAgcXBtaW49MCBxcG1heD02OSBxcHN0ZXA9NCBpcF9yYXRpbz0xLjQwIGFxPTE6MS4wMACAAAAC22WIgQACH/7Up5ljncBjUGMRyIAiDO1w3WPWc+iTO53X4kfLgkn34C1rTj9xmY0bHQQqLL0fGM8oo+wQeHkyAtLgJwqybj4E8ubT2DO0URkhLtbIY/9yMfvRp2jcrMUqWiQvI1HnVxNvWA5XE18ZI3VV+4QBNOrxIt7qw4pkHxEsVFG4R/TPDcvfZSTqROUGP55V1g2jncNrJo6WLNHgOgFdEfyn4pAcGcHE+wy+yQszj96Nnf+fE5u7I+X2kBsYAW5N+LoRf68rNZ5Df37yMl29fD+hfTikPGtYmWfxBtoZplvPiU1uvwkS+F/2CqsEqdYwUyUrldgdxO02l3zsvfYlHyvzPqs9NRaZiqmgqDBpQgkFt6viT+H8lmKxKVXyR1ILc1lEFTUtLmfVP/FHyMg/OnliKDa9x5Fuymmv18JJGUtfq/Sdbpio5e2vDH1i69NK+JqRNuJR4DOgwPTdIe0ZxdH6A2V5deKwdaPHZmFlBpLngZeYDRmiv0oSg9aIKmFR3/TSYL9BXQfV982WbjN0+gPF/m6tU0+sHZPdkPhJrcET6bByR4hJNX9i3vLUz1MKbNNNDT4llXnDP0uZggB+BpfQ+Keklv1ud+b5oQlFTgeYhprsd4fBIcw9fj1j6Ly67BQ3QHbiBBm6Ke/axbbl80erVbO6X6TCVB7m5f4mHVQklScS9cTL3SIYUL4Hb0fyXE+rOuKGXYD7N98WBIj/Ot8PTwwqIYFD3C7kH8xinTH2OkhHHttiDcdwVZxd84ShoWd1jFFDHQ1FJqgXnriudNlDW/UDRrT+RxfV3CkFbp4zKatjUFC0UrS9CScpkNSwwpEjHvWTDtepntmLrxOUcCioqz/40n+fAIzycZUzeNrk8SFIPBoVIW1zMzOLQSCwOhB+ViUiad48xJb10dqsjpSBOBHDvTQPrYrYDvr7F7cXTD5wto8inCyyHzd0eNNb1fXMhlB7Mfn/AAAAmUGaCO2IIf8EDIKgsYxAf0aMTJ1o0teUAE2DacHDL1VbPJJPhNa0U8Wm4QUVwvCUlXGm719VtoyWPEz/A7L+0NqVvG3MrIXOI9z/tPR45oR9eRUhuXSLbrN/o82Z9q0Tq2YRTfewaJmAGf5r1HbqpKMkVXC5eN6WkruLyrny08+mLOFsvQVWJjdAQ42meV+Eu5nS1w9xloZ63AAAABtBnhBnEO9jIF/mKTSkuywqO2kEYa5pD+kePkEAAAASAZ4YJohf/0NDsvdjbZfsyytAAAAAEgGeGEaIX/9DQzysmZvj9KIU5QAAAAkBnhiNSF//FlEAAAANAZ4YrUhf/y9vUpMNwQAAABABnhjNSF//L2+M0ZvkdRCFAAAAaEGaGWk1AgLRMpgQQ/8AF2R80RpBtGegAP73bMe+N8YdWWkjsTjH3ZBfycldy1mdWMZGHWt6OtjQOmkYRCNdW5obtdjfj9Y0i+RNYIhtux/u2WVv8309rQSbQW5qQqDSuAYmWF4yY1bcAAAAEEGeIS3EN/8oh7TSUzlsPZAAAAATAZ4pDaIX/y+dN1OXkeAnei6MgQAAAA4BnilMkhf/JcBOdetl8gAAAJ1BmioJtQIC2tEymAEEPwAbXJGztsfRbC9ZQebAAlTGvc4VsPAYlHISWFbOT8pjcWyQ277Y8ZzvjA4AoBdy9ScM3K/FoiM+9prC0YODaWlEzPCGk6pY1ZxtdTJqwZs6WMvX4XYq4CSd2nLi35xJ9zEnGbtg69BQ+XKwJPeEvSEKuRjWwWYoDDvXMwLRYqDwlXlBOJKoAm7z0WqGCmmuAAAAE0GeMayxDf8qxOQRKRyrb6KKpmEAAAAOAZ45jKiF/yXATkI838cAAAAQAZ45zNIX/zINnpldORQ/gQAAABMBnjns0hf/MZkebpPczm5UeZkgAAAAnUGaOuiNQIC2trRMpgAEP/8AKSllXs/Cpb/A6Z0qmAIcbnumEfUBMylocHyoXGeKB4VLlxrt7ARFLt2YuMTZrWg3raZdNEogGjWfpRr0/ltIZDJDQ1Us2a1eRs5/PcayDfOJb8FH+1JE92UDWyRJngkIQyToec2hG7BfXEWeytUvZwPvSkd5gLx2NIbYc7+2amRUWUvgagmwLUydmnAAAAASQZ5CbPEO/yQKUHpxT9uoTlNBAAAAEgGeSizohf8vurmOoMJskOE9YAAAABMBnkpM6IX/L7q5jqC5597qaUDgAAAADQGeSoxEhf8vurkI3c0AAAAOAZ5KrESF/y+6uY8WLaAAAAAQAZ5KzESF/ysvBmd9KWo9OQAAAHNBmkuorUCAtra2tEymAABC/wC6ADJwACzFmCFOXxG49ynN/FZBw+b8EsVX9DxjQ8/wAzZT2GPwj9ttpA45Dm2jZ5eUEZwZgX3n087WUvf7w2YnM5IpSKdMU3Jc4flToVRRmDii1GvqKjWkc+mz2VRFlarBAAAAFkGeU0xMQ78kClB6+miwQj1QU/Fr2yAAAAANAZ5bDEohfysw9lmFgQAAAAoBnlssSiF/GWcWAAAADQGeW2xUhf8lSUwMl8EAAAASAZ5bjFSF/ysxwn7JGERPcaqR';
const ukKlip = (id, strelec, minuta) => ({ id, dil: 'reel_a-tym_souperf', datum: planVyroba.dily['reel_a-tym_souperf'].datum, tym: 'A tým', souper: 'Soupeř F',
  strelec, minuta, skore: '2:0', od: 0.3, do: 1.8, delka_s: 2, sirka: 1920, vyska: 1080, klice: [{ t: 0, x: 555 }], rucne: false,
  video: 'klipy/' + id + '.mp4', bajtu: 3786 });
const ukKlipy = { klipy: [ukKlip('uk-klip-1', 'Hráč 1', '12. minuta'), ukKlip('uk-klip-2', 'Hráč 2', '67. minuta')] };
const ukDrahyWeb = {};
const ukVyrizeno = { u7: { 1: { kdy: new Date(ted - 20 * H).toISOString(), text: 'Číslo je o polovinu větší, fotka zůstala.' } } };
const zdrojePlanu = () => ({ navrhy: ukNavrhy, upravy: {}, snimky: { u7: ukSnimky.length }, vyrizeno: ukVyrizeno, klipy: RP.klipySDrahami(ukKlipy, ukDrahyWeb, ''), plan: planPlan, moje: planMoje, audit: planAudit, vyroba: planVyroba, fotbal: { zapasy: planZapasy, detaily: planDetaily },
  reely: reelyUkazka.map(reelUkazky), zverejneno: reelyZverejneno, planIg: reelyPlan });
const planUkazky = () => kopie(Object.assign(RP.vystup(zdrojePlanu()), { chybne: [], ted: Date.now() }));
const stavyUkazky = () => { const s = {}; RP.vystup(zdrojePlanu()).dily.forEach((d) => { s[d.id] = d.stav; }); return s; };

const akce = {
  vzdelavani: () => Object.assign(kopie(vzdelavaniUkazka), { chybne: [], ted: Date.now() }),
  // Reely → Plán, Zápasy, Nápady: stejné jádro jako motor (js/reely_plan.js), změny jen v paměti ukázky
  reelyPlan: () => planUkazky(),
  reelyPlanUlozit: (d) => { planMoje = RP.moje(RP.zmen(planPlan, planMoje, d, Date.now(), stavyUkazky()), planPlan); return planUkazky(); },
  reelKlipy: (d) => kopie({ klipy: RP.klipySDrahami(ukKlipy, ukDrahyWeb, d.dil || ''), ted: Date.now() }),
  dilPopisekNavrhy: (d) => { planMoje = RP.moje(RP.zmen(planPlan, planMoje, { navrhy: { id: d.dil, poznamka: d.poznamka } }, Date.now()), planPlan); return planUkazky(); },
  dilObrazky: (d) => ({ obrazky: d.dil === 'u7' ? ukSnimky.map((data, i) => ({ nazev: '0' + (i + 1) + '.jpg', typ: 'image/jpeg', data })) : [] }),
  // poznámky ke snímkům: uložení jako motor; poslání v ukázce jen označí odeslané (Claude nic neupraví)
  dilSnimekPoznamka: (d) => { planMoje = RP.moje(RP.zmen(planPlan, planMoje, { snimek: { id: d.dil, cislo: d.snimek, text: d.text } }, Date.now()), planPlan); return planUkazky(); },
  dilSnimkyPoslat: (d) => { planMoje = RP.moje(RP.zmen(planPlan, planMoje, { poslatSnimky: d.dil }, Date.now()), planPlan); return planUkazky(); },
  reelKlip: (d) => {
    if (!ukKlipy.klipy.some((k) => k.id === d.id)) throw new Error('Náhled klipu na Disku není.');
    return { typ: 'video/mp4', velikost: 3786, data: MINI_VIDEO };
  },
  reelDrahaUlozit: (d) => {
    const k = RP.klipySDrahami(ukKlipy, {}, '').find((x) => x.id === d.id);
    if (!k) throw new Error('Klip v REELY/klipy.json není – obnov editor.');
    ukDrahyWeb[d.id] = Object.assign(RP.zkontrolujDrahu(k, d), { kdy: new Date().toISOString(), zdroj: 'web' });
    return kopie({ klip: RP.klipySDrahami(ukKlipy, ukDrahyWeb, '').find((x) => x.id === d.id), plan: planUkazky() });
  },
  reelNachystat: (d) => {
    if (!RP.veoOdkaz(d.veo)) throw new Error('Odkaz musí být na zápas ve Veu (app.veo.co/matches/…).');
    planMoje = RP.moje(RP.zmen(planPlan, planMoje, { chystat: d.dil }, Date.now()), planPlan);
    return Object.assign(planUkazky(), { zalozeno: true });
  },
  reelUdelat: (d) => { planMoje = RP.moje(RP.zmen(planPlan, planMoje, { pozadano: d.dil }, Date.now()), planPlan); return Object.assign(planUkazky(), { zalozeno: true }); },
  // Archero: zaškrtnuté úkoly jen v paměti ukázky
  archeroUkoly: () => ({ stavy: kopie(archeroStavy), ted: Date.now() }),
  archeroUkolyUlozit: (d) => { Object.keys(d.zmeny || {}).forEach((id) => { if (!archeroStavy[id] || d.zmeny[id].kdy >= archeroStavy[id].kdy) archeroStavy[id] = d.zmeny[id]; }); return { stavy: kopie(archeroStavy), ted: Date.now() }; },
  // Cesťáky: úpravy jen v paměti ukázky, stejná pravidla jako motor (cestaky_vypocet.js pouzij)
  cestaky: () => Object.assign(kopie(cestakyUkazka), kopie(cestakyStav), { chybne: [], ted: Date.now() }),
  cestakyUlozit: (d) => {
    const r = cestakyPouzij(Object.assign({}, cestakyUkazka, cestakyStav), d);
    cestakyStav = { nastaveni: r.nastaveni, upravy: r.upravy, kdy: new Date().toISOString() };
    return Object.assign(kopie(cestakyStav), { ted: Date.now() });
  },
  info: () => ({ verze: 'ukázka', ucet: 'ja@example.com', skupinyHostu: kopie(skupinyHostu), jmeniny: kopie(jmeninyUkazka),
    posta: { osobniAdresa: 'ja@example.com', pracovniAdresa: posta.pracovniAdresa, lzeOdesilatZPracovni: true, podpisy: kopie(podpisy), navrhyOdpovedi: rezimNavrhu }, kalendare,
    pocasi: { misto: domovUkazka || 'Veselí nad Moravou', domov: !!domovUkazka } }),
  pocasiDomov: (d) => { domovUkazka = d.smazat ? '' : String(d.nazev || ''); return { misto: domovUkazka || 'Veselí nad Moravou', domov: domovUkazka ? { lat: d.lat, lon: d.lon } : null }; },
  nastavPostu: (d) => { posta.pracovniAdresa = String(d.pracovniAdresa || '').trim(); return akce.info().posta; },
  schranka: () => Object.assign(kopie(schranka), { ted: Date.now(), hlidac: { kdy: Date.now() - 20000, pc: 'domácí PC', stav: 'ceka' } }, hnedUkazky ? { hned: hnedUkazky } : {}),
  schrankaHned: (d) => {
    const ids = hnedUkazky && Date.now() - hnedUkazky.kdy < 2 * H ? hnedUkazky.ids.slice() : [];
    if (d.id && ids.indexOf(d.id) < 0) ids.push(d.id);
    hnedUkazky = { kdy: Date.now(), ids };
    return { hned: hnedUkazky };
  },
  poznamka: (d) => {
    const text = String(d.text || '').trim();
    if (!text) throw new Error('Prázdná poznámka.');
    const p = { id: 'n' + Date.now(), slozka: 'NOVE', kdy: Date.now(), odkud: 'aplikace', typ: '', stav: '', shrnuti: '', termin: '', text, vlakno: [] };
    schranka.nove.unshift(p);
    return kopie(p);
  },
  polozka: (d) => {
    const { p, sk } = najdiPolozku(d.id);
    if (d.jak === 'obnovit') return true; // najdiPolozku ji už vrátila ze „smazaných“
    if (d.jak === 'nadpis' || d.jak === 'tema') { p[d.jak] = String(d.text || '').trim(); return kopie(p); }
    if (d.jak === 'smazat') { schranka[sk] = schranka[sk].filter((x) => x.id !== d.id); smazanePolozky[d.id] = { p, sk }; return true; }
    if (d.jak === 'dopsat' && !String(d.text || '').trim()) throw new Error('Prázdný text.');
    p.vlakno.push({ kdo: 'Michal', kdy: '', text: d.jak === 'odpoved' || d.jak === 'dopsat' || (d.jak === 'hotovo' && d.text) ? d.text
      : { hotovo: 'Hotovo.', zahodit: 'Zahodit – nedělat.', udelej: 'Udělej to.' }[d.jak] });
    schranka[sk] = schranka[sk].filter((x) => x.id !== d.id);
    if (d.jak === 'hotovo' || d.jak === 'zahodit') { p.slozka = 'HOTOVO'; schranka.hotovo.unshift(p); } else { p.slozka = 'NOVE'; schranka.nove.unshift(p); }
    return true;
  },
  // smazat (koš) a vrátit – poznámky pro Clauda i moje poznámky
  schrankaSmazat: (d) => {
    const i = schranka.moje.findIndex((x) => x.id === d.id);
    if (i >= 0) { smazaneMoje[d.id] = schranka.moje.splice(i, 1)[0]; return true; }
    const j = mojeHotove.findIndex((x) => x.id === d.id);
    if (j >= 0) { smazaneMoje[d.id] = mojeHotove.splice(j, 1)[0]; return true; }
    return akce.polozka({ id: d.id, jak: 'smazat' });
  },
  schrankaObnovit: (d) => {
    if (smazaneMoje[d.id]) { schranka.moje.unshift(smazaneMoje[d.id]); schranka.moje.sort((a, b) => b.kdy - a.kdy); delete smazaneMoje[d.id]; return true; }
    najdiPolozku(d.id); // vrátí ji ze „smazaných“
    return true;
  },
  mojePridat: (d) => {
    const text = String(d.text || '').trim();
    if (!text) throw new Error('Prázdná poznámka.');
    const p = { id: 'm' + Date.now(), kdy: Date.now(), odkud: 'aplikace', text };
    schranka.moje.unshift(p);
    return kopie(p);
  },
  mojeHotovo: (d) => {
    const z = d.zpet ? mojeHotove : schranka.moje, na = d.zpet ? schranka.moje : mojeHotove;
    const i = z.findIndex((x) => x.id === d.id);
    if (i < 0) throw new Error(d.zpet ? 'Poznámka není mezi hotovými.' : 'Poznámka není mezi mými poznámkami.');
    const p = z.splice(i, 1)[0];
    na.unshift(p);
    if (d.zpet) schranka.moje.sort((a, b) => b.kdy - a.kdy);
    return kopie(p);
  },
  mojeSmazat: (d) => {
    if (!schranka.moje.some((x) => x.id === d.id) && !mojeHotove.some((x) => x.id === d.id)) throw new Error('Poznámka není mezi mými poznámkami.');
    return akce.schrankaSmazat(d);
  },
  posta: () => kopie(Object.assign({}, posta, { osobni: sVedomim(posta.osobni), pracovni: sVedomim(posta.pracovni), ted: Date.now() })),
  vlakno: (d) => {
    const detail = detailUkazky(d.id);
    if (!detail) throw new Error('Zpráva nenalezena.');
    // otevřením přečteno (přednačtení – postaDetaily – ne)
    vsechnyKategorie().concat(posta.osobni, posta.pracovni, archivovane).forEach((m) => { if (m.id === d.id) m.neprectena = false; });
    return detail;
  },
  // obsah přílohy pro náhled (js/priloha.js): malé PDF o dvou stranách, ostatní typy kousek textu
  postaPriloha: (d) => {
    const z = Object.keys(zpravyVlaken).map((k) => zpravyVlaken[k].zpravy).reduce((a, b) => a.concat(b), []).find((x) => x.id === d.zprava);
    const p = z && z.prilohy && z.prilohy[d.i];
    if (!p) throw new Error('Příloha nenalezena.');
    return /\.pdf$/i.test(p.nazev)
      ? { nazev: p.nazev, typ: 'application/pdf', velikost: p.velikost, data: UKAZKOVE_PDF }
      : { nazev: p.nazev, typ: 'application/octet-stream', velikost: p.velikost, data: btoa('Ukazkovy soubor') };
  },
  // přednačtení detailů (nejvýš 10) jako motor: stejný tvar jako vlakno, nic nepřečte
  postaDetaily: (d) => {
    const detaily = {}, chyby = {};
    (d.ids || []).slice(0, 10).forEach((x) => {
      const id = typeof x === 'string' ? x : x && x.id;
      const detail = detailUkazky(id);
      if (detail) detaily[id] = detail; else chyby[id] = 'Zpráva nenalezena.';
    });
    return { detaily, chyby, vynechano: [], ted: Date.now() };
  },
  navrhZahodit: (d) => { const n = navrhyOdpovedi[d.id] ? 1 : 0; delete navrhyOdpovedi[d.id]; [posta.osobni, posta.pracovni].forEach((s) => s.forEach((m) => { if (m.id === d.id) m.navrh = false; })); return { smazano: n }; },
  navrhyNastavit: (d) => { rezimNavrhu = d.rezim; return akce.info().posta; },
  odeslat: (d) => {
    if (!String(d.text || '').trim()) throw new Error('Prázdná zpráva.');
    if ((d.rezim === 'preposlat' || d.rezim === 'novy') && !/@/.test(d.komu || '')) throw new Error('Chybí adresát.');
    const v = Object.keys(zpravyVlaken).find((id) => zpravyVlaken[id].zpravy.some((z) => z.id === d.id));
    if (v && d.rezim !== 'preposlat') {
      zpravyVlaken[v].zpravy.push({ id: 'z' + Date.now(), od: 'Já', odAdresa: 'ja@example.com', odeMe: true, komu: '', kdy: Date.now(), text: d.text, html: '' });
    }
    return true;
  },
  oznacit: (d) => akce.postaOznacit({ ids: [d.id], jak: d.jak }) && true,
  // víc konverzací naráz (výběr, pravé tlačítko) a Beru na vědomí – jako motor oznacitVic_
  postaOznacit: (d) => {
    const vse = posta.osobni.concat(posta.pracovni, archivovane, vsechnyKategorie());
    const ids = [];
    (d.ids || []).map((x) => (typeof x === 'string' ? { id: x } : x)).forEach((x) => {
      const m = vse.find((y) => y.id === x.id);
      if (!m) return;
      ids.push(m.id);
      if (d.jak === 'vedomi') { vedomiUkazka[m.id] = m.kdy; m.neprectena = false; }
      else if (d.jak === 'vedomiZrusit') { delete vedomiUkazka[m.id]; if (x.neprectena) m.neprectena = true; }
      else if (d.jak === 'prectene' || d.jak === 'neprectene') m.neprectena = d.jak === 'neprectene';
      else if (d.jak === 'archivovat' || d.jak === 'spam' || d.jak === 'smazat') { vyradUkazka(m); if (archivovane.indexOf(m) < 0) archivovane.push(m); }
      else if (d.jak === 'vratit') vratUkazka(m);
      else throw new Error('Neznámá akce.');
    });
    return { jak: d.jak, ids, chyby: {} };
  },
  kalendar: (d) => ({ udalosti: udalostiVRozsahu(Number(d.od), Number(d.do)), chyby: [], od: d.od, do: d.do, ted: Date.now() }),
  hledat: (d) => {
    // „celá pošta“ v ukázce = načtené konverzace + jedna starší, která v přehledu není
    const slova = String(d.dotaz || '').toLowerCase().split(/\s+/).filter((x) => x && x.indexOf(':') < 0);
    const starsi = { id: 'x1', ucet: 'osobni', stav: 'info', od: 'Autoservis', predmet: 'Faktura za servis – srpen', ukazka: 'V příloze posíláme fakturu za servis vozu.', kdy: ted - 40 * 24 * H, neprectena: false, pocet: 1, odkaz: '#' };
    const vse = posta.osobni.concat(posta.pracovni, [starsi]);
    return { dotaz: d.dotaz, vlakna: kopie(vse.filter((m) => slova.length && slova.every((x) => (m.od + ' ' + m.predmet + ' ' + m.ukazka).toLowerCase().indexOf(x) >= 0))) };
  },
  pripomenout: (d) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(d.termin || ''))) throw new Error('Termín má tvar RRRR-MM-DD.');
    const m = posta.osobni.concat(posta.pracovni).find((x) => x.id === d.id) || { predmet: 'e-mail', od: '' };
    const p = { id: 'c' + Date.now(), slozka: 'CEKA', kdy: Date.now(), odkud: 'aplikace (pošta)', typ: 'ukol-michal', stav: 'tvuj-ukol',
      shrnuti: 'Odpovědět: ' + m.predmet + (m.od ? ' (' + m.od + ')' : ''), termin: d.termin,
      text: 'Připomenutí e-mailu „' + m.predmet + '“.' + (d.poznamka ? '\n\n' + d.poznamka : ''), vlakno: [] };
    schranka.ceka.push(p);
    return kopie(p);
  },
  kalendare: () => kopie(kalendare),
  kalendarPridat: (d) => {
    if (!/^(webcal|https):\/\//i.test(String(d.odkaz || '').trim())) throw new Error('Odkaz musí začínat webcal:// nebo https://');
    const nazev = String(d.nazev || '').trim() || 'Kalendář z iPhonu';
    kalendare.push({ id: 'ics-' + Date.now(), nazev, barva: d.barva || '#8e5bd3', zdroj: 'icloud', skryty: false, druh: odhadDruhu(nazev) });
    return kopie(kalendare);
  },
  kalendarUpravit: (d) => {
    const k = kalendare.find((x) => x.id === d.id);
    if (k) { if (d.skryty !== undefined) k.skryty = !!d.skryty; if (d.nazev) k.nazev = d.nazev; if (d.barva) k.barva = d.barva; if (d.druh) k.druh = d.druh; }
    return kopie(kalendare);
  },
  kalendarOdebrat: (d) => { const i = kalendare.findIndex((x) => x.id === d.id); if (i >= 0) kalendare.splice(i, 1); return kopie(kalendare); },
  kalendarZalozit: (d) => {
    const nazev = String(d.nazev || '').trim();
    if (!nazev) throw new Error('Doplň název kalendáře.');
    let k = kalendare.find((x) => x.nazev === nazev && x.zapis);
    if (!k) { k = { id: 'g-' + Date.now(), nazev, barva: d.barva || '#2e7a4d', zdroj: 'google', skryty: false, zapis: true, druh: odhadDruhu(nazev) }; kalendare.push(k); }
    return { id: k.id, kalendare: kopie(kalendare) };
  },
  udalostUlozit: (d) => {
    const k = kalendare.find((x) => x.id === d.kalendarId);
    if (!k || !k.zapis) throw new Error('Do tohoto kalendáře zapisovat nejde.');
    if (!String(d.nazev || '').trim()) throw new Error('Doplň název události.');
    if (!(d.konec > d.zacatek)) throw new Error('Konec musí být po začátku.');
    if (d.udalost) { // úprava: zapsanou přepsat, ukázkovou schovat a nahradit
      const i = vlastni.findIndex((u) => u.id === d.udalost);
      if (i >= 0) vlastni.splice(i, 1); else smazane.add(d.udalost);
    }
    const rada = d.tydne ? 'rada-' + (++citac) : '';
    const konecRady = d.tydneDo ? new Date(d.tydneDo + 'T23:59').getTime() : d.zacatek + 12 * 7 * 864e5;
    for (let n = 0, z = d.zacatek; n < (d.tydne ? 60 : 1) && z <= (d.tydne ? konecRady : z); n++, z = pridejDny(z, 7)) {
      vlastni.push({ id: 'v' + (++citac) + '|' + z, rada, nazev: d.nazev, zacatek: z, konec: z + (d.konec - d.zacatek), celodenni: !!d.celodenni,
        misto: d.misto || '', popis: d.popis || '', kalendarId: k.id, opakovana: !!d.tydne, hoste: Array.isArray(d.hoste) ? d.hoste : [] });
    }
    return { id: 'v' + citac, kalendarId: k.id };
  },
  udalostSmazat: (d) => {
    const u = vlastni.find((x) => x.id === d.udalost);
    if (!u) { smazane.add(d.udalost); return true; }
    for (let i = vlastni.length - 1; i >= 0; i--) {
      if (vlastni[i].id === d.udalost || (d.cela && u.rada && vlastni[i].rada === u.rada)) vlastni.splice(i, 1);
    }
    return true;
  },
  skupinyHostuUlozit: (d) => { skupinyHostu.splice(0, skupinyHostu.length, ...(d.skupiny || [])); return kopie(skupinyHostu); },
  jmeninyUlozit: (d) => { jmeninyUkazka.splice(0, jmeninyUkazka.length, ...(d.oblibeni || [])); return kopie(jmeninyUkazka); },
  zapasyImport: (d) => {
    // ukázkový rozpis: tři sobotní zápasy od příští soboty, opakovaný import nic nezdvojí
    const k = akce.kalendarZalozit({ nazev: 'Zápasy', barva: '#2e7a4d' });
    const sobota = pridejDny(pulnoc(ted), ((6 - new Date(ted).getDay() + 7) % 7) || 7);
    const zapasy = [['Kyjov', true], ['Hodonín B', false], ['Rohatec', true]];
    let pridano = 0, beze_zmeny = 0;
    zapasy.forEach((z, i) => {
      const zacatek = pridejDny(sobota, i * 7) + (10 * 60 + 15) * 6e4;
      const nazev = '⚽ ' + (z[1] ? d.domaci + ' – ' + z[0] : z[0] + ' – ' + d.domaci) + ' (' + d.tym + ')';
      if (vlastni.some((u) => u.nazev === nazev && u.zacatek === zacatek)) { beze_zmeny++; return; }
      vlastni.push({ id: 'z' + (++citac) + '|' + zacatek, nazev, zacatek, konec: zacatek + 2 * 36e5, celodenni: false,
        misto: z[1] ? d.domaci + ', hřiště' : z[0], popis: (z[1] ? 'Doma' : 'Venku') + '\n' + (d.soutez || ''), kalendarId: k.id, opakovana: false });
      pridano++;
    });
    return { pridano, upraveno: 0, beze_zmeny, kalendar: 'Zápasy', kalendarId: k.id };
  },
  stitky: () => Object.keys(stitkyGmailu).map((nazev) => ({ nazev, neprectenych: nazev === 'Účty' ? 1 : 0 })),
  postaStitek: (d) => {
    const ids = stitkyGmailu[d.nazev];
    if (!ids) throw new Error('Štítek „' + d.nazev + '“ v Gmailu není.');
    const vse = posta.osobni.concat(posta.pracovni, archivovane, vsechnyKategorie());
    return { nazev: d.nazev, vlakna: kopie(ids.map((id) => vse.find((m) => m.id === id)).filter(Boolean)), ted: Date.now() };
  },
  postaKategorie: (d) => {
    if (!kategorieUkazka[d.kategorie]) throw new Error('Neznámá kategorie pošty.');
    return { kategorie: d.kategorie, vlakna: kopie(kategorieUkazka[d.kategorie]), ted: Date.now() };
  },
  postaPresunout: (d) => {
    // víc konverzací jedním dotazem (výběr) – jako motor presunVic_
    if (Array.isArray(d.ids)) {
      const ids = [], chyby = {};
      d.ids.forEach((id, i) => {
        try { akce.postaPresunout(Object.assign({}, d, { ids: undefined, id, novy: d.novy && i === 0 })); ids.push(id); } catch (e) { chyby[id] = e.message; }
      });
      return { stitek: d.stitek, ids, chyby, archivovano: !!(d.pridat !== false && d.archivovat) };
    }
    if (!stitkyGmailu[d.stitek] && d.novy && d.pridat !== false) stitkyGmailu[d.stitek] = [];
    const ids = stitkyGmailu[d.stitek];
    if (!ids) throw new Error('Štítek „' + d.stitek + '“ v Gmailu není.');
    const seznamy = [posta.osobni, posta.pracovni].concat(Object.values(kategorieUkazka));
    const m = posta.osobni.concat(posta.pracovni, archivovane, vsechnyKategorie()).find((x) => x.id === d.id);
    if (!m) throw new Error('Zpráva nenalezena.');
    const pridat = d.pridat !== false;
    m.stitky = (m.stitky || []).filter((x) => x !== d.stitek).concat(pridat ? [d.stitek] : []);
    const i = ids.indexOf(d.id);
    if (pridat && i < 0) ids.unshift(d.id); else if (!pridat && i >= 0) ids.splice(i, 1);
    // přesun ze skupiny do skupiny (odebrat) a Vrátit (doDorucenych) jako motor
    [].concat(d.odebrat || []).filter((n) => n && n !== d.stitek).forEach((n) => {
      m.stitky = m.stitky.filter((x) => x !== n);
      const j = (stitkyGmailu[n] || []).indexOf(d.id);
      if (j >= 0) stitkyGmailu[n].splice(j, 1);
    });
    if (pridat && d.archivovat) {
      seznamy.forEach((s) => { const j = s.indexOf(m); if (j >= 0) { s.splice(j, 1); presunuteOdkud.set(m.id, s); } });
      if (archivovane.indexOf(m) < 0) archivovane.push(m);
    } else if (d.doDorucenych && archivovane.indexOf(m) >= 0) {
      archivovane.splice(archivovane.indexOf(m), 1);
      const kam = presunuteOdkud.get(m.id) || (m.ucet === 'pracovni' ? posta.pracovni : posta.osobni);
      if (kam.indexOf(m) < 0) kam.unshift(m);
    }
    const v = { id: d.id, stitky: kopie(m.stitky), archivovano: !!(pridat && d.archivovat) };
    if (d.doDorucenych) v.vDorucenych = !(pridat && d.archivovat);
    return v;
  },
  postaPrectene: (d) => {
    const seznam = d.kategorie === 'aktualizace' ? posta.osobni.concat(posta.pracovni).filter((m) => m.aktualizace) : kategorieUkazka[d.kategorie];
    if (!seznam) throw new Error('Neznámá kategorie pošty.');
    const ids = seznam.filter((m) => m.neprectena).map((m) => m.id);
    seznam.forEach((m) => { m.neprectena = false; });
    if (d.kategorie in posta.pocty) posta.pocty[d.kategorie] = 0;
    return { precteno: ids.length, ids };
  },
  kontakty: () => kopie(kontakty),
  podpisyUlozit: (d) => { Object.assign(podpisy, { osobni: String((d.podpisy || {}).osobni || ''), pracovni: String((d.podpisy || {}).pracovni || '') }); return akce.info().posta; },
  fotbal: () => kopie({ data: fotbalUkazka, vKalendari: fotbalVKalendari, kalendar: null }),
  reely: () => kopie({ aktualizovano: new Date(ted - 2 * H).toISOString(), reely: reelyUkazka.map(reelUkazky), zverejneno: reelyZverejneno, plan: reelyPlan,
    popiskyPlanu: reelyPopisky, pribehy: pribehyUkazka, planPribehu: pribehyPlan, skupiny: skupinyUkazka, jmena: jmenaUkazka, bezUctu: bezUctuUkazka,
    instagram: { nastaveno: true, ucet: 'klub_ukazka' } }),
  igSkupiny: () => skupinyVse(),
  igJmenaUlozit: (d) => { ulozJmenaUkazky(d.jmena); return skupinyVse(); },
  // adresář: lidé bez účtu (přidat / smazat / přiřadit účet), smazání člověka úplně a Vrátit – jako motor, zjednodušeně
  igBezUctuUlozit: (d) => {
    const preskoceno = [];
    let prirazeno;
    (d.smazat || []).forEach((id) => { const i = bezUctuUkazka.findIndex((b) => b.id === id); if (i >= 0) bezUctuUkazka.splice(i, 1); });
    (d.pridat || []).forEach((x) => {
      const j = String(x.jmeno || '').replace(/\s+/g, ' ').trim();
      if (!j) throw new Error('Napiš jméno.');
      if (bezUctuUkazka.some((b) => b.jmeno.toLowerCase() === j.toLowerCase()) || Object.values(jmenaUkazka).some((y) => y.toLowerCase() === j.toLowerCase())) { preskoceno.push(j); return; }
      bezUctuUkazka.push({ id: 'bu_' + Date.now().toString(36) + bezUctuUkazka.length, jmeno: j, skupiny: (x.skupiny || []).filter((id) => skupinyUkazka.some((s) => s.id === id)) });
    });
    if (d.prirad) {
      const b = bezUctuUkazka.find((x) => x.id === d.prirad.id);
      if (!b) throw new Error('Člověk bez účtu už v seznamu není – obnov okno.');
      const u = String(d.prirad.ucet || '').trim().replace(/^@/, '').toLowerCase();
      if (!/^[a-z0-9._]{1,30}$/.test(u)) throw new Error('Neplatné jméno účtu na Instagramu: ' + u);
      skupinyUkazka.forEach((s) => { if (b.skupiny.indexOf(s.id) >= 0 && s.ucty.indexOf(u) < 0) s.ucty.push(u); });
      jmenaUkazka[u] = b.jmeno;
      bezUctuUkazka.splice(bezUctuUkazka.indexOf(b), 1);
      prirazeno = u;
    }
    return Object.assign(skupinyVse(), { preskoceno, prirazeno });
  },
  igClovekSmazat: (d) => {
    const u = String(d.ucet || '').replace(/^@/, '').toLowerCase();
    const smazany = { ucet: u, jmeno: jmenaUkazka[u] || '', skupiny: skupinyUkazka.filter((s) => s.ucty.indexOf(u) >= 0).map((s) => s.id) };
    skupinyUkazka.forEach((s) => { s.ucty = s.ucty.filter((x) => x !== u); });
    delete jmenaUkazka[u];
    return Object.assign(skupinyVse(), { smazany });
  },
  igClovekObnovit: (d) => {
    skupinyUkazka.forEach((s) => { if ((d.skupiny || []).indexOf(s.id) >= 0 && s.ucty.indexOf(d.ucet) < 0) s.ucty.push(d.ucet); });
    if (d.jmeno) jmenaUkazka[d.ucet] = d.jmeno;
    return skupinyVse();
  },
  igSkupinaUlozit: (d) => ulozSkupinuUkazky(d),
  igSkupinaSmazat: (d) => {
    const i = skupinyUkazka.findIndex((x) => x.id === d.id);
    const smazana = i >= 0 ? skupinyUkazka.splice(i, 1)[0] : null;
    return Object.assign(skupinyVse(), { smazana: kopie(smazana) });
  },
  reelNaplanovat: (d) => {
    const r = reelyUkazka.find((x) => x.id === d.id);
    reelyPlan[d.id] = Object.assign({ kdy: Number(d.kdy), stav: 'ceka', oznacit: String(d.oznacit || '').split(/[\s,]+/).filter(Boolean).map((u) => u.replace(/^@/, '')), upraveno: true },
      d.jenPribeh ? { jenPribeh: true } : { pribeh: !!d.pribeh }, d.spoluautori ? { spoluautori: String(d.spoluautori).split(/[\s,]+/).filter(Boolean) } : null);
    if (d.popisek && !d.jenPribeh) { reelyPopisky[d.id] = d.popisek; if (r && d.popisek !== r.popisek) reelyUpravy[d.id] = d.popisek; } else delete reelyPopisky[d.id];
    if (d.jenPribeh || (r && r.popisek === d.popisek)) delete reelyPopisky[d.id];
    if (reelyZverejneno[d.id]) delete reelyZverejneno[d.id]; // vyšel jen příběh → i jako reel
    return { plan: kopie(reelyPlan), popisky: kopie(reelyPopisky), zverejneno: kopie(reelyZverejneno), reel: r ? reelUkazky(r) : null };
  },
  // úprava popisku v aplikaci (prázdný / stejný jako z PC / vratit = zpět na původní)
  reelPopisekUlozit: (d) => {
    const r = reelyUkazka.find((x) => x.id === d.id);
    if (!r) throw new Error('Reel už není v REELY/reely.json.');
    const text = d.vratit ? '' : String(d.text || '');
    if (text.length > 2200) throw new Error('Popisek je delší než 2 200 znaků – Instagram ho nevezme.');
    if (text.trim() && text.trim() !== r.popisek.trim()) reelyUpravy[d.id] = text; else delete reelyUpravy[d.id];
    if (reelyPlan[d.id] && reelyPlan[d.id].stav === 'ceka' && !reelyPlan[d.id].jenPribeh) { if (reelyUpravy[d.id]) reelyPopisky[d.id] = text.trim(); else delete reelyPopisky[d.id]; }
    return { reel: reelUkazky(r), popiskyPlanu: kopie(reelyPopisky), plan: kopie(reelyPlan) };
  },
  // nové návrhy od Clauda: v ukázce „přijdou“ hned
  reelPopisekNavrhy: (d) => {
    const r = reelyUkazka.find((x) => x.id === d.id);
    if (!r) throw new Error('Reel už není v REELY/reely.json.');
    reelyNavrhy[d.id] = { varianty: ['Věcně: ' + r.nazev + '. ⚽\n\n#fkagrovnorovy', 'Hravě: tohle se musí vidět! 🔥 ' + r.nazev + '\n\n#fkagrovnorovy'], kdy: Date.now() };
    return { reel: reelUkazky(r) };
  },
  // příběh z fotky: v ukázce jen do seznamu a plánu (nic nikam nejde)
  pribehNaplanovat: (d) => {
    const ucty = String(Array.isArray(d.oznacit) ? d.oznacit.join(' ') : d.oznacit || '').split(/[\s,;]+/).filter(Boolean).map((u) => u.replace(/^@/, '').toLowerCase());
    let id = String(d.id || '');
    if (d.obrazek) {
      if (!/^data:image\/jpeg;base64,/.test(String(d.obrazek))) throw new Error('Fotka příběhu nepřišla (čekám JPEG).');
      id = 'pribeh_' + (d.otisk || Date.now().toString(16).padStart(16, '0'));
      if (!pribehyUkazka.some((x) => x.id === id)) pribehyUkazka.unshift({ id, nahled: String(d.nahled || ''), vytvoreno: Date.now() });
    } else if (!pribehyUkazka.some((x) => x.id === id)) throw new Error('Příběh už v seznamu není – vyber fotku znovu.');
    pribehyPlan[id] = { kdy: Number(d.kdy), stav: 'ceka', jenPribeh: true, oznacit: ucty };
    return { id, plan: kopie(pribehyPlan), pribehy: kopie(pribehyUkazka) };
  },
  pribehZrusit: (d) => {
    delete pribehyPlan[d.id];
    const i = pribehyUkazka.findIndex((x) => x.id === d.id);
    if (i >= 0) pribehyUkazka.splice(i, 1);
    return { plan: kopie(pribehyPlan), pribehy: kopie(pribehyUkazka) };
  },
  // Studio: návrh od někoho jiného čeká na schválení; zveřejnění jen projde fázemi jako u reelů (nic nikam nejde)
  studioData: (d) => Object.assign({ verze: 'ukázka', umi: ['plan', 'oznacit', 'oslavy', 'upravit', 'zapasy', 'tabulky', 'karusel', 'snimky', 'nazev', 'vzkaz', 'pribehznovu', 'video', 'zmenit', 'koncept', 'spoluautori', 'pribehy'], kdo: { jmeno: STUDIO_JA, prava: 'zverejnit', michal: true }, ted: Date.now(), zapasy: studioZapasyUkazka(), hraci: kopie(studioHraciUkazka),
    youtube: kopie(studioYoutubeUkazka), sady: kopie(studioSadyUkazka), tymy: tymyUkazka(), polozky: studioPolozky(),
    tabulky: kopie(studioTabulkyUkazka), tabulkyKdy: new Date(ted - 6 * H).toISOString() }, d && d.plan ? { plan: Object.assign(studioPlanUkazka(), { overeno: false }) } : null),
  studioFotkaTymu: (d) => { const f = studioTymyUkazka[d.tym]; if (!f) throw new Error('Tým společnou fotku nemá.'); return { tym: d.tym, obrazek: f.obrazek }; },
  studioFotkaTymuUlozit: (d) => { studioTymyUkazka[d.tym] = { obrazek: String(d.obrazek), kdy: Date.now() }; return { tymy: tymyUkazka() }; },
  studioHraci: (d) => {
    const novi = (d.hraci || []).map((h) => Object.assign({ jmeno: String(h.jmeno) }, h.cislo ? { cislo: Number(h.cislo) } : null, h.vzor == null ? null : { vzor: h.vzor }, h.oslava == null ? null : { oslava: h.oslava })), stari = studioHraciUkazka[d.tym] || [];
    studioHraciUkazka[d.tym] = novi.map((h) => Object.assign({}, stari.find((x) => x.jmeno === h.jmeno), h)).concat(stari.filter((x) => !novi.some((h) => h.jmeno === x.jmeno)));
    return { hraci: kopie(studioHraciUkazka) };
  },
  studioYoutube: (d) => {
    const odkaz = String(d.odkaz || '').trim();
    if (odkaz && !/^https:\/\/((www\.|m\.)?youtube\.com|youtu\.be)\//.test(odkaz)) throw new Error('Vlož odkaz z YouTube (https://youtube.com/… nebo https://youtu.be/…).');
    if (!d.zapas) studioYoutubeUkazka.vychozi = odkaz; else if (odkaz) studioYoutubeUkazka.zapasy[d.zapas] = odkaz; else delete studioYoutubeUkazka.zapasy[d.zapas];
    return { youtube: kopie(studioYoutubeUkazka) };
  },
  studioSada: (d) => { studioSadyUkazka[d.zapas] = String(d.sada); return { sady: kopie(studioSadyUkazka) }; },
  studioSestava: () => ({ text: 'Základní sestava\n' + studioHraciUkazka.A.slice(0, 11).map((h) => h.cislo + ' ' + h.jmeno).join('\n') + '\nNáhradníci\n' +
    studioHraciUkazka.A.slice(11).map((h) => h.cislo + ' ' + h.jmeno).join('\n') }),
  studioPlan: (d) => { const p = studioPlanUkazka(); return d && d.znam === p.otisk ? { beze_zmeny: true, otisk: p.otisk, ted: p.ted } : p; },
  studioDilUlozit: (d) => {
    const x = studioDilUkazky('id', d.dil);
    ['popisek', 'termin', 'cas'].forEach((k) => { if (d[k] != null) x[k] = String(d[k]); });
    if (d.nazev != null) {
      const puvodni = x.puvodniNazev || x.nazev;
      x.nazev = String(d.nazev).replace(/\s+/g, ' ').trim() || puvodni;
      if (x.nazev === puvodni) delete x.puvodniNazev; else x.puvodniNazev = puvodni;
    }
    if (d.kam || d.oznacit || d.snimky) x.koncept = Object.assign({ kam: '', oznacit: [] }, x.koncept, d.kam ? { kam: d.kam } : null, d.oznacit ? { oznacit: d.oznacit } : null, d.spoluautori ? { spoluautori: d.spoluautori } : null, d.snimky ? { snimky: d.snimky, pribehSnimek: d.pribehSnimek || 0, pribehSnimky: d.pribehSnimky } : null);
    return { plan: studioPlanUkazka() };
  },
  studioVzkaz: (d) => {
    const text = String(d.text || '').trim();
    if (!text) throw new Error('Napiš, co má Claude upravit.');
    studioDilUkazky('id', d.dil).vzkaz = { text, kdy: Date.now() };
    return { plan: studioPlanUkazka() };
  },
  studioReel: (d) => {
    const x = studioDilUkazky('reel', d.reel);
    if (d.kam === 'pribeh' && x.delka > 60 && !x.pribehDelka) throw new Error('Reel je na příběh moc dlouhý – Instagram bere nejvýš 60 s.');
    if (d.popisek) x.popisek = d.popisek;
    x.ig = { stav: 'ceka', kdo: STUDIO_JA, kdy: Number(d.kdy), kam: d.kam, oznacit: d.oznacit || [], spoluautori: d.spoluautori || [] };
    return { plan: studioPlanUkazka(), polozky: studioPolozky() };
  },
  studioReelZrusit: (d) => { delete studioDilUkazky('reel', d.reel).ig; return { plan: studioPlanUkazka() }; },
  studioReelKrok: (d) => { const x = studioDilUkazky('reel', d.reel); x.ig.stav = x.ig.stav === 'nahrava' ? 'hotovo' : 'nahrava'; if (x.ig.stav === 'hotovo') x.ig.zverejneno = Date.now(); return { ted: Date.now(), reel: d.reel, ig: kopie(x.ig) }; },
  studioSnimky: (d) => { const x = studioDilUkazky('id', d.dil), cisla = d.cislo ? [Number(d.cislo)] : x.cisla || []; return { dil: x.id, zmena: x.snimkyZmena, otisk: x.snimkyOtisk, obrazky: cisla.map(() => STUDIO_OBRAZEK), cisla }; },
  studioReelVideo: (d) => { const x = studioDilUkazky('reel', d.reel); return { reel: x.reel, typ: 'video/mp4', data: MINI_VIDEO, zmena: x.reelZmena }; },
  studioUlozit: (d) => {
    const id = 'studio_' + String(d.otisk || '').padStart(32, '0').slice(-32);
    const zDilu = d.zDilu && !d.obrazky ? studioDilUkazky('id', d.dil) : null;
    if (zDilu && (Number(d.zmena) !== zDilu.snimkyZmena || (d.snimky || []).some((c) => zDilu.cisla.indexOf(c) < 0))) throw new Error('Snímky se mezitím změnily – načti je znovu.');
    if (zDilu) d = Object.assign({}, d, { obrazky: d.snimky.map(() => STUDIO_OBRAZEK), nahled: zDilu.nahled });
    if (!(d.obrazky || []).length) throw new Error('Obrázek chybí.');
    const stary = d.nahrazuje && d.nahrazuje !== id && studioUkazka.find((x) => x.id === d.nahrazuje);
    if (stary && stary.plan.stav === 'hotovo') throw new Error('Původní obrázek mezitím vyšel na Instagramu. Opravený pošli jako nový.');
    if (stary) studioUkazka.splice(studioUkazka.indexOf(stary), 1);
    if (!studioUkazka.some((x) => x.id === id)) studioUkazka.push({ id, kdo: STUDIO_JA, vytvoreno: Date.now() });
    Object.assign(studioNajdi(id), { druh: d.druh, nazev: String(d.nazev || ''), nahled: String(d.nahled || ''), popisek: d.druh === 'pribeh' ? '' : String(d.popisek || ''), obrazky: d.obrazky, otisk: String(d.otisk || ''),
      oznacit: d.oznacit || [], spoluautori: d.spoluautori || [], pribeh: d.pribeh || '', pribehDalsi: d.pribehDalsi, pribehSnimky: d.pribehSnimky, kam: d.druh === 'pribeh' ? 'pribeh' : d.pribeh ? 'oboje' : 'prispevek', zasilka: d.zasilka, plan: { stav: 'ceka', kdy: Number(d.kdy) } }, d.dil ? { dil: d.dil } : null, d.prace ? { prace: String(d.prace) } : null, d.zapas ? { zapas: d.zapas } : null, d.skore ? { skore: d.skore } : null, zDilu ? { snimky: d.snimky, snimkyOtisk: d.snimkyOtisk || '' } : null, d.pribehSnimek ? { pribehSnimek: d.pribehSnimek } : null, d.video ? { video: String(d.video), pribeh: '' } : null);
    return { id, polozky: studioPolozky() };
  },
  studioZmenit: (d) => {
    const x = studioNajdi(d.id);
    if (x.plan.stav === 'hotovo') throw new Error('Původní obrázek mezitím vyšel na Instagramu. Opravený pošli jako nový.');
    if (x.plan.stav === 'nahrava') throw new Error('Příspěvek se už nahrává na Instagram – změnit ani zrušit to teď nejde.');
    if (d.kam === 'oboje' && !x.pribeh && !x.video && !d.pribeh) throw new Error('K příspěvku chybí obrázek do příběhu – pošli ho s ním.');
    if (x.druh === 'pribeh' && d.kam && d.kam !== 'pribeh') throw new Error('Příběh na příspěvek přepnout nejde – vytvoř příspěvek ze šablony.');
    if (typeof d.pribeh === 'string' && d.pribeh) Object.assign(x, { pribeh: d.pribeh, pribehDalsi: d.pribehDalsi, pribehSnimek: d.pribehSnimek || 0, pribehSnimky: d.pribehSnimky });
    if (d.kam) x.kam = d.kam;
    if (d.popisek != null && x.druh !== 'pribeh') x.popisek = String(d.popisek).trim();
    if (d.oznacit != null) x.oznacit = d.oznacit;
    if (d.spoluautori != null) x.spoluautori = d.spoluautori;
    if (d.schvalit || (x.plan.stav === 'chyba' && d.kdy)) x.plan = { stav: 'ceka', kdy: Number(d.kdy) || Date.now() };
    else if (d.kdy) x.plan.kdy = Number(d.kdy);
    return { id: x.id, polozky: studioPolozky() };
  },
  studioPribehZnovu: (d) => {
    const x = studioNajdi(d.id), id = 'studio_' + x.id.slice(-31) + 'f';
    if (x.pribehZnovu) return { id: x.pribehZnovu, polozky: studioPolozky() };
    if (!x.plan.pribehChyba) throw new Error('Tahle položka nevyšlý příběh nemá – obnov stránku.');
    studioUkazka.push({ id, druh: 'pribeh', kam: 'pribeh', nazev: x.nazev, popisek: '', kdo: x.kdo, vytvoreno: Date.now(), obrazky: (x.pribeh ? [x.pribeh].concat(x.pribehDalsi || []) : x.obrazky.slice(0, 1)).slice(x.plan.pribehuVenku || 0), oznacit: x.plan.pribehuVenku ? [] : x.oznacit || [], plan: { stav: 'ceka', kdy: Date.now() } });
    if (x.video) studioNajdi(id).video = x.video;
    delete x.plan.pribehChyba;
    x.pribehZnovu = id;
    return { id, polozky: studioPolozky() };
  },
  studioPrace: (d) => { const x = studioNajdi(d.id); if (!x.prace) throw new Error('Tenhle obrázek se znovu otevřít nedá. Vytvoř ho ze šablony.'); return { id: x.id, prace: x.prace }; },
  studioZapas: (d) => {
    const id = d.smazat || d.zapas.id, i = studioVlastniUkazka.findIndex((x) => x.id === id);
    if (i >= 0) studioVlastniUkazka.splice(i, 1);
    if (!d.smazat) studioVlastniUkazka.push(Object.assign({}, d.zapas, { vysledek: '', vlastni: true }));
    return { zapasy: studioZapasyUkazka() };
  },
  studioObrazky: (d) => {
    const x = studioNajdi(d.id);
    if (d.video) { if (!x.video) throw new Error('Tahle položka video nemá.'); return { id: x.id, video: true, typ: 'video/mp4', data: x.video.split(',')[1] }; }
    return Object.assign({ id: x.id, druh: x.druh, popisek: x.popisek, obrazky: x.obrazky.slice() }, x.pribeh ? { pribeh: x.pribeh } : null, x.pribehDalsi ? { pribehDalsi: x.pribehDalsi } : null, x.video ? { video: true } : null);
  },
  studioZrusit: (d) => { studioUkazka.splice(studioUkazka.indexOf(studioNajdi(d.id)), 1); return { polozky: studioPolozky() }; },
  studioSchvalit: (d) => { const x = studioNajdi(d.id); if (x.plan.stav !== 'navrh') throw new Error('Tohle už návrh není.'); x.plan = { stav: 'ceka', kdy: Number(d.kdy) }; return { id: x.id, polozky: studioPolozky() }; },
  studioKrok: (d) => {
    const x = studioNajdi(d.id), t = Date.now();
    if (x.plan.stav === 'navrh') throw new Error('Návrh ještě není schválený.');
    if (x.plan.stav === 'nahrava') Object.assign(x.plan, { stav: 'hotovo', zverejneno: t, odkaz: '', kroky: Object.assign({}, x.plan.kroky, { zverejnuji: t, hotovo: t }) });
    else if (x.plan.stav === 'ceka' && (d.ted || x.plan.kdy <= t + 60e3)) x.plan = { stav: 'nahrava', kdy: Math.min(x.plan.kdy, t), stavIg: 'IN_PROGRESS', kontrola: t, kroky: { priprava: t, zpracovani: t } };
    return { ted: t, polozky: studioPolozky() };
  },
  studioPristupy: () => ({ pristupy: kopie(studioPristupyUkazka) }),
  studioPristupNovy: (d) => {
    const id = 'p_ukazka' + String(studioPristupyUkazka.length + 1).padStart(6, '0');
    studioPristupyUkazka.push({ id, jmeno: String(d.jmeno || ''), prava: d.prava === 'zverejnit' ? 'zverejnit' : 'navrh', vytvoreno: Date.now(), naposledy: 0 });
    return { id, pristup: 'st_' + '0'.repeat(64), pristupy: kopie(studioPristupyUkazka) }; // v ukázce klíč nic neotevře
  },
  studioPristupUpravit: (d) => { Object.assign(studioPristupyUkazka.find((x) => x.id === d.id), d.jmeno ? { jmeno: String(d.jmeno) } : null, d.prava ? { prava: d.prava } : null); return { pristupy: kopie(studioPristupyUkazka) }; },
  studioPristupZrusit: (d) => { studioPristupyUkazka.splice(studioPristupyUkazka.findIndex((x) => x.id === d.id), 1); return { pristupy: kopie(studioPristupyUkazka) }; },
  reelZrusitPlan: (d) => { delete reelyPlan[d.id]; delete reelyPopisky[d.id]; return { plan: kopie(reelyPlan), popisky: kopie(reelyPopisky) }; },
  plakaty: () => kopie(Object.assign({}, plakatyUkazka, { ig: { nastaveno: true, ucet: 'klub_ukazka' }, skupiny: skupinyUkazka, jmena: jmenaUkazka, bezUctu: bezUctuUkazka })),
  plakatUlozit: (d) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(d.tyden || ''))) throw new Error('Víkend má tvar RRRR-MM-DD (sobota).');
    if (d.smazat) delete plakatyUkazka.kola[d.tyden];
    else plakatyUkazka.kola[d.tyden] = { stav: kopie(d.stav || {}), upraveno: Date.now() };
    return { kola: kopie(plakatyUkazka.kola) };
  },
  plakatNastaveni: (d) => { plakatyUkazka.nastaveni = kopie(d.nastaveni || {}); return { nastaveni: kopie(plakatyUkazka.nastaveni) }; },
  // v ukázce „odpoví“ Claude hned (skutečný popisek přijde do půl hodiny, když běží PC)
  plakatPopisek: (d) => {
    const v1 = 'Ukázkový popisek od Clauda' + (d.styl ? ' (' + d.styl + ')' : '') + ' ⚽\n\nPřijďte fandit na Agro Arénu!\n\n#fkagrovnorovy';
    plakatyUkazka.popisky[d.tyden] = { text: v1, varianty: [v1, 'Víkend plný fotbalu! 🔥 Kdo nepřijde, neuvidí to.\n\n#fkagrovnorovy #fotbal'],
      zdroj: 'claude', kdy: Date.now(), styl: String(d.styl || ''), pozadano: Date.now(), cekaNaClauda: false };
    return { popisky: kopie(plakatyUkazka.popisky) };
  },
  plakatPopisekUlozit: (d) => {
    const text = String(d.text || '');
    const pop = plakatyUkazka.popisky[d.tyden] = Object.assign({}, plakatyUkazka.popisky[d.tyden], { text, zdroj: text ? 'rucne' : '', kdy: Date.now(), cekaNaClauda: false });
    const z = plakatyUkazka.plan[d.tyden];
    if (z && z.stav === 'ceka' && pop.plan && text.trim()) Object.assign(pop, { plan: text.trim(), planKdy: Date.now() }); // i popisek plánu
    return { popisky: kopie(plakatyUkazka.popisky) };
  },
  plakatObrazky: (d) => {
    if (!/^data:image\/jpeg;base64,/.test(String(d.prispevek || ''))) throw new Error('Obrázek pro příspěvek chybí nebo není JPEG.');
    plakatyUkazka.obrazky[d.tyden] = Object.assign({ prispevek: true, pribeh: !!d.pribeh, kdy: Date.now() }, d.prispevek2 ? { prispevek2: true, pribeh2: true } : null);
    return { obrazky: kopie(plakatyUkazka.obrazky) };
  },
  // popisek z okna plánu se drží k plánu a je i popiskem kola; označené účty k plánu (nic nikam nejde)
  plakatNaplanovat: (d) => {
    if (!plakatyUkazka.obrazky[d.tyden]) throw new Error('Chybí obrázek plakátu – vyrob ho v aplikaci znovu.');
    const vlastni = d.jenPribeh ? '' : String(d.popisek || '').trim();
    if (!vlastni && !d.jenPribeh && !(plakatyUkazka.popisky[d.tyden] || {}).text) throw new Error('Plakát nemá popisek – bez něj ho na Instagram nepošlu.');
    const pop = plakatyUkazka.popisky[d.tyden] = Object.assign({}, plakatyUkazka.popisky[d.tyden]);
    if (vlastni) {
      if (String(pop.text || '').trim() !== vlastni) Object.assign(pop, { text: vlastni, zdroj: 'rucne', kdy: Date.now() });
      Object.assign(pop, { plan: vlastni, planKdy: Date.now() });
    }
    const oznacit = String(d.oznacit || '').split(/[\s,;]+/).filter(Boolean).map((u) => u.replace(/^@/, '').toLowerCase());
    plakatyUkazka.plan[d.tyden] = Object.assign({ kdy: Number(d.kdy), stav: 'ceka' }, d.jenPribeh ? { jenPribeh: true } : { pribeh: !!d.pribeh }, oznacit.length ? { oznacit } : {});
    return { plan: kopie(plakatyUkazka.plan), popisky: kopie(plakatyUkazka.popisky) };
  },
  plakatZrusitPlan: (d) => {
    delete plakatyUkazka.plan[d.tyden];
    if (plakatyUkazka.popisky[d.tyden]) { delete plakatyUkazka.popisky[d.tyden].plan; delete plakatyUkazka.popisky[d.tyden].planKdy; }
    return { plan: kopie(plakatyUkazka.plan), popisky: kopie(plakatyUkazka.popisky) };
  },
  // průběh zveřejňování na Instagram (motor igStav / igKrok): v ukázce posune každý krok zveřejnění o fázi – nic nikam nejde
  igStav: () => igUkazka(),
  igKrok: (d) => {
    const plan = d.typ === 'plakat' ? plakatyUkazka.plan : d.typ === 'pribeh' ? pribehyPlan : reelyPlan;
    const z = plan[d.id];
    if (!z) throw new Error('Příspěvek není v plánu – naplánuj ho znovu.');
    const t = Date.now();
    if (d.ted && z.stav === 'ceka') z.kdy = Math.min(z.kdy, t);
    if (d.znovu && z.stav === 'chyba') plan[d.id] = { kdy: t, stav: 'ceka', pribeh: z.pribeh, jenPribeh: z.jenPribeh, oznacit: z.oznacit };
    const x = plan[d.id];
    const k = (x.kroky = x.kroky || {});
    if (x.stav === 'ceka' && x.kdy <= t + 60e3) {
      Object.assign(x, { stav: 'nahrava', kontejner: 'ukazka', stavIg: 'IN_PROGRESS', kontrola: t });
      k.priprava = t;
      k.zpracovani = t;
    } else if (x.stav === 'nahrava' || x.stav === 'zverejnuji') {
      k.zverejnuji = t;
      if (x.pribeh) k.pribeh = t;
      k.hotovo = t;
      Object.assign(x, { stav: 'hotovo', zverejneno: t, odkaz: '', kontejner: '', stavIg: undefined, mediaPribeh: x.pribeh && !x.jenPribeh ? 'ukazka' : '', pribehChyba: '' });
      if (d.typ === 'reel') reelyZverejneno[d.id] = iso(t);
    }
    return igUkazka();
  },
  reelStav: (d) => {
    if (!reelyUkazka.some((r) => r.id === d.id)) throw new Error('Neplatný reel.');
    if (d.zverejneno) reelyZverejneno[d.id] = iso(Date.now()); else delete reelyZverejneno[d.id];
    return { zverejneno: kopie(reelyZverejneno) };
  },
  // docházka dorostu (Týmuj) – tréninky út a čt za 8 týdnů, hráči vymyšlení
  dochazka: () => {
    const jmena = ['Novák J.', 'Svoboda P.', 'Dvořák T.', 'Černý M.', 'Procházka A.', 'Kučera D.', 'Veselý J.', 'Horák P.', 'Marek F.', 'Pokorný V.'];
    const udalosti = [];
    for (let i = 56; i >= 1; i--) {
      const t = pridejDny(dnes, -i);
      const dt = new Date(t).getDay();
      if (dt !== 2 && dt !== 4) continue;
      const x = (k) => { const v = Math.sin(i * 7.31 + k) * 10000; return v - Math.floor(v); };
      const neomluveni = x(1) > 0.6 ? [jmena[Math.floor(x(2) * jmena.length)]] : [];
      const omluveni = jmena.filter((j, k) => x(k + 3) > 0.85 && neomluveni.indexOf(j) < 0).slice(0, 3);
      udalosti.push({ zacatek: new Date(t + 17 * H).toISOString(), druh: dt === 2 ? 'T_UT' : 'T_CT', nazev: (dt === 2 ? 'ÚT' : 'ČT') + ' - DOROST', zruseno: false, venku: false,
        pocty: { prislo: 21 - omluveni.length - neomluveni.length, omluveno: omluveni.length, neomluveno: neomluveni.length, mozna: 0, bez: 0, pozvano: 21 },
        omluveni, neomluveni });
    }
    return { udalosti, aktualizovano: new Date(ted - 6 * H).toISOString(), chyba: '' };
  },
  fotbalKalendar: (d) => {
    fotbalVKalendari = (d.tymy || []).filter((t) => fotbalUkazka.tymy.some((x) => x.klic === t));
    return { pridano: fotbalVKalendari.length * 3, upraveno: 0, beze_zmeny: 0, kalendare: {}, kalendareSeznam: kopie(kalendare) };
  },
  zdravi: () => zdraviUkazka(),
  zmeny: () => ({ auto: 0, zdravi: 0, studioNavrhu: studioUkazka.filter((x) => x.plan.stav === 'navrh').length }),
  // Knihovna: čtení, celá rešerše, požadavek (zůstane čekat – v ukázce ho nikdo nepřipraví), můj stav, zrušení
  knihovna: () => knihovnaKopie(),
  knihovnaReserse: (d) => {
    if (reserseUkazka[d.id]) return kopie(reserseUkazka[d.id]);
    const r = knihovnaUkazka.reserse.find((x) => x.id === d.id);
    if (!r || !/^reserse-(tip|ai)-/.test(d.id)) throw new Error('Rešerše v knihovně není – obnov stránku.');
    return Object.assign(kopie(r), { odkaz: 'https://example.com/ukazkovy-tip',
      prepis: 'Vymyšlený přepis: „Tenhle plugin ti ušetří půlku práce. Nainstaluj ho a napiš do komentáře…“',
      sekce: [{ nadpis: 'Co to doopravdy je', odstavce: ['Ukázkový text: kdo to vydal a co to opravdu dělá.'] },
        { nadpis: 'Můj názor', odstavce: ['Ukázkový text: nebereme, že to děláme nejlíp – co je tady lepší než u nás.'] },
        { nadpis: 'Jak to u nás zavést a čím se inspirovat', odstavce: ['Ukázkový text: první krok a co převzít.'], body: ['krok 1', 'krok 2'] }] });
  },
  tipyNahledy: () => ({ tipy: { 'reserse-tip-ukazkovy-plugin': { ikona: SNIMEK_UKAZKA, video: false, snimku: 4, delka_s: 92, zdroj: 'x' } } }),
  tipNahled: (d) => (d.id === 'reserse-tip-ukazkovy-plugin' && !(knihovnaUkazka.moje[d.id] || {}).tip ? { nahled: { zdroj: 'x', autor: '@ukazka', odkaz: 'https://example.com/ukazkovy-tip',
    text: 'Vymyšlený text příspěvku k ukázce.', delka_s: 92, video: false, video_mb: 0, snimky: [SNIMEK_UKAZKA, SNIMEK_UKAZKA, SNIMEK_UKAZKA, SNIMEK_UKAZKA], miniatura: '', prepis: '', poznamka: '' } } : { nahled: null }),
  // Tréninky: pět vymyšlených cviků ve třech druzích, moje hvězdy, oblíbené, přesunutí a skrytí jen v paměti ukázky
  treninky: (d) => {
    const otisk = 'ukazka-' + treninkyVerze;
    if (d && d.otisk === otisk) return { beze_zmeny: true, otisk, otiskKaret: 'ukazka-karty-' + treninkyUpravyVerze, ted: Date.now() };
    return { cviky: treninkyUkazka.filter((c) => !treninkySmazane.has(c.id)).map((c) => { const o = treninkSUpravou(c); delete o.organizace; delete o.body; delete o.varianty; delete o.kroky; delete o.puvodni;
      o.planek = !!o.planek || undefined; o.upraveno = !!o.upraveno || undefined; return o; }),
      moje: { polozky: kopie(treninkyMoje) }, druhy: TRENINKY_DRUHY.slice(), otisk, otiskKaret: 'ukazka-karty-' + treninkyUpravyVerze, chybne: [], ted: Date.now() };
  },
  treninkyKarty: () => ({ karty: Object.fromEntries(treninkyUkazka.filter((c) => !treninkySmazane.has(c.id)).map((c) => [c.id, treninkSUpravou(c)])), otisk: 'ukazka-karty-' + treninkyUpravyVerze, ted: Date.now() }),
  treninkCvik: (d) => { const c = treninkyUkazka.find((x) => x.id === d.id); if (!c) throw new Error('Cvik v Trénincích není – obnov stránku.'); return { cvik: treninkSUpravou(c) }; },
  // smazání do koše a vrácení (v ukázce jen v paměti)
  treninkSmazat: (d) => { const ids = (d.ids || []).filter((id) => treninkyUkazka.some((c) => c.id === id) && !treninkySmazane.has(id)); ids.forEach((id) => treninkySmazane.add(id)); treninkyVerze++; return { smazano: ids, ted: Date.now() }; },
  treninkObnovit: (d) => { const ids = (d.ids || []).filter((id) => treninkySmazane.has(id)); ids.forEach((id) => treninkySmazane.delete(id)); treninkyVerze++; return { obnoveno: ids, ted: Date.now() }; },
  // Michalovy úpravy karty jen v paměti ukázky (jako motor: Claudova karta zůstává, úprava se přikládá)
  treninkUprava: (d) => {
    const c = treninkyUkazka.find((x) => x.id === d.id);
    if (!c) throw new Error('Cvik v Trénincích není – obnov stránku.');
    if (d.vratit) delete treninkyUpravy[d.id];
    else {
      const u = Object.assign({}, treninkyUpravy[d.id]);
      Object.keys(d.zmeny || {}).forEach((k) => { if (d.zmeny[k] === null) delete u[k]; else u[k] = kopie(d.zmeny[k]); });
      if (Object.keys(u).length) treninkyUpravy[d.id] = u; else delete treninkyUpravy[d.id];
    }
    treninkyUpravyVerze++;
    treninkyVerze++;
    return { cvik: treninkSUpravou(c), otiskKaret: 'ukazka-karty-' + treninkyUpravyVerze, ted: Date.now() };
  },
  treninkyNahledy: () => ({ tipy: { UkazkaRondo1: { ikona: SNIMEK_UKAZKA, video: false, snimku: 2, delka_s: 30, zdroj: 'instagram' } } }),
  treninkNahled: (d) => ({ nahled: d.id === 'UkazkaRondo1' ? { zdroj: 'instagram', autor: '@ukazka', text: 'Vymyšlený popisek reelu.', delka_s: 30, video: false, video_mb: 0,
    snimky: [SNIMEK_UKAZKA, SNIMEK_UKAZKA], miniatura: '', prepis: 'Vymyšlený přepis: „Hlava nahoře, první dotyk od sebe.“', poznamka: '' } : null }),
  treninkVideo: () => { throw new Error('Video u cviku není.'); },
  treninkMoje: (d) => {
    const ids = Array.isArray(d.ids) ? d.ids : [d.id];
    if (ids.some((id) => !treninkyUkazka.some((c) => c.id === id))) throw new Error('Cvik v Trénincích není – obnov stránku.');
    if (d.druh && TRENINKY_DRUHY.indexOf(d.druh) < 0) throw new Error('Neznámý druh cviku.');
    ids.forEach((id) => {
      const o = Object.assign({}, treninkyMoje[id]);
      if (d.hvezdy !== undefined) { if (d.hvezdy) o.hvezdy = d.hvezdy; else delete o.hvezdy; }
      if (d.oblibene !== undefined) { if (d.oblibene) o.oblibene = true; else delete o.oblibene; }
      if (d.poznamka !== undefined) { if (d.poznamka) o.poznamka = d.poznamka; else delete o.poznamka; }
      if (d.druh !== undefined) { if (d.druh) o.druh = d.druh; else delete o.druh; }
      if (d.skryty !== undefined) { if (d.skryty) o.skryty = true; else delete o.skryty; }
      if (d.chciPlanek !== undefined) { if (d.chciPlanek) o.chciPlanek = true; else delete o.chciPlanek; }
      if (Object.keys(o).length) treninkyMoje[id] = o; else delete treninkyMoje[id];
    });
    treninkyVerze++;
    return { moje: { polozky: kopie(treninkyMoje) } };
  },
  knihovnaTip: (d) => {
    const r = knihovnaUkazka.reserse.find((x) => x.id === d.id);
    if (!r) throw new Error('Tip v knihovně není – obnov stránku.');
    r.tip = d.stav || 'nove';
    if (d.stav) knihovnaUkazka.moje[d.id] = Object.assign({}, knihovnaUkazka.moje[d.id], { tip: { stav: d.stav } });
    else if (knihovnaUkazka.moje[d.id]) delete knihovnaUkazka.moje[d.id].tip;
    return akce.knihovna();
  },
  knihovnaPridat: (d) => {
    const text = String(d.text || '').replace(/\s+/g, ' ').trim();
    if (['film', 'serial', 'kniha', 'reserse'].indexOf(d.druh) < 0) throw new Error('Neznámý druh – film, seriál, kniha nebo rešerše.');
    if (text.length < 2 || text.length > 300) throw new Error(text.length < 2 ? 'Napiš název nebo téma.' : 'Text je moc dlouhý (nejvýš 300 znaků).');
    if (!knihovnaUkazka.pozadavky.some((p) => p.druh === d.druh && p.text.toLowerCase() === text.toLowerCase())) {
      const t = new Date();
      knihovnaUkazka.pozadavky.push({ id: 'p-' + iso(t.getTime()).replace(/-/g, '') + '-' + String(t.getHours()).padStart(2, '0') + String(t.getMinutes()).padStart(2, '0') + '-' +
        Math.random().toString(36).slice(2, 4).padEnd(2, '0'), druh: d.druh, text, kdy: t.toISOString() });
    }
    return knihovnaKopie();
  },
  knihovnaMoje: (d) => {
    if (!knihovnaUkazka.karty.some((x) => x.id === d.id) && !knihovnaUkazka.reserse.some((x) => x.id === d.id)) throw new Error('Položka v knihovně není – obnov stránku.');
    const x = Object.assign({}, knihovnaUkazka.moje[d.id]);
    if (d.stav !== undefined) x.stav = d.stav || undefined;
    if (d.hodnoceni !== undefined) x.hodnoceni = Number(d.hodnoceni) || undefined;
    if (d.poznamka !== undefined) x.poznamka = String(d.poznamka || '').trim() || undefined;
    Object.keys(x).forEach((k) => { if (x[k] === undefined) delete x[k]; });
    if (Object.keys(x).length) knihovnaUkazka.moje[d.id] = x; else delete knihovnaUkazka.moje[d.id];
    return knihovnaKopie();
  },
  knihovnaZrusit: (d) => {
    const i = knihovnaUkazka.pozadavky.findIndex((p) => p.id === d.id);
    if (i < 0) throw new Error('Požadavek už není – obnov stránku.');
    knihovnaUkazka.pozadavky.splice(i, 1);
    return knihovnaKopie();
  },
  // jako motor: den nejvýš 14 dní zpátky a ne do budoucna, přesun zápisu (najde se podle id v kterémkoli dni), smazání i v jiném dni
  pitiJidlo: (d) => {
    if (d.jak !== 'smazat' && (d.den > iso(den(0)) || d.den < iso(den(-14)))) throw new Error(d.den > iso(den(0)) ? 'Do budoucna zapsat nejde.' : 'Zpětně jde zapsat nejvýš 14 dní.');
    const zDne = (x) => (pitiUkazka[x] = pitiUkazka[x] || { piti: [], jidlo: [] });
    const najdi = (id) => {
      for (const k of Object.keys(pitiUkazka)) {
        for (const druh of ['jidlo', 'piti']) { const i = (pitiUkazka[k][druh] || []).findIndex((x) => x.id === id); if (i >= 0) return { k, druh, i }; }
      }
      return null;
    };
    if (d.jak === 'piti') zDne(d.den).piti.push({ id: 'p' + Date.now(), kdy: Date.now(), ml: Number(d.ml) });
    else if (d.jak === 'jidlo') zDne(d.den).jidlo.push({ id: 'j' + Date.now(), kdy: Date.now(), co: d.co, bilkoviny: Number(d.bilkoviny) || 0, kcal: Number(d.kcal) || 0, odhad: d.odhad ? 'mistni' : undefined });
    else if (d.jak === 'smazat' || d.jak === 'presun') {
      const n = najdi(d.id);
      if (!n) { if (d.jak === 'presun') throw new Error('Zápis už není – obnov stránku.'); }
      else {
        const zapis = pitiUkazka[n.k][n.druh].splice(n.i, 1)[0];
        if (d.jak === 'presun') { zDne(d.den)[n.druh].push(zapis); zDne(d.den)[n.druh].sort((a, b) => a.kdy - b.kdy); }
      }
    } else throw new Error('Neznámá akce.');
    return { dny: kopie(pitiUkazka) };
  },
  // odpověď Claudovi k jídlu (otázka v kartě, Upřesnit pro Clauda) – jako motor: odpověď k jídlu, „Claude přepočítá“
  jidloOdpoved: (d) => {
    const text = String(d.text || '').replace(/\s+/g, ' ').trim();
    if (!text) throw new Error('Napiš odpověď.');
    let j = null;
    Object.keys(pitiUkazka).forEach((k) => (pitiUkazka[k].jidlo || []).forEach((x) => { if (x.id === d.id) j = x; }));
    if (!j) throw new Error('Jídlo už není – obnov stránku.');
    j.odpoved = { text, kdy: Date.now(), otazka: j.otazka ? j.otazka.text : '' };
    delete j.otazka;
    j.prepocet = true;
    return { dny: kopie(pitiUkazka) };
  },
  doplnky: (d) => {
    const z = (doplnkyUkazka[d.den] = doplnkyUkazka[d.den] || {});
    Object.keys(d.zmeny || {}).forEach((id) => { if (d.zmeny[id]) z[id] = true; else delete z[id]; });
    return { dny: kopie(doplnkyUkazka) };
  },
  vaha: (d) => {
    if (d.smazat != null) vahaUkazka = vahaUkazka.filter((x) => x.kdy !== Number(d.smazat));
    else {
      const m = /(\d{2,3})(?:[.,](\d+))?/.exec(String(d.kg == null ? '' : d.kg));
      const kg = m ? Math.round(Number(m[1] + '.' + (m[2] || '0')) * 10) / 10 : NaN;
      if (!(kg >= 30 && kg <= 250)) throw new Error('Váha musí být číslo v kg (např. 80,4).');
      vahaUkazka.push({ kdy: Number(d.kdy) || Date.now(), kg });
      vahaUkazka.sort((a, b) => a.kdy - b.kdy);
    }
    return { zaznamy: kopie(vahaUkazka) };
  },
  auto: () => kopie(Object.assign({}, autoUkazka, { ted: Date.now() })),
  autoNastavit: () => kopie(autoUkazka),
  autoZapsat: (d) => {
    const castka = Number(String(d.castka).replace(',', '.'));
    if (!(castka > 0)) throw new Error('Částka musí být kladné číslo.');
    const [r, m, dd] = String(d.datum).split('-').map(Number);
    const zapis = { datum: new Date(r, m - 1, dd).getTime(), datumText: '', castka, km: d.km === '' || d.km == null ? null : Number(d.km), kdo: d.kdo === 'K' ? 'K' : 'M',
      poznamka: [d.poznamka, d.uctenka ? 'účtenka' : ''].filter(Boolean).join(' · ') };
    if (d.druh === 'tankovani') {
      const cena = Number(String(d.cenaLitr).replace(',', '.'));
      autoUkazka.tankovani.push(Object.assign(zapis, { list: 'tankovani', radek: autoUkazka.tankovani.length + 2, polozka: 'Tankování', kategorie: 'Palivo',
        cenaLitr: cena, litry: Math.round(castka / cena * 100) / 100 }));
    } else {
      autoUkazka.naklady.push(Object.assign(zapis, { list: 'naklady', radek: autoUkazka.naklady.length + 2, polozka: d.polozka || '', kategorie: d.kategorie }));
    }
    return kopie(autoUkazka);
  },
  autoUpravit: (d) => {
    const z = autoUkazka[d.list === 'tankovani' ? 'tankovani' : 'naklady'].find((x) => x.radek === Number(d.radek));
    if (!z) throw new Error('Zápis v tabulce se mezitím změnil – obnov stránku.');
    const [r, m, dd] = String(d.datum).split('-').map(Number);
    Object.assign(z, { datum: new Date(r, m - 1, dd).getTime(), castka: Number(String(d.castka).replace(',', '.')), km: d.km === '' || d.km == null ? null : Number(d.km),
      kdo: d.kdo === 'K' ? 'K' : 'M', poznamka: d.poznamka || '' });
    if (z.list === 'tankovani') { z.cenaLitr = Number(String(d.cenaLitr).replace(',', '.')); z.litry = Math.round(z.castka / z.cenaLitr * 100) / 100; }
    else { z.kategorie = d.kategorie; z.polozka = d.polozka || ''; }
    return kopie(autoUkazka);
  },
  autoUctenkaFoto: () => { throw new Error('V ukázce fotky účtenek nejsou.'); },
  autoTermin: (d) => {
    const t = Object.assign({}, autoUkazka.terminy);
    if (d.datum) t[d.id] = d.datum; else delete t[d.id];
    autoUkazka.terminy = t;
    return kopie(autoUkazka);
  },
  // odložení připomínky: do dne / hotovo / zpět (null) – jako motor (AUTO_ODLOZENE), bez prodloužení za koncem okna
  autoPripominkaOdlozit: (d) => {
    const vse = autoUkazka.pripominky.concat(autoUkazka.odlozene);
    const x = vse.find((y) => y.klic === d.pripominka);
    if (!x) throw new Error('Neznámá připomínka.');
    if (x.stav === 'odlozeno') { x.stav = x.stavPak || 'ted'; delete x.odlozeno; delete x.odlozenoDo; }
    if (d.do) {
      const [r, m, dd] = String(d.do).split('-').map(Number);
      Object.assign(x, { stavPak: x.stav === 'naplanovano' ? 'ted' : x.stav, stav: 'odlozeno', odlozeno: d.do }, d.do === 'hotovo' ? {} : { odlozenoDo: new Date(r, m - 1, dd).getTime() });
    }
    autoUkazka.pripominky = vse.filter((y) => y.stav !== 'odlozeno');
    autoUkazka.odlozene = vse.filter((y) => y.stav === 'odlozeno');
    return kopie(autoUkazka);
  },
  autoSmazat: (d) => {
    const seznam = autoUkazka[d.list === 'tankovani' ? 'tankovani' : 'naklady'];
    if (seznam.length && seznam[seznam.length - 1].radek === Number(d.radek)) seznam.pop();
    return kopie(autoUkazka);
  },
  autoUctenka: () => ({ uctenka: 'ukazka-uctenka-0001', odkaz: '', text: '', chybaTextu: '',
    navrh: { druh: 'tankovani', datum: iso(Date.now()), castka: 1520, litry: 41.2, cenaLitr: 36.9, kategorie: null, obchod: 'Pumpa ve městě' } }),
  whoopPropojit: () => { throw new Error('V ukázce se WHOOP nepropojuje – po připojení motoru to půjde.'); },
  whoopOdpojit: () => zdraviUkazka().whoop,
  zdraviKlic: () => ({ klic: 'ukazka-klic-pro-zkratku-zdravi-0000' }),
  upozorneni: () => kopie(upozorneniUkazka),
  upozorneniZapnout: () => { upozorneniUkazka = { zapnuto: true, tema: 'asistent-ukazka-0000' }; return Object.assign(kopie(upozorneniUkazka), { odeslano: false }); },
  upozorneniTest: () => ({ odeslano: false }),
  upozorneniVypnout: () => { upozorneniUkazka = { zapnuto: false, tema: '' }; return kopie(upozorneniUkazka); },
  pocasi: () => {
    // ukázka: zítra odpoledne žluté bouřky, jinak klid; předpověď na 4 dny jako od ČHMÚ
    const dnyPred = [['slunce', 'Převážně jasno', [19, 23], null], ['bourka', 'Odpoledne bouřky', [24, 28], [12, 15]],
      ['polojasno', 'Polojasno, ochlazení', [17, 21], [9, 12]], ['dest', 'Oblačno, místy déšť', [14, 17], [8, 11]]];
    return {
      vytvoreno: Date.now(), misto: domovUkazka || 'Veselí nad Moravou', domov: !!domovUkazka || undefined, souhrn: 'Silné bouřky', zdroj: 'ČHMÚ',
      vystrahy: [{ typ: 'vystraha', uroven: 'zluta', nazev: 'Silné bouřky', od: den(1, 14, 0), do: den(1, 22, 0), oblast: 'Veselí nad Moravou',
        celyKraj: true, text: 'Je třeba dbát na bezpečnost především s ohledem na nebezpečí zásahu bleskem a úrazu padajícími předměty.', popis: '' }],
      reky: [{ typ: 'hladina', uroven: 'zelena', nazev: 'Morava – Strážnice', stav: 'bez povodně', kdy: ted - H, hladina: 82, trend: 'ustálená',
        spa: 0, spaPredpoved: 0, maxPredpoved: 84, kdyMax: den(1, 6, 0), spa1: 530, text: 'Hladina 82 cm, ustálená (1. SPA od 530 cm).' }],
      predpovedi: dnyPred.map((p, i) => ({ nazev: 'Předpověď', od: den(i, 5, 0), do: den(i + 1, 0, 0), den: iso(den(i, 12, 0)), oblast: 'Jihomoravský kraj',
        uvod: p[1], pocasi: '', tMax: p[2], tMin: p[3], srazky: p[0] === 'dest' ? '1 až 4 mm' : '', vitr: '', jevy: p[0] === 'bourka' ? ['bouřky'] : [],
        ikona: p[0], uroven: p[0] === 'bourka' ? 'zluta' : 'info', vydano: ted - 2 * H }))
    };
  }
};

/** Napodobí motor včetně krátkého zpoždění sítě. */
export function ukazkaVolej(nazev, data) {
  return new Promise((ok, chyba) => {
    setTimeout(() => {
      try {
        if (!akce[nazev]) throw new Error('Neznámá akce: ' + nazev);
        ok(akce[nazev](data || {}));
      } catch (e) { chyba(e); }
    }, 250 + Math.random() * 350);
  });
}
