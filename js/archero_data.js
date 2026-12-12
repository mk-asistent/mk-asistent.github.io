// Archero – data stránky (píše Claude; zdroj: záznamy obrazovky účtu 7. 12. a 10. 12. 2026 + rešerše archero.wiki, Reddit, PocketGamer).
// Obrázky: archero/i_*.jpg = výřezy vybavení, s_*.jpg = snímky obrazovky (442×960), k_*.jpg = kusy z kolekce.
// Herní data, žádné osobní údaje.

export const DATA = {
  stav: {
    kdy: 'Stav z 10. 12. 2026 (3 nová videa) · verze hry 8.4.1',
    titul: 'Wukong ★★★★ v Golden Eyes',
    podnadpis: 'Účet 108 (88 %) · ATK 238 830 · HP 1 069 545',
    shrnuti: 'Od 7. 12.: Wukong ★4, zlato 76 mil. (už nebrzdí), 25 593 gemů, 156 Prismastone klíčů; koupen Returnee Pack 5 a oba Return Passy. ' +
      'Brzdí tě úroveň 109 (88 %) a prázdné Empyrium. Nevyužité: Hero Shard Choice Giftbox ×14, Dragon Girl Advance, Shadex upgrade. Trident je běh na roky.',
    cisla: [
      ['Úroveň účtu', '108', '88 % do 109 (z 66 %) – odemkne talenty a hrdiny'],
      ['ATK', '238 830', 'z 228 549 (7. 12.)'],
      ['HP', '1 069 545', 'z 1 007 245 (7. 12.)'],
      ['Gemy', '25 593', 'z 12 699 – rezerva na event'],
      ['Zlato', '76 mil.', 'z 14,2 mil. – už není brzda'],
      ['Prismastone klíče', '156', 'z 0 – šetřit na Rebate / rate-up'],
      ['Kapitola', '83 · 6/10', 'Hero 58, Inferno 10 0/20'],
      ['Faith (Sigil)', '34', 'ATK +6 382, HP +44 660'],
      ['Mazlíčci', 'ATK 13 308', 'HP 59 876'],
      ['Relikvie', 'Supreme 1/7', 'Holy 11/43 · Radiant 39/51 · Rare 23/23'],
      ['Divine Arms ruda', '1 692 / 2 500', 'na Trident chybí 808 rudy + 2. S Mythic zbraň']
    ]
  },

  vybaveni: [
    { nazev: 'Celestial Might', obr: 'i_might', kratce: 'Zbraň · S Mythic M+2 · Lv.99', verdikt: 'nechat',
      detail: ['Nejlepší zbraň, kterou teď můžeš mít. Trident by ji nahradil, ale potřebuje 2× S Mythic zbraň přesně v kvalitě M: tohle kladivo (po Downgrade) + druhou S Mythic. Na tu máš v batohu S Might a S kopí v LE – chybí 4 S Epic zbraně (2× Might, 2× kopí) a 1 běžná LE zbraň. Víc v Poradně → Trident.',
        'Recept bere jen čisté M (ověřeno v Gemini Notebooku archero.wiki 7. 12.): kladivo M+2 bys musel vrátit přes Reset → Downgrade (500 gemů za M+2 i M+1). Sežrané ALE se vrátí jako ALE merge tokeny, scrolly a zlato taky.',
        'Zlato do levelu kladiva klidně dávej – i kdyby jednou šlo do Tridentu, levely se při kování vrací v materiálu jen částečně, takže drž rozumnou míru: vždy jen tolik, aby byla zbraň na úrovni ostatních kusů.'] },
    { nazev: 'Celestial Warplate', obr: 'i_warplate', kratce: 'Zbroj · S Mythic M+1 · Lv.97', verdikt: 'cil',
      detail: ['Další krok M+1 → M+2 (silnější Chain Lightning): Blacksmith → Fuse Equipment, jako materiál běžný ALE kus zbroje. Tvoje S Warplate z batohu (ALE a LE) na to nedávej – jsou na budoucí Titan Tales.',
        'Název ve hře ověř v detailu kusu – anglické zdroje píšou i „Celestial Plate“.'] },
    { nazev: 'Celestial Band', obr: 'i_band', kratce: 'S Mythic M+2 · Lv.105', verdikt: 'nechat', detail: ['V pořádku. Na Mythic přidává Chain Lightning +15 %. Dál nelevluj (prsten má z levelu malý přínos) a nedávej do něj Void Crystal.'] },
    { nazev: 'Celestial Bracer', obr: 'i_bracer', kratce: 'S Mythic M+2 · Lv.98', verdikt: 'nechat',
      detail: ['V pořádku. SS náramek z Divine Arms (Warlord state, ATK +20 %) chce 2× S Mythic náramek – stejně dlouhá cesta jako Trident.'] },
    { nazev: 'Celestial Talisman', obr: 'i_talisman', kratce: 'S Mythic M+2 · Lv.105', verdikt: 'nechat',
      detail: ['Verze 8.2.0 posílila Talisman v kvalitě Titan Tales. S Talisman ALE už v batohu máš – TT ale stojí i Void Crystal, ty teď šetři na Trident. S talisman nerozebírat.'] },
    { nazev: "Dragon's Ring", obr: 'i_dring', kratce: 'Prsten · M+2 · Lv.96', verdikt: 'nechat',
      detail: ['Tier A (PocketGamer 12/2026). Prsten má z levelu malý přínos – zlato teď radši do Wukonga a talentů.'] },
    { nazev: 'Laser Bat', obr: 'i_bat', kratce: 'Spirit · TT+1 · Lv.103', verdikt: 'nechat',
      detail: ['Titan Tales +1 (potvrdil jsi 8. 12.). Červená ikona s jedničkou – z malé ikony se TT od M+1 poznat nedá.', 'Nech nasazený, dál nelevluj a nedávej do něj další Void Crystal – spirity mají na boj malý vliv.'] },
    { nazev: 'Bone Warrior', obr: 'i_bone', kratce: 'Spirit · M+2 · Lv.105', verdikt: 'nechat',
      detail: ['Nech nasazený vedle Laser Bat – dva různé spirity jsou lepší než dva stejné. Dál nelevluj.', 'Anglický název ze hry zatím neověřený (kus se ve videu nerozklikl).'] },
    { nazev: 'Enlightenment', obr: 'i_book', kratce: 'Kniha · M+1 · Lv.106', verdikt: 'cil',
      detail: ['Tier A knih, tvůj nejvýš levelovaný kus. Další krok M+2 (Max HP +7 → +9 %) za běžný ALE kus knihy.', 'Ice Realm / Arcanum of Time nejsou výrazně lepší, aby se vyplatilo přecházet.'] }
  ],

  kolekce: [
    { obr: 'k_mightS', nazev: 'S Celestial Might', co: 'LE · na 2. S Mythic (Trident)' },
    { obr: 'k_spearS', nazev: 'S kopí (Demon King?)', co: 'LE · na 2. S Mythic (Trident)' },
    { obr: 'k_warplate11', nazev: 'S Warplate', co: 'ALE · Lv.11 · budoucí TT zbroje' },
    { obr: 'k_warplate13', nazev: 'S Warplate', co: 'LE · Lv.13 · materiál' },
    { obr: 'k_bandS', nazev: 'S Band', co: 'ALE · materiál' },
    { obr: 'k_talismanS', nazev: 'S Talisman', co: 'ALE · budoucí TT talismanu' },
    { obr: 'k_wolfS', nazev: 'S medailon (vlk)', co: 'LE · materiál' },
    { obr: 'k_lion', nazev: 'S medailon (lev)', co: 'LE · Lv.13 · materiál' },
    { obr: 'k_bluebookS', nazev: 'S kniha (modrá)', co: 'LE · materiál' },
    { obr: 'k_bookpS', nazev: 'S kniha (fialová)', co: 'PE · materiál' },
    { obr: 'k_ringpS', nazev: 'S prsten (fialový)', co: 'PE · materiál' }
  ],

  systemy: [
    { nazev: 'Hero Altar', obr: 's_hero_altar', znamka: 'ok', stav: '60/60 · Ascension 4/4000 · Bloodthirst Stone 850',
      tip: 'Ve videu jsi ho vylepšil z 55 na 60 (Bloodthirst Stone 2 600 → 850). Ascension teď ne – wiki radí nechat na 60.',
      detail: ['Hrdina na sloupu a platba safíry = Hero Altar (snímek 55/60 dřív patřil k němu, ne k Equipment Altaru).',
        'Ascension chce 4 000 bodů z obětovaných úlomků hrdinů + 2 000 Bloodthirst Stone. Úlomky radši na ★ hrdinů (buffy všem). Víc v Poradně → Oltáře a totemy.'] },
    { nazev: 'Equipment Altar', obr: 's_talenty', znamka: 'ted', stav: 'level zatím nevíme (na snímcích není)',
      tip: 'Zjisti level: Talent → Altar → Equipment Altar. Dotahuj na 60 obětováním přebytečných spiritů – na 60 dává +18 % k dropu výbavy.',
      detail: ['Platí se scrolly, obětuje se výbava – nikdy S kusy. Body za LE kus: kniha 3 402, zbraň 2 430, zbroj 1 944, náramek/medailon 1 701, prsten/spirit 972.'] },
    { nazev: 'Empyrium', obr: 's_emp_trial', znamka: 'ted', stav: 'Nemáš žádné · lineup prázdný',
      tip: 'Největší díra účtu. První cíl Stardust Scepter (30 úlomků): Clan Shop 5 úlomků týdně. Melinda\'s Empyrium Power (499 Kč) dá 30 A + 20 S úlomků.',
      detail: ['SS Evernight Lamp 1/90, A Stardust Scepter 0/30. V Empyrium Trial je máš jen na zkoušku.', 'Clan Shop týdně: Stardust Scepter Shard ×5 a Random SS-Grade Empyrium Shard (po 5 000 bodů) – kupuj každý týden. Víc v Poradně → Empyrium a obchody.'] },
    { nazev: 'Mazlíčci', obr: 's_pety', znamka: 'ted', stav: 'Unicorn SS 89 · Penguin King SS 79 · Capy S 80',
      tip: 'Verdafrost Bear má 69/30 úlomků – Evolution hned. Pet Awakening Core máš 14.', detail: ['Ignitus Bird jsi probudil na 5★ (ATK 2 324). Pet Snack 1 081 – Unicorn chce 700/level + 1 mil. zlata.'] },
    { nazev: 'Křídla', obr: 's_kridla', znamka: 'ted', stav: 'Nocturne S Lv.54/120 · 3/7',
      tip: 'Úlomky 15/5 → Star Up. Na 4★ se strop zvedá na 200 a odemkne se Support Slot.', detail: ['Peří 1 098 – Level Up za 600 peří + zlato.'] },
    { nazev: 'Draci (Dragon Magic)', obr: 's_drak', znamka: 'pozor', stav: 'Magmar SS 47 · Geogon S 56 · Shadex A 59',
      tip: 'Chybí kameny (280/400, 277/480, 277/320). Klíče na Dragon Chest šetři na drop-rate event (180–200 otevření = jistý drak).' },
    { nazev: 'Sigily', obr: 's_sigil', znamka: 'ok', stav: 'Faith 34 · Arcana 3/10 · Legendary 6/18',
      tip: 'Hodně Epic/Rare sigilů má „Advance“ (245/30) – projdi červené tečky.' },
    { nazev: 'Relikvie', obr: 's_relikvie', znamka: 'ok', stav: 'Goldwish Cudgel +7 (Supreme) · Somersault Cloud 55/60',
      tip: 'Somersault Cloud chybí 5 úlomků. Klan prodává Goldwish Cudgel Shard (10 000 bodů/měsíc) – Wukongova relikvie.',
      detail: ['Bloodthirsty Grail +12 (14/40 na 2★), Mystery Easter Egg 15/30, Octopus Cargo Ship 19/30, Demon King Trove 26/30.'] },
    { nazev: 'Totem', obr: 's_totem', znamka: 'ted', stav: "Oathblade's Vow +2 · Relic slot prázdný",
      tip: 'Spodní slot Relic je odemčený a prázdný – nasaď totem. Do Hero slotu časem žlutý Hero Awakening (+9–18 %) místo modrého Attack %.',
      detail: ['Celkem teď ATK +7,25 %, All Strikes Damage +7,1 %. Sloty vpravo (Dragon N100, Pet N120) jsou zamčené.'] },
    { nazev: 'Runy', obr: 's_runy', znamka: 'ok', stav: 'Power Lv.12 · kovárna 648×',
      tip: 'Power: ATK +514, Crit Dmg +10,6 %, Rare All Damage +5,1 %, ASPD +4,69 %. Viz Kniha → Runy.' },
    { nazev: 'Talenty', obr: 's_talenty', znamka: 'pozor', stav: '187 upgradů · stop do 109',
      tip: 'Po levelu 109 nejdřív talenty (levné), pak hrdiny (2,9 mil. zlata za level).' },
    { nazev: 'Hrdinové', obr: 's_hero_wukong', znamka: 'ok', stav: '29 z 32 · chybí Stella, King Arthur, Athena · všichni na Lv60+',
      tip: 'Zůstaň u Wukonga (★4 od 10. 12., na ★5 16/120 úlomků). Ostatní hrdiny zlatem nelevluj – Lv60 buffy máš všechny. Staty teď dá: ★2 u všech, Hero Assist Ryan + Shade + Gugu, Bravery. Plán: Poradna → Hrdinové – jak dál.',
      detail: ['Celý seznam ze 4 snímků 8. 12. 2026, jména podle ikon na archero.wiki. Hvězdy ★ ostatních hrdinů seznam neukazuje.',
        { tab: [['Hrdina', 'Lv', 'K čemu je (wiki)'],
          ['Wukong (S) ★3', '108', 'aktivní, outfit Golden Eyes'],
          ['Zeus (S) ★2', '108', 'blesk; silný v PvP'],
          ['Helix', '90', 'čím méně HP, tím víc dmg – nejlepší zdarma'],
          ['Meowgik', '90', 'kočičí střely, použitelný do konce'],
          ['Shari', '90', 'buffy na Lv40/80; outfit Tribal Chief (?)'],
          ['Ayana', '90', 'úhyby, teleport'],
          ['Onir', '80', 'výborné buffy všem a Hero Assist'],
          ['Bonnie', '80', 'na bosse (klony)'],
          ['Shade', '80', 'buffy důležité, sám slabší'],
          ['Ryan', '80', 'oživení – PvP, Expedition'],
          ['Gugu', '80', 'na konci hry velmi silný'],
          ['Blazo', '80', 'sílí jen s outfitem'],
          ['Taiga', '78', 'léčení, meteory'],
          ['Bobo', '74', 'dmg roste s místnostmi'],
          ['Raidara', '63', 'outfit prochází zdmi (?)'],
          ['Melinda', '61', 'silná palba, střed hry'],
          ['Phoren', '60', 'odolnosti, Hero Assist; outfit máš'],
          ['Atreus', '60', 'startovní'],
          ['Urasil', '60', 'jed; buff v Mystery Mine'],
          ['Taranis', '60', 'blesk, farmení, Tower Defense'],
          ['Rolla', '60', 'mráz, na konci hry odolnosti'],
          ['Sylvan', '60', '4 živly, podpora'],
          ['Ophelia', '60', 'duše, vlny nepřátel'],
          ['Lina', '60', 'klony zpomalují'],
          ['Aquea', '60', 'mráz; outfit chůze po vodě'],
          ['Shingen', '60', 'meče – zastaralé'],
          ['Iris', '60', 'rychlá; outfit do PvP a Duo'],
          ['Elaine', '60', 'nesmrtelnost 2 s / 15 s'],
          ['Dragon Girl (název neověřen)', '60', 'odrážející se střely']] },
        'Outfit s (?) = na kartě je jiný vzhled než výchozí, takže ho asi máš: Shari, Urasil, Helix, Bonnie, Ophelia, Iris, Taiga, Raidara.',
        'Nejvíc se vyplatí (wiki): Helix, Gugu, Onir, Meowgik, Phoren, Melinda. ★2 u každého hrdiny = buff všem + Hero Assist.',
        'Příště: hvězdy hrdinů (rozkliknout) a šatník s outfity.'] },
    { nazev: 'Outfity', obr: 's_outfit', znamka: 'ted', stav: 'Šatník 13/128 · lístky 151 / 28 / 12',
      tip: '151 fialových lístků leží ladem. Phorenův outfit už máš; podle karet hrdinů máš možná i Shari a Urasil – před nákupem ověř (Poradna → Kupóny a draci).' }
  ],

  kroky: [
    { co: 'Totem do prázdného Relic slotu', proc: 'Spodní slot je odemčený (Normal 80) a prázdný.', kde: 'Talent → Totem → spodní slot', znamka: 'ted' },
    { co: 'Drahokamy: dorovnat Lv16 ve 4 kusech', proc: 'Ze zásoby: kniha, zbroj, prsten 1 a náramek na Lv16 (ATK +5 %, Dmg res +5 %, ASPD +5 %, ATK +350) – přesný rozpis v Poradně. Natoč Jewel u ostatních kusů. Na Lv28 (4× Lv7) zásoba nestačí. Lv28 je cíl na měsíce: Mystery Mine, Clan Shop. Víc v Poradně → Drahokamy.', kde: 'Výbava → kus → Jewel', znamka: 'ted' },
    { co: 'Verdafrost Bear → Evolution', proc: 'Úlomky 69/30.', kde: 'Pet → Verdafrost Bear', znamka: 'ted' },
    { co: 'Nocturne Wings → Star Up', proc: 'Úlomky 15/5. Na 4★ strop 200 + Support Slot.', kde: 'Wings → Star Up', znamka: 'ted' },
    { co: 'Šatník: utratit fialové lístky', proc: 'Phorenův outfit už máš. Fialové (151): Shari (40, HP +150 všem), Urasil (55/60, HP +150), Ayana (145, ATK +60). Zlaté: Bonnie hned (20, HP +250). Shari a Urasil podle karet hrdinů možná už máš – před nákupem ověř, víc v Poradně → Kupóny a draci.', kde: 'Hero → Outfits', znamka: 'ted' },
    { co: 'Temple Gift Tower obchod', proc: 'Za pochodně (12 440): S zbraň 32 000 → 15× Wukong 20 000 → Random S-Grade Empyrium Shard 8 400. Za Apple Coin: Hook (35).', kde: 'Events → Temple Gift Tower (do ~10. 12.)', znamka: 'ted' },
    { co: 'Klanový obchod každý týden', proc: 'Stardust Scepter Shard ×5 a Random SS-Grade Empyrium Shard (po 5 000) každý týden; měsíčně Goldwish Cudgel Shard (10 000).', kde: 'Clan → Clan Shop', znamka: 'ted' },
    { co: 'Equipment Altar – zjistit level', proc: 'Na snímcích byl jen Hero Altar. Equipment Altar dotahuj na 60 přebytečnými spirity (+18 % drop výbavy).', kde: 'Talent → Altar → Equipment Altar' },
    { co: 'Rozebírat jen bez-S výbavu', proc: 'Equipment Breakdown Common–Epic → Divine Arms ruda (chybí 808). S kusy nikdy.', kde: 'Blacksmith → Equipment Breakdown' },
    { co: 'Denně: Ancient Maze 2. vstup, Up-close Dangers, levná energie 60/80/100', proc: 'Podle archero.wiki nejlepší použití gemů.', kde: 'Events' },
    { co: 'Dorazit level 109 (66 %)', proc: 'Odemkne talenty a level hrdinů. Zlato drž na talenty → Wukong (2,9 mil./level).' },
    { co: 'Prismastone klíče šetřit', proc: 'Otevírat jen v Prismastone Chest Rebate + rate-up Celestial. Úkol Hunt Bounty (35 truhel) ber jen jako bonus.', znamka: 'pozor' }
  ],

  smer: [
    'Wukong a Celestial set nech. Lepší kusy teď neexistují v tvém dosahu.',
    'Síla teď přijde ze systémů, ne z vybavení: Empyrium (máš 0), oltáře, outfity, křídla, mazlíčci.',
    'Trident = dlouhodobý cíl (chybí 4 S Epic zbraně + 808 rudy, bez placení odhadem 6–12 měsíců). Sbírej S zbraně z eventů s výběrem (Temple Torch: S zbraň 32 000), ne z truhel.',
    'Peníze jen do věcí vyplácených po dnech a s velkým násobkem: Growth Fund, Value Sub, Return Pass, Battle Pass.',
    'Gemy drž 5–10 tisíc na eventy; truhly za gemy mimo event ne.',
    'Kupuj přes Habby Store (web) – o 7–18 % levněji, teď tam běží bodová akce do 28. 2. 2027.'
  ],

  poradnaUvod: 'Tvoje otázky a odpovědi z tvého Gemini Notebooku (celá archero.wiki + dokument o tvém účtu), 8. 12. 2026. U každé otázky přepínáš Stručně (zkrácené a zkontrolované proti tvým snímkům) a Celá odpověď (celý text notebooku). ' +
    'Anglické názvy jsou tak, jak je máš ve hře; co se ve hře zatím neukázalo, má poznámku „neověřeno“. U každé odpovědi jsou snímky z tvé hry s cestou, kde to najdeš – klepni pro zvětšení.',
  // Skilly v běhu (12. 12. 2026): id → [název, jistota názvu ('' potvrzený | 'o' ověřit | 'p' jen český popis), efekt, proč]; ikona archero/sk_<id>.jpg
  // Obrázky k názvům v celé odpovědi notebooku (kromě skillů výše, ty se berou z názvu)
  ikony: {"Dragon Chest keys": "x_key_dragon", "Dragon Chest key": "x_key_dragon", "Dragon Chest": "x_key_dragon", "Prismastone Chest keys": "x_key_prisma", "Prismastone Chest key": "x_key_prisma", "Prismastone Chest": "x_key_prisma", "Relic Chest keys": "x_key_relic", "Relic Chest key": "x_key_relic", "Relic Chest": "x_key_relic", "Mysterious Mage": "x_mage", "Shadex": "x_dr_shadex", "Magmar": "x_dr_magmar", "Geogon": "x_dr_geogon", "Necrogon": "x_dr_necrogon", "Swordian": "x_dr_swordian", "Voideon": "x_dr_voideon", "Auspicious Mistarion": "x_dr_mistarion", "Thorny Snake": "x_m_snake", "Thorny Snake Egg": "x_m_snake", "4× Thorny Snake Egg": "x_m_snake", "Fire Demon": "x_m_firedemon", "Scarlet Mage": "x_m_scarlet", "Flaming Ghost": "x_m_flameghost", "Ice Mage": "x_m_icemage", "Fallen Bat": "x_m_fallenbat", "Skull Wizard": "x_m_skull", "Onir": "x_h_onir", "Evolution Chips": "x_g58", "Evolution Chip": "x_g58", "Random Hero Shards": "x_g57", "Random Hero Shards ×5": "x_g57", "Gems ×10": "x_g11", "Judgment Wings": "x_g15", "Nocturne Wings": "x_g16", "Radiant Globe": "x_g17", "Empyrean Unicorn": "x_g36", "Goldwish Cudgel": "x_g39", "Pet Awakening Core": "x_g35", "Random S": "x_g21", "Random Lv.5 Jewel": "x_g48", "Random Lv. 5 Jewel": "x_g48", "Random Lv. 8 Jewel": "x_g46", "Random Lv.8 Jewel": "x_g46", "Lv. 8 Jewel": "x_g46", "Lv.6 Jewel": "x_g47", "Lv. 6": "x_g47", "Random SS Dragon Statue": "x_g51", "Demon King Spearshield": "x_g23", "Celestial Might": "i_might", "Strike": "sk_strike", "Star": "sk_star", "Circle": "sk_circle", "Sword": "sk_sword", "Meteor": "sk_meteor", "Spirit Freeze": "sk_sp_freeze", "One-Eyed Bat": "sk_bat", "Plus": "sk_atkplus", "Spirit Multi-shot / Front Arrow / Bolt": "sk_sp_multi", "Spirit - Multishot / Front Arrow / Bolt": "sk_sp_multi", "Attack/Crit/HP/Speed Plus": "sk_critplus", "Wukong: točení holí (od Lv. 70)": "sk_wukong_hul", "Wukong: opičky (★5)": "sk_opicky", "Wukong: proměna (★5)": "sk_promena", "posílení blesku (Celestial Might)": "sk_lightning", "létající kladiva (Celestial Might)": "sk_hammer", "volné přepínání forem (Celestial Might)": "sk_thunder", "aura s léčením za zabití": "sk_halo", "boty (rychlost + úhyb)": "sk_boots", "6 seker po zabití": "sk_axe_death", "točící se sekery": "sk_axe_whirl", "házené sekery při útoku": "sk_axe_hurl", "výbušné šípy po nabití": "sk_explo", "10 s síly na začátku místnosti": "sk_price", "posílení summonů": "sk_sumup", "CM": "sk_critmaster", "AB": "sk_attack"},
  skilly: {
    multishot: ["Multishot", "", "+1 výstřel do všech směrů", "Nejlepší skill. Zblízka bere jen −5 % ATK (na dálku −10 %) a 15 % rychlosti útoku. Ber vždy, i podruhé od ďábla."],
    ricochet: ["Ricochet", "", "střela se odrazí až na 3 další nepřátele", "Každý odraz má o 30 % menší poškození. V pozdních kapitolách chodí bossové po dvou, takže funguje i na ně."],
    life: ["Extra Life", "", "po smrti ožiješ se 100 % HP", "Jen od ďábla, stojí 30 % Max HP (ostatní jeho nabídky 20 %). V N83+ tě zachrání, když umíráš na 1–2 rány."],
    critmaster: ["Crit Master", "", "Crit Chance +10 %, Crit Damage +40 %", "Násobí se s Attack Boost. Padá vzácněji, proto má při volbě přednost."],
    attack: ["Attack Boost", "", "útok +30 %", "Drž ho zhruba 1 : 1 s Crit Master: 1 + 1 = +61,5 % DPS, 2 + 2 = +144 %, 3 + 3 = +252 %."],
    diagonal: ["Diagonal Arrows", "", "2 šikmé střely navíc", "Na dálku bez postihu. Zblízka kladivem −20 % ATK a za každý další kus se to sčítá, proto vezmi nejvýš jeden. Notebook ho po kontrole snížil z S+ na S."],
    rage: ["Rage", "", "+1 % útoku za každé 1 % ztraceného HP", "Nejsilnější, když hraješ s málo HP. Nepůsobí na Strike, Star a Meteor."],
    invincible: ["Invincibility Star", "", "2 s nesmrtelnosti každých 10 s", "Kryje výpady kladivem zblízka. Nekombinuj s aurami, mají jiné časovače."],
    wukong_hul: ["Wukong: točení holí", "p", "aktivní skill, hůl se točí 4–5 s a roste", "Odemyká se na Wukongovi od Lv. 70. Při točení tě podle notebooku nezasáhnou střely."],
    lightning: ["Posílení blesku (Celestial Might)", "p", "blesková forma postupně zvyšuje poškození", "Jen s Celestial Might. Popis ve hře slibuje rostoucí poškození; podle wiki ve skutečnosti s určitou šancí spustí hod hromem nebo řetězový blesk."],
    aspd: ["Attack Speed Boost", "", "rychlost útoku +25 %", "Padá nejčastěji. Stačí 1–2, potom dej přednost útoku a critu."],
    inspire: ["Inspire", "", "rychlost útoku +25 %, po zabití +50 %", "Lepší verze Attack Speed Boost – bonus platí do konce místnosti."],
    overdraft: ["Overdraft", "", "rychlost útoku +45 %, zkušenosti −20 %", "Silné, ale zpomalí další levely. Ber ho až později v běhu, na farmení ne."],
    front: ["Front Arrow", "", "+1 střela dopředu", "Sám přidá na dálku asi +50 % poškození, ale všem střelám i úderům kladiva bere 25 % útoku. Vezmi nejvýš jeden. Když už máš Diagonal Arrows, přeskoč ho."],
    shield: ["Shield Guard", "", "2 štíty krouží a chytají střely", "Pomáhá při boji zblízka. Podruhé přidá třetí štít."],
    bloodthirst: ["Bloodthirst", "", "+1,5 % HP za každé zabití", "Hodí se, když umíráš cestou k bossovi."],
    halo: ["Léčivá aura", "p", "6 s léčí 5 % HP za zabití, každých 14 s", "Silnější, ale dočasná obdoba Bloodthirst."],
    pain: ["Pain Suppression", "o", "−30 % obdrženého poškození při útoku", "Platí jen ve chvíli útoku, ne při běhu. Dobré proti bossovi."],
    fury: ["Fury", "", "+0,4 % rychlosti útoku za 1 % ztraceného HP", "Doplňuje Rage při hře s málo HP."],
    sated: ["Sated", "o", "+60 % poškození při plném HP", "Sedí k tvému prstenu s Max State – Crit. Potřebuje léčení (Bloodthirst, léčivá aura), abys držel plné HP."],
    hammer: ["Létající kladiva (Celestial Might)", "p", "každých 9 s 6 bleskových kladiv", "Jen s Celestial Might. Kladiva prolétají nepřáteli a mají crit."],
    slow: ["Slow Projectile", "", "střely nepřátel o 50 % pomalejší", "V N83+ usnadní uhýbání i výpady kladivem."],
    side: ["Side Arrows", "", "2 střely do stran", "Na dálku bez postihu, zblízka −20 % ATK. V runě Recovery na ně máš +24 % šanci. Notebook je po kontrole snížil z A na B."],
    headshot: ["Headshot", "", "12,5 % šance zabít moba hned", "Na davy výborné, na bosse nefunguje."],
    bouncy: ["Bouncy Wall", "", "střely se 2× odrazí od stěn", "Po odrazu −50 % poškození. Dobré s bočními a šikmými střelami."],
    piercing: ["Piercing Shot", "", "střela projde nepřítelem", "Za každý průlet −33 %. Neber k Ricochet."],
    dodge: ["Dodge Master", "", "úhyb +20 %", "Stálá obrana bez podmínek."],
    boots: ["Boty (rychlost a úhyb)", "p", "rychlost pohybu +12 %, úhyb +15 %", "Na wiki Hermovy boty. Rychleji utečeš střelám."],
    giant: ["Giant", "", "útok +35 %, HP +5 %, postava +20 %", "Jsi větší cíl. S Dwarf se velikost vyrovná a bonusy zůstanou."],
    dwarf: ["Dwarf", "", "Crit Chance +10 %, postava −20 %", "Menší cíl. Ideální spolu s Giant."],
    axe_death: ["Death Axe", "w", "zabitý nepřítel vystřelí 6 seker", "Čistí davy; u zdí nefungují."],
    axe_whirl: ["Whirlwind Axe", "w", "občas přivolá 2–5 točících se seker", "Silné na bosse."],
    axe_hurl: ["Hurling Axe", "", "útok má šanci hodit sekery", "Čím víc střel máš, tím víc seker. Silné na bosse."],
    absolute: ["Absolute Strike", "o", "po kousku běhu další útok 2×", "Stačí přeběhnout zhruba šířku obrazovky."],
    freeze: ["Freeze", "", "zmrazí nepřítele na 2 s", "Jediná elementální střela, která má v pozdní hře smysl. Na některé bosse nepůsobí."],
    chilling: ["Chilling Blast", "", "zabití zmrazí okolní nepřátele", "S Headshot výbuch mrazu i zabíjí."],
    smart: ["Smart", "", "zkušenosti +30 %, strop levelu +2", "Obětuješ jednu volbu teď a dostaneš dvě až na konci běhu. V těžkých kapitolách ho přeskoč. Hodí se na farmení a do Mystery Mine (efekt 5×). Nezrychluje level účtu. Notebook ho 12. 12. snížil z B na C."],
    clone: ["Shadow Clone", "", "15 % šance přivolat klona na 8 s", "Dává smysl hlavně se sadou přivolávačů."],
    bat: ["Summon One-Eyed Bat", "", "15 % šance přivolat netopýra na 8 s", "Jen do sestavy s přivolávači."],
    wall: ["Through The Wall", "", "chodíš skrz zdi, útok +15 %", "Jen od ďábla. Chrání i před pastmi – Ancient Maze a poslední kapitoly."],
    wingman: ["Wingman", "", "spirit zachytává střely", "V N83+ dobré krytí; v místnostech plných střel až A. Notebook ho po kontrole zvedl z C na B."],
    critaura: ["Crit Aura", "", "Crit Chance +47,5 % na 2 s z 8 s", "Méně spolehlivé než Crit Master."],
    promena: ["Wukong: proměna", "p", "občas tě promění v monstrum", "Až od Wukonga ★5 (máš ★4). Nepřátelé na tebe chvíli neútočí, ty jen chodíš."],
    opicky: ["Wukong: opičky", "p", "při útoku vyšle opičky", "Až od Wukonga ★5 (máš ★4), zatím se ti nenabízí."],
    hp: ["HP Boost", "", "Max HP +20 %", "Jen když potřebuješ přežít o ránu víc nebo mít čím platit ďáblovi."],
    strongheart: ["Strong Heart", "", "léčení srdíčky +40 %, padají častěji", "V těžkých kapitolách slabé."],
    rear: ["Rear Arrow", "", "1 střela dozadu", "Zblízka sice +15 %, ale míří za tebe."],
    thunder: ["Přepínání forem (Celestial Might)", "p", "kladivo ↔ blesk kdykoli", "Zbytečný slot."],
    strike: ["Strike (4 elementy)", "", "meč spadne na nepřítele", "Nejlepší z elementálních: Strike, Star, Circle, Sword, Meteor. Mimo blesk neber stejný element dvakrát."],
    star: ["Star (4 elementy)", "", "hvězda spadne na nepřítele", "Druhá volba mezi elementálními."],
    circle: ["Circle (5 elementů)", "", "2 koule krouží kolem tebe", "Třetí volba, jen z nouze."],
    sword: ["Sword (4 elementy)", "", "2 meče krouží kolem tebe", "Čtvrtá volba, jen z nouze."],
    meteor: ["Meteor (4 elementy)", "", "meteor spadne na nepřítele", "Poslední z elementálních."],
    bomb: ["Death Bomb", "", "zabitý nepřítel vybuchne", "Na farmení davů ano, na bosse nic."],
    nova: ["Death Nova", "", "zabitý nepřítel vystřelí do 8 směrů", "Na farmení davů ano, na bosse nic."],
    explo: ["Explosive Arrow", "w", "po 5 s běhu nebo stání výbušné střely", "Dlouhé nabíjení."],
    price: ["Price of Power", "o", "10 s síly, potom oslabení", "Na začátku místnosti útok +40 %, potom jsi slabší a dostáváš o 20 % víc. Jen na rychlé místnosti."],
    sp_freeze: ["Spirit - Freeze", "", "tvoje rychlost útoku +18 %", "Jediný spirit skill, který za něco stojí."],
    spdaura: ["Speed Aura", "", "rychlost útoku +62,5 % na 2 s z 8 s", "V průměru jen asi +12,5 %."],
    water: ["Water Walker", "", "chodíš po vodě a lávě, útok +15 %", "Jen od ďábla; smysl má na mapách s vodou."],
    agility: ["Agility", "", "+0,3 % úhybu za 1 % ztraceného HP", "Slabší než Dodge Master, dokud nemáš hodně málo HP. Zařadil jsem ho já, notebook k němu neměl čísla."],
    grace: ["Grace", "", "+0,6 % léčení srdíčky za 1 % ztraceného HP", "Bloodthirst je jistější."],
    wolf: ["Summon Wolfhound", "o", "15 % šance přivolat vlka na 8 s", "Od března 2024 už neblokuje střely. Jen do sestavy s přivolávači."],
    bone: ["Summon Bone Warrior", "o", "15 % šance přivolat kostlivce na 8 s", "Stejné jako vlk."],
    elup: ["Element Upgrade", "", "elementy +100 až +250 %", "Bez elementálních skillů ti nic nepřidá."],
    greed: ["Greed", "", "zlato +20 %, dostáváš o 20 % víc", "V N83 jen škodí. Ber ho pouze při farmení zlata v lehkých kapitolách."],
    atkplus: ["Attack Plus", "", "útok +2,25 % za místnost bez zásahu", "V těžkých kapitolách tě něco trefí skoro vždy."],
    critplus: ["Crit Plus", "", "crit +1,42 % za místnost bez zásahu", "V těžkých kapitolách tě něco trefí skoro vždy."],
    hpplus: ["HP Plus", "", "HP +2,2 % za místnost bez zásahu", "V těžkých kapitolách tě něco trefí skoro vždy."],
    spdplus: ["Speed Plus", "", "rychlost útoku +1,87 % za místnost bez zásahu", "V těžkých kapitolách tě něco trefí skoro vždy."],
    bolt: ["Bolt", "", "střela s bleskem", "Poškození v pozdní hře nestačí na HP nepřátel."],
    blaze: ["Blaze", "", "střela zapálí na 2 s", "Poškození v pozdní hře nestačí na HP nepřátel."],
    poison: ["Poison Touch", "", "střela otráví do smrti", "Poškození v pozdní hře nestačí na HP nepřátel."],
    dark: ["Dark Touch", "", "za 1 s po zásahu výbuch", "Slabé a navíc budí spící houby."],
    holy: ["Holy Touch", "", "střely do stran ze zásahu", "Poškození v pozdní hře nestačí na HP nepřátel."],
    radiant: ["Radiant Star", "", "zásah hvězdou spustí Holy Touch", "Podle wiki nejslabší elementální skill."],
    burst: ["Element Burst", "", "elementy mohou dát crit", "Podle wiki pravděpodobně vůbec nefunguje."],
    angelic: ["Angelic Blessing", "o", "léčení nad plné HP zvedá Max HP", "Zisk 0,35 % a rychle klesá."],
    sp_multi: ["Spirit Multi-shot", "", "spirit střílí 2×", "Poškození spiritů je zanedbatelné."],
    sp_front: ["Spirit Front Arrow", "", "spirit +1 střela", "Poškození spiritů je zanedbatelné."],
    sp_bolt: ["Spirit - Bolt", "", "Crit +3 %, Crit Damage +15 %", "Zanedbatelný přínos."],
    // Arcana skilly (ze sigilů), 12. 12. 2026
    a_war: ["War Frenzy", "w", "útok, crit a léčení výš, úhyb −20 %", "Crit Damage +50 % (na měsíci +80 %), léčení +30 %. Sigil odemkneš, až budeš mít na měsíci sigily Rage, Crit Master a Bloodthirst. Rage ti ještě chybí, na Crit Master máš 3/30 úlomků."],
    a_aura: ["Destruction Aura", "w", "nepřátelé v auře dostávají o 18 % víc", "Sigil odemkneš, až budeš mít na měsíci sigily Crit Aura, Speed Aura, úhybnou auru a léčivou auru."],
    a_cryo: ["Cryocharge", "w", "ledová vlna zmrazí nepřátele kolem tebe", "Nepotřebuje k tomu žádný další skill. Máš 20/30 úlomků, takže ji odemkneš nejdřív."],
    a_sword: ["Infinite Sword Light", "w", "3 meče zaútočí samy každých 5 s", "Sigil odemkneš, až budeš mít na měsíci všechny čtyři sigily Strike. Frost Strike už tam máš, Blazing a Toxic mají 5 hvězd, Bolt 3."],
    a_summon: ["Master Summoner", "w", "2 klony při vstupu do místnosti", "Když přivolaný pomocník zanikne, vybuchne. Plně se vyplatí jen s dalšími přivolávači."],
    a_frigid: ["Frigid Frost", "w", "štíty zraňují a střílejí mrazivý paprsek", "Potřebuje Shield Guard. Začátkem roku 2026 ho hra oslabila."],
    a_shower: ["Arrow Shower", "w", "zásah občas spustí déšť šípů", "Plošné poškození. Sigil potřebuje 30 úlomků, máš 0."],
    a_swift: ["Protiúder po úhybu", "p", "úhyb +15 %, po úhybu 5 mečů", "Desátý Arcana skill z verze 8.3. Notebook k němu neměl název ani hodnocení, popis je z wiki."],
    a_rim: ["Spinning Rim", "w", "2 kotouče, Circle se změní na kotouče", "Smysl má jen tehdy, když bereš skilly Circle. Ty ti notebook radí vynechat."],
    a_fel: ["Felflare Descent", "", "ohnivý démon, klony +20 % poškození", "Bez sestavy s přivolávači podle notebooku spíš překáží."],
    sstrong: ["Strong Strong Heart", "", "rychlost útoku +2 % za srdíčko", "Funguje až s dalším Strong Heart mimo anděla, v praxi nic."]
  },
  poradna: [
{
 "id": "denni",
 "ikona": "ev_i",
 "nazev": "Denní eventy",
 "znamka": "ted",
 "otazka": "Které denní eventy dnes běží a co v nich dělat?",
 "kratce": "Nejdůležitější jsou Ancient Maze (i 2. vstup za 100 gemů) a 3 hry Hero Duo zdarma. Ostatní hraj za energii bez dokupů.",
 "obrazky": [],
 "bloky": [
  {
   "eventy": [
    {
     "o": "ev_maze",
     "n": "Ancient Maze",
     "d": "lichy",
     "z": "ano",
     "v": "Vždy, i 2. vstup",
     "en": "20 energie",
     "vst": "1×",
     "dok": "2. vstup za 100 gemů: ano",
     "pada": "Soulstones, Evolution Chip, Sapphire",
     "jak": "Skoro jediný zdroj Soulstones. Obtížnost Misery, jde Quick Raid. Ručně ber červené dveře, jsou bezpečnější."
    },
    {
     "o": "ev_duo",
     "n": "Hero Duo",
     "d": "sudy",
     "z": "ano",
     "v": "Vždy 3 hry",
     "en": "zdarma",
     "vst": "10×, odměna jen za první 3",
     "dok": "nejsou",
     "pada": "gemy (až ~30 za hru), Honor Stones, zlato, XP",
     "jak": "Hraje se na levelu 1 jen se zbraní. Vezmi hrdinu s vysokým základním HP: Iris, Blazo nebo Melinda."
    },
    {
     "o": "ev_upclose",
     "n": "Up-close Dangers",
     "d": "lichy",
     "z": "ano",
     "v": "Vždy",
     "en": "10 energie",
     "vst": "2×",
     "dok": "100 a 150 gemů: ne",
     "pada": "zlato, hodně XP, Brave Emblem, Dew, Gold Leaf, Pet Coins, Outfit Essence",
     "jak": "Odklikni přes Quick Raid. Dokup měl smysl jen kvůli levelu 109."
    },
    {
     "o": "ev_bullets",
     "n": "Flying Bullets",
     "d": "sudy",
     "z": "ano",
     "v": "Vždy",
     "en": "5 energie",
     "vst": "2×",
     "dok": "50 a 100 gemů: ne",
     "pada": "scrolly po stovkách, výbava, XP, Outfit Essence, Pet Coins",
     "jak": "Nejlevnější event na energii. Odklikni přes Quick Raid."
    },
    {
     "o": "ev_mine",
     "n": "Mystery Mine",
     "d": "sudy",
     "z": "mozna",
     "v": "Když máš energii",
     "en": "10 energie",
     "vst": "2×",
     "dok": "100 gemů: ne",
     "pada": "drahokamy, výbava, lupy (nejvýš 4 za hru)",
     "jak": "Quick Raid tu není, jen 2× rychlost. Lupy si šetři na Mineral, kde za gemy vyjde velký drahokam levně."
    },
    {
     "o": "ev_dungeon",
     "n": "Evil Dungeon",
     "d": "lichy",
     "z": "mozna",
     "v": "Když máš energii",
     "en": "10 energie",
     "vst": "1×",
     "dok": "150 gemů: ne",
     "pada": "Bloodthirst Stone, runy, Sapphire",
     "jak": "Odklikni přes Quick Raid. Vyšší obtížnost nezvyšuje šanci na kámen, jen strop odměny."
    },
    {
     "o": "ev_infinite",
     "n": "Infinite Challenge",
     "d": "lichy",
     "z": "mozna",
     "v": "Pár her za sezónu",
     "en": "5 energie",
     "vst": "2×",
     "dok": "100 gemů: ne",
     "pada": "Sapphire, scrolly, výbava; hlavní odměna na konci sezóny",
     "jak": "Máš obtížnost 120, víc podle wiki není. Sezóna trvá 2 týdny a počítá se jen nejlepší výsledek. Potom už hrát nemusíš."
    },
    {
     "o": "ev_duel",
     "n": "Hero Duel",
     "d": "denne",
     "z": "mozna",
     "v": "Jen kvůli úkolům",
     "en": "3 energie (Energy Match)",
     "vst": "10×",
     "dok": "10 gemů: jen když tě baví; 30 a 60: ne",
     "pada": "Honor Stones i za prohru, trofeje do sezóny",
     "jak": "Do denního úkolu stačí 1 zápas. Platí jiná pravidla než jinde, projdi si je pod ikonou i."
    }
   ]
  },
  {
   "nadpis": "Každý den mimo záložku Events"
  },
  {
   "eventyMimo": [
    {
     "o": "ev_treasure",
     "n": "Monster Treasure",
     "d": "denne",
     "z": "ano",
     "v": "Vždy",
     "en": "2 energie",
     "vst": "1×",
     "dok": "50 gemů: ne",
     "pada": "XP, zlato, kosti a maso pro klan",
     "jak": "World → Clan → Events. Levá brána dává víc kostí, pravá víc masa. Dej submit hned, do dalšího týdne se nepřenáší. Někdy místo něj běží Gold Pillage."
    },
    {
     "o": "ev_arena",
     "n": "Monster Arena",
     "d": "denne",
     "z": "ano",
     "v": "Vždy 3 zápasy",
     "en": "zdarma",
     "vst": "3×",
     "dok": "50 a víc gemů: ne",
     "pada": "truhly za počet zápasů, sezónní odměny",
     "jak": "World → Estate → Pet Park → Arena. Bojují monstra sama. Klepni i na truhlu vpravo, když na ní je Free."
    },
    {
     "o": "ev_expedition",
     "n": "Expedition",
     "d": "denne",
     "z": "ano",
     "v": "Vždy",
     "en": "zdarma",
     "vst": "dokud vyhráváš",
     "dok": "nejsou",
     "pada": "Normal gemy, Hero úlomky hrdinů a dragon klíče",
     "jak": "Vpravo od Play. Lahvičku stojí jen prohra. Před 17:00 jich měj pod 10, jinak přijdeš o denní doplnění."
    }
   ]
  },
  {
   "nadpis": "Celý týden"
  },
  {
   "tyden": true
  },
  "Dočasné eventy (Empyrium Trial, Gourmet Feast, Hunt Bounty…) mají vlastní otázky: „Eventy a gemy“ a „Gourmet Feast“."
 ],
 "zdroj": "Dny, vstupy a ceny: archero.wiki (stránka denních eventů z 11. 12. 2026). Výstřižky: tvoje video ze 7. 12. Zavřené eventy jsou ve hře ztmavené, proto jsem je zesvětlil."
},
{
 "id": "skilly", "ikona": "sk_multishot",
 "nazev": "Skilly – tier list",
 "plna": true,
 "plnaPozn": "Text obsahuje čtyři odpovědi: tier list, jeho doplnění, Smart a skilly ze sigilů a kladiva. V doplnění notebook po mém upozornění opravil pořadí (Diagonal Arrows z S+ na S, Side Arrows z A na B, Wingman z C na B). Ve stručné verzi už je opravené pořadí.",
 "otazka": "Které skilly v běhu jsou nejlepší a jak vybírat?",
 "kratce": "Nejdřív víc zásahů (Multishot, Ricochet), potom Crit Master a Attack Boost zhruba 1 : 1, rychlost útoku stačí 1–2×. Seřazeno pro Wukonga s Celestial Might, postup N83 / H58 / i10.",
 "bloky": [
  {
   "nadpis": "Když máš na výběr ze tří"
  },
  {
   "rada": [
    "multishot",
    "ricochet",
    "critmaster",
    "attack",
    "diagonal",
    "inspire",
    "aspd"
   ],
   "text": "Ber ten, který je v řadě nejvíc vlevo."
  },
  {
   "nadpis": "Tier list (klepni na skill)"
  },
  {
   "tiery": [
    {
     "t": "S+",
     "popis": "Ber vždy",
     "s": [
      "multishot",
      "ricochet",
      "life"
     ]
    },
    {
     "t": "S",
     "popis": "Základ každého běhu",
     "s": [
      "critmaster",
      "attack",
      "diagonal",
      "rage",
      "invincible",
      "wukong_hul",
      "lightning",
      "opicky"
     ]
    },
    {
     "t": "A",
     "popis": "Dobrá volba, když nic z S není",
     "s": [
      "inspire",
      "aspd",
      "overdraft",
      "shield",
      "slow",
      "sated",
      "pain",
      "bloodthirst",
      "halo",
      "fury",
      "hammer",
      "front"
     ]
    },
    {
     "t": "B",
     "popis": "Podle situace",
     "s": [
      "wingman",
      "giant",
      "dwarf",
      "dodge",
      "side",
      "headshot",
      "bouncy",
      "piercing",
      "boots",
      "axe_whirl",
      "axe_hurl",
      "axe_death",
      "absolute",
      "freeze",
      "chilling",
      "clone",
      "bat",
      "wall",
      "critaura",
      "promena"
     ]
    },
    {
     "t": "C",
     "popis": "Jen z nouze",
     "s": [
      "hp",
      "strongheart",
      "rear",
      "sp_freeze",
      "strike",
      "star",
      "circle",
      "sword",
      "meteor",
      "bomb",
      "nova",
      "price",
      "explo",
      "spdaura",
      "water",
      "agility",
      "grace",
      "wolf",
      "bone",
      "elup",
      "thunder",
      "smart"
     ]
    },
    {
     "t": "F",
     "popis": "Nebrat",
     "s": [
      "greed",
      "atkplus",
      "critplus",
      "hpplus",
      "spdplus",
      "bolt",
      "blaze",
      "poison",
      "dark",
      "holy",
      "radiant",
      "burst",
      "angelic",
      "sp_multi",
      "sp_front",
      "sp_bolt",
      "sstrong"
     ]
    }
   ]
  },
  "Hvězdička u názvu = anglický název, který jsem ve hře ještě neověřil. Kurzíva = anglický název jsem nenašel, je tam český popis.",
  {"nadpis": "Skilly z tvého kladiva Celestial Might"},
  {"karty": [{"o": "sk_lightning", "n": "Posílení blesku", "s": "Tier S", "t": "V bleskové formě zvyšuje poškození s každým dalším zásahem. Ber vždy.", "z": "ano"}, {"o": "sk_hammer", "n": "Létající kladiva", "s": "Tier A", "t": "Každých 9 s hodí 6 bleskových kladiv, která prolétnou nepřáteli a mají crit.", "z": "ano"}, {"o": "sk_thunder", "n": "Přepínání forem", "s": "Tier C", "t": "Kladivo pak neumí střílet na dálku a zabere místo lepšímu skillu.", "z": "ne"}]},
  {"nadpis": "Arcana skilly (ze sigilů)"},
  "V běhu se ti nabídnou jen ty, které máš vložené v Battle Arcana (Equipment → Sigil). Ve videu ze 7. 12. máš vložené tyhle tři:",
  {"foto": "s_arcana", "popis": "Nahoře vložené sigily, pod nimi všech 10 Arcana sigilů. Tvoje tři svítí."},
  {"karty": [{"o": "sk_a_summon", "n": "Master Summoner *", "s": "Tier B · máš ★★★", "t": "2 klony při vstupu do místnosti. Když přivolaný pomocník zanikne, vybuchne. Plně se vyplatí jen s dalšími přivolávači.", "z": "mozna"}, {"o": "sk_a_rim", "n": "Spinning Rim *", "s": "Tier C · máš ★★★", "t": "2 kotouče, Circle se změní na kotouče. Smysl má jen tehdy, když bereš skilly Circle. Ty ti notebook radí vynechat.", "z": "ne"}, {"o": "sk_a_fel", "n": "Felflare Descent", "s": "Tier C až F · máš ★★★", "t": "Ohnivý démon, klony +20 % poškození. Bez sestavy s přivolávači podle notebooku spíš překáží.", "z": "ne"}]},
  {"pozor": "Doporučení: Felflare Descent a Spinning Rim z Battle Arcana vyndej, pokud nehraješ na přivolávače nebo Circle. Jejich stálé bonusy ti zůstanou i bez vložení a v běhu ti nebudou brát místo lepším skillům."},
  {"nadpis": "Arcana, které ještě nemáš"},
  {"karty": [{"o": "sk_a_war", "n": "War Frenzy *", "s": "Tier S · daleko", "t": "Útok, crit a léčení výš, úhyb −20 %. Crit Damage +50 % (na měsíci +80 %), léčení +30 %. Sigil odemkneš, až budeš mít na měsíci sigily Rage, Crit Master a Bloodthirst. Rage ti ještě chybí, na Crit Master máš 3/30 úlomků.", "z": "nechat"}, {"o": "sk_a_aura", "n": "Destruction Aura *", "s": "Tier S · daleko", "t": "Nepřátelé v auře dostávají o 18 % víc. Sigil odemkneš, až budeš mít na měsíci sigily Crit Aura, Speed Aura, úhybnou auru a léčivou auru.", "z": "nechat"}, {"o": "sk_a_cryo", "n": "Cryocharge *", "s": "Tier B · máš 20/30", "t": "Ledová vlna zmrazí nepřátele kolem tebe. Nepotřebuje k tomu žádný další skill. Máš 20/30 úlomků, takže ji odemkneš nejdřív.", "z": "ted"}, {"o": "sk_a_sword", "n": "Infinite Sword Light *", "s": "Tier B · máš 1 ze 4 podmínek", "t": "3 meče zaútočí samy každých 5 s. Sigil odemkneš, až budeš mít na měsíci všechny čtyři sigily Strike. Frost Strike už tam máš, Blazing a Toxic mají 5 hvězd, Bolt 3.", "z": "mozna"}, {"o": "sk_a_frigid", "n": "Frigid Frost *", "s": "Tier B", "t": "Štíty zraňují a střílejí mrazivý paprsek. Potřebuje Shield Guard. Začátkem roku 2026 ho hra oslabila.", "z": "nechat"}, {"o": "sk_a_shower", "n": "Arrow Shower *", "s": "Tier B · máš 0/30", "t": "Zásah občas spustí déšť šípů. Plošné poškození. Sigil potřebuje 30 úlomků, máš 0.", "z": "nechat"}, {"o": "sk_a_swift", "n": "Protiúder po úhybu", "s": "bez hodnocení · máš 0/30", "t": "Úhyb +15 %, po úhybu 5 mečů. Desátý Arcana skill z verze 8.3. Notebook k němu neměl název ani hodnocení, popis je z wiki.", "z": "nechat"}]},
  {
   "nadpis": "Co k sobě sedí"
  },
  {
   "kombo": [
    {
     "s": [
      "multishot",
      "ricochet"
     ],
     "text": "Víc střel a každá se ještě odrazí."
    },
    {
     "s": [
      "critmaster",
      "attack"
     ],
     "text": "Násobí se: drž je zhruba 1 : 1."
    },
    {
     "s": [
      "sated",
      "bloodthirst",
      "halo"
     ],
     "text": "Držíš plné HP, takže platí +60 % poškození i crit z prstenu."
    },
    {
     "s": [
      "giant",
      "dwarf"
     ],
     "text": "Velikost zůstane normální, bonusy se sečtou (+35 % útok, +5 % HP, +10 % crit)."
    },
    {
     "s": [
      "bouncy",
      "diagonal",
      "side"
     ],
     "text": "Střely se odrážejí od stěn a trefují opakovaně."
    },
    {
     "s": [
      "headshot",
      "ricochet",
      "chilling"
     ],
     "text": "Odrazy i výbuch mrazu můžou moby rovnou zabít."
    }
   ]
  },
  {
   "nadpis": "Co k sobě nebrat"
  },
  {
   "kombo": [
    {
     "ne": true,
     "s": [
      "ricochet",
      "piercing"
     ],
     "text": "Funkce se kryjí a na všechny zásahy platí horší postih −33 %."
    },
    {
     "ne": true,
     "s": [
      "front",
      "diagonal"
     ],
     "text": "Front Arrow sníží o 25 % i šikmé a boční střely."
    },
    {
     "ne": true,
     "s": [
      "invincible",
      "critaura",
      "halo"
     ],
     "text": "Každá má jiný časovač (10, 8 a 14 s), nesladíš je."
    }
   ]
  },
  {
   "nadpis": "Podle toho, kde umíráš"
  },
  {
   "rada": [
    "ricochet",
    "headshot",
    "axe_death",
    "bloodthirst",
    "halo"
   ],
   "volne": true,
   "text": "Umíráš cestou k bossovi: ber skilly na davy a léčení."
  },
  {
   "rada": [
    "axe_whirl",
    "axe_hurl",
    "shield",
    "pain",
    "strike"
   ],
   "volne": true,
   "text": "K bossovi dojdeš zdravý, ale nezabiješ ho. Headshot, Death Bomb a Death Nova přeskoč."
  },
  {
   "rada": [
    "attack",
    "aspd",
    "smart",
    "greed",
    "bomb"
   ],
   "volne": true,
   "text": "Farmíš lehkou kapitolu: jen útok, zkušenosti a výbuchy. Overdraft ne."
  },
  {
   "pozor": "Wiki zná skilly do verze 6.12, ty hraješ 8.4.1. Když ti hra nabídne skill, který tu není, pošli snímek a doplním ho."
  }
 ],
 "zdroj": "Notebook 12. 12. 2026 (čtyři odpovědi), zkontrolováno podle archero.wiki (popisy a ikony), názvy z Archero Wiki Fandom a allclash.com."
},
{
 "id": "gourmet",
 "ikona": "x_g33",
 "nazev": "Gourmet Feast – co koupit",
 "znamka": "ted",
 "plna": true,
 "plnaPozn": "Text obsahuje dvě odpovědi. V druhé notebook uznal, že Random Lv.8 Jewel je nejvýhodnější jewel v obchodě.",
 "otazka": "Co koupit v obchodě Gourmet Feast?",
 "kratce": "Každý den vyber gemy za 1. Ostatní nákupy nech na poslední den, až budeš vědět, kolik měny máš (odhad 3 000–7 000).",
 "obrazky": [],
 "bloky": [
  {
   "nadpis": "Kupuj v tomhle pořadí"
  },
  {
   "karty": [
    {
     "o": "x_g11",
     "n": "Gems ×10",
     "s": "1",
     "t": "Každý den, 1000% Value.",
     "z": "ano"
    },
    {
     "o": "x_g21",
     "n": "Random S",
     "s": "4 000",
     "t": "Jen když po klepnutí ukáže celý S kus, ne úlomek.",
     "z": "ano"
    },
    {
     "o": "x_g36",
     "n": "Empyrean Unicorn ×20",
     "s": "5 000",
     "t": "Máš 45/50 úlomků, jeden nákup = další hvězda.",
     "z": "ano"
    },
    {
     "o": "x_g18",
     "n": "S Empyrium ×10",
     "s": "5 000",
     "t": "Oba sloty Empyria máš prázdné. Název neověřen.",
     "z": "mozna"
    },
    {
     "o": "x_g15",
     "n": "Judgment Wings ×6",
     "s": "6 000",
     "t": "SS křídla, máš 12/80.",
     "z": "mozna"
    },
    {
     "o": "x_g35",
     "n": "Pet Awakening Core",
     "s": "4 000",
     "t": "Brzdí vývoj mazlíčků, máš 14.",
     "z": "mozna"
    },
    {
     "o": "x_g48",
     "n": "Random Lv.5 Jewel",
     "s": "1 200",
     "t": "Nejlepší jewel, na který dosáhneš.",
     "z": "mozna"
    },
    {
     "o": "x_g57",
     "n": "Random Hero Shards ×5",
     "s": "320",
     "t": "Za drobné zbytky poslední den.",
     "z": "mozna"
    },
    {
     "o": "x_g46",
     "n": "Random Lv.8 Jewel",
     "s": "11 200",
     "t": "Nejvýhodnější jewel v obchodě, ale jen při velké výhře.",
     "z": "mozna"
    }
   ],
   "cislovat": true
  },
  {
   "nadpis": "Nekupuj"
  },
  {
   "karty": [
    {
     "o": "x_g51",
     "n": "Random SS Dragon",
     "s": "27 500",
     "t": "Bez spousty gemů nedosažitelné.",
     "z": "ne"
    },
    {
     "o": "x_g12",
     "n": "Wukong (outfit)",
     "s": "30 000",
     "t": "Dá jen Crit Chance +1 %.",
     "z": "ne"
    },
    {
     "o": "x_g23",
     "n": "S zbraň",
     "s": "24 000",
     "t": "Chybělo by přes 20 000 měny.",
     "z": "ne"
    },
    {
     "o": "x_g16",
     "n": "Nocturne Wings ×10",
     "s": "5 000",
     "t": "Už je máš.",
     "z": "ne"
    },
    {
     "o": "x_g17",
     "n": "Radiant Globe ×6",
     "s": "6 000",
     "t": "Do ★3 slabé.",
     "z": "ne"
    },
    {
     "o": "x_g39",
     "n": "Goldwish Cudgel ×10",
     "s": "5 000",
     "t": "Máš na +7, 10 úlomků nic nezmění.",
     "z": "ne"
    },
    {
     "o": "x_g47",
     "n": "Lv.6 Jewel",
     "s": "7 200",
     "t": "Tři Lv.5 vyjdou na 3 600.",
     "z": "ne"
    },
    {
     "o": "x_g58",
     "n": "Evolution Chip ×100",
     "s": "240",
     "t": "Máš přes 15 000.",
     "z": "ne"
    }
   ]
  },
  {
   "pozor": "Lístky za 200 gemů dokupuj jen na konci, když ti k jisté věci chybí pár stovek. Placené Packs ne, jen zkontroluj, jestli tam není něco zdarma."
  }
 ],
 "zdroj": "Notebook 11. 12. 2026, obrázky z tvých snímků obchodu. Názvy položek jsou podle ikon, před nákupem na ně klepni."
},
{
 "id": "runy",
 "ikona": "sk_critmaster",
 "nazev": "Runy – co točit",
 "znamka": "ted",
 "plna": true,
 "plnaPozn": "Obě odpovědi vznikly na levelu 108. Na 109 se podle nich odemkne další Rune Powerup, proto ho zvedni dřív, než začneš točit.",
 "otazka": "Které runy točit a na co čekat?",
 "kratce": "Toč Luck, potom Saviour. Power a Courage nech. Nejdřív zvedni talent Rune Powerup (máš 12, strop 15), aby padala vyšší čísla.",
 "obrazky": [
  {
   "obr": "s_runy",
   "popis": "Runa Power a Forge Rewards (7. 12.).",
   "kde": "Talent → Rune"
  }
 ],
 "bloky": [
  {
   "nadpis": "Tvých 5 run řádek po řádku"
  },
  {
   "runy": [
    {
     "n": "Luck",
     "z": "ted",
     "co": "Toč první",
     "r": [
      [
       "sk_hp",
       "Max HP +2 053",
       "ok"
      ],
      [
       "sk_star",
       "All Star Skills Damage +239",
       "ne",
       "Max HP +%"
      ],
      [
       "sk_smart",
       "Battle XP Gain +8,7 %",
       "ok"
      ],
      [
       "sk_clone",
       "All Star Skills Summon +1",
       "ne",
       "Spellbook Drop Rate +%"
      ],
      [
       "sk_meteor",
       "Meteor Damage +23,6 %",
       "ne",
       "Egg Hatching Speed +%"
      ]
     ]
    },
    {
     "n": "Saviour",
     "z": "mozna",
     "co": "Toč druhou, opatrně",
     "r": [
      [
       "sk_hp",
       "Max HP +1 841",
       "ok"
      ],
      [
       "sk_shield",
       "Projectile Resistance +251",
       "ok"
      ],
      [
       "sk_shield",
       "Projectile Resistance +8,5 %",
       "ok"
      ],
      [
       "sk_pain",
       "Front Damage Resistance +286",
       "ne",
       "Damage Resistance +%"
      ],
      [
       "sk_hp",
       "HP Boost chance +42 %",
       "ne",
       "Dodge +%"
      ]
     ]
    },
    {
     "n": "Recovery",
     "z": "mozna",
     "co": "Až potom",
     "r": [
      [
       "sk_strongheart",
       "Healing Effect of Red Heart +506",
       "ok"
      ],
      [
       "sk_side",
       "Side Arrows chance +24 %",
       "mozna",
       "Diagonal Arrows"
      ],
      [
       "x_m_snake",
       "Egg Auto Hatching Speed +30 %",
       "ok"
      ],
      [
       "sk_shield",
       "Shield Guard chance +29 %",
       "mozna",
       "Giant nebo HP Drops"
      ],
      [
       "sk_headshot",
       "Headshot: Attack +8 % na 3 s",
       "ne",
       "Ricochet, Multishot, Front Arrow, Bloodthirst"
      ]
     ]
    },
    {
     "n": "Power",
     "z": "nechat",
     "co": "Netočit",
     "r": [
      [
       "sk_attack",
       "Attack +514",
       "ok"
      ],
      [
       "sk_critmaster",
       "Crit Damage +10,6 %",
       "ok"
      ],
      [
       "sk_headshot",
       "Damage to Ranged Units +2,8 %",
       "mozna",
       "Crit Chance +%"
      ],
      [
       "sk_attack",
       "All Damage +5,1 %",
       "ok"
      ],
      [
       "sk_aspd",
       "Attack Speed +4,69 %",
       "ok"
      ]
     ]
    },
    {
     "n": "Courage",
     "z": "nechat",
     "co": "Netočit",
     "r": [
      [
       "sk_attack",
       "Attack +470",
       "ok"
      ],
      [
       "sk_attack",
       "Attack +5,9 %",
       "ok"
      ],
      [
       "x_g57",
       "Sylvan Attack +162",
       "vypln"
      ],
      [
       "x_g57",
       "Phoren Attack +10,4 %",
       "vypln"
      ],
      [
       "sk_clone",
       "Shadow Clone +1: 7,7 %",
       "vypln"
      ]
     ]
    }
   ]
  },
  "Zelená = nech, oranžová = ujde, červená = chceš místo toho to za šipkou, šedá = na tom u Courage nezáleží.",
  {
   "nadpis": "Kdy dát Swap"
  },
  {
   "karty": [
    {
     "o": "sk_smart",
     "n": "Luck",
     "s": "~1 000–1 500 run",
     "t": "Když padne Spellbook Drop Rate +% (ř. 4) nebo Egg Hatching Speed +% (ř. 5).",
     "z": "ted"
    },
    {
     "o": "sk_shield",
     "n": "Saviour",
     "s": "~500–1 000 run",
     "t": "Jen když zůstane Projectile Resistance +% a k tomu Damage Resistance +% nebo Dodge +%.",
     "z": "mozna"
    },
    {
     "o": "sk_ricochet",
     "n": "Recovery",
     "s": "~500 run",
     "t": "Aspoň dva dobré skilly najednou: Diagonal Arrows, Rage, Ricochet, Front Arrow, Multishot, Bloodthirst.",
     "z": "mozna"
    }
   ]
  },
  [
   "Jeden pokus (Forge) = 5 run + 5 000 zlata. Máš asi 7 120 run, tedy 1 424 pokusů.",
   "Nech si 3 500–4 000 run v rezervě na denní úkol a na Rune Powerup 13–15.",
   "Power jsi měl na 648 pokusech: dva další (a výsledek zahodit křížkem) dají trvale +30 Attack.",
   "Špatný návrh zavři křížkem, ať omylem neklepneš na Swap."
  ]
 ],
 "zdroj": "Notebook 11. 12. 2026 (dvě odpovědi), hodnoty run z tvého výpisu. Ikony skillů jsou jen ilustrace."
},
{
 "id": "draci",
 "ikona": "x_dr_shadex",
 "nazev": "Draci, nebo Prismastone",
 "plna": true,
 "otazka": "Vyplatí se dračí klíče, nebo Prismastone?",
 "kratce": "Draci. Nikde jinde nepadají a máš na ně jen 1 klíč. Prismastone klíčů máš 156, další za gemy nekupuj.",
 "obrazky": [
  {
   "obr": "s_drak",
   "popis": "Tvůj Magmar, v pozadí Geogon a Shadex.",
   "kde": "Equipment → Dragon"
  }
 ],
 "bloky": [
  {
   "nadpis": "Tvoji nasazení draci"
  },
  {
   "karty": [
    {
     "o": "x_dr_shadex",
     "n": "Shadex",
     "s": "A · Perfect Epic · Lv. 59",
     "t": "Vylepši hned: 409/320 kamenů a 560 000 zlata máš. Na Legendary patří k nejlepším na konci hry.",
     "z": "ted"
    },
    {
     "o": "x_dr_magmar",
     "n": "Magmar",
     "s": "SS · Epic · Lv. 47",
     "t": "Nejoblíbenější SS drak. Na PE mění ztracené HP na MP.",
     "z": "ok"
    },
    {
     "o": "x_dr_geogon",
     "n": "Geogon",
     "s": "S · Perfect Epic · Lv. 56",
     "t": "Štít, pod kterým můžeš bossovi zblízka dávat rány.",
     "z": "ok"
    }
   ]
  },
  {
   "nadpis": "Klíče"
  },
  {
   "karty": [
    {
     "o": "x_key_dragon",
     "n": "Dragon Chest key",
     "s": "máš 1",
     "t": "Přednost. Šetři je na rate-up event, 180 otevření tam zaručí vybraného draka.",
     "z": "ano"
    },
    {
     "o": "x_key_prisma",
     "n": "Prismastone Chest key",
     "s": "máš 156",
     "t": "Nekupuj ani neotvírej. Počkej na Rebate nebo rate-up S zbraní pro Trident.",
     "z": "nechat"
    }
   ]
  },
  {
   "nadpis": "Na které draky čekat v rate-upu"
  },
  {
   "karty": [
    {
     "o": "x_dr_magmar",
     "n": "Magmar",
     "s": "SS",
     "t": "Další kus posune toho, kterého máš.",
     "z": "ano"
    },
    {
     "o": "x_dr_voideon",
     "n": "Voideon",
     "s": "SS",
     "t": "Portál a úhyb.",
     "z": "ano"
    },
    {
     "o": "x_dr_mistarion",
     "n": "Auspicious Mistarion",
     "s": "SS",
     "t": "Šance na Headshot.",
     "z": "ano"
    }
   ]
  },
  {
   "nadpis": "Nespaluj ve fúzi"
  },
  {
   "karty": [
    {
     "o": "x_dr_necrogon",
     "n": "Necrogon",
     "s": "S",
     "t": "Odolnost proti střelám.",
     "z": "nechat"
    },
    {
     "o": "x_dr_swordian",
     "n": "Swordian",
     "s": "S",
     "t": "Poškození zblízka, dobrý na bosse.",
     "z": "nechat"
    }
   ]
  }
 ],
 "zdroj": "Notebook 11. 12. 2026, obrázky draků z archero.wiki. Počty klíčů z 10. 12."
},
{
 "id": "dragonklice",
 "ikona": "x_key_dragon",
 "nazev": "Dragon klíče – kde levně",
 "znamka": "ok",
 "plna": true,
 "plnaPozn": "Returnee Pack 3 za 249 Kč už neplatí, Returner event skončil kolem 11. 12.",
 "otazka": "Kde a za kolik nakoupit dragon klíče?",
 "kratce": "Zdarma z Expedition a Inferna, za gemy jen u Mysterious Mage do 150 za kus. V obchodě za 400 nikdy.",
 "obrazky": [],
 "bloky": [
  {
   "nadpis": "Cena za 1 klíč"
  },
  {
   "karty": [
    {
     "o": "x_key_dragon",
     "n": "Dragon Chest zdarma",
     "s": "0",
     "t": "Shop → Chests, 1 otevření každé 3 dny.",
     "z": "ano"
    },
    {
     "o": "x_key_dragon",
     "n": "Expedition (Hero)",
     "s": "0",
     "t": "Klíče na H990, H1000, H1010 až H1040. Jsi na 970.",
     "z": "ano"
    },
    {
     "o": "x_key_dragon",
     "n": "Inferno kapitoly",
     "s": "0",
     "t": "Sady po 4–6 klíčích: i14, i20, i22, i28, i31, i33. Jsi na i10.",
     "z": "ano"
    },
    {
     "o": "x_mage",
     "n": "Mysterious Mage",
     "s": "80–100 gemů",
     "t": "Nejlepší nákup za gemy. Nejvýš 150 za kus.",
     "z": "ano"
    },
    {
     "o": "x_g11",
     "n": "Legendary Challenge",
     "s": "mince eventu",
     "t": "V obchodě eventu ber klíče mezi prvními.",
     "z": "ano"
    },
    {
     "o": "x_g11",
     "n": "Hunt Bounty a podobné",
     "s": "~200 gemů",
     "t": "Přednost před Prismastone klíči.",
     "z": "mozna"
    },
    {
     "o": "x_key_dragon",
     "n": "Shop → Dragon Chest",
     "s": "350–400 gemů",
     "t": "Nekupuj.",
     "z": "ne"
    }
   ]
  },
  {
   "nadpis": "Co s nimi"
  },
  [
   "Neotvírej je po jednom, šetři je na Dragon Chest rate-up (zhruba jednou za pár měsíců).",
   "180 otevření zaručí vybraného S/SS draka (jiná stránka wiki píše 200).",
   "Když zároveň běží Chest Rebate, vrátí se asi 20 % klíčů."
  ]
 ],
 "zdroj": "Notebook 11. 12. 2026."
},
{
 "id": "relicklice",
 "ikona": "x_key_relic",
 "nazev": "Relic klíče u Mysterious Mage",
 "znamka": "ano",
 "plna": true,
 "otazka": "4 relic klíče za 700 gemů u Mysterious Mage – koupit?",
 "kratce": "Ano, když kartu vidíš odkrytou (175 gemů za klíč). Potom už neotáčej a odejdi.",
 "obrazky": [
  {
   "obr": "x_mage",
   "popis": "Mysterious Mage (obrázek z japonské wiki).",
   "kde": "náhodně v kapitole"
  }
 ],
 "bloky": [
  {
   "nadpis": "Kolik stojí další karta"
  },
  {
   "schody": [
    [
     50,
     "ano"
    ],
    [
     75,
     "ano"
    ],
    [
     100,
     "ano"
    ],
    [
     150,
     "ano"
    ],
    [
     200,
     "mozna"
    ],
    [
     300,
     "ne"
    ],
    [
     500,
     "ne"
    ],
    [
     700,
     "ne"
    ],
    [
     1000,
     "ne"
    ]
   ],
   "text": "Gemy za každou další kartu. Ber první 3–4, potom odejdi. Dražší jen tehdy, když už vidíš, co koupíš."
  },
  {
   "nadpis": "Cena za 1 relic klíč"
  },
  {
   "karty": [
    {
     "o": "x_mage",
     "n": "Mysterious Mage, levné karty",
     "s": "50–100",
     "t": "Tady klíče kupuj.",
     "z": "ano"
    },
    {
     "o": "x_key_relic",
     "n": "Tahle nabídka (4 za 700)",
     "s": "175",
     "t": "Vzít, pokud je odkrytá.",
     "z": "ano"
    },
    {
     "o": "x_key_relic",
     "n": "Dočasné eventy",
     "s": "~200",
     "t": "Běžná cena.",
     "z": "mozna"
    },
    {
     "o": "x_key_relic",
     "n": "Shop → Relic Chest",
     "s": "350–400",
     "t": "Nikdy.",
     "z": "ne"
    }
   ]
  },
  [
   "Klíče neotvírej, schovej je na Chest Rebate (vrátí asi 20 % a na milnících přidá celé relikvie).",
   "V Relic Chest vybírej jen otevření zdarma každé 3 dny."
  ]
 ],
 "zdroj": "Notebook 11. 12. 2026."
},
{
 "id": "petpark",
 "ikona": "x_m_flameghost",
 "nazev": "Pet Park – která vejce",
 "znamka": "ok",
 "plna": true,
 "otazka": "Která vejce líhnout v Pet Parku a co tam dělat každý den?",
 "kratce": "Po vylíhnutí 4× Thorny Snake líhni monstra s Crit Damage. Pět takových dá dohromady asi +150 až +290 % Crit Damage.",
 "obrazky": [],
 "bloky": [
  {
   "nadpis": "Teď líhneš"
  },
  {
   "karty": [
    {
     "o": "x_m_snake",
     "n": "Thorny Snake Egg ×4",
     "s": "1 096 / 1 600",
     "t": "Dává jen Near Enemy Damage, ne crit. Nech dolíhnout.",
     "z": "ok"
    }
   ]
  },
  {
   "nadpis": "Potom chceš těchto 6 (Crit Damage)"
  },
  {
   "karty": [
    {
     "o": "x_m_flameghost",
     "n": "Flaming Ghost *",
     "s": "+15 až +50 % od ★5",
     "t": "H27 a H31. Nejlepší na Quick Raid, padá i zbraň a kniha.",
     "z": "ted"
    },
    {
     "o": "x_m_firedemon",
     "n": "Fire Demon * (boss)",
     "s": "+8 až +70 % hned od ★0",
     "t": "H21, H24, Ancient Maze.",
     "z": "ano"
    },
    {
     "o": "x_m_scarlet",
     "n": "Scarlet Mage *",
     "s": "+7 až +70 % hned od ★0",
     "t": "H21, H16, H24.",
     "z": "ano"
    },
    {
     "o": "x_m_icemage",
     "n": "Ice Mage *",
     "s": "+15 až +50 % od ★5",
     "t": "Vyšší kapitoly po H27.",
     "z": "mozna"
    },
    {
     "o": "x_m_fallenbat",
     "n": "Fallen Bat *",
     "s": "+15 až +50 % od ★5",
     "t": "H16, H24, Inferno 11, 13, 16, 18.",
     "z": "mozna"
    },
    {
     "o": "x_m_skull",
     "n": "Skull Wizard *",
     "s": "+15 až +50 % od ★5",
     "t": "H16, H24 a vyšší kapitoly.",
     "z": "mozna"
    }
   ]
  },
  "* Anglický název jen podle názvu obrázku na wiki. Poznáš je podle obrázku.",
  {
   "nadpis": "Každý den"
  },
  [
   "Do všech 4 slotů dej stejné vejce: každé zabití se počítá všem čtyřem.",
   "U nového vejce klepni na podání ruky, klan zkrátí líhnutí asi o 30 %.",
   "2× denně zrychli vejce reklamou, po 6 hodinách.",
   "Posbírej kameny a exkrementy, vykopej Symbol (zlato zdarma).",
   "5 návštěv cizích farem zdarma (+3 za reklamu), dávají energii.",
   "3 zápasy v Monster Areně zdarma."
  ],
  {
   "pozor": "Neplať: Slot Machine za 100 gemů, Mystery Box za 100, volné vejce za 50."
  }
 ],
 "zdroj": "Notebook 11. 12. 2026, obrázky monster z archero.wiki."
},
{
 "id": "onir",
 "ikona": "x_h_onir",
 "nazev": "Onir – brát úlomky?",
 "znamka": "ano",
 "plna": true,
 "plnaPozn": "Kolik hvězd Onir má, v podkladech není. Bez toho nejde spočítat, kolik týdnů do ★7 chybí.",
 "otazka": "Brát úlomky Onira v Soulstone Shopu?",
 "kratce": "Ano, 15 úlomků týdně za 300 Soulstones, dokud nemáš ★7. Na ★7 dostanou všichni hrdinové +10 % Projectile Resistance.",
 "obrazky": [
  {
   "obr": "x_onir_cely",
   "popis": "Onir, u tebe Lv. 80.",
   "kde": "Hero → Onir → Evolve"
  }
 ],
 "bloky": [
  {
   "nadpis": "Co za to dostaneš"
  },
  {
   "karty": [
    {
     "o": "x_h_onir",
     "n": "Lv. 60",
     "s": "hotovo",
     "t": "Heart Healing Effect +20 % všem už máš.",
     "z": "ok"
    },
    {
     "o": "sk_hp",
     "n": "★3 · Hero Assist Lv. 20",
     "s": "60 úlomků + 30 Immortal Trialstones",
     "t": "Max HP +480.",
     "z": "mozna"
    },
    {
     "o": "sk_attack",
     "n": "★4 · Hero Assist Lv. 40",
     "s": "260 úlomků + 180 Immortal Trialstones",
     "t": "Damage to Airborne +6 %.",
     "z": "mozna"
    },
    {
     "o": "sk_shield",
     "n": "★7 – hlavní cíl",
     "s": "950 úlomků od nuly",
     "t": "Projectile Resistance +10 % všem hrdinům.",
     "z": "ano"
    },
    {
     "o": "sk_headshot",
     "n": "★8",
     "s": "1 550 úlomků od nuly",
     "t": "Damage to Mobs +7 %. Už nespěchá.",
     "z": "nechat"
    }
   ]
  },
  {
   "nadpis": "Týdenní nákup v Soulstone Shopu"
  },
  {
   "karty": [
    {
     "o": "x_h_onir",
     "n": "Onir ×15",
     "s": "300 Soulstones",
     "t": "Každý týden jako první.",
     "z": "ano"
    },
    {
     "o": "x_g57",
     "n": "Random Hero Shards ×30",
     "t": "Onir v nich padá s šancí asi 4 %.",
     "z": "mozna"
    }
   ]
  },
  [
   "Onirovy úlomky neobětuj v Hero Altaru, dokud nemá ★7.",
   "V klanu o Onira nežádej, dostaneš jen 3 úlomky místo 5.",
   "Soulstones máš po nákupech jen 67. Ber je z Ancient Maze (Misery, Po, St, Pá, Ne).",
   "Čistě z obchodu je 950 úlomků asi na 63 týdnů, proto záleží, kolik hvězd už máš."
  ]
 ],
 "zdroj": "Notebook 11. 12. 2026, stav účtu z 10. 12."
},
    { id: 'rutina', ikona: 'x_g55', nazev: 'Denní rutina', znamka: 'ted', plna: true, plnaPozn: 'Odpověď z 10. 12. 2026 (dvě otázky: denní plán + doplnění o reset, gemy, Quick Raid a top 5). Cenu dokupu energie ověř ve hře – dřívější odpověď psala 60/80/100 gemů za nákup, tahle 60. Quick Raid H27 je nová rada; 8. 12. radil Inferno 9.',
      otazka: 'Co mám každý den odjet a udělat? (stav 10. 12.)',
      kratce: 'Ráno: klan → odměny a karty → oltář → Hero Patrol → Estate a Monster Farm. Pak denní eventy podle dne, Quick Raidy a Expedition. Před resetem (asi 17:00, ověř v Daily Quests) truhly úkolů. Gemy: denně ~230–330, příjem ~200–250 – máš 25 593, rezerva 10 000 drží.',
      obrazky: [
        { obr: 's_daily', popis: 'Daily Pack – Supply Pack je zdarma (30 gemů + Evolution Chip – ikona sušenky), vybírej ho denně.', kde: 'Shop (truhla vlevo dole) → Daily Pack' },
        { obr: 's_talenty', popis: 'Modlitba (Pray) je v záložce Altar. Talenty stojí, dokud nemáš level 109.', kde: 'Talent (šipka na spodní liště) → Altar' },
        { obr: 's_eventy', popis: 'Denní eventy: Hero Duo, Mystery Mine, Empyrium Trial…', kde: 'Events (terč vpravo dole)' },
        { obr: 's_lifetime', popis: 'Lifetime Privilege Card: Quick Raid i na denní eventy, Skill Lock.', kde: 'Shop → Subscription Privileges' }
      ],
      bloky: [
        { nadpis: 'Když máš jen 5 minut (top 5)' },
        ['Clan – otevřít (spustí Clan Quests) a hromadně zrychlit vejce.',
          'Talent → Altar → Pray, Hero Patrol, v Shopu 50 gemů + úlomek z Permanent Privilege Card.',
          'Estate → Collect All, v Hatchery požádat klan o pomoc.',
          'Quick Raid kapitoly + denní eventy přes Quick Raid (Lifetime karta).',
          'Quests → Daily Quests – vybrat truhly (150 Activity).'],
        { nadpis: 'Ráno – úvodní kolečko (5 minut)' },
        { tab: [['Krok', 'Kde ve hře', 'Co přinese'],
          ['1. Klan jako první', 'World → Clan', 'Clan Quests se počítají až po otevření; 3× denně výměna úkolu zdarma; zrychlit vejce = +3 Clan Points za vejce'],
          ['2. Klanový event', 'Clan → Event → Monster Treasure (2 energie)', 'kosti a maso – hned odevzdat do klanu'],
          ['3. Odměny a karty', 'Shop → Daily Pack, Permanent Privilege Card, Login Gifts', '50 gemů + náhodný úlomek hrdiny, Supply Pack (30 gemů + Evolution Chip)'],
          ['4. Modlitba', 'Talent → Altar → Pray', 'dočasný buff – modli se PŘED vybráním Hero Patrolu'],
          ['5. Hero Patrol', 'hlavní obrazovka vlevo od Play', 'sbírá až 72 h; s kartami +20 % a +120 min'],
          ['6. Estate', 'World → Estate → Collect All, Exchange', 'Dew a Gold Leaf do Fountain; v Exchange jen ×3 (×2), ×1 vynech; Visit = cizí ×3 směny'],
          ['7. Monster Farm', 'Estate → Hatchery / Pet Park, Monster Arena', '4 vejce + pomoc klanu, 2× reklama; v Boss parku kameny a poklad; 5 návštěv cizích farem; Slot Machine netočit; Arena denní truhla a zápasy']] },
        { nadpis: 'Denní eventy podle dne (Events)' },
        { tab: [['Den', 'Event', 'Cena', 'Proč'],
          ['Denně', 'Hero Duel (až 10×)', '3 energie; za gemy ne', 'Honor Stones do Honor Shopu, týdenní úkoly'],
          ['Denně', 'aktuální dočasný event (Hunt Bounty, Empyrium Trial…)', 'podle eventu', 'S úlomky, křídla, Empyrium, klíče'],
          ['Po, St, Pá (+ Ne)', 'Up-close Dangers', '2× 10 energie; dokup 100 gemů vynech', 'nejvíc XP na level 109, zlato, Brave Emblem, Dew, Gold Leaf'],
          ['Po, St, Pá (+ Ne)', 'Ancient Maze', '20 energie + 2. vstup 100 gemů – NIKDY nevynechat', 'Soulstones, úlomky hrdinů, Evolution Chip'],
          ['Po, St, Pá (+ Ne)', 'Evil Dungeon', '10 energie; dokup 150 gemů ne', 'Bloodthirst Stone na Equipment Altar 53 → 60 (máš 176/300), runy'],
          ['Po, St, Pá (+ Ne)', 'Infinite Challenge (pár her za sezónu)', '2× 5 energie', 'sezónní odměny podle nejlepšího výsledku'],
          ['Út, Čt, So (+ Ne)', 'Flying Bullets', '2× 5 energie; dokup 50 gemů vynech', 'XP, scrolly, výbava na Soulsmith Essence'],
          ['Út, Čt, So (+ Ne)', 'Mystery Mine', '2× 10 energie', 'drahokamy (jewely) a lupy'],
          ['Út, Čt, So (+ Ne)', 'Hero Duo (3×)', '0 energie', 'gemy, XP, Honor Stones']] },
        { pozor: 'Neděle = všechny eventy naráz. Zlata máš 76 mil., takže Up-close Dangers klidně přes Quick Raid (ruční hra dávala víc zlata jen kvůli ruletě).' },
        { nadpis: 'Energie, Quick Raid, Expedition' },
        ['Dokup energie za gemy denně, dokud nedosáhneš levelu 109 (chybí 12 %); pak ho omez.',
          'Quick Raid 7× denně (3 + Lifetime 3 + Permanent 1). Notebook teď radí Hero 27: zbraň + kniha (Soulsmith Essence na Trident, Enlightenment), vejce Flame Ghost, Bloodthirst Stone. Peří a kameny na draky dál padají v Inferno 9 – střídej podle potřeby.',
          'Expedition (0 energie): 4 pokusy denně; před resetem měj pod 10 energie na Expedition, jinak nedostaneš denní.',
          'Úlomky relikvií padají denně jen do ~65 kusů – potom už nic do resetu.'],
        { nadpis: 'Gemy za den (plán z notebooku)' },
        { tab: [['Den', 'Základ', 'S dokupy', 'Příjem'],
          ['Po, St, Pá', '~330 (Pray 50 + energie 180 + Maze 100)', '~430', '~190–250'],
          ['Út, Čt, So', '~230', '~280', '~190–250'],
          ['Ne', '~330', '~480', '~190–250']] },
        ['Když šetříš, vynech od nejmenší ztráty: dokupy Up-close Dangers a Flying Bullets → Hero Duel za gemy → Pray za 50 gemů → dokup energie (po levelu 109). 2. vstup do Ancient Maze nech vždy.'],
        { nadpis: 'Před resetem' },
        ['Reset podle wiki 1:00 JST = 17:00 v zimě, 18:00 v létě. Ověř odpočet v Quests → Daily Quests (některé eventy ukazují půlnoc podle telefonu).',
          'Daily Quests: 150 Activity = všechny truhly (úkol „Purchase 1 time“ vynech).',
          'Weekly Quests a obchody končících eventů – utratit měnu včas.'],
        { nadpis: 'Každý týden a měsíc (z 8. 12., platí dál)' },
        { tab: [['Co', 'Kde', 'Co koupit / udělat'],
          ['Weekly Quests (do pondělí)', 'Quests → Weekly', '5× Void Crystal, klíče, kupony'],
          ['Honor Shop (reset v pondělí)', 'Honor Shop', 'vajíčko zdarma, Void Crystal ×10, kupony'],
          ['Clan Shop (reset v pondělí)', 'Clan → Clan Shop', 'Stardust Scepter Shard ×5, Random SS-Grade Empyrium Shard, Obsidian Chest Key; měsíčně Random Perfect Epic Equipment'],
          ['Soulstone Shop (reset v úterý)', 'Soulstone Shop', 'úlomek zdarma, náhodné úlomky hrdinů, Trial stones'],
          ['Pet Shop', 'Pets → Pet Shop', 'úlomek zdarma, Pet Awakening Core']] }
      ],
      zdroj: 'Zdroj: tvůj Gemini Notebook (archero.wiki + dokument o účtu 10. 12. 2026). Dny, ceny a čas resetu podle wiki – ve hře se můžou lišit.' },

    { id: 'farmeni', ikona: 'x_g58', nazev: 'Farmení', znamka: 'ted', plna: true,
      otazka: 'Kam dávat energii a Quick Raid, když mám N83, H58 a i10?',
      kratce: 'Quick Raid jde jen na dokončené kapitoly – u tebe Inferno 9, Hero 57 a Normal 82. Základ: Quick Raid Inferno 9, ručně Inferno 7. Normal jen kvůli žlutým totemům. Velký cíl: projít Inferno 10 a odemknout tam Quick Raid.',
      obrazky: [
        { obr: 's_drak', popis: 'Magmar chce útočné kameny (280/400), Geogon a Shadex obranné – oboje padá jen v Hero a Inferno.', kde: 'Dragon Magic (draci)' },
        { obr: 's_kridla', popis: 'Peří na křídla (modré pírko 1 098) padá v Inferno.', kde: 'Křídla → Level Up' },
        { obr: 's_hero_altar', popis: 'Bloodthirst Stone (červený kámen) – zbylo ti 850.', kde: 'Talent → Altar' }
      ],
      bloky: [
        { tab: [['Kde', 'Co padá', 'Na co to máš'],
          ['Up-close Dangers (Ne, Po, St, Pá)', '1,5–1,7 mil. zlata za běh, XP', 'zlato už nebrzdí (76 mil., 10. 12.), ale Wukong Lv.109 stojí 2,9 mil. a talenty desítky milionů'],
          ['Flying Bullets (Ne, Út, Čt, So)', 'běžná výbava, scrolly, XP', 'rozebrat na Soulsmith Essence (chybí 808)'],
          ['Inferno 9', 'zbroj + medailon, Bloodthirst Stone, obranné Magic Stones, peří', 'oltáře, křídla, Geogon a Shadex'],
          ['Inferno 8', 'zbraně + náramky, Bloodthirst Stone, peří', 'zbraně na fúze a rozebrání kvůli Tridentu'],
          ['Inferno 7 (ručně)', 'kniha + spirit, hodně zlata za minutu, 5× ruleta', 'nejrychlejší ruční farma zlata, ~50 gemů z rulet'],
          ['Inferno 10 (až dohraješ)', 'prsten + kniha, útočné Magic Stones, peří', 'Magmar'],
          ['Hero 57', 'náramek + zbroj, obranné kameny, Epic výbava', 'víc Epic kusů (27 Essence za kus), bez peří'],
          ['Hero 55', 'prsten + kniha, útočné kameny', 'útočné kameny pro Magmara, dokud nemáš Inferno 10'],
          ['Normal 81–82', 'LE a Epic totemy, nic dalšího', 'jen když cíleně chceš žlutý totem']] },
        { nadpis: 'Doporučení na každý den' },
        ['Nejdřív denní eventy (viz Denní rutina).',
          'Quick Raid 4–6×: Inferno 9. Když potřebuješ zbraně → Inferno 8. Když dojdou útočné kameny pro Magmara → Hero 55.',
          'Zbytek energie ručně v Inferno 7 – rychlé a víc zlata než Quick Raid.',
          'Cíl: projít Inferno 10 a zopakovat ji, ať se tam odemkne Quick Raid (útočné kameny + peří + knihy).'],
        { pozor: 'Normal nedává Bloodthirst Stone, Magic Stones, runy ani peří – to padá jen v Hero a Inferno.' }
      ],
      zdroj: 'Zdroj: tvůj Gemini Notebook (tabulky dropů archero.wiki), 8. 12. 2026.' },

    { id: 'trident', ikona: 'k_spearS', nazev: 'Trident', znamka: 'cil', plna: true,
      otazka: 'Jak se dostat k Divine Insight: Trident a jak dlouho to potrvá?',
      kratce: 'Recept: 2× S Mythic zbraň (přesně M) + 2 500 Soulsmith Essence (máš 1 692). První S Mythic je tvoje Celestial Might (na konci Downgrade M+2 → M). Na druhou chybí 4 S Epic zbraně (2× Celestial Might, 2× S kopí) a 1 běžná LE zbraň. Bez placení odhadem 6–12 měsíců.',
      obrazky: [
        { obr: 's_trident', popis: 'Recept Divine Insight: Trident – 2× S Mythic zbraň + ruda 1 692 / 2 500.', kde: 'Blacksmith → Divine Arms' },
        { obr: 'k_kolaz_batoh', popis: 'S kusy v batohu: kladivo a kopí v LE – základ druhé S Mythic. Nerozebírat.', kde: 'Výbava → batoh' },
        { obr: 's_torch_shop', popis: 'Temple Torch shop: S zbraň za 32 000 pochodní (máš 12 440, do ~10. 12.).', kde: 'Events → Temple Gift Tower → obchod' },
        { obr: 's_prisma', popis: 'Prismastone Chest: 400 / 3 500 gemů – jen při rate-upu a Chest Rebate.', kde: 'Shop → Chests' }
      ],
      bloky: [
        { nadpis: 'Krok za krokem' },
        ['1. Sežeň 2× S Celestial Might (Epic) a 2× S kopí (Epic) – obě S zbraně už máš v batohu v LE, ke každé potřebuješ druhou stejnou LE.',
          '2. Fúze (Blacksmith → Fuse Equipment): S Epic + 2 běžné Epic zbraně = S PE; 2× stejná S PE + běžná PE = S LE; 2× stejná S LE = S ALE. Pak S ALE kladivo + S ALE kopí + 1 běžná LE zbraň = druhá S Mythic.',
          '3. Doplň 808 Soulsmith Essence rozebráním přebytečné výbavy (Blacksmith → Equipment Breakdown): Epic 27, Rare 9, Great 3, Common 1 → ~30 Epic kusů. Až když je druhá S Mythic hotová.',
          '4. Těsně před kováním: Celestial Might → Reset → Downgrade 2× (M+2 → M), 500 gemů za krok = 1 000 gemů. Vrátí scrolly, zlato a 2 žetony ALE.',
          '5. Blacksmith → Divine Arms → Divine Insight: Trident → Smith.'],
        { nadpis: 'Kde brát S zbraně' },
        { tab: [['Zdroj', 'Jak', 'Verdikt'],
          ['Eventy s výběrem S zbraně', 'Temple Gift Tower (S zbraň 32 000 pochodní), velké eventy (Demon King Clash, Legendary Challenge)', 'nejlepší – vybereš si přesně kladivo nebo kopí'],
          ['Prismastone Chest', '400 gemů za klíč, 10× za 3 500; jistá S věc každých 60 otevření', 'jen při rate-upu Celestial nebo Demon King a v Chest Rebate'],
          ['Obsidian Chest', 'S zbraň 0,02–0,06 %', 'jen klíče zdarma, nikdy za gemy'],
          ['Cargo Ship', 'občas konkrétní S kus za tisíce gemů', 'pojistka, když se objeví kladivo nebo kopí'],
          ['Náhodná S truhla v eventu', 'zbraň jen ~1,9 %, ~30 % prsteny', 'nekupovat']] },
        { nadpis: 'Nikdy nerozebírat' },
        ['Žádnou S zbraň – ani do oltáře, ani na glyfy.', 'Běžné zbraně, dokud není druhá S Mythic – jsou palivo na fúze.', 'Jednu běžnou LE zbraň – je v posledním kroku receptu.'],
        { pozor: 'Downgrade až úplně na konci – jinak přijdeš na měsíce o bonusy M+1 a M+2. Kladivo je navíc v Hero Duel špička; Trident na čistém M tam podle wiki prohrává, dorovná se až na M+1 (300 Void Crystal).' },
        'Jak dlouho: bez placení ~1 konkrétní S zbraň za 2–3 měsíce z velkých eventů → 6–12 měsíců. S Favored Growth Fundem (gemy + 20 Prismastone klíčů) a gemy do eventů s výběrem odhadem 2–5 měsíců.'
      ],
      zdroj: 'Zdroj: tvůj Gemini Notebook (archero.wiki – S výbava a Trident; šance truhel z let 2024–2025), 8. 12. 2026.' },

    { id: 'vybava', ikona: 'i_warplate', nazev: 'Výbava', znamka: 'ted', plna: true, plnaPozn: 'Tady se notebook plete. Laser Bat máš Titan Tales +1 (TT+1, ověřeno ve hře), ne M+1, takže rada „rozklikni a ověř“ odpadá. „Equipment Altar 55/60“ byl ve skutečnosti Hero Altar a ten už máš na 60/60. Level Equipment Altaru zatím neznáme.',
      otazka: 'Co dál s výbavou – drahokamy, M+2, glyfy, Void Crystal?',
      kratce: 'Drahokamy: nejdřív zjistit, co je v kusech (známe jen zbraň Lv.28); z batohu jde dorovnat Lv.16, Lv.28 je dlouhodobý cíl (Poradna → Drahokamy). Warplate a Enlightenment na M+2 (stačí běžný ALE kus stejného slotu). Void Crystal šetři na Trident. Prsteny a spirity už nelevluj.',
      obrazky: [
        { obr: 'i_kolaz_vybava', popis: "Nasazená výbava: Celestial set, Dragon's Ring, Laser Bat (TT+1), Bone Warrior, Enlightenment.", kde: 'Výbava (brnění na spodní liště)' },
        { obr: 'i_bat', popis: 'Laser Bat – červená ikona s jedničkou je TT+1 (potvrdil jsi 8. 12.).', kde: 'Výbava → slot Spirit' },
        { obr: 'i_warplate', popis: 'Celestial Warplate M+1 → M+2 za běžný ALE kus zbroje.', kde: 'Blacksmith → Fuse Equipment' },
        { obr: 'k_kolaz_batoh', popis: 'S Warplate ALE a S Talisman ALE v batohu – nerozebírat, jednou na Titan Tales.', kde: 'Výbava → batoh' }
      ],
      bloky: [
        { tab: [['Co', 'Cena', 'Co přinese', 'Pro tebe'],
          ['Drahokamy: součet Lv.16 (4× Lv4) v kusech, kde chybí', 'zlato za slučování, ze zásoby', 'kniha ATK +5 %, prsten 1 ASPD +5 %, zbroj Dmg res +5 %', 'hned – po natočení stavu'],
          ['Drahokamy: součet Lv.28 (4× Lv7)', '1 944 Lv1 jednoho druhu na kus – zásoba nestačí ani na jeden Lv7', 'zbroj po zásahu ATK +20 %, kniha Max HP +10 %', 'dlouhodobě (Mystery Mine, Clan Shop Lv7)'],
          ['Warplate a Enlightenment M+1 → M+2', '1 běžný ALE kus stejného slotu, 0 Void Crystal', 'Warplate silnější Chain Lightning; Enlightenment Max HP +7 → +9 %', 'vysoká, jakmile máš ALE kus'],
          ['Refinement a glyfy do PE★0', '~3 700 scrollů + 9 Epic + 2 PE kusy na slot', '2. slot na Core Glyph', 'jen u kusů, kde máš dobrý glyf'],
          ['Levely výbavy nad 95', 'miliony zlata', 'jen základní ATK/HP', 'nízká – zlato teď na Wukonga a talenty'],
          ['Titan Tales (TT)', 'Void Crystal + stejný S kus + Mythic', 'např. Talisman TT další stupeň', 'až po Tridentu']] },
        { nadpis: 'Laser Bat (TT+1) a Bone Warrior' },
        { pozor: 'Notebook z ikony tvrdil, že Laser Bat je M+1. Ty jsi potvrdil TT+1 – platí tvoje. TT se z malé ikony spolehlivě poznat nedá, vždycky kus rozklikni.' },
        ['Nech oba nasazené – dva různé spirity jsou lepší než dva stejné. Bone Warrior dává velké poškození zblízka, Laser Bat střílí přes zdi.',
          'Dál je nelevluj a nedávej do nich další Void Crystal – spirity mají na boj malý vliv.',
          'Přebytečné spirity patří do Equipment Altaru.'],
        { nadpis: 'Void Crystal' },
        ['Příjem ~18 týdně (5 Weekly Quests, 10 Honor Shop, 3 Soulstone Shop – ten je drahý).',
          'Šetři na Trident: M → M+1 a M+1 → M+2 stojí po 300.',
          'Nikdy do Celestial Band ani do spiritů. Později Talisman nebo Warplate na TT (S Talisman ALE a S Warplate ALE už máš).'],
        { nadpis: 'Pořadí' },
        ['1. Drahokamy: natoč stav všech kusů, z batohu dorovnej Lv.16; Lv.28 postupně kniha → zbroj (Poradna → Drahokamy).',
          '2. Warplate a Enlightenment na M+2 – jako materiál běžný ALE kus, ne tvoje S Warplate z batohu.',
          '3. Refinement jen u kusů s dobrým glyfem (kniha: oživení, zbraň: ATK po zabití).',
          "4. Zlato: neleveluj Dragon's Ring, Celestial Band, Laser Bat ani Bone Warrior. Zbroj ano, zbraň až po Tridentu."]
      ],
      zdroj: 'Zdroj: tvůj Gemini Notebook (archero.wiki – výbava, drahokamy, refinement; tabulky 2023–2025), 8. 12. 2026.' },

    { id: 'kladivo', ikona: 'i_might', nazev: 'Celestial Might', znamka: 'ok', plna: true,
      otazka: 'Jak hrát s Celestial Might a Wukongem – formy, blesky, skilly?',
      kratce: 'Kladivo má dvě formy: Hammer (zdálky hod přes zeď, zblízka plošný úder) a Lightning (kopí přes všechny zdi). Dělej stutter step, nabij Thundering Glory, přepni do Lightning, vyčisti cíle za zdí a vrať se. Celestial kusy se navzájem podporují přes Chain Lightning a momentum.',
      obrazky: [
        { obr: 'i_might', popis: 'Celestial Might M+2 Lv.98 – tvoje zbraň.', kde: 'Výbava → zbraň (rozklikni pro popis forem)' },
        { obr: 's_hero_wukong', popis: 'Wukong ★3 v Golden Eyes, 60/80 úlomků na ★4 (stav 7. 12.; 10. 12. už ★4, 16/120 na ★5).', kde: 'Hero → Wukong' },
        { obr: 'i_kolaz_vybava', popis: 'Celestial kusy na sobě – podporují se přes Chain Lightning.', kde: 'Výbava' }
      ],
      bloky: [
        { tab: [['Forma', 'Kdy', 'Co dělá'],
          ['Hammer – Thunderthrow (zdálky)', 'nepřítel je daleko', 'pomalá silná střela s bleskem; těsně u zdi letí přes zeď'],
          ['Hammer – Stormsmash (zblízka)', 'nepřítel je blízko', 'široký úder; od LE každý zásah zvedá dmg a spotřebuje momentum'],
          ['Lightning – Boltspear', 'po nabití Thundering Glory tlačítkem', 'jen kopí na dálku, prochází nepřáteli i zdmi; od ALE spouští Holy Touch']] },
        { nadpis: 'Jak hrát v místnosti' },
        ['Stůj u zdi a střílej přes ni.',
          'Stutter step: po každém hodu krátký pohyb nebo ťuknutí – kladivo má jen 60 % rychlost útoku, rozdíl je velký.',
          'Když se nabije Thundering Glory, přepni do Lightning, vyčisti cíle za zdmi (nabíjí momentum) a vrať se na kladivo.',
          'Zblízka útoč z maximálního dosahu úderu, ne tělo na tělo.',
          'M+2 bonus: v každé místnosti roste Crit Chance až +28 % a crit dmg až +50 % podle počtu zásahů.'],
        { nadpis: 'Skilly v běhu' },
        { tab: [['', 'Brát', 'Vyhnout se'],
          ['Skilly zbraně', 'každých 9 s 6 průrazných kladiv (nejlepší); zásah Boltspear spouští Thunderthrow nebo Chain Lightning', 'neomezené přepínání do Lightning – v Hammer pak útočíš jen zblízka'],
          ['Šípy', 'Diagonal Arrow, Multishot, odraz od zdi', 'Front Arrow (sníží dmg všech útoků), Ricochet + Piercing dohromady'],
          ['Staty', 'rychlost střel, Attack Boost, Crit, 1–2× rychlost útoku', 'Speed aura a víc aur – rozbije rytmus stutter stepu']] },
        { pozor: 'Tři skilly zbraně má wiki jen japonsky – ve hře je poznáš podle popisu. Formy a efekty jsou podle wiki, zkontroluj je v popisu zbraně.' },
        { nadpis: 'Wukong' },
        ['Hůl Goldwish Cudgel letí přes zdi a díky ★1 se odráží – střílej kolmo ke zdi.',
          'Slabina: kontaktní poškození. K bossům na tělo jen se štítem draka Shadex nebo během Wukongovy otočky holí (imunita na střely).',
          '★3 (podle hry): +25 % dmg nepřátelům pod 30 % HP – doráží načaté moby.'],
        { nadpis: 'Celestial kusy spolu' },
        ['Sada nemá klasický bonus za počet kusů – podporují se přes Chain Lightning a momentum.',
          'Warplate: Chain Lightning při útoku, redukce dmg a trvale víc dmg za zabité.',
          'Bracer: na 8 s božstvo s Chain Lightning, kontaktní dmg −20 % (kryje Wukonga).',
          'Band: Chain Lightning +15 %. Talisman: Lightning Shield (20 % Max HP), po jeho rozbití rychlost útoku a crit dmg.']
      ],
      zdroj: 'Zdroj: tvůj Gemini Notebook (archero.wiki – Celestial Might, Wukong, skilly; data 2024–2025), 8. 12. 2026.' },

    { id: 'oltare', ikona: 'x_g59', nazev: 'Oltáře a totemy', znamka: 'ted', plna: true, plnaPozn: 'Tady má notebook pravdu: snímek 55/60 byl Hero Altar, ve videu ho máš už na 60/60 a zbylo 850 Bloodthirst Stone.',
      otazka: 'Proč nejde Ascension a který totem dát do Hero slotu?',
      kratce: 'Oba snímky jsou Hero Altar (hrdina na sloupu, platí se safíry): nejdřív 55/60, po 5 vylepšeních 60/60 – proto ti z 2 600 Bloodthirst Stone zbylo 850. Ascension chce 4 000 bodů z obětovaných úlomků hrdinů + 2 000 Bloodthirst Stone. Wiki radí Hero Altar teď na 60 nechat. Totem: žlutý Hero Awakening je mnohem lepší než modrý Attack %. Spodní slot Relic máš odemčený a prázdný.',
      obrazky: [
        { obr: 's_altar', popis: 'Hero Altar 55/60: hrdina na sloupu, Projectile Resistance, Hero base stats; platí se Bloodthirst Stone + safíry.', kde: 'Talent → Altar' },
        { obr: 's_hero_altar', popis: 'Tentýž Hero Altar 60/60: Ascension Progress 4/4000, zbývá 850 Bloodthirst Stone.', kde: 'Talent → Altar → Sacrifice' },
        { obr: 's_totem', popis: "Totemy: nahoře Hero slot (modrý Oathblade's Vow +2), dole prázdný Relic slot, vpravo zamčené.", kde: 'Talent → Totem' }
      ],
      bloky: [
        { nadpis: 'Oltáře – co znamená hláška' },
        ['„The following features have not yet reached max“ = nejsou splněné podmínky Ascension.',
          'Podmínky: oltář 60/60 (máš) + Ascension Progress 4 000 / 4 000 (máš 4) + Bloodthirst Stone za polovinu bodů = 2 000 (máš 850).',
          'Body se sbírají obětováním úlomků hrdinů (Sacrifice, Bulk Selection).'],
        { pozor: 'Hero Altar podle wiki dál neascenduj – úlomky potřebuješ na ★ hrdinů (buffy všem) a Bloodthirst Stone později na Relic Altar.' },
        'Equipment Altar je jiný oltář (platí se scrolly, obětuje se výbava) a na snímku ho nemáš. Zjisti jeho level v Talent → Altar (přepni na Equipment Altar). Dotahuj ho na 60 obětováním přebytečných spiritů, nikdy S kusů: na 60 dává +18 % k dropu výbavy.',
        { nadpis: 'Totem do Hero slotu' },
        { tab: [['', "Modrý Attack % (máš Oathblade's Vow +2)", 'Žlutý (LE) Hero Awakening'],
          ['Hlavní stat', '+1,5 → 2,25 %', '+9 → 18 %'],
          ['Jak působí', 'sčítá se s ostatními ATK %', 'násobí základní staty hrdinů'],
          ['Vedlejší buffy', '1–2', '3–4 (All Damage, Crit Chance, Attack)']] },
        'Žlutý totem se statem Hero Skin Stats bývá ještě silnější.',
        { nadpis: 'Sloty totemů' },
        { tab: [['Slot', 'Odemkne', 'U tebe'],
          ['Hero (nahoře)', 'Normal 30', 'modrý +2 → vyměnit za žlutý'],
          ['Equipment (vlevo nahoře)', 'Normal 45', 'fialový +1'],
          ['Drahokamy (vlevo dole)', 'Normal 60', 'fialový +1'],
          ['Relic (dole)', 'Normal 80', 'odemčený a prázdný – nasaď hned'],
          ['Dragon (vpravo nahoře)', 'Normal 100', 'zamčený'],
          ['Pet (vpravo dole)', 'Normal 120', 'zamčený']] },
        ['Nepoužité totemy rozebírej na Ash (zelený 1, modrý 2, fialový 4). Žlutý totem: +1 60 Ash, +2 80, +3 100, +4 120.',
          'Nasazené totemy zamkni zámečkem, ať je nerozebereš hromadně.']
      ],
      zdroj: 'Zdroj: tvůj Gemini Notebook (archero.wiki – oltáře a totemy) + kontrola tvých snímků, 8. 12. 2026.' },

    { id: 'empyrium', ikona: 'x_g17', nazev: 'Empyrium a obchody', znamka: 'ted', plna: true, plnaPozn: 'Void Fragment a Void Crystal: ve hře zatím neověřeno, jestli jsou to dvě různé věci. Ber ty názvy s rezervou.',
      otazka: 'Jak začít s Empyriem z nuly a co kupovat v obchodech?',
      kratce: 'První Empyrium: A Stardust Scepter (30 úlomků) – Clan Shop 5 úlomků týdně (5 000 bodů) + podle wiki Honor Shop 5 týdně (2 000 Honor) = za ~3 týdny. Druhé: S Die of Destiny nebo SS Evernight Lamp (dlouhá cesta). Na ★0 nemá Empyrium trvalý bonus, ten je od ★1.',
      obrazky: [
        { obr: 's_emp_trial', popis: 'Empyrium Trial: Stardust Scepter (A) a Evernight Lamp (SS) máš jen na zkoušku, obtížnost 12.', kde: 'Events → Empyrium Trial' },
        { obr: 's_clan_shop', popis: 'Clan Shop týdně: Random SS-Grade Empyrium Shard 5 000, Stardust Scepter Shard ×5 5 000.', kde: 'Clan → Clan Shop' },
        { obr: 's_torch_shop', popis: 'Temple Torch shop: S zbraň 32 000, Wukong 15× 20 000, Empyrium úlomek 8 400.', kde: 'Events → Temple Gift Tower' },
        { obr: 's_hunt_shop', popis: 'Hunt Shop: klíče 4 000, SS úlomek 20 000.', kde: 'Events → Hunt Bounty → Hunt Shop' },
        { obr: 's_melinda', popis: "Melinda's Empyrium Power 499 Kč – úlomky Empyria za kapitoly, které máš.", kde: 'Shop (nabídka akce)' }
      ],
      bloky: [
        { nadpis: 'Empyrium krok za krokem' },
        ['1. Stardust Scepter (A, 30 úlomků): každých 6 s meteority přes celou mapu, nepřátelé dostávají víc dmg.',
          '2. Druhý slot: Die of Destiny (S, 60) – kostka přes zdi; nebo Evernight Lamp (SS, 90) – nejsilnější, ale bez placení na dlouho.',
          '★1 podle wiki: A = 30 úlomků + 2 000 Crystal Sand + 2,65 mil. zlata; S = 60 + 5 000 + 6,6 mil. Crystal Sand padá v Hero a Inferno (název ve hře neověřen).',
          'Bonus ★1: Stardust Scepter ATK +2 %, Die of Destiny ATK +3 %, Evernight Lamp Max HP +4 %.'],
        { tab: [['Zdroj úlomků', 'Cena', 'Pro tebe'],
          ['Clan Shop (týdně)', 'Stardust Scepter Shard ×5 = 5 000 · Random SS-Grade Empyrium Shard = 5 000', 'máš ~20 600 bodů – ber obojí každý týden'],
          ['Honor Shop (týdně, podle wiki)', 'Stardust Scepter ×5 = 2 000 Honor Stones', 's Clan Shopem 10 úlomků týdně'],
          ['Empyrium Trial', '2 vstupy denně zdarma', 'body 1 715 → 2 000 = úlomky Evernight Lamp, klíče'],
          ['Temple Torch shop (do ~10. 12.)', 'Random S-Grade Empyrium Shard 8 400', 'jen když nedosáhneš na S zbraň (32 000) ani Wukonga (20 000)'],
          ["Melinda's Empyrium Power (do ~9. 12.)", '499 Kč', '30 A + ~20 S úlomků + 4 000 gemů – Stardust Scepter hned']] },
        { nadpis: 'Honor Shop a Soulstone Shop' },
        ['Honor Stones: Hero Duo (Ne, Út, Čt, So, zdarma, 3× denně) a Hero Duel (10 gemů za zápas, body i za prohru).',
          'Honor Shop: vajíčko zdarma → Shade outfit jednou (ATK +120 všem trvale) → kupony → Void Crystal ×10 (Trident) → Stardust Scepter ×5 → klíče.',
          'Soulstone Shop (Soulstones z Ancient Maze): úlomek zdarma → úlomky hrdinů, které potřebuješ, + 30× náhodné → Trial stones (průlom hrdinů každých 10 levelů) → levné úlomky na evoluce. Void Crystal tady ne.'],
        { nadpis: 'Ostatní obchody teď' },
        ['Clan Shop měsíčně: Random Perfect Epic Equipment (20 000) na fúze, Sunfire Crystal (30 000).',
          'Hunt Shop (45 510 mincí, do ~13. 12.): Prismastone klíče (4 000), SS úlomek (20 000) jen pokud je to Evernight Lamp.',
          'Temple Torch (12 440): S zbraň 32 000 → 15× Wukong 20 000 → S Empyrium úlomek 8 400. Apple Coin: Hook 35 denně.']
      ],
      zdroj: 'Zdroj: tvůj Gemini Notebook (archero.wiki – Empyrium, obchody; data 2024–2026), 8. 12. 2026.' },

    { id: 'nakupy', ikona: 'x_g11', nazev: 'Peníze a gemy', znamka: 'ano', plna: true, plnaPozn: 'Lifetime Privilege Card máš (Quick Raid, +5 energie). Permanent Privilege Card za 9 999 gemů je jiná karta – jestli ji máš, se ve videu neukázalo.',
      otazka: 'Co koupit za peníze, kdy, a co s 10 685 gemy?',
      kratce: 'Za peníze nejvíc: Favored Growth Fund 699 Kč (a 249 Kč), Value Sub 79 Kč, BattlePass na začátku sezóny. Kupuj při Purchase Rewards, ne v jeho poslední den. Gemy: nejdřív ověř, jestli máš Permanent Privilege Card (9 999) – pokud ne, je to nákup č. 1. Rezerva 7–10 tisíc na utrácecí event, 1 000 na Downgrade kladiva.',
      obrazky: [
        { obr: 's_fund699', popis: 'Favored Growth Fund 699 Kč – 14 500 gemů hned.', kde: 'Shop → Growth Fund' },
        { obr: 's_chapter83', popis: 'Subscription Privileges: Value Sub 79 Kč, VIP Sub, Permanent a Lifetime Privilege Card.', kde: 'Shop → Subscription Privileges' },
        { obr: 's_return_supreme', popis: 'Return Supreme Pass – cena zpět ve Stellarite.', kde: 'Shop (nabídka akce, do ~10. 12.)' },
        { obr: 's_gemy', popis: 'Gemy samotné – nejhorší poměr, nekupovat.', kde: 'Shop → Gems' }
      ],
      bloky: [
        { tab: [['#', 'Co (cena)', 'Kdy', 'Proč'],
          ['1', 'Favored Growth Fund (699 Kč)', 'při Purchase Rewards, před levelem 112', 'hned 14 500 gemů + 20 Prismastone klíčů, do Lv.111 až 27 500 gemů – nejlepší poměr ve hře'],
          ['2', 'Growth Fund (249 Kč)', 'spolu s ním', 'hned 5 900 gemů'],
          ['3', 'Value Sub (79 Kč / měsíc)', 'při Purchase Rewards', '~50 gemů denně, +3 Quick Raid, rychlejší líhnutí; 3 dny zdarma; nejde platit Stellaritem'],
          ['4', 'BattlePass 129 Kč / Advanced 499 Kč', 'hned na začátku 13denní sezóny', 'bonusy platí jen v sezóně'],
          ['5', 'Return Pass / Return Supreme Pass (129 / 499 Kč)', 'do ~10. 12.', 'cena zpět ve Stellarite – jen když ho pak utratíš'],
          ['6', 'Chapter 5 Value Explorer Pack (799 Kč)', 'volitelně', '6 000 gemů, náhodný SS předmět, 60 Relic Chest klíčů, 6 mil. zlata'],
          ['–', "Chapter 83's Pack (2 790 Kč)", 'ne', 'na malé utrácení moc drahý']] },
        { pozor: 'Dokud máš na účtu Stellarite, hra chce platit jím místo peněz. Stellarite dokupuj přes Habby Store (web, bonus navíc), ne v aplikaci.' },
        { nadpis: 'Kdy kupovat' },
        ['Purchase Rewards: nepravidelně, zhruba jednou za 2–3 měsíce. Neplést s Total Purchase (slabší). Poslední den eventu už nákupy body nepřidávají.',
          'Utrácení gemů (Spend Gifts): jednou za pár měsíců, často 15 dní; rozumný cíl ~10 000 gemů.',
          'Vánoce (25. 12.) jsou jeden z hlavních eventů roku – těsně před nimi šetři peníze, gemy i klíče.'],
        { nadpis: 'Tvých 10 685 gemů' },
        ['Ověř: Shop → Subscription Privileges → Permanent Privilege Card. Pokud ji nemáš, je to nákup č. 1 (9 999 gemů): 50 gemů + úlomek hrdiny denně, +1 Quick Raid, 2× rychlost v dokončených kapitolách, +20 % na Epic a lepší totemy. Ideálně při utrácecím eventu, ale nečekej na něj měsíce.',
          'Denní minimum: 2. vstup Ancient Maze (100), Hero Duel 10gemové zápasy.',
          'Bokem 1 000 gemů na Downgrade kladiva před Tridentem.',
          'Prismastone (10× = 3 500) jen při rate-upu a Rebate. Ne: jednotlivé Obsidian truhly, Mystery Vendor, placená Super Roulette.',
          'Rezerva 7 000–10 000 gemů na utrácecí event – teď jsi přesně tam.']
      ],
      zdroj: 'Zdroj: tvůj Gemini Notebook (archero.wiki – obchod, eventy, FAQ), 8. 12. 2026. Ceny z tvého videa 7. 12.' },

    { id: 'systemy', ikona: 'x_g36', nazev: 'Mazlíčci, draci, křídla…', znamka: 'ted', plna: true,
      otazka: 'Co v mazlíčcích, dracích, křídlech, relikviích a hrdinech dá nejvíc síly?',
      kratce: 'Zdarma hned: Star Up křídel Nocturne Wings (úlomky 15/5), Evolution Verdafrost Bear (69/30), outfity za fialové kupony. Pak relikvie Somersault Cloud (55/60) a Demon King Trove (26/30), Polar Penguin King na Lv.80, Shadex k LE. Zlato po levelu 109 jen do Wukonga.',
      obrazky: [
        { obr: 's_kridla', popis: 'S Nocturne Wings 0★ Lv.54, úlomky 15/5 → Star Up hned.', kde: 'Křídla' },
        { obr: 's_pety', popis: 'Mazlíčci: Deploy Frothy Capy, Polar Penguin King, Empyrean Unicorn; Assist Ignitus Bird, Furious Blitzbeak, Verdafrost Bear.', kde: 'Pets' },
        { obr: 's_relikvie', popis: 'Relikvie: Supreme Treasure 1/7, Somersault Cloud 55/60.', kde: 'Talent → Relic' },
        { obr: 's_drak', popis: 'Draci: Magmar Statue (SS), Geogon Statue (S), Shadex (A).', kde: 'Dragon Magic' },
        { obr: 's_hero_zeus', popis: 'Zeus ★2 – na level 109 ho nezvedej.', kde: 'Hero → Zeus' },
        { obr: 's_outfit', popis: 'Šatník 13/128, kupony 151 fialových / 28 zlatých / 12 červených.', kde: 'Hero → Outfits' }
      ],
      bloky: [
        { tab: [['#', 'Krok', 'Kde', 'Cena', 'Co přinese'],
          ['1', 'Nocturne Wings → Star Up', 'Křídla', '0 (úlomky 15/5)', '★1: +20 % dmg zbraně proti nepřátelům nad 50 % HP'],
          ['2', 'Verdafrost Bear → Evolution', 'Pets', '0 (úlomky 69/30)', 'víc ATK a HP'],
          ['3', 'Outfity za kupony, hrdinové na Lv.20 / 60 a ★2', 'Hero → Outfits', '151 fialových, 28 zlatých', 'trvalé bonusy všem hrdinům'],
          ['4', 'Somersault Cloud a Demon King Trove', 'Talent → Relic', 'chybí 5 a 4 úlomky', 'Somersault Cloud: Max HP +6 %, Mob dmg +2 %'],
          ['5', 'Polar Penguin King Lv.79 → 80', 'Pets', '~700 Pet Snack + ~1 mil. zlata', 'Mob dmg +5 % všem hrdinům'],
          ['6', 'Shadex k LE', 'Dragon Magic', 'duplicitní A draci, obranné kameny', 'na LE imunita proti kolizi + crit – kryje Wukonga'],
          ['7', 'Po levelu 109 jen Wukong na 109', 'Hero → Wukong', '2,9 mil. zlata', 'staty hlavního hrdiny; Zeuse ne']] },
        { nadpis: 'Křídla' },
        ['Level Up (peří 1 098 / 600) jen po troškách, až bude zlato po Wukongovi.',
          'Support Slot: notebook píše, že u S křídel je odemčený od účtu Lv.100, kniha píše od ★4 – podívej se, jestli je volný. Pokud ano, dej tam Winter Wings a občas zkontroluj, jestli se samy neodpojily (chyba ve verzích 8.x).'],
        { nadpis: 'Mazlíčci' },
        ['Mazlíčky nejde resetovat; z Assist řady jde jen 60 % statů.',
          'Pet Awakening Core (máš 14) šetři na Frothy Capy na Epic (10 jader) nebo SS mazlíčky – ne do Furious Blitzbeak.',
          'Fiery Frog: Essence z Pet Shopu – na Lv.20 dědičný skill Flame Resistance +15 %. Thunderworm a Amethyne Turtle nech na Lv.1.'],
        { nadpis: 'Draci' },
        ['Magmar má nejlepší skill na Lv.7 – další levely (640 000 zlata) až s další kopií na PE.',
          'Dragon Crystals jen do skillů na Lv.5 a 7, nikdy výš.',
          'Geogon i Shadex berou obranné kameny (máš 277) – přednost má Shadex.'],
        { nadpis: 'Relikvie' },
        ['Relic Altar se odemkne s 5 Radiant relikvií na ★6 – posouvej Lucky Coin (5★) a 3–4★ Radiant.',
          'Goldwish Cudgel (+7) dál nežeň – pečeť chce Wukonga ★7.'],
        { nadpis: 'Hrdinové' },
        ['Zeuse na 109 nezvedej – mezi Lv.80 a 120 nedává nic všem. Ostatní hrdiny nad Lv.60 ne.',
          'Hero Assist: Zeus na úrovni 20 dává bleskový dmg +10 % všem – přímo pro Celestial set. Wukong po ★4 na úrovni 40 = Boss dmg +15 % všem.',
          '(10. 12.: ★4 hotová, teď 16/120 na ★5.) Úlomky Wukonga: Temple Torch shop 15× za 20 000 (do ~10. 12.), eventy s výběrem S úlomků, Random S-Grade Hero Shards (50 % Wukong), Permanent Privilege Card (úlomek denně). V Soulstone Shopu ani v Clan Aid nejsou.']
      ],
      zdroj: 'Zdroj: tvůj Gemini Notebook (archero.wiki – křídla, mazlíčci, draci, relikvie, hrdinové) + tvoje snímky, 8. 12. 2026.' },

    { id: 'kupony', ikona: 'x_dr_magmar', nazev: 'Kupóny a draci', znamka: 'ted', plna: true,
      plnaPozn: 'Phorenův outfit už máš (napsal jsi 8. 12.) – notebook to nevěděl, v dokumentu o účtu to chybělo. Stejně si před nákupem ověř Shari, Urasil a Bonnie. Zeus King of Gods: wiki uvádí 60 i 80 červených, cenu ověř v obchodě.',
      otazka: 'Koho dalšího vzít za kupóny na outfity, aby to dalo nejvíc statů – a jak pokračovat v dracích?',
      kratce: 'Fialové (151): Phorenův outfit už máš → Shari (40), Urasil (55/60), pak Ayana (145, ATK +60). Zlaté (28): Bonnie hned (20), pak šetřit na Rolla (70, ATK +100). Červené (12): šetřit na Zeus King of Gods. Draky nevyměňuj – první Shadex na LE, pak Magmar na PE.',
      obrazky: [
        { obr: 's_outfit', popis: 'Šatník 13/128, kupóny 151 fialových / 28 zlatých / 12 červených.', kde: 'Hero → Outfits' },
        { obr: 's_drak', popis: 'Magmar (SS) chce útočné kameny 280/400, Geogon (S) a Shadex (A) obranné.', kde: 'Dragon Magic (draci)' }
      ],
      bloky: [
        { nadpis: 'Outfity za kupóny – pořadí' },
        { tab: [['Kupóny', 'Outfit (hrdina)', 'Cena', 'Všem hrdinům'],
          ['Fialové', 'Phoren – Flame Student', '20', 'ATK +40 – Phorena už máš'],
          ['Fialové', 'Shari (název outfitu neověřen)', '40', 'Max HP +150'],
          ['Fialové', 'Urasil – 2 outfity (názvy neověřeny)', '55 / 60', 'Max HP +150 za každý'],
          ['Fialové', 'Ayana – Charming Lady', '145', 'ATK +60 (lv.80 Crit +2 %)'],
          ['Zlaté', 'Bonnie – Pirate Captain', '20', 'Max HP +250 – jde hned'],
          ['Zlaté', 'Rolla (název outfitu neověřen)', '70', 'ATK +100'],
          ['Zlaté', 'Ryan – Christmas Elf', '100', 'Weapon drop +8 %'],
          ['Zlaté', 'Taiga – Asura (název neověřen)', '200', 'ATK +1 %'],
          ['Červené', 'Zeus – King of Gods', '60 nebo 80', 'Chain Lightning +3 %'],
          ['Honor (bez kupónů)', 'Shade – Crimson Blade', '3 000 Honor', 'ATK +120']] },
        ['Před nákupem zkontroluj, že outfit ještě nemáš a že toho hrdinu vlastníš.',
          'Zlaté a červené teď nedávej do Level Up – nové outfity dají víc (Outfit Collection).',
          'Až fialové přebývají: Phoren Boxer na lv.40 (Max HP +1 % všem) nebo Shari Tribe Chief na lv.80 (Projectile Resistance +2 %).'],
        { nadpis: 'Draci' },
        ['Nikoho nevyměňuj: Magmar (SS) + Geogon (S) + Shadex (A) mají tři různé ranky, takže se nepřetahují o Dragonite.',
          '1. Shadex na LE – potřebuješ 3× stejného Shadexe na PE. Na LE odemkne Shadow Form (odolnost proti nárazu, Crit, Dodge).',
          '2. Magmar na PE – 1× Magmar Epic + 2× libovolný SS Epic. Skill má Lv.7, za zlato ho teď nezvedej.',
          '3. Geogona drž na PE. Později ho za 100 gemů resetuj (vrátí vše) a nahraď silnějším S drakem, až ho budeš mít výš.'],
        { nadpis: 'Koho „sežrat“ při Promote' },
        { tab: [['Rank', 'Klidně sežrat', 'Nechat si'],
          ['A', 'Dominus, Glacion, Noxion (až na LE → ALE)', 'Shadex, Infernox, Stormra, Jadeon'],
          ['S', 'Ferron', 'Geogon, Swordian, Necrogon'],
          ['SS', 'Starrite, Viridax', 'Magmar, Voideon']] },
        { pozor: 'Starrite nikdy nepovyšuj na PE – pak už ho Magmarovi nedáš. Názvy draků mimo tvoje tři jsou z wiki, ve hře je ověř.' }
      ],
      zdroj: 'Zdroj: tvůj Gemini Notebook (archero.wiki – outfity k 29. 11. 2026, draci), tvoje otázka 8. 12. 2026.' },

    { id: 'obchody', ikona: 'x_g25', nazev: 'Obchody teď', znamka: 'ted', plna: true,
      plnaPozn: 'Bod 4 je sporný: Bloodthirst Stone patří na Hero Altar (Ascension chce 2 000), Equipment Altar se platí scrolly. „Void Fragment (VC)“ notebook plete s Void Crystal – ve hře neověřeno. Outfit Phorena už máš.',
      otazka: 'Jaké obchody a zdroje teď řešit?',
      kratce: 'Do 10.–13. 12.: Temple Gift Tower (S zbraň 32 000 pochodní, jinak Random S-Grade Empyrium Shard 8 400) a Hunt Shop (klíče). Týdně: Clan Shop (Stardust Scepter ×5), Honor Shop (vajíčko zdarma, Shade outfit 3 000), Soulstone Shop (shard zdarma, Random Hero Shards). Zlato šetři na Wukonga na 109.',
      obrazky: [
        { obr: 's_torch_shop', popis: 'Temple Torch shop: S zbraň za 32 000 pochodní (máš 12 440, do ~10. 12.).', kde: 'Events → Temple Gift Tower → obchod' },
        { obr: 's_hunt_shop', popis: 'Hunt Shop: klíče 4 000, SS úlomek 20 000.', kde: 'Events → Hunt Bounty → Hunt Shop' },
        { obr: 's_clan_shop', popis: 'Clan Shop týdně: Random SS-Grade Empyrium Shard 5 000, Stardust Scepter Shard ×5 5 000.', kde: 'Clan → Clan Shop' }
      ],
      bloky: [
        { nadpis: 'Končí tento týden' },
        { tab: [['Obchod (konec)', 'Máš', 'Co vzít'],
          ['Temple Gift Tower (~10. 12.)', '12 440 Temple Torch, 969 Apple Coin', 'S zbraň 32 000 nebo Wukong ×15 za 20 000; když nedosáhneš, Random S-Grade Empyrium Shard 8 400. Za Apple Coin Hook.'],
          ['Hunt Bounty (~13. 12.)', '45 510 Hunt coin', 'Klíče (Prismastone), případně SS úlomek ×5 za 20 000. Huntsoul Stones utrácej v talentech eventu.'],
          ['Balíčky za Kč (9.–12. 12.)', '–', 'Jen když chceš: Melinda\'s Empyrium Power 499 Kč, Return Pass 129 Kč. Growth Fund až při Purchase Rewards.']] },
        { nadpis: 'Každý týden' },
        ['Clan Shop: Stardust Scepter Shard ×5 (5 000), Random SS-Grade Empyrium Shard (5 000), pak klíče; měsíčně Random Perfect Epic Equipment (20 000).',
          'Honor Shop: vajíčko zdarma, jednou Shade – Crimson Blade (3 000, ATK +120 všem), kupóny na outfity.',
          'Soulstone Shop: shard zdarma a 30× Random Hero Shards; materiály tu nekupuj.',
          'Pet Shop: shard zdarma, šetři na Pet Awakening Core. Cargo Ship: denně položka za reklamu.'],
        { nadpis: 'Zdroje' },
        ['Zlato (10,5 mil.) šetři na Wukonga na 109 (2,9 mil.); prsteny a spirity už nelevluj.',
          'Gemy: rezerva 5–10 tisíc, z toho 1 000 na Downgrade kladiva před Tridentem.',
          'Void Crystal a Soulsmith Essence jen na Trident.',
          'Nocturne Wings: Star Up (15/5 úlomků) jde hned a nic nestojí.']
      ],
      zdroj: 'Zdroj: tvůj Gemini Notebook (archero.wiki – obchody, eventy), 8. 12. 2026. Stav měn z tvého videa 7. 12.' },

    { id: 'drahokamy', ikona: 'x_g47', nazev: 'Drahokamy', znamka: 'ted',
      otazka: 'Mám dobře projité jewely – co je jaký kámen a level a co mám?',
      obrazky: [
        { obr: 's_jewel_levely', popis: 'Tvar kamene podle levelu (barva = druh): Lv1 malý úlomek · Lv2 kulatý · Lv3 trojúhelník · Lv4 kosočtverec · Lv5 pětiúhelník · Lv6 šestiúhelník · Lv7 sedmiúhelník · Lv8 obdélník · Lv9 osmiúhelník · Lv10 srdce · Lv11 diamant · Lv12 čtyřcípá hvězda · Lv13 šesticípá hvězda.', kde: 'Výbava → kus → Jewel; batoh → Jewel' }
      ],
      kratce: 'Ze zásoby jde dorovnat Lv16 u knihy (ATK +5 %), zbroje (Dmg res +5 %), prstenu 1 (Attack Speed +5 %) a náramku (ATK +350); ostatní na Lv8 – rozpis níže. Známe jen zbraň (součet Lv.28 = 4× Lv7: 2 Kunzite, 2 Tourmaline) a zásobu v batohu. Co je v ostatních 8 kusech, nevíme – natoč je. Zásoba stačí jen na dorovnání součtu Lv.16, ne na Lv.28 (ze zásoby nejde poskládat ani jeden Lv7). Dřívější rada „Lv.28 skoro zdarma“ byla chyba.',
      bloky: [
        { nadpis: 'Barva → kámen → co dává' },
        { tab: [['Kámen (barva)', 'Dává', 'Na Lv7'],
          ['Ruby (červený)', 'ATK + Boss dmg', '280 / 140'],
          ['Kunzite (růžový)', 'ATK + Mob dmg', '280 / 140'],
          ['Tourmaline (zeleno-červený)', 'ATK + Elite dmg + Ranged %', '350 / 240 / 1 %'],
          ['Emerald (zelený)', 'Max HP + HP Drop %', '1 120 / 5 %'],
          ['Lapis Lazuli (modrý)', 'Max HP + Heart recovery', '1 120 / 230'],
          ['Turquoise (tyrkysový)', 'Max HP + Max MP', '1 250 / 35'],
          ['Dragonblood (červeno-modrý)', 'Max HP + Dmg to Hero % + Max HP %', '1 700 / 1 % / 0,5 %'],
          ['Topaz (oranžový)', 'Projectile res + Crit dmg %', '155 / 4 %'],
          ['Amber (oranžovočervený)', 'Front res + Elemental dmg %', '140 / 4 %'],
          ['Amethyst (fialový)', 'Collision res + MP při zásahu %', '175 / 4 %']] },
        ['Ruby, Kunzite, Tourmaline = útok; Emerald, Lapis, Turquoise, Dragonblood = HP; Topaz, Amber, Amethyst = obrana. Hodnoty pro Lv5 a Lv10 jsou v Knize znalostí (Claude) – Lv10 je zhruba dvojnásobek Lv7.'],
        ['Do kusu jdou jen některé řady: zbraň útok · zbroj HP · prsteny obrana · Spirit 1 útok, Spirit 2 HP · náramek HP + obrana · medailon útok + obrana · kniha útok + HP.',
          'Level poznáš i podle tvaru: Lv1 malý úlomek · Lv2 kulatý · Lv3 trojúhelník · Lv4 kosočtverec · Lv5 pětiúhelník · Lv6 šestiúhelník · Lv7 sedmiúhelník · Lv8 obdélník · Lv9 osmiúhelník · Lv10 srdce · Lv11 diamant · Lv12 čtyřcípá hvězda · Lv13 šesticípá hvězda. Barva říká druh, tvar level.',
          'Slučování: do Lv6 po 3 stejných, od Lv7 po 2. Lv5 = 81 kusů Lv1, Lv6 = 243, Lv7 = 486. Součet slotu = součet levelů 4 kamenů: Lv16 = 4× Lv4, Lv28 = 4× Lv7.'],
        { nadpis: 'Co máš' },
        { tab: [['Kámen', 'Zásoba (Lv1/2/3/4/5)', 'Přepočet na Lv1'],
          ['Ruby', '1/1/2/1/1', '130'], ['Kunzite', '2/1/2/–/2', '185'], ['Tourmaline', '2/1/–/1/1', '113'], ['Emerald', '1/–/2/2/1', '154'],
          ['Lapis Lazuli', '2/–/2/1/1', '128'], ['Turquoise', '2/1/–/1/–', '32'], ['Dragonblood', '–/–/–/1/–', '27'], ['Topaz', '–/2/–/–/2', '168'],
          ['Amber', '–/–/–/2/–', '54'], ['Amethyst', '1/–/–/–/1', '82']] },
        ['Zbraň (Celestial Might): součet Lv.28 – Attack +1 378, Damage to Mobs +285, Elite +495, Ranged +2 %. Bonus Lv.28 zbraně: nepřítel nad 75 % HP dostává o 50 % víc poškození.',
          'Ostatních 8 kusů: nevíme. Na jeden Lv7 je potřeba 486 kusů Lv1 jednoho druhu – nejvíc máš Kunzite (185).'],
        { nadpis: 'Bonusy, které stojí za to' },
        { tab: [['Kus', 'Lv16 (4× Lv4)', 'Lv28 (4× Lv7)'],
          ['Kniha', 'ATK +5 %', 'Max HP +10 %'],
          ['Zbroj', 'Damage resistance +5 %', 'po zásahu krátce ATK +20 %'],
          ['Prsten 1', 'Attack Speed +5 %', 'při plném HP Attack Speed +20 %'],
          ['Prsten 2', 'Battle XP +10 %', 'pod 25 % HP Damage resistance +10 %'],
          ['Náramek', 'ATK +350', 'ATK po critu'],
          ['Medailon', 'Max HP +1 500', 'zásah oslabí střely nepřátel'],
          ['Zbraň (máš)', 'ATK +5 %', 'nepřítel nad 75 % HP dostává +50 % dmg']] },
        { nadpis: 'Nejlepší rozložení z toho, co máš' },
        ['Počítáno ze zásoby v batohu (7. 12.) – za předpokladu, že ostatní kusy jsou prázdné nebo slabší. Slučuj jen když jsou všechny 4 sloty plné: sloučení součet sníží (3× Lv4 = 12 → 1× Lv5 = 5).'],
        { tab: [['Kus', 'Kameny (level)', 'Součet → bonus'],
          ['Zbraň', 'nechat (4× Lv7)', '28 · +50 % dmg nad 75 % HP'],
          ['Kniha', 'Kunzite 5, Kunzite 5, Ruby 5, Tourmaline 5', '20 → Lv16 · ATK +5 %'],
          ['Zbroj', 'Emerald 5, Lapis 5, Emerald 4, Lapis 3', '17 → Lv16 · Dmg res +5 %'],
          ['Prsten 1', 'Topaz 5, Topaz 5, Amethyst 5, Amber 4', '19 → Lv16 · Attack Speed +5 %'],
          ['Náramek', 'Lapis 4, Dragonblood 4, Turquoise 4, Emerald 4', '16 → Lv16 · ATK +350 (+80, HP +400)'],
          ['Medailon', 'Ruby 4, Tourmaline 4, Ruby 3, Kunzite 3', '14 → Lv8 · Heart +10 %, HP Drop +5 %'],
          ['Prsten 2', 'Amber 4, Topaz 2, Topaz 2, Amethyst 1', '9 → Lv8 · Projectile res +3 %, HP Drop +5 %'],
          ['Spirit 1', 'Kunzite 3, Ruby 2, Kunzite 2, Tourmaline 2', '9 → Lv8 · coiny +5 %'],
          ['Spirit 2', 'Emerald 3, Emerald 3, Lapis 3, Turquoise 2', '11 → Lv8 · dmg spiritů, coiny']] },
        ['Zbude 10 kamenů Lv1 (Ruby, 2× Kunzite, 2× Tourmaline, Emerald, 2× Lapis, 2× Turquoise) – nech je, sloučíš, až budou 3 stejné.',
          'Když hra kámen do kusu nepustí (řada útok / HP / obrana), prohoď ho se stejně velkým kamenem z jiného kusu.'],
        { nadpis: 'Co dál' },
        ['1. Natoč Jewel u ostatních 8 kusů (Výbava → kus → Jewel) – co už v nich je, přičtu a plán upřesním.',
          '2. Medailon na Lv16: stačí jeden útočný nebo obranný Lv5 místo Lv3 (Estate Shop: Random Lv.5 Jewel 3 000 Estate coin, druh náhodný).',
          '3. Na Lv28 (kniha Max HP +10 %, zbroj po zásahu ATK +20 %) je potřeba 4× Lv7 na kus: Clan Shop Random Lv.7 Jewel (45 000 CP měsíčně), Mystery Mine (Út, Čt, So), Celestite Chest (Lv4/5 za 6 otevření).',
          '4. Rozložení si vyfoť – „Opravit“ v nastavení nebo chyba hry umí sundat všech 36 kamenů naráz.'],
        { pozor: 'Oprava: dřívější rada (i z notebooku) „Lv.28 u zbroje, náramku, knihy a medailonu skoro zdarma z batohu“ neplatila – po přepočtu na Lv1 zásoba nestačí ani na jeden Lv7.' }
      ],
      zdroj: 'Zdroj: archero.wiki – 装備/宝石 (druhy, hodnoty podle levelu, bonusy slotů, slučování), barvy podle ikon wiki; tvoje video 7. 12. 2026 (zbraň, zásoba po slučování). 8. 12. 2026.' },

    { id: 'hrdinove', ikona: 'x_g12', nazev: 'Hrdinové – jak dál', znamka: 'ted',
      otazka: 'Jak mám s hrdiny pokračovat, aby to dalo co nejvíc statů Wukongovi?',
      kratce: 'Zlato a safíry do ostatních hrdinů už ne – buffy všem z Lv60 máš u všech 29, další až Lv120. Staty teď přinesou: (1) každý hrdina na ★2 (buff všem), (2) Hero Assist u Wukonga: Ryan + Shade + Gugu, (3) Wukong na ★4, (4) Bravery Lv20/40 u hrdinů s procentními buffy všem. Úlomky na ★5 nikomu.',
      obrazky: [
        { obr: 's_hrdinove_1', popis: 'Seznam hrdinů 1/4: Atreus 60, Zeus 108, Wukong 108, Urasil 60, Phoren 60, Taranis 60, Helix 90, Meowgik 90. Zelené tlačítko Hero Assist je u Wukonga nahoře.', kde: 'Hero (seznam dole)' },
        { obr: 's_hrdinove_2', popis: 'Seznam 2/4: Shari 90, Ayana 90, Bobo 74, Onir 80, Rolla 60, Bonnie 80, Sylvan 60, Shade 80.', kde: 'Hero' },
        { obr: 's_hrdinove_3', popis: 'Seznam 3/4: Ophelia 60, Ryan 80, Lina 60, Aquea 60, Shingen 60, Gugu 80, Iris 60, Blazo 80.', kde: 'Hero' },
        { obr: 's_hrdinove_4', popis: 'Seznam 4/4: Melinda 61, Elaine 60, Taiga 78, Dragon Girl 60, Raidara 63; šedé = nemáš: King Arthur, Athena, Stella.', kde: 'Hero' }
      ],
      bloky: [
        { nadpis: 'Co dávají staty a co ne' },
        { tab: [['Co', 'Tvůj stav', 'Co z toho'],
          ['Level hrdiny 20 / 60', 'všech 29 na Lv60+', 'buffy všem máš – hotovo'],
          ['Level 120 / 160', 'účet 108', 'až po úrovni účtu 120; ~96 mil. zlata na hrdinu'],
          ['Level 61–108 ostatních', '–', 'jen vlastní staty hrdiny, Wukongovi nic → zlato ne'],
          ['★2 každého hrdiny', 'neznámé (natoč)', 'buff všem + hrdina může pomáhat; 30 úlomků a 900 chipů (S: 50 a 1 350)'],
          ['Hero Assist u Wukonga', '3 sloty otevřené (Lv108 ★3)', 'pomocník předá 15–20 % svých Bravery statů + helper efekt'],
          ['Bravery Lv20 / Lv40', 'neznámé', 'buff všem; Lv20 = 60 úlomků + 30 Trialstones + ★3, Lv40 = 260 úlomků + 180 Trialstones + ★4'],
          ['★5', '–', 'jen Spirit – wiki: zbytečné, chipy šetři'],
          ['★7 / ★8', '–', 'velké buffy všem, ale 950–1 550 úlomků – teď ne']] },
        { nadpis: 'Pomocníci pro Wukonga (Hero Assist)' },
        ['Wiki doporučuje Ryan + Shade + Gugu – všechny tři máš na Lv80. Ryan (Max MP +10 %, pak HP Drops +15 %) a Shade (Dark Touch +15 %, pak HP → MP +15 %) hlídají MP na draky, Gugu zkracuje cooldown Dragon Magic o 7 %.',
          'Gugu lze později vyměnit za Bobo (Magic Strength +8 %) nebo Atreuse (Battle XP +15 %, pak Attack Speed +7 %), až budeš mít zkrácení cooldownu z dračího totemu.',
          'Zeus taky může Wukongovi pomáhat: na Bravery Lv60 dává Max HP +15 % – ale Lv60 je drahé.',
          'Phoren Wukongovi pomáhat nemůže. Výměna pomocníků je zdarma, kdykoli.'],
        { nadpis: 'Pořadí kroků' },
        ['1. Ve hře zkontroluj: hvězdy ★ u všech 29 hrdinů a v Hero Assist u Wukonga, koho tam máš a na jakém Bravery Levelu. Pošli snímky – doplním.',
          '2. Do Hero Assist dej Ryana, Shadea a Gugu (pokud tam nejsou).',
          '3. Každého hrdinu, který je pod ★2, dotáhni na ★2 – nejlevnější buff všem.',
          '4. Wukong ★4 hotový (10. 12.), na ★5 chybí 104 úlomků (16/120) + 300 000 zlata. Úlomky Wukonga z eventů (Temple Gift Tower ×15 za 20 000 pochodní, S výběrové truhly).',
          '5. Pak Bravery Lv20/40 u hrdinů s procentními buffy všem: Helix (Boss Damage +5 %), Meowgik (Mob Damage +5 %), Ayana (Elite Damage +5 %), Aquea a Bonnie (Attack +5 % / +4 %), Rolla a Sylvan (Max HP +4 % / +5 %), Gugu (Max HP +8 % až na Lv100).',
          '6. Zlato jen do Wukonga na 109 (2,9 mil.) a do talentů. Ostatní hrdiny nelevluj.'],
        { pozor: 'Moje poznámka: základní ATK hrdiny je malá (Wukong 5 918 z tvých 228 549), takže i pomocník předá jen pár set ATK. Víc dají procentní buffy všem (★2, Bravery Lv40) a helper efekty než samotné staty pomocníků.' }
      ],
      zdroj: 'Zdroj: archero.wiki (Heroes – Hero Assist, seznam pomocníků, buffy Bravery; stránka Wukong – doporučení pomocníků) + tvůj Gemini Notebook, 8. 12. 2026. Seznam hrdinů z tvých 4 snímků 8. 12.' },

    { id: 'crystal', ikona: 'x_g54', nazev: 'Guard the Crystal', znamka: 'ok', plna: true,
      plnaPozn: 'Anglické názvy věží a pastí jsem na webu nenašel (jen videa bez textu) – jsou japonsky s překladem. Pošli snímek nabídky „+“ ve hře a doplním je.',
      otazka: 'Jak hrát Guard the Crystal, jaké věže a kolik do toho dát gemů?',
      kratce: 'Tower defense: 2 vstupy denně za 5 energie (+1 za 100 gemů), body se mažou v pondělí, cíl 3 600 bodů. Ber rotující čepele + bažinnou past + dělovou věž. Hrdina Zeus, zbraň Celestial Might, mazlíček Frothy Capy. Gemy jen na 3. vstup, když by utekl milník – revive ani balíčky ne.',
      obrazky: [ { obr: 's_eventy', popis: 'Denní a dočasné eventy.', kde: 'Events (terč vpravo dole)' } ],
      bloky: [
        { nadpis: 'Jak to funguje' },
        ['2 pokusy denně po 5 energii, 3. za 100 gemů. Body (1 za nepřítele) se resetují každé pondělí – odměny vyber v neděli.',
          'Mapy na 10 nebo 15 vln (15 vln = přes 300 bodů). Prohra = krystal na 0 nebo smrt hrdiny (1 oživení).',
          'Modré kameny za zabití (1 mob, 20 boss) se sbírají samy, mince (XP hrdiny) ručně. Po startu „+“ → vybereš 3 druhy věží/pastí na celou hru.',
          'Věž jde 3× vylepšit (max Lv.4) a pokaždé vybíráš skill. Věže blokují nepřátele i jejich střely, tvoje střely projdou. Nesmí stát vedle sebe; pasti bez limitu.'],
        { nadpis: 'Věže a pasti (název ve hře neověřen)' },
        { tab: [['Wiki (JP) – překlad', 'Cena', 'Kdy'],
          ['回転刃タワー – rotující čepele', '30 (+30/40/50)', 'hlavní věž; bez 1. upgradu slabá – skill ledový meč'],
          ['タレット – dělová věžička', '50', 'nejlepší start na těžkých mapách, pálí přes zdi; meteory'],
          ['斧タワー – sekerová věž', '40', '3× dmg do velkých a bossů, s bažinou'],
          ['アロータワー – šípová věž', '30', 'levná, dlouhý dosah'],
          ['ギアタワー – ozubená kola', '50', 'dlouhé rovné chodby'],
          ['テレポートタワー – teleport', '30', 'vrací moby na start (ne bossy), ~5 kusů zablokuje cestu'],
          ['トーテムタワー – totem', '20', 'přitáhne moby; nikdy přímo před krystal'],
          ['ファイヤー / ストーン / 地雷 / 電磁タワー', '40', 'oheň, valící kámen, miny, řetězové blesky – doplňky'],
          ['沼トラップ – bažinná past', '15', 'nejlepší past, zpomaluje'],
          ['電磁 / 毒霧 / スパイク トラップ', '20', 'omráčení / jed (řídce) / bodce – bodce nebrat']] },
        { nadpis: 'Postup' },
        ['Výběr: rotující čepele + bažinná past + dělová věž (rovné chodby → ozubená kola, druhá cesta → teleporty).',
          'Na těžké mapě nejdřív bažina + dělová/sekerová/šípová věž, až pak čepele a hned upgrade.',
          'Věže šachovnicí, mezery bažinou; schovávej se za věže.',
          'Trik: na 15vlnové mapě se v 15. vlně nech zabít – mapa ti zůstane na další vstup.',
          'Skilly hrdiny: elementární (Elemental Upgrade, Elemental Burst) první.'],
        { tab: [['Slot', 'Z tvého účtu'],
          ['Hrdina', 'Zeus (nebo Taranis, Wukong)'], ['Zbraň', 'Celestial Might'], ['Mazlíček', 'Frothy Capy'], ['Draci', 'Magmar, Geogon, Shadex']] },
        { nadpis: 'Odměny a gemy' },
        ['Medaile: 3 sezóny s 3 000+ bodů = Attack +120, s 4 000+ = Attack +400 (trvale).',
          'V obchodu eventu ber: úlomky Empyrium → S úlomky hrdinů (Wukong ★5) → klíče → Bloodthirst Stone a Winged Breath.',
          'Gemy: 3. vstup za 100 jen když by v pondělí utekl milník 3 600. Revive za gemy ne (reklama / Free Revive z Clan Shopu). Balíčky ne.'],
        { pozor: 'Restart aplikace uprostřed hry vrátí vlnu a podle wiki může srazit útok. Totem nikdy přímo před krystal.' }
      ],
      zdroj: 'Zdroj: tvůj Gemini Notebook (archero.wiki: タワーディフェンス, デイリーイベント), 10. 12. 2026.' },

    { id: 'eventy', ikona: 'x_g29', nazev: 'Eventy a gemy', znamka: 'ted', plna: true,
      plnaPozn: 'Evil Dungeon: tady priorita 3 (dokup se nevyplatí), v Denní rutině ho notebook radí hrát za energii kvůli Bloodthirst Stone – obojí platí: hrát zdarma, gemy ne. Sky Castle a Thunderdome wiki nezná.',
      otazka: 'Kolik gemů dávat do kterého eventu a co se vyplatí?',
      kratce: 'Stálé výdaje jen ~400 gemů týdně (2. vstup Ancient Maze), do levelu 109 navíc dokupy Up-close Dangers. Příjem ~1 300–1 700 týdně. Rezervu nad 10 000 drž na velké eventy: Legendary Challenge, Demon King Clash, Age of Voyages a Empyrium Trial (prázdné Empyrium = největší přínos).',
      obrazky: [ { obr: 's_eventy', popis: 'Eventy ve hře.', kde: 'Events (terč vpravo dole)' } ],
      bloky: [
        { tab: [['Event', 'Gemy týdně', 'Priorita', 'Proč'],
          ['Ancient Maze', '400 (4× 2. vstup)', '1', 'Wukong ★5, Hero Assist, Hero Altar'],
          ['Hero Duo', '0 (zisk 300–400)', '1', '0 energie, gemy, Honor Stones'],
          ['Expedition', '0', '1', 'pod 10 lahviček před resetem'],
          ['Empyrium Trial (když běží)', '0–600 (1. dokup 200)', '1', 'prázdné Empyrium = největší přínos'],
          ['Legendary Challenge (když běží)', '300–700', '1', 'trvalé medaile, Challenge Shop'],
          ['Demon King Clash (když běží)', '300–700', '1', 'S/SS křídla, outfity, Empyrium'],
          ['Age of Voyages (když běží)', '280–560', '1', 'vrací víc gemů zpět'],
          ['Up-close Dangers', '0–400', '1 → 2', 'dokupy jen do levelu 109, pak 0'],
          ['Flying Bullets', '0–200', '2', 'max 1. dokup 50'],
          ['Mystery Mine', '0', '2', 'dokupy ne'],
          ['Monster Arena, Monster Treasure', '0', '2', 'jen zdarma, Clan Points'],
          ['Hero\'s Trial', '0 (max 200)', '2', 'jen těsný milník'],
          ['Backpack Battle, Top Battle', '0–200', '2', 'jen jistá S odměna'],
          ['Guard the Crystal', '0–100', '2', '3. vstup jen kvůli milníku'],
          ['Hero Duel', '0', '3', 'za energii na úkoly; 30/60 gemů ne'],
          ['Evil Dungeon', '0', '3', 'hrát za energii, dokup 150 ne'],
          ['Infinite Challenge', '0', '3', 'po dobrém skóre už ne'],
          ['Fortress Frontline', '0', '3', 'LE totemy padají v kapitolách'],
          ['Fishing Fiesta, Ancient Cave, Hunt Bounty, Gift Tower, rulety', '0', '2–3', 'nikdy naslepo do náhody, jen dorovnat milník']] },
        { pozor: 'Revive za gemy a balíčky v eventech skoro nikdy. Výjimka: dokupy vstupů u velkých eventů (LC, Demon King Clash, Age of Voyages), kde se gemy vrací v odměnách.' },
        ['Celá karta ke každému eventu (cena, co padá, gemy, hrdina, nejčastější chyba) je v „Celá odpověď“.']
      ],
      zdroj: 'Zdroj: tvůj Gemini Notebook (archero.wiki + stav účtu 10. 12. 2026). Ceny podle wiki – ve hře se můžou lišit.' },

    { id: 'nazvy', ikona: 'x_g57', nazev: 'Názvy ve hře', znamka: 'ok',
      otazka: 'Jak se věci jmenují v anglické hře – a jak jinde?',
      kratce: 'Wiki je japonská a starší přehledy tady překládaly názvy po svém. Tabulka ukazuje, jak se to jmenuje v anglické hře (ověřeno z tvých snímků a videa), a co se ve hře zatím neukázalo.',
      obrazky: [
        { obr: 's_cudgel', popis: 'Goldwish Cudgel – ve hře takhle, ne „Ruyi“.', kde: 'Talent → Relic → Supreme Treasure' },
        { obr: 's_drak', popis: 'Draci se jmenují Magmar, Geogon a Shadex Statue.', kde: 'Dragon Magic' },
        { obr: 's_pety', popis: 'Mazlíčci s anglickými názvy ze hry.', kde: 'Pets' }
      ],
      bloky: [
        { tab: [['Ve hře', 'Dřív tady / na wiki', 'Co to je'],
          ['Goldwish Cudgel', 'Ruyi, Ruyi Jingu Bang', 'Wukongova hůl a relikvie Supreme Treasure'],
          ['Stardust Scepter', 'Star Scepter', 'A Empyrium'],
          ['Magmar / Geogon / Shadex', 'Magma / Rock / Shadow drak', 'tvoji draci SS / S / A'],
          ['Frothy Capy', 'Bath Capybara', 'S mazlíček'],
          ['Fiery Frog', 'Flame Frog', 'A mazlíček'],
          ['Amethyne Turtle', 'Amethyst Turtle', 'mazlíček'],
          ['Verdafrost Bear, Furious Blitzbeak, Ignitus Bird', 'Frost Bear, Thunder Hawk, Blast Bird', 'S mazlíčci'],
          ['Supreme Treasure', 'Treasure', 'nejvyšší relikvie (SSS)'],
          ['Zeus Belt, Sword in Stone', "Zeus's Belt, Sword in the Stone", 'relikvie'],
          ['Bloodthirst Stone', 'Bloodthirsty Stone', 'červený kámen na oltáře (relikvie Bloodthirsty Grail se píše s y)'],
          ['Up-close Dangers', 'Up-Close Danger', 'denní event na zlato'],
          ['Hero Patrol', 'Patrol', 'pasivní odměny (Patrol je i talent)'],
          ['Spirit', 'mazlíček-medailon', 'slot Laser Bat a Bone Warrior'],
          ['Crit Chance', 'Crit rate', 'stat'],
          ['Projectile Resistance', 'bullet res', 'stat'],
          ['Pet Awakening Core', 'Awakening Core', 'materiál mazlíčků'],
          ['Golden Eyes', 'Fiery Eyes', 'Wukongův outfit'],
          ['Permanent Privilege Card', 'Gem Privilege Card', 'karta za 9 999 gemů'],
          ['Return Pass / Return Supreme Pass', 'Returnee Pass', 'pass se 100 % návratem (Returnee Pack je jiný balík)'],
          ['Ascension', 'Breakthrough', 'průlom oltáře']] },
        { nadpis: 'Spirity a jejich Core glyfy (wiki JP → hra EN, 10. 12.)' },
        { tab: [['Ve hře (EN)', 'Japonská wiki', 'Co dělá'],
          ['Elf · Scythe Mage · Living Bomb', 'エルフ · 大鎌の魔法使い · ゾンビボム', 'spirity'],
          ['Laser Bat · Flaming Ghost · Noisy Owl · Bone Warrior', 'レーザーコウモリ · 炎のゴースト · うるさいフクロウ · 骸骨の戦士', 'spirity (Flaming, ne „Flame“ Ghost)'],
          ['S Assist - Attack Upgrade', 'サポート・攻撃強化', 'crit spiritu → šance +12 % ATK hrdiny – nejlepší, na Bone Warrior'],
          ['S Assist - Create Weakness', 'サポート・弱点作り', 'zásah spiritu → nepřítel oslaben – na Laser Bat'],
          ['S Crit - Attack Speed Command', 'クリティカル・攻撃速度指令', 'crit hrdiny → rychlejší spirit'],
          ['A Crit - Attack Command', 'クリティカル・攻撃指令', 'crit spiritu → ATK spiritu +16 %'],
          ['A Reborn - Attack Command', '復活・攻撃指令', 'po oživení ATK spiritu +12 % (ikona svatozáře)'],
          ['A Desolation - Attack Command', '絶境・攻撃指令', 'HP pod 15 % → ATK spiritu +22 %'],
          ['A Evolution - Attack', '進化・攻撃', 'za každý skill spiritu +3 % ATK spiritu']] },
        ['Core glyf = „Kategorie - Efekt“. Kategorie: 絶境 Desolation, 同調 Sync, 殺戮 Slaughter, 移動 Movement, 完全な状態 Max State, 復活 Reborn, リカバー Revival, 先攻 First Strike, 準備完了 Prepared, 究極 Ultimate, 傷跡 Agony, 攻撃 Strike, 機敏 Agility, クリティカル Crit, サポート Assist, 進化 Evolution. Celý slovník všech slotů je v notebooku (zdroj „Slovník: glyfy a spirity“).'],
        { nadpis: 'Ve hře zatím neověřeno' },
        ['Celestial Band, Bracer a Talisman potvrzuje anglický tier list. Celestial Warplate (možná „Celestial Plate“), Dragon\'s Ring a Bone Warrior jsou z popisků ikon – kus se ve videu nerozklikl. Až ho otevřeš, pošli snímek a opravím to.',
          'Bez anglického názvu ze hry: Soulsmith Essence (ruda Divine Arms), Crystal Sand (Empyrium), peří na křídla, Void Crystal, Flawless Divinite.',
          'Hrdina „Tiger“ (outfit Asura) v anglickém seznamu hrdinů není – jmenuje se jinak.']
      ],
      zdroj: 'Zdroj: kontrola názvů proti přepisům tvého videa a snímků (7. 12.), 8. 12. 2026.' }
  ],

  utraceni: {
    titul: 'Prismastone kvůli Tridentu? Ne.',
    shrnuti: [
      'Trident chce 2× S Mythic zbraň + 2 500 rudy. První je tvoje kladivo (po Downgrade na M), na druhou máš v batohu S Might a S kopí v LE – chybí 4 S Epic zbraně.',
      'Prismastone: 400 gemů / 3 500 za 10, S zbraň padá asi s 0,5 % na otevření i s rate-upem → ~70 000 gemů na jednu S zbraň, ~280 000 gemů na 4 chybějící. Za 5 000 Kč vypadne průměrně 0,3–0,5 S zbraně. Japonská wiki: Trident je „hračka pro ty, kdo hru dohráli“.',
      'Za 5 000 Kč dostaneš mnohem víc z balíčků s velkým násobkem, které ti teď hra nabízí – a gemy pak dáš do eventů.'
    ],
    varianty: [
      { nazev: 'Zdarma (0 Kč)', znamka: 'ok', cena: '0 Kč', body: [
        'Denně: Supply Pack zdarma, Hero Patrol, modlitba u oltáře, Maze 2× (druhý vstup za gemy), Up-close Dangers, Expedition, Hero Duel.',
        'Týdně: Soulstone Shop, Honor Shop (Void Crystal), Clan Shop (Stardust Scepter, SS Empyrium úlomek), Obsidian a Celestite truhla zdarma. Měsíčně Clan Shop: Sunfire Crystal.',
        'Gemy jen na energii 60/80/100 a extra vstupy; zbytek do rezervy 5–10 tisíc na eventy.',
        'Habby Store: denní dárky zdarma a body; gift kódy na h5-archero.habby.com.',
        'Value Sub má 3 dny zdarma – vyzkoušet, případně zrušit v App Store.'] },
      { nazev: 'Minimum měsíčně (~79 Kč)', znamka: 'ano', cena: '79 Kč / měsíc', body: [
        'Jen Value Sub: 50 gemů denně (nabídka ve hře ukazuje 57) = ~1 500 gemů měsíčně, +3 Quick Raid, +30 % líhnutí, +50 % Wish.',
        'Nejlepší poměr ze všeho – wiki „skoro 5× lepší než nákup gemů“, Reddit shodně „subscriptions first“.',
        'Kupovat přes Habby Store (levnější + body).'] },
      { nazev: 'Low pay (~340–600 Kč měsíčně)', znamka: 'ano', cena: '79 + 2× 129 Kč (+ Advanced)', body: [
        'Value Sub 79 Kč + BattlePass 129 Kč každou sezónu (13 dní ≈ 2× za měsíc).',
        'Kdo chce víc: Advanced BattlePass 499 Kč místo běžného – jen na začátku sezóny, bonusy platí jen v ní.',
        'Volitelně Week Pack → Elite Pack 49 Kč (200 gemů, 2 fialové krabice úlomků, Dragon Chest klíč, 50 dračích magických kamenů) – nejlevnější rozumný týdenní balík.',
        'Japonská wiki: předplatné brát cíleně v měsíci, kdy běží Charge Campaign (útrata se započítá do odměn).'] },
      { nazev: 'Jednorázově – na co čekat', znamka: 'mozna', cena: 'když se objeví', body: [
        'Growth Fund (záleží jen na levelu – kupovat dřív, než levely nasbíráš): ~15–20x.',
        'Value Explorer packy (10x, gemy + SS předmět + zlato) – každý jen jednou.',
        'Hrdinské „1300 %“ balíčky odměn za kapitoly (Melinda, Wukong Wings) – pro tebe hned celé, protože máš 83.',
        'Return Pass / Return Supreme Pass se 100 % návratem (Returnee Pack je jiný balík, bez vrácení).',
        'Ne: samotné gemy, Daily Pack, Chapter packy (6x), kupony.'] },
      { nazev: 'Gemy – na které eventy šetřit', znamka: 'ok', cena: 'rezerva 5–10 tis.', body: [
        'Gem spending event (bývá kolem Vánoc a výročí) – velké nákupy (Permanent Privilege Card 9 999) a milníky 2 000 / 3 500.',
        'Prismastone Chest Rebate – jediný čas na Prismastone klíče.',
        'Dragon rate-up – 180–200 otevření = jistý vybraný drak.',
        'Výročí v červnu – největší akce roku, šetřit na ni.',
        'Mimo eventy gemy jen na energii a vstupy (viz záložka Gemy a eventy).'] }
    ],
    plan: [
      { co: 'Favored Growth Fund 699 Kč', cena: '699 Kč', proc: 'Hned 14 500 gemů + 20 Prismastone klíčů + 25 Void Crystal (VC), s levely 109–111 další. ~20 gemů/Kč – 4× lepší než obchod s gemy.' },
      { co: 'Favored Growth Fund 249 Kč', cena: '249 Kč', proc: 'Hned 5 900 gemů + 25 Void Crystal (VC). Jdou koupit oba fondy naráz.' },
      { co: 'Return Pass + Return Supreme Pass', cena: '129 + 499 Kč', proc: '„100 % Return“ – cenu dostaneš zpět ve Stellarite (platidlo na placený obsah) + odměny passu. Končí ~10. 12.' },
      { co: "Melinda's Empyrium Power", cena: '499 Kč', proc: '20 S + 30 A úlomků Empyria, 4 000 gemů, 8 000 krystalů. Kapitoly 39–47 máš → vybereš hned. Končí ~9. 12.' },
      { co: "Wukong's Winged Blessing", cena: '999 Kč', proc: '~40 S a ~80 A úlomků křídel, 7 000 gemů, 7 000 peří, 1 mil. zlata. Kapitoly 42–50 máš. Končí ~12. 12.' },
      { co: 'Value Sub 3 měsíce', cena: '3 × 79 Kč', proc: '50 gemů denně, +3 Quick Raid, +30 % líhnutí. Nejlepší poměr podle wiki i Redditu.' },
      { co: 'Advanced BattlePass na začátku sezóny', cena: '499 Kč', proc: 'Bonusy platí jen během 13denní sezóny – kupuj hned na začátku.' },
      { co: 'Chapter 5 Value Explorer Pack (Inferno)', cena: '799 Kč', proc: '6 000 gemů + 1 náhodný SS předmět + 60 Relic Chest klíčů + 6 mil. zlata, 10x Value. Zlato už nebrzdí (76 mil.) – dnes slabší koupě.' },
      { co: 'Rezerva', cena: '~390 Kč', proc: 'Hook pack 129 Kč (Temple Gift Tower → skin s ATK +285 všem zbraním) nebo počkat na vánoční akci.' }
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
        odpoved: ['6x Value – horší než fondy (15–20x) a passy (20–30x). Má smysl až po všem ostatním, a záleží na klíčích: 83 a 63 mají Dragon Chest klíče, 64 Prismastone klíče (~28 000 gemů hodnoty), 62 Pet Chest klíče, 61 Manor Key.'],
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
        detail: ['699 Kč: hned 14 500 gemů, 20 Prismastone klíčů, 25 Void Crystal (VC); s levely dál až 27 500 gemů. 249 Kč: hned 5 900 gemů, celkem 10 400.', 'Free řadu máš vybranou do 108. Jde koupit oba naráz. Nejlepší poměr gemů za Kč, co máš v obchodě.'] },
      { id: 'n_return', nazev: 'Return Pass / Return Supreme Pass', cena: '129 / 499 Kč', obr: 's_return_supreme', znamka: 'ano', kratce: '30x, 100 % zpět ve Stellarite',
        detail: ['Cena se vrací ve Stellarite (platidlo na placený obsah). XP passu máš 305/100, takže odměny vybereš hned.', 'Končí za 3D 11H od natáčení (~10. 12.).'] },
      { id: 'n_melinda', nazev: "Melinda's Empyrium Power", cena: '499 Kč', obr: 's_melinda', znamka: 'ano', kratce: '1300 %, Empyrium úlomky',
        detail: ['Odměny za kapitoly 39–47 (máš 83 → hned): S úlomky Empyria 20, A 30, gemy 4 000, krystaly 8 000, zlato 540 000.', 'Řeší tvoji největší díru – prázdné Empyrium.'] },
      { id: 'n_wings', nazev: "Wukong's Winged Blessing", cena: '999 Kč', obr: 's_wukong_wings', znamka: 'ano', kratce: '1300 %, křídla + gemy',
        detail: ['Kapitoly 42–50: S úlomky křídel ~40, A ~80, gemy 7 000, peří 7 000, zlato ~1,08 mil.', 'Gemy samy vyjdou lépe než v obchodě s gemy, křídla navrch.'] },
      { id: 'n_value', nazev: 'Value Sub', cena: '79 Kč / měsíc', obr: 's_chapter83', znamka: 'ano', kratce: '20x · 50 gemů denně',
        detail: ['3 dny zdarma, pak se obnovuje (zrušit v App Store). 50 gemů + 3 Quick Raid denně, +30 % líhnutí, +50 % Wish.'] },
      { id: 'n_bp', nazev: 'Advanced BattlePass', cena: '499 Kč', znamka: 'ano', kratce: '20x · kupovat na začátku sezóny',
        detail: ['Běžný BattlePass 129 Kč (15x). Bonusy platí jen v sezóně, kupuj hned na jejím začátku.'] },
      { id: 'n_explorer', nazev: 'Chapter 5 Value Explorer Pack (Inferno)', cena: '799 Kč (z 7 990)', obr: 's_explorer', znamka: 'ano', kratce: '10x · 6 000 gemů, SS, 6 mil. zlata',
        detail: ['6 000 gemů, 1× SS předmět (náhodný), 60 Relic Chest klíčů, 6 000 000 zlata. Jednorázový. Zlata máš od 10. 12. dost (76 mil.).'] }
    ] },
    { skupina: 'Možná – až po těch nahoře', polozky: [
      { id: 'n_hook', nazev: 'Temple Gift Tower – Hook packy', cena: '29–2 790 Kč', obr: 's_hook_packs', znamka: 'mozna', kratce: 'Za ~700 oken skin s ATK +285 všem zbraním',
        detail: ['Máš 418 oken. 129 Kč (12x): 12 háčků, 1 000 gemů, 400 000 zlata – nejrozumnější. Dražší (8–9x) ne.', 'Skin zbraně jde i do Weapon Skin Collection (trvalé staty).'] },
      { id: 'n_returnee', nazev: 'Returnee Pack 1–7', cena: '29–2 790 Kč', obr: 's_returnee', znamka: 'mozna', kratce: '10x · gemy + zlato',
        detail: ['Pack 2 (129 Kč): 1 000 gemů, 10× Manor Key (Estate Hiring), 150× Dew, 600 000 zlata. Pack 3 (249 Kč): 2 000 gemů, 20× Dragon Chest klíč, 300 dračích magických kamenů. Pack 4 (799 Kč): 6 000 gemů, 5 krabic úlomků hrdinů na výběr, 500 Evolution Chip (sušenky). Pack 5 (1 290 Kč): 10 000 gemů, 50 klíčů na Prismastone Chest (klíč s hvězdou), úlomek S hrdiny. Pack 6: 20 krabic úlomků S hrdiny na výběr + 70 Prismastone klíčů. Pack 7: truhla S výbavy na výběr + 100 Prismastone klíčů.', 'Lepší než sáčky gemů, horší než fondy a passy.'] },
      { id: 'n_login', nazev: 'Login Gifts packy', cena: '129 / 249 Kč', obr: 's_login', znamka: 'mozna', kratce: '14x · Pet / Prismastone klíče + gemy',
        detail: ['129 Kč: 2× 10 Pet Chest klíčů (modrobílý s křidélky) + 500 gemů. 249 Kč: 2× 20 Prismastone klíčů + 1 000 gemů. Třetí balík: 40 Pet Chest + 40 Dragon Chest klíčů + 2 000 gemů. Jen pokud chceš ty klíče.'] },
      { id: 'n_week', nazev: 'Week Pack', cena: '49–1 290 Kč', obr: 's_week', znamka: 'mozna', kratce: 'Elite 49 Kč je nejlepší',
        detail: ['Elite 49 Kč: 200 gemů, 2 fialové krabice úlomků, 1 Dragon Chest klíč, 50 dračích magických kamenů. Rare 129 Kč: 2 Relic Chest klíče. Epic 249 Kč: 4 Relic nebo 4 Prismastone klíče. Legendary 1 290 Kč: 5 000 gemů, 35 Sigil Chest klíčů, drahokam Lv6 (Amber nebo Topaz), zlato (číslo useknuté, asi 5 mil.).'] },
      { id: 'n_chapter', nazev: "Chapter 83's Pack (a 61–64)", cena: '2 790 Kč', obr: 's_chapter61', znamka: 'mozna', kratce: '6x · 20 000 gemů + 80 klíčů',
        detail: ['83: 20 000 gemů, 10 krabic úlomků S hrdiny na výběr, 80 Dragon Chest klíčů, 80 oranžových krystalů (asi dračí krystaly). 61: Manor Key ×80; 62: Pet Chest klíč ×80 + 3 Pet Awakening Core; 64: Prismastone klíč ×80. Jednorázový, nikam neuteče – koupit až po všem lepším.'] }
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
      { id: 'n_torch', nazev: 'Temple Torch shop', cena: '12 440 pochodní', obr: 's_torch_shop', znamka: 'ano', kratce: 'Random S-Grade Empyrium Shard 8 400',
        detail: ['S zbraň za 32 000 pochodní = jediná levná cesta k S zbraním. Celestial Equipment Choice (S výbava na výběr) 18 000. Teď: Empyrium úlomek.'] },
      { id: 'n_clan', nazev: 'Clan Shop', cena: '20 613 bodů', obr: 's_clan_shop', znamka: 'ano', kratce: 'SS Empyrium týdně, Goldwish Cudgel měsíčně',
        detail: ['Týdně: Random SS-Grade Empyrium Shard 5 000, Stardust Scepter Shard ×5 5 000, Obsidian Chest Key 1 500. Měsíčně: Goldwish Cudgel Shard 10 000, Sunfire Crystal 30 000.'] },
      { id: 'n_hunt', nazev: 'Hunt Shop', cena: '45 510 mincí', obr: 's_hunt_shop', znamka: 'ano', kratce: 'SS úlomek 20 000, S 8 000',
        detail: ['V Hunt Bounty jsi #1 v Gold lize. Klíče po 4 000, SS úlomek 20 000.'] },
      { id: 'n_apple', nazev: 'Apple Coin shop', cena: '969 Apple Coin', obr: 's_apple_shop', znamka: 'mozna', kratce: 'Hook 35, S úlomek 2 000',
        detail: ['Hook za 35 denně. Hrdina za 12 500 je mimo dosah.'] }
    ] }
  ],

  gemy: {
    pravidlo: [
      'Drž rezervu 5 000–10 000 gemů na eventy. Velké nákupy (Permanent Privilege Card 9 999) nech na gem spending event, ale nečekej na něj měsíce – karta dává 50 gemů denně.',
      'Truhly za gemy mimo event se nevyplácí. Prismastone jen v Rebate, Dragon Chest v drop-rate eventu.'
    ],
    ano: [
      ['Permanent Privilege Card 9 999', '50 gemů + úlomek denně, 2× rychlost eventů. Vrátí se za ~200 dní. (Pokud ji nemáš.)'],
      ['Ancient Maze – 2. vstup', 'vždy (úlomky)'],
      ['Up-close Dangers – extra vstup', 'vždy'],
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
      'Fialové (151): Phorenův outfit už máš (napsal jsi 8. 12.). Dál Shari (40, HP +150), Urasil (55 / 60, HP +150), Ayana Charming Lady (145, ATK +60; lv.80 crit +2 %). S přebytkem lístků Phoren Boxer na lv.40 (HP +1 %) nebo Shari Tribe Chief na lv.80 (projectile resist +2 %).',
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
      ['Phoren – Flame Student', 'ATK +40', '20 fialových (Phorena už máš)']
    ],
    zaver: ['Zdroj čísel: japonská archero.wiki, stránka Outfity (upraveno 30. 11. 2026, k verzi 8.4.1). Vietnamskou ani čínskou tabulku s čísly jsem nenašel.']
  },

  knihaUvod: 'Kniha znalostí o Archero 1 k verzi 8.4.1. Klepni na kapitolu. Odpovědi na tvoje konkrétní otázky jsou v záložce Poradna; na cokoli dalšího se ptej Clauda nebo svého Gemini Notebooku (odkaz v záložce Zdroje).',
  kniha: [
    { nazev: 'Priority pro tvůj účet', kratce: 'Pořadí investic na úrovni ~108',
      body: ['Podle archero.wiki pro hráče kolem levelu 108 bez velkých plateb, upraveno na tvůj stav:',
        ['Denně zdarma: Hero Patrol, modlitba u oltáře, Soulstone Shop (úlomky + 3 Void Crystal), Honor Shop (10 VC týdně), Clan Shop, Maze, Mine, Up-close Dangers, Expedition, Hero Duel.',
          'Void Crystal (VC) šetřit – je to nejvzácnější surovina nad Mythic (~18 týdně).',
          'Hrdinové: všichni na Lv60 a ★2 (buff všem), pak Hero Assist 40 u „zelených“ hrdinů, Wukong ★4–5.',
          'Oltáře: průlomy Equipment a Hero Altaru na Lv50 / 60 / 80.',
          'Empyrium: aspoň Stardust Scepter ★1 z levných úlomků, cíl Evernight Lamp.',
          'Draci: Shadex LE, Sword LE (název ve hře neověřen), Magmar PE – ALE stačí, Mythic draci moc nepřidají.',
          'Mazlíčci: Frothy Capy (Projectile Resistance na Lv80), Fiery Frog (dědičný skill Flame Resistance +15 %).',
          'Totemy: LE s „All damage +X %“, u draka zkrácení CD.',
          'Gemy: energie + Privilege Card; klíče jen v rebate / rate-up eventech.']] },
    { nazev: 'Hrdinové a hvězdy', kratce: 'Co dávají levely, ★ a ☀ – a proč Wukong',
      body: ['Buff pro VŠECHNY hrdiny dávají: Lv20, 60, 120, 160, ★2, ★7, ★8, ☀3, Hero Assist 20/40/100 a outfity. Mezi Lv80 a 120 žádný buff – proto se vyplatí všechny hrdiny vytáhnout na Lv60 + ★2.',
        'S hrdina (Wukong, Zeus, Arthur, Athena) potřebuje úlomky na hvězdu: ★3 50, ★4 80, ★5 120, ★6 180, ★7 260, ★8 400.',
        ['Wukong ★4: hůl + klony při zásahu · ★5 skilly 72 Transformations · ★7 odpečetí relikvie Goldwish Cudgel · ★8 All dmg +6 % všem.',
          'Wukong Lv80: elemental dmg reduction +15 % · Lv120 HP +10 % všem · Lv160 crit dmg +30 % všem.',
          'Wukong v Hero Assist (úroveň 30) dává crit +7 % – nejlepší efekt pomocníka.',
          'Zeus ★2 HP +8 % všem (máš) · Lv120 HP +10 % všem. Zeus je král PvP s kladivem, v kapitolách průměrný.',
          'Awakening ☀ až po ★8 – potřebuje Sunfire Crystal z klanového obchodu.'],
        'Verdikt: Wukong = hlavní hrdina na kapitoly, Zeus na PvP a pro buffy. Athena je nejsilnější, ale bez placení nevyvinutelná – S úlomky do ní nelij.',
        'Hlavní hrdina Lv120 stojí ~96 mil. zlata kumulativně – do té doby zlato spíš do vybavení a talentů.'] },
    { nazev: 'Vybavení a fúze', kratce: 'Kvality od Common po Chaos',
      body: ['Běžné: C→G→R→E→PE→LE vždy 3 stejné. ALE = 2 LE stejné kategorie. M = 2 stejné ALE. M+1 a M+2 = + ALE stejného slotu. TT (Titan Tales) = + stejný M + 10 VC. TT+1/+2/+3 a Chaos (nejvyšší, Chaos+1 neexistuje) = + M a 20/50/100/200 VC.',
        ['Při fúzi se vrací všechny scrolly a zlato ze sežraných kusů.',
          'Každých +10 levelů ≈ dvojnásobná cena. Zbraň a zbroj mají velký efekt, prsteny a spirity malý.',
          'TT buffy: zbraň dmg +8–12 %, zbroj HP +10 %, prsten +10 %, náramek ATK +8 %, kniha staty +5 %.',
          'Downgrade od M+1 stojí 500 gemů (M…M+2) / 1 000 (TT…Chaos).',
          'Wishes v obchodě (Chests): 4 přání ×3 šance, 4 nechtěné ×0,5 – nastav si je.'],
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
        ['Power: hledej Crit Chance % (slot 3) + All damage % (slot 4) + Attack speed % (slot 5).',
          'Saviour: Projectile res % + Damage resistance % + Dodge %.',
          'Recovery: Diagonal Arrow + Ricochet / Multishot.',
          'Courage: jen ATK % všem hrdinům (slot 2) se počítá.',
          'Luck: HP % + drop knih + rychlost líhnutí vajec.'],
        'Odměny za počet forge: každý typ runy forguj aspoň do 400 (celkem ATK +800, HP +3 600), do 1000 ještě víc.',
        'Tvoje Power Lv12 je dobrá: All Damage +5,1 % (slot 4) je nejcennější řádek, ASPD +4,69 % dobrý, Crit dmg +10,6 % v pořádku. Slabý je jen slot 3 (Dmg to Ranged +2,8 %) – ideál Crit Chance.',
        'Verdikt: nechat. Replace jen za runu s All Damage ≥ ~5 % A ZÁROVEŇ Crit Chance. Horší nové runy hned smaž (×), ať omylem nenahradíš.'] },
    { nazev: 'Oltáře', kratce: 'Equipment, Hero a Relic Altar',
      body: ['„55/60“ = oltář je na Lv55 ze stropu 60. Strop zvedá Ascension: obětuješ vybavení / úlomky hrdinů + Bloodthirst Stone za polovinu bodů (padají jen v Hero, Inferno a Evil Dungeon).',
        ['Equipment Altar Lv60: HP 4 500, ATK 900, ATK +10 %, HP +10 %, Equipment enhance +13 %, drop +18 %. Lv80 ATK/HP +15 %, Lv160 +30 %.',
          'Body za LE kus: zbraň 2 430, zbroj 1 944, náramek/medailon 1 701, kniha 3 402, prsten/spirit 972. Obětuj po jednom (zaokrouhluje se dolů).',
          'Hero Altar Lv60: Projectile Resistance 400, HP drop 10 %, elite dmg 6 %, base stats 13 %. Palivo: Ophelia, Meowgik, Shade nejvíc bodů; Wukonga a Zeuse obětovat nejde.',
          'Relic Altar: odemkne se 5× Radiant ★6, zvedá strop +N relikvií.',
          'Denně modlitba zdarma – dočasný buff dropu; dej ji před vybráním Hero Patrolu.'],
        'Hlavní milníky % ATK jsou Lv20, 50 a 80.'] },
    { nazev: 'Relikvie', kratce: 'Rare, Radiant, Holy, Supreme Treasure',
      body: ['Odemčení 30 úlomků (Supreme Treasure 60). Max ★: Rare 8, Radiant 6, Holy 6. Base level za Starlight Stone + zlato.',
        'Supreme Treasure (SSS) jsou hrdinské: Goldwish Cudgel a Somersault Cloud (Wukong), Zeus Belt, Sword in Stone (Arthur), Aegis Shield (Athena, název neověřen).',
        'Úlomky z kapitol mají denní limit ~50–65 (+10 % s Battle Passem); Hero Patrol jich dává hodně. Relic Chest je běžně v obchodě (klíče, zdarma po odpočtu).'] },
    { nazev: 'Empyrium, křídla, totemy', kratce: 'Systémy od kapitoly 14 dál',
      body: [['Empyrium: 2 sloty, A/S/SS (30/60/90 úlomků). Nejlepší Evernight Lamp (SS) – HP drží na 1 a spouští Rage. Die of Destiny (S), Stardust Scepter (A) je použitelný. Aspoň ★1 (★0 nemá collection buff).',
        'Křídla: level max 240 (peří + zlato). Support slot od ★4. Nejlepší SS Judgment (PvE), SS Phoenix (PvP); mimo SS Cupid (crit dmg). Random S fragment je past.',
        'Totemy: sloty Hero (N30), Equipment (N45), Jewel (N60), Relic (N80), Dragon (N100), Pet (N120). Nejlepší extra buff „All damage +X %“; nepovedené +1 hned rozebrat.']] },
    { nazev: 'Draci, mazlíčci, drahokamy', kratce: 'Co nasadit',
      body: [['Draci: start Thunder + Geogon; mid–late Shadex (A, LE – crit + imunita proti kolizi), Sword (S, LE – na bosse; název ve hře neověřen), Magmar (SS, PE – MP + fire res). Fúze vrací kameny i krystaly → přecházení bez ztráty. Dragon Chest 20 otevření = Epic, rate-up 180 = jistý drak.',
        'Mazlíčci: nejde je resetovat → nekrmit A mazlíčky, které vyhodíš. Pet Awakening Core je brzda (Pet Shop 1 týdně). Titan kvalita od 8.2.',
        'Drahokamy: 36 slotů. Nejdřív všechny zaplnit a součet Lv16 (4× Lv4), pak Lv28 (4× Lv7) na zbraň, knihu a zbroj, pak procentní kameny (Topaz, Amber, Amethyst, Emerald, Tourmaline). Nejvíc jich dává Mystery Mine. Podrobně Poradna → Drahokamy.']] },
    { nazev: 'Sigily a Faith', kratce: 'Posílení skillů v běhu',
      body: ['Kvality Rare / Epic / Legendary / Arcana. Rank ★→🌙→☀→👑 chce Divine Revelation Stone (vzácný – šetřit na silný skill).',
        'Doporučené ultimate: Rage Berserker, Destroy Aura, Frost Impact (Frozen Prison byl v 2026 oslaben). Z běžných Rear Arrow do 🌙, Strong Heart.',
        'Faith = pasivní buffy z celkového postupu, od 8.3 až Lv40.'] },
    { nazev: 'Režimy a co z nich padá', kratce: 'Kam chodit pro co',
      body: [['Normal N1–230: XP, zlato, vybavení, scrolly, drahokamy, relikvie, totemy.',
        'Hero H1–200: navíc Bloodthirst Stone, peří na křídla, Crystal Sand (Empyrium), dračí kameny.',
        'Inferno i1–80: vše z Hero + Epic vybavení; síla podle „Blessing/Guard“ skóre, nerf res a crit dmg.',
        'Expedition 1–1540: bez energie, zlato, XP, gemy každých 5.',
        'Ancient Maze: Soulstones, úlomky hrdinů, outfit kupony · Mystery Mine: drahokamy · Up-close Dangers: zlato a XP · Evil Dungeon: Bloodthirst Stone · Hero Duel: Honor Shop (VC).']] },
    { nazev: 'Ekonomika a truhly', kratce: 'Zlato, gemy, šance truhel',
      body: ['Zlato je hlavní brzda: hrdina Lv120 96 mil., jeden kus na Mythic Lv120 61 mil. Zdroje: Hero/Inferno kapitoly, Up-close Dangers, Expedition, Hero Patrol, Jade drak, prsteny Bull/Wolf, Mini Atreus.',
        ['Obsidian: 10 otevření = Epic, S 0,76 %.',
          'Prismastone: 60 otevření = Epic S kus, S celkem 2,26 % (3,9 % s rate-upem). Jen v Chest Rebate.',
          'Dragon: 20 = Epic drak, rate-up 180 = jistý. Relic: 20 = Radiant/Holy. Pet: hotový mazlíček 4,1 %.',
          'Šance ukáže tlačítko „i“ u truhly.'],
        'Lifetime Privilege Card (máš): zámek skillu na ruletě, +1 strop skillu, quick raid na denní eventy.'] },
    { nazev: 'Nejčastější chyby', kratce: '15 chyb podle archero.wiki',
      body: [['Lít všechno do jednoho hrdiny a ignorovat buffy všem (Lv60 / ★2 / Hero Assist 40).',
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
        'Zapomínat denní věci (modlitba, Hero Patrol, Soulstone a Honor Shop).',
        'Mít vypnutý potvrzovací dialog 10× nákupu – zapnout.',
        'Farmit Normal, když potřebuješ Bloodthirst Stone (jen Hero / Inferno).']] },
    { nazev: 'Verze hry 2023–2026', kratce: 'Co kdy přibylo',
      body: [['5.0 (7/2023) S výbava, Prismastone · 5.6 Wukong · 5.12–5.15 Celestial set, mazlíčci.',
        '6.1 Zeus · 6.6 sigily · 6.8/6.11 křídla, Inferno · 7.0 Empyrium · 7.3 level 160, ☀ Awakening · 7.4 totemy.',
        '7.6 (1/2026) Trident a Divine Arms · 7.8 Relic Altar · 7.9 Warplate SS · 8.0 (7/2026) Athena.',
        '8.2 (9/2026) Warbracer SS, Titan mazlíčci · 8.3 klanový Gold Pillage, Faith do 40 · 8.4.1 (11/2026) N230, i80, Expedition 1540.']] }
  ],

  zdroje: [
    { skupina: 'Nejlepší (aktuální)', polozky: [
      { nazev: 'archero.wiki – アーチャー伝説 wiki', url: 'https://archero.wiki', jazyk: 'JP', co: 'Nejpodrobnější živá wiki Archero 1 (FAQ 7. 12. 2026). Chrome umí stránku přeložit.' },
      { nazev: 'archero.wiki – FAQ (priority gemů)', url: 'https://archero.wiki/基本/よくある質問', jazyk: 'JP', co: 'Na co gemy, truhly, karty.' },
      { nazev: 'archero.wiki – Obchod a nákupy', url: 'https://www.archero.wiki/施設/ショップ', jazyk: 'JP', co: 'Šance truhel, předplatné, Habby Store.' },
      { nazev: 'archero.wiki – S výbava a Trident', url: 'https://archero.wiki/装備/S級装備', jazyk: 'JP', co: 'Fúze S, Divine Arms, šance.' },
      { nazev: 'archero.wiki – Odkazy (tabulky)', url: 'https://archero.wiki/基本/リンク集', jazyk: 'JP', co: 'Google tabulky outfitů a skinů.' },
      { nazev: 'Můj Gemini Notebook – Archero (kopie wiki + můj účet)', url: 'https://notebook.google.com/notebook/db6c0ebe-8b48-44d9-a0ec-c7e678d897f8', jazyk: 'CZ/EN', co: 'Tvoje kopie: 188 stránek archero.wiki + dokument o účtu + tvoje snímky. Odpovídá česky s anglickými názvy ze hry. Odpovědi z něj jsou v záložce Poradna.' },
      { nazev: 'Gemini Notebook – Archero wiki (původní, od autorů wiki)', url: 'https://notebook.google.com/notebook/a983e193-3515-4b12-9fbc-37a6a53b54fe', jazyk: 'JP/EN', co: 'Chatbot nad celou archero.wiki (45 zdrojů, stav 15. 2. 2026). Ptej se česky nebo s „Answer in English“, odpovídá se zdroji. Novější věci (8.x) neumí – ty jsou tady v Knize.' },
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
