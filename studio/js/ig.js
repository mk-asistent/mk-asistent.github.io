// Studio – co mají společné okno Hotovo (obrázek z editoru) a okno vydání (díl z plánu): kam to má vyjít, účty k označení,
// obrázek do příběhu a otisk obrázků. Skupiny a jména lidí spravuje Michal v Asistentovi (Nastavení → Instagram), sem jen přijdou.

import { S, $, esc, toast } from './jadro.js';
import { rozvrzeni, malePlatno, SIRKA, VYSKA } from '../../js/pribeh_obrazek.js';
import { KAM } from './chysta_data.js';
import * as U from './udaje.js';

export const MAX_UCTU = 20; // jako motor (IG_MAX_OZNACENI) – víc Instagram nevezme
const UCET = /^[a-z0-9._]{1,30}$/;

export const kamHtml = (ted, moznosti) => '<div class="prepinac" data-kam-prepinac role="group" aria-label="Kam to má vyjít">' + moznosti.map((k) => '<button type="button" data-a="kam-vyjde" data-id="' + k + '" aria-pressed="' + (k === ted) + '" class="' + (k === ted ? 'je' : '') + '">' + KAM[k] + '</button>').join('') + '</div>';
/** Přepínač má vybrané jen jedno tlačítko. */
export const prepni = (el) => Array.from(el.parentNode.children).forEach((b) => { b.classList.toggle('je', b === el); if (b.hasAttribute('aria-pressed')) b.setAttribute('aria-pressed', String(b === el)); });

/**
 * Pole účtů v prvku `el`: skupiny jedním klepnutím, hledání člověka podle jména nebo @účtu. `zmena(ucty)` po každé úpravě.
 * Obsluhuje se samo (klepnutí ven neprojde), okno se kvůli němu nepřekresluje.
 */
