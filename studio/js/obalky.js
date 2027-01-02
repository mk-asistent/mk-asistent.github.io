// Studio – nakreslená obálka dílu, ke kterému ještě není žádný obrázek: klubový dres, tým a název. Místo prázdného pole.

import { S, zdrojeHotove } from './jadro.js';
import { jeKarusel } from './chysta_data.js';
import * as U from './udaje.js';

const SIRKA = 300, VYSKA = 400;
/** Název do řádků, které se vejdou na šířku; co se nevejde na čtyři řádky, zkrátí. */
function radky(x, text, sirka) {
  const ven = [];
  text.split(/\s+/).forEach((slovo) => { const r = ven.length ? ven[ven.length - 1] + ' ' + slovo : ''; if (r && x.measureText(r).width <= sirka) ven[ven.length - 1] = r; else ven.push(slovo); });
  return ven.length > 4 ? ven.slice(0, 3).concat(ven[3] + '…') : ven;
}
export function kresliObalku(c, d) {
  const kresli = () => {
    const x = c.getContext('2d'), tym = U.TYMY[d.tym] || '', druh = jeKarusel(d) ? 'Karusel' : 'Reel';
    c.width = SIRKA; c.height = VYSKA;
    x.fillStyle = '#17171b'; x.fillRect(0, 0, SIRKA, VYSKA);
    if (S.zdroje.dres) { const o = S.zdroje.dres, k = Math.max(SIRKA / o.width, VYSKA / o.height); x.globalAlpha = 0.5; x.drawImage(o, (SIRKA - o.width * k) / 2, (VYSKA - o.height * k) / 2, o.width * k, o.height * k); x.globalAlpha = 1; }
    const g = x.createLinearGradient(0, 0, 0, VYSKA); g.addColorStop(0, 'rgba(12,12,14,.35)'); g.addColorStop(1, 'rgba(12,12,14,.92)'); x.fillStyle = g; x.fillRect(0, 0, SIRKA, VYSKA);
    x.fillStyle = '#d91e26'; x.fillRect(0, VYSKA - 10, SIRKA, 10);
    if (S.nas) x.drawImage(S.nas, 24, 24, 46, 46 * S.nas.height / S.nas.width);
    x.font = '700 24px "Barlow Condensed", sans-serif'; x.textAlign = 'right'; x.fillStyle = 'rgba(255,255,255,.8)'; x.fillText(druh.toUpperCase(), SIRKA - 24, 50);
    x.textAlign = 'left'; x.fillStyle = '#fff'; x.font = '800 42px "Barlow Condensed", sans-serif';
    const l = radky(x, String(d.nazev || '').toLocaleUpperCase('cs'), SIRKA - 48);
    l.forEach((r, i) => x.fillText(r, 24, VYSKA - 36 - (l.length - 1 - i) * 42, SIRKA - 48));
    if (tym) { x.font = '700 24px "Barlow Condensed", sans-serif'; x.fillStyle = '#ff8d92'; x.fillText(tym.toLocaleUpperCase('cs'), 24, VYSKA - 36 - l.length * 42 - 4); }
  };
  kresli(); zdrojeHotove.then(() => { if (c.isConnected) kresli(); }, () => null); // dres, znak a písmo se dokreslí, jakmile jsou
}
