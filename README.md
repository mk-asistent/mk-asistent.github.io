# Asistent

Osobní přehled v jedné aplikaci: **schránka poznámek pro Clauda**, **pošta** (osobní a pracovní účet), **kalendář**
(Google + kalendáře z iPhonu), **počasí ČHMÚ**, **zdraví** (WHOOP + Apple Watch), **zápasy klubu** z fotbal.cz
a hotové **reely** s popisky pro Instagram, **plakát na víkend** (A3 k tisku, obrázek a Instagram), **auto** (náklady
a tankování z tabulky Google, účtenky z fotky) a **knihovna** (karty k filmům, seriálům a knihám a rešerše, které připraví
Claude).
Webová aplikace (PWA) – na iPhonu, iPadu i PC se přidá na plochu a otevírá se jako samostatná aplikace.

## Z čeho se skládá

| Část | Co |
|---|---|
| `index.html`, `app.css`, `js/` | aplikace – statické soubory na GitHub Pages, žádné sestavování ani knihovny |
| `apps-script/Kod.gs` | **motor** v Google Apps Scriptu: Gmail, Kalendář Google, kalendáře z iPhonu (`.ics`), schránka na Disku, počasí ČHMÚ, WHOOP, data ze zkratky Zdraví, zápasy |
| `apps-script/appsscript.json` | manifest motoru – časové pásmo Praha a nutná oprávnění |
| `sw.js`, `manifest.webmanifest`, `ikony/` | instalace na plochu a start bez sítě (vždy se načte živá verze, když síť je) |
| `soukromi.html` | zásady soukromí (WHOOP je chce při registraci aplikace) |
| `firebase/` | **účet a server** (Firebase, projekt asistent-michal): přihlášení e-mailem a heslem, kopie dat z motoru každých 10 minut – návod `firebase/NASAZENI.md` |
| `apps-script/test/`, `testy/` | testy motoru (Node, i na skutečných vzorcích ČHMÚ a fotbal.cz) a aplikace v prohlížeči (Playwright) |

Aplikace mluví s motorem přes `POST` s klíčem. **Adresa motoru a klíč jsou v zařízení a v účtu Firebase** (zadají se
jednou, další zařízení se přihlásí e-mailem a heslem) – nikdy v tomhle repozitáři. S účtem čte aplikace poštu, schránku,
kalendář, fotbal a reely z kopií, které server chystá každých 10 minut (hned po otevření, změny živě); na motor čeká
jen u akcí (odeslat, archivovat…) a u zdraví a počasí. Vzhled: styl „Fixtrack“, na telefonu „PriorAuth“, okna „CaseDraft“
(skill `osobni-vzhled`).

## Navigace
Na PC a iPadu postranní panel se všemi sekcemi. Na telefonu spodní lišta (Přehled, Schránka, +, Pošta, Kalendář) a **menu
zleva** po klepnutí na jméno nahoře – všechny sekce včetně Zdraví, Fotbalu, Reelů, Plakátů, Auta a Knihovny, dole Nastavení.

**Levý pás** (Michal 9. 10.: „víc pracovního místa“): na PC je celý s popisky jen na **Přehledu**, na ostatních stránkách jen
ikony s počty v odznacích. Po **najetí myší** (nebo Tabem z klávesnice) se rozbalí **přes obsah** – stránka neposkočí;
výběr sekce ho zase sbalí, Escape taky. Tlačítko **Připnout** (špendlík nahoře v rozbaleném pásu) ho nechá celý na všech
stránkách – pamatuje si to zařízení (`asistent.rail`). iPad (760–1179 px) má jen ikony vždy (i na Přehledu), rozbalí se stejně.
Logo a ikony mají ve všech podobách (úzký, rozbalený, celý) **přesně stejné místo** (Michal 10. 10.: „rozjedu pás a posune se
drobně dolů“): pevné výšky řádků (logo 54 px, sekce 40 px, účet 45 px), žádné nadpisy sekcí, bez textových title – při
rozbalení přibudou jen popisky (test „levý pás: logo a ikony … na stejném místě“ měří polohy).

## Přehled (hlavní stránka, dřív Dnes)
Od 10. 10. se jmenuje **Přehled** (Michal: „hlavní stránku pojmenuj jinak než Dnes“) – v pásu, menu, spodní liště, nadpisu,
titulku okna („Přehled · Asistent“, ostatní stránky obdobně) i v hledání (najde ho i „dnes“); ikona dlaždic, slunce zůstalo
znakem aplikace. Na telefonu je nadpisem dál pozdrav. **Interní klíč zůstal `dnes`** (`data-cil`, `asistent.pohled`, snímek,
id `#p-dnes`, `#dnes-kpi`).

Každá věc jen jednou: nahoře **výstrahy ČHMÚ** (jen když nějaká platí). Přehledová čísla jsou na PC a iPadu **malé
dlaždice v horní liště** mezi hledáním a tlačítky (Michal 9. 10., šířky 2 : 2 : 1 : 1): **Počasí** (ikona, teplota, místo
zkráceně – klepnutí = detail), **Připravenost** (WHOOP % v barvě zóny, spánek, HRV → Zdraví), **Nepřečtené** (počet, hoří /
čeká na odpověď; nic = fajfka „vše přečteno“ → Pošta, filtr Nepřečtené) a **Denní kroužky** (`js/krouzky.js`: voda,
bílkoviny a pohyb za dnešek proti cílům z `ZDRAVI_REZIM.json` – `pitiCil` ml, `bilkovinyCil` g, `krokyCil` kroků; bez cíle
2,5 l, 130 g a 8 000 kroků; kroky z Apple Watch nebo WHOOP, větší číslo; čtvrtý kroužek **Doplňky** – vzato z hlavních doplňků,
které dnes platí, stejné číslo jako karta Doplňky dnes (`doplnkyDnes().plneni`) → Zdraví). Na užší liště se hledání
zmenší na „Hledat“, „+ Poznámka“ na „+“ a popisky ubývají, čísla zůstanou. **Další zápas** v číslech není (je v kartě Fotbal
a v týdnu). Pod tím **Vyžaduje pozornost** (úkoly, rozhodnutí, návrhy od Clauda a připomínky auta podle naléhavosti),
**Moje poznámky**, **Pošta** jako vlastní karta (hoří, čeká na tebe, otázka a nepřečtené z Primární; nepřečtené Aktualizace
jedním řádkem) – když je všechno přečtené a vyřízené, karta zmizí a podnadpis řekne „pošta vyřízená“. Dál **týden jako
krátký výpis**, **Fotbal** (poslední výsledek a další zápas
každého týmu, šipka na stránku Fotbal), **Doplňky dnes** (odškrtávací seznam podle režimu z Disku – zápasové jen v den
zápasu, kofein do 14:00; den v pásku týdne jde otevřít a odškrtat zpětně) a **poznámka pro Clauda** s malým přehledem schránky a odpověďmi Clauda.
**Telefon:** zelená karta Čeká na tebe, malá čísla Počasí · Připravenost · Kroužky (s hodnotami), pod nimi Vyžaduje
pozornost a Pošta jako vlastní seznam (jen když něco čeká). Po návratu do aplikace
okno **Co je nového** (hoří, nová pošta, odpovědi Clauda, nové výstrahy).

**Vyjeté karty místo textových title** (Michal 10. 10.: „když najedu na ty kroužky, chci aby se mi to hezky zobrazilo jakoby
vyjeté … ne jen škaredý výpis“; `js/bubliny.js`): u dlaždic v horní liště vyjede pod dlaždicí karta ve stylu aplikace –
**Počasí** (teď s větrem, příštích 12 hodin po dvou, 3 dny s pruhem rozpětí teplot, výstrahy ČHMÚ barvou úrovně → Celá
předpověď), **Připravenost** (kroužek v barvě zóny, spánek, HRV, klidový tep, SpO₂, fáze spánku, 7 dní ve sloupcích → Zdraví),
**Nepřečtené** (stavy jako dlaždičky – Hoří, Čeká na tebe, Otázky, Nepřečtené → Pošta s filtrem; co čeká a nepřečtené –
klepnutí otevře e-mail) a **Kroužky** (velký kroužek pro vodu, bílkoviny, kroky a doplňky s procenty, hodnotou z cíle a kolik
zbývá → Zdraví). Myš: po 0,26 s, do karty jde najet, klik na dlaždici vede, kam vedl; klávesnice: Tab ji ukáže, šipka dolů
skočí dovnitř, Esc zavře; dotyk (iPad, kroužky na telefonu): klepnutí kartu ukáže a nikam nevede, druhé klepnutí nebo
klepnutí jinam ji zavře, dál tlačítkem v kartě. Stejný vzhled má **bublina s hodnotou** u grafů a drobných údajů (výsledek
týmu v kartě Fotbal, předpověď u dne a svátek v kalendáři) – jedna komponenta, karta s okrajem, stínem a šipkou; nepřetéká
z obrazovky, v tmavém režimu o stupeň světlejší plocha. Obsah karet skládá `app.js` (`kartaPocasiHtml`, `kartaZdraviHtml`,
`kartaNeprectenychHtml`) a `krouzky.js` (`kartaKrouzkuHtml`) přes `bubliny.registruj`; prvek dostane `bubliny.karta('druh')`.

**Pravé tlačítko a vyjeté karty po celé aplikaci** (Michal 11. 10.: „jednoduché vychytávky, co by bylo vhodné usnadnit a zrychlit
tím, že se klikne pravým … denní kroužky a najetí na to se mi líbí“). Nabídka je všude stejná (`js/nabidka.js`; na dotyku dlouhé
podržení, z klávesnice Shift+F10 / klávesa nabídky, šipky a Enter); skládá ji modul, kterému prvek patří, přes `nabidka.pripoj`.
Jen akce, které aplikace už má – mazání se ptá nebo má v oznámení Vrátit:
- **Kalendář a týden na Přehledu** – událost: Otevřít, Upravit, Duplikovat na zítra (Vrátit kopii smaže), Duplikovat na jiný
  den… (formulář o týden dál), Kopírovat („so 17. 10. 14:30 Název, místo“), Navigovat (Apple Mapy / Mapy Google), Kopírovat
  místo, Smazat (obyčejná hned s Vrátit – založí ji znovu; opakovaná a s hosty s dotazem; kalendáře z iPhonu jen ke čtení);
  den: Nová událost / zápas v ten den, Otevřít v Kalendáři, Ukázat týden; **svátek**: přání přes WhatsApp, SMS / iMessage,
  Kopírovat přání, Přidat / Odebrat z oblíbených (`jmeninyUlozit`).
- **Fotbal** (Přehled i stránka) – zápas: Rozbalit detail, Tabulka a zápasy, Otevřít na fotbal.cz, Kopírovat výsledek, Plakát
  k zápasu (Plakáty na tom víkendu), Přidat do kalendáře… (předvyplněný formulář, jen tým, který se do kalendáře nepřidává sám),
  Navigovat (venku); řádek tabulky: Kopírovat řádek / celou tabulku.
- **Zdraví** – doplněk: Odškrtnout / Zrušit dnes, včera (ukázaný den), všechny hlavní naráz (oznámení s Vrátit); jídlo:
  Zopakovat dnes, Upřesnit pro Clauda… (Odpovědět Claudovi…, když se ptá), Přesunout na jiný den…, Kopírovat, Smazat; den
  v týdnu Pití a jídlo: +0,25 / +0,5 l a jídlo k tomu dni;
  doplňky v pásku týdne: odškrtnout vše; váha: Kopírovat, Smazat zápis.
- **Auto** – zápis: Upravit, Zopakovat tankování (stejná cena za litr a stanice) / výdaj, Fotka účtenky, Kopírovat, Smazat jen
  u posledního zápisu listu (motor jinak nesmí).
- **Reely a Plakáty** – Kopírovat popisek, Přehrát video / Stáhnout obrázek, Vytisknout, Zveřejnit teď / Naplánovat / Změnit
  čas / Zrušit plán (jen kde je to tlačítko), Na Instagramu, Označit jako zveřejněné, Popisek od Clauda, Vrátit podle
  rozlosování. V textu popisku zůstává nabídka prohlížeče (označit a kopírovat ručně).
- **Karty Přehledu** (myš, klávesnice) – Otevřít stránku a **Obnovit jen tuto část** (s účtem server obnoví jen tu oblast).
- **Pošta** – navíc Přeposlat, Odpovědět všem (jen u zprávy pro víc lidí), Nový e-mail odesílateli a Kopírovat adresu
  (z načteného detailu); i pro pracovní poštu WEDOS.

**Vyjeté karty navíc** (myší po najetí, klávesnicí fokusem; kde klepnutí něco dělá – událost, zápas, doplněk, zápis auta –
na dotyku klepnutí dělá dál svoje a karta je jen myší, `bubliny.karta(druh, jenMys, klic)`): **událost** (čas od–do, místo,
kalendář, hosté, popis, předpověď, Upravit / Otevřít), **den v měsíci** (co v něm je, i co se do buňky nevešlo, svátek,
předpověď), **výsledek zápasu** (skóre, poločas, diváci, střelci a karty), **další zápas** (odpočet, místo, předpověď),
**řádek tabulky** (celkem / doma / venku, forma posledních 5 u nás, zápasy s námi u soupeře), **doplněk** (dávka, kdy, týden
po dnech), **vážení** (rozdíl proti minulému ve stejnou dobu, plán k cíli), **tankování** (ujeto a spotřeba od minula, Kč/km,
cena proti průměru), **stav na Instagramu** (kroky s časy) a na Zdraví **Kroužky · tento týden** – 7 dní malých kroužků
(voda, bílkoviny, pohyb, doplňky), klepnutí / najetí = karta dne jako u kroužků na Přehledu s tlačítkem na Pití a jídlo.

**„1 hoří“ → ten e-mail** (Michal 10. 10.): dlaždice Nepřečtené, „Hoří“ v kartě, „n hoří v poště“ v zelené kartě na telefonu
i Ukázat v okně Co je nového – hoří-li jeden e-mail, klepnutí ho rovnou otevře (na PC v Poště s filtrem Hoří a e-mailem vedle,
na užším displeji v panelu), hoří-li víc, otevře Poštu jen s hořícími (`horiAtr`, `otevriHorici` v app.js).

## Schránka
Poznámky z iPhonu (zkratka „Pro Clauda“) i z aplikace; Claude je zpracovává každých 10 minut 7–22 h (od 20. 10., dřív půlhodinu; skill `asistent-schranka`).
U položky: **Dopsat** (i k vyřízené – vrátí se ke zpracování), **Nadpis**, **Téma** (práce, osobní, fotbal, zdraví,
domov, nákup – filtr nahoře), **Smazat** (bez dotazu – koš na Disku, v oznámení Vrátit). Diktát typu „pozvi Petra na schůzku v úterý
v deset“ nebo „napiš trenérovi, že…“ Claude převede na **návrh** – limetková karta **Založit událost** / **Napsat e-mail**
otevře předvyplněný formulář; nic se neodešle, dokud ho Michal neuloží / neodešle.

**Rychlý zápis** (bez čekání na Clauda): když poznámka v poli zní jako schůzka nebo zpráva – „schůzka s Petrem zítra
v 10 na 2 hodiny“, „pozvi Janu na poradu ve středu v půl deváté“, „napiš Petrovi, že v úterý nepřijdu“ – pod polem se
hned nabídne **Do kalendáře** / **Napsat e-mail** (`js/rozbor.js`, čeština bez AI, nic neodesílá). Po uložení události
nebo odeslání e-mailu se poznámka smaže; **Uložit** ji pořád pošle do schránky. Stejně tak diktát z iPhonu, který
Claude ještě nezpracoval: u položky je štítek **Rozpoznáno: událost** a v detailu **Založit událost** („zítra“ se počítá
od chvíle diktátu). Po uložení se k položce připíše „Událost založena: …“ a Claude vyřídí jen zbytek diktátu.

V hlavičce je, kdy Claude schránku naposledy zpracoval (podle `PREHLED.md`); když u Clauda něco čeká přes 3 hodiny a
schránka se mezitím nezpracovala, ukáže se upozornění (naplánovaná úloha běží jen na zapnutém PC). U tvého úkolu jde
nastavit **Termín** (dnes, zítra, za 3 dny, příští pondělí, za týden, bez termínu). Claudovy odpovědi mají klikací
odkazy, **tučné** písmo a odrážky. Vyřízené jsou ve „Vše“ sbalené na posledních 5.

**Stránka** (Michal 9. 10.: „je taková prázdná“): vlevo pole pro Clauda, filtry a seznam, vpravo **Týden v číslech**
(zadáno a vyřízeno za 7 dní, čeká na tebe – čísla s ↗ na filtr, sloupce zadaných poznámek po dnech, kdy Claude
naposledy zpracoval schránku), **Moje poznámky**, **Termíny** (po termínu nahoře, klepnutí úkol otevře) a **Nápady na
později** (ve „Vše“ jen tady, ve filtru Nápady v seznamu). Od 1180 px dva sloupce, iPad na výšku a telefon pod sebou.
**Pravé tlačítko** (na dotyku dlouhé podržení) na položce – v seznamu i na Dnes (Odpověděl jsem, Vyžaduje pozornost):
Otevřít, Hotovo / Vyřízeno / Zahodit, Dopsat / Navázat, **Smazat** (`js/nabidka.js`; motor `schrankaSmazat` /
`schrankaObnovit` – jen poznámky ze stromu schránky).

**Konverzace jako chat** (od 20. 10.): rozbalená položka ukáže diktát a odpovědi pod sebou jako chat (ty vpravo, Claude
vlevo fialově, návrh od Clauda u jeho zprávy), pod nimi rychlé odpovědi (Udělej to · Hotovo · Termín · Zahodit) a pole
na odpověď u každé položky – Enter na PC odešle, Shift+Enter nový řádek, na telefonu tlačítko. Odeslaná zpráva je hned
v konverzaci, položka zůstane otevřená (přesune se ke Claudovi a stránka k ní dojede). **Odpovědět hned** (motor
`schrankaHned` → soubor `.hned` ve schránce): tlačítko se ukáže, až na PC poběží hlídač
(`NASTROJE\asistent\schranka\hlidac_hned.py`, píše `.hlidac`) – zatím nezapnutý, čeká na Michalovo rozhodnutí
(spouštěl by Clauda bez dozoru).