export function poleUctu(el, vybrane, popis, zmena) {
  let ucty = vybrane.slice(), hledam = '', cele = false;
  const jmena = () => (S.plan && S.plan.jmena) || {}, skupiny = () => ((S.plan && S.plan.skupiny) || []).filter((s) => s.ucty.length);
  const jmeno = (u) => jmena()[u] || '@' + u, cela = (s) => s.ucty.every((u) => ucty.indexOf(u) >= 0);
  const pridej = (l) => {
    const nove = l.filter((u) => ucty.indexOf(u) < 0), volno = MAX_UCTU - ucty.length;
    ucty = ucty.concat(nove.slice(0, volno));
    if (nove.length > volno) toast('Instagram vezme nejvýš ' + MAX_UCTU + ' účtů, ' + (nove.length - volno) + ' se nevešlo.', true);
  };
  const lide = () => [...new Set(skupiny().flatMap((s) => s.ucty).concat(Object.keys(jmena())))];
  const nalezene = () => {
    const h = U.bezDia(hledam.replace(/^@/, '').trim());
    if (!h) return '';
    const l = lide().filter((u) => ucty.indexOf(u) < 0 && (U.bezDia(jmeno(u)).indexOf(h) >= 0 || u.indexOf(h) >= 0)).slice(0, 8);
    return l.map((u) => '<button type="button" class="cip" data-u="pridat" data-id="' + esc(u) + '">+ ' + esc(jmeno(u)) + '</button>').join('') +
      (UCET.test(h) && l.indexOf(h) < 0 && ucty.indexOf(h) < 0 ? '<button type="button" class="cip" data-u="pridat" data-id="' + esc(h) + '">+ účet @' + esc(h) + '</button>' : '') || '<span class="drobne">Nikdo takový tu není.</span>';
  };
  const obnov = () => {
    $('[data-pocet]', el).textContent = ucty.length ? ucty.length + ' z ' + MAX_UCTU : '';
    $('[data-skupiny]', el).innerHTML = skupiny().map((s) => '<button type="button" class="cip' + (cela(s) ? ' je' : '') + '" aria-pressed="' + cela(s) + '" data-u="skupina" data-id="' + esc(s.id) + '">' + esc(s.nazev) + ' <i>' + s.ucty.length + '</i></button>').join('');
    const vidno = cele || ucty.length <= 6 ? ucty : ucty.slice(0, 5);
    $('[data-vybrane]', el).innerHTML = vidno.map((u) => '<button type="button" class="cip cip--vybrany" data-u="pryc" data-id="' + esc(u) + '" aria-label="Odebrat ' + esc(jmeno(u)) + '">' + esc(jmeno(u)) + ' ×</button>').join('') +
      (vidno.length < ucty.length ? '<button type="button" class="cip" data-u="cele">a dalších ' + (ucty.length - vidno.length) + '</button>' : '');
    $('[data-nalezene]', el).innerHTML = nalezene();
  };
  el.innerHTML = '<div class="ucty"><div class="ucty__hlava"><b>' + popis + '</b><small data-pocet></small></div><div class="cipy cipy--okno" data-skupiny></div><div class="jmena" data-vybrane></div>' +
    '<input type="search" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="Najít člověka nebo účet" placeholder="Najít člověka nebo @účet"><div class="jmena" data-nalezene></div></div>';
  el.addEventListener('input', (e) => { e.stopPropagation(); hledam = e.target.value; $('[data-nalezene]', el).innerHTML = nalezene(); });
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-u]');
    if (!b) return;
    e.stopPropagation();
    const a = b.dataset.u, id = b.dataset.id;
    if (a === 'cele') { cele = true; return obnov(); }
    if (a === 'skupina') {
      const s = skupiny().find((x) => x.id === id), jine = skupiny().filter((x) => x !== s && cela(x)).flatMap((x) => x.ucty);
      if (cela(s)) ucty = ucty.filter((u) => s.ucty.indexOf(u) < 0 || jine.indexOf(u) >= 0); else pridej(s.ucty);
    }
    if (a === 'pryc') ucty = ucty.filter((u) => u !== id);
    if (a === 'pridat') { pridej([id]); hledam = ''; $('input', el).value = ''; }
    obnov(); zmena(ucty.slice());
  });
  obnov();
  return { obnov };
}

// ---------------------------------------------------------------- obrázky

export const naData = (b) => new Promise((ok, ne) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => ne(new Error('Obrázek se nepodařilo přečíst.')); r.readAsDataURL(b); });
/** Stejné obrázky = stejný otisk (32 znaků) → motor pozná, že jde o totéž. */
export async function otiskObrazku(obrazky) {
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(obrazky.join('|')))), (b) => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
}
/** Obrázek příspěvku do příběhu 1080 × 1920: celý uprostřed, za ním tentýž rozmazaný (zmenšení a zpětné zvětšení jako v Asistentovi). */
export function obrazekDoPribehu(img) {
  const c = document.createElement('canvas'), x = c.getContext('2d'), r = rozvrzeni(img.naturalWidth || img.width, img.naturalHeight || img.height);
  c.width = SIRKA; c.height = VYSKA; x.imageSmoothingQuality = 'high';
  if (!r.plne) {
    const m = document.createElement('canvas'), v = malePlatno(), k = v.w / SIRKA;
    m.width = v.w; m.height = v.h;
    m.getContext('2d').drawImage(img, r.pozadi.x * k, r.pozadi.y * k, r.pozadi.w * k, r.pozadi.h * k);
    x.drawImage(m, 0, 0, SIRKA, VYSKA);
    x.fillStyle = 'rgba(12, 13, 17, .42)'; x.fillRect(0, 0, SIRKA, VYSKA);
  }
  x.drawImage(img, r.popredi.x, r.popredi.y, r.popredi.w, r.popredi.h);
  return c.toDataURL('image/jpeg', 0.92);
}
export function zmensi(img, sirka) {
  const c = document.createElement('canvas'), w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
  c.width = sirka; c.height = Math.round(sirka * h / w);
  const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.6);
}
