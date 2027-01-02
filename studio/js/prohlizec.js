// Studio – obrázek přes celou obrazovku: šipkami nebo tahem na další, klepnutím přiblížit na místo, kam se klepne.

import { IKONY } from '../../js/ikony.js';
import { $, esc } from './jadro.js';

/** `obrazky` = adresy, `od` = kterým začít; `velky(i)` volitelně vrátí slib originálu (malý se do té doby ukáže hned). */
export function prohlizec(obrazky, od, velky) {
  let i = od || 0, dotyk = null;
  const d = document.createElement('dialog'), vic = obrazky.length > 1;
  d.className = 'prohlizec';
  d.innerHTML = '<div class="prohlizec__plocha"><img alt=""></div><button class="kulate" data-p="zavrit" aria-label="Zavřít">×</button>' +
    (vic ? '<button class="kulate" data-p="-1" aria-label="Předchozí">' + IKONY.vlevo + '</button><button class="kulate" data-p="1" aria-label="Další">' + IKONY.vpravo + '</button><p aria-live="polite"></p>' : '');
  const plocha = $('.prohlizec__plocha', d), img = $('img', d);
  const ukaz = () => {
    const ted = i;
    d.classList.remove('je-blizko'); img.src = obrazky[i]; img.alt = 'Obrázek ' + (i + 1);
    if (!vic && !velky) return;
    if (vic) { $('p', d).textContent = (i + 1) + ' z ' + obrazky.length; $('[data-p="-1"]', d).disabled = !i; $('[data-p="1"]', d).disabled = i === obrazky.length - 1; }
    if (velky) Promise.resolve(velky(i)).then((o) => { if (o && d.isConnected && i === ted) img.src = o; }, () => null); // bez originálu zůstane menší
  };
  img.addEventListener('load', () => d.style.setProperty('--pomer', img.naturalWidth / img.naturalHeight));
  const posun = (o) => { const n = i + o; if (n < 0 || n >= obrazky.length) return; i = n; ukaz(); };
  const blizko = (e) => {
    const r = img.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, je = d.classList.toggle('je-blizko');
    if (!je) return;
    const n = img.getBoundingClientRect(), p = plocha.getBoundingClientRect();
    plocha.scrollLeft += n.left + n.width * x - p.left - p.width / 2; plocha.scrollTop += n.top + n.height * y - p.top - p.height / 2;
  };
  d.addEventListener('click', (e) => {
    const b = e.target.closest('[data-p]');
    if (b) return b.dataset.p === 'zavrit' ? d.close() : posun(+b.dataset.p);
    if (e.target === img) blizko(e); else if (!d.classList.contains('je-blizko')) d.close();
  });
  d.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') posun(-1); if (e.key === 'ArrowRight') posun(1); });
  plocha.addEventListener('touchstart', (e) => { dotyk = e.touches.length === 1 && !d.classList.contains('je-blizko') ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; }, { passive: true });
  plocha.addEventListener('touchend', (e) => {
    if (!dotyk) return;
    const dx = e.changedTouches[0].clientX - dotyk.x, dy = e.changedTouches[0].clientY - dotyk.y; dotyk = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) { e.preventDefault(); posun(dx < 0 ? 1 : -1); }
  });
  d.addEventListener('close', () => d.remove());
  document.body.appendChild(d); ukaz(); d.showModal();
  return d;
}
export const obrazekTl = (src, i, popis, skupina) => '<button type="button" class="nahled" data-a="zvetsit" data-i="' + i + '"' + (skupina ? ' data-skupina="' + skupina + '"' : '') + ' aria-label="Zvětšit: ' + esc(popis) + '"><img src="' + esc(src) + '" alt=""></button>';

/** Který snímek karuselu půjde do příběhu – stejné tlačítko na miniatuře v editoru i u karuselu z plánu. */
export const doPribehuTl = (id, je) => '<button type="button" class="snimek__pribeh" data-a="do-pribehu" data-id="' + id + '" aria-pressed="' + je + '">' + (je ? 'V příběhu' : 'Do příběhu') + '</button>';

/** Náhledy v okně vydání po formátech: [{ id: 'pribeh' | 'prispevek', nazev, obrazky: [adresa], akce?: HTML, pribeh?: index strany do příběhu }]. Prázdná adresa = ještě se kreslí nebo načítá. */
export const nahledyHtml = (l) => l.map((s) => '<section class="vyd__format vyd__format--' + s.id + '"><h3>' + s.nazev + (s.obrazky.length > 1 ? ' · ' + s.obrazky.length : '') + '</h3><div class="' + (s.obrazky.length > 1 ? 'snimky' : 'vyd__jeden') + '">' +
  s.obrazky.map((o, i) => { const n = o ? obrazekTl(o, i, s.nazev + ' ' + (i + 1), s.id) : '<div class="kostra kostra--' + s.id + '"></div>'; return s.pribeh === undefined ? n : '<div class="snimek">' + n + doPribehuTl(i, i === s.pribeh) + '</div>'; }).join('') + '</div>' + (s.akce ? '<div class="vyd__akce">' + s.akce + '</div>' : '') + '</section>').join('');