**Moje poznámky** (Michal 9. 10.: „poznámka sám pro sebe na později … na hlavní stránce pro mě“): zkratka „Pro mě“
v iPhonu, „+“ → Moje poznámka, pole na kartě (Enter). Jen pro Michala, Claude je nečte: `CLAUDE_SCHRANKA/MOJE` (stejný
tvar jako NOVE), hotové `MOJE/HOTOVO`, smazané do koše. Karta na Dnes (5 nejnovějších) a vpravo ve Schránce: kroužek =
Hotovo (Vrátit), klepnutí na text = celý text s odkazy, ⋯ / pravé tlačítko = Hotovo, Předat Claudovi (poznámka do
schránky), Kopírovat text, Smazat (Vrátit). Motor: `schranka` posílá i `moje` (nejvýš 50), akce `mojePridat`,
`mojeHotovo` (`zpet` = vrátit z hotových), `mojeSmazat` (`js/moje.js`).

## Pošta jako případy
**Náhled příloh** (od 20. 10.): klepnutí na přílohu v detailu e-mailu z Gmailu otevře okno s náhledem – PDF stránku po
stránce (pdf.js 4.10.38 v `js/vendor`, ověřené npm × cdnjs, načte se až při prvním náhledu a pak jde i bez sítě),
obrázek celý, jiný soubor jen **Stáhnout** (na telefonu **Uložit / sdílet**). Zoom − / % / +, **Otevřít v prohlížeči**
(PC – hledání v textu, tisk), **Otevřít v Gmailu**. Motor `postaPriloha {zprava, i, nazev}` → base64 (nejvýš 15 MB),
načtené přílohy si aplikace pamatuje do zavření (~60 MB). Pracovní pošta z WEDOS náhled zatím nemá. Typ se pozná
**podle obsahu souboru** (`typPodleObsahu`), ne podle názvu – co není PDF ani obrázek, jde jen stáhnout.
**Od koho a kam** (od 29. 12.): otevřená zpráva ukazuje i skutečnou adresu odesílatele, a když má odpověď odejít na jinou
doménu, je u ní varování. Dokud Michal neklepne Zobrazit, nenačte se z webu nic – obrázky, písma ani styly.
**Klid při klikání** (od 20. 10.): čip filtru s nulou zůstane (ztlumený), počet u záložky a skupiny drží místo,
otevřený e-mail zůstane v seznamu filtru (Nepřečtené…) do změny filtru a překreslí se jen změněné řádky.

