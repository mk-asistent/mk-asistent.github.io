"""Malé obrázky pro Studio, ať se na mobilních datech nestahují velké:
  studio/pantery/<póza>.webp  → studio/pantery/male/<póza>.webp  (výběr a dlaždice, kolem 10 kB; velká póza až do editoru)
  plakat/znaky/<klub>.png|jpg → studio/znaky/<klub>.webp         (nejvýš 560 px – víc žádná šablona nekreslí)
Spustit po přidání nebo přepracování pózy či znaku, pak `node testy/sw_verze.js --zapsat`. Hlídá to test v test_studio.mjs."""
from pathlib import Path
from PIL import Image

KOREN = Path(__file__).resolve().parent.parent


def zmensi(zdroje, slozka, nejvic, kvalita):
    slozka.mkdir(exist_ok=True)
    pred = po = 0
    for f in zdroje:
        cil = slozka / (f.stem + '.webp')
        if not cil.exists() or cil.stat().st_mtime < f.stat().st_mtime:
            i = Image.open(f)
            i = i.convert('RGB' if i.mode in ('RGB', 'L') else 'RGBA')
            i.thumbnail(nejvic, Image.LANCZOS)
            i.save(cil, 'WEBP', quality=kvalita, method=4)
        pred += f.stat().st_size
        po += cil.stat().st_size
    print(f'{slozka.relative_to(KOREN)}: {len(zdroje)} obrázků, {pred // 1024} kB -> {po // 1024} kB')


zmensi(sorted((KOREN / 'studio/pantery').glob('*.webp')), KOREN / 'studio/pantery/male', (260, 220), 80)
zmensi(sorted(f for f in (KOREN / 'plakat/znaky').iterdir() if f.suffix in ('.png', '.jpg')), KOREN / 'studio/znaky', (560, 560), 86)
