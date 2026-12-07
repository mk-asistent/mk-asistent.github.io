// Archero – data stránky (píše Claude; zdroj: 2 záznamy obrazovky účtu 7. 12. 2026 + rešerše archero.wiki, Reddit, PocketGamer).
// Obrázky: archero/i_*.jpg = výřezy vybavení, s_*.jpg = snímky obrazovky (442×960), k_*.jpg = kusy z kolekce.
// Herní data, žádné osobní údaje.

export const DATA = {
  stav: {
    kdy: 'Stav ze 7. 12. 2026 · verze hry 8.4.1',
    titul: 'Wukong ★★★ v Golden Eyes',
    podnadpis: 'Účet 108 · ATK 228 549 · HP 1 007 245',
    shrnuti: 'Silný Celestial set (všechno S Mythic), Lifetime Privilege Card máš. Brzdí tě zlato a úroveň 109 (63 %), ' +
      'prázdné Empyrium a nevyužité zdroje (oltář, šatník, úlomky hrdinů). Trident je běh na roky, ne na 5 000 Kč.',
    cisla: [
      ['Úroveň účtu', '108', '63 % do 109 – odemkne talenty a hrdiny'],
      ['ATK', '228 549', 'z 212 555 (2. 12.)'],
      ['HP', '1 007 245', 'z 934 066 (2. 12.)'],
      ['Gemy', '10 685', 'rezerva na event'],
      ['Zlato', '10,5 mil.', 'hlavní brzda'],
      ['Kapitola', '83 · 6/10', 'Hero 51 hotová, Inferno 10 0/20'],
      ['Faith (Sigil)', '34', 'ATK +6 382, HP +44 660'],
      ['Mazlíčci', 'ATK 13 230', 'HP 59 485'],
      ['Relikvie', 'Supreme 1/7', 'Holy 11/43 · Radiant 39/51 · Rare 23/23'],
      ['Divine Arms ruda', '1 692 / 2 500', 'na Trident chybí 808 + 2× S Mythic zbraň']
    ]
  },

  vybaveni: [
    { nazev: 'Celestial Might', obr: 'i_might', kratce: 'Zbraň · S Mythic M+2 · Lv.98', verdikt: 'nechat',
      detail: ['Nejlepší zbraň, kterou teď můžeš mít. Trident by ji nahradil, ale potřebuje 2× S Mythic zbraň přesně v kvalitě M: tohle kladivo + další S Mythic = 8 S Epic zbraní.',
        'Recept bere jen čisté M (ověřeno v Gemini Notebooku archero.wiki 7. 12.): kladivo M+2 bys musel vrátit přes Reset → Downgrade (500 gemů za M+2 i M+1). Sežrané ALE se vrátí jako ALE merge tokeny, scrolly a zlato taky.',
        'Zlato do levelu kladiva klidně dávej – i kdyby jednou šlo do Tridentu, levely se při kování vrací v materiálu jen částečně, takže drž rozumnou míru: vždy jen tolik, aby byla zbraň na úrovni ostatních kusů.'] },
    { nazev: 'Celestial Warplate', obr: 'i_warplate', kratce: 'Zbroj · S Mythic · Lv.97', verdikt: 'cil',
      detail: ['Jediný kus bez +. M+1 zvedne strop levelu a staty sady. Materiál máš: dvě S Warplate v kolekci (Lv.11 a Lv.13).',
        'Blacksmith → Fuse Equipment → nasazená Warplate → hra ukáže, co chce. Pokud chce S ALE, je to dlouhodobý cíl, ne hned.'] },
    { nazev: 'Celestial Band', obr: 'i_band', kratce: 'S Mythic M+2 · Lv.105', verdikt: 'nechat', detail: ['V pořádku, jen levelovat se zbytkem sady.'] },
    { nazev: 'Celestial Bracer', obr: 'i_bracer', kratce: 'S Mythic M+2 · Lv.98', verdikt: 'nechat',
      detail: ['V pořádku. SS náramek z Divine Arms (Warlord state, ATK +20 %) chce 2× S Mythic náramek – stejně dlouhá cesta jako Trident.'] },
    { nazev: 'Celestial Talisman', obr: 'i_talisman', kratce: 'S Mythic M+2 · Lv.105', verdikt: 'nechat',
      detail: ['Verze 8.2.0 posílila Talisman v kvalitě Titan Tales – až budou materiály (S ALE talisman), je to další krok. S talisman z kolekce nerozebírat.'] },
    { nazev: "Dragon's Ring", obr: 'i_dring', kratce: 'Prsten · M+2 · Lv.95', verdikt: 'nechat',
      detail: ['Tier A (PocketGamer 12/2026). Nejnižší level ze sady – při levelování ho doháněj.'] },
    { nazev: 'Laser Bat', obr: 'i_bat', kratce: 'Mazlíček-medailon · Titan Tales · Lv.103', verdikt: 'nechat', detail: ['Tier A, v Titan Tales. Nech.'] },
    { nazev: 'Bone Warrior', obr: 'i_bone', kratce: 'M+2 · Lv.105', verdikt: 'nechat', detail: ['Nech, levelovat průběžně.'] },
    { nazev: 'Enlightenment', obr: 'i_book', kratce: 'Kniha · Ancient Legendary · Lv.106', verdikt: 'nechat',
      detail: ['Tier A knih. Je to tvůj nejvýš levelovaný kus. Ice Realm / Arcanum of Time nejsou výrazně lepší, aby se vyplatilo přecházet.'] }
  ],

  kolekce: [
    { obr: 'k_mightS', nazev: 'S Celestial Might', co: 'Lv.1 · materiál na M+ zbraně' },
    { obr: 'k_spearS', nazev: 'S kopí (DK)', co: 'Lv.1 · S zbraň = cesta k Tridentu' },
    { obr: 'k_warplate11', nazev: 'S Warplate', co: 'Lv.11 · na M+1 zbroje' },
    { obr: 'k_warplate13', nazev: 'S Warplate', co: 'Lv.13 · na M+1 zbroje' },
    { obr: 'k_bandS', nazev: 'S Band', co: 'Lv.10 · materiál' },
    { obr: 'k_talismanS', nazev: 'S Talisman', co: 'Lv.1 · materiál' },
    { obr: 'k_wolfS', nazev: 'S medailon (vlk)', co: 'Lv.1 · materiál' },
    { obr: 'k_bluebookS', nazev: 'S kniha', co: 'Lv.1 · materiál' },
    { obr: 'k_bookpS', nazev: 'S kniha (fialová)', co: 'Lv.1 · materiál' },
    { obr: 'k_ringpS', nazev: 'S prsten (fialový)', co: 'Lv.1 · materiál' }
  ],

  systemy: [
    { nazev: 'Equipment Altar', obr: 's_altar', znamka: 'ted', stav: 'Sacrifice 55/60 · červené krystaly 2 600/350',
      tip: 'Máš materiál na Upgrade Altar teď – Attack, Max HP a Hero base stats na celý účet.', detail: ['Talent → Altar → Equipment Altar → Sacrifice → Upgrade Altar. Safír 33 849/400 taky stačí.'] },
    { nazev: 'Hero Altar', obr: 's_hero_altar', znamka: 'ted', stav: '60/60 · Ascension 4/4000',
      tip: 'Obětuj přebytečné úlomky hrdinů (Bulk Selection, max 150 naráz). Nikdy ne Wukonga, Zeuse a S hrdiny.',
      detail: ['Máš desítky druhů úlomků (×104, ×150, ×159, ×214…). Wukong potřebuje 80 úlomků na 4★ (máš 60), Zea si taky nech.'] },
    { nazev: 'Empyrium', obr: 's_emp_trial', znamka: 'ted', stav: 'Nemáš žádné · lineup prázdný',
      tip: 'Největší díra účtu. Melinda\'s Empyrium Power (499 Kč) dá 22 S + 31 A úlomků, Temple Torch shop prodává Random S Empyrium Shard.',
      detail: ['SS Evernight Lamp 1/90, A Stardust Scepter 0/30. V Empyrium Trial je máš jen na zkoušku.', 'Klanový obchod: týdně Random SS-Grade Empyrium Shard (5 000 bodů) – kupuj každý týden.'] },
    { nazev: 'Mazlíčci', obr: 's_pety', znamka: 'ted', stav: 'Unicorn SS 89 · Penguin King SS 79 · Capy S 80',
      tip: 'Verdafrost Bear má 69/30 úlomků – Evolution hned. Pet Awakening Core máš 14.', detail: ['Ignitus Bird jsi probudil na 5★ (ATK 2 324). Pet Snack 1 081 – Unicorn chce 700/level + 1 mil. zlata.'] },
    { nazev: 'Křídla', obr: 's_kridla', znamka: 'ted', stav: 'Nocturne S Lv.54/120 · 3/7',
      tip: 'Úlomky 15/5 → Star Up. Na 4★ se strop zvedá na 200 a odemkne se Support Slot.', detail: ['Peří 1 098 – Level Up za 600 peří + zlato.'] },
    { nazev: 'Draci (Dragon Magic)', obr: 's_drak', znamka: 'pozor', stav: 'Magmar SS 47 · Geogon S 56 · Shadex A 59',
      tip: 'Chybí kameny (280/400, 277/480, 277/320). Klíče na Dragon chest šetři na drop-rate event (180–200 otevření = jistý drak).' },
    { nazev: 'Sigily', obr: 's_sigil', znamka: 'ok', stav: 'Faith 34 · Arcana 3/10 · Legendary 6/18',
      tip: 'Hodně Epic/Rare sigilů má „Advance“ (245/30) – projdi červené tečky.' },
    { nazev: 'Relikvie', obr: 's_relikvie', znamka: 'ok', stav: 'Goldwish Cudgel +7 (Supreme) · Somersault Cloud 55/60',
      tip: 'Somersault Cloud chybí 5 úlomků. Klan prodává Goldwish Cudgel Shard (10 000 bodů/měsíc) – Wukongova relikvie.',
      detail: ['Bloodthirsty Grail +12 (14/40 na 2★), Mystery Easter Egg 15/30, Octopus Cargo Ship 19/30, Demon King Trove 26/30.'] },
    { nazev: 'Totem', obr: 's_totem', znamka: 'ok', stav: "Oathblade's Vow +2 nasazený",
      tip: 'Celkem ATK +7,25 %, All Strikes +7,1 %. Další sloty zamčené.' },
    { nazev: 'Runy', obr: 's_runy', znamka: 'ok', stav: 'Power Lv.12 · kovárna 648×',
      tip: 'Power: ATK +514, Crit Dmg +10,6 %, Rare All Damage +5,1 %, ASPD +4,69 %. Viz Kniha → Runy.' },
    { nazev: 'Talenty', obr: 's_talenty', znamka: 'pozor', stav: '187 upgradů · stop do 109',
      tip: 'Po levelu 109 nejdřív talenty (levné), pak hrdiny (2,9 mil. zlata za level).' },
    { nazev: 'Hrdinové', obr: 's_hero_wukong', znamka: 'ok', stav: 'Wukong ★★★ 108 · Zeus ★★ 108',
      tip: 'Wukong 60/80 úlomků na 4★ (+5 % ATK všem na 2★ už máš). Zůstaň u Wukonga.' },
    { nazev: 'Outfity', obr: 's_outfit', znamka: 'ted', stav: 'Šatník 13/128 · lístky 151 / 28 / 12',
      tip: '151 fialových lístků leží ladem – viz záložka Outfity.' }
  ],

  kroky: [
    { co: 'Equipment Altar → Upgrade Altar', proc: 'Materiál máš (2 600/350). Trvalé ATK/HP na celý účet.', kde: 'Talent → Altar → Sacrifice', znamka: 'ted' },
    { co: 'Hero Altar → obětovat úlomky', proc: 'Ascension 4/4000. Desítky nepotřebných úlomků (kromě Wukonga, Zeuse, S hrdinů).', kde: 'Talent → Altar → Hero Altar → Sacrifice', znamka: 'ted' },
    { co: 'Verdafrost Bear → Evolution', proc: 'Úlomky 69/30.', kde: 'Pet → Verdafrost Bear', znamka: 'ted' },
    { co: 'Nocturne Wings → Star Up', proc: 'Úlomky 15/5. Na 4★ strop 200 + Support Slot.', kde: 'Wings → Star Up', znamka: 'ted' },
    { co: 'Šatník: utratit fialové lístky', proc: '151 fialových: Phoren Flame Student (ATK +40 všem za 20), Phoren Boxer (HP +1 % na lv.40), Shari Tribe Chief (lv.80 projectile resist +2 %).', kde: 'Hero → Outfits', znamka: 'ted' },
    { co: 'Temple Gift Tower obchod', proc: 'Za pochodně (12 440): Random S-Grade Empyrium Shard (8 400). Za Apple Coin: Hook (35).', kde: 'World → chrám (do ~10. 12.)', znamka: 'ted' },
    { co: 'Klanový obchod každý týden', proc: 'Random SS-Grade Empyrium Shard (5 000) každý týden; měsíčně Goldwish Cudgel Shard (10 000).', kde: 'Clan → Shop', znamka: 'ted' },
    { co: 'Rozebírat jen bez-S výbavu', proc: 'Equipment Breakdown Common–Epic → Divine Arms ruda (chybí 808). S kusy nikdy.', kde: 'Blacksmith → Equipment Breakdown' },
    { co: 'Denně: Ancient Maze 2. vstup, Up-Close Dangers, levná energie 60/80/100', proc: 'Podle archero.wiki nejlepší použití gemů.', kde: 'Events' },
    { co: 'Dorazit level 109 (63 %)', proc: 'Odemkne talenty a level hrdinů. Zlato drž na talenty → Wukong (2,9 mil./level).' },
    { co: 'Prismastone klíče šetřit', proc: 'Otevírat jen v Prismastone Chest Rebate + rate-up Celestial. Úkol Hunt Bounty (35 truhel) ber jen jako bonus.', znamka: 'pozor' }
  ],

  smer: [
    'Wukong a Celestial set nech. Lepší kusy teď neexistují v tvém dosahu.',
    'Síla teď přijde ze systémů, ne z vybavení: Empyrium (máš 0), oltáře, outfity, křídla, mazlíčci.',
    'Trident = dlouhodobý cíl na roky (8 S Epic zbraní navíc). Sbírej S zbraně z eventových obchodů (Temple Torch: S zbraň 32 000), ne z truhel.',
    'Peníze jen do věcí vyplácených po dnech a s velkým násobkem: Growth Fund, Value Sub, Return Pass, Battle Pass.',
    'Gemy drž 5–10 tisíc na eventy; truhly za gemy mimo event ne.',
    'Kupuj přes Habby Store (web) – o 7–18 % levněji, teď tam běží bodová akce do 28. 2. 2027.'
  ],

  utraceni: {
    titul: 'Prismastone kvůli Tridentu? Ne.',
    shrnuti: [
      'Trident chce 2× S Mythic zbraň + 2 500 rudy. Jedna S Mythic = 8 S Epic zbraní. I když recept vezme tvoje kladivo M+2, chybí 8 S zbraní.',
      'Prismastone: 400 gemů / 3 500 za 10, S zbraň padá asi s 0,5 % na otevření i s rate-upem → ~70 000 gemů na jednu S zbraň, ~560 000 gemů na Trident. Za 5 000 Kč vypadne průměrně 0,3–0,5 S zbraně. Japonská wiki: Trident je „hračka pro ty, kdo hru dohráli“.',
      'Za 5 000 Kč dostaneš mnohem víc z balíčků s velkým násobkem, které ti teď hra nabízí – a gemy pak dáš do eventů.'
    ],
    varianty: [
      { nazev: 'Zdarma (0 Kč)', znamka: 'ok', cena: '0 Kč', body: [
        'Denně: Supply Pack zdarma, Patrol, modlitba u oltáře, Maze 2× (druhý vstup za gemy), Up-Close Dangers, Expedition, Hero Duel 1×.',
        'Týdně: Soulstone, Honor a Clan Shop (VC, SS Empyrium úlomek, Sunfire Crystal), Obsidian a Celestite truhla zdarma.',
        'Gemy jen na energii 60/80/100 a extra vstupy; zbytek do rezervy 5–10 tisíc na eventy.',
        'Habby Store: denní dárky zdarma a body; gift kódy na h5-archero.habby.com.',
        'Value Sub má 3 dny zdarma – vyzkoušet, případně zrušit v App Store.'] },
      { nazev: 'Minimum měsíčně (~79 Kč)', znamka: 'ano', cena: '79 Kč / měsíc', body: [
        'Jen Value Sub: 50 gemů denně = ~1 500 gemů měsíčně, +3 Quick Raid, +30 % líhnutí, +50 % Wish.',
        'Nejlepší poměr ze všeho – wiki „skoro 5× lepší než nákup gemů“, Reddit shodně „subscriptions first“.',
        'Kupovat přes Habby Store (levnější + body).'] },
      { nazev: 'Low pay (~340–600 Kč měsíčně)', znamka: 'ano', cena: '79 + 2× 129 Kč (+ Advanced)', body: [
        'Value Sub 79 Kč + BattlePass 129 Kč každou sezónu (13 dní ≈ 2× za měsíc).',
        'Kdo chce víc: Advanced BattlePass 499 Kč místo běžného – jen na začátku sezóny, bonusy platí jen v ní.',
        'Volitelně Elite Week Pack 49 Kč (200 gemů + truhly + klíč) – nejlevnější rozumný týdenní balík.',
        'Japonská wiki: předplatné brát cíleně v měsíci, kdy běží Charge Campaign (útrata se započítá do odměn).'] },
      { nazev: 'Jednorázově – na co čekat', znamka: 'mozna', cena: 'když se objeví', body: [
        'Growth Fund (záleží jen na levelu – kupovat dřív, než levely nasbíráš): ~15–20x.',
        'Value Explorer packy (10x, gemy + SS předmět + zlato) – každý jen jednou.',
        'Hrdinské „1300 %“ balíčky odměn za kapitoly (Melinda, Wukong Wings) – pro tebe hned celé, protože máš 83.',
        'Return / Returnee Pass se 100 % návratem.',
        'Ne: samotné gemy, Daily Pack, Chapter packy (6x), kupony.'] },
      { nazev: 'Gemy – na které eventy šetřit', znamka: 'ok', cena: 'rezerva 5–10 tis.', body: [
        'Gem spending event (bývá kolem Vánoc a výročí) – velké nákupy (Permanent Privilege Card 9 999) a milníky 2 000 / 3 500.',
        'Prismastone Chest Rebate – jediný čas na Prismastone klíče.',
        'Dragon rate-up – 180–200 otevření = jistý vybraný drak.',
        'Výročí v červnu – největší akce roku, šetřit na ni.',
        'Mimo eventy gemy jen na energii a vstupy (viz záložka Gemy a eventy).'] }
    ],
    plan: [
      { co: 'Favored Growth Fund 699 Kč', cena: '699 Kč', proc: 'Hned 14 500 gemů + 20 klíčů + 25 krystalů, s levely 109–111 další. ~20 gemů/Kč – 4× lepší než obchod s gemy.' },
      { co: 'Favored Growth Fund 249 Kč', cena: '249 Kč', proc: 'Hned 5 900 gemů + 25 krystalů. Jdou koupit oba fondy naráz.' },
      { co: 'Return Pass + Return Supreme Pass', cena: '129 + 499 Kč', proc: '„100 % Return“ – cenu dostaneš zpět ve Stellarite (platidlo na placený obsah) + odměny passu. Končí ~10. 12.' },
      { co: "Melinda's Empyrium Power", cena: '499 Kč', proc: '22 S + 31 A úlomků Empyria, 4 000 gemů, 8 500 krystalů. Kapitoly 39–47 máš → vybereš hned. Končí ~9. 12.' },
      { co: "Wukong's Winged Blessing", cena: '999 Kč', proc: '~40 S a ~80 A úlomků křídel, ~6 900 gemů, ~6 900 peří, 1 mil. zlata. Kapitoly 42–50 máš. Končí ~12. 12.' },
      { co: 'Value Sub 3 měsíce', cena: '3 × 79 Kč', proc: '50 gemů denně, +3 Quick Raid, +30 % líhnutí. Nejlepší poměr podle wiki i Redditu.' },
      { co: 'Advanced BattlePass na začátku sezóny', cena: '499 Kč', proc: 'Bonusy platí jen během 13denní sezóny – kupuj hned na začátku.' },
      { co: 'Chapter 5 Value Explorer Pack (Inferno)', cena: '799 Kč', proc: '6 000 gemů + 1 SS předmět + 60 klíčů + 6 mil. zlata, 10x Value. Zlato je tvoje brzda.' },
      { co: 'Rezerva', cena: '~390 Kč', proc: 'Hook pack 129 Kč (Temple Tower → skin s ATK +285 všem zbraním) nebo počkat na vánoční akci.' }
    ],
    poznamka: [
      'Součet ~4 600 Kč. Ceny a obsah jsou z tvého videa, časy konce odhadnuté z odpočtů ve videu.',
      'Všechno nejdřív hledej na Habby Store (store.habby.com) – stejné balíčky bývají o 7–18 % levnější a sbíráš body.',
      'Gemy z balíčků (~40 000) pak: Permanent Privilege Card 9 999 (pokud nemáš), zbytek do eventů (viz Gemy a eventy). Prismastone jen v Rebate eventu.'
    ],
    otazky: [
      { otazka: 'Vyplatí se Prismastone klíče na Trident?', znamka: 'ne',
        odpoved: ['Ne. Klíče šetři na Prismastone Chest Rebate (vrací klíče) a rate-up Celestial sady. Pity: každých 60 otevření jistá S položka, ale náhodný slot – zbraň jen ~5–6 %.'],
        nazory: [
          { kdo: 'archero.wiki (JP), stránka Trident', text: 'Nový hráč na Trident čeká roky, pokud neotevře truhly za miliony jenů – hračka pro ty, kdo hru dohráli.', url: 'https://www.archero.wiki/装備/S級装備/神覚・トライデント' },
          { kdo: 'r/Archero, „What did you burn“ (~1/2026)', text: 'You need 8 S weapons for one mythic… You need 16 S weapons.', url: 'https://www.reddit.com/r/Archero/comments/1qha6u3/what_did_you_burn/' },
          { kdo: 'r/Archero, „It\'s worth it?“ (~2025)', text: 'This rebate event is the best time to use them… make sure you have the set you want available.', url: 'https://www.reddit.com/r/Archero/comments/1olau8i/its_worth_it/' }
        ] },
      { otazka: 'Co se za peníze vyplácí nejvíc?', znamka: 'ano',
        odpoved: ['Věci vyplácené po dnech a fondy: Growth Fund, Value/VIP Sub, Battle Pass. Samotné gemy jsou nejhorší (14 000 za 2 790 Kč, s prvním nákupem 2×).'],
        nazory: [
          { kdo: 'r/Archero (~2023)', text: 'Overall best value is/are the subscriptions. The battle passes are probably the next best value.', url: 'https://www.reddit.com/r/Archero/comments/10vdgyi/what_is_best_things_to_buy_for_money_and_is_the/' },
          { kdo: 'archero.wiki – ショップ (課金ガイド)', text: 'Při malém utrácení: 1) Value/VIP Sub, 2) Battle Pass, 3) sáčky gemů; produkty vyplácené po dnech mají drtivě nejlepší poměr.', url: 'https://www.archero.wiki/施設/ショップ' },
          { kdo: 'r/Archero (~3/2025)', text: 'Just buying straight up gems does not seem worth it.', url: 'https://www.reddit.com/r/Archero/comments/1j4vqxj/if_i_want_to_dump_money_into_this_game_what/' }
        ] },
      { otazka: 'Chapter Pack za 2 790 Kč?', znamka: 'mozna',
        odpoved: ['6x Value – horší než fondy (15–20x) a passy (20–30x). Má smysl až po všem ostatním, a jen pokud těch 80 klíčů jsou Prismastone klíče (pak ~28 000 gemů hodnoty).'],
        nazory: [
          { kdo: 'r/Archero (~2023)', text: 'Chapter packs are still the best deal (pro gemy oproti sáčkům).', url: 'https://www.reddit.com/r/Archero/comments/10vdgyi/what_is_best_things_to_buy_for_money_and_is_the/' },
          { kdo: 'r/Archero (2020)', text: "If you just want to buy ONE chapter pack and expect to become much stronger because of it, you'll be disappointed.", url: 'https://www.reddit.com/r/Archero/comments/ggbsft/have_you_bought_chapter_packs_if_so_did_they_seem/' }
        ] },
      { otazka: 'Kdy kupovat?', znamka: 'ok',
        odpoved: ['Teď končí Return eventy a Melinda/Wukong balíčky. Vánoce: vánoční eventy, v roce 2024 tehdy běžel gem spending event. Nejlepší akce roku je výročí v červnu. Black Friday 2026 už proběhl.'],
        nazory: [
          { kdo: 'r/Archero (~11/2026)', text: 'The only event you should save up for is the archero anniversary every year in the month of June.', url: 'https://www.reddit.com/r/Archero/comments/1y1z35o/is_there_supposed_to_be_a_big_christmas_or_new/' }
        ] }
    ]
  },

  nabidkyUvod: 'Všechny nabídky, které jsi ve videu ukázal. Ano = vyplatí se tobě teď, Možná = až po lepších, Ne = nekupovat. Klepni pro snímek.',
  nabidky: [
    { skupina: 'Vyplatí se', polozky: [
      { id: 'n_fund', nazev: 'Favored Growth Fund', cena: '699 Kč + 249 Kč', obr: 's_fund699', znamka: 'ano', kratce: 'Hned 14 500 (+5 900) gemů',
        detail: ['699 Kč: hned 14 500 gemů, 20 klíčů, 25 krystalů; s levely dál až 27 500 gemů. 249 Kč: hned 5 900 gemů, celkem 10 400.', 'Free řadu máš vybranou do 108. Jde koupit oba naráz. Nejlepší poměr gemů za Kč, co máš v obchodě.'] },
      { id: 'n_return', nazev: 'Return Pass / Return Supreme Pass', cena: '129 / 499 Kč', obr: 's_return_supreme', znamka: 'ano', kratce: '30x, 100 % zpět ve Stellarite',
        detail: ['Cena se vrací ve Stellarite (platidlo na placený obsah). XP passu máš 305/100, takže odměny vybereš hned.', 'Končí za 3D 11H od natáčení (~10. 12.).'] },
      { id: 'n_melinda', nazev: "Melinda's Empyrium Power", cena: '499 Kč', obr: 's_melinda', znamka: 'ano', kratce: '1300 %, Empyrium úlomky',
        detail: ['Odměny za kapitoly 39–47 (máš 83 → hned): S úlomky Empyria 22, A 31, gemy 4 000, krystaly 8 500, zlato 540 000.', 'Řeší tvoji největší díru – prázdné Empyrium.'] },
      { id: 'n_wings', nazev: "Wukong's Winged Blessing", cena: '999 Kč', obr: 's_wukong_wings', znamka: 'ano', kratce: '1300 %, křídla + gemy',
        detail: ['Kapitoly 42–50: S úlomky křídel ~40, A ~80, gemy ~6 900, peří ~6 900, zlato ~1,08 mil.', 'Gemy samy vyjdou lépe než v obchodě s gemy, křídla navrch.'] },
      { id: 'n_value', nazev: 'Value Sub', cena: '79 Kč / měsíc', obr: 's_chapter83', znamka: 'ano', kratce: '20x · 50 gemů denně',
        detail: ['3 dny zdarma, pak se obnovuje (zrušit v App Store). 50 gemů + 3 Quick Raid denně, +30 % líhnutí, +50 % Wish.'] },
      { id: 'n_bp', nazev: 'Advanced BattlePass', cena: '499 Kč', obr: 's_lifetime', znamka: 'ano', kratce: '20x · kupovat na začátku sezóny',
        detail: ['Běžný BattlePass 129 Kč (15x). Bonusy platí jen v sezóně, kupuj hned na jejím začátku.'] },
      { id: 'n_explorer', nazev: 'Chapter 5 Value Explorer Pack (Inferno)', cena: '799 Kč (z 7 990)', obr: 's_explorer', znamka: 'ano', kratce: '10x · 6 000 gemů, SS, 6 mil. zlata',
        detail: ['6 000 gemů, 1× SS předmět (náhodný), 60 klíčů, 6 000 000 zlata. Jednorázový. Zlato řeší tvoji brzdu.'] }
    ] },
    { skupina: 'Možná – až po těch nahoře', polozky: [
      { id: 'n_hook', nazev: 'Temple Gift Tower – Hook packy', cena: '29–2 790 Kč', obr: 's_hook_packs', znamka: 'mozna', kratce: 'Za ~700 oken skin s ATK +285 všem zbraním',
        detail: ['Máš 418 oken. 129 Kč (12x): 12 háčků, 1 000 gemů, 400 000 zlata – nejrozumnější. Dražší (8–9x) ne.', 'Skin zbraně jde i do Weapon Skin Collection (trvalé staty).'] },
      { id: 'n_returnee', nazev: 'Returnee Pack 1–7', cena: '29–2 790 Kč', obr: 's_returnee', znamka: 'mozna', kratce: '10x · gemy + zlato',
        detail: ['Pack 2 (129 Kč): 1 000 gemů, 10 klíčů, 600 000 zlata. Pack 5 (1 290 Kč): 10 000 gemů, 50 hůlek, S úlomek, 6 mil. zlata.', 'Lepší než sáčky gemů, horší než fondy a passy.'] },
      { id: 'n_login', nazev: 'Login Gifts packy', cena: '129 / 249 Kč', obr: 's_login', znamka: 'mozna', kratce: '14x · klíče + gemy',
        detail: ['129 Kč: 2× 10 klíčů + 500 gemů. 249 Kč: 2× 20 hvězdných klíčů + 1 000 gemů. Jen pokud chceš ty klíče.'] },
      { id: 'n_week', nazev: 'Week Pack', cena: '49–1 290 Kč', obr: 's_week', znamka: 'mozna', kratce: 'Elite 49 Kč je nejlepší',
        detail: ['Elite 49 Kč: 200 gemů, 2 truhly, klíč. Legendary 1 290 Kč: 5 000 gemů, 35 klíčů, 5 mil. zlata.'] },
      { id: 'n_chapter', nazev: "Chapter 83's Pack (a 61–64)", cena: '2 790 Kč', obr: 's_chapter61', znamka: 'mozna', kratce: '6x · 20 000 gemů + klíče',
        detail: ['20 000 gemů, 10 S truhel, 80 klíčů, 80 krystalů. Jednorázový, nikam neuteče – koupit až po všem lepším.'] }
    ] },
    { skupina: 'Nekupovat', polozky: [
      { id: 'n_gemy', nazev: 'Gemy samotné', cena: '29–2 790 Kč', obr: 's_gemy', znamka: 'ne', kratce: '14 000 za 2 790 Kč',
        detail: ['Nejhorší poměr. Jediná výjimka je „1st Time“ dvojnásobek, a i ten je horší než Growth Fund.'] },
      { id: 'n_daily', nazev: 'Daily Pack', cena: '29–799 Kč', obr: 's_daily', znamka: 'ne', kratce: 'Supreme 799 Kč = 3 000 gemů',
        detail: ['Nízký násobek. Supply Pack zdarma vybírej denně (máš).'] },
      { id: 'n_kupony', nazev: 'Kupony', cena: '49–349 Kč', obr: 's_kupony', znamka: 'ne', kratce: 'Za peníze ne',
        detail: ['Kupony na outfity a skiny. Fialové máš 151 – nejdřív je utrať.'] },
      { id: 'n_prisma', nazev: 'Prismastone Chest za gemy', cena: '400 / 3 500 gemů', obr: 's_prisma', znamka: 'ne', kratce: 'Jen v Rebate eventu',
        detail: ['S zbraň ~0,5 % na otevření. Teď běží rate-up 3× na vybrané S kusy, ale bez Rebate se to nevyplatí.'] },
      { id: 'n_skylight', nazev: 'Skylight Wish (Frostgleam)', cena: '2 400 gemů / tah', obr: 's_skylight', znamka: 'ne', kratce: '16 800 za kolo',
        detail: ['Skin kopí Frostgleam. Hráči hlásí 40 000+ gemů na hlavní cenu. Gemy dej jinam.'] }
    ] },
    { skupina: 'Obchody za herní měnu', polozky: [
      { id: 'n_torch', nazev: 'Temple Torch shop', cena: '12 440 pochodní', obr: 's_torch_shop', znamka: 'ano', kratce: 'Random S Empyrium Shard 8 400',
        detail: ['S zbraň za 32 000 pochodní = jediná levná cesta k S zbraním. S truhly 18 000. Teď: Empyrium úlomek.'] },
      { id: 'n_clan', nazev: 'Clan Shop', cena: '20 613 bodů', obr: 's_clan_shop', znamka: 'ano', kratce: 'SS Empyrium týdně, Goldwish Cudgel měsíčně',
        detail: ['Týdně: Random SS-Grade Empyrium Shard 5 000, Obsidian Chest Key 1 500. Měsíčně: Goldwish Cudgel Shard 10 000.'] },
      { id: 'n_hunt', nazev: 'Hunt Shop', cena: '45 510 mincí', obr: 's_hunt_shop', znamka: 'ano', kratce: 'SS úlomek 20 000, S 8 000',
        detail: ['V Hunt Bounty jsi #1 v Gold lize. Klíče po 4 000, SS úlomek 20 000.'] },
      { id: 'n_apple', nazev: 'Apple Coin shop', cena: '969 Apple Coin', obr: 's_apple_shop', znamka: 'mozna', kratce: 'Hook 35, S úlomek 2 000',
        detail: ['Hook za 35 denně. Hrdina za 12 500 je mimo dosah.'] }
    ] }
  ],

  gemy: {
    pravidlo: [
      'Drž rezervu 5 000–10 000 gemů na eventy. Velké nákupy (Permanent Privilege Card 9 999) nech na gem spending event, ale nečekej na něj měsíce – karta dává 50 gemů denně.',
      'Truhly za gemy mimo event se nevyplácí. Prismastone jen v Rebate, Dragon chest v drop-rate eventu.'
    ],
    ano: [
      ['Permanent Privilege Card 9 999', '50 gemů + úlomek denně, 2× rychlost eventů. Vrátí se za ~200 dní. (Pokud ji nemáš.)'],
      ['Ancient Maze – 2. vstup', 'vždy (úlomky)'],
      ['Up-Close Dangers – extra vstup', 'vždy'],
      ['Energie 60 / 80 / 100 gemů', 'první 3 dobití denně se vyplácí, dražší ne'],
      ['Mysterious Mage', 'klíče jen za 80–100 gemů/ks, úlomky a zlaté kupony za 50'],
      ['Gem spending event', 'F2P stačí milníky 2 000 a 3 500']
    ],
    ne: [
      ['Truhly mimo event', 'Golden, Obsidian X10, Pet, Estate Hiring'],
      ['Skylight Wish, Lucky Wheel na skiny', '10–40 tisíc gemů za skin'],
      ['Náhodné S předměty v eventech', 'zbraň padá velmi vzácně, 30 % prsteny'],
      ['Hero Duel ve velkém', 'F2P podle wiki nevyhrává; 1 zápas denně na úkol (10 gemů → 18)'],
      ['Dražší energie', 'nad 100 gemů za dobití'],
      ['Zlato za gemy', '187 868 za 64 gemů je drahé']
    ],
    eventy: [
      ['Prismastone Chest Rebate', 'jediný čas na Prismastone klíče; ideálně ~300 klíčů'],
      ['Dragon drop-rate event', '180–200 otevření = jistý vybraný drak; šetři Dragon klíče'],
      ['Temple Gift Tower (teď)', 'pochodně → S Empyrium úlomky; 700 oken = skin ATK +285 všem zbraním'],
      ['Hunt Bounty (teď)', 'jsi #1 Gold; Quick Hunt každý den'],
      ['Empyrium Trial', 'obtížnost 12, body 1 715 → dodělat do 2 000 (+odměny)'],
      ['Mystery Mine', 'Battle Contract – víc přitížení = víc zlata (150 %)'],
      ['Vánoce / výročí v červnu', 'tam bývají nejlepší akce; gemy na ně šetři']
    ],
    nazory: [
      { kdo: 'archero.wiki FAQ (7. 12. 2026)', text: 'Pokud ti nevadí čas, nejefektivnější je kupovat energii a farmit; druhé kolo Ancient Maze povinně.', url: 'https://archero.wiki/基本/よくある質問' },
      { kdo: 'r/Archero (~2025)', text: 'Buy Maze and UCD chances, energy, and Mage merchandises… till you have 10k left, use the 10k in the gem spending event.', url: 'https://www.reddit.com/r/Archero/' },
      { kdo: 'r/Archero (~2024)', text: 'Better off spending gems for energy refills, 60, 80, and 100 gems ones.', url: 'https://www.reddit.com/r/Archero/' }
    ]
  },

  outfity: {
    uvod: [
      'Každý outfit má bonus pro nasazeného hrdinu a bonus „všem hrdinům“, který platí trvale, i když outfit nenosíš.',
      'Po 10 outfitech jdou levelovat (max 80): lv 5 a 20/40/60/80 = další bonus všem. Od 8.1 je Hero Outfit Collection (Mythic outfit = 100 XP, max lv 60) a od 7.6 Weapon Skin Collection – na lv 60 dává ATK +8 650, HP +30 000, All Damage +68 %, Final Damage Reduction +34 %.',
      'Pořadí podle archero.wiki: nejdřív koupit procentní outfit, pak levelovat vlastní, až pak kupovat outfity s plochým bonusem.'
    ],
    tvoje: [
      'Šatník 13/128, úroveň 3. Lístky: fialové 151, zlaté 28, červené 12. Wukong nosí Golden Eyes (HP +2 % všem) – správně.',
      'Fialové (151): Phoren Flame Student (ATK +40, 20 ks), Phoren Boxer (jediný s HP +1 % za fialové), Shari Tribe Chief (lv.80 projectile resist +2 %), Ayana Charming Lady (lv.80 crit +2 %).',
      'Zlaté (28): Bonnie Pirate Captain (HP +250 za 20). Šetřit na Tiger Asura (ATK +1 % všem za 200).',
      'Červené (12): šetři na Zeus King of Gods (80 červených) – Golden Eyes už máš.'
    ],
    sloupce: ['Outfit', 'Bonus všem hrdinům', 'Cena / zdroj'],
    tabulka: [
      ['Wukong – Golden Eyes', 'Max HP +2 %', '60 červených (máš)'],
      ['Zeus – King of Gods', 'Blesk +3 %', '80 červených'],
      ['Tiger – Asura', 'ATK +1 %', '200 zlatých'],
      ['Eventové Wukong/Zeus/Arthur', 'Max HP +2,5 %', 'event (~10–40 tis. gemů)'],
      ['Eventové Athena/Dragon Girl/Wukong…', 'ATK +1 %', 'event'],
      ['Ryan – Christmas Elf', 'Weapon drop +8 %', '100 zlatých'],
      ['Wukong – Sage Above Heaven', 'Crit +1 %', 'event'],
      ['Lv.40: Wukong / Zeus / Athena eventové', 'ATK +3 %', 'po vylevelování'],
      ['Lv.40: Phoren Boxer', 'Max HP +1 %', 'fialové'],
      ['Lv.80: Shari Tribe Chief, Bonnie', 'Projectile resist +2 %', 'fialové / zlaté'],
      ['Shade – Crimson Blade', 'ATK +120 (zůstane)', 'Honor shop, 3 000'],
      ['Phoren – Flame Student', 'ATK +40', '20 fialových']
    ],
    zaver: ['Zdroj čísel: japonská archero.wiki, stránka Outfity (upraveno 30. 11. 2026, k verzi 8.4.1). Vietnamskou ani čínskou tabulku s čísly jsem nenašel.']
  },

  knihaUvod: 'Kniha znalostí o Archero 1 k verzi 8.4.1. Klepni na kapitolu. Na cokoli dalšího se ptej Clauda (má celou knihu i se zdroji) nebo chatu Gemini Notebook v záložce Zdroje.',
  kniha: [
    { nazev: 'Priority pro tvůj účet', kratce: 'Pořadí investic na úrovni ~108',
      body: ['Podle archero.wiki pro hráče kolem levelu 108 bez velkých plateb, upraveno na tvůj stav:',
        ['Denně zdarma: Patrol, modlitba u oltáře, Soulstone Shop (úlomky + 3 Void Crystal), Honor Shop (10 VC týdně), Clan Shop, Maze, Mine, Up-Close Danger, Evil Dungeon, Expedition, Hero Duel 1×.',
          'Void Crystal (VC) šetřit – je to nejvzácnější surovina nad Mythic (~18 týdně).',
          'Hrdinové: všichni na Lv60 a ★2 (buff všem), pak Bravery 40 u „zelených“ hrdinů, Wukong ★4–5.',
          'Oltáře: průlomy Equipment a Hero Altaru na Lv50 / 60 / 80.',
          'Empyrium: aspoň Star Scepter ★1 z levných úlomků, cíl Evernight Lamp.',
          'Draci: Shadow LE, Sword LE, Magma PE – ALE stačí, Mythic draci moc nepřidají.',
          'Mazlíčci: Bath Capybara (bullet res na Lv80), Flame Frog (legacy fire res +15 %).',
          'Totemy: LE s „All damage +X %“, u draka zkrácení CD.',
          'Gemy: energie + Privilege Card; klíče jen v rebate / rate-up eventech.']] },
    { nazev: 'Hrdinové a hvězdy', kratce: 'Co dávají levely, ★ a ☀ – a proč Wukong',
      body: ['Buff pro VŠECHNY hrdiny dávají: Lv20, 60, 120, 160, ★2, ★7, ★8, ☀3, Bravery 20/40/100 a outfity. Mezi Lv80 a 120 žádný buff – proto se vyplatí všechny hrdiny vytáhnout na Lv60 + ★2.',
        'S hrdina (Wukong, Zeus, Arthur, Athena) potřebuje úlomky na hvězdu: ★3 50, ★4 80, ★5 120, ★6 180, ★7 260, ★8 400.',
        ['Wukong ★4: hůl + klony při zásahu · ★5 skilly 72 Transformations · ★7 odpečetí relikvie Ruyi · ★8 All dmg +6 % všem.',
          'Wukong Lv80: elemental dmg reduction +15 % · Lv120 HP +10 % všem · Lv160 crit dmg +30 % všem.',
          'Wukong jako helper (Bravery 30) dává crit +7 % – nejlepší helper efekt.',
          'Zeus ★2 HP +8 % všem (máš) · Lv120 HP +10 % všem. Zeus je král PvP s kladivem, v kapitolách průměrný.',
          'Awakening ☀ až po ★8 – potřebuje Sunfire Crystal z klanového obchodu.'],
        'Verdikt: Wukong = hlavní hrdina na kapitoly, Zeus na PvP a pro buffy. Athena je nejsilnější, ale bez placení nevyvinutelná – S úlomky do ní nelij.',
        'Hlavní hrdina Lv120 stojí ~96 mil. zlata kumulativně – do té doby zlato spíš do vybavení a talentů.'] },
    { nazev: 'Vybavení a fúze', kratce: 'Kvality od Common po Chaos',
      body: ['Běžné: C→G→R→E→PE→LE vždy 3 stejné. ALE = 2 LE stejné kategorie. M = 2 stejné ALE. M+1 a M+2 = + ALE stejného slotu. TT (Titan Tales) = + stejný M + 10 VC. TT+1/+2/+3 a Chaos (nejvyšší, Chaos+1 neexistuje) = + M a 20/50/100/200 VC.',
        ['Při fúzi se vrací všechny scrolly a zlato ze sežraných kusů.',
          'Každých +10 levelů ≈ dvojnásobná cena. Zbraň a zbroj mají velký efekt, prsteny a mazlíčci-medailony malý.',
          'TT buffy: zbraň dmg +8–12 %, zbroj HP +10 %, prsten +10 %, náramek ATK +8 %, kniha staty +5 %.',
          'Downgrade od M+1 stojí 500 gemů (M…M+2) / 1 000 (TT…Chaos).',
          'Wish Bottle v obchodě: 4 přání ×3 šance, 4 nechtěné ×0,5 – nastav si ho.'],
        'Refinement a glyfy nezačínat, dokud nejsou hlavní kusy hotové – „žerou“ vybavení bez konce. Nejlepší glyf: kniha „Revive – Time Rewind“.'] },
    { nazev: 'S výbava, Trident a SS', kratce: 'Kolik kusů je potřeba a proč je to běh na roky',
      body: ['S fúze: PE = S Epic + 2 libovolné Epic · LE = S PE + stejný S PE + libovolný PE · ALE = 2 stejné S LE · M = S ALE + libovolný S ALE stejného slotu + libovolný LE.',
        ['1 S Mythic zbraň = 8 S Epic zbraní (4× stejná + 4× jakákoli S zbraň) + ~37 běžných Epic jako palivo.',
          'Trident = 2× S Mythic zbraň + 2 500 Soulsmith Essence (rozbitím: E 27, R 9, G 3, C 1 → ~93 Epic kusů). Ve hře to vidíš jako rudu v Divine Arms (1 692/2 500).',
          'Další úrovně SS chtějí Flawless Divinite (1 ks = 300 VC): M+1 300 VC … Chaos 6 300 VC.',
          'S kusy určené na SS nedávej nad Mythic – zpátky to stojí gemy.',
          'Medaile za 7 nasazených S kusů (E/LE/M/Chaos) – jednou si je nasaď, než něco sloučíš.'],
        'SS sada Divine Insight: Trident (7.6, nejlepší PvE zbraň, okamžité zabití pod 20 % HP i u bossů), Warplate (7.9, téměř nejlepší zbroj), Warbracer (8.2, čistě útočný).',
        'Šance: S zbraň z Prismastone ~0,1 % na kus série, náhodný S kus z garance (60 otevření) je zbraň jen ~1,9 %. Zbraně se reálně shání přes eventy s výběrem kusu a obchody (Temple Torch).'] },
    { nazev: 'Runy – co hledat', kratce: 'Odpověď na tvůj dotaz: jaké staty jsou nejlepší',
      body: ['Forge = 5 Rune Stones + 5 000 zlata → nová sada 5 řádků. Každý řádek je pevný slot. Barva čísla (zelená / modrá / fialová) ukazuje, kde v rozsahu hodnota je – fialová = horní část. „Rare“ znamená jen, že padá méně často.',
        ['Power: hledej Crit rate % (slot 3) + All damage % (slot 4) + Attack speed % (slot 5).',
          'Saviour: Projectile res % + Damage resistance % + Dodge %.',
          'Recovery: Diagonal Arrows + Ricochet / Multishot.',
          'Courage: jen ATK % všem hrdinům (slot 2) se počítá.',
          'Luck: HP % + drop knih + rychlost líhnutí vajec.'],
        'Odměny za počet forge: každý typ runy forguj aspoň do 400 (celkem ATK +800, HP +3 600), do 1000 ještě víc.',
        'Tvoje Power Lv12 je dobrá: All Damage +5,1 % (slot 4) je nejcennější řádek, ASPD +4,69 % dobrý, Crit dmg +10,6 % v pořádku. Slabý je jen slot 3 (Dmg to Ranged +2,8 %) – ideál Crit rate.',
        'Verdikt: nechat. Replace jen za runu s All Damage ≥ ~5 % A ZÁROVEŇ Crit rate. Horší nové runy hned smaž (×), ať omylem nenahradíš.'] },
    { nazev: 'Oltáře', kratce: 'Equipment, Hero a Relic Altar',
      body: ['„55/60“ = oltář je na Lv55 ze stropu 60. Strop zvedá Breakthrough (Ascension): obětuješ vybavení / úlomky hrdinů + Bloodthirsty Stones za polovinu bodů (padají jen v Hero, Inferno a Evil Dungeon).',
        ['Equipment Altar Lv60: HP 4 500, ATK 900, ATK +10 %, HP +10 %, Equipment enhance +13 %, drop +18 %. Lv80 ATK/HP +15 %, Lv160 +30 %.',
          'Body za LE kus: zbraň 2 430, zbroj 1 944, náramek/medailon 1 701, kniha 3 402, prsten/spirit 972. Obětuj po jednom (zaokrouhluje se dolů).',
          'Hero Altar Lv60: bullet res 400, HP drop 10 %, elite dmg 6 %, base stats 13 %. Palivo: Ophelia, Meowgik, Shade nejvíc bodů; Wukonga a Zeuse obětovat nejde.',
          'Relic Altar: odemkne se 5× Radiant ★6, zvedá strop +N relikvií.',
          'Denně modlitba zdarma – dočasný buff dropu; dej ji před vybráním Patrolu.'],
        'Hlavní milníky % ATK jsou Lv20, 50 a 80.'] },
    { nazev: 'Relikvie', kratce: 'Rare, Radiant, Holy, Treasure',
      body: ['Odemčení 30 úlomků (Treasure 60). Max ★: Rare 8, Radiant 6, Holy 6. Base level za Starlight Stone + zlato.',
        'Treasure (SSS) jsou hrdinské: Ruyi Jingu Bang a Somersault Cloud (Wukong), Zeus\'s Belt, Sword in the Stone (Arthur), Aegis Shield (Athena).',
        'Úlomky z kapitol mají denní limit ~50–65 (+10 % s Battle Passem); Hero Patrol jich dává hodně. Relic Chest jen v eventu.'] },
    { nazev: 'Empyrium, křídla, totemy', kratce: 'Systémy od kapitoly 14 dál',
      body: [['Empyrium: 2 sloty, A/S/SS (30/60/90 úlomků). Nejlepší Evernight Lamp (SS) – HP drží na 1 a spouští Rage. Die of Destiny (S), Star Scepter (A) je použitelný. Aspoň ★1 (★0 nemá collection buff).',
        'Křídla: level max 240 (Wing Breath + zlato). Support slot od ★4. Nejlepší SS Judgment (PvE), SS Phoenix (PvP); mimo SS Cupid (crit dmg). Random S fragment je past.',
        'Totemy: sloty Hero (N30), Equipment (N45), Jewel (N60), Relic (N80), Dragon (N100), Pet (N120). Nejlepší extra buff „All damage +X %“; nepovedené +1 hned rozebrat.']] },
    { nazev: 'Draci, mazlíčci, drahokamy', kratce: 'Co nasadit',
      body: [['Draci: start Thunder + Rock; mid–late Shadow (A, LE – crit + imunita proti kolizi), Sword (S, LE – na bosse), Magma (SS, PE – MP + fire res). Fúze vrací kameny i krystaly → přecházení bez ztráty. Dragon Chest 20 otevření = Epic, rate-up 180 = jistý drak.',
        'Mazlíčci: nejde je resetovat → nekrmit A mazlíčky, které vyhodíš. Awakening Core je brzda (Pet Shop 1 týdně). Titan kvalita od 8.2.',
        'Drahokamy: 36 slotů. Nejdřív všechny zaplnit, bonus Lv28 na zbraň a zbroj, pak procentní kameny (Topaz, Amber, Amethyst, Emerald, Tourmaline). Nejvíc jich dává Mystery Mine.']] },
    { nazev: 'Sigily a Faith', kratce: 'Posílení skillů v běhu',
      body: ['Kvality Rare / Epic / Legendary / Arcana. Rank ★→🌙→☀→👑 chce Divine Revelation Stone (vzácný – šetřit na silný skill).',
        'Doporučené ultimate: Rage Berserker, Destroy Aura, Frost Impact (Frozen Prison byl v 2026 oslaben). Z běžných Rear Arrow do 🌙, Strong Heart.',
        'Faith = pasivní buffy z celkového postupu, od 8.3 až Lv40.'] },
    { nazev: 'Režimy a co z nich padá', kratce: 'Kam chodit pro co',
      body: [['Normal N1–230: XP, zlato, vybavení, scrolly, drahokamy, relikvie, totemy.',
        'Hero H1–200: navíc Bloodthirsty Stone, Wing Breath, Crystal Sand (Empyrium), dračí kameny.',
        'Inferno i1–80: vše z Hero + Epic vybavení; síla podle „Blessing/Guard“ skóre, nerf res a crit dmg.',
        'Expedition 1–1540: bez energie, zlato, XP, gemy každých 5.',
        'Ancient Maze: Soulstones, úlomky hrdinů, outfit kupony · Mystery Mine: drahokamy · Up-Close Danger: Brave Emblem · Evil Dungeon: Bloodthirsty Stone · Hero Duel: Honor Shop (VC).']] },
    { nazev: 'Ekonomika a truhly', kratce: 'Zlato, gemy, šance truhel',
      body: ['Zlato je hlavní brzda: hrdina Lv120 96 mil., jeden kus na Mythic Lv120 61 mil. Zdroje: Hero/Inferno kapitoly, Expedition, Patrol, Jade drak, prsteny Bull/Wolf, Mini Atreus.',
        ['Obsidian: 10 otevření = Epic, S 0,76 %.',
          'Prismastone: 60 otevření = Epic S kus, S celkem 2,26 % (3,9 % s rate-upem). Jen v Chest Rebate.',
          'Dragon: 20 = Epic drak, rate-up 180 = jistý. Relic: 20 = Radiant/Holy. Pet: hotový mazlíček 4,1 %.',
          'Šance ukáže tlačítko „i“ u truhly.'],
        'Lifetime Privilege Card (máš): zámek skillu na ruletě, +1 strop skillu, quick raid na denní eventy.'] },
    { nazev: 'Nejčastější chyby', kratce: '15 chyb podle archero.wiki',
      body: [['Lít všechno do jednoho hrdiny a ignorovat buffy všem (Lv60 / ★2 / Bravery 40).',
        'Rozbíjet a měnit vybavení – ubírá palivo na ALE, oltář a glyfy. Rozbíjet jen kvůli Essence na SS.',
        'Utrácet Void Crystal jinde než na TT / Chaos / SS.',
        'Otevírat Prismastone / Dragon / Pet klíče mimo rebate a rate-up.',
        'Kupovat náhodný Epic S kus (30 % prsten, zbraň ~2 %).',
        'Dávat M+1 na S kus určený na SS.',
        'Krmit A mazlíčky, které vyhodíš.',
        'Obětovat úlomky hrdiny, kterého budeš ještě vyvíjet.',
        'Začít refinement a glyfy moc brzy.',
        'Věřit starým tier listům.',
        'Farmit s Enlightenment (zastavuje čas) nebo obrannými hrdiny.',
        'Zapomínat denní věci (modlitba, Patrol, Soulstone a Honor shop).',
        'Mít vypnutý potvrzovací dialog 10× nákupu – zapnout.',
        'Farmit Normal, když potřebuješ Bloodthirsty Stones (jen Hero / Inferno).']] },
    { nazev: 'Verze hry 2023–2026', kratce: 'Co kdy přibylo',
      body: [['5.0 (7/2023) S výbava, Prismastone · 5.6 Wukong · 5.12–5.15 Celestial set, mazlíčci.',
        '6.1 Zeus · 6.6 sigily · 6.8/6.11 křídla, Inferno · 7.0 Empyrium · 7.3 level 160, ☀ Awakening · 7.4 totemy.',
        '7.6 (1/2026) Trident a Divine Arms · 7.8 Relic Altar · 7.9 Warplate SS · 8.0 (7/2026) Athena.',
        '8.2 (9/2026) Warbracer SS, Titan mazlíčci · 8.3 Clan Pillage, Faith do 40 · 8.4.1 (11/2026) N230, i80, Expedition 1540.']] }
  ],

  zdroje: [
    { skupina: 'Nejlepší (aktuální)', polozky: [
      { nazev: 'archero.wiki – アーチャー伝説 wiki', url: 'https://archero.wiki', jazyk: 'JP', co: 'Nejpodrobnější živá wiki Archero 1 (FAQ 7. 12. 2026). Chrome umí stránku přeložit.' },
      { nazev: 'archero.wiki – FAQ (priority gemů)', url: 'https://archero.wiki/基本/よくある質問', jazyk: 'JP', co: 'Na co gemy, truhly, karty.' },
      { nazev: 'archero.wiki – Obchod a nákupy', url: 'https://www.archero.wiki/施設/ショップ', jazyk: 'JP', co: 'Šance truhel, předplatné, Habby Store.' },
      { nazev: 'archero.wiki – S výbava a Trident', url: 'https://archero.wiki/装備/S級装備', jazyk: 'JP', co: 'Fúze S, Divine Arms, šance.' },
      { nazev: 'archero.wiki – Odkazy (tabulky)', url: 'https://archero.wiki/基本/リンク集', jazyk: 'JP', co: 'Google tabulky outfitů a skinů.' },
      { nazev: 'Gemini Notebook – Archero wiki (chat)', url: 'https://notebook.google.com/notebook/a983e193-3515-4b12-9fbc-37a6a53b54fe', jazyk: 'JP/EN', co: 'Chatbot nad celou archero.wiki (45 zdrojů, stav 15. 2. 2026). Ptej se česky nebo s „Answer in English“, odpovídá se zdroji. Novější věci (8.x) neumí – ty jsou tady v Knize.' },
      { nazev: 'Habby Store', url: 'https://store.habby.com/game/2', jazyk: 'EN', co: 'Levnější nákupy, body do 28. 2. 2027, gift kódy.' }
    ] },
    { skupina: 'Komunita', polozky: [
      { nazev: 'r/Archero', url: 'https://www.reddit.com/r/Archero/', jazyk: 'EN', co: 'Názory hráčů, FAQ subredditu (10/2026).' },
      { nazev: 'Discord Archero 1 Official', url: 'https://discord.com/channels/624521803137810443', jazyk: 'EN', co: 'Kanály theorycrafting, quick-help; oznámení a kódy tam nejsou aktuální (poslední 8/2025).' },
      { nazev: 'Bahamut 弓箭傳說', url: 'https://forum.gamer.com.tw/B.php?bsn=36683', jazyk: 'TW', co: 'Tchajwanské fórum, návody.' },
      { nazev: 'Archero TW Facebook', url: 'https://www.facebook.com/ArcheroTW/', jazyk: 'TW', co: 'Novinky bývají nejdřív (podle JP wiki).' },
      { nazev: 'DCinside 궁수의전설', url: 'https://m.dcinside.com/board/archero', jazyk: 'KR', co: 'Korejská galerie (většina provozu už u Archero 2).' },
      { nazev: 'Naver Cafe archerokr', url: 'https://cafe.naver.com/archerokr/', jazyk: 'KR', co: 'Oficiální korejská komunita (chce přihlášení).' },
      { nazev: 'namu.wiki 궁수의 전설', url: 'https://namu.wiki/w/궁수의%20전설', jazyk: 'KR', co: 'Jen obecný přehled.' }
    ] },
    { skupina: 'Tier listy a kódy', polozky: [
      { nazev: 'PocketGamer – tier list', url: 'https://www.pocketgamer.com/archero/tier-list/', jazyk: 'EN', co: 'Hrdinové, zbraně, mazlíčci (12/2026).' },
      { nazev: 'PocketGamer – gift kódy', url: 'https://www.pocketgamer.com/archero/codes/', jazyk: 'EN', co: 'Seznam kódů (5. 12. 2026, platnost nejistá). Zadávají se na h5-archero.habby.com.' },
      { nazev: 'App Store – poznámky k verzím', url: 'https://apps.apple.com/us/app/archero/id1453651052', jazyk: 'EN', co: 'Co přinesla která verze.' }
    ] }
  ]
};