Nápad převzatý z poštovního klienta [Mailer](https://www.fastmailer.one/) (pravidla jsou vlastní): každá konverzace
v Doručené poště má stav, který motor určí hned a bez AI:

| Stav | Kdy |
|---|---|
| **Hoří** | výslovná naléhavost nebo nahlášený problém od známých, termín do 48 hodin |
| **Čeká na tebe** | někdo po tobě něco chce („prosím“, „pošlete“, „k připomínkám“…), nebo osobní zpráva od známého |
| **Otázka** | ptá se, ale nic nežádá |
| **Čekáš na ně** | poslední jsi psal ty (ne krátké „díky“, ne hromadně, ne na automatické adresy) |
| **Řeší se** | živá konverzace, ve které se od tebe teď nic nečeká |
| **Informace** | oznámení, automatické zprávy, kategorie Aktualizace; konverzace uzavřená tvým „díky“ |

**Hotovo** = archiv, **Připomenout** = odložení (vrátí se v den termínu) + úkol do schránky, **Spam**, **Vrátit**.
Ve vlákně je **nejnovější zpráva nahoře** a pod ní **návrh odpovědi od Clauda** (nebo Další krok) – nejdřív čtení, pak
odpověď (Michal 9. 10.). **Řádek seznamu** = odesílatel, předmět, text a čas; stav jen barevným proužkem vlevo (hoří
korálová, čeká na tebe zelená, otázka žlutá – název a důvod v popisku), návrh od Clauda malou ikonou ✦, účet drobně jen
v zobrazení „Oba účty“. Náhled je bez hlaviček přeposlání a citací (motor `nahledZpravy_`, starší kopie čistí aplikace).
**Skupiny (štítky Gmailu)** jsou druhá lišta pod záložkami: čip s počtem nepřečtených, podštítek hned za rodičem
(„/ PATRIOT“), klepnutí = konverzace skupiny i archivované, znovu klepnutí = zpět; na telefonu se lišta posouvá do strany.
**Přetažení e-mailu myší na skupinu** = „Přesunout do“ (štítek + pryč z Doručené, ve výběru jiné skupiny i ta odebrána),
oznámení „Přesunuto do X · Vrátit“; vybrané e-maily jdou přetáhnout všechny naráz. **Podpis** (osobní / pracovní) se
vloží do psaní; v poli Komu i u hostů události **našeptává** lidi, kterým jsi psal. Hledání v celé poště rozumí českým
filtrům (`od:`, `předmět:`, `má:přílohu`, `po:1.10.2026`…).
Klávesy na PC: `j`/`k`, `e` hotovo, `b` beru na vědomí, `h` připomenout, `v` přesunout, `u` nepřečtené, `x` vybrat,
`r` odpovědět, `a` všem, `f` přeposlat, `c` nový, `/` hledat, `1`–`6` sekce; s výběrem `e` / `b` / `u` / `i` (přečteno) /
`v` / Delete pro celý výběr a Esc výběr zruší.

**Ať e-maily „nevisí“** (Michal 10. 10.):
- **Pravé tlačítko na e-mailu** (na iPadu a telefonu dlouhé podržení – v Poště, v kartě Pošta na Dnes i na telefonu na
  Dnes; `js/nabidka.js`): Otevřít, Označit jako přečtené / nepřečtené, Hotovo, Beru na vědomí, Přesunout do skupiny…,
  Připomenout…, Odpovědět, Odpovědět všem (jen u zprávy pro víc lidí), Přeposlat, Nový e-mail odesílateli a Kopírovat adresu
  (až je detail načtený – přednačtení), Vybrat, Spam, Smazat (koš). Bez potvrzování – Hotovo, Spam, Smazat a Beru na vědomí mají
  v oznámení **Vrátit**. U pracovní pošty WEDOS nejsou skupiny, Připomenout ani Spam.
- **Beru na vědomí** = konverzace přestane hořet a čekat na tebe (stav informace, důvod „bereš na vědomí“, v řádku oko,
  v detailu „předtím: Hoří – …“), přečte se a zůstane v Doručené; **nová zpráva** ji vrátí do normálního stavu. Pamatuje
  si to motor (vlastnost `POSTA_VEDOMI` = { id: čas poslední zprávy }, nejvýš 240 za 100 dní) a server WEDOS – platí na
  všech zařízeních, v počtech na Dnes (nepřečtené, hoří, čeká), v ntfy „Hoří“ i v podkladech pro návrhy od Clauda.
  Tlačítko je i v detailu (oko) a v kartě **Další krok** – tam vždy i **Hotovo** (Michal: „abych si to označil za hotové“).
- **Výběr víc e-mailů:** na PC zaškrtávátko místo avataru (při najetí), **Ctrl/⌘+klik** přidá, **Shift+klik** vybere
  rozsah, obyčejné klepnutí e-mail otevře a výběr zruší; na dotyku nabídka → Vybrat, pak klepnutí vybírá. Nad seznamem
  tmavě zelená lišta (Hotovo, Beru na vědomí, Přečteno, Nepřečteno, Přesunout do…), na PC vpravo přehled vybraných
  s popisky; pravé tlačítko na vybraném řádku = akce pro celý výběr. Gmail jedním dotazem (`postaOznacit`, u přesunu
  `postaPresunout` s `ids`), WEDOS jedním voláním serveru.
- **Rychlé akce na řádku** (najetí myší, v Poště i v kartě Pošta na Dnes): Beru na vědomí a Hotovo – řádek zmizí,
  oznámení s Vrátit.
- Změny se v seznamech projeví hned; data z motoru, která vznikla souběžně se zápisem, je na chvíli nevrátí (aplikace
  je do potvrzení – nejvýš 3 minuty – použije znovu).

**Rychlé otevření** (Michal 9. 10.: „vždy posledních 10 mít načtených“): když je aplikace v klidu, jde jedním dotazem
`postaDetaily` až 10 konverzací, které Michal nejspíš otevře (v Poště seznam, jinde Vyžaduje pozornost), a jen ty, jejichž
detail v zařízení chybí nebo je starší než souhrn (čas poslední zprávy, návrh od Clauda). Motor detaily drží v mezipaměti
`detail:<id>` (6 h) podle otisku „počet zpráv:čas poslední“ – beze změny Gmail nevolá; nic neoznačí jako přečtené.
Klepnutí pak ukáže detail hned (v testu 36 ms proti 1,9 s) a motor jen označí přečtené (`oznacit`). Detaily přežijí
přenačtení stránky (sessionStorage). **Upozornění Googlu na chyby Apps Scriptu** zůstanou v seznamu jako informace, ale
nesvítí na Dnes, nepočítají se do nepřečtených, nejdou do ntfy ani do podkladů pro přehled od Clauda (`tiche`).
**Pracovní bez pošty**: místo prázdné stránky vysvětlení (přeposílání z WEDOS) a tlačítko do Nastavení → Pošta.

**Záložky jako v Gmailu** (Michal 5. 10.): **Primární · Aktualizace · Promoakce · Sociální sítě · Fóra** s počtem
nepřečtených. Primární a Aktualizace jsou z Doručené (motor u konverzací z kategorie Aktualizace posílá `aktualizace`),
ostatní se načtou až na klepnutí (`postaKategorie`, v Doručené za 30 dní, 5 min v mezipaměti; čísla `pocty` posílá motor
s poštou). V záložkách kromě Primární je **Označit vše jako přečtené** (`postaPrectene`, nejvýš 100). **Přesunout do
skupiny** (tlačítko u konverzace, klávesa `v`, přetažení na skupinu, dlouhé podržení) = štítek Gmailu + pryč z Doručené jako
„Přesunout do“ v Gmailu; jde i jen přidat štítek nebo ho odebrat (`postaPresunout`), pole **Nová skupina** štítek rovnou
založí (`novy: true`); od motoru 2026-10-09.4 i `odebrat` (štítek, který konverzace ztratí) a `doDorucenych` (Vrátit).
Skupiny jsou v liště pod záložkami. Přehled od Clauda prochází i skupiny z vlastnosti `PREHLED_STITKY`
(výchozí `VÝVOJ`), aby selhání automatizací neutekla, ani když je filtr dá mimo Doručenou.

**Denní limit Gmailu** (5. 10. vyčerpaný – server obnovuje poštu každých 10 minut): souhrny konverzací se skládají ze
zpráv jednoho `getMessagesForThreads`, metody vlákna (`isUnread`, `getLastMessageDate`, `isImportant`…) jsou každá
zvlášť volání a v seznamech se nepoužívají (testy je počítají). Motor si pamatuje otisk Doručené (pořadí vláken,
nepřečtená, návrhy od Clauda) – beze změny vrátí uložený seznam a zprávy nenačítá.

**Přehled od Clauda** (balast přečte Claude): motor jednou za 4 hodiny (7–22 h, spouštěč `instagramKazdych10Min`) zapíše
konverzace z Aktualizací, Promoakcí, Sociálních sítí a Fór za 2 dny (odesílatel, předmět, začátek textu bez odkazů) do
`CLAUDE_SCHRANKA/POSTA_K_PREHLEDU.json`; naplánovaná úloha „Návrhy odpovědí a přehled pošty“ z nich napíše
`POSTA_PREHLED.json` – **Vyřiď** (zásilka, platba, bezpečnost účtu, selhání automatizací…), **Mohlo by tě zajímat**
(nejvýš 5, přísně) a **Ostatní stručně** po skupinách. Aplikace ho ukáže nahoře v Poště (v Primární jen Vyřiď a Zajímavé),
položka jde skrýt (pamatuje se v zařízení).

**Návrhy odpovědí od Clauda:** motor zapíše konverzace, které čekají na odpověď (hoří, čeká na tebe, otázka), do
`CLAUDE_SCHRANKA/POSTA_K_ODPOVEDI.json` (jen při změně, nejvýš 15). Naplánovaná úloha „Návrhy odpovědí“ (skill
`asistent-posta-odpovedi`, každou hodinu 7–21 h) k nim napíše návrh do `CLAUDE_SCHRANKA/ODPOVEDI/<id>.json`. V seznamu
je malá ikona ✦, v konverzaci pod e-mailem karta **Použít a upravit** (psaní s textem a podpisem) / **Zahodit**. Odesílá
vždy Michal; po odeslání odpovědi se návrh zahodí sám. Nastavení → Pošta: osobní i pracovní / jen osobní / vypnuto.

## Kalendář
- **Čtení:** zobrazené kalendáře Google + kalendáře z iPhonu (iCloud) přes soukromý odkaz (Nastavení → Kalendáře).
  Motor rozbaluje i opakované události. **Druhy** kalendářů (osobní, práce, fotbal, rodina, ostatní) – filtr nahoře
  v Kalendáři, skupiny v pravém panelu, změna v Nastavení → Kalendáře.
- **Zápis:** nová událost, úprava, smazání, opakování, připomenutí, **pozvánky e-mailem** (skupiny hostů) – jen do
  vlastních kalendářů Google (do iCloudu Apps Script zapisovat neumí).
- **Zápasy klubu:** fotbal.cz je za ochranou Cloudflare (servery Googlu ho nestáhnou) → zápasy stahuje nástroj v Michalově
  Chromu (`CLAUDE_PRACOVNI\NASTROJE\asistent\fotbal_cz`) do `CLAUDE_SCHRANKA/FOTBAL.json`. V Kalendáři (pravý panel)
  nebo v Nastavení se zapnou týmy → zápasy v kalendářích „⚽ A-tým / B-tým / Dorost“ (štítek s id zápasu – přeložení
  a výsledek se přepíšou, nic se nezdvojí). Ruční zápas: šablona Zápas ve formuláři.
- **Docházka dorostu (Týmuj):** u proběhlých tréninků a zápasů dorostu je v týdnu „18/21“ a v detailu počty (přišlo,
  omluveno, neomluveno) a jména bez omluvy. Zdroj: synchronizace Týmuj na webu dorostu (Firestore), motor čte souhrn
  (akce `dochazka`, 30 min v mezipaměti); texty omluv se do aplikace nepředávají.

**Kalendáře a svátky** (tlačítko Kalendáře na liště, na PC i boční panel): zaškrtnutí, které kalendáře ukazovat – jen v sekci
Kalendář a v tomhle zařízení (`asistent.kal.skryte`), „jen tento“, „Ukázat všechny“; úplné vypnutí kalendáře (motor ho
nenačítá) zůstává v Nastavení → Kalendáře. Pod kalendáři je sekce **Svátky** se dvěma řádky se zaškrtnutím (zase jen
v Kalendáři a v zařízení): **Jmeniny** (`js/jmeniny.js` – občanský kalendář podle české Wikipedie; šedě a bez místa navíc:
v měsíci vpravo vedle čísla dne, v týdnu pod datem, v nadpisu dne; `asistent.kal.jmeniny`) a **Oblíbení lidé**
(`asistent.kal.oblibeni`) – jejich svátek je celodenní položka sekce Svátky: korálový čip ★ v měsíci a v „celý den“
v týdnu, řádek „svátek · ★ jméno · vztah“ v seznamu dne a v Seznamu (i den bez událostí), na telefonu ★ v buňce a v pruhu
dnů – bez upozornění. Karta **Brzy má svátek** (boční panel, na telefonu a iPadu pod měsícem) ukáže oblíbené se svátkem
do 30 dní, klepnutí otevře ten den. **Týden na Dnes** má u každého ze 7 dní řádek se svátkem (i bez událostí, oblíbený ★
korálově); klepnutí na den otevře kalendář na něm.

Oblíbení (`jmeninyUlozit`, vlastnost `JMENINY_OBLIBENI`, chodí s `info`, nejvýš 60) se přidávají v okně Kalendáře a svátky
**hromadně**: „Pepa (děda), Verča, Saša – kolegyně“ – víc jmen oddělených čárkou (nebo „a“), vztah v závorce či za pomlčkou.
Náhled hned při psaní: domácké tvary převede na jméno z kalendáře (Pepa → Josef, Honza → Jan, Verča → Veronika –
slovník `DOMACKE_ZDROJ` v `js/jmeniny.js`), jiný pravopis taky (Kristina → Kristýna), nejednoznačné nabídne k výběru (Saša
→ Alexandr / Alexandra), jméno bez svátku řekne nahlas (s podobnými jmény), duplicity přeskočí a známému bez vztahu vztah
doplní; vše se uloží jedním voláním (co přidat nešlo, zůstane v poli k opravě). Státní svátky jsou kalendář Googlu.

## Fotbal
Stránka **Fotbal** (levý pruh, na telefonu šipka v kartě Fotbal na Dnes): přepínač týmů, souhrn místa v tabulce,
**další zápas**, **výsledky** s góly (minuta, střelec, vlastní góly, penalty) a kartami po rozkliknutí, **zbývající
zápasy**, **tabulka** celkem / doma / venku s naším řádkem, **střelci a karty** týmu za sezónu a odkazy na celou tabulku
a celé rozlosování na fotbal.cz. Data: `FOTBAL.json` verze 2 (tabulky + detaily zápasů) z nástroje
`NASTROJE\asistent\fotbal_cz` (naplánovaná úloha „asistent-fotbal“ v Michalově Chromu; detaily jen nových zápasů).

## Reely
Stránka **Reely** (levý pruh, tlačítko „Reely“ na stránce Fotbal a v kartě Fotbal na Dnes). Michal 15. 10.: „lépe
uspořádáno … primárně jen to, co čeká na Instagram … vše překliknout, až když budu chtít“ →
- přepínač **Nevydané · Zveřejněné · Vše** (+ týmy), výchozí **Nevydané**: nahoře **Naplánované** (chyba, zveřejňuje se,
  pak podle času vydání), pod nimi **Čeká na Instagram** od nejnovějšího; volba se pamatuje v zařízení;
- seznam malých karet (náhled, tým, zápas, datum, stav) přes celou šířku v mřížce; klepnutí na kartu otevře **detail
  v okně** – Michal 16. 10.: „dej to doprostřed a ať je to širší“ → na PC (od 1 000 px) široké okno uprostřed (1 200 px,
  nejvýš 90 % šířky a výšky): vlevo velký náhled s tlačítkem přehrát (video na Disku Google, otevře ho jen Michalův účet),
  vpravo průběh zveřejňování, **popisek k úpravě**, **2 návrhy od Clauda**, Instagram (kam, účty se skupinami, čas),
  tlačítka v patičce; Esc, ×, klepnutí mimo okno i Zpět ho zavřou. Na telefonu totéž přes celou obrazovku;
- **skupiny k označení** (Michal 16. 10.: „skupiny … k označení … přidávat si do těch skupin lidi“): tlačítko **Skupiny**
  na stránce Reely (i Nastavení → Instagram) – vytvořit, přejmenovat, smazat s Vrátit, přidat lidi (@jméno + Enter, víc
  naráz oddělených mezerou nebo čárkou), odebrat ×. U „Označit účty“ v okně reelu, plakátu i příběhu z fotky jsou čipy
  skupin: klepnutí přidá všechny členy (bez opakování), druhé je ubere; počet „N / 20“ a přes 20 účtů nic nepřidá.
  Data `REELY/skupiny.json` (píše jen motor – akce `igSkupiny`, `igSkupinaUlozit`, `igSkupinaSmazat`; skupiny jdou
  i s daty `reely` a `plakaty`), jména jen na Disku a v zařízení;
- **jména u účtů a výběr jednotlivců** (Michal 22. 11.: „abych je mohl vybrat a jednoduše doplnit“): ve `skupiny.json` i `jmena`
  { účet: Jméno } (akce `igJmenaUlozit`, `igSkupinaUlozit` s `jmena`). Dlaždice člena ve správě „Jméno @účet“ (celé jméno i účet, skupiny přes celou šířku okna), klepnutí = upravit
  jméno; člen jde přidat i se jménem. Pod polem účtů **Vybrat lidi**: hledání jménem i @účtem bez diakritiky, filtr skupin,
  klepnutí přidá / ubere jednoho člověka, limit 20; **+ Přidat člověka** (účet, jméno, skupiny) ho uloží a hned vybere;
- **adresář lidí** (22. 11.: „dej mi tam možnost přidávat z těch, co mám již obsaženo – abych měl seznam celkový“): okno Skupiny je na PC
  skoro přes celou šířku (karty ve 3–4 sloupcích) a má záložky **Skupiny · Lidé**. Lidé = všichni s účtem (i bez skupiny) + **lidé bez
  účtu** (`skupiny.json` → `bezUctu`, akce `igBezUctuUlozit`): hledání, filtr Bez skupiny / Bez účtu, počty, skupina zaškrtnutím u člověka,
  upravit jméno, smazat úplně s Vrátit (`igClovekSmazat` / `igClovekObnovit`), u člověka bez účtu pole @účet → účet do navržených skupin.
  V kartě skupiny **Přidat z adresáře** (víc lidí po sobě). Lidé bez účtu ve výběru k označení nejsou;
- **popisek**: pole přímo v detailu, uloží se 700 ms po psaní (akce `reelPopisekUlozit` → `REELY/upravy.json`, píše jen
  motor), štítek „upraveno“, počítadlo do 2 200 znaků, **Vrátit původní** (popisek z PC); naplánovanému reelu se změní
  i popisek plánu; když se popisek na PC od úpravy změnil, detail to řekne;
- **návrhy od Clauda**: Návrh 1 / Návrh 2 s náhledem a **Použít** (text do pole – uloží se jako úprava, jde dál přepisovat);
  **Nové návrhy** → motor `reelPopisekNavrhy` založí poznámku `…_reel.md` pro Clauda (ve Schránce skrytá), Claude zapíše
  2 varianty do `REELY/popisky_claude.json` (skill `asistent-schranka`, Popisek k reelu);
- na Dnes limetková karta **Reel k vyvěšení**, když je nevydaný a nenaplánovaný reel ze zápasu za poslední týden
  (Na Instagram = detail, Kopírovat a Video jedním ťuknutím; po zkopírování jde v oznámení rovnou označit „Zveřejněno“).

Data dělá domácí PC: nástroj `CLAUDE_PRACOVNI\NASTROJE\asistent\reely\export_reely.py` po dokončení reelu zkopíruje video
do `CLAUDE_SCHRANKA/REELY/videa/` a zapíše `REELY/reely.json` (popisky z `popisky\*.txt`, zápasy podle scénáře
a FOTBAL.json, malé náhledy z výsledkové desky). Motor (akce `reely`) k videím dohledá soubory na Disku a chybějící
výsledek doplní z FOTBAL.json, přidá Michalovy úpravy popisků (`upravy.json`), návrhy od Clauda (`popisky_claude.json`)
a příběhy z fotek; stav „zveřejněno“ drží vlastnost `REELY_STAV` (akce `reelStav`). Exportér píše jen `reely.json`
a `videa/` – úpravy z aplikace nepřepíše. Do Fotek v iPhonu: aplikace Disk → ⋯ → Poslat kopii → Uložit video.

### Reely = Plán (od 16. 11. 2026 pozdě večer – záložka Reely zrušená)
Michal: „nemusí tam být ta stránka Reely asi vůbec, když to budeme mít vždy v plánu“. Stránka Reely má záložky **Plán · Zápasy · Nápady**
(výchozí Plán, uložená volba „Reely“ = Plán). Kde je, co bylo v záložce Reely:
- **reel a Instagram** – v okně dílu (klepnutí na kartu, Naplánovat, Na řadě, karta „Reel k vyvěšení“ na Přehledu, oznámení na PC, mini okno, hledání,
  nabídky): popisek s návrhy, Kam (Reel · Reel + příběh · Jen příběh), účty se skupinami, čas (předvyplněný z termínu dílu), Zveřejnit teď /
  Naplánovat / Uložit změny / Zrušit plán, průběh, Už je venku, Kopírovat popisek, Video – stejné části z `js/reely.js` (`instagramReelu`),
  okno se nezavírá a karta se hned posune do Naplánováno / Vyvěšeno;
- **reely, které nepatří žádnému dílu** – sloupec **Mimo plán** (motor je přidá při čtení, nic nezapisuje; přetažením do vlny vznikne vlastní díl s reelem);
- **Skupiny** a **Nový příběh** – na liště Plánu, příběhy z fotky v krátkém pruhu nad sloupci; **filtr týmů** Všechny · Áčko · Benfika · Dorost na liště;
- **plakáty víkendů** – sloupec **Plakáty** (odvozené z dat Plakátů, Otevřít plakát → stránka Plakáty na ten víkend);
- **návrhy popisku jdou rovnou upravovat** (od 17. 11.): v okně dílu je jedno pole, nad ním Návrh 1 · Návrh 2; prázdný popisek se předvyplní Návrhem 1
  (uloží se při první úpravě nebo při Naplánovat / Zveřejnit), přepnutí vlastního textu jde vrátit;
- **Nachystat klipy** (od 17. 11.) – u dílu V plánu s reelem a zápasem: okno s odkazem na zápas ve Veu (předvyplněný z auditu zápasů) a poznámkou
  pro Clauda → `reelNachystat` → skrytá poznámka `…_pri.md` (`plny: ano`, `pc: domaci`) – domácí PC stáhne góly, spočítá dráhy a pošle náhledy;
  na kartě pak „Klipy chystá Claude“, později Upravit dráhy;
- starý motor bez akcí plánu → dosavadní seznam reelů s detailem (nouzový režim).
Přetahování: pilulka s termínem a názvem, cílová vlna plnou barvou s „Přesunout do: …“, „tady je teď“, karta po puštění zabliká.

### Reely – zimní plán (záložky Plán · Zápasy · Nápady, od 16. 11. 2026)
Stránka Reely má nahoře záložky **Reely** (hotové reely, výchozí) · **Plán** · **Zápasy** · **Nápady**; volba se pamatuje
(`asistent.reely.zalozka`). Plán = díly zimního seriálu: na PC sloupce podle stavu (V plánu · Nachystáno · Dráhy hotové · Reel hotový ·
Naplánováno · Vyvěšeno), na telefonu jeden seznam podle termínu se štítkem stavu a filtrem. U dílu podle stavu Editor drah (jen domácí PC,
rovnou na skupině / týdnu), Dráhy hotové, **Udělej reel** (poznámka pro Clauda na domácím PC), Naplánovat / Otevřít reel, Vyšlo (karusel,
příběh), termín, poznámka; nahoře Posunout vlnu a Nový díl. Zápasy = tři sloupce Áčko · Dorost · Benfika se střelci a stavem na Instagramu,
Nápady = zásobník, Do plánu s termínem, vlastní nápad. Reel bez videa (z PC zatím jen popisek) se v záložce Reely ani na Přehledu neukazuje.

Data na Disku `CLAUDE_SCHRANKA/REELY/`: `plan.json` a `zapasy_audit.json` píše jen Claude, `vyroba.json` jen domácí PC (`export_reely.py`
– klipy, ruční dráhy z `drahy/_rucne.json` editoru, deska, popisek, reel), `plan_moje.json` jen motor (Michalovy změny: termíny, poznámky,
Dráhy hotové, Vyšlo, vlastní díly a nápady). Motor: `reelyPlan`, `reelyPlanUlozit`, `reelUdelat` (`…_vyr.md`, `plny: ano`, `pc: domaci`).
Čisté funkce `js/reely_plan.js` (test `node testy/test_reely_plan.mjs`), stránka `js/reely_plan_stranka.js` + `reely_plan.css`.

**Editor drah** (Upravit dráhy u dílu, `js/drahy_editor.js` + `drahy_editor.css`): stejné ovládání jako místní `editor.html` na domácím PC (● Nahrávat dráhu a vést výřez ukazatelem nebo prstem, klepnutí nebo tažení na zastaveném videu posune plynule celý úsek kolem toho času, **Rychlá oprava** = tři klepnutí před gólem, v gólu a po něm místo vedení celé dráhy, ←/→ po snímcích, mezerník, 1–5 rychlost, R, ořez, graf), vedle živý výřez 3 : 4 (zápasy od února 2027 9 : 16, dráha se ukládá stejně). Video je malý náhled bez zvuku (`REELY/klipy/`, `klipy.json` – domácí PC), dráhy se ukládají ve zdrojových px do `REELY/drahy/<klip>.json` (`reelDrahaUlozit`, jen motor) a domácí PC si je při `export_reely.py` převezme (novější vyhrává).

**Okno dílu** (klepnutí na kartu nebo na Na řadě, `js/dil_okno.js`): náhled reelu / snímky karuselu (`REELY/karusely/<díl>/`) / klipy, popisek na Instagram (ukládá se sám), 2 návrhy od Clauda (`REELY/popisky_claude.json`, klíč = reel dílu nebo `dil_<id>`), poznámka pro Clauda a Požádat o nové návrhy, moje poznámka. Popisek dílu s hotovým reelem je popisek reelu (stejný jako v detailu reelu), jinak se drží v `plan_moje.json`; na kartě dílu jsou z něj dva řádky.
**Karusel na Instagram** (Michal 31. 12.: „přidej ta tlačítka“; `js/dil_karusel.js`): v okně dílu se snímky (2–10) je Zveřejnit teď, Naplánovat (čas z termínu dílu), Uložit změny a Zrušit plán. Jde stejnou cestou jako obrázky ze Studia (`studioUlozit` / `studioKrok` / `studioZrusit`, je i ve Studiu → Odeslané), díl a položku spojuje otisk z id dílu. Změna popisku nebo snímků po naplánování jde na Instagram až po Uložit změny (okno na to upozorní). Po vyjití se díl sám označí Vyšlo.
**Uložit snímky** (Michal 31. 12.: „stáhnu si to a nasdílím“): pod galerií karuselu uloží všechny snímky naráz (telefon = nabídka sdílení → Uložit obrázky, PC = stažení), vedle je Kopírovat popisek.
**Snímky karuselu a zpětná vazba** (Michal 22. 11.: „můžu na webu si ty fotky zvětšit a dát ti k tomu zpětnou vazbu vždy?“): klepnutí na snímek otevře prohlížeč přes celé okno (← →, klávesy, tažení na telefonu, Esc / ×), vedle snímku (telefon pod ním) pole „Co na tomhle snímku upravit“ – každý snímek svou poznámku, ukládá se sama (`dilSnimekPoznamka` → `plan_moje.json` u dílu `snimky`). **Poslat Claudovi N poznámek** pošle všechny neodeslané naráz (`dilSnimkyPoslat` → skrytá poznámka `NOVE/…_kar.md`). Claude po úpravě zapíše `REELY/karusely/<díl>/vyrizeno.json` (`{ "<číslo>": { kdy, text } }`) – poznámka je pak „hotovo“ s jeho odpovědí. Tečky v galerii mají barvu stavu (neodeslaná / odeslaná / vyřízená), na kartě „N poznámek ke snímkům“, dokud nejsou vyřízené; přegenerované snímky se načtou samy (čas změny souborů), jinak tlačítko Načíst snímky znovu.

### Příběhy na Instagram (od 15. 10.)
- **Jen příběh** u reelu i plakátu (Kam: Reel · Reel + příběh · Jen příběh; u plakátu Příspěvek · Příspěvek + příběh ·
  Jen příběh): kontejner STORIES bez příspěvku a bez popisku; video do příběhu nejvýš 60 s (delší reel motor odmítne).
  Reel, který vyšel jen v příběhu, jde potom naplánovat i jako reel. Vyšlý příběh: „příběh vyšel <kdy>“ (po 24 h zmizí).
- **Zmínky**: účty z pole Označit / Zmínit účty (bez @ nebo s ním, nejvýš 20, kontrola tvaru v aplikaci i v motoru) jdou
  u příspěvku jako označení a v příběhu jako zmínky (`user_tags` jen se jménem). Dokumentace IG User Media je pro příběhy
  uvádí u přihlášení přes Facebook; přihlášení přes Instagram (náš motor, graph.instagram.com) je výslovně nemá a vývojáři
  hlásí chybu „An unknown error has occurred“ – motor proto příběh se zmínkami, který Instagram odmítne, zkusí znovu bez
  nich (příběh vyjde, aplikace ukáže „bez zmínek“). Jen veřejné účty, které Michal sám zadá.
- **Reel + příběh: účty jen v příběhu** (od 30. 11., motor 2026-11-30.2; Michal: „chtěl bych to dávat na příběh s těmi
  označeními, příspěvek nepotřebujeme mít označen“): jde-li reel i do příběhu, `user_tags` dostane jen kontejner příběhu
  (zmínky), příspěvek je bez označení. Reel bez příběhu se označí na příspěvku jako dřív. Video delší než 60 s do příběhu
  nejde (Instagram kontejner přijme a spadne až při zveřejnění s „Create media fail“) – motor příběh nezakládá, důvod dá
  do `pribehChyba` a účty označí na reelu; okno to říká předem. Plakáty beze změny (označení na obrázku i v příběhu).
- **Krátká ukázka do příběhu** (od 30. 11., motor 2026-11-30.3; Michal: „na příběhu jen část videa a něco přes něj“): PC
  vyrobí `pribeh_<id>.mp4` (`veo-reel\pribeh_ukazka.py`, 15 s s nápisem „Celý sestřih v reelu“), exportér ji dá do
  `REELY/videa` a do `reely.json` (`pribeh_video`, `pribeh_delka_s`). Motor ji u „Reel + příběh“ pošle do příběhu místo
  celého videa (reel má `pribehOdkaz`, `pribehDelka`; platí jen 3–60 s a soubor na Disku) – tím jde do příběhu i reel
  delší než 60 s. Okno plánu napíše „Do příběhu půjde krátká ukázka (0:15)…“. „Jen příběh“ dál posílá celé video.
- **Účty, které označit nejdou** (od 30. 11.; 26. a 29. 11. kvůli nim nevyšly dva naplánované reely): když Instagram
  kontejner odmítne s „The following user(s) cannot be accessed: a, b“ (soukromý nebo neznámý účet), motor ho založí znovu
  bez vyjmenovaných účtů – příspěvek i příběh vyjdou včas se zbylými. Vynechané účty jsou v položce plánu `neoznaceni`;
  aplikace ukáže „N neoznačeno“ a u kroku Na Instagramu jména, upozornění do iPhonu to zmíní. Doznačit jdou ručně.
- **Příběh z fotky z telefonu** (tlačítko Nový příběh na stránce Reely nebo „+“ → Příběh z fotky): fotka z Fotek /
  Fotoaparátu / Souborů (HEIC přečte Safari sám), aplikace ji převede na JPEG 1080 × 1920 – fotka jiného poměru než 9:16
  je celá uprostřed na rozmazaném a ztmaveném pozadí (`js/pribeh_obrazek.js`, `js/pribehy.js`); zmínky, Teď / Naplánovat →
  motor `pribehNaplanovat` uloží fotku do `REELY/pribehy/<id>.jpg` (seznam `pribehy.json` s malým náhledem, nejvýš 20,
  píše jen motor), plán `PRIBEHY_PLAN`; zveřejní spouštěč nebo aplikace (`igKrok`, typ `pribeh`) – fotka sdílená odkazem
  jen po dobu stahování Instagramem. Stejná fotka poslaná znovu (otisk) = stejný příběh. `pribehZrusit` zruší plán /
  odebere příběh ze seznamu (fotka do koše; z Instagramu nic nemaže).
- **Video z telefonu zatím ne**: požadavek na Apps Script i soubor z něj mají strop ~50 MB, base64 v JSON video zvětší
  o třetinu a minuta videa z iPhonu má 100+ MB. Chtělo by to nahrávání na Disk po kouscích (obnovitelné nahrávání Drive
  API s krátkodobým tokenem z motoru) nebo zmenšení videa v telefonu (WebCodecs) – a ověřit délku do 60 s.

## Počasí (ČHMÚ)
Motor čte otevřená data ČHMÚ (CC BY 4.0): výstrahy CAP pro ORP, vodní stav řeky s povodňovými stupni a textovou
předpověď kraje na dnes až 3 dny. Stahuje šetrně (ETag → 304, výpis předpovědí jednou za hodinu), přehled drží 15 minut.
Místo bez polohy: **Domov** (Nastavení → Počasí → Domov: obec podle jména přes Open-Meteo geocoding, akce `pocasiDomov`
uloží do vlastnosti `POCASI` místo, ORP, kraj, stanice a `domov` {lat, lon}); bez něj Veselí nad Moravou. Platí pro
všechna zařízení.

**Podle polohy** (Nastavení → Počasí, na každém zařízení zvlášť): aplikace pošle polohu zaokrouhlenou na 0,01° (~1 km),
motor z ní přes RÚIAN (ČÚZK) zjistí ORP a obec, vezme výstrahy pro ten ORP, předpověď kraje a dvě nejbližší vodoměrné
stanice s povodňovými stupni (místa si pamatuje ve `POCASI_MISTA`). Teplotu teď a příštích 12 hodin bere telefon přímo
z **Open-Meteo** (model ČHMÚ ALADIN, bez klíče). Ranní upozornění použijí poslední polohu (nejvýš den starou); po vypnutí
se zapomene. Aplikace žádá **přesnou polohu** (GPS) a posílá i přesnost: poloha z Wi-Fi bývá o pár km vedle (u Michala
telefon i PC hlásily sousední obec, 9. 10.) – proto **v okolí domova** (8 km, při velké nejistotě i dál) ukáže domov;
přibližná poloha mimo domov má „≈“ a v detailu radu (iPhone: Polohové služby → Weby Safari → Přesná poloha).

## Zdraví (WHOOP + Apple Watch)
- **WHOOP** (API v2, OAuth): vlastní aplikace na developer-dashboard.whoop.com (Sandbox, jen pro sebe; Privacy Policy URL
  `https://mk-asistent.github.io/soukromi.html`, Redirect URL = adresa `/exec` motoru) → vlastnosti skriptu
  `WHOOP_CLIENT_ID`, `WHOOP_CLIENT_SECRET`, `WHOOP_REDIRECT_URI` → v aplikaci Zdraví → **Propojit**. Tokeny spravuje motor.
- **Apple Watch:** zkratka v iPhonu „Zdraví do Asistenta“ (spouští ji otevření aplikace WHOOP – zamčený iPhone data Zdraví
  nevydá) pošle denní hodnoty za 7 dní (`akce: zdraviApple`, vlastní klíč `ZDRAVI_KLIC` jen pro zápis – ukáže ho
  Nastavení → Zdraví). Postup krok za krokem je přímo v aplikaci. Mezery kolem klíče nevadí, klíč zkratky stačí i bez
  pole `akce`; při chybě dostane zkratka v odpovědi i důvod (`zprava`, např. „ve zkratce je hlavní klíč aplikace“).
- Data po měsících v `CLAUDE_SCHRANKA/ZDRAVI/RRRR-MM.json` (soukromý Disk, nikdy do gitu). Trénink se spáruje s událostí
  v kalendáři (zápas, trénink) a čísla z WHOOP jsou i v detailu zápasu.
- **Váha:** ruční zápis v kartě Váha (Dnes i Zdraví, Enter nebo Zapsat) – čas = teď; hodiny u pole a „+“ → Váha otevřou
  okno s **časem vážení** (Teď / Dnes ráno / Včera večer / vlastní – Michal 9. 10.: „ne vždy si to hned napíšu“; motor
  `vaha` s `kdy`, nejvýš 60 dní zpátky) → `CLAUDE_SCHRANKA/ZDRAVI/VAHA.json`. Váha během dne kolísá o 1–2 kg, proto
  **rozdíl jen proti vážení ve stejnou denní dobu** (ráno do 11 h / přes den / večer od 17 h) a čára grafu přes ranní
  vážení (ostatní body prázdné). **Cíl** (`ZDRAVI_REZIM.json` → `cilVahy { kg, do, od: { kg, den } }`) jen ve Zdraví: pruh,
  zbývá, potřebné a skutečné tempo (z ranních vážení za 21 dní), čárkovaný plán v grafu – na Dnes ne (váha není hlavní).
- **Doplňky:** režim v `CLAUDE_SCHRANKA/ZDRAVI_REZIM.json` (položky s časem dne, `jen`: trenink / zapas / zatez,
  `treninkDny`, `zapasTymy`, `kofeinDo`) – motor ho posílá se Zdravím, aplikace z něj skládá Doplňky dnes. Časy dne:
  rano, svacina, obed, pred, zapas, po, vecer. **Odškrtnutí** jde přes motor (akce `doplnky`) do
  `CLAUDE_SCHRANKA/ZDRAVI/DOPLNKY.json` (120 dní) – stejné na telefonu i PC; neodeslané změny čekají v zařízení
  (`asistent.doplnkyCekajici`) a odejdou s dalším načtením Zdraví. Pod seznamem **Tento týden** (Po–Ne, plný /
  částečný den, procento) a u položky „vzato/dní“ za týden. **Zpětně:** klepnutí na den v pásku ukáže ten den (nadpis
  „Doplňky · út 6. 10.“, tlačítko Dnes zpět) a odškrtnutí se zapíše k němu; šipky ‹ › o týden, nejdál 8 týdnů zpátky,
  bez klepnutí se karta po 15 minutách vrátí na dnešek. Skutečný režim je jen na Disku (zdravotní údaje do repa
  nepatří). **Každý den stejné řádky** (Michal 10. 10.: „když kliknu na pátek, tak se mi to drobně přeháže“): karta ukazuje
  vždy všechny položky režimu ve stejném pořadí; co ten den podle režimu neplatí (`jen`: zápas, trénink, zátěž), je ztlumené
  na svém místě s důvodem („jen v den zápasu“) a jde odškrtnout jako „navíc“ (`doplnkyDnes().polozky[].plati` / `navic`).
  - **Hlavní doplňky** (Michal 9. 10.: „podstatné jsou … dál se to nemusí započítávat“): `ZDRAVI_REZIM.json` → `hlavni`
    (seznam id). Do plnění – „zbývá“, „vše ✓“, „x z y“, procenta a plné dny v týdnu, týdenní e-mail a Claudovo hodnocení
    dne – se počítají jen hlavní, a to jen ve dny, kdy podle režimu platí (`jen: zapas` → jen v den zápasu). Ostatní se
    ukazují šedě pod čarou „Ostatní · nepočítají se“ a jdou odškrtnout dál. Bez `hlavni` se počítá vše (starší režim).
    Aplikace: `doplnkyDnes().plneni` / `plneniDoplnku()` v `js/zdravi.js`.
- **Pití a jídlo** (karta na Dnes i ve Zdraví): voda tlačítky +0,25 / +0,5 l (zpět = poslední vlastní), bílkoviny
  a kcal z jídel a z odškrtnutých doplňků s `bilkoviny` v režimu. Cíle v `ZDRAVI_REZIM.json`
  (`pitiCil` ml, `bilkovinyCil` g; výchozí 2,5 l a 130 g). Data `ZDRAVI/PITI_JIDLO.json` (akce `pitiJidlo`).
  - **Týden po dnech** (Michal 10. 10.: „ty sloupce můžeš dát i bílkoviny za ten den“): u dne dva sloupky – voda a bílkoviny
    jako podíl cíle, čárkovaná čára = cíl (3/4 výšky, nad ní je cíl překonaný), bublina s litry, gramy a kcal. Klepnutí na
    den ho v kartě ukáže („Pití a jídlo · pá 9. 10.“, tlačítko Dnes, po 15 minutách bez klepnutí zpět na dnešek) – voda,
    jídlo, zpět, smazání i přesun pak jdou k němu (`data-piti-den`); šipkou o týden zpátky (motor posílá 14 dní).
  - **Den z textu** (Michal 10. 10.: „v pátek ráno sem měl 3 rohlíky…“ napsané v sobotu spadlo do soboty): okno jídla
    pozná den – `denJidla()` v `js/jidlo_odhad.js` nad `denZpet()` z `js/rozbor.js` (včera, předevčírem, „v pátek“ =
    poslední uplynulý, řečeno v pátek = před týdnem, „8. 10.“; nejvýš 14 dní zpátky) – a ukáže „Zapíšu na pátek 9. 10. ·
    včera – podle textu“ s volbou Dnes / Včera / Jiný den… (7 dní); ruční volba přebije text. Po uložení k jinému dni
    oznámení s **Ukázat**. Motor bere den nejvýš 14 dní zpátky a ne do budoucna.
  - **Přesunout na jiný den** (ikona kalendáře u jídla; motor `pitiJidlo { jak: 'presun', id, den }`, schopnost
    `pitiJidloPresun`): vlastní zápis se v PITI_JIDLO.json přesune, Claudův z diktátu dostane `presunute[id] = den` (jeho
    soubor motor nemění); Claudův odhad jde s ním (`odhady[id]` je podle id) a doplňky z textu jídla (`doplnky` u zápisu)
    taky. Zápis, smazání nebo přesun u uplynulého dne → `zmeneno[den]` a poznámka `…_hodn.md` „zhodnoť znovu“ (jedna,
    další dny se připíšou); hodnocení starší než změna má `stare: true` (karta: „Claude den přehodnotí“).
  - **Jídlo slovy** (Michal 9. 10.: „napíšu, co jsem měl, bez bílkovin“): okno „Co jsi jedl?“ (karta i „+“ → Jídlo) –
    při psaní hned odhad bílkovin a kcal z místní tabulky (`js/jidlo_odhad.js`, test `testy/test_jidlo_odhad.mjs`);
    doplňky v textu („elektrolyty“, „kreatin“) se jen odškrtnou (i mimo režim dne → „navíc“). Uloží se s `odhad: true`
    → motor zapíše jídlo s `odhad: 'mistni'` (v kartě „≈“) a do schránky poznámku pro Clauda `…_jidl.md` (`typ: jidlo`,
    aplikace ji neukazuje); Claude (úloha schránky na obou PC, skill `asistent-schranka`) zapíše upřesnění do
    `ZDRAVI/PITI_JIDLO_CLAUDE.json` → `odhady[id]` (v kartě štítek „Claude“). Bílkoviny vím přesně = bez Clauda.
  - **Jídlo probrané s Claudem** (Michal 16. 10.: „chci, aby se jídlo vždy probralo s tebou … a nebylo to jen přednastavené
    věci“, motor 2026-10-16.2): u každého jídla čip, kdo ho prošel – *odhad aplikace · Claude zkontroluje* → *✓ Claude*
    (vyjetá karta s rozpadem z `poznamka`) → *❓ Claude se ptá* (Claude zapíše `odhady[id].otazka { text, moznosti, kdy }`;
    pod jídlem čipy možností a pole) → *Odpověděl jsi: … · Claude přepočítá*; *tvoje čísla* = bílkoviny zadané ručně.
    Odpověď (i bez otázky – „Upřesnit pro Clauda…“ v nabídce jídla a v kartě) = akce `jidloOdpoved { id, text }`: motor ji
    uloží k jídlu (`odpoved { text, kdy, otazka }`, k zápisu z diktátu do `odpovedi[id]`) a připíše Claudovi řádek do
    poznámky `…_jidl.md`; Claude přepočítá, otázku smaže a naučené zapíše do **`ZDRAVI/JIDLA_MICHAL.json`** (jen Claude;
    Michalova jídla, recepty a nádoby – motor ho posílá se Zdravím jako `jidlaMichal`). Místní odhad bere Michalovy položky
    přednostně (v okně štítek „tvůj recept“) a nádoby jako jednotku („¾ krabičky rýže“). Soubor jen na Disku, ukázka vymyšlená.
  - **Hodnocení dne:** spouštěč motoru po 21:30 (jen když se jedlo nebo pilo) dá Claudovi poznámku `…_hodn.md` → Claude
    zapíše `hodnoceni[den] = { znamka A–E, text }` (strava, voda, šetrně pohyb); karta ho ukáže večer
    a ráno ještě za včerejšek.
  - Diktát přes schránku zapisuje Claude do `PITI_JIDLO_CLAUDE.json` → `zapisy` (jen přidává, id `c-…`) a doplňky
    → `doplnky[den][id]`; motor vše spojí (zrušení v aplikaci = `false` v DOPLNKY.json, přebije Claudův zápis), smazání
    Claudova zápisu = `smazane` v PITI_JIDLO.json. Hotový přehled Zdraví drží motor v mezipaměti (klíč `ZDRAVI_V` se mění
    s každým zápisem), takže čtení bez změny neotevírá sedm souborů na Disku.
- **Týdenní shrnutí e-mailem** (Michal 9. 10.: „nedělní shrnutí … napsat mailem tu moji aktivitu“): spouštěč
  `instagramKazdych10Min` v neděli od 18:00 spočítá týden po–ne (`ZDRAVI_TYDEN_` v motoru: bílkoviny, kcal a voda po dnech,
  hlavní doplňky, ranní váha začátek/konec týdne, WHOOP zotavení / spánek / zátěž a Apple kroky proti minulému týdnu,
  tréninky, hodnocení dnů A–E) a dá Claudovi poznámku `…_tyden.md` (`typ: tyden-zdravi`, aplikace ji neukazuje). Claude
  zapíše text do `PITI_JIDLO_CLAUDE.json` → `tydny["RRRR-Www"] = { text, kdy }` (skill `asistent-schranka`). Motor pošle
  e-mail (HTML s tabulkou, bez cizích obrázků, odesílatel „Asistent“) na vlastní adresu se značkou `+notifikace` – v Poště
  aplikace je to Informace, ne Čekáš na ně: jakmile je Claudův text (v noci 22–6 h počká na ráno), nejpozději v pondělí
  v 8:00 i bez něj (jen čísla), když motor v pondělí neběžel, ještě v úterý. Jednou za týden (`TYDEN_ZDRAVI_ODESLANO`),
  prázdný týden nic. Claudův text je pak týden v kartě **Týden · Claude** ve Zdraví (`zdravi.tydenni`).
- **Rozvržení a grafy:** karty Zdraví jsou ve sloupcích podle své výšky (od 900 px dva, od 1700 px tři, telefon jeden) –
  žádná se nenatahuje na výšku sousední. U všech grafů (14 dní, váha, pruh spánku, tepové zóny, týden pití a doplňků, Auto)
  je **bublina s hodnotou** (`js/bubliny.js` – vydává ji i `js/grafy.js`; jedna pro celou aplikaci, stejný vzhled jako vyjeté
  karty na Přehledu): myš najetím, dotyk klepnutím (zmizí klepnutím jinam),
  klávesnice – graf je jedno místo pro Tab, šipky ← → mezi body, Esc; drží se 8 px od okrajů obrazovky.
- **Upozornění do iPhonu** (ntfy, nepovinné): zapínají se v aplikaci **Nastavení → Upozornění** (motor vyrobí téma
  `NTFY_TEMA`, aplikace ho ukáže s návodem pro aplikaci ntfy a umí poslat zkušební). Kontroly běží **každých 10 minut**
  se spouštěčem `instagramKazdych10Min` (jiný spouštěč netřeba; starý `kazdouHodinu` dělá totéž): hoří v poště (6–22 h),
  oranžové a vyšší výstrahy ČHMÚ, reel zveřejněný na Instagramu (klepnutí otevře příspěvek) nebo když nevyšel, **ranní
  souhrn v 6:00** (od 25. 10. nečeká na WHOOP; připravenost v něm je, když už je zapsaná, jinak přijde zvlášť, až ji WHOOP
  pošle), v neděli 19–21 h **přehled příštího týdne** (počty událostí po dnech, zápasy týmů, úkoly
  s termínem, předpověď); WHOOP se kvůli upozornění stahuje nejvýš jednou za hodinu. Přes ntfy jdou jen počty a časy,
  žádné názvy událostí ani texty a nic o zdraví (u připravenosti a doplňků jen „podívej se do Asistenta“).

## Instagram – naplánované reely, Zveřejnit teď a průběh
Na stránce Reely jde reel **naplánovat na Instagram** (datum a čas, výchozí nejbližší 18:00) nebo **zveřejnit teď** (stejné
okno, „Kdy: Teď“). Motor ho zveřejní na klubovém účtu přes Instagram API (Meta aplikace „Asistent FK Vnorovy“ ve vývojovém
režimu, účet je v ní tester).
V okně plánu (od 15. 10. přímo v detailu reelu) jdou **označit účty** (u dorostu předvyplněný `@dorost_agro`, aplikace si
pamatuje poslední označení týmu; na Instagramu jde o označení osob v reelu – `user_tags`, v příběhu zmínky) a popisek
(popisek plánu ve vlastnosti `REELY_POPISEK:<id>`, po zveřejnění nebo zrušení plánu se smaže; od 15. 10. je to zároveň
Michalova úprava popisku v `REELY/upravy.json` – soubor `popisky\*.txt` na PC zůstává):
- klíč `IG_TOKEN` ve Vlastnostech skriptu (vloží Michal, platí 60 dní, motor ho jednou týdně obnoví), plán `REELY_PLAN`;
- spouštěč **`instagramKazdych10Min`** (Spouštěče → Minutový časovač → Každých 10 minut) – jeden reel za běh;
- Instagram si video stahuje z adresy → video na Disku má jen po dobu stahování tajný odkaz (Michal souhlasil 5. 10.),
  hned potom se sdílení vypne a ověří (`skryjSoubor_`). Co se nepovede, zkouší spouštěč každý běh, a jednou denně projde
  složky `REELY/videa`, `REELY/pribehy` a `PLAKATY`, jestli někde odkaz nezůstal (`uklidSdileni_`, poslední výsledek
  v `REELY/_uklid_sdileni.json`; po hodině nezdarů upozornění); video jde beze změny (stejný soubor jako z PC – H.264 1080×1920), přepočítá ho až Instagram;
- popisek je ten z `popisky\*.txt`, pokud ho Michal v aplikaci neupravil (úprava v `REELY/upravy.json`, popisek plánu);
- po vložení klíče jednou spustit `overInstagram` (vypíše účet).

**Průběh zveřejňování** (Michal 11. 10.: „trvá to a nevidím, v jaké je to fázi … jestli se to někde zaseklo“ – reel už na
Instagramu byl a aplikace pořád ukazovala „vyjde …“ z kopie serveru). Pod reelem / v kartě Instagram u plakátu jsou **kroky
s časy**: Naplánováno → Příprava videa/obrázku (dočasný odkaz na Disku, kontejner na Instagramu) → Instagram zpracovává
(stav IN_PROGRESS / FINISHED, poslední kontrola) → Zveřejnění příspěvku → Příběh → Na Instagramu (odkaz); chyba červeně
u kroku, který se nepovedl, s důvodem. Na **Přehledu** karta Instagram (nad Reelem k vyvěšení): co se zveřejňuje, vyjde do
2 h, zaseklo se, nepovedlo se (den) nebo vyšlo před chvílí (2 h) – krok, tečky průběhu, odkaz nebo tlačítko.
- **Přímo z motoru, ne z kopie:** když něco běží nebo má do 30 minut vyjít, čte aplikace stav akcí `igStav` (jednou za
  minutu); běží-li nebo nastal čas, posouvá zveřejnění sama akcí `igKrok` (~každých 15 s, motor v ní čeká na Instagram
  nejvýš 20 s) – jen při viditelné stránce Přehled, Reely nebo Plakáty (`js/ig.js`, čisté funkce `js/ig_prubeh.js`).
  Spouštěč `instagramKazdych10Min` zůstává záloha – naplánované vyjde i se zavřenou aplikací. Přímé čtení přebije starší
  kopii serveru; změnil-li se stav, server kopii reelů / plakátů hned obnoví (i pro ostatní zařízení). Motor navíc ve
  značkách změn hlásí `instagramBezi` a server pak obnovuje reely a plakáty při každé obnově (ne po 30 min).
- **Zveřejnit teď** u naplánovaného (s potvrzením) i nového; **Změnit čas** a **Zrušit plán** zůstávají.
- **Zaseknutí:** Instagram zpracovává video déle než 15 min (obrázek 5 min) → **Nahrát znovu**; rozpracované a 20 min bez
  kontroly → **Pokračovat**; čas prošel o 15 min a nezačalo → **Zveřejnit teď**; chyba → **Zkusit znovu**. Spouštěč neběžel
  přes 25 min (`IG_SPOUSTEC`) → upozornění u průběhu.
- **Nic se nezdvojí:** na položce pracuje vždy jen jeden běh (zámek `bezi` v položce plánu, 6,5 min); zveřejňuje se jen
  kontejner, který ještě nevyšel (stav PUBLISHED = vyšel, jen se ztratila odpověď → příspěvek se dohledá podle času).
  Zkusit znovu / nový plán po chybě dostane nový kontejner, ale starý, který se už zkoušel zveřejnit, se nejdřív ověří
  (`kontejnerOverit`).

## Plakáty (program víkendu A3 a Instagram)
Stránka **Plakáty** (levý pruh, na telefonu menu; tlačítko „Plakát“ na stránce Fotbal) = stránka Plakáty z webu dorostu
FK Agro Vnorovy přenesená do aplikace – tvoření i tisk fungují stejně:
- **Výběr víkendu** ◀ ▶ (výchozí nejbližší nadcházející víkend; „10. kolo“ = 10. víkend podzimu = 17.–18. 10.), štítek
  **podle rozlosování / upraveno ručně** a **Vrátit podle rozlosování**.
- **Náhled** plakátu A3 na šířku (1400 × 990 px) zmenšený na šířku stránky a **editor**: datum, měsíc, nadpis, velké dlaždice
  doma, řádky mládeže, venku, v týdnu, patička – přidat a smazat, změna hned v náhledu, uložení 700 ms po psaní (motor).
  Přeložené zápasy a poznámky svazu z fotbal.cz ukáže editor nahoře („přeloženo z so 24. 10. 11:45 na ne 25. 10. 11:45“).
- **Vytisknout / PDF**: A3, na šířku, okraje žádné, grafika na pozadí (`@page` 420 × 297 mm, tiskne se jen plakát).
- **Stáhnout obrázek**: JPEG 2 800 px (html2canvas 1.4.1 v `js/vendor/` – na PC se načte až při prvním obrázku, cizí skript
  do aplikace s klíčem nepouštíme). **Na iPhonu** se obrázek připraví dopředu (v klidu po otevření stránky a po každé změně
  plakátu) a klepnutí otevře nabídku sdílení hned → Uložit obrázek (Safari sdílení po delším kreslení odmítá, v aplikaci na
  ploše nejde stahovat vůbec). Když sdílení nejde, ukáže se obrázek přes celou obrazovku: podržet prst → Přidat do Fotek.

Odkud plakát je: zápasy **A-týmu, B-týmu a dorostu** z fotbal.cz (`stav.fotbal`, FOTBAL.json) – doma velké dlaždice, venku
řádky „SO 14:30“, zápas v pátek před víkendem a po–čt po něm do bloku V TÝDNU; **mládež** (žáci, přípravky) z rozlosování
podzimu 2026 v `js/plakat_data.js` (`MLADEZ`, pořadí kol `KOLA`; na jaro přepsat). Znaky klubů `plakat/znaky/` (58, z webu
dorostu, od 30. 12. 2026 průhledné; aplikace je nepřednačítá – uloží se při prvním použití do mezipaměti `plakat-znaky-2`;
`.jpg` ve stejné složce jsou staré verze pro výrobu reelů a dřív uložená kola), znak soupeře podle aliasu nebo podle obce bez
diakritiky (TJ Sokol Hroznová Lhota → `hroznova-lhota.png`); bez znaku červená čárka.
Čisté funkce: `js/plakat.js` (víkendy, plakát podle rozlosování, znaky, souhrn pro Clauda) a `js/plakat_vzhled.js` (HTML plakátu
a obrázků na Instagram), stránka v `js/plakaty.js`, vzhled v `plakaty.css`. Písmo **Barlow Condensed** z Google Fonts (stejné mají
reely a Studio).

**Vzhled plakátu** (od 30. 12. 2026, styl Rozběh): přepínač nad náhledem **Dres** (domácí zápasy na tmavém dresu, výchozí) ·
**Úsporný** (skoro bez barevných ploch – míň inkoustu). Volba se ukládá do nastavení plakátu (`podoba` B / A) a platí pro tisk
i stažený obrázek. Látka dresu je předkreslený obrázek (`plakat/latka/`), html2canvas prolínání neumí.

**Instagram** (karta vedle editoru, na telefonu nad ním): **popisek** – pole **Styl popisku** („vtipně“, „derby“, „ať přijde
hodně lidí“) a **Popisek od Clauda**: aplikace pošle souhrn víkendu z plakátu (domácí zápasy mužů a dorostu, hlavní zápas
áčka, venku, tabulka), motor založí úkol v NOVE (`…_plak.md`) a Claude zapíše popisek do `PLAKATY/popisky_claude.json`
(„Claude píše popisek… do půl hodiny, když běží PC“); od víkendu v nastavení (`popiskyOd`) žádá motor sám v pondělí až
sobotu. Popisek jde upravit ručně (štítek „upraveno“, uloží se 700 ms po psaní). Tlačítka karty jsou nad popiskem (na
telefonu hned vidět): Zveřejnit teď, Naplánovat, Kopírovat popisek. **Naplánovat** otevře okno jako u reelu: datum a čas
(výchozí čtvrtek před víkendem 18:00, když už prošel, za hodinu), **Označit účty**, **i do příběhu**, **popisek** (předvyplněný,
jde upravit – uloží se i v kartě a drží se k plánu: popisek od Clauda, který přijde potom, plán sám nezmění, karta nabídne
„Použít nový“) a náhled příspěvku i příběhu (klepnutí = obrázek přes celou obrazovku k uložení). Aplikace vyrobí příspěvek
1080 × 1350 a příběh 1080 × 1920 (vlastní rozvržení programu víkendu, ne zmenšený plakát). Plný víkend má **dvě strany po dnech**
(do soboty / od neděle): příspěvek vyjde jako karusel a příběhy dva za sebou (motor od 2026-12-30.4, schopnost `plakatStrany`; se
starším motorem se všechno vejde hustěji na jednu stranu). Obrázky nahraje (`plakatObrazky`) a naplánuje (`plakatNaplanovat`); motor je zveřejní stejně jako reely (`PLAKATY_PLAN`, spouštěč
`instagramKazdych10Min`) – nebo **Zveřejnit teď** (stejné okno, „Kdy: Teď“; u naplánovaného tlačítko v kartě, vedle **Změnit
čas / popisek** a Zrušit plán). Stav: vyjde … /
zveřejňuje se / na Instagramu (odkaz; „příběh nevyšel: důvod“) / nepovedlo se; pod ním kroky s časy jako u reelů (průběh výš).

**Další druhy** (od 30. 12. 2026, přepínač nahoře na stránce: Program víkendu · **Změna termínu · Výsledky · Nábor · Rozpis doma**):
- **Změna termínu** (příspěvek, příběh) – přeložený zápas se vyplní z fotbal.cz, jinak nový termín ručně; umí i odloženo a zrušeno.
- **Výsledky** (příspěvek, příběh – jen na Instagram a Facebook) – muži a dorost z fotbal.cz, mládež z rozlosování čeká na skóre;
  naše góly vždy první; co se nevejde, rozdělí se na dvě strany.
- **Nábor** (příspěvek, příběh, A3 na výšku) – kategorie, časy, trenéři a telefony. **Jména a telefony zůstávají jen v zařízení**
  (`asistent.koncept.plakatDoplnky`), v kódu, na serveru ani v motoru nejsou.
- **Rozpis doma** (příspěvek po 8 zápasech na stranu, A3) – skládá se vždy znovu z fotbal.cz, štítek „předběžný rozpis“ jde vypnout.

Na Instagram jdou stejnou cestou jako obrázky ze Studia (`studioUlozit`, `studioKrok`; víc stran = karusel, u příběhu příběhy za
sebou), takže jsou vidět a jdou zrušit ve Studiu → Odeslané. Popisek má dva návrhy z vyplněných údajů. Kód: `js/plakat_doplnky.js`
(čisté funkce a HTML, test `node testy/test_plakat_doplnky.mjs`), `js/plakat_doplnky_stranka.js` (načte se až po klepnutí),
vzhled `plakat_doplnky.css`. Do obrázku je kreslí html2canvas: bez clip-path, masek a filtrů, skóre a časy bez `letter-spacing`.

**Nastavení plakátu** (sbalitelný oddíl na stránce): názvy týmů na plakátu, soutěže, nadpis, místo, výzva, druhý řádek
patičky, náš znak, Instagram, od kdy píše popisky Claude sám a aliasy znaků soupeřů. V motoru je jen rozdíl od výchozích
hodnot (`NASTAVENI` v `js/plakat_data.js`); platí pro plakáty podle rozlosování, ručně upravená kola si drží své.
Motor: akce `plakaty`, `plakatUlozit`, `plakatNastaveni`, `plakatPopisek`, `plakatPopisekUlozit`, `plakatObrazky`,
`plakatNaplanovat`, `plakatZrusitPlan` (data `CLAUDE_SCHRANKA/PLAKATY`); s účtem čte aplikace plakáty z kopie serveru.

## Studio (příběhy, příspěvky a karusely klubu – od 30. 12. 2026)
Samostatná stránka `studio/` ve stejném repu, vlastní aplikace na plochu i vlastní service worker (`studio/sw.js`; hlavní
`sw.js` adresy pod `/studio/` neobsluhuje a mezipaměti `studio-…` nemaže). Michal: „potřeboval bych toho asistenta ale dát
i někomu jinému .. aby měl přístup jen jakoby k tomuhle“ – proto do ní vede vlastní klíč, který v motoru nic jiného neumí.
Od 2. 1. 2027 je **všechno kolem Instagramu na jednom místě ve Studiu** (Michal: „chtěl bych to mít vše ve studiu“): v pásu i menu
Asistenta je místo Reelů jen odkaz na Studio; stránka Reely (plán, dráhy, zápasy) zůstává na `?otevri=reely` a vede na ni odkaz dole ve Studiu.
- **Lišta** má čtyři stránky: Chystá se · Vytvořit · Zápas · Co nás čeká. Sestava je uvnitř Zápasu. Zpět z editoru vrátí tam, odkud člověk přišel.
- **Kdo co naplánoval** (Michal 2. 1. 2027: „aby se to ukázalo i ostatním lidem“): u věcí od jiných je „plánuje …“ / „navrhuje …“ (`nekdoJiny`, u svých jméno není), cizí návrhy jsou
  v Čeká na schválení a co od jiných přibylo od poslední návštěvy, má den štítek **Nové** (`studio.videno` v zařízení, `noveOdJinych`). U cizích obrázků a karuselů ostatní nevidí popisek ani označené lidi a naplánované změní
  jen autor a Michal (reel každý, kdo smí zveřejnit). Motor: `studioPlan.jine` i s návrhy, jméno u reelu `REELY_PLAN[…].kdo` (od 2027-01-02.6; starší motor jméno u reelu neposílá).
- **Chystá se** = první stránka, jen nevydané věci (`studio/js/chysta.js`, třídění čistě v `chysta_data.js`): Čeká na tebe · Nejbližší zápasy ·
  Vyjde samo · Hotové, čeká na termín · Ještě se vyrábí. Díl bez náhledu má nakreslenou obálku (`obalky.js`), nebo záběr z klipu, který připraví domácí PC
  (`REELY/nahledy_dilu.json`). Prošlé termíny jde jedním klepnutím dát na nejbližší volné dny. U dílu, který se vyrábí, jde upravit název, popisek a termín
  a napsat Claudovi, co předělat (`studioVzkaz` → poznámka `…_stu.md`, odpověď z `REELY/vzkazy_claude.json`). Vyšlé věci jsou až pod „Co už vyšlo“ (obrázky Studia
  a z plánu motoru `vyslo` i reely, plakáty a příběhy z posledních 3 dnů).
- **Jedno okno vydání** pro všechno (`okno_vydani.js`; obrázek, karusel, reel i už naplánovaná věc): náhled · Kam (Příběh, Příspěvek, nebo obojí) · Popisek ·
  Koho označit · Spolupráce · Kdy. Obojí je jedna položka motoru, příběh jde hned po příspěvku. Snímky a videa se zvětší klepnutím (`prohlizec.js`), média zůstávají
  v zařízení (`media.js`, IndexedDB).
- **Víc příběhů z karuselu** (motor 2027-01-02.5, `umi('pribehy')`): pod snímky v okně se označí, které jdou do příběhu, klidně všechny. Vyjdou hned po
  příspěvku za sebou v pořadí karuselu (`pribeh` + `pribehDalsi`, v plánu `strana2` + `strany`), lidé jsou označení jen v prvním. Když Instagram některý
  nevezme, další už nejdou a **Poslat zbylé příběhy** (`studioPribehZnovu`) pošle jen ty, které venku nejsou.
- **Koho označit a Spolupráce** (`poleUctu` v `ig.js`): celá skupina, Vybrat lidi (jednotlivci, hledání, filtr skupin), nejvýš 20 účtů; kdo se nevešel, je napsaný
  v poli. Otevřený seznam ukazuje výběr jen fajfkami a skupiny jen ve filtru (celá skupina = první řádek); jmenovky vybraných a tlačítka skupin jsou vidět po zavření. Spolupráce = pozvaní ke společnému příspěvku (`spoluautori`, Instagram `collaborators`, nejvýš 3, ne u příběhu). Když je Instagram odmítne, příspěvek
  vyjde bez nich a okno to řekne. Jestli pozvaný přijal, Instagram neprozradí.
- **Kontrola uložení a vydání** (`kontrolaVydani` v `chysta_data.js`): v okně po řádcích uloženo, kdy vyjde, příspěvek vyšel, příběh vyšel nebo ne, koho Instagram
  neoznačil. Hlášky (`toast`) se stěhují do nejvyššího otevřeného okna, jinak by byly pod ním; nové okno proto zavírat přes `uklidOkno`.
- **Zápasy připravené rovnou:** nejbližší zápas každého týmu (`nejblizsiZapasy`) má na Chystá se hotové náhledy (pozvánka, živě, sestava, pak podle
  průběhu), na Vytvořit se týmy přepínají jedním klepnutím. Pozvánka na pozdější zápas se sama nabídne na den zápasu (`vhodnyCas`).
- **Zápasy mimo rozpis** (příprava, turnaj, mládež) se zadají jednou a vidí je všichni (`studioZapas`, nejvýš 40, po 60 dnech od odehrání zmizí).
- **Co nás čeká** (stránka `co_nas_ceka.js`): kartičky zápasů na týden, měsíc nebo přípravu (šablona `prehled`), všechny týmy nebo jeden; přípravky a žáci z
  `MLADEZ` plakátu · tabulka soutěže ve třech podobách (`tabulka.js`, šablony `tabulka_*`: celá soutěž, kolem nás, naše místo; data z FOTBAL.json) · víkend klubu.
- **Oprava odeslaného:** s obrázkem jde do motoru i rozdělaná práce (`prace.json` ve složce položky) → **Upravit** ho kdykoli otevře, nová verze
  nahradí starou (`nahrazuje`). Položka s jiným skóre, než jaké platí teď, má štítek **Starý výsledek**. Co už na Instagramu vyšlo, tam nahradit nejde –
  oprava jde ven jako nový příspěvek.
- **Panter** jako obrázek, nebo animace (`pohyb.js`, snímky v `studio/pantery/pohyb/`; `video.js` z ní v zařízení vyrobí H.264 1080 × 1920 do příběhu). Umí stát
  i za dlaždicí shora, zleva a zprava, velikost jde měnit posuvníkem. V obrázku se chytne z kterékoli části editoru a přesune kamkoli, dvěma prsty se zvětší. **Kdo jak slaví** (`#/hraci`, `oslavy.js`): u hráče
  oblíbený fotbalista a oslava, u gólu se pak nabídne sama. Po prohře, po inkasovaném gólu ani u zranění panter není.
- **Přístupy** (Nastavení → **Studio**): jméno a co smí – **Smí zveřejnit** (výchozí, Michal 29. 12.) nebo **Jen připraví, já schválím**. Po
  přidání se jednou ukáže odkaz `studio/#pristup=…` (adresa motoru a klíč `st_…`, jen za `#` – na server se neposílá);
  kdo ho má, je ve Studiu. Ztracený odkaz = přístup zrušit a přidat znovu. Zrušený přestane platit hned; co už
  z něj bylo naplánované, vyjde, dokud to Michal ve Studiu nezruší. Nejvýš 10 přístupů.
- **Motor:** klíč `st_…` jde jen do tabulky `STUDIO_AKCE` (samostatná, ne výběr z `AKCE`): `studioData`, `studioHraci`,
  `studioYoutube`, `studioSada` (vzhled zápasu), `studioFotkaTymu` / `studioFotkaTymuUlozit` (společná fotka týmu), `studioSestava` (text ze snímku sestavy), `studioUlozit`, `studioObrazky`, `studioZrusit`, `studioKrok`,
  od 2. 1. 2027 `studioPlan`, `studioDilUlozit`, `studioReel`, `studioReelZrusit`, `studioReelKrok`, `studioSnimky`, `studioReelVideo` (co se chystá a vydání dílů z plánu), `studioPrace`, `studioZapas`,
  `studioZmenit` (úprava naplánované položky bez nového nahrání), `studioPribehZnovu` (příspěvek vyšel, příběh ne), `studioVzkaz`.
  Co motor umí navíc, posílá v `studioData.umi` (`STUDIO_UMI`) – Studio podle toho ovládání ukáže, se starším motorem jede dál bez něj.
  Cokoli jiného odmítne. Ve vlastnosti `STUDIO_PRISTUPY` je jen otisk klíče. Přístup vidí jen svoje položky. Akce
  `studioPristup…` a `studioSchvalit` umí jen hlavní klíč.
- **Data:** `CLAUDE_SCHRANKA/REELY/studio/` – `studio.json` (položky, nejvýš 30), `<id>/01.jpg…`, `hraci.json`, `nastaveni.json`
  (YouTube, sady zápasů, zápasy mimo rozpis), `tymy/<tým>.jpg` (společná fotka do sestavy – `A`, `B`, `dorost`, `starsi-zaci`…; smí ji tam dát i Claude); plán ve
  vlastnosti `STUDIO_PLAN`. Ostatní píše jen motor.
- **Šablony:** `studio/sablony.json`; `stranou: true` = Michal ji nevybral, nenabízí se (rozdělaná práce s ní funguje dál, stačí
  příznak smazat). `fotkaTymu: true` = místo fotky se samo vyplní společnou fotkou týmu.
- **Sady** (`SADY` v `studio/js/udaje.js`): Dres (výchozí) · Fotka · Panter = šablony, které k sobě ladí. Zápas drží jednu od pozvánky po výsledek
  (Michal 29. 12.: „ať to jednou není tak a pak zase jinak“) – z ní berou šablonu tlačítka GÓL, Poločas, Konec, Příběh s pozvánkou i „Teď se
  hodí“. Bez výběru pokračuje sada posledního dřívějšího zápasu týmu. Celý panter jen u prvního gólu a u výhry. Remíza, prohra a hráč
  zápasu jsou společné. Nová šablona do sady: stejná poloha skóre jako u ostatních v sadě (hlídá `testy/test_studio.mjs`).
- **Rychlost a data** (2. 1. 2027, první otevření na telefonu 4,5 MB → 0,8 MB, nová verze 2,3 MB → jen změněné soubory): dlaždice a výběr kreslí malé
  obrázky pózy `pantery/male/`, velká se stáhne až v editoru (v den zápasu dopředu); znaky soupeřů `studio/znaky/` – obojí vyrobí `python testy/male_obrazky.py`
  z `pantery/*.webp` a `plakat/znaky/` (**po nové póze nebo znaku spustit**, pak `node testy/sw_verze.js --zapsat`). `OTISKY` v `studio/sw.js` = otisk každého
  souboru, podle něj si nová verze vezme nezměněné z předchozí. Moduly startu jsou v `index.html` jako `modulepreload` (hlídá test). Reel a snímky karuselu se
  na mobilních datech stahují až po klepnutí, na Wi-Fi a PC dopředu. Test `node testy/test_studio_offline.js`.
- **Snímky karuselu:** ve vydání jde vybrat, které půjdou ven, a který z nich bude v příběhu (**Do příběhu**). Šablony sestavy jsou jen u zápasu (karta Sestava).
- **Bez signálu:** zásilka se uloží do zařízení dřív, než odejde (IndexedDB, `fronta:<otisk>`), a zmizí, až ji motor potvrdí nebo až je
  v odeslaných její otisk. V Odeslaných se nabídne k odeslání, sama neodejde.
- **Zveřejnění** jde stejnou cestou jako reely a plakáty (`igKroky_`, spouštěč `instagramKazdych10Min`): příběh, příspěvek
  a **karusel** (2–10 obrázků; každý má svůj kontejner, pak jeden společný). **Návrh** (`stav: navrh`) nezveřejní nic, dokud ho
  Michal neschválí: na Přehledu řádek „návrhy ke schválení“, u Studia v pásu a menu počet, do ntfy upozornění bez jména.

## Cesťáky (cestovné na venkovní zápasy – od 16. 11. 2026)
Stránka v pásu za Plakáty (přestěhovaná z webu dorostu, kde byla data ve veřejně čitelné databázi). Nahoře nastavení (sazba
Kč/km, výchozí počet aut, počítat poháry), filtr týmu, dlaždice (celkem Kč, zápasů venku, km všemi auty, busem), souhrn týmy ×
období a zápasy po obdobích: km, Bus, auta − / +, u busu cena busu. Auto = km × 2 × auta × sazba, bus = jen cena busu.
Změna se ukáže hned a uloží se sama; „Vrátit vše na výchozí“ s potvrzením.

Data jen na Disku v `CLAUDE_SCHRANKA/CESTAKY`: `zapasy.json` (období, týmy, výchozí sazba a auta, zápasy s km) **připraví Claude
na každou novou sezónu** – `id` zápasů se nemění, úpravy se k nim vážou; `upravy.json` píše jen motor (jen odchylky od výchozího).
Motor: akce `cestaky`, `cestakyUlozit` (pravidla `CESTAKY_` v `Kod.gs` = `js/cestaky_vypocet.js`). **Sazby, částky a skutečné
zápasy nikdy do repa** – ukázka a testy mají vymyšlená čísla a soupeře.

## Vzdělávání (trenérské kurzy – od 16. 11. 2026)
Stránka v pásu za Tréninky. Nahoře tmavě zelená karta kurzu (stav, výsledek testu, počty, shrnutí, **Procvičit**, odkaz na
e-learning) vedle zásad kurzu, pod tím barevné dlaždice témat. Klepnutí na téma otevře okno: hlavní myšlenky, klíčová čísla,
tabulky, Do tréninku, Pozor, otázky (klepnutím odpověď, „Ukázat všechny odpovědi“), zdroje; šipky / tlačítka dole = předchozí
a další téma. **Procvičit**: otázky v náhodném pořadí (všechna témata nebo jedno), Ukázat odpověď → Věděl jsem / Zopakovat, na
konci souhrn s odkazy do témat. Výsledek a značky „zopakovat“ jsou jen v zařízení. Víc kurzů = přepínač nad kartou.
Data jen čtená: `CLAUDE_SCHRANKA/VZDELAVANI/kurzy/<id>.json` píše Claude (formát v 1), motor je akcí `vzdelavani` očistí a omezí
(vadný soubor přeskočí). Ukázka má vymyšlený kurz.

## Archero (mobilní hra)
Čtyři záložky: **Přehled** (postava, cíl, co teď, systémy; výchozí při každém otevření) · **Farmení** (i seznam Každý den) · **Zásoby** · **Úkoly**. Každé téma, kus výbavy, skill i boss má
**vlastní stránku** `#archero/<id>` (přes 110 stránek), odevšad se otevře tatáž. Oddíl má adresu `#archero/trident/barvy`, Zpět vrací na stejné místo.
- **Podrobně / Stručně** je jeden přepínač nahoře na stránce a platí všude. Výchozí je Podrobně, Stručně ukáže u dlouhých oddílů krátký výtah.
- Souhrnná stránka (Trident, Warbracer, Athena…) skládá i oddíly z jiných stránek: text je na jednom místě a jinam se vkládá `{ vloz: [stránka, oddíl] }`.
- Data: `js/archero_data.js` (témata, zásoby, akce), `js/archero_boss_data.js` (bossové), `js/archero_cil_data.js` (výbava a cíl), `js/archero_ukoly_data.js`
  (úkoly). Model stránek `js/archero_stranky.js` (formát bloků v hlavičce), vykreslení `js/archero.js`, hledání `js/archero_hledat.js` (pole na stránce i Ctrl K).
- **Úkoly:** Hotovo · Nebudu · Později; denní věci se neodškrtávají, jsou jako seznam na Farmení. Tentýž úkol je v Úkolech i na stránce tématu. Stav se ukládá do zařízení a přes motor
  (`archeroUkoly`, `archeroUkolyUlozit`) do `CLAUDE_SCHRANKA/ARCHERO/ukoly.json`. `id` úkolu se nemění, visí na něm zaškrtnutí.
- **Testy:** `test_archero_aktualnost.mjs` (data, odkazy, obrázky), `test_archero_stranky.js` (klikání), `test_archero_ukoly.js`, `snimky_archero.js` (vzhled všech stránek).

## Auto (náklady a tankování)
Stránka Auto čte Michalovu tabulku Google (listy **Náklady**, **Tankování**, **Přehled**) – tabulka zůstává hlavní a je i záloha.
- Přehled: najeto od koupě, spotřeba (litry mezi tankováními se známým stavem km), nafta na 1 km, provoz bez koupě,
  cena nafty v čase, výdaje po měsících a kategoriích, kdo co zaplatil (z Přehledu), servis podle listu Péče o auto.
- Zápis: **Tankování** (částka, cena za litr → litry vzorcem jako v tabulce, stav km, stanice) a **Výdaj** (kategorie
  z tabulky) jdou do prvního volného řádku pod posledním zápisem; poslední zápis jde smazat (překlep).
- **Stav z auta (MyŠkoda)**: domácí PC jednou denně (úloha Windows „Asistent - MySkoda“, 3:30) zapíše
  `CLAUDE_SCHRANKA/AUTO/myskoda.json` – tachometr, nádrž, dojezd, servis (bez polohy a VIN); nástroj `NASTROJE\asistent\myskoda`.
- **Tankování z auta**: MyŠkoda historii tankování nemá – skript na PC ho pozná z rozdílu dvou čtení
  (dotankováno = změna nádrže + spotřeba jízd mezi čteními), den a stav km odhadne podle jízd (bez míst). Když v tabulce
  kolem toho dne tankování chybí, ukáže stránka Auto kartu **Auto hlásí tankování** s tlačítkem Zapsat (předvyplní den a km).
- **Účtenky**: vyfotit nebo vybrat z Fotek, i víc najednou (iPhone nabídne Fotky / Vyfotit / Soubory; tlačítko na stránce
  Auto i v „+“) → fotka se v telefonu zmenší a uloží do **fronty v zařízení** (IndexedDB `asistent-auto`) → do
  `CLAUDE_SCHRANKA/AUTO/uctenky`, text přes OCR Disku → **rovnou zápis do tabulky** (Michal 5. 10.), když je z účtenky
  jasné co (datum a částka; u tankování cena za litr, u výdaje kategorie; stav km z auta, když ho MyŠkoda ten den zná);
  jinak se otevře okno s předvyplněnými údaji (u víc účtenek jedna po druhé). V tabulce je u poznámky odkaz „účtenka“
  na fotku. Stejná fotka podruhé (otisk z aplikace – opakování po výpadku) nic nezdvojí – ani když první běh ještě
  čte text (soubor i zápis se hledají znovu pod zámkem); text z OCR se drží v popisu souboru. Čtení smí trvat až 150 s.
  **Kartička dole** (nad lištou, na PC vpravo dole): průběh („Nahrávám účtenku · Čtu text účtenky · 12 s“), výsledek
  s částkou a stanicí (Upravit = zápis i s fotkou), bez sítě „čeká v telefonu“ (pošle se sama po návratu sítě, při návratu
  do aplikace i při dalším otevření), chyba motoru → Zkusit znovu / Zahodit. Pole pro fotku je jedno stálé
  `#auto-foto-vstup` v `<body>` (popisky na něj ukazují přes `for`) – **10. 10. se účtenka ztratila**, protože pole bylo
  ve stránce Auto a každé překreslení (data ze serveru, návrat z fotoaparátu) ho vyměnilo: výběr z iPhonu pak dostalo
  odpojené pole a nic se nestalo. Během výběru a nahrávání se nová verze aplikace nenačte (`window.asistentPrace` →
  `js/start.js`); když se aplikace během výběru zavřela (iPhone ji při focení občas ukončí), řekne to při dalším otevření.
- **Rychlý výdaj Mytí**: v okně Výdaj pilulky **Rychle** – Mytí (kategorie myčky z tabulky, částka a položka jako
  u posledního mytí) a nejvýš dvě kategorie, které byly za rok aspoň dvakrát; v „+“ **Mytí auta** = okno rovnou
  předvyplněné, stačí Zapsat.
- **Úprava zápisu**: klepnutí na zápis v Zápisech (nebo Upravit v oznámení po účtence) → okno s údaji a fotkou účtenky
  (z Disku přes `autoUctenkaFoto`, jen složka účtenek) → `autoUpravit` přepíše řádek v tabulce, jen když v něm pořád
  sedí původní datum a částka.
- **Péče o auto – text**: obrázky z listu Péče o auto přepsané a doplněné (plán údržby, přehled podle km, zima/léto,
  DSG, mytí) v listu „Péče o auto – text“ (akce `autoPeceZapsat` – jiné listy nemění, obsah bez `prepsat` nepřepíše).
  V aplikaci tlačítko **Péče o auto** na liště stránky Auto → boční panel: Co řešit, Kdy přezouvat, Servis podle auta,
  přehled podle km jako osa a oddíly z listu (nadpis oddílu = tučný řádek).
- **Co řešit** (motor `AUTO_.pripominky`): přezutí na zimní od 10. 10. (do 15. 11.) a na letní od 20. 3., příprava na
  zimu (říjen), klimatizace a pylový filtr (duben–květen), olej a prohlídka podle auta (≤ 1 500 km / 21 dní), AdBlue,
  výročí pojištění (poslední roční platba + rok) a konec dálniční známky (365 dní) – **termíny zadané v Péče o auto →
  Termíny** (`CLAUDE_SCHRANKA/AUTO/terminy.json`: `znamka`, `stk`, `pojisteni`; zapisuje aplikace přes `autoTermin` i Claude
  ze schránky) mají přednost, STK se připomíná jen ze zadaného termínu (45 / 21 dní předem). Hotovo = odpovídající zápis
  v Náklady. Karta nahoře na stránce Auto, aktuální věci i na Dnes, do iPhonu jednou za sezónu (`upozorneniAuto_`,
  jednou denně, `OHLASENO_AUTO`).
  **Odložit a Hotovo** (od 15. 10.): pravé tlačítko, podržení prstem nebo ⋯ u připomínky (stránka Auto i Přehled) →
  Odložit na zítra / na týden / do… (vybraný den), Hotovo, Zrušit odložení (akce `autoPripominkaOdlozit`, vlastnost
  `AUTO_ODLOZENE`). Odložená se ukazuje jen na stránce Auto ve sbalené sekci Odložené a ten den se vrátí – i když mezitím
  skončilo sezónní okno (pak ještě nejvýš 21 dní nebo do zápisu v Nákladech), do iPhonu přijde ještě jednou. Hotovo ručně
  ji schová do konce okna. **Termín v kalendáři** (událost do 30 dní s „přezutí / pneu / gumy“, „zima / ostřikovače“,
  „servis / olej“, „STK“) = „naplánováno – po 19. 10.“ šedě jen na stránce Auto, bez upozornění; po dni události se
  vrátí jako „teď“ (s „V kalendáři bylo …“), dokud není zápis v Nákladech nebo Hotovo.
- **Výdaje po měsících**: souvislá řada 13 měsíců s rokem; najetí myší nebo klepnutí na sloupec (i Tab a šipky) = bublina
  „říjen 2026 · 3 450 Kč“ s rozpisem po kategoriích („Ostatní“ = vše kromě paliva). **Cena nafty**: bublina u tankování
  s datem, Kč/l, litry, částkou a stavem km.
- Tabulka se propojí odkazem na stránce Auto (vlastnost `AUTO_TABULKA`). Motor k tomu potřebuje oprávnění k Tabulkám
  a službu Drive API – obojí je v `apps-script/appsscript.json`; po jeho vložení jednou spustit **`povolitTabulky`**.

## Knihovna (filmy, seriály, knihy a rešerše)
**Rešerše AI s náhledem tipů** (od 8. 11.): záložka Rešerše AI ukazuje tipy **K projití** (počet na záložce) · **Vyřešené** · Vše.
U tipu je video, nebo když video nejde, několik snímků, přepis toho, co je ve videu řečeno a napsáno, text příspěvku a Claudův
rozbor na jedné stránce bez záložek. **Zavést / Probráno / Zamítnout** (na stránce; pravé tlačítko „Souhlasím – zavrhnout celý
návrh“) tip přesune do Vyřešených: video a snímky jdou do koše na Disku, zůstane karta s přepisem a jedna malá fotka; Vrátit
v oznámení vše obnoví. Stav se propíše do rejstříku `DENIK\ai_tipy.md` (řádek se nemaže). Náhledy jsou soukromé na Disku
(`KNIHOVNA/nahledy`), do aplikace je posílá motor – žádný veřejný odkaz; v repu nic není.

Michal 11. 10. 2026: „přehled informací k filmu či knize … jednoduché přehledné informace, co se dají získat na internetu“
a „rešerše k různým věcem – chtěl bych se tak vzdělávat a mít svoji knihovnu“. Stránka **Knihovna** (levý pruh, na telefonu
menu) se záložkami **Filmy** (filmy i seriály) · **Knihy** · **Rešerše**:
- **Dlaždice** s plakátem / obálkou (poměr 2 : 3, načítá se líně; bez obrázku nebo když nejde načíst, zástupná plocha
  s iniciálou), název, rok, krátce, první hodnocení a můj stav (Chci vidět / Rozkoukané / Viděno, u knih Chci číst / Čtu /
  Přečteno). Filtr podle stavu, hledání v knihovně (bez diakritiky – název, původní název, tvůrci, herci, štítky) a i v Hledat (Ctrl K).
  Pravé tlačítko / podržení = stav, Kopírovat název, Otevřít ČSFD (u knih Databázi knih); u hodnocení vyjede karta se všemi
  hodnoceními a mojí poznámkou.
- **Stránka karty** (od 12. 10. – Michal: „víc informací … i o hercích … v několika sekcích … jako klasickou stránku, ne jen
  pás vpravo“): adresa `#knihovna/<id>` (odkaz jde zkopírovat a funguje i po znovunačtení), Zpět prohlížeče / gesto vrátí seznam
  se zachovaným posunem a filtrem, „← Knihovna“ nahoře, Esc. Hlavička s velkým plakátem, názvem, originálem, rokem, délkou,
  hlavním tvůrcem, žánry a hodnocením jako dlaždice (s odkazy), vedle karta **Moje** (stav, hvězdy 1–5, poznámka – uloží se sama).
  Pod tím **lepkavý pás oddílů** (Přehled · Herci · Tvůrci · Postavy · Fakta · sekce · Série · Zajímavosti · Kde sledovat ·
  Podobné – jen ty, které karta má; klepnutí = plynulý posun, pás ukazuje, kde jsem). Oddíly: o čem to je (bez spoilerů) a tmavá
  karta Proč to stojí za to, citáty, **herci** a lidé za kamerou s kulatou fotkou z Wikimedia Commons („Foto: Wikimedia Commons“
  s odkazem; bez volné fotky iniciály), postavy (knihy), fakta jako dlaždice, sekce od Clauda (vznik, hudba, svět příběhu…),
  série jako tabulka dílů s doporučeným pořadím a celkovou délkou, zajímavosti, skutečnost vs. film, ocenění, kde sledovat
  („ověřeno …“), **podobné** (co v knihovně je, otevře se jako další stránka – Zpět vrátí; co ne, přidá se jedním klepnutím jako
  požadavek pro Clauda), související, odkazy a zdroje. Na PC široká, na telefonu jeden sloupec. HTML `js/knihovna_stranka.js`.
- **Rešerše** jako stejná stránka: otázka, krátce zvýrazněně, výrazná čísla, sekce, časová osa, pojmy (rozbalovací), další
  otázky (klepnutí = rovnou nový požadavek na rešerši), zdroje; Přečteno. Celá rešerše se čte až při otevření, posledních 8 i bez sítě.
- **Přidat** („+ Přidat do knihovny“ nahoře, na telefonu na stránce a v „+“ → Do knihovny): film / seriál / kniha / rešerše
  a název nebo otázka. Karta se hned ukáže jako **„Claude připravuje…“** s časem zadání (u filmu, seriálu a knihy i s náhledem
  z Wikipedie – shrnutí přes REST API Wikipedie, v CSP jen `cs.wikipedia.org` a `en.wikipedia.org`); Vrátit / Zrušit požadavek.
  Claude ho zpracuje úlohou schránky (7–22 h po 30 min) a kartu / rešerši zapíše na Disk – pak je v aplikaci plná a 3 dny „nová“.
  Když „už v knihovně je“ stejný název, okno to napíše (přidat jde i tak).

Data jsou na Disku `CLAUDE_SCHRANKA/KNIHOVNA` – karty `polozky/*.json` a rešerše `reserse/*.json` píše **jen Claude**
(formát a postup ve skillu `osobni-knihovna`), `moje.json` (můj stav, hodnocení, poznámky, požadavky) **jen motor** pod
zámkem. Požadavek = záznam v `moje.json` + pokyn pro Clauda v `NOVE/…_<id>_knih.md` (aplikace ho neukazuje); vyřízený je,
jakmile existuje karta s `"pozadavek": "<id>"`. Motor: akce `knihovna`, `knihovnaReserse`, `knihovnaPridat`, `knihovnaMoje`,
`knihovnaZrusit` (rozebrané soubory si pamatuje podle času úpravy; neplatný JSON karty se jen vynechá a aplikace ho nahlásí).
Kopii na serveru (Firebase) knihovna nemá – čte se z motoru, jen když je stránka otevřená, a v zařízení se drží pro okamžitý
start; ostatní zařízení se o změně dozví ze značky `zmeny.knihovna`. Moduly `js/knihovna.js` a `js/knihovna_stranka.js` se
stáhnou a spustí až na stránce Knihovna (start aplikace na ně nečeká), čisté funkce `js/knihovna_data.js`, vzhled `knihovna.css`.
Rozšířená pole karet (herci, lide, postavy, fakta, sekce, citaty, podobne) motor propouští od verze `2026-10-12.1` – starší motor
je zahodí (stránka pak ukáže jen základní kartu).

## Nasazení motoru

**Automaticky z PC** (od 5. 10. 2026): `python NASTROJE\asistent\motor\nasad_motor.py` – testy motoru → kontrola projektu
na serveru (motor se tam jmenuje `Kód`, ostatní soubory – starý `Index.html` přehledové aplikace – pošle zpátky beze změny,
takže push nic nesmaže; stejná oprávnění) → `clasp push` → nová verze stávajícího nasazení (adresa `…/exec` zůstává)
→ ověření, že adresa vrací novou verzi (`/exec?verze=1`). ID projektu a nasazení jsou jen v `nastaveni.json` vedle skriptu
(mimo git). Jednorázově na každém PC: Google Apps Script API zapnuté (script.google.com/home/usersettings) a
`npx -y @google/clasp@3.4.1 login`; po úspěšném nasazení se skript zase odhlásí, takže přihlášení je potřeba před každým
nasazením. Když přibude oprávnění, skript kód nahraje, ale nasazení počká, až Michal v editoru
spustí `povolitTabulky` a klikne Povolit (pak skript pustit znovu).

**Ručně** (náhradní cesta, nebo nový projekt):

1. <https://script.google.com> → projekt motoru → `Kód.gs` nahradit obsahem `apps-script/Kod.gs`.
2. ⚙ Nastavení projektu → **Zobrazit soubor manifestu** → `appsscript.json` = obsah `apps-script/appsscript.json`
   (když přibude oprávnění – naposledy Tabulky a služba Drive API pro auto –, spustit jednou `povolitTabulky` a povolit).
3. Uložit; u nového projektu spustit **`nastavApi`** → povolit přístup → z protokolu zkopírovat **klíč** (nikam ho neposílat).
4. **Nasadit → Spravovat nasazení → tužka** → Webová aplikace, Spustit jako **Já**, Kdo má přístup **Kdokoli** →
   Verze **Nová verze** → Nasadit. Adresa (`…/exec`) zůstane stejná.
5. Kontrola: adresa v anonymním okně napíše „Asistent – motor běží.“ (s `?verze=1` jen číslo verze); aplikace v Nastavení →
   Připojení ukáže verzi motoru.

Aplikace pozná starší motor (bez seznamu akcí) a místo nových funkcí ukáže návod na Novou verzi.

Vlastnosti skriptu (⚙ → Vlastnosti skriptu) – všechny nepovinné kromě klíče, který vytvoří `nastavApi`:

| Vlastnost | K čemu |
|---|---|
| `API_KLIC` | klíč aplikace (heslo k poště) – vytváří `nastavApi`, nový `novyKlic` |
| `PRACOVNI_ADRESA`, `PODPISY` | pracovní pošta a podpisy (nastavuje aplikace) |
| `POCASI` | domov pro počasí (nastavuje aplikace: Nastavení → Počasí → Domov; výchozí Veselí nad Moravou) |
| `AUTO_ZMENA`, `ZDRAVI_ZMENA`, `WHOOP_OTISK` | značky změn auta a zdraví (`zmeny`); otisk posledních dat WHOOP (spravuje motor) |
| `WHOOP_CLIENT_ID`, `WHOOP_CLIENT_SECRET`, `WHOOP_REDIRECT_URI` | propojení s WHOOP (zadá Michal sám) |
| `ZDRAVI_KLIC` | klíč zkratky Zdraví (vytvoří aplikace v Nastavení → Zdraví) |
| `NTFY_TEMA`, `UPOZORNENI_WHOOP` | upozornění do iPhonu (zapíná aplikace v Nastavení → Upozornění), poslední hodina stažení WHOOP pro upozornění |
| `TYDEN_ZDRAVI_POZADANO`, `TYDEN_ZDRAVI_ODESLANO` | týdenní shrnutí zdraví: poznámka pro Clauda už je (týden a čas úpravy jeho souborů), e-mail za týden odešel (spravuje motor) |
| `NAVRHY_ODPOVEDI` | návrhy odpovědí: obe / osobni / vypnuto (nastavuje aplikace) |
| `POSTA_VEDOMI` | Beru na vědomí: { id vlákna: čas poslední zprávy } – nejvýš 240 za 100 dní (zapisuje akce `postaOznacit`) |
| `DOCHAZKA_URL`, `DOCHAZKA_WEB` | odkud číst docházku dorostu (výchozí: odvodí se z webu dorostu) |
| `POCASI_MISTA`, `POCASI_POLOHA` | místa podle polohy a poslední poloha pro upozornění (spravuje motor) |
| `REELY_STAV` | které reely už jsou na Instagramu (nastavuje aplikace) |
| `AUTO_TABULKA` | ID tabulky Google s náklady auta (nastaví aplikace odkazem na stránce Auto) |
| `IG_TOKEN`, `IG_UCET`, `IG_TOKEN_OBNOVA`, `REELY_PLAN`, `PLAKATY_PLAN` | Instagram: klíč (vloží Michal, motor obnovuje), účet, plán zveřejnění reelů a plakátů (čas, označené účty, průběh `kroky` s časy, `kontrola`, `stavIg`, zámek `bezi`; nejvýš 25 položek a 8 000 znaků) |
| `IG_SPOUSTEC` | kdy naposledy běžel spouštěč `instagramKazdych10Min` (aplikace pozná „spouštěč neběží“) |
| `REELY_POPISEK:<id>` | popisek naplánovaného reelu (do zveřejnění nebo zrušení plánu; úprava popisku je v `REELY/upravy.json`) |
| `PRIBEHY_PLAN` | plán příběhů z fotek (jako `REELY_PLAN`; fotky v `REELY/pribehy`) |
| `IG_SDILENO_UKLID`, `IG_UKLID_DEN` | soubory, které se nepodařilo vrátit na soukromé { id: počet nezdarů }, a den poslední kontroly sdílení |
| `REELY_NAVRHY_POZADANO` | kdy aplikace požádala Clauda o návrhy popisku reelu { id: ms } (nejvýš 60) |
| `FOTBAL`, `DRUHY_KALENDARU`, `ICS_KALENDARE`, `SKRYTE_KALENDARE`, … | spravuje motor sám |

## Instalace aplikace
Adresa: <https://mk-asistent.github.io> (organizace `mk-asistent`, vlastní adresa kvůli oddělení dat).
- **iPhone / iPad:** Safari → Sdílet → **Přidat na plochu** → v aplikaci se **přihlásit účtem** (e-mail a heslo),
  jinak „Připojit adresou a klíčem“ a vložit „kód pro připojení“ (Nastavení → Připojení → Připojit další zařízení na PC; se zapnutým účtem ho ukáže až po hesle).
- **Účet:** založí se v konzoli Firebase (registrace je vypnutá). Na připojeném zařízení Nastavení → Připojení → Účet →
  přihlásit – adresa motoru a klíč se uloží do účtu (odtud je bere server a nová zařízení). Po novém klíči motoru
  (`novyKlic`) na připojeném zařízení „Změnit adresu nebo klíč“ – uloží se i do účtu.
- **PC (Windows, Chrome nebo Edge):** Nastavení → Aplikace → **Nainstalovat na PC** (nebo ikona Nainstalovat v adresním
  řádku) → pravým na ikonu v hlavním panelu → **Připnout na hlavní panel** → `chrome://apps` → pravým na Asistent →
  **Spustit aplikaci při přihlášení** (Edge: `edge://apps` → ⋯ → Automaticky spustit při přihlášení zařízení). Odznak,
  oznámení ve Windows a mini okno: oddíl **Asistent na PC** níž.
- Bez motoru jde aplikaci vyzkoušet s ukázkovými daty („Jen vyzkoušet“).
- **Nové verze:** service worker posílá aplikaci vždy celou z jedné uložené verze (moduly k sobě sedí, start hned
  i bez sítě); novou verzi stáhne na pozadí a aplikace se sama jednou znovu načte (`js/start.js`, rozepsaný text
  nesmaže). `VERZE` v `sw.js` je otisk obsahu souborů → po každé změně `node testy/sw_verze.js --zapsat` (test jinak
  selže). Když se aplikace přesto nespustí (prázdná obrazovka), za 8 s nabídne **Načíst znovu** (smaže uložené soubory
  aplikace, data i přihlášení zůstanou). Dřív šel každý soubor zvlášť ze sítě s limitem 3 s a při pomalé síti se
  míchaly dvě verze – aplikace v mobilu se pak nespustila (5. 10.).

## Asistent na PC – odznak, oznámení ve Windows, mini okno (od 18. 10. 2026)
Michal 18. 10.: „něco jako widget na PC … oznámení na e-maily, rychle se podívat na věci na mém webu“. Postavené na téhle
PWA (žádný nový program, žádná nová serverová infrastruktura). Jen na PC s myší (`naPc()` v `js/stav.js` – telefon a iPad
nic z toho neukazují). Moduly se načtou až po startu nebo při použití (`js/pc.js`, `js/mini.js`, `mini.css`), start aplikace
na ně nečeká.
- **Instalace:** `manifest.webmanifest` (okno `standalone`, ikony any + maskable, `id`) a **rychlé akce** pravým na ikonu:
  Pošta (`?zkratka=posta`), Přehled (`?zkratka=prehled`), **Mini okno** (`./#mini`), Nový zápis jídla (`?zkratka=jidlo`) –
  ikony `ikony/zkratka-*.png` 96 a 192 px. Nastavení → Aplikace → oddíl **Na tomhle PC**: Nainstalovat na PC (zachycená
  `beforeinstallprompt` v `js/start.js`), návod (připnout, spustit při přihlášení), odznak, oznámení, mini okno.
  Překryv titulku okna (`window-controls-overlay`) záměrně ne: tlačítka okna by ležela přes horní lištu a v malém mini okně
  přes zavírací tlačítka oken; titulek má barvu `theme_color` (krémová / tmavá) i tak.
- **Sdílet → Asistent** (od 25. 10.): manifest `share_target` (GET `./?sdilet=tip&title&text&url`) – nainstalovaný
  Asistent je v nabídce Sdílet ve Windows / v Chromu. `app.js zkratkaZAdresy` → `schranka.posliTip` → akce `poznamka`
  s textem `TIP k prověření: <odkaz>` (+ titulek; `textTipu` v `js/rozbor.js`, odkaz i z pole `text`) – stejně jako
  zkratka „Tip pro Clauda“ v iPhonu, hlídač ho pozná podle začátku textu. Od 29. 12. se tip jen **předvyplní do pole ve
  Schránce a odešle ho až Uložit** – adresu `?sdilet=` umí otevřít i cizí odkaz. Ze stejného důvodu `?otevri=vlakno:…`
  z cizí stránky ukáže jen Poštu s nabídkou Otevřít. Záloha bez instalace: Schránka → **Vložit tip** (odkaz ze schránky
  Windows, `navigator.clipboard.readText`; posílá hned) a záložka v liště (NAVOD schránky).
- **Odznak na ikoně** (Badging API, `navigator.setAppBadge`): počet e-mailů, které **hoří + čekají na odpověď** (jako „čeká“
  na Přehledu – hoří, čeká, otázka), nebo **jen hoří**, nebo vypnuto. Jen nainstalovaná aplikace, dokud běží (i minimalizovaná).
- **Oznámení ve Windows** (`showNotification` ze služby – jdou i při minimalizovaném okně): nová konverzace **hoří**, nová
  nepřečtená **čeká na tebe** / otázka, **hlídaný odesílatel**, **Claude se ptá k jídlu**, **reel / plakát / příběh vyšel nebo
  nevyšel**, **připomínka doplňku** (stejné pravidlo jako ntfy: `ZDRAVI_REZIM.json → pripomenout`). Zdroj = data, která
  aplikace už má (kopie ze serveru přes `onSnapshot` → `poNovychKopiich` → překreslení → `pc.poVykresleni`). Pravidla
  (`js/pc_vyber.js`, test `testy/test_pc_vyber.mjs`): první vyhodnocení po otevření jen zapamatuje, co už je; co přišlo do
  zavřené aplikace, ukáže okno Co je nového, ne oznámení; konverzace, kterou aplikace znala, a začne hořet = oznámení; každá
  věc jednou (`asistent.data.oznameno` v zařízení, 30 dní); víc než 3 naráz = jedno souhrnné; **tiché hodiny 22–6**; každý
  druh jde vypnout. **Soukromí:** výchozí jen odesílatel a stav (PC v práci vidí ostatní), volba „I předmět“. Oprávnění se
  žádá až klepnutím na Zapnout oznámení. Klepnutí na oznámení: `sw.js notificationclick` → okno aplikace se ukáže a otevře
  ten e-mail / věc (`app.js otevriCil`), když žádné neběží, otevře nové s `?otevri=…` a jednorázovým lístkem v mezipaměti
  (`platiListek` – bez něj, tedy z cizího odkazu, aplikace e-mail jen nabídne). Dvě okna (hlavní + mini) se střídají
  přes Web Locks. **Zavřená aplikace = nic** (do iPhonu dál ntfy) – proto „Spustit aplikaci při přihlášení“. Bez účtu se
  pošta obnoví jen při otevření a Obnovit (Nastavení to řekne).
- **Mini okno** (`#mini`, `js/mini.js`, `mini.css`): ~360 × 640 – hoří a čeká v poště (klepnutí otevře e-mail v hlavním
  okně), dnešní program, pití (+0,5 l) a doplňky dnes (odškrtnout), další zápas a poslední výsledek, co dnes vyjde na
  Instagramu, počasí a připravenost. Tři podoby: **Ctrl+Shift+A** (nebo Mini přehled dole v levém pásu) přepne hlavní okno na mini a zpět
  (v záložce Chromu tu zkratku bere Chrome, v nainstalované aplikaci jde); **samostatné okno** – zástupce Mini okno z ikony
  nebo Nastavení → Otevřít mini okno (`window.open` popup 380 × 700; okno ze zástupce se samo zmenší, hlavní okno si pamatuje
  svou velikost `asistent.okno`), e-mail z něj se otevře v hlavním okně (opener, jinak `BroadcastChannel('asistent-okna')`,
  když se nikdo neozve, nové okno); **plovoucí okno vždy navrchu** – Document Picture-in-Picture (Chrome / Edge 116+),
  obsah se obnovuje po každém překreslení aplikace, styly se do okna zkopírují; bez API se tlačítko neukazuje. Mini neukládá
  snímek pro rychlý start (celé aplikaci ho nemaže) a neukazuje okno Co je nového.
- **Widgety přímo v panelu Widgety Windows 11** (Edge, manifest `widgets`, šablony Adaptive Cards) zatím ne: aplikace by se
  musela zabalit (PWABuilder) a vydat v Microsoft Store, widget je samostatný vzhled z Adaptive Cards (ne naše HTML) a data
  by si musel stahovat service worker sám (s přihlášením k účtu) – podrobně ve skillu asistent-aplikace (oddíl PC).

## Co se jak často načítá (šetří limity Googlu – Michal 5. 10.)
| Data | Server (Firebase, 6–23 h) | Aplikace |
|---|---|---|
| Pošta, schránka, kalendář | každých 10 min (pošta s otiskem – beze změny bez načítání zpráv) | z kopie hned |
| Fotbal, nastavení (`info`) | jednou za hodinu | kopie platí 3 h |
| Reely, plakáty | jednou za půl hodiny; když se zveřejňuje na Instagram (`zmeny.instagramBezi`), každou obnovu | kopie platí 90 min; průběh zveřejňování přímo z motoru (`igStav` / `igKrok`), když něco běží nebo vyjde do 30 min |
| Značky změn (`zmeny`) | každá obnova (v dávce – do 9. 10. ji motor v dávce odmítal, aplikace se proto ptala zvlášť) | auto a zdraví se načtou, když se k nim zapisovalo odjinud (i zkratka, Claude, WHOOP) |
| Zdraví (voda, jídlo, doplňky, váha) | – (jen motor, zdravotní data jen na Disku; motor drží hotový přehled v mezipaměti) | po signálu / značce změny hned; na pozadí (přednačtení) s účtem po 30 min, bez účtu po 10 min |
| WHOOP | spouštěč motoru každých 10 min stáhne nová data nejvýš 1× za 30 min | čtení Zdraví na WHOOP nečeká (dřív 10 s) |
| Počasí | – (jen motor, podle polohy zařízení) | na pozadí po 15 min (i „teď“ z Open-Meteo, to je uložené i v zařízení) |
| Auto (tabulka) | – | přednačte se po startu (v zařízení starší než 6 h, bez účtu 1 h), po značce změny nebo signálu hned (i mimo stránku); na stránce Auto poprvé za běh |
| Knihovna | – (jen motor; značka `zmeny.knihovna` jde s ostatními značkami) | modul i data se přednačtou po startu (starší než 6 h, bez účtu 1 h – bez účtu se stránka při otevření ještě obnoví), podle značky změny; dokud něco čeká na Clauda, na stránce každých 5 min |

**Všechno hned – připravenost** (Michal 18. 10.: „stále mi celkem nevyhovuje, že to není vše vždy ready, že se to načítá“;
`js/pripravenost.js`, měření `testy/mereni_pripravenosti.js`):
- **Data z minula hned:** každá stránka ukáže, co zařízení zná (localStorage, i „teď“ počasí), a obnoví se potichu – v hlavičce
  malé „aktualizuji…“, když obnova trvá déle než 0,7 s (mimo tok stránky, nic neposkočí). Kostřička jen v úplně prázdném
  zařízení (Knihovna až po 0,3 s, modul se načítá ze zařízení).
- **Přednačtení po startu:** až doběhne start, v klidu (`requestIdleCallback`) jedna dávka k motoru se vším pomalým, co je
  v zařízení staré nebo chybí – zdraví, počasí, plakáty, knihovna (i modul), docházka, tabulky fotbalu; auto zvlášť (motor ho
  v dávce neumí). Přepnutí na Zdraví, Auto, Knihovnu… pak nic nečeká.
- **Obnova, dokud aplikace běží** (nainstalovaná na PC celý den): kontrola každou minutu, oblast se načte, až je starší než
  její mez (tabulka výš); i v minimalizovaném okně, ne když PC spí – po probuzení (mezera v kontrolách > 3 min) hned. Jedno
  okno naráz (`navigator.locks`), druhé okno (mini okno, záložka) si data vezme ze zařízení (událost `storage`), nic nečte
  znovu. Motor nejde → další pokus nejdřív za 10 min. Bez účtu se po 10 min obnoví i pošta, schránka a kalendář (jen
  ve viditelném okně).
- **Telefon šetrně:** přednačtení ne v úsporném režimu dat, na mobilních datech ani se slabou baterií (kde to prohlížeč řekne –
  Android Chrome); iPhone to neřekne → jednou za start a po návratu z pozadí nejdřív po 10 min; obnova po minutách jen na
  PC a na Wi-Fi.
- **Zápisy hned:** voda (i dvakrát rychle za sebou), zpět, jídlo a jeho smazání, doplňky, váha a její smazání, tankování /
  výdaj / úprava / smazání zápisu auta, moje poznámka, Hotovo v poště – v aplikaci hned, motor je dožene na pozadí; když
  se zápis nepovede, zmizí a řekne proč (váha zpátky v poli, okno tankování znovu se vším napsaným).

**Start** (Michal 9. 10.: „dostat načtení na sekundu“): aplikace se ukáže hned z dat v zařízení a obnoví se potichu –
kolečko u Obnovit jen po klepnutí. Knihovny Firebase stahuje index.html hned (`modulepreload`) a service worker je po prvním
použití vydává ze zařízení; funkce Firebase (obnovHned) až při první obnově.

**Rychlost práce na stránce** (Michal 9. 10.: „co nejrychlejší práce na stránce“; měření `testy/mereni_rychlosti.js`):
- **Okamžitý snímek:** při odchodu z aplikace (do pozadí, zavření) a 4 s po posledním překreslení se uloží HTML viditelné
  stránky a lišt (`asistent.data.snimek`, `ulozSnimek` v app.js). Při dalším otevření ho `js/start.js` ukáže hned po
  načtení HTML – ještě než se stáhnou a spustí moduly; `start()` ho pak smaže a ve stejném kroku vykreslí aplikaci
  (`zrusSnimek`). Jen ze stejného dne, pro stejnou stránku (Dnes, Schránka, Pošta, Kalendář, Zdraví, od 18. 10. i Fotbal a Auto) a stejné rozložení
  (telefon / iPad / PC); klepnutí čekají na aplikaci; záchrana „Načíst znovu“ platí i pod snímkem. Maže se s uloženými
  daty, při odpojení a u nové verze (`asistentBezSnimku`); vypnout jde `asistent.bezSnimku` v localStorage.
- **Moduly naráz:** index.html přednačte všech 30 modulů, které app.js při startu importuje (`modulepreload`) – **nový modul
  `js/*.js` = řádek do index.html i do `SOUBORY` v sw.js** (test „index.html: modulepreload“ to hlídá). Ukázková data
  (`ukazka.js`) se načtou až v ukázkovém režimu.
- **Překresluje se jen změna:** Dnes (karty), Pošta (lišty a seznam), Schránka, Kalendář, Zdraví (od 18. 10.), hlavička a lišty se přepíšou, jen
  když se jejich HTML změnilo (`nastavHtml` v app.js) – načtení jiných dat nemaže rozepsanou odpověď Claudovi (text, fokus
  i kurzor se vrátí, i když se karta vymění), otevřenou bublinu grafu ani posun časové osy. Nový kód, který mění DOM přímo
  (třída, `hidden`, hodnota pole), musí počítat s tím, že ho překreslení nemusí vrátit zpět.
- **Pošta:** řádky mimo obrazovku prohlížeč neskládá (`content-visibility: auto`), náhledy se čistí jednou (paměť
  `cistaUkazka`), výška detailu vedle seznamu se měří (`--posta-detail-nahore`).
- **Telefon:** karty Dnes a Zdraví pod obrazovkou se skládají až při posunu k nim (`content-visibility` v app.css) – první
  obraz při otevření o ~0,4 s dřív (měřeno CPU 4×); test, který měří karty, musí stránku napřed projet. Snímek celé stránky
  (`fullPage`) by obsah mimo obrazovku nechal prázdný – testy ho na dobu snímku vykreslí (`novaStranka`), ruční kontrola
  přidá styl `* { content-visibility: visible !important }`.

**Hned na všech zařízeních** (Michal 9. 10.: „na mobilu jsem přidal vodu a na PC to není – má to být aktuální hned“):
- Zápis ke zdraví nebo k autu → aplikace zapíše do účtu signál `data/_signal` (`{ zdravi: ms, auto: ms }` – jen čas, žádná
  zdravotní data; pravidla `firestore.rules` nic jiného nepustí). Ostatní zařízení ho dostanou živě a načtou si zdraví / auto
  z motoru; zařízení, které zapisovalo, svůj signál znovu nenačítá. Zápis ke zdraví ani autu kopie na serveru nezneplatní.
- Ostatní zápisy zneplatní jen kopie své oblasti (poznámka → schránka, archivace → pošta, událost → kalendář; neznámý zápis
  všechno) a server za 2 s obnoví jen je (`obnovHned` s `jen`, bez omezení 45 s) – poznámka je na druhém zařízení za pár
  vteřin, bez čekání na poštu. Běží-li zrovna jiná obnova, ta po změně se pustí hned po ní.
- **Obnovit** a otevření se staršími kopiemi (> 4 min) = celá obnova (`vse`, nejvýš 1× za 45 s). Server jede 6:00–23:50.
Intervaly: `INTERVALY_MIN` v `firebase/functions/obnova.js`, platnost kopií `MAX_STARI_ID` a oblasti zápisů `KOPIE_ZAPISU`
v `js/ucet.js`.

**Nová verze aplikace** (service worker, `js/start.js`): načte se sama, když tím nic nezmizí (žádný panel, rozepsaný text ani
nahrávání; text v hledání nevadí) a aplikace je skrytá, nikdo na ni od otevření nesáhl, nebo na ni tři minuty nesáhl. Stránka, téma
Archera i posun zůstanou. Jinak svítí „Nová verze aplikace · Načíst teď“, dokud se nenačte. Test `testy/test_nova_verze.js`.

## Ztracené odpovědi motoru
Google odpověď na POST webové aplikace občas ztratí (hlavně když běží víc pomalých dotazů naráz): prohlížeč pak skončí na
úvodu motoru (`doGet` – „Asistent – motor běží.“) nebo na 404 z `script.googleusercontent.com`, i když motor akci
provedl. Aplikace proto posílá s každým dotazem `rid` a ztracenou odpověď zkusí ještě 2× se stejným `rid`; motor zápis
se stejným `rid` podruhé neprovede a vrátí výsledek prvního běhu (CacheService 10 min, čtení se nepamatují –
`CTENI_MOTORU`). Server Firebase (jen čte) zkouší ztracenou odpověď znovu taky. Obnovit s účtem nechá poštu, kalendář
a reely na serveru (dřív posílal motoru deset dotazů naráz).

## Pracovní pošta
Motor čte jen Gmail. Pracovní schránka se do něj dostane **přeposíláním kopií** od poskytovatele; odpovídá se přes
Gmail → Nastavení → Účty → **Odesílat poštu jako**. V aplikaci Nastavení → Pošta zadat pracovní adresu – aplikace
poštu oddělí a odpovídá z adresy, na kterou zpráva přišla.

## Pracovní pošta přímo z WEDOS (server IMAP/SMTP – od 9. 10. 2026)
Bez přeposílání do Gmailu: **server Firebase se k pracovní schránce přihlašuje sám** – IMAP čte Doručené a Odeslané za
30 dní, SMTP odesílá z pracovní adresy (`firebase/functions/wedos.js` čisté funkce, `wedos_schranka.js` práce se
schránkou, funkce `obnovWedos` každých 10 min 6–23 h a `wedos` z aplikace). Konverzace mají **stejný tvar a stavy jako
pošta z motoru** (hoří, čeká na tebe, otázka, čekáš na ně, řeší se, informace – pravidla převzatá ze `stavADuvod_`, test je
porovnává s motorem); místo kategorie Aktualizace se pozná rozesílka a automat podle hlaviček (List-Id, Auto-Submitted).
Konverzace podle Message-ID / In-Reply-To / References, odpověď bez hlaviček podle předmětu; v seznamu jen konverzace se
zprávou v Doručené (Hotovo = archiv ji schová, i když tvoje odpověď zůstává v Odeslaných).
- **Nastavení → Pošta → Pracovní schránka přímo (WEDOS)** (`js/wedos.js`, potřebuje účet): adresa (předvyplněná z
  pracovní pošty), jméno odesílatele, servery (jen `*.wedos.net`) → Zapnout a vyzkoušet; stav spojení, poslední
  synchronizace, chyba (špatné heslo, server), Synchronizovat teď, Vypnout. **Heslo se do aplikace nezadává** – uloží ho
  Michal příkazem z `firebase/NASAZENI.md` do Secret Manageru.
- Data: kopie `data/wedos` (souhrny), detaily `wedosDetaily/{id}` (10 nejnovějších předem, ostatní při otevření), akce
  `wedos` = `obnov | detail | precteno | archivovat | smazat | vratit (id / ids – výběr víc e-mailů jedním příkazem IMAP,
  Vrátit vrátí celý výběr) | vedomi (Beru na vědomí: ids, kdy = { id: čas poslední zprávy }, zrusit, neprectene) | odeslat |
  vypnout`; po akci se kopie upraví hned. Beru na vědomí si server pamatuje ve svém stavu (`wedosInterni/stav.vedomi`,
  nejvýš 500 za 100 dní) a použije při každém složení seznamu, dokud nepřijde nová zpráva. Kopie nese `umi:
  ['vedomi', 'hromadne']` – aplikace podle toho ukáže Beru na vědomí a hromadné akce (se starším serverem je nenabídne).
  Odeslání: odpověď s In-Reply-To / References a citací, odpověď všem, přeposlání s přílohami, nový e-mail; kopie do
  Odeslaných (APPEND), u odpovědi příznak \Answered; `idOdeslani` – opakovaný pokus e-mail nezdvojí.
- Šetrně: každých 10 min jen STATUS složek; texty a detaily jen u nových zpráv; po špatném hesle pauza 15 min → 8 h.
- **Pošta se zapnutou schránkou** (`js/wedos.js`, v `posta.js` malé háčky „WEDOS“): účet **Pracovní** je ze schránky
  WEDOS místo Gmailu (Gmailová pracovní pošta a souhrny z PC se pak neukazují) – seznam, počty na Dnes, detail z účtu
  (`wedosDetaily`, bez čekání na schránku; jinak ze serveru), otevřením přečteno, Označit jako nepřečtené, **Hotovo**
  (archiv) s **Vrátit**, Odpovědět / Všem / Přeposlat / Nový e-mail z účtu Pracovní (odesílá server přes SMTP WEDOS, Od =
  pracovní adresa, citaci připojí server), v Aktualizacích „Označit vše jako přečtené“ i pro rozesílky WEDOS, pravé
  tlačítko, Beru na vědomí, výběr víc e-mailů a Smazat (koš) s Vrátit. Připomenout,
  skupiny (štítky Gmailu) a Spam u pracovní pošty nejsou. Obnova: při otevření a návratu do aplikace (kopie starší 4 min),
  tlačítkem Obnovit a živě s kopiemi; chyba schránky (špatné heslo) je pruhem nad seznamem, prázdná Pracovní řekne proč.
  Nastavení → Pošta pak neukazuje návod na přeposílání ani „Odesílat poštu jako“; pracovní podpis je k adrese WEDOS.
- Firestore navíc drží detaily pracovních e-mailů (celé texty 10 nejnovějších konverzací) – čte je jen vlastník a server;
  vypnutí v aplikaci vše smaže. Testy: `node firebase/functions/test.js` (napodobený IMAP/SMTP, bez sítě).

## Bezpečnost
- **Klíč je heslo k poště.** Při ztrátě zařízení: v editoru motoru spustit `novyKlic`.
- Kdo má přístup do **Studia**, má vlastní klíč `st_…` jen na akce Studia – k poště ani jinam se s ním nedostane (test projde všechny akce motoru).
- Zkratka Zdraví má **vlastní klíč jen pro zápis** – poštu neotevře. WHOOP secret je jen ve vlastnostech skriptu.
- HTML e-maily běží v rámečku **bez skriptů**; obrázky z webu se načtou až na klepnutí „Zobrazit“.
- Repozitář je veřejný (GitHub Pages zdarma jinak nejde): žádné adresy motoru, klíče, odkazy na kalendáře ani osobní
  údaje. Ukázková data jsou vymyšlená (i hráči na stránce Fotbal); testovací vzorky ČHMÚ a fotbal.cz jsou veřejná data.
  Konfigurace Firebase v `js/ucet.js` je veřejná z principu (není tajná) – přístup hlídá přihlášení a pravidla databáze.
  Commity mají jen skrytou adresu GitHubu (noreply), ne osobní e-mail.
- Aplikace smí volat jen motor (`script.google.com`), Open-Meteo a vlastní projekt Firebase (přihlášení, databáze,
  funkce – CSP `connect-src`; knihovny Firebase z `gstatic.com`); nic jiného z ní neodejde.
- **Firestore (účet):** adresa motoru a klíč (`uzivatele/{uid}`) a kopie dat pro rychlý start – přehled pošty (odesílatel,
  předmět, ukázka), schránka, kalendář na 2 měsíce, nastavení, fotbal a reely (`uzivatele/{uid}/data`). Čte je jen
  přihlášený vlastník a server; registrace je vypnutá. **Zdraví a počasí na server nejdou.** Tytéž kopie si aplikace drží
  i v zařízení (IndexedDB): po otevření čeká jen na ověření přihlášení, ze sítě pak přijdou změny. Když server naposledy déle
  než den stál, na Firebase se nečeká vůbec a data jdou rovnou z motoru. Odhlášení účtu i Smazat uložená data je ze zařízení smaže.
- Data, která zůstávají jen na Michalově Disku: zdraví a režim doplňků, plné FOTBAL.json, podklady a návrhy odpovědí na
  poštu, hlídaní odesílatelé pošty (`POSTA_HLIDANI.json` – vždy „hoří“), videa reelů (nezletilí hráči – videa se nesdílí, odkaz otevře jen Michalův účet).

## Testy
```
node apps-script/test/ics.test.js      # kalendář .ics: opakování, zóny, výjimky
node testy/test_jmeniny.mjs            # svátky: domácké tvary, výběr, hromadné přidání oblíbených bez duplicit, nejbližší svátek
node apps-script/test/motor.test.js    # motor s napodobenými službami Googlu, ČHMÚ, WHOOP
cd testy && npm i && npx playwright install chromium && node test_aplikace.js   # telefon, iPad, PC, tmavý režim
JEN=telefon node test_aplikace.js      # jen testy, jejichž název obsahuje „telefon“
PORT_TESTU=8776 node test_aplikace.js  # jiný port, když na PC zrovna běží testy z jiné kopie repa
node testy/test_plakat.mjs             # plakát: víkendy, plakát podle rozlosování, znaky soupeřů, souhrn pro Clauda
node testy/test_ig_prubeh.mjs          # Instagram: kroky s časy, zaseknutí, kdy se ptát motoru
node testy/test_pc_vyber.mjs           # PC: co ohlásit oznámením ve Windows (nové, tiché hodiny, soukromí) a číslo na ikonu
node testy/sw_verze.js --zapsat        # po změně souborů aplikace: VERZE service workeru podle obsahu
node firebase/functions/test.js        # server: obnova kopií z napodobeného motoru
node testy/mereni_rychlosti.js         # rychlost: studený/teplý start, přepínání stránek, e-mail, psaní (telefon CPU 4×, pomalé 4G)
node testy/mereni_pripravenosti.js     # připravenost: kdy má každá stránka obsah a čerstvá data (motor 3 s; data z minula, přepnutí, prázdné zařízení)
```
Testy aplikace běží i s účtem – Firebase je v nich napodobený (knihovny přes `page.route`, data v testu), skutečný
projekt se nevolá.
