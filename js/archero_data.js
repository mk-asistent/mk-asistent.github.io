// Archero – data stránky (píše Claude; zdroj: záznamy obrazovky účtu 7. 12. a 10. 12. 2026 + rešerše archero.wiki, Reddit, PocketGamer).
// Obrázky: archero/i_*.jpg = výřezy vybavení, s_*.jpg = snímky obrazovky (442×960), k_*.jpg = kusy z kolekce.
// Herní data, žádné osobní údaje.

export const DATA = {
  stav: {
    kdy: 'Stav z videa 13. 12. 2026 večer · verze hry 8.4.1',
    titul: 'Wukong ★★★★ v Golden Eyes',
    podnadpis: 'Level 109 · N88 · H62 · i12',
    postup: { N: [88, '9/10'], H: [62, '29/40'], I: [12, '20/30'] }, // rozdělaná kapitola; podle ní se počítá přehled kapitol i „kterou do Quick Raidu“
    shrnuti: 'Za tři dny přibylo přes 12 tisíc útoku. Teď ti na účtu leží další síla zdarma: úlomky hrdinů, sochy draků, 4 krabice s totemy a 23 sigilů k vylepšení. Největší mezera je prázdné Empyrium.',
    cisla: [
      ["Úroveň účtu", "109", "45 % do 110"],
      ["ATK", "251 168", "+12 338 od 10. 12."],
      ["HP", "1 108 602", "+39 057 od 10. 12."],
      ["Gemy", "30 884", "rezerva 10 až 15 tisíc na Vánoce"],
      ["Zlato", "125 mil.", "25 až 35 mil. nech na talenty na 110"],
      ["Klíče", "172 Prismastone", "134 Dragon · 15 Relic · 13 Obsidian"],
      ["Kapitoly", "N88 · H62 · i12", "9/10, 29/40 a 20/30 místností"],
      ["Expedition", "N 1425 · H 1410", "Hero jde hned dál, Normal po N88-10"],
      ["Faith (Sigil)", "34", "1 125 / 1 550 bodů"],
      ["Mazlíčci", "ATK 13 635", "HP 61 088"],
      ["Relikvie", "Supreme 1/7", "Holy 11/43"],
      ["Divine Arms ruda", "1 692 / 2 500", "na Trident chybí 808 rudy + 2. S Mythic zbraň"]
    ]
  },

  vybaveni: [
    { nazev: 'Celestial Might', obr: 'i_might', kratce: 'Zbraň · S Mythic M+2 · Lv.99', verdikt: 'nechat',
      detail: ['Nejlepší zbraň, kterou teď můžeš mít. Trident by ji nahradil, ale potřebuje 2× S Mythic zbraň přesně v kvalitě M: tohle kladivo (po Downgrade) + druhou S Mythic. Na tu máš v batohu Celestial Might, Demon King Spearshield a Expedition Fist – chybí 3 S Epic zbraně a 1 běžná LE zbraň. Víc v Poradně → Trident.',
        'Recept bere jen čisté M (ověřeno v Gemini Notebooku archero.wiki 7. 12.): kladivo M+2 bys musel vrátit přes Reset → Downgrade (500 gemů za M+2 i M+1). Sežrané ALE se vrátí jako ALE merge tokeny, scrolly a zlato taky.',
        'Zlato do levelu kladiva klidně dávej – i kdyby jednou šlo do Tridentu, levely se při kování vrací v materiálu jen částečně, takže drž rozumnou míru: vždy jen tolik, aby byla zbraň na úrovni ostatních kusů.'] },
    { nazev: 'Celestial Warplate', obr: 'i_warplate', kratce: 'Zbroj · S Mythic M+1 · Lv.97', verdikt: 'cil',
      detail: ['Levluj ji jako první, máš 1 921 svitků a zlata dost (strop 125).', 'M+1 → M+2 teď nedělej: hra by jako materiál vzala S Warplate z batohu, polovinu druhé S Mythic zbroje. Počkej na běžnou zbroj v Ancient Legendary.', 'Zkontroluj glyf: 10. 12. v ní byl modrý (Rare IV) a tři fialové ležely v batohu. Výměna je zdarma.'] },
    { nazev: 'Celestial Band', obr: 'i_band', kratce: 'S Mythic M+2 · Lv.105', verdikt: 'nechat', detail: ['V pořádku. Na Mythic přidává Chain Lightning +15 %. Dál nelevluj (prsten má z levelu malý přínos) a nedávej do něj Void Fragment.'] },
    { nazev: 'Celestial Bracer', obr: 'i_bracer', kratce: 'S Mythic M+2 · Lv.98', verdikt: 'nechat',
      detail: ['V pořádku. SS náramek z Divine Arms (Warlord state, ATK +20 %) chce 2× S Mythic náramek – stejně dlouhá cesta jako Trident.'] },
    { nazev: 'Celestial Talisman', obr: 'i_talisman', kratce: 'S Mythic M+2 · Lv.105', verdikt: 'nechat',
      detail: ['Verze 8.2.0 posílila Talisman v kvalitě Titan Tales. S Talisman ALE už v batohu máš – TT ale stojí i Void Fragment, ty teď šetři na Trident. S talisman nerozebírat.'] },
    { nazev: "Dragon's Ring", obr: 'i_dring', kratce: 'Prsten · M+2 · Lv.98', verdikt: 'nechat',
      detail: ['Tier A (PocketGamer 12/2026). Prsten má z levelu malý přínos – zlato teď radši do Wukonga a talentů.'] },
    { nazev: 'Laser Bat', obr: 'i_bat', kratce: 'Spirit · TT+1 · Lv.103', verdikt: 'nechat',
      detail: ['Titan Tales +1 (potvrdil jsi 8. 12.). Červená ikona s jedničkou – z malé ikony se TT od M+1 poznat nedá.', 'Nech nasazený, dál nelevluj a nedávej do něj další Void Fragment – spirity mají na boj malý vliv.'] },
    { nazev: 'Bone Warrior', obr: 'i_bone', kratce: 'Spirit · M+2 · Lv.105', verdikt: 'nechat',
      detail: ['Nech nasazený vedle Laser Bat – dva různé spirity jsou lepší než dva stejné. Dál nelevluj.'] },
    { nazev: 'Enlightenment', obr: 'i_book', kratce: 'Kniha · M+1 · Lv.106', verdikt: 'cil',
      detail: ['Tier A knih, tvůj nejvýš levelovaný kus. Další krok M+2 (Max HP +7 → +9 %): v kovárně slouč Arcanum of Time + Art of Combat na Ancient Legendary a ten kus sem dej.', 'Ice Realm / Arcanum of Time nejsou výrazně lepší, aby se vyplatilo přecházet.'] }
  ],

  kolekce: [
    { obr: 'k_mightS', nazev: 'S Celestial Might', co: 'LE · na 2. S Mythic (Trident)' },
    { obr: 'k_spearS', nazev: 'S Demon King Spearshield', co: 'LE · na 2. S Mythic (Trident)' },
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

  zasoby: [
    {"obr": "m_sapphire", "nazev": "Sapphire", "co": "46 511 · levely hrdinů"},
    {"obr": "x_g58", "nazev": "Evolution Chip", "co": "24 310 · hvězdy hrdinů"},
    {"obr": "x_g35", "nazev": "Pet Awakening Core", "co": "15 · 4 na Nightstar Cat, zbytek Capy"},
    {"obr": "st_pero", "nazev": "Winged Breath", "co": "529 · jen Nocturne Wings"},
    {"obr": "m_rune", "nazev": "Runes", "co": "7 369 · šetřit na Rune Powerup"},
    {"obr": "m_blood", "nazev": "Bloodthirst Stone", "co": "173 · Equipment Altar"},
    {"obr": "m_balanced", "nazev": "Balanced kameny", "co": "9 382 · Necrogon"},
    {"obr": "m_attack", "nazev": "Attack kameny", "co": "187 · Magmar"},
    {"obr": "st_dD", "nazev": "Defense kameny", "co": "283 · Shadex"},
    {"obr": "m_glinting", "nazev": "Glinting Dragonite", "co": "301 · Necrogon"},
    {"obr": "m_ruda", "nazev": "Soulsmith Essence", "co": "1 692 / 2 500 · Trident"},
    {"obr": "m_trial", "nazev": "Eternal Trialstone", "co": "14 · Hero Assist S hrdinů"},
    {"obr": "m_emblem", "nazev": "Brave Emblem", "co": "8 286"}
  ],

  systemy: [
    {"nazev":"Totemy", "obr":"s_totemy3", "ikona":"tt_hero", "otazka":"totemy", "znamka":"ted", "stav":"4 nasazené · 4 krabice neotevřené", "tip":"Z krabice má totem vždy 4 staty. Otevři nejdřív jednu na Jewel."},
    {"nazev":"Hrdinové", "obr":"s_assist", "ikona":"h_wukong", "otazka":"hrdinove", "znamka":"ted", "stav":"29 z 32 · Wukong ★4, 27/120", "tip":"Odemkni Stellu, Lina na ★2. Do Hero Assist dej Raidaru a Zeuse."},
    {"nazev":"Mazlíčci", "obr":"s_pety", "ikona":"p_penguin", "otazka":"mazlicci", "znamka":"ted", "stav":"Unicorn 89 · Penguin King 79 · Capy 81", "tip":"Penguin King na Lv.80 hned: Damage to Mobs +5 % všem."},
    {"nazev":"Draci (Dragon Magic)", "obr":"s_drak", "ikona":"x_dr_magmar", "otazka":"draci", "znamka":"ted", "stav":"Magmar 48 · Geogon 56 · Shadex 60", "tip":"Magmar i Necrogon jdou hned na Perfect Epic."},
    {"nazev":"Empyrium", "obr":"s_empyrium", "ikona":"e_scepter", "otazka":"empyrium", "znamka":"ted", "stav":"Oba sloty prázdné · Scepter 10/30", "tip":"Největší mezera účtu. Stardust Scepter ×5 každý týden v Clan Shopu i Honor Shopu."},
    {"nazev":"Drahokamy", "obr":"s_jewel_levely", "ikona":"x_g47", "otazka":"drahokamy", "znamka":"cil", "stav":"5 kusů z 9 má součet 28+", "tip":"Další cíl Bracelet (22 → 28). Chybí jewely Lv.6 a Lv.7."},
    {"nazev":"Křídla", "obr":"s_kridla", "ikona":"w_nocturne", "otazka":"systemy", "znamka":"ok", "stav":"Nocturne Lv.62/120 · ★0", "tip":"Winged Breath 529/690. Na ★1 chybí asi 24 úlomků."},
    {"nazev":"Sigily", "obr":"s_sigil", "ikona":"c_sigil", "otazka":"systemy", "znamka":"ted", "stav":"Faith 34 · 23× svítí Advance", "tip":"Projdi je v pořadí Arcana, Legendary, Epic."},
    {"nazev":"Relikvie", "obr":"s_relikvie", "ikona":"c_relic", "otazka":"systemy", "znamka":"ok", "stav":"Supreme 1/7 · Holy 11/43", "tip":"Somersault Cloud 55/60, chybí 5 úlomků."},
    {"nazev":"Equipment Altar", "obr":"s_equip_altar", "ikona":"o_equip", "otazka":"oltare", "znamka":"ted", "stav":"54/60 · Bloodthirst Stone 173", "tip":"Dotáhni na 60 přebytečnými spirity: +18 % k dropu výbavy."},
    {"nazev":"Hero Altar", "obr":"s_hero_altar", "ikona":"o_hero", "otazka":"oltare", "znamka":"ok", "stav":"60/60", "tip":"Nechat. Ascension chce 4 000 bodů z úlomků a 2 000 Bloodthirst Stone."},
    {"nazev":"Runy", "obr":"s_runy", "ikona":"m_rune", "otazka":"runy", "znamka":"ok", "stav":"7 369 run · Power 648×", "tip":"Čekající návrhy zavři křížkem. 2 pokusy na Power a vyber odměnu."},
    {"nazev":"Talenty", "obr":"s_talenty", "ikona":"sk_elup", "znamka":"ok", "stav":"189 upgradů · další na levelu 110", "tip":"Hotovo. Na 110 si nech 25 až 35 mil. zlata."},
    {"nazev":"Outfity", "obr":"s_outfit", "ikona":"x_g12", "otazka":"kupony", "znamka":"ted", "stav":"Šatník 13/128 · kupóny 71 / 27 / 7", "tip":"Bonnie za 20 zlatých hned, potom Shari za 40 fialových."},
    {"nazev":"Trident", "obr":"s_trident", "ikona":"m_ruda", "otazka":"trident", "znamka":"cil", "stav":"Essence 1 692 / 2 500", "tip":"Na druhou S Mythic zbraň chybí 3 S Epic zbraně."}
  ],

  kroky: [
    {"o":"h_stella", "co":"Stella z Legend Luxury Giftboxu", "proc":"10 úlomků ji odemkne (52/50). Pak ji zlatem dotáhni na Lv.60: Attack +6 % všem.", "kde":"Equipment → Backpack Favorite → Gift Pouch, pak Hero → Stella", "znamka":"ted", "otazka":"klice"},
    {"o":"h_lina", "co":"Lina na ★2", "proc":"All Heroes Attack +60 hned. 20 úlomků, 500 chipů.", "kde":"Hero → Lina → Evolution", "znamka":"ted", "otazka":"hrdinove"},
    {"o":"p_penguin", "co":"Polar Penguin King na Lv.80", "proc":"All Heroes Damage to Mobs +5 %. Stojí 600 Pet Snack a 500 000 zlata.", "kde":"Equipment → Pet → Polar Penguin King", "znamka":"ted", "otazka":"mazlicci"},
    {"o":"p_cat", "co":"Nightstar Cat na Lv.40 a Evolution", "proc":"All Heroes Attack +60. Evolution bere 4 Core, zbude 11.", "kde":"Equipment → Pet → Nightstar Cat", "znamka":"ted", "otazka":"mazlicci"},
    {"o":"tt_jewel", "co":"Otevři jednu krabici s totemem: Jewel, Tourmaline Stats", "proc":"Fialový máš +60 %, žlutý začíná na +90 %. Podívej se, co jde v krabici vybrat, teprve pak otevři další.", "kde":"Equipment → Backpack Favorite → Gift Pouch, pak Talent → Totem", "znamka":"ted", "otazka":"totemy"},
    {"o":"x_dr_magmar", "co":"Magmar na Perfect Epic", "proc":"Materiál: druhý Magmar a Auspicious Mistarion. Nejdřív ho sundej.", "kde":"Equipment → Dragon Magic → Promote", "znamka":"ted", "otazka":"draci"},
    {"o":"x_dr_necrogon", "co":"Necrogon na Perfect Epic", "proc":"Materiál: druhý Necrogon a Geogon Lv.1. Potom nahradí nasazeného Geogona.", "kde":"Equipment → Dragon Magic → Promote", "znamka":"ted", "otazka":"draci"},
    {"o":"h_raidara", "co":"Hero Assist: Raidara a Zeus místo Ryana a Shade", "proc":"Výměna je zdarma a hned přidá Attack i HP.", "kde":"Hero → Wukong → Hero Assist", "znamka":"ted", "otazka":"hrdinove"},
    {"o":"h_bonnie", "co":"Bonnie a Bobo na ★4, Iris, Atreus a Shingen na ★3", "proc":"Úlomky máš. Otevře další bonusy Hero Assist pro všechny.", "kde":"Hero → hrdina → Evolution", "znamka":"ted", "otazka":"hrdinove"},
    {"o":"h_dragongirl", "co":"4× Hero Shard Choice Giftbox do Dragon Girl", "proc":"26 → 30 ze 40. Wukong v krabicích není.", "kde":"Equipment → Backpack Favorite → Gift Pouch", "znamka":"ted", "otazka":"klice"},
    {"o":"e_scepter", "co":"Clan Shop: Stardust Scepter ×5 a 3× Soulfire Embers", "proc":"Empyrium máš prázdné. V pondělí se obchod obnoví, vezmi to ještě předtím.", "kde":"World → Clan → Clan Shop", "znamka":"ted", "otazka":"obchody"},
    {"o":"x_g36", "co":"Gourmet Feast: Empyrean Unicorn ×20", "proc":"5 000 z 5 792. Máš 45/50, hvězda je hned. Event končí kolem 19. 12.", "kde":"Events → Gourmet Feast → Shop", "znamka":"ted", "otazka":"gourmet"},
    {"o":"c_sigil", "co":"Otevři Celestite 5, Golden 8, Estate 3 a Sigil 10", "proc":"Na tyhle klíče nemá smysl čekat. Potom v Sigilech odklikni Advance.", "kde":"Shop → Chests", "znamka":"ted", "otazka":"klice"},
    {"o":"i_warplate", "co":"Celestial Warplate: levely podle svitků", "proc":"Lv.97, svitků 1 921. Zlato teď nebrzdí.", "kde":"Equipment → Warplate → Upgrade", "znamka":"ted", "otazka":"vybava"},
    {"o":"i_bone", "co":"Tři fúze, které neberou S kusy", "proc":"3× Bone Warrior, Flaming Ghost + Laser Bat, Arcanum of Time + Art of Combat. Zkontroluj materiál, hra nabízí i S kusy.", "kde":"Equipment → Blacksmith → Fuse Equipment", "znamka":"ted", "otazka":"vybava"},
    {"o":"ev_expedition", "co":"Hero Expedition od 1411", "proc":"Pustí tě hned: úlomky hrdinů a Dragon klíče.", "kde":"Expedition vpravo od Play → Hero", "znamka":"ted", "otazka":"posun"},
    {"o":"x_key_prisma", "co":"Neotvírej: 172 Prismastone a 134 Dragon klíčů", "proc":"Čekej na Chest Rebate a Dragon rate-up.", "kde":"Shop → Chests", "znamka":"pozor", "otazka":"klice"}
  ],

  smer: [
    "Wukong a Celestial set nech. Nic lepšího teď nemáš na dosah.",
    "Nejvíc teď přidá to, co už leží na účtu: úlomky, sochy draků, krabice s totemy a 23 sigilů.",
    "Potom prázdné Empyrium (2 týdny), totemy a jewely na součet 28.",
    "Tlač Hero. Nezvedá obtížnost eventů a hned za H62 je krátká H63.",
    "Trident je dlouhodobý cíl: chybí 3 S Epic zbraně a 808 Essence, bez placení odhadem 6–12 měsíců.",
    "Gemy, Prismastone a Dragon klíče drž na Vánoce, Chest Rebate a rate-up.",
    "Peníze jen do věcí s velkým násobkem: Growth Fund, Value Sub, BattlePass. Přes Habby Store o 7–18 % levněji."
  ],

  poradnaUvod: 'Odpovědi z tvého Gemini Notebooku. Stručně je zkrácená verze zkontrolovaná proti tvému účtu a wiki, Celá odpověď je původní text. Obrázky zvětšíš klepnutím.',
  // Skilly v běhu (12. 12. 2026): id → [název, jistota názvu ('' potvrzený | 'o' ověřit | 'p' jen český popis), efekt, proč]; ikona archero/sk_<id>.jpg
  // Obrázky k názvům v celé odpovědi notebooku (kromě skillů výše, ty se berou z názvu)
  ikony: {"Winged Breath": "st_pero", "Crystal Sand": "st_pisek", "Dragon Chest keys": "x_key_dragon", "Dragon Chest key": "x_key_dragon", "Dragon Chest": "x_key_dragon", "Prismastone Chest keys": "x_key_prisma", "Prismastone Chest key": "x_key_prisma", "Prismastone Chest": "x_key_prisma", "Relic Chest keys": "x_key_relic", "Relic Chest key": "x_key_relic", "Relic Chest": "x_key_relic", "Mysterious Mage": "x_mage", "Shadex": "x_dr_shadex", "Magmar": "x_dr_magmar", "Geogon": "x_dr_geogon", "Necrogon": "x_dr_necrogon", "Swordian": "x_dr_swordian", "Voideon": "x_dr_voideon", "Auspicious Mistarion": "x_dr_mistarion", "Thorny Snake": "x_m_snake", "Thorny Snake Egg": "x_m_snake", "4× Thorny Snake Egg": "x_m_snake", "Fire Demon": "x_m_firedemon", "Scarlet Mage": "x_m_scarlet", "Flaming Ghost": "x_m_flameghost", "Ice Mage": "x_m_icemage", "Fallen Bat": "x_m_fallenbat", "Skull Wizard": "x_m_skull", "Onir": "x_h_onir", "Evolution Chips": "x_g58", "Evolution Chip": "x_g58", "Random Hero Shards": "x_g57", "Random Hero Shards ×5": "x_g57", "Gems ×10": "x_g11", "Judgment Wings": "x_g15", "Nocturne Wings": "x_g16", "Radiant Globe": "x_g17", "Empyrean Unicorn": "x_g36", "Goldwish Cudgel": "x_g39", "Pet Awakening Core": "x_g35", "Random S": "x_g21", "Random Lv.5 Jewel": "x_g48", "Random Lv. 5 Jewel": "x_g48", "Random Lv. 8 Jewel": "x_g46", "Random Lv.8 Jewel": "x_g46", "Lv. 8 Jewel": "x_g46", "Lv.6 Jewel": "x_g47", "Lv. 6": "x_g47", "Random SS Dragon Statue": "x_g51", "Demon King Spearshield": "x_g23", "Celestial Might": "i_might", "Strike": "sk_strike", "Star": "sk_star", "Circle": "sk_circle", "Sword": "sk_sword", "Meteor": "sk_meteor", "Spirit Freeze": "sk_sp_freeze", "One-Eyed Bat": "sk_bat", "Plus": "sk_atkplus", "Spirit Multi-shot / Front Arrow / Bolt": "sk_sp_multi", "Spirit - Multishot / Front Arrow / Bolt": "sk_sp_multi", "Attack/Crit/HP/Speed Plus": "sk_critplus", "Wukong: točení holí (od Lv. 70)": "sk_wukong_hul", "Wukong: opičky (★5)": "sk_opicky", "Wukong: proměna (★5)": "sk_promena", "posílení blesku (Celestial Might)": "sk_lightning", "létající kladiva (Celestial Might)": "sk_hammer", "volné přepínání forem (Celestial Might)": "sk_thunder", "aura s léčením za zabití": "sk_halo", "boty (rychlost + úhyb)": "sk_boots", "6 seker po zabití": "sk_axe_death", "točící se sekery": "sk_axe_whirl", "házené sekery při útoku": "sk_axe_hurl", "výbušné šípy po nabití": "sk_explo", "10 s síly na začátku místnosti": "sk_price", "posílení summonů": "sk_sumup", "CM": "sk_critmaster", "AB": "sk_attack"},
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
    halo: ["Bloodthirst Aura", "w", "6 s léčí 5 % HP za zabití, každých 14 s", "Silnější, ale dočasná obdoba Bloodthirst."],
    pain: ["Pain Suppression", "o", "−30 % obdrženého poškození při útoku", "Platí jen ve chvíli útoku, ne při běhu. Dobré proti bossovi."],
    fury: ["Fury", "", "+0,4 % rychlosti útoku za 1 % ztraceného HP", "Doplňuje Rage při hře s málo HP."],
    sated: ["Sated", "o", "+60 % poškození při plném HP", "Sedí k tvému prstenu s Max State – Crit. Potřebuje léčení (Bloodthirst, Bloodthirst Aura), abys držel plné HP."],
    hammer: ["Létající kladiva (Celestial Might)", "p", "každých 9 s 6 bleskových kladiv", "Jen s Celestial Might. Kladiva prolétají nepřáteli a mají crit."],
    slow: ["Slow Projectile", "", "střely nepřátel o 50 % pomalejší", "V N83+ usnadní uhýbání i výpady kladivem."],
    side: ["Side Arrows", "", "2 střely do stran", "Na dálku bez postihu, zblízka −20 % ATK. V runě Recovery na ně máš +24 % šanci. Notebook je po kontrole snížil z A na B."],
    headshot: ["Headshot", "", "12,5 % šance zabít moba hned", "Na davy výborné, na bosse nefunguje."],
    bouncy: ["Bouncy Wall", "", "střely se 2× odrazí od stěn", "Po odrazu −50 % poškození. Dobré s bočními a šikmými střelami."],
    piercing: ["Piercing Shot", "", "střela projde nepřítelem", "Za každý průlet −33 %. Neber k Ricochet."],
    dodge: ["Dodge Master", "", "úhyb +20 %", "Stálá obrana bez podmínek."],
    boots: ["Hermes Shoes", "w", "rychlost pohybu +12 %, úhyb +15 %", "Rychleji utečeš střelám."],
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
    thunder: ["Přepínání forem (Celestial Might)","p","kladivo ↔ blesk kdykoli","Hodí se jen v dlouhých kapitolách se zdmi: blesková forma pak nemá časový limit. Na bosse a v krátkých kapitolách (N88, H63) ho přeskoč."],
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
  "id": "stage",
  "skupina": "Kapitoly a farmení",
  "ikona": "st_k",
  "nazev": "Stage – co kde padá",
  "znamka": "ted",
  "otazka": "Co padá v N / H / I kolem mého postupu a co nového mě čeká?",
  "kratce": "Jsi na N88, H62 a i12. Nejblíž ke zlepšení: N88 chybí jediná místnost a hned za H62 je krátká H63 (10 místností). Z hotových kapitol farmi hlavně H60 a i11.",
  "plna": [
   "stage"
  ],
  "plnaPozn": "Ve třech věcech se notebook spletl, tabulky wiki říkají něco jiného: (1) Dragonite v Infernu je i10 Defense, i11 Attack, i12 Balance a takhle se točí dál; (2) všechny vlny v jedné místnosti mají z tvého okolí jen N80, N85 a N95, ne N90 a N100; (3) v Hero od H62 si tabulka a obecné pravidlo wiki u Defense a Balance odporují.",
  "bloky": [
   {
    "nadpis": "Kde jsi a co tě čeká"
   },
   {
    "karty": [
     {
      "o": "st_tL",
      "n": "Normal 88 · 9/10",
      "s": "Boss-Wave, 10 místností",
      "t": "Další krátké kapitoly: N91 (20), N93 (10). N95 má všech 40 vln v jedné místnosti. Za N100 se otevře slot na dračí totem, za N120 slot na totem mazlíčků.",
      "z": "ted"
     },
     {
      "o": "st_k",
      "n": "Hero 62 · 29/40",
      "s": "40 místností",
      "t": "Hned potom H63 a H67 po 10 místnostech, H65 a H69 po 20. Od H66 padají už jen Epic totemy, od H76 i Legendary.",
      "z": "ted"
     },
     {
      "o": "st_pisek",
      "n": "Inferno 12 · 20/30",
      "s": "30 místností, doporučená síla 100k",
      "t": "i13 je stěna: 50 místností a Jewel se tam počítá dvakrát. Za ní i14 má jen 10 místností a dá 5 Dragon Chest klíčů. Od i16 Epic totemy, od i26 Legendary.",
      "z": "mozna"
     }
    ]
   },
   {
    "nadpis": "Kterou hotovou kapitolu dát do Quick Raidu"
   },
   {
    "farma": true
   },
   {
    "nadpis": "Všechny kapitoly kolem tebe"
   },
   {
    "stage": true
   },
   {
    "pozor": "Čísla platí pro jeden Quick Raid. Ruční běh dá podle notebooku víc surovin (Quick Raid asi 60 %). XP, peří a písek od N92 výš wiki ještě nemá."
   },
   {
    "odkaz": [
     [
      "farmeni",
      "Co z toho farmit denně"
     ],
     [
      "posun",
      "Jak se posunout dál"
     ]
    ]
   }
  ],
  "zdroj": "Zdroj: Gemini Notebook, 13. 12. 2026, přepočítáno podle tabulek archero.wiki (kapitoly, Quick Raid, Inferno)."
 },
 {
  "id": "posun",
  "skupina": "Kapitoly a farmení",
  "ikona": "sk_life",
  "nazev": "Zaseknutý postup",
  "znamka": "ted",
  "otazka": "Stojím na N88 9/10, H62 29/40, i12 20/30. Co změnit a jak se posunout?",
  "kratce": "Za gemy neoživuj, reklama nebo oživení z Clan Shopu stačí. Tlač hlavně Hero, protože nezvedá obtížnost eventů. Než půjdeš znovu, vyber síly, které ti leží na účtu zdarma.",
  "plna": [
   "posun"
  ],
  "plnaPozn": "Dragonite v Infernu má notebook prohozený: i10 dává Defense, i11 Attack. Hero Assist u něj vychází ze starších snímků, stav ve hře zkontroluj.",
  "bloky": [
   {
    "nadpis": "Vyplatí se to hrotit?"
   },
   {
    "karty": [
     {
      "o": "st_tL",
      "n": "Normal 88",
      "s": "chybí 1 místnost",
      "t": "Ano, s jedním oživením zdarma. Za gemy ne.",
      "z": "ano"
     },
     {
      "o": "st_k",
      "n": "Hero 62",
      "s": "hlavní směr",
      "t": "Ano. Postup v Hero nezvedá obtížnost eventů a za H62 je krátká H63.",
      "z": "ano"
     },
     {
      "o": "st_pisek",
      "n": "Inferno 12",
      "s": "bez stresu",
      "t": "Zkus dojít na i14. i13 je podle wiki stěna pro hráče bez placení, pár dní farmení je v pořádku.",
      "z": "mozna"
     }
    ]
   },
   {
    "nadpis": "Síla, která ti leží na účtu"
   },
   "Stav z videa 13. 12.",
   {
    "karty": [
     {
      "o": "i_warplate",
      "n": "Glyf ve zbroji",
      "s": "zdarma",
      "t": "Zkontroluj, jestli je ve zbroji fialový glyf. 10. 12. tam byl modrý a tři fialové ležely v batohu. Equipment → Warplate → Refine → Glyph.",
      "z": "ted"
     },
     {
      "o": "tt_box",
      "n": "4 krabice s totemy",
      "s": "neotevřené",
      "t": "Žlutý totem se 4 staty na Jewel, Relic a Hero.",
      "z": "ted"
     },
     {
      "o": "x_dr_magmar",
      "n": "Magmar a Necrogon",
      "s": "Perfect Epic",
      "t": "Materiál máš. Fire Resistance +30 % se hodí v Infernu.",
      "z": "ted"
     },
     {
      "o": "h_stella",
      "n": "Stella a hvězdy hrdinů",
      "s": "úlomky máš",
      "t": "Trvalý útok pro všechny hrdiny.",
      "z": "ted"
     },
     {
      "o": "i_warplate",
      "n": "Celestial Warplate",
      "s": "Lv.97 → co pustí svitky",
      "t": "Zlata máš 125 mil.",
      "z": "ted"
     },
     {
      "o": "ev_expedition",
      "n": "Hero Expedition",
      "s": "od 1411 dál",
      "t": "Pustí tě hned. Normal 1426 se otevře po N88-10.",
      "z": "ted"
     }
    ]
   },
   {
    "nadpis": "Kam umíráš, to řeš"
   },
   [
    "Na salvy střel: zkus místo Celestial Band druhý Dragon Ring (Projectile Resistance +12 % místo +6 %) nebo Bull Ring.",
    "Na těžké kapitoly jsou odolnější zbroje Phantom Cloak (střely) a Golden Chestplate (oheň, opakované zásahy). Podívej se, jestli to není jedna z těch dvou červených zbrojí Lv.1 v batohu.",
    "V Infernu 12 a 13 rozhodují drahokamy: zvedej je nejdřív ve zbrani, Spiritu 1, medailonu a knize. Tam dávají skoro o 50 % vyšší skóre než jinde (Lv.29: 1 450 proti 990)."
   ],
   {
    "nadpis": "Poslední místnost N88"
   },
   {
    "rada": [
     "multishot",
     "ricochet",
     "critmaster",
     "attack",
     "invincible",
     "slow"
    ],
    "text": "Jen okamžitá síla a přežití. Smart a Greed neber, na 10 místností se nevrátí."
   },
   [
    "Geogonův štít střídej se Shadexem, když jdeš kladivem na tělo."
   ],
   {
    "odkaz": [
     [
      "stage",
      "Přehled kapitol"
     ],
     [
      "skilly",
      "Skilly v běhu"
     ],
     [
      "drahokamy",
      "Drahokamy"
     ]
    ]
   }
  ],
  "zdroj": "Zdroj: Gemini Notebook, 13. 12. 2026, zkontrolováno podle účtu a tabulek wiki."
 },
 {
  "id": "farmeni",
  "skupina": "Kapitoly a farmení",
  "ikona": "x_g58",
  "nazev": "Farmení",
  "znamka": "ted",
  "plna": true,
  "otazka": "Kam dávat energii a Quick Raid na N88, H62 a i12?",
  "kratce": "Quick Raid jde jen na hotové kapitoly, tedy do N87, H61 a i11. Základ: H60 (zbraně na Trident, dost peří a XP) a i11 (zbraně a útočné kameny pro Magmara).",
  "obrazky": [
   {
    "obr": "s_drak",
    "popis": "Magmar chce útočné kameny (280/400), Geogon a Shadex obranné – oboje padá jen v Hero a Inferno.",
    "kde": "Dragon Magic (draci)"
   },
   {
    "obr": "s_kridla",
    "popis": "Peří na křídla (modré pírko 1 098) padá v Inferno.",
    "kde": "Křídla → Level Up"
   },
   {
    "obr": "s_hero_altar",
    "popis": "Bloodthirst Stone (červený kámen) – zbylo ti 850.",
    "kde": "Talent → Altar"
   }
  ],
  "bloky": [
   {
    "nadpis": "Quick Raid podle toho, co chceš"
   },
   {
    "tab": [
     [
      "Chci",
      "Kapitola",
      "Co dostaneš"
     ],
     [
      "Zbraně na Trident",
      "Hero 60",
      "zbraň + náramek, Defense kameny, 10–15 peří, 12–16 písku, 413–620 tis. XP"
     ],
     [
      "Kameny pro Magmara",
      "Inferno 11",
      "Attack kameny, zbraň + spirit, 8–13 peří, 15–18 písku"
     ],
     [
      "Kameny pro Geogona a Shadexe",
      "Hero 60 nebo Inferno 10",
      "Defense kameny, v i10 prsten + kniha"
     ],
     [
      "Knihy",
      "Hero 59, po dohrání Hero 62",
      "kniha + spirit, na H62 kniha + prsten"
     ],
     [
      "Vejce Flaming Ghost",
      "Hero 27",
      "Crit Damage do Pet Parku, k tomu zbraň + kniha"
     ],
     [
      "Legendary totem",
      "Normal 81–87",
      "nejvíc XP, ale žádné kameny na draky ani Bloodthirst Stone"
     ]
    ]
   },
   {
    "nadpis": "Ručně, když máš energii navíc"
   },
   [
    "Nejvíc XP a šance na Legendary totem: N83 (10 místností) nebo N86 (20).",
    "Nejvíc zlata, Epic výbava a drahokamy: i7 (10 místností) nebo i10 (20). Až projdeš i14, bude nejlepší ona."
   ],
   {
    "nadpis": "Každý den"
   },
   [
    "Nejdřív denní eventy, potom 7 Quick Raidů: třeba 4× H60 a 3× i11. Když dokončuješ vejce, vyměň část za H27.",
    "Soulsmith Essence (chybí 808) ber z rozebraných spiritů, prstenů a Flying Bullets. Zbraně, zbroje a náramky nerozebírej."
   ],
   {
    "odkaz": [
     [
      "stage",
      "Celý přehled kapitol"
     ],
     [
      "rutina",
      "Denní rutina"
     ]
    ]
   }
  ],
  "zdroj": "Zdroj: Gemini Notebook, 8. a 13. 12. 2026, opraveno podle tabulek Quick Raid na archero.wiki.",
  "plnaPozn": "Odpověď je z 8. 12. pro N83 / H58 / i10. Nové kapitoly má Stručně. Dvě věci v ní neplatí: i9 dává Balance a i10 Defense Dragonite, a peří i Crystal Sand padají také v Normal."
 },
 {
  "id": "skilly",
  "skupina": "Kapitoly a farmení",
  "ikona": "sk_multishot",
  "nazev": "Skilly – tier list",
  "plna": true,
  "plnaPozn": "Text obsahuje čtyři odpovědi: tier list, jeho doplnění, Smart a skilly ze sigilů a kladiva. V doplnění notebook po mém upozornění opravil pořadí (Diagonal Arrows z S+ na S, Side Arrows z A na B, Wingman z C na B). Ve stručné verzi už je opravené pořadí.",
  "otazka": "Které skilly v běhu jsou nejlepší a jak vybírat?",
  "kratce": "Nejdřív víc zásahů (Multishot, Ricochet), potom Crit Master a Attack Boost zhruba 1 : 1, rychlost útoku stačí 1–2×. Seřazeno pro Wukonga s Celestial Might, postup N88 / H62 / i12.",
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
   {
    "nadpis": "Skilly z tvého kladiva Celestial Might"
   },
   {
    "karty": [
     {
      "o": "sk_lightning",
      "n": "Posílení blesku",
      "s": "Tier S",
      "t": "V bleskové formě zvyšuje poškození s každým dalším zásahem. Ber vždy.",
      "z": "ano"
     },
     {
      "o": "sk_hammer",
      "n": "Létající kladiva",
      "s": "Tier A",
      "t": "Každých 9 s hodí 6 bleskových kladiv, která prolétnou nepřáteli a mají crit.",
      "z": "ano"
     },
     {
      "o": "sk_thunder",
      "n": "Přepínání forem",
      "s": "Tier C",
      "t": "Blesková forma bez časového limitu. Na bosse ne, v dlouhých kapitolách se zdmi ano. Kladivo při něm bije jen zblízka.",
      "z": "mozna"
     }
    ]
   },
   {
    "nadpis": "Arcana skilly (ze sigilů)"
   },
   "V běhu se ti nabídnou jen ty, které máš vložené v Battle Arcana (Equipment → Sigil). Ve videu ze 7. 12. máš vložené tyhle tři:",
   {
    "foto": "s_arcana",
    "popis": "Nahoře vložené sigily, pod nimi všech 10 Arcana sigilů. Tvoje tři svítí."
   },
   {
    "karty": [
     {
      "o": "sk_a_summon",
      "n": "Master Summoner *",
      "s": "Tier B · máš ★★★",
      "t": "2 klony při vstupu do místnosti. Když přivolaný pomocník zanikne, vybuchne. Plně se vyplatí jen s dalšími přivolávači.",
      "z": "mozna"
     },
     {
      "o": "sk_a_rim",
      "n": "Spinning Rim *",
      "s": "Tier C · máš ★★★",
      "t": "2 kotouče, Circle se změní na kotouče. Smysl má jen tehdy, když bereš skilly Circle. Ty ti notebook radí vynechat.",
      "z": "ne"
     },
     {
      "o": "sk_a_fel",
      "n": "Felflare Descent",
      "s": "Tier C až F · máš ★★★",
      "t": "Ohnivý démon, klony +20 % poškození. Bez sestavy s přivolávači podle notebooku spíš překáží.",
      "z": "ne"
     }
    ]
   },
   {
    "pozor": "Doporučení: Felflare Descent a Spinning Rim z Battle Arcana vyndej, pokud nehraješ na přivolávače nebo Circle. Jejich stálé bonusy ti zůstanou i bez vložení a v běhu ti nebudou brát místo lepším skillům."
   },
   {
    "nadpis": "Arcana, které ještě nemáš"
   },
   {
    "karty": [
     {
      "o": "sk_a_war",
      "n": "War Frenzy *",
      "s": "Tier S · daleko",
      "t": "Útok, crit a léčení výš, úhyb −20 %. Crit Damage +50 % (na měsíci +80 %), léčení +30 %. Sigil odemkneš, až budeš mít na měsíci sigily Rage, Crit Master a Bloodthirst. Rage ti ještě chybí, na Crit Master máš 3/30 úlomků.",
      "z": "nechat"
     },
     {
      "o": "sk_a_aura",
      "n": "Destruction Aura *",
      "s": "Tier S · daleko",
      "t": "Nepřátelé v auře dostávají o 18 % víc. Sigil odemkneš, až budeš mít na měsíci sigily Crit Aura, Speed Aura, úhybnou auru a léčivou auru.",
      "z": "nechat"
     },
     {
      "o": "sk_a_cryo",
      "n": "Cryocharge *",
      "s": "Tier B · máš 20/30",
      "t": "Ledová vlna zmrazí nepřátele kolem tebe. Nepotřebuje k tomu žádný další skill. Máš 20/30 úlomků, takže ji odemkneš nejdřív.",
      "z": "ted"
     },
     {
      "o": "sk_a_sword",
      "n": "Infinite Sword Light *",
      "s": "Tier B · máš 1 ze 4 podmínek",
      "t": "3 meče zaútočí samy každých 5 s. Sigil odemkneš, až budeš mít na měsíci všechny čtyři sigily Strike. Frost Strike už tam máš, Blazing a Toxic mají 5 hvězd, Bolt 3.",
      "z": "mozna"
     },
     {
      "o": "sk_a_frigid",
      "n": "Frigid Frost *",
      "s": "Tier B",
      "t": "Štíty zraňují a střílejí mrazivý paprsek. Potřebuje Shield Guard. Začátkem roku 2026 ho hra oslabila.",
      "z": "nechat"
     },
     {
      "o": "sk_a_shower",
      "n": "Arrow Shower *",
      "s": "Tier B · máš 0/30",
      "t": "Zásah občas spustí déšť šípů. Plošné poškození. Sigil potřebuje 30 úlomků, máš 0.",
      "z": "nechat"
     },
     {
      "o": "sk_a_swift",
      "n": "Protiúder po úhybu",
      "s": "bez hodnocení · máš 0/30",
      "t": "Úhyb +15 %, po úhybu 5 mečů. Desátý Arcana skill z verze 8.3. Notebook k němu neměl název ani hodnocení, popis je z wiki.",
      "z": "nechat"
     }
    ]
   },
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
  "id": "kladivo",
  "skupina": "Kapitoly a farmení",
  "ikona": "i_might",
  "nazev": "Celestial Might",
  "znamka": "ok",
  "plna": [
   "kladivo",
   "kladivo_formy"
  ],
  "otazka": "Jak hrát s Celestial Might a Wukongem – formy, blesky, skilly?",
  "kratce": "Kladivo má dvě formy: Hammer (zdálky hod přes zeď, zblízka plošný úder) a Lightning (kopí přes všechny zdi). Dělej stutter step, nabij Thundering Glory, přepni do Lightning, vyčisti cíle za zdí a vrať se. Celestial kusy se navzájem podporují přes Chain Lightning a momentum.",
  "obrazky": [
   {
    "obr": "i_might",
    "popis": "Celestial Might M+2 Lv.98 – tvoje zbraň.",
    "kde": "Výbava → zbraň (rozklikni pro popis forem)"
   },
   {
    "obr": "s_hero_wukong",
    "popis": "Wukong ★3 v Golden Eyes, 60/80 úlomků na ★4 (stav 7. 12.; 10. 12. už ★4, 16/120 na ★5).",
    "kde": "Hero → Wukong"
   },
   {
    "obr": "i_kolaz_vybava",
    "popis": "Celestial kusy na sobě – podporují se přes Chain Lightning.",
    "kde": "Výbava"
   }
  ],
  "bloky": [
   {
    "tab": [
     [
      "Forma",
      "Kdy",
      "Co dělá"
     ],
     [
      "Hammer – Thunderthrow (zdálky)",
      "nepřítel je daleko",
      "pomalá silná střela s bleskem; těsně u zdi letí přes zeď"
     ],
     [
      "Hammer – Stormsmash (zblízka)",
      "nepřítel je blízko",
      "široký úder; od LE každý zásah zvedá dmg a spotřebuje momentum"
     ],
     [
      "Lightning – Boltspear",
      "po nabití Thundering Glory tlačítkem",
      "jen kopí na dálku, prochází nepřáteli i zdmi; od ALE spouští Holy Touch"
     ]
    ]
   },
   {
    "nadpis": "Jak hrát v místnosti"
   },
   [
    "Stůj u zdi a střílej přes ni.",
    "Stutter step: po každém hodu krátký pohyb nebo ťuknutí – kladivo má jen 60 % rychlost útoku, rozdíl je velký.",
    "Když se nabije Thundering Glory, přepni do Lightning, vyčisti cíle za zdmi (nabíjí momentum) a vrať se na kladivo.",
    "Zblízka útoč z maximálního dosahu úderu, ne tělo na tělo.",
    "M+2 bonus: v každé místnosti roste Crit Chance až +28 % a crit dmg až +50 % podle počtu zásahů."
   ],
   {
    "nadpis": "Skilly v běhu"
   },
   {
    "tab": [
     [
      "",
      "Brát",
      "Vyhnout se"
     ],
     [
      "Skilly zbraně",
      "každých 9 s 6 průrazných kladiv (nejlepší); zásah Boltspear spouští Thunderthrow nebo Chain Lightning",
      "volné přepínání forem na bosse a v krátkých kapitolách (rozpis níž)"
     ],
     [
      "Šípy",
      "Diagonal Arrow, Multishot, odraz od zdi",
      "Front Arrow (sníží dmg všech útoků), Ricochet + Piercing dohromady"
     ],
     [
      "Staty",
      "rychlost střel, Attack Boost, Crit, 1–2× rychlost útoku",
      "Speed aura a víc aur – rozbije rytmus stutter stepu"
     ]
    ]
   },
   {
    "nadpis": "Skill na volné přepínání forem – brát?"
   },
   {
    "tab": [
     [
      "Kde",
      "Brát?",
      "Proč"
     ],
     [
      "N88, H63 a další Boss",
      "Ne",
      "Na bosse stačí běžné nabití bleskové formy. Místo vezmi Multishot, Crit Master nebo létající kladiva."
     ],
     [
      "Dlouhé kapitoly s hodně zdmi",
      "Ano, když není nic z Tier S a A",
      "Kopí letí přes všechny zdi pořád, ne jen chvíli."
     ],
     [
      "Farmení u přivolávacích věží",
      "Ano",
      "V kladivové formě věž z dálky nezničíš a moby se rodí dál."
     ]
    ]
   },
   "Cena za to: kladivová forma potom bije jen zblízka, takže přijdeš o hod přes zeď. Nejlíp funguje společně s posílením blesku.",
   {
    "pozor": "Tři skilly zbraně má wiki jen japonsky – ve hře je poznáš podle popisu. Formy a efekty jsou podle wiki, zkontroluj je v popisu zbraně."
   },
   {
    "nadpis": "Wukong"
   },
   [
    "Hůl Goldwish Cudgel letí přes zdi a díky ★1 se odráží – střílej kolmo ke zdi.",
    "Slabina: kontaktní poškození. K bossům na tělo jen se štítem draka Shadex nebo během Wukongovy otočky holí (imunita na střely).",
    "★3 (podle hry): +25 % dmg nepřátelům pod 30 % HP – doráží načaté moby."
   ],
   {
    "nadpis": "Celestial kusy spolu"
   },
   [
    "Sada nemá klasický bonus za počet kusů – podporují se přes Chain Lightning a momentum.",
    "Warplate: Chain Lightning při útoku, redukce dmg a trvale víc dmg za zabité.",
    "Bracer: na 8 s božstvo s Chain Lightning, kontaktní dmg −20 % (kryje Wukonga).",
    "Band: Chain Lightning +15 %. Talisman: Lightning Shield (20 % Max HP), po jeho rozbití rychlost útoku a crit dmg."
   ]
  ],
  "zdroj": "Zdroj: tvůj Gemini Notebook (archero.wiki – Celestial Might, Wukong, skilly; data 2024–2025), 8. 12. 2026."
 },
 {
  "id": "rutina",
  "skupina": "Každý den a eventy",
  "ikona": "x_g55",
  "nazev": "Denní rutina",
  "znamka": "ted",
  "plna": true,
  "plnaPozn": "Odpověď z 10. 12. 2026 (dvě otázky: denní plán + doplnění o reset, gemy, Quick Raid a top 5). Cenu dokupu energie ověř ve hře – dřívější odpověď psala 60/80/100 gemů za nákup, tahle 60. Quick Raid: od 13. 12. platí Hero 60 a Inferno 11, viz Farmení.",
  "otazka": "Co mám každý den odjet a udělat? (stav 10. 12.)",
  "kratce": "Ráno: klan → odměny a karty → oltář → Hero Patrol → Estate a Monster Farm. Pak denní eventy podle dne, Quick Raidy a Expedition. Před resetem (asi 17:00, ověř v Daily Quests) truhly úkolů. Gemy: denně ~230–330, příjem ~200–250 – máš 30 884 (13. 12.), rezerva 10 000 drží.",
  "obrazky": [
   {
    "obr": "s_daily",
    "popis": "Daily Pack – Supply Pack je zdarma (30 gemů + Evolution Chip – ikona sušenky), vybírej ho denně.",
    "kde": "Shop (truhla vlevo dole) → Daily Pack"
   },
   {
    "obr": "s_talenty",
    "popis": "Modlitba (Pray) je v záložce Altar. Talenty stojí, dokud nemáš level 109.",
    "kde": "Talent (šipka na spodní liště) → Altar"
   },
   {
    "obr": "s_eventy",
    "popis": "Denní eventy: Hero Duo, Mystery Mine, Empyrium Trial…",
    "kde": "Events (terč vpravo dole)"
   },
   {
    "obr": "s_lifetime",
    "popis": "Lifetime Privilege Card: Quick Raid i na denní eventy, Skill Lock.",
    "kde": "Shop → Subscription Privileges"
   }
  ],
  "bloky": [
   {
    "nadpis": "Když máš jen 5 minut (top 5)"
   },
   [
    "Clan – otevřít (spustí Clan Quests) a hromadně zrychlit vejce.",
    "Talent → Altar → Pray, Hero Patrol, v Shopu 50 gemů + úlomek z Permanent Privilege Card.",
    "Estate → Collect All, v Hatchery požádat klan o pomoc.",
    "Quick Raid kapitoly + denní eventy přes Quick Raid (Lifetime karta).",
    "Quests → Daily Quests – vybrat truhly (150 Activity)."
   ],
   {
    "nadpis": "Ráno – úvodní kolečko (5 minut)"
   },
   {
    "tab": [
     [
      "Krok",
      "Kde ve hře",
      "Co přinese"
     ],
     [
      "1. Klan jako první",
      "World → Clan",
      "Clan Quests se počítají až po otevření; 3× denně výměna úkolu zdarma; zrychlit vejce = +3 Clan Points za vejce"
     ],
     [
      "2. Klanový event",
      "Clan → Event → Monster Treasure (2 energie)",
      "kosti a maso – hned odevzdat do klanu"
     ],
     [
      "3. Odměny a karty",
      "Shop → Daily Pack, Permanent Privilege Card, Login Gifts",
      "50 gemů + náhodný úlomek hrdiny, Supply Pack (30 gemů + Evolution Chip)"
     ],
     [
      "4. Modlitba",
      "Talent → Altar → Pray",
      "dočasný buff – modli se PŘED vybráním Hero Patrolu"
     ],
     [
      "5. Hero Patrol",
      "hlavní obrazovka vlevo od Play",
      "sbírá až 72 h; s kartami +20 % a +120 min"
     ],
     [
      "6. Estate",
      "World → Estate → Collect All, Exchange",
      "Dew a Gold Leaf do Fountain; v Exchange jen ×3 (×2), ×1 vynech; Visit = cizí ×3 směny"
     ],
     [
      "7. Monster Farm",
      "Estate → Hatchery / Pet Park, Monster Arena",
      "4 vejce + pomoc klanu, 2× reklama; v Boss parku kameny a poklad; 5 návštěv cizích farem; Slot Machine netočit; Arena denní truhla a zápasy"
     ]
    ]
   },
   {
    "nadpis": "Denní eventy podle dne (Events)"
   },
   {
    "tab": [
     [
      "Den",
      "Event",
      "Cena",
      "Proč"
     ],
     [
      "Denně",
      "Hero Duel (až 10×)",
      "3 energie; za gemy ne",
      "Honor Stones do Honor Shopu, týdenní úkoly"
     ],
     [
      "Denně",
      "aktuální dočasný event (Hunt Bounty, Empyrium Trial…)",
      "podle eventu",
      "S úlomky, křídla, Empyrium, klíče"
     ],
     [
      "Po, St, Pá (+ Ne)",
      "Up-close Dangers",
      "2× 10 energie; dokup 100 gemů vynech",
      "nejvíc XP na level 110, zlato, Brave Emblem, Dew, Gold Leaf"
     ],
     [
      "Po, St, Pá (+ Ne)",
      "Ancient Maze",
      "20 energie + 2. vstup 100 gemů – NIKDY nevynechat",
      "Soulstones, úlomky hrdinů, Evolution Chip"
     ],
     [
      "Po, St, Pá (+ Ne)",
      "Evil Dungeon",
      "10 energie; dokup 150 gemů ne",
      "Bloodthirst Stone na Equipment Altar 54 → 60 (máš 173), runy"
     ],
     [
      "Po, St, Pá (+ Ne)",
      "Infinite Challenge (pár her za sezónu)",
      "2× 5 energie",
      "sezónní odměny podle nejlepšího výsledku"
     ],
     [
      "Út, Čt, So (+ Ne)",
      "Flying Bullets",
      "2× 5 energie; dokup 50 gemů vynech",
      "XP, scrolly, výbava na Soulsmith Essence"
     ],
     [
      "Út, Čt, So (+ Ne)",
      "Mystery Mine",
      "2× 10 energie",
      "drahokamy (jewely) a lupy"
     ],
     [
      "Út, Čt, So (+ Ne)",
      "Hero Duo (3×)",
      "0 energie",
      "gemy, XP, Honor Stones"
     ]
    ]
   },
   {
    "pozor": "Neděle = všechny eventy naráz. Zlata máš 125 mil., takže Up-close Dangers klidně přes Quick Raid (ruční hra dávala víc zlata jen kvůli ruletě)."
   },
   {
    "nadpis": "Energie, Quick Raid, Expedition"
   },
   [
    "Level 109 už máš, takže dokup energie za gemy omez na dny, kdy farmíš k eventu.",
    "Quick Raid 7× denně (3 + Lifetime 3 + Permanent 1). Základ: Hero 60 a Inferno 11. Hero 27 jen kvůli vejcím Flaming Ghost.",
    "Expedition (0 energie): 4 pokusy denně; před resetem měj pod 10 energie na Expedition, jinak nedostaneš denní.",
    "Úlomky relikvií padají denně jen do ~65 kusů – potom už nic do resetu."
   ],
   {
    "nadpis": "Gemy za den (plán z notebooku)"
   },
   {
    "tab": [
     [
      "Den",
      "Základ",
      "S dokupy",
      "Příjem"
     ],
     [
      "Po, St, Pá",
      "~330 (Pray 50 + energie 180 + Maze 100)",
      "~430",
      "~190–250"
     ],
     [
      "Út, Čt, So",
      "~230",
      "~280",
      "~190–250"
     ],
     [
      "Ne",
      "~330",
      "~480",
      "~190–250"
     ]
    ]
   },
   [
    "Když šetříš, vynech od nejmenší ztráty: dokupy Up-close Dangers a Flying Bullets → Hero Duel za gemy → Pray za 50 gemů → dokup energie. 2. vstup do Ancient Maze nech vždy."
   ],
   {
    "nadpis": "Před resetem"
   },
   [
    "Reset podle wiki 1:00 JST = 17:00 v zimě, 18:00 v létě. Ověř odpočet v Quests → Daily Quests (některé eventy ukazují půlnoc podle telefonu).",
    "Daily Quests: 150 Activity = všechny truhly (úkol „Purchase 1 time“ vynech).",
    "Weekly Quests a obchody končících eventů – utratit měnu včas."
   ],
   {
    "odkaz": [
     [
      "obchody",
      "Týdenní a měsíční nákupy"
     ],
     [
      "denni",
      "Denní eventy"
     ],
     [
      "farmeni",
      "Kam s Quick Raidem"
     ]
    ]
   }
  ],
  "zdroj": "Zdroj: tvůj Gemini Notebook (archero.wiki + dokument o účtu 10. 12. 2026). Dny, ceny a čas resetu podle wiki – ve hře se můžou lišit."
 },
 {
  "id": "denni",
  "skupina": "Každý den a eventy",
  "ikona": "ev_maze",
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
  "id": "eventy",
  "skupina": "Každý den a eventy",
  "ikona": "x_g29",
  "nazev": "Eventy a gemy",
  "znamka": "ted",
  "plna": [
   "eventy",
   "co_gemy"
  ],
  "plnaPozn": "Evil Dungeon: tady priorita 3 (dokup se nevyplatí), v Denní rutině ho notebook radí hrát za energii kvůli Bloodthirst Stone – obojí platí: hrát zdarma, gemy ne. Sky Castle a Thunderdome wiki nezná. Druhý text je nový (13. 12.): kolik gemů a zlata si nechat.",
  "otazka": "Kolik gemů dávat do kterého eventu a co se vyplatí?",
  "kratce": "Asi 400 gemů týdně na 2. vstup do Ancient Maze. Máš 30 884 gemů, rezervu 10 000 až 15 000 drž na Vánoce a velké eventy. Guard the Crystal hraj jen zdarma, k další odměně (2 900) ti chybí 532 bodů.",
  "obrazky": [
   {
    "obr": "s_eventy",
    "popis": "Eventy ve hře.",
    "kde": "Events (terč vpravo dole)"
   }
  ],
  "bloky": [
   {
    "tab": [
     [
      "Event",
      "Gemy týdně",
      "Priorita",
      "Proč"
     ],
     [
      "Ancient Maze",
      "400 (4× 2. vstup)",
      "1",
      "Wukong ★5, Hero Assist, Hero Altar"
     ],
     [
      "Hero Duo",
      "0 (zisk 300–400)",
      "1",
      "0 energie, gemy, Honor Stones"
     ],
     [
      "Expedition",
      "0",
      "1",
      "pod 10 lahviček před resetem"
     ],
     [
      "Empyrium Trial (když běží)",
      "0–600 (1. dokup 200)",
      "1",
      "prázdné Empyrium = největší přínos"
     ],
     [
      "Legendary Challenge (když běží)",
      "300–700",
      "1",
      "trvalé medaile, Challenge Shop"
     ],
     [
      "Demon King Clash (když běží)",
      "300–700",
      "1",
      "S/SS křídla, outfity, Empyrium"
     ],
     [
      "Age of Voyages (když běží)",
      "280–560",
      "1",
      "vrací víc gemů zpět"
     ],
     [
      "Up-close Dangers",
      "0",
      "2",
      "dokup už ne, level 109 máš"
     ],
     [
      "Flying Bullets",
      "0–200",
      "2",
      "max 1. dokup 50"
     ],
     [
      "Mystery Mine",
      "0",
      "2",
      "dokupy ne"
     ],
     [
      "Monster Arena, Monster Treasure",
      "0",
      "2",
      "jen zdarma, Clan Points"
     ],
     [
      "Hero's Trial",
      "0 (max 200)",
      "2",
      "jen těsný milník"
     ],
     [
      "Backpack Battle, Top Battle",
      "0–200",
      "2",
      "jen jistá S odměna"
     ],
     [
      "Guard the Crystal",
      "0–100",
      "2",
      "3. vstup jen kvůli milníku"
     ],
     [
      "Hero Duel",
      "0",
      "3",
      "za energii na úkoly; 30/60 gemů ne"
     ],
     [
      "Evil Dungeon",
      "0",
      "3",
      "hrát za energii, dokup 150 ne"
     ],
     [
      "Infinite Challenge",
      "0",
      "3",
      "po dobrém skóre už ne"
     ],
     [
      "Fortress Frontline",
      "0",
      "3",
      "LE totemy padají v kapitolách"
     ],
     [
      "Fishing Fiesta, Ancient Cave, Hunt Bounty, Gift Tower, rulety",
      "0",
      "2–3",
      "nikdy naslepo do náhody, jen dorovnat milník"
     ]
    ]
   },
   {
    "pozor": "Revive za gemy a balíčky v eventech skoro nikdy. Výjimka: dokupy vstupů u velkých eventů (LC, Demon King Clash, Age of Voyages), kde se gemy vrací v odměnách."
   },
   {
    "nadpis": "Na co gemy mimo eventy"
   },
   {
    "tab": [
     [
      "Na co",
      "Verdikt",
      "Proč"
     ],
     [
      "Ancient Maze, 2. vstup",
      "vždy",
      "Soulstones, úlomky, Evolution Chip"
     ],
     [
      "Mysterious Mage",
      "levné karty",
      "klíče do 100 gemů, úlomky a kupóny za 50"
     ],
     [
      "Pray u oltáře (50)",
      "ano",
      "před vybráním Hero Patrolu"
     ],
     [
      "Dokup energie",
      "jen při farmení k eventu",
      "první dobití stojí 60, další 80 a 100 (ověř ve hře)"
     ],
     [
      "Downgrade kladiva před Tridentem",
      "1 000 stranou",
      "2× 500 gemů"
     ],
     [
      "Prismastone klíče",
      "jen Rebate nebo rate-up",
      "mimo event nikdy"
     ],
     [
      "Truhly, Skylight Wish, rulety",
      "ne",
      "10–40 tisíc gemů za jednu věc"
     ],
     [
      "Hero Duel za gemy, zlato za gemy",
      "ne",
      "Hero Duel hraj za energii"
     ]
    ]
   },
   [
    "Celá karta ke každému eventu (cena, co padá, gemy, hrdina, nejčastější chyba) je v „Celá odpověď“."
   ]
  ],
  "zdroj": "Zdroj: tvůj Gemini Notebook (archero.wiki + stav účtu 10. 12. 2026). Ceny podle wiki – ve hře se můžou lišit."
 },
 {
  "id": "gourmet",
  "skupina": "Každý den a eventy",
  "ikona": "x_g33",
  "nazev": "Gourmet Feast – co koupit",
  "znamka": "ted",
  "plna": [
   "co_gourmet",
   "gourmet"
  ],
  "plnaPozn": "V první odpovědi je chyba: 10 úlomků Nocturne Wings na ★1 nestačí, podle wiki chybí asi 24. Proto má přednost Unicorn.",
  "otazka": "Co koupit v obchodě Gourmet Feast?",
  "kratce": "Máš 5 792 měny. Každý den vyber gemy za 1 a nech si 5 000 na Empyrean Unicorn ×20: chybí ti 5 úlomků a další hvězda je hned. Event končí kolem 19. 12.",
  "obrazky": [],
  "bloky": [
   {
    "nadpis": "Kupuj v tomhle pořadí (máš 5 792)"
   },
   {
    "cislovat": true,
    "karty": [
     {
      "o": "x_g11",
      "n": "Gems ×10",
      "s": "1",
      "t": "Každý den.",
      "z": "ano"
     },
     {
      "o": "x_g36",
      "n": "Empyrean Unicorn ×20",
      "s": "5 000",
      "t": "Máš 45/50. Hvězda hned: Attack +149, HP +746. Na ★3 se otevře další skill.",
      "z": "ted"
     },
     {
      "o": "sk_aspd",
      "n": "Zlatý sigil (Attack Speed)",
      "s": "3 200",
      "t": "Když ještě vyděláš. Přidá body do Faith.",
      "z": "mozna"
     },
     {
      "o": "x_g57",
      "n": "Random Hero Shards ×5",
      "s": "320",
      "t": "Za drobné poslední den.",
      "z": "mozna"
     }
    ]
   },
   {
    "nadpis": "Zadarmo nebo skoro zadarmo"
   },
   {
    "karty": [
     {
      "o": "x_g11",
      "n": "Packs: balíček za 100 Stellarite",
      "s": "3× po 1 denně",
      "t": "Stellarite máš 300. Jeden dá 3 lístky, 300 gemů, 2 Prismastone klíče a 50 000 zlata.",
      "z": "ted"
     }
    ]
   },
   {
    "nadpis": "Nekupuj"
   },
   {
    "karty": [
     {
      "o": "x_g16",
      "n": "Nocturne Wings ×10",
      "s": "5 000",
      "t": "Na ★1 chybí asi 24 úlomků, jeden nákup nic nedokončí.",
      "z": "ne"
     },
     {
      "o": "x_g18",
      "n": "S Empyrium ×10",
      "s": "5 000",
      "t": "Die of Destiny by měla 44/60, pořád nic.",
      "z": "ne"
     },
     {
      "o": "x_g15",
      "n": "Judgment Wings ×6",
      "s": "6 000",
      "t": "Máš 12/80.",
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
      "o": "x_g35",
      "n": "Pet Awakening Core",
      "s": "4 000",
      "t": "Máš 15, teď jich stačí.",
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
      "o": "x_g51",
      "n": "Random SS Dragon",
      "s": "27 500",
      "t": "Nedosažitelné.",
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
      "t": "Nedosažitelné.",
      "z": "ne"
     },
     {
      "o": "x_g46",
      "n": "Lv.6 a Lv.8 Jewel",
      "s": "7 200 / 11 200",
      "t": "Moc drahé.",
      "z": "ne"
     },
     {
      "o": "x_g58",
      "n": "Evolution Chip ×100",
      "s": "240",
      "t": "Máš jich 24 310.",
      "z": "ne"
     }
    ]
   },
   {
    "pozor": "Lístky za 200 gemů dokupuj jen na konci, když ti k jisté věci chybí pár stovek."
   }
  ],
  "zdroj": "Gemini Notebook 11. a 13. 12. 2026, zůstatek z tvého videa, cena hvězdy křídel z archero.wiki."
 },
 {
  "id": "crystal",
  "skupina": "Každý den a eventy",
  "ikona": "x_g54",
  "nazev": "Guard the Crystal",
  "znamka": "ok",
  "plna": true,
  "plnaPozn": "Anglické názvy věží a pastí jsem na webu nenašel (jen videa bez textu) – jsou japonsky s překladem. Pošli snímek nabídky „+“ ve hře a doplním je.",
  "otazka": "Jak hrát Guard the Crystal, jaké věže a kolik do toho dát gemů?",
  "kratce": "Tower defense: 2 vstupy denně za 5 energie (+1 za 100 gemů), body se mažou v pondělí, cíl 3 600 bodů. Ber rotující čepele + bažinnou past + dělovou věž. Hrdina Zeus, zbraň Celestial Might, mazlíček Frothy Capy. Gemy jen na 3. vstup, když by utekl milník – revive ani balíčky ne.",
  "obrazky": [
   {
    "obr": "s_eventy",
    "popis": "Denní a dočasné eventy.",
    "kde": "Events (terč vpravo dole)"
   }
  ],
  "bloky": [
   {
    "nadpis": "Jak to funguje"
   },
   [
    "2 pokusy denně po 5 energii, 3. za 100 gemů. Body (1 za nepřítele) se resetují každé pondělí – odměny vyber v neděli.",
    "Mapy na 10 nebo 15 vln (15 vln = přes 300 bodů). Prohra = krystal na 0 nebo smrt hrdiny (1 oživení).",
    "Modré kameny za zabití (1 mob, 20 boss) se sbírají samy, mince (XP hrdiny) ručně. Po startu „+“ → vybereš 3 druhy věží/pastí na celou hru.",
    "Věž jde 3× vylepšit (max Lv.4) a pokaždé vybíráš skill. Věže blokují nepřátele i jejich střely, tvoje střely projdou. Nesmí stát vedle sebe; pasti bez limitu."
   ],
   {
    "nadpis": "Věže a pasti"
   },
   [
    "Názvy věží a pastí jsou doslovný překlad z wiki, ve hře se můžou lišit."
   ],
   {
    "tab": [
     [
      "Věž / past",
      "Cena",
      "Kdy"
     ],
     [
      "Spinning Blade Tower – rotující čepele",
      "30 (+30/40/50)",
      "hlavní věž; bez 1. upgradu slabá – skill ledový meč"
     ],
     [
      "Turret – dělová věžička",
      "50",
      "nejlepší start na těžkých mapách, pálí přes zdi; meteory"
     ],
     [
      "Axe Tower – sekerová věž",
      "40",
      "3× dmg do velkých a bossů, s bažinou"
     ],
     [
      "Arrow Tower – šípová věž",
      "30",
      "levná, dlouhý dosah"
     ],
     [
      "Gear Tower – ozubená kola",
      "50",
      "dlouhé rovné chodby"
     ],
     [
      "Teleport Tower",
      "30",
      "vrací moby na start (ne bossy), ~5 kusů zablokuje cestu"
     ],
     [
      "Totem Tower",
      "20",
      "přitáhne moby; nikdy přímo před krystal"
     ],
     [
      "Fire / Stone / Mine / Electromagnetic Tower",
      "40",
      "oheň, valící kámen, miny, řetězové blesky – doplňky"
     ],
     [
      "Swamp Trap – bažinná past",
      "15",
      "nejlepší past, zpomaluje"
     ],
     [
      "Electromagnetic / Poison Mist / Spike Trap",
      "20",
      "omráčení / jed (řídce) / bodce – bodce nebrat"
     ]
    ]
   },
   {
    "nadpis": "Postup"
   },
   [
    "Výběr: rotující čepele + bažinná past + dělová věž (rovné chodby → ozubená kola, druhá cesta → teleporty).",
    "Na těžké mapě nejdřív bažina + dělová/sekerová/šípová věž, až pak čepele a hned upgrade.",
    "Věže šachovnicí, mezery bažinou; schovávej se za věže.",
    "Trik: na 15vlnové mapě se v 15. vlně nech zabít – mapa ti zůstane na další vstup.",
    "Skilly hrdiny: elementární (Elemental Upgrade, Elemental Burst) první."
   ],
   {
    "tab": [
     [
      "Slot",
      "Z tvého účtu"
     ],
     [
      "Hrdina",
      "Zeus (nebo Taranis, Wukong)"
     ],
     [
      "Zbraň",
      "Celestial Might"
     ],
     [
      "Mazlíček",
      "Frothy Capy"
     ],
     [
      "Draci",
      "Magmar, Geogon, Shadex"
     ]
    ]
   },
   {
    "nadpis": "Odměny a gemy"
   },
   [
    "Medaile: 3 sezóny s 3 000+ bodů = Attack +120, s 4 000+ = Attack +400 (trvale).",
    "V obchodu eventu ber: úlomky Empyrium → S úlomky hrdinů (Wukong ★5) → klíče → Bloodthirst Stone a Winged Breath.",
    "Gemy: 3. vstup za 100 jen když by v pondělí utekl milník 3 600. Revive za gemy ne (reklama / Free Revive z Clan Shopu). Balíčky ne."
   ],
   {
    "pozor": "Restart aplikace uprostřed hry vrátí vlnu a podle wiki může srazit útok. Totem nikdy přímo před krystal."
   }
  ],
  "zdroj": "Zdroj: tvůj Gemini Notebook (archero.wiki: Tower Defense, denní eventy), 10. 12. 2026."
 },
 {
  "id": "petpark",
  "skupina": "Každý den a eventy",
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
  "id": "vybava",
  "skupina": "Výbava",
  "ikona": "i_warplate",
  "nazev": "Výbava",
  "znamka": "ted",
  "plna": [
   "co_vybava"
  ],
  "plnaPozn": "Notebook nenavazuje knihy na sebe: Arcanum of Time na Ancient Legendary je přesně ten kus, který chce Enlightenment na M+2.",
  "otazka": "Co dál s výbavou: levely, fúze, glyfy?",
  "kratce": "Levluj Warplate, potom Enlightenment a Celestial Talisman. V kovárně udělej tři fúze, které neberou S kusy. Warplate na M+2 teď ne, sežrala by S Warplate.",
  "obrazky": [
   {
    "obr": "s_fuze",
    "popis": "Kovárna 13. 12.: červené tečky svítí i u fúzí, které by sežraly S kus.",
    "kde": "Equipment → Blacksmith → Fuse Equipment"
   },
   {
    "obr": "i_kolaz_vybava",
    "popis": "Nasazená výbava: Celestial set, Dragon's Ring, Laser Bat (TT+1), Bone Warrior, Enlightenment.",
    "kde": "Equipment"
   },
   {
    "obr": "k_kolaz_batoh",
    "popis": "S kusy v batohu: nerozebírat a nedávat do fúzí.",
    "kde": "Equipment → My Collection"
   }
  ],
  "bloky": [
   {
    "nadpis": "Levely (zlata máš 125 mil.)"
   },
   {
    "cislovat": true,
    "karty": [
     {
      "o": "i_warplate",
      "n": "Celestial Warplate",
      "s": "Lv.97 → co pustí svitky",
      "t": "Máš 1 921 svitků. Po zbrani největší vliv na přežití, strop je 125.",
      "z": "ted"
     },
     {
      "o": "i_book",
      "n": "Enlightenment",
      "s": "Lv.106 → asi 115",
      "t": "Svitků 15 128.",
      "z": "ted"
     },
     {
      "o": "i_talisman",
      "n": "Celestial Talisman",
      "s": "Lv.105 → asi 115",
      "t": "Svitků 5 922.",
      "z": "ted"
     },
     {
      "o": "i_bracer",
      "n": "Celestial Bracer",
      "s": "Lv.98 → 100 až 105",
      "t": "Svitků 1 801.",
      "z": "mozna"
     },
     {
      "o": "i_bat",
      "n": "Prsteny a spirity",
      "s": "nelevlovat",
      "t": "Celestial Band, Dragon's Ring, Laser Bat, Bone Warrior. Levely u nich v boji skoro nepoznáš.",
      "z": "ne"
     }
    ]
   },
   {
    "nadpis": "Bezpečné fúze"
   },
   {
    "karty": [
     {
      "o": "i_bone",
      "n": "3× Bone Warrior",
      "s": "Perfect Epic → Legendary",
      "t": "Všechny tři máš v batohu.",
      "z": "ted"
     },
     {
      "o": "f_arcanum",
      "n": "Arcanum of Time + Art of Combat",
      "s": "Legendary → Ancient Legendary",
      "t": "Pozor, hra nabízí i S Celestial Codex, ten nevkládej. Hotový kus pak dej do Enlightenment na M+2 (Max HP +7 → +9 %).",
      "z": "ted"
     },
     {
      "o": "f_ghost",
      "n": "Flaming Ghost + Laser Bat z batohu",
      "s": "Legendary → Ancient Legendary",
      "t": "Materiál na další spirit.",
      "z": "ted"
     }
    ]
   },
   {
    "nadpis": "Nedělat"
   },
   {
    "karty": [
     {
      "o": "k_warplate11",
      "n": "Warplate M+1 → M+2",
      "s": "sežere S Warplate",
      "t": "V batohu nemáš běžnou zbroj v Ancient Legendary, hra nabízí jen S kus. Ten je polovina druhé S Mythic zbroje na SS Warplate.",
      "z": "ne"
     },
     {
      "o": "f_cloak",
      "n": "Phantom Cloak, Void Robe, Frozen Bracelet, medailon se lvem",
      "s": "sežerou S kus",
      "t": "Jediný materiál, který jim hra nabídne, je S.",
      "z": "ne"
     }
    ]
   },
   {
    "nadpis": "Glyfy a Void Fragment"
   },
   [
    "Advance nejdřív Ring 2, Spirit 1 a Enlightenment: stačí libovolný Epic kus stejného slotu a otevře se zlatý slot na Core glyf.",
    "Na Ring 2 pak patří Sync - Agility z batohu.",
    "Void Fragment šetři na Trident (M+1 i M+2 stojí po 300). Nikdy do Celestial Band ani do spiritů."
   ],
   {
    "odkaz": [
     [
      "drahokamy",
      "Drahokamy"
     ],
     [
      "trident",
      "Trident"
     ],
     [
      "oltare",
      "Kam se spirity"
     ]
    ]
   }
  ],
  "zdroj": "Tvoje video 13. 12. 2026 (zkoušené fúze v kovárně) a Gemini Notebook."
 },
 {
  "id": "trident",
  "skupina": "Výbava",
  "ikona": "k_spearS",
  "nazev": "Trident a SS výbava",
  "znamka": "cil",
  "plna": [
   "co_trident",
   "trident",
   "trident_ss"
  ],
  "otazka": "Jak se dostat k Tridentu a co potom – zbroj, náramek, talisman?",
  "kratce": "Recept: 2× S Mythic zbraň (přesně M) + 2 500 Soulsmith Essence (máš 1 692). První je tvoje Celestial Might, na konci ji vrátíš z M+2 na M. Na druhou ti po videu chybí 3 S Epic zbraně, ne 4. Bez placení odhadem 6–12 měsíců. Potom Warplate, náramek až naposled.",
  "obrazky": [
   {
    "obr": "s_trident",
    "popis": "Divine Insight: Trident 13. 12.: ruda 1 692 / 2 500.",
    "kde": "Blacksmith → Divine Arms"
   },
   {
    "obr": "k_kolaz_batoh",
    "popis": "S kusy v batohu, základ druhé S Mythic. Nerozebírat.",
    "kde": "Equipment → My Collection"
   }
  ],
  "bloky": [
   {
    "nadpis": "Kolik ti chybí"
   },
   {
    "karty": [
     {
      "o": "m_ruda",
      "n": "Soulsmith Essence",
      "s": "1 692 / 2 500",
      "t": "Chybí 808, to je asi 30 Epic kusů. Přebytečné spirity dej ale nejdřív do Equipment Altaru.",
      "z": "cil"
     },
     {
      "o": "i_might",
      "n": "1. S Mythic zbraň",
      "s": "máš",
      "t": "Celestial Might M+2. Těsně před kováním Reset → Downgrade 2× (1 000 gemů).",
      "z": "ok"
     },
     {
      "o": "k_mightS",
      "n": "2. S Mythic zbraň",
      "s": "chybí 3 S Epic",
      "t": "V batohu: Expedition Fist (Legendary a Perfect Epic), Celestial Might (Legendary) a Demon King Spearshield (Legendary). Nejkratší cesta: 1× Fist a 2× Celestial Might, nebo 1× Fist a 2× Spearshield.",
      "z": "cil"
     },
     {
      "o": "x_key_prisma",
      "n": "Prismastone klíče",
      "s": "172",
      "t": "Jistý S Epic kus za 32 otevření, potom každých 60. Otevři je až v Chest Rebate.",
      "z": "nechat"
     }
    ]
   },
   {
    "nadpis": "Krok za krokem"
   },
   [
    "1. Sežeň 2× S Celestial Might (Epic) a 2× S kopí (Epic) – obě S zbraně už máš v batohu v LE, ke každé potřebuješ druhou stejnou LE.",
    "2. Fúze (Blacksmith → Fuse Equipment): S Epic + 2 běžné Epic zbraně = S PE; 2× stejná S PE + běžná PE = S LE; 2× stejná S LE = S ALE. Pak S ALE kladivo + S ALE kopí + 1 běžná LE zbraň = druhá S Mythic.",
    "3. Doplň 808 Soulsmith Essence rozebráním přebytečné výbavy (Blacksmith → Equipment Breakdown): Epic 27, Rare 9, Great 3, Common 1 → ~30 Epic kusů. Až když je druhá S Mythic hotová.",
    "4. Těsně před kováním: Celestial Might → Reset → Downgrade 2× (M+2 → M), 500 gemů za krok = 1 000 gemů. Vrátí scrolly, zlato a 2 žetony ALE.",
    "5. Blacksmith → Divine Arms → Divine Insight: Trident → Smith."
   ],
   {
    "nadpis": "Kde brát S zbraně"
   },
   {
    "tab": [
     [
      "Zdroj",
      "Jak",
      "Verdikt"
     ],
     [
      "Eventy s výběrem S zbraně",
      "Temple Gift Tower, až se vrátí (S zbraň 32 000 pochodní), velké eventy (Demon King Clash, Legendary Challenge)",
      "nejlepší – vybereš si přesně kladivo nebo kopí"
     ],
     [
      "Prismastone Chest",
      "400 gemů za klíč, 10× za 3 500; jistá S věc každých 60 otevření",
      "jen při rate-upu Celestial nebo Demon King a v Chest Rebate"
     ],
     [
      "Obsidian Chest",
      "S zbraň 0,02–0,06 %",
      "jen klíče zdarma, nikdy za gemy"
     ],
     [
      "Cargo Ship",
      "občas konkrétní S kus za tisíce gemů",
      "pojistka, když se objeví kladivo nebo kopí"
     ],
     [
      "Náhodná S truhla v eventu",
      "zbraň jen ~1,9 %, ~30 % prsteny",
      "nekupovat"
     ]
    ]
   },
   {
    "nadpis": "Nikdy nerozebírat"
   },
   [
    "Žádnou S zbraň – ani do oltáře, ani na glyfy.",
    "Běžné zbraně, dokud není druhá S Mythic – jsou palivo na fúze.",
    "Jednu běžnou LE zbraň – je v posledním kroku receptu."
   ],
   {
    "pozor": "Downgrade až úplně na konci – jinak přijdeš na měsíce o bonusy M+1 a M+2. Kladivo je navíc v Hero Duel špička; Trident na čistém M tam podle wiki prohrává, dorovná se až na M+1 (300 Void Fragment)."
   },
   "Jak dlouho: bez placení ~1 konkrétní S zbraň za 2–3 měsíce z velkých eventů → 6–12 měsíců. S Favored Growth Fundem (gemy + 20 Prismastone klíčů) a gemy do eventů s výběrem odhadem 2–5 měsíců.",
   {
    "nadpis": "Co po Tridentu"
   },
   {
    "tab": [
     [
      "Pořadí",
      "Chybí ti",
      "Poznámka"
     ],
     [
      "1. Trident",
      "808 Soulsmith Essence a druhá S Mythic zbraň",
      "jasně první"
     ],
     [
      "2. Warplate",
      "2 500 Essence, 1× LE Celestial Warplate, 1 běžná LE zbroj, 500 gemů na Downgrade",
      "ALE a LE kus už v batohu máš"
     ],
     [
      "3. Warbracer",
      "2 500 Essence, 2× S Mythic náramek, 1 000 gemů",
      "nespěchej: skoro žádná obrana. Jen když ti zbude náhradní Celestial Bracer LE"
     ]
    ]
   },
   [
    "Jiné SS kusy zatím nejsou. Celestial Talisman M+2 si nech, vyměnil by se jen za Bulletproof Locket v sestavě na 100 % Projectile Resistance.",
    "Enlightenment, Celestial Band a Dragon Ring taky zůstávají."
   ],
   {
    "nadpis": "Co si schovávat už teď"
   },
   [
    "Soulsmith Essence: na všechny tři kusy 7 500. Rozebírej jen spirity a prsteny.",
    "Void Fragment: každý SS kus chce 300 na M+1, dalších 300 na M+2 a 600 na TT.",
    "Relikvie Divine Insight Crown: přímo posiluje Trident.",
    "Náhradní Bulletproof Locket, Phantom Cloak, Golden Chestplate a Vilebat Ring nerozebírej.",
    "Než dáš S Mythic kusy do kovárny, nasaď jich jednou 7 najednou. Je za to medaile Damage to Mobs +2 %."
   ]
  ],
  "zdroj": "Zdroj: tvůj Gemini Notebook (archero.wiki – S výbava a Trident; šance truhel z let 2024–2025), 8. 12. 2026.",
  "plnaPozn": "První text je nový (13. 12.), druhé dva jsou z 8. 12. a počítají ještě se 4 chybějícími S Epic zbraněmi."
 },
 {
  "id": "drahokamy",
  "skupina": "Výbava",
  "ikona": "x_g47",
  "nazev": "Drahokamy",
  "znamka": "cil",
  "otazka": "Co mám v kterém kusu a co dál?",
  "obrazky": [
   {
    "obr": "s_jewel_levely",
    "popis": "Tvar kamene podle levelu (barva = druh): Lv1 malý úlomek · Lv2 kulatý · Lv3 trojúhelník · Lv4 kosočtverec · Lv5 pětiúhelník · Lv6 šestiúhelník · Lv7 sedmiúhelník · Lv8 obdélník · Lv9 osmiúhelník · Lv10 srdce · Lv11 diamant.",
    "kde": "Equipment → kus → Jewel"
   }
  ],
  "kratce": "Všech 9 kusů je osazených, pět z nich má součet 28 a víc. Další cíl je Bracelet (22 → 28, po critu víc útoku), potom Ring 2 (23 → 28). Ze zásoby to nejde, potřebuješ nové Lv.6 a Lv.7.",
  "bloky": [
   {
    "nadpis": "Tvoje kusy a bonus za součet 28"
   },
   {
    "karty": [
     {
      "o": "i_bracer",
      "n": "Bracelet",
      "s": "22 · chybí 6",
      "t": "Po critu na chvíli víc útoku. Nejlepší bojový bonus ze zbývajících. Teď: Topaz 5, Lapis 6, Turquoise 6, Amethyst 5.",
      "z": "cil"
     },
     {
      "o": "i_dring",
      "n": "Ring 2 · Dragon's Ring",
      "s": "23 · chybí 5",
      "t": "Pod 25 % HP Damage Resistance +10 %. Teď: Topaz 6, Amethyst 5, Topaz 6, Amber 6.",
      "z": "cil"
     },
     {
      "o": "i_band",
      "n": "Ring 1 · Celestial Band",
      "s": "24 · chybí 4",
      "t": "Při plném HP Attack Speed +20 %. Teď: Topaz 7, Amber 6, Amethyst 6, Amethyst 5.",
      "z": "cil"
     },
     {
      "o": "i_bone",
      "n": "Spirit 2 · Bone Warrior",
      "s": "25 · chybí 3",
      "t": "Coins from Battle +10 %, zlata máš dost. Teď: Turquoise 6, Emerald 7, Emerald 6, Lapis 6.",
      "z": "nechat"
     },
     {
      "o": "i_might",
      "n": "Weapon",
      "s": "29 · hotovo",
      "t": "Nepřítel nad 75 % HP dostává +50 % poškození. Kunzite 8, Tourmaline 8, Kunzite 7, Tourmaline 6.",
      "z": "ok"
     },
     {
      "o": "i_warplate",
      "n": "Armor",
      "s": "29 · hotovo",
      "t": "Po zásahu krátce Attack +20 %. Emerald 7, Lapis 7, Turquoise 8, Turquoise 7.",
      "z": "ok"
     },
     {
      "o": "i_bat",
      "n": "Spirit 1 · Laser Bat",
      "s": "28 · hotovo",
      "t": "Spirity dostanou 10 % útoku hrdiny. Ruby 7, Ruby 7, Kunzite 7, Ruby 7.",
      "z": "ok"
     },
     {
      "o": "i_talisman",
      "n": "Locket",
      "s": "28 · hotovo",
      "t": "Zásah oslabí střely nepřátel. Amber 7, Amber 7, Topaz 7, Topaz 7.",
      "z": "ok"
     },
     {
      "o": "i_book",
      "n": "Spellbook",
      "s": "28 · hotovo",
      "t": "Max HP +10 %. Emerald 7, Emerald 7, Turquoise 7, Lapis 7.",
      "z": "ok"
     }
    ]
   },
   {
    "nadpis": "Kde vzít Lv.6 a Lv.7"
   },
   [
    "Mystery Mine (Út, Čt, So, Ne) je hlavní zdroj.",
    "Clan Shop: Random Lv.7 Jewel za 45 000 bodů měsíčně. Zatím máš 13 589 a přednost má Stardust Scepter.",
    "Celestite Chest: pátým klíčem jistý Lv.4 nebo Lv.5, klíčů máš přesně 5.",
    "Gourmet Feast Shop: Random Lv.5 za 1 200."
   ],
   {
    "nadpis": "Slučování"
   },
   [
    "Do Lv.6 tři stejné na jeden o level vyšší, Lv.6 → Lv.7 dva stejné. V zásobě teď nemáš tři stejné nikde.",
    "Lv.5 = 81 kusů Lv.1, Lv.6 = 243, Lv.7 = 486. Součet kusu = součet levelů čtyř kamenů."
   ],
   {
    "nadpis": "Barva, kámen a co dává"
   },
   {
    "tab": [
     [
      "Kámen (barva)",
      "Dává",
      "Na Lv7"
     ],
     [
      "Ruby (červený)",
      "ATK + Boss dmg",
      "280 / 140"
     ],
     [
      "Kunzite (růžový)",
      "ATK + Mob dmg",
      "280 / 140"
     ],
     [
      "Tourmaline (zeleno-červený)",
      "ATK + Elite dmg + Ranged %",
      "350 / 240 / 1 %"
     ],
     [
      "Emerald (zelený)",
      "Max HP + HP Drop %",
      "1 120 / 5 %"
     ],
     [
      "Lapis Lazuli (modrý)",
      "Max HP + Heart recovery",
      "1 120 / 230"
     ],
     [
      "Turquoise (tyrkysový)",
      "Max HP + Max MP",
      "1 250 / 35"
     ],
     [
      "Dragonblood (červeno-modrý)",
      "Max HP + Dmg to Hero % + Max HP %",
      "1 700 / 1 % / 0,5 %"
     ],
     [
      "Topaz (oranžový)",
      "Projectile res + Crit dmg %",
      "155 / 4 %"
     ],
     [
      "Amber (oranžovočervený)",
      "Front res + Elemental dmg %",
      "140 / 4 %"
     ],
     [
      "Amethyst (fialový)",
      "Collision res + MP při zásahu %",
      "175 / 4 %"
     ]
    ]
   },
   [
    "Do kusu jdou jen některé řady: zbraň útok · zbroj HP · prsteny obrana · Spirit 1 útok, Spirit 2 HP · náramek HP a obrana · medailon útok a obrana · kniha útok a HP.",
    "Rozložení si vyfoť. „Opravit“ v nastavení nebo chyba hry umí sundat všech 36 kamenů naráz."
   ]
  ],
  "zdroj": "Tvoje video 13. 12. 2026 (všech 9 kusů), archero.wiki a Gemini Notebook.",
  "plna": [
   "co_jewely"
  ],
  "plnaPozn": "Ze zásoby v batohu (nejvýš Lv.5) teď žádný kus na 28 nezvedneš, potvrzuje to i notebook."
 },
 {
  "id": "runy",
  "skupina": "Výbava",
  "ikona": "sk_critmaster",
  "nazev": "Runy – co točit",
  "znamka": "ted",
  "plna": [
   "co_runy",
   "runy"
  ],
  "plnaPozn": "První text je nový (13. 12.): řeší tři návrhy, které na tebe ve hře čekají. Druhý je z 11. 12.",
  "otazka": "Které runy točit a na co čekat?",
  "kratce": "Tři čekající návrhy (Saviour, Courage, Luck) zavři křížkem, jsou horší než to, co máš. Dej jen 2 pokusy na Power, vybereš odměnu za 650. Zbytek ze 7 369 run si nech na vyšší Rune Powerup.",
  "obrazky": [
   {
    "obr": "s_runy",
    "popis": "Runy 13. 12.: Forge a návrh na Swap.",
    "kde": "Talent → Rune"
   }
  ],
  "bloky": [
   {
    "nadpis": "Návrhy, které čekají na Swap"
   },
   {
    "karty": [
     {
      "o": "sk_shield",
      "n": "Saviour",
      "s": "nechat starou",
      "t": "Přišel bys o Projectile Resistance +8,5 %, kvůli té ji máš.",
      "z": "ne"
     },
     {
      "o": "sk_attack",
      "n": "Courage",
      "s": "nechat starou",
      "t": "Přišel bys o Attack +5,9 %, jediný cenný řádek.",
      "z": "ne"
     },
     {
      "o": "sk_smart",
      "n": "Luck",
      "s": "nechat starou",
      "t": "Stará je lepší na 4 z 5 řádků.",
      "z": "ne"
     }
    ]
   },
   {
    "pozor": "Nové návrhy zavírej křížkem. Swap by dobrou runu přepsal."
   },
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
    "Jeden pokus (Forge) = 5 run + 5 000 zlata. Máš 7 369 run.",
    "Na Power jsi byl na 648 pokusech: dva další dají odměnu za 650 a trvale +30 Attack.",
    "Když chceš točit víc, dej 200 až 500 run, zbytek šetři na Rune Powerup 13 až 15 (máš 12)."
   ]
  ],
  "zdroj": "Notebook 11. 12. 2026 (dvě odpovědi), hodnoty run z tvého výpisu. Ikony skillů jsou jen ilustrace."
 },
 {
  "id": "totemy",
  "skupina": "Výbava",
  "ikona": "tt_hero",
  "nazev": "Totemy",
  "znamka": "ted",
  "plna": [
   "totemy",
   "totemy_krabice"
  ],
  "otazka": "Který totem je na jednotlivých místech nejlepší a co vybrat ze 4 krabic?",
  "kratce": "Máš 4 neotevřené Great Legendary Totem Choice Boxy, totem z nich má vždy 4 staty. Otevři nejdřív jen jednu na Jewel, potom Relic a Hero. Čtvrtou nech na dračí slot (N100), nebo ji dej do Equipment.",
  "plnaPozn": "Že jde v krabici vybrat i základní stat, píše wiki jen o některých krabicích. Proto otevři první a podívej se. V první odpovědi notebook radí dávat Ash do starých totemů, s krabicemi to neplatí.",
  "obrazky": [
   {
    "obr": "s_totemy3",
    "popis": "Tvoje nasazené totemy 13. 12.: nahoře Hero, vlevo Equipment a Jewel, dole Relic. Vpravo zamčený Dragon a Pet.",
    "kde": "Talent → Totem"
   }
  ],
  "bloky": [
   {
    "nadpis": "Co má na kterém místě být"
   },
   {
    "karty": [
     {
      "o": "tt_hero",
      "n": "Hero · Oathblade's Vow",
      "s": "Hero Skin Stats",
      "t": "Druhá volba Hero Awakening Stats. Máš žlutý +2 se správným základem (+31,5 %), ale slabými vedlejšími staty.",
      "z": "mozna"
     },
     {
      "o": "tt_equip",
      "n": "Equipment · Skyborne Armor",
      "s": "Equipment Base Stats",
      "t": "Nic lepšího tu není. Máš žlutý +1 (+22,5 %), zatím stačí.",
      "z": "ok"
     },
     {
      "o": "tt_jewel",
      "n": "Jewel · Griffin's Heart",
      "s": "Tourmaline Stats",
      "t": "Druhá volba Crit Damage nebo Attack %. Máš jen fialový (+60 %), žlutý začíná na +90 %. Největší skok.",
      "z": "ted"
     },
     {
      "o": "tt_relic",
      "n": "Relic · Earthborne Relic",
      "s": "Relic Base Stats",
      "t": "Druhá volba Holy Relic Advance Effect. Máš žlutý s Crit Damage +7,5 %, to je slabší.",
      "z": "ted"
     },
     {
      "o": "tt_dragon",
      "n": "Dragon",
      "s": "Dragon Magic Cooldown Reduction",
      "t": "Otevře se po N100-40. Shadex pak jede skoro bez pauzy. Druhá volba Dragon Base Stats.",
      "z": "cil"
     },
     {
      "o": "tt_pet",
      "n": "Pet",
      "s": "All Pets Energy Recovery Speed",
      "t": "Otevře se po N120-20. Druhá volba Pet Base Stats.",
      "z": "cil"
     }
    ]
   },
   {
    "nadpis": "4 krabice: v tomhle pořadí"
   },
   {
    "karty": [
     {
      "o": "tt_jewel",
      "n": "1. krabice: Jewel",
      "s": "Tourmaline Stats",
      "t": "Otevři jen tuhle a podívej se, jestli jde vybrat základní stat. Když ne, pošli mi, co padlo, než otevřeš další.",
      "z": "ted"
     },
     {
      "o": "tt_relic",
      "n": "2. krabice: Relic",
      "s": "Relic Base Stats",
      "t": "Nahradí Crit Damage.",
      "z": "ted"
     },
     {
      "o": "tt_hero",
      "n": "3. krabice: Hero",
      "s": "Hero Skin Stats",
      "t": "Starý +2 rozeber až po nasazení nového, vrátí 80 Ash.",
      "z": "ted"
     },
     {
      "o": "tt_dragon",
      "n": "4. krabice: nech zavřenou",
      "s": "na N100",
      "t": "Dračí totemy padají až od N101 a H96. Když nechceš čekat, dej ji do Equipment.",
      "z": "mozna"
     }
    ]
   },
   {
    "nadpis": "Základní stat podle vylepšení (žlutý totem)"
   },
   {
    "tab": [
     [
      "Stat",
      "+0",
      "+1",
      "+2",
      "+3",
      "+4"
     ],
     [
      "Hero Skin Stats",
      "21 %",
      "26,25 %",
      "31,5 %",
      "36,75 %",
      "42 %"
     ],
     [
      "Hero Awakening Stats",
      "9 %",
      "11,25 %",
      "13,5 %",
      "15,75 %",
      "18 %"
     ],
     [
      "Equipment Base Stats",
      "18 %",
      "22,5 %",
      "27 %",
      "31,5 %",
      "36 %"
     ],
     [
      "Tourmaline Stats",
      "90 %",
      "112 %",
      "135 %",
      "157,5 %",
      "180 %"
     ],
     [
      "Relic Base Stats",
      "21 %",
      "26,25 %",
      "31,5 %",
      "36,75 %",
      "42 %"
     ],
     [
      "Dragon Magic Cooldown Reduction",
      "18 %",
      "22,5 %",
      "27 %",
      "31,5 %",
      "36 %"
     ],
     [
      "All Pets Energy Recovery Speed",
      "18 %",
      "22,5 %",
      "27 %",
      "31,5 %",
      "36 %"
     ],
     [
      "Crit Damage (kdekoli)",
      "7,5 %",
      "9,37 %",
      "11,25 %",
      "13,12 %",
      "15 %"
     ],
     [
      "Attack % (kdekoli)",
      "3 %",
      "3,75 %",
      "4,5 %",
      "5,25 %",
      "6 %"
     ]
    ]
   },
   {
    "nadpis": "Vedlejší staty: co chceš"
   },
   {
    "tab": [
     [
      "Jak dobré",
      "Staty"
     ],
     [
      "Nejlepší",
      "All Damage"
     ],
     [
      "Výborné",
      "Crit Chance, Dodge"
     ],
     [
      "Dobré",
      "Attack %, Crit Damage"
     ],
     [
      "Ujde",
      "Weapon Melee / Ranged Damage"
     ],
     [
      "Slabé",
      "odolnosti pevným číslem, Circle Damage"
     ]
    ]
   },
   {
    "nadpis": "Ash (Soulfire Embers)"
   },
   {
    "tab": [
     [
      "Totem",
      "Na +1",
      "+2",
      "+3",
      "+4",
      "Rozebrání vrátí (+0 až +4)"
     ],
     [
      "Žlutý (Legendary)",
      "60",
      "80",
      "100",
      "120",
      "6 / 40 / 80 / 130 / 180"
     ],
     [
      "Fialový (Epic)",
      "20",
      "30",
      "40",
      "–",
      "4 / 14 / 30 / 50"
     ]
    ]
   },
   [
    "Do starých totemů už Ash nedávej. Šetři ho na nové z krabic: nejdřív Hero, potom Relic a Jewel.",
    "5 žlutých Oathblade's Vow +0 v batohu rozeber, vrátí 30 Ash. Clan Shop prodává 3× 10 Ash týdně po 1 000 bodech.",
    "Nasazené totemy zamkni zámečkem, ať je nerozebereš hromadně.",
    "Žluté totemy padají jen od N81, H76 a i26. U tebe tedy N81 až N87 v Quick Raidu.",
    "Reforge jde jen u žlutého na +4."
   ]
  ],
  "zdroj": "Gemini Notebook 13. 12. 2026 (dvě odpovědi), hodnoty ověřené na archero.wiki, stav z tvého videa."
 },
 {
  "id": "oltare",
  "skupina": "Výbava",
  "ikona": "o_equip",
  "nazev": "Oltáře",
  "znamka": "ted",
  "plna": [
   "co_oltare"
  ],
  "plnaPozn": "Ascension Hero Altaru nejde kvůli bodům: chce 4 000 z obětovaných úlomků a 2 000 Bloodthirst Stone.",
  "otazka": "Co dál s oltáři?",
  "kratce": "Equipment Altar je na 54, dotáhni ho na 60 přebytečnými spirity. Brzdí ho Bloodthirst Stone (173). Hero Altar je na 60, tam ho nech.",
  "obrazky": [
   {
    "obr": "s_equip_altar",
    "popis": "Equipment Altar 13. 12.: level 54.",
    "kde": "Talent → Altar"
   },
   {
    "obr": "s_hero_altar",
    "popis": "Hero Altar 60/60, Ascension 4/4000.",
    "kde": "Talent → Altar → Hero Altar → Sacrifice"
   }
  ],
  "bloky": [
   {
    "karty": [
     {
      "o": "o_equip",
      "n": "Equipment Altar",
      "s": "54 / 60",
      "t": "Na 60 přidá Equipment Base Stats a zvedne drop výbavy na +18 %. Obětuj jen přebytečné spirity.",
      "z": "ted"
     },
     {
      "o": "o_hero",
      "n": "Hero Altar",
      "s": "60 / 60",
      "t": "Nechat. Ascension až budou klíčoví hrdinové na Hero Assist Lv.40 a ★7.",
      "z": "nechat"
     },
     {
      "o": "m_blood",
      "n": "Relic Altar",
      "s": "zamčený",
      "t": "Otevře se s 5 Radiant relikviemi na ★6. Bloodthirst Stone budeš potřebovat i tam.",
      "z": "cil"
     }
    ]
   },
   [
    "Bloodthirst Stone dává Evil Dungeon (Po, St, Pá, Ne) a Guard the Crystal.",
    "Nikdy neobětuj S kusy, zbraně, zbroje, náramky ani knihy.",
    "Pray (50 gemů) dělej před vybráním Hero Patrolu."
   ],
   {
    "pozor": "O přebytečné spirity se perou oltář a Soulsmith Essence na Trident. Nejdřív oltář do 60, potom Trident. Na druhou S Mythic zbraň stejně ještě dlouho čekáš."
   },
   {
    "nadpis": "Body za obětovaný Legendary kus"
   },
   {
    "tab": [
     [
      "Kus",
      "Body"
     ],
     [
      "Kniha",
      "3 402"
     ],
     [
      "Zbraň",
      "2 430"
     ],
     [
      "Zbroj",
      "1 944"
     ],
     [
      "Náramek, medailon",
      "1 701"
     ],
     [
      "Prsten, spirit",
      "972"
     ]
    ]
   },
   {
    "odkaz": [
     [
      "totemy",
      "Totemy"
     ],
     [
      "trident",
      "Trident"
     ]
    ]
   }
  ],
  "zdroj": "Tvoje video 13. 12. 2026 a Gemini Notebook."
 },
 {
  "id": "hrdinove",
  "skupina": "Hrdina a pomocníci",
  "ikona": "x_g12",
  "nazev": "Hrdinové – jak dál",
  "znamka": "ted",
  "otazka": "Koho vylepšit a jak pokračovat, aby to dalo co nejvíc Wukongovi?",
  "kratce": "Zůstaň u Wukonga (★4, Lv.109, 27/120). Hned odemkni Stellu a dej Lině ★2, obojí zvedne útok všem. Potom ★4 pro Bonnie a Boba, ★3 pro Iris, Atrea a Shingena. Úlomky Ayany, Meowgika, Helixe a Ophelie nech.",
  "obrazky": [
   {
    "obr": "s_assist",
    "popis": "Hero Assist u Wukonga 13. 12.: Shari 39, Ryan 19, Shade 19.",
    "kde": "Hero → Wukong → Hero Assist"
   }
  ],
  "bloky": [
   {
    "nadpis": "Vylepšit hned"
   },
   {
    "karty": [
     {
      "o": "h_stella",
      "n": "Stella: odemknout",
      "s": "52/50 po krabici",
      "t": "Lv.20 Attack +125 všem, Lv.60 Attack +6 % všem. Dotáhni ji zlatem na Lv.60.",
      "z": "ted"
     },
     {
      "o": "h_lina",
      "n": "Lina ★1 → ★2",
      "s": "42/20 úlomků",
      "t": "Jediná hvězda, která dá rovnou bonus všem: Attack +60. 500 chipů, 30 000 zlata.",
      "z": "ted"
     },
     {
      "o": "h_bonnie",
      "n": "Bonnie ★3 → ★4",
      "s": "85/80",
      "t": "Otevře Hero Assist Lv.40: Attack +4 % všem.",
      "z": "ted"
     },
     {
      "o": "h_bobo",
      "n": "Bobo ★3 → ★4",
      "s": "132/80",
      "t": "Otevře Hero Assist Lv.40: Attack +3 % všem.",
      "z": "ted"
     },
     {
      "o": "h_iris",
      "n": "Iris ★2 → ★3",
      "s": "41/40",
      "t": "Otevře Hero Assist Lv.20: Attack +200 všem.",
      "z": "ted"
     },
     {
      "o": "h_atreus",
      "n": "Atreus ★2 → ★3",
      "s": "48/40",
      "t": "Otevře Hero Assist Lv.20: Attack +80 všem.",
      "z": "ted"
     },
     {
      "o": "h_shingen",
      "n": "Shingen ★2 → ★3",
      "s": "55/40",
      "t": "Otevře Hero Assist Lv.20: Damage to Melee Units +240 všem.",
      "z": "ted"
     }
    ]
   },
   {
    "nadpis": "Úlomky nech, i když svítí Evolution"
   },
   {
    "karty": [
     {
      "o": "h_ayana",
      "n": "Ayana ★4",
      "s": "204/150",
      "t": "★5 posiluje jen Spirit. Úlomky dej do Hero Assist Lv.40: Damage to Elite +5 % všem.",
      "z": "nechat"
     },
     {
      "o": "h_meowgik",
      "n": "Meowgik ★4",
      "s": "155/150",
      "t": "Totéž. Hero Assist Lv.40: Damage to Mobs +5 % všem.",
      "z": "nechat"
     },
     {
      "o": "h_helix",
      "n": "Helix ★4",
      "s": "170/150",
      "t": "Totéž. Hero Assist Lv.40: Boss Damage +5 % všem.",
      "z": "nechat"
     },
     {
      "o": "h_ophelia",
      "n": "Ophelia ★2",
      "s": "53/40",
      "t": "★3 všem nic nedá. Úlomky mají dobrý kurz v Hero Altaru, až půjde Ascension.",
      "z": "nechat"
     }
    ]
   },
   {
    "nadpis": "Hero Assist u Wukonga"
   },
   {
    "karty": [
     {
      "o": "h_raidara",
      "n": "Raidara",
      "s": "Lv.29 · nasadit",
      "t": "Na Lv.30 se zapne i její efekt. Druhý nejvyšší útok z pomocníků.",
      "z": "ted"
     },
     {
      "o": "h_shari",
      "n": "Shari",
      "s": "Lv.39 · nechat",
      "t": "Jediná má efekt už teď: útok navíc u přivolaných opiček.",
      "z": "ok"
     },
     {
      "o": "h_zeus",
      "n": "Zeus",
      "s": "Lv.19 · nasadit",
      "t": "Nejvyšší základní útok i HP. Na Lv.30 potřebuje ★3.",
      "z": "ted"
     },
     {
      "o": "h_ryan",
      "n": "Ryan a Shade",
      "s": "Lv.19 · sundat",
      "t": "Pod Lv.30 nemají žádný efekt a staty mají slabší.",
      "z": "ne"
     },
     {
      "o": "h_gugu",
      "n": "Gugu",
      "s": "Lv.9 · později",
      "t": "Na Lv.30 Dragon Magic cooldown −7 %. Potřebuje ★3, má 4/40.",
      "z": "cil"
     }
    ]
   },
   [
    "Výměna pomocníků je zdarma.",
    "Enhance v tomhle pořadí: Atreus na Lv.20, Aquea na Lv.20 (Attack +200, chybí 25 úlomků a Trialstones), Bobo na Lv.30, Raidara na Lv.30, Elaine na Lv.19.",
    "Zlata máš dost, dej ještě Zeuse na Lv.109 (2,9 mil. a 450 Sapphire). Ostatní hrdiny nelevluj, Wukongovi to nic nepřidá.",
    "Wukong ★5 chce 120 úlomků, máš 27. Berou se jen z eventů a z krabic S hrdinů."
   ],
   {
    "nadpis": "Všichni tvoji hrdinové"
   },
   {
    "karty": [
     {
      "o": "h_wukong",
      "n": "Wukong ★4",
      "s": "Lv.109 · 27/120",
      "t": "Aktivní, outfit Golden Eyes.",
      "z": "ok"
     },
     {
      "o": "h_zeus",
      "n": "Zeus ★2",
      "s": "Lv.108 · 10/50",
      "t": "Hero Duel a pomocník Wukonga.",
      "z": "ted"
     },
     {
      "o": "x_h_onir",
      "n": "Onir ★6",
      "s": "Lv.80 · 252/400",
      "t": "★7 dá všem Projectile Resistance +10 %.",
      "z": "cil"
     },
     {
      "o": "h_phoren",
      "n": "Phoren ★5",
      "s": "Lv.60 · 73/250",
      "t": "Outfit máš."
     },
     {
      "o": "h_urasil",
      "n": "Urasil ★4",
      "s": "Lv.60 · 143/150",
      "t": "★5 všem nic nedá."
     },
     {
      "o": "h_taranis",
      "n": "Taranis ★4",
      "s": "Lv.60 · 113/150",
      "t": "Farmení."
     },
     {
      "o": "h_helix",
      "n": "Helix ★4",
      "s": "Lv.90 · 170/150",
      "t": "Úlomky na Hero Assist.",
      "z": "nechat"
     },
     {
      "o": "h_meowgik",
      "n": "Meowgik ★4",
      "s": "Lv.90 · 155/150",
      "t": "Úlomky na Hero Assist.",
      "z": "nechat"
     },
     {
      "o": "h_shari",
      "n": "Shari ★4",
      "s": "Lv.90 · 76/150",
      "t": "Pomocník Wukonga.",
      "z": "ok"
     },
     {
      "o": "h_ayana",
      "n": "Ayana ★4",
      "s": "Lv.90 · 204/150",
      "t": "Úlomky na Hero Assist.",
      "z": "nechat"
     },
     {
      "o": "h_rolla",
      "n": "Rolla ★4",
      "s": "Lv.60 · 51/150",
      "t": "Odolnosti pro konec hry."
     },
     {
      "o": "h_bobo",
      "n": "Bobo ★3",
      "s": "Lv.74 · 132/80",
      "t": "★4 hned.",
      "z": "ted"
     },
     {
      "o": "h_bonnie",
      "n": "Bonnie ★3",
      "s": "Lv.80 · 85/80",
      "t": "★4 hned.",
      "z": "ted"
     },
     {
      "o": "h_sylvan",
      "n": "Sylvan ★3",
      "s": "Lv.60 · 31/80",
      "t": "Sbírat."
     },
     {
      "o": "h_shade",
      "n": "Shade ★3",
      "s": "Lv.80 · 4/80",
      "t": "Sbírat."
     },
     {
      "o": "h_ryan",
      "n": "Ryan ★3",
      "s": "Lv.80 · 4/80",
      "t": "Sbírat."
     },
     {
      "o": "h_aquea",
      "n": "Aquea ★3",
      "s": "Lv.60 · 35/80",
      "t": "Hero Assist Lv.20: Attack +200 všem."
     },
     {
      "o": "h_raidara",
      "n": "Raidara ★3",
      "s": "Lv.63 · 26/80",
      "t": "Pomocník Wukonga.",
      "z": "ted"
     },
     {
      "o": "h_atreus",
      "n": "Atreus ★2",
      "s": "Lv.60 · 48/40",
      "t": "★3 hned.",
      "z": "ted"
     },
     {
      "o": "h_ophelia",
      "n": "Ophelia ★2",
      "s": "Lv.60 · 53/40",
      "t": "Úlomky nech.",
      "z": "nechat"
     },
     {
      "o": "h_shingen",
      "n": "Shingen ★2",
      "s": "Lv.60 · 55/40",
      "t": "★3 hned.",
      "z": "ted"
     },
     {
      "o": "h_gugu",
      "n": "Gugu ★2",
      "s": "Lv.80 · 4/40",
      "t": "Cíl pro Hero Assist.",
      "z": "cil"
     },
     {
      "o": "h_iris",
      "n": "Iris ★2",
      "s": "Lv.60 · 41/40",
      "t": "★3 hned.",
      "z": "ted"
     },
     {
      "o": "h_melinda",
      "n": "Melinda ★2",
      "s": "Lv.61 · 26/40",
      "t": "Dobrá na bosse."
     },
     {
      "o": "h_elaine",
      "n": "Elaine ★2",
      "s": "Lv.60 · 17/40",
      "t": "Hero Assist Lv.20: Max HP +770 všem."
     },
     {
      "o": "h_taiga",
      "n": "Taiga ★2",
      "s": "Lv.80 · 21/40",
      "t": "Sbírat."
     },
     {
      "o": "h_dragongirl",
      "n": "Dragon Girl ★2",
      "s": "Lv.60 · 26/40",
      "t": "4 krabice úlomků sem.",
      "z": "ted"
     },
     {
      "o": "h_lina",
      "n": "Lina ★1",
      "s": "Lv.60 · 42/20",
      "t": "★2 hned.",
      "z": "ted"
     },
     {
      "o": "h_blazo",
      "n": "Blazo ★1",
      "s": "Lv.80 · 6/20",
      "t": "★2 dá Damage to Ground Units +80 všem, chybí 14."
     },
     {
      "o": "h_stella",
      "n": "Stella",
      "s": "42/50",
      "t": "Chybí jen otevřít krabici.",
      "z": "ted"
     }
    ]
   },
   "King Arthur (7 úlomků) a Athena (asi 16) zatím chybí.",
   {
    "odkaz": [
     [
      "klice",
      "Krabice úlomků"
     ],
     [
      "kupony",
      "Outfity"
     ],
     [
      "onir",
      "Proč Onir"
     ]
    ]
   }
  ],
  "zdroj": "Tvoje video 13. 12. 2026 (detail všech hrdinů) a Gemini Notebook. Stella ověřená na archero.wiki.",
  "plna": [
   "co_hrdinove",
   "hrdinove"
  ],
  "plnaPozn": "První text je nový (13. 12. večer). Co v něm notebook píše o obsahu krabic, neplatí: Stella v Legend Luxury Giftboxu je, viz Klíče a krabice. Druhý text řeší, jestli hrdinu měnit."
 },
 {
  "id": "mazlicci",
  "skupina": "Hrdina a pomocníci",
  "ikona": "x_g36",
  "nazev": "Mazlíčci",
  "znamka": "ted",
  "otazka": "Které mazlíčky nasadit a do koho dát Pet Snack a Core?",
  "kratce": "Sestavu nech. Hned zvedni Polar Penguin Kinga na Lv.80 (Damage to Mobs +5 % všem), potom Nightstar Cat na Lv.40 a její Evolution. Zbylých 11 Pet Awakening Core šetři na Frothy Capy.",
  "plna": [
   "co_mazlicci",
   "mazlicci_deploy"
  ],
  "obrazky": [
   {
    "obr": "s_pety",
    "popis": "Mazlíčci 13. 12.: nahoře Assist, pod nimi Deploy, dole odpočívající.",
    "kde": "Equipment → Pet"
   }
  ],
  "bloky": [
   {
    "nadpis": "Udělat teď, v tomhle pořadí"
   },
   {
    "cislovat": true,
    "karty": [
     {
      "o": "p_penguin",
      "n": "Polar Penguin King Lv.79 → 80",
      "s": "600 Pet Snack · 500 000 zlata",
      "t": "All Heroes Damage to Mobs +5 %. Ve videu tlačítko Upgrade svítí, evoluci na to nepotřebuješ.",
      "z": "ted"
     },
     {
      "o": "p_cat",
      "n": "Nightstar Cat Lv.38 → 40",
      "s": "asi 300 Pet Snack",
      "t": "All Heroes Attack +60.",
      "z": "ted"
     },
     {
      "o": "p_cat",
      "n": "Nightstar Cat: Evolution",
      "s": "25/25 · 4 Core",
      "t": "Třetí fialový mazlíček dá podle notebooku medaili Attack +100.",
      "z": "ted"
     },
     {
      "o": "p_worm",
      "n": "Thunderworm: Evolution",
      "s": "25/25 · bez Core",
      "t": "Levné staty. Lv.40 (Max HP +400 všem) až po dalším Snacku, stojí přes 2 000.",
      "z": "ted"
     }
    ]
   },
   {
    "nadpis": "Deploy: bojují, dávají 100 % statů"
   },
   {
    "karty": [
     {
      "o": "p_capy",
      "n": "Frothy Capy · S",
      "s": "Lv.81 · ★4 modrá · 8/40",
      "t": "Nesmrtelnost a Projectile Resistance +3 %. Na fialovou potřebuje 10 Core.",
      "z": "ok"
     },
     {
      "o": "x_g36",
      "n": "Empyrean Unicorn · SS",
      "s": "Lv.89 · ★1 modrá · 45/50",
      "t": "Štít proti střelám, Boss Damage +5 %. Chybí 5 úlomků, Gourmet Feast Shop prodává 20.",
      "z": "ok"
     },
     {
      "o": "p_penguin",
      "n": "Polar Penguin King · SS",
      "s": "Lv.79 · ★5 zelených · 22/30",
      "t": "Drží místo, než bude Ignitus Bird fialový.",
      "z": "ok"
     }
    ]
   },
   {
    "nadpis": "Assist: nebojují, dávají 60 % statů"
   },
   {
    "karty": [
     {
      "o": "p_bird",
      "n": "Ignitus Bird · S",
      "s": "Lv.80 · ★5 modrých · 14/40",
      "t": "Druhý v pořadí na Core.",
      "z": "ok"
     },
     {
      "o": "p_blitzbeak",
      "n": "Furious Blitzbeak · S",
      "s": "Lv.63 · 15/20",
      "t": "Nechat.",
      "z": "ok"
     },
     {
      "o": "p_bear",
      "n": "Verdafrost Bear · S",
      "s": "Lv.40 · ★3 · 23/30",
      "t": "Nechat.",
      "z": "ok"
     }
    ]
   },
   {
    "nadpis": "Odpočívají"
   },
   {
    "karty": [
     {
      "o": "p_frog",
      "n": "Fiery Frog · A",
      "s": "Lv.40 · 25/30",
      "t": "Skill Flame Energy na Lv.20 dává Fire Resistance +15 %. Jde půjčit nasazenému mazlíčkovi.",
      "z": "mozna"
     },
     {
      "o": "p_butterfly",
      "n": "Spirit Butterfly · A",
      "s": "Lv.40 · 11/30",
      "t": "Nechat."
     },
     {
      "o": "p_turtle",
      "n": "Amethyne Turtle · A",
      "s": "Lv.1 · 9/10",
      "t": "Zatím nic."
     },
     {
      "o": "p_fox",
      "n": "Starfire Fox · SS",
      "s": "3/80",
      "t": "Dlouhodobý cíl z Pet Chestu, maže nepřátelské střely.",
      "z": "cil"
     },
     {
      "o": "p_phoenix",
      "n": "Firebask Phoenix · SS",
      "s": "0/80",
      "t": "Nemáš."
     }
    ]
   },
   {
    "pozor": "Evoluce Penguin Kinga na modrou vezme 10 Core. Tu teď ne, Capy je využije líp. Mazlíčky nejde resetovat."
   },
   [
    "Pet Shop: každý týden úlomek zdarma, za mince nejdřív Pet Awakening Core."
   ]
  ],
  "zdroj": "Tvoje video 13. 12. 2026 (detail všech mazlíčků) a Gemini Notebook."
 },
 {
  "id": "draci",
  "skupina": "Hrdina a pomocníci",
  "ikona": "x_dr_shadex",
  "nazev": "Draci",
  "plna": [
   "co_draci",
   "co_opravy"
  ],
  "otazka": "Které draky sloučit a do koho dávat kameny?",
  "kratce": "Magmar i Necrogon jdou hned na Perfect Epic. Auspicious Mistariona sám nepovyšuj, padne jako materiál pro Magmara. Cílová trojice: Shadex, Necrogon, Magmar. Dragon klíče (134) šetři na rate-up.",
  "obrazky": [
   {
    "obr": "s_drak",
    "popis": "Nasazení draci 13. 12.: Magmar 48, Shadex 60, Geogon 56.",
    "kde": "Equipment → Dragon Magic"
   },
   {
    "obr": "s_promote",
    "popis": "Promote: červené tečky u 8 soch. Mistarion (druhá řada vpravo) by chtěl sežrat Necrogony.",
    "kde": "Dragon Magic → Promote"
   }
  ],
  "bloky": [
   {
    "nadpis": "Udělat teď"
   },
   {
    "cislovat": true,
    "karty": [
     {
      "o": "x_dr_magmar",
      "n": "Magmar → Perfect Epic",
      "s": "Magmar + 2 SS Epic",
      "t": "Materiál: druhý Magmar a Auspicious Mistarion. Nasazeného Magmara nejdřív sundej, v Promote se nasazené sochy neukazují. Získáš MP ze ztracených HP a na skillu Lv.5 Fire Resistance +30 %.",
      "z": "ted"
     },
     {
      "o": "x_dr_necrogon",
      "n": "Necrogon → Perfect Epic",
      "s": "Necrogon + 2 S Epic",
      "t": "Materiál: druhý Necrogon a Geogon Lv.1 z batohu. Trvalá Projectile Resistance, na plném skillu 11,2 %.",
      "z": "ted"
     },
     {
      "o": "x_dr_shadex",
      "n": "Shadex Lv.60 → 61",
      "s": "283/320 kamenů",
      "t": "Chybí 37 Defense kamenů. Do Geogona už je nedávej.",
      "z": "ted"
     }
    ]
   },
   {
    "pozor": "Sloučení je nevratné a materiál nabízí hra sama. Před potvrzením zkontroluj, co bere. Kameny, Dragonite a zlato z obětovaných soch se vrátí."
   },
   {
    "nadpis": "Cílová trojice"
   },
   {
    "karty": [
     {
      "o": "x_dr_shadex",
      "n": "Shadex · A",
      "s": "cíl Legendary",
      "t": "Drží tě u bosse: odolnost proti nárazu, úhyb, crit. Chce 3 stejné Shadexe na Perfect Epic. Máš nasazeného a 1 v batohu, k tomu 1 Epic a 3 Rare.",
      "z": "cil"
     },
     {
      "o": "x_dr_necrogon",
      "n": "Necrogon · S",
      "s": "místo Geogona",
      "t": "Čeká na něj 9 382 Balanced kamenů a 301 Glinting Dragonite. To stačí na pasivní skill Lv.7 (235).",
      "z": "cil"
     },
     {
      "o": "x_dr_magmar",
      "n": "Magmar · SS",
      "s": "Lv.48 · 187/400 kamenů",
      "t": "Splendid Dragonite máš 63, na pasivní skill Lv.5 potřebuješ 75.",
      "z": "cil"
     }
    ]
   },
   "Tihle tři mají různé ranky i typy kamenů, takže si nic neberou navzájem. Geogona nech nasazeného, dokud Necrogona nevylevluješ.",
   {
    "nadpis": "Zlaté A sochy"
   },
   {
    "foto": "d_zlati",
    "popis": "Tyhle 4 jsou Legendary. Červená tečka znamená 2 → 1 na Ancient Legendary."
   },
   [
    "Neslučuj je. Aspoň jednu budeš chtít jako materiál, až půjde Shadex z Legendary na Ancient Legendary. Tam stačí libovolný A drak.",
    "Tlačítko Max Upgrade je bezpečné: slučuje jen A draky do Perfect Epic, S ani SS nebere."
   ],
   {
    "nadpis": "Koho použít při Promote"
   },
   {
    "tab": [
     [
      "Rank",
      "Klidně spálit",
      "Nechat si"
     ],
     [
      "A",
      "Dominus, Glacion, Noxion (až na LE → ALE)",
      "Shadex, Infernox, Stormra, Jadeon"
     ],
     [
      "S",
      "Ferron, náhradní Geogon",
      "Necrogon, Swordian"
     ],
     [
      "SS",
      "Starrite, Viridax, Auspicious Mistarion",
      "Magmar, Voideon"
     ]
    ]
   },
   {
    "odkaz": [
     [
      "dragonklice",
      "Kde brát Dragon klíče"
     ],
     [
      "totemy",
      "Dračí totem (N100)"
     ]
    ]
   }
  ],
  "zdroj": "Tvoje video 13. 12. 2026 a Gemini Notebook. Pravidla slučování a skilly ověřené na archero.wiki.",
  "znamka": "ted",
  "plnaPozn": "V první odpovědi jsou dvě chyby, druhá je opravuje: zlaté A sochy jsou Legendary (ne materiál na Perfect Epic) a Magmarovi na Perfect Epic nic nechybí."
 },
 {
  "id": "systemy",
  "skupina": "Hrdina a pomocníci",
  "ikona": "x_g16",
  "nazev": "Křídla, relikvie a sigily",
  "znamka": "ted",
  "plna": [
   "co_kridla",
   "co_sigily"
  ],
  "otazka": "Co s křídly, relikviemi a sigily?",
  "kratce": "Winged Breath jen do Nocturne Wings. U sigilů projdi 23 červených teček v pořadí Arcana, Legendary, Epic. Somersault Cloudu chybí 5 úlomků.",
  "obrazky": [
   {
    "obr": "s_kridla",
    "popis": "Nocturne Wings 13. 12.: Lv.62, 529/690 Winged Breath.",
    "kde": "Equipment → Wings"
   },
   {
    "obr": "s_sigil",
    "popis": "Strom Faith, level 34.",
    "kde": "Equipment → Sigil → Faith"
   },
   {
    "obr": "s_relikvie",
    "popis": "Relikvie 13. 12.: Supreme 1/7, Holy 11/43.",
    "kde": "Talent → Relic"
   }
  ],
  "bloky": [
   {
    "nadpis": "Křídla"
   },
   {
    "karty": [
     {
      "o": "w_nocturne",
      "n": "Nocturne Wings · S",
      "s": "Lv.62/120 · ★0",
      "t": "Všechno Winged Breath sem (529/690 na další level). Na ★1 chybí asi 24 úlomků, pak +20 % poškození zbraně proti nepřátelům nad 50 % HP.",
      "z": "ted"
     },
     {
      "o": "w_winter",
      "n": "Winter Wings · S",
      "s": "★1 · 6/7",
      "t": "Nelevluj. Na další krok chybí 1 úlomek. V Support slotu je správně (Frost Fetter).",
      "z": "nechat"
     },
     {
      "o": "x_g15",
      "n": "Judgment Wings · SS",
      "s": "12/80",
      "t": "Cíl z velkých eventů.",
      "z": "cil"
     }
    ]
   },
   {
    "nadpis": "Sigily: 23× svítí Advance"
   },
   {
    "cislovat": true,
    "karty": [
     {
      "o": "sk_a_war",
      "n": "Arcana sigily",
      "s": "+75 bodů Faith",
      "t": "Největší procentní staty.",
      "z": "ted"
     },
     {
      "o": "sk_multishot",
      "n": "Legendary a Epic",
      "s": "+50 a +30 bodů",
      "t": "Nejdřív skilly, které bereš: Multishot, Front Arrow, Ricochet, Crit Master, Attack Boost, Rage.",
      "z": "ted"
     },
     {
      "o": "sk_hp",
      "n": "Rare",
      "s": "+20 bodů",
      "t": "Dává jen pevná čísla. Jen když chybí pár bodů do dalšího Faith Levelu.",
      "z": "mozna"
     }
    ]
   },
   [
    "Faith Level 34 má 1 125 z 1 550 bodů. Každý další level přidá bod do stromu bonusů pro celý účet."
   ],
   {
    "nadpis": "Relikvie"
   },
   {
    "tab": [
     [
      "Relikvie",
      "Máš",
      "Dá"
     ],
     [
      "Somersault Cloud (Supreme)",
      "55/60",
      "Max HP +6 %, Damage to Mobs +2 %"
     ],
     [
      "Demon King Trove (Holy)",
      "26/30",
      "nová Holy relikvie"
     ],
     [
      "Octopus Cargo Ship (Holy)",
      "19/30",
      "nová Holy relikvie"
     ],
     [
      "Mystery Easter Egg (Holy)",
      "15/30",
      "nová Holy relikvie"
     ]
    ]
   },
   [
    "Relic Altar se odemkne s 5 Radiant relikviemi na ★6.",
    "Goldwish Cudgel (+7) dál nežeň, pečeť chce Wukonga ★7."
   ],
   {
    "odkaz": [
     [
      "klice",
      "Klíče a krabice"
     ],
     [
      "gourmet",
      "Gourmet Feast"
     ],
     [
      "draci",
      "Draci"
     ]
    ]
   }
  ],
  "zdroj": "Tvoje video 13. 12. 2026 a Gemini Notebook, ceny hvězd z archero.wiki.",
  "plnaPozn": "V odpovědi o obchodě Gourmet Feast má notebook chybu „5 úlomků do ★1“. Podle wiki stojí ★1 celkem 60 úlomků a lišta je na 60 %, chybí tedy asi 24."
 },
 {
  "id": "kupony",
  "skupina": "Hrdina a pomocníci",
  "ikona": "s_outfit",
  "nazev": "Outfity a kupóny",
  "znamka": "ted",
  "plna": true,
  "plnaPozn": "Odpověď počítá ještě se 157 fialovými kupóny, teď jich máš 71. Phorenův outfit už máš, notebook to nevěděl. Druhá část odpovědi je o dracích, ve stručné verzi je teď v otázce Draci. U King of the Gods uvádí wiki 60 i 80 červených.",
  "otazka": "Které outfity za kupóny dají nejvíc všem hrdinům?",
  "kratce": "Máš 71 fialových, 27 zlatých a 7 červených kupónů (13. 12.). Fialové: Shari za 40. Zlaté: Bonnie za 20 hned. Červené šetři. Před každým nákupem ověř, že outfit ještě nemáš.",
  "obrazky": [
   {
    "obr": "s_outfit",
    "popis": "Šatník 13/128, kupóny 151 fialových / 28 zlatých / 12 červených.",
    "kde": "Hero → Outfits"
   }
  ],
  "bloky": [
   {
    "nadpis": "Co koupit za kupóny"
   },
   {
    "tab": [
     [
      "Kupóny",
      "Outfit (hrdina)",
      "Cena",
      "Všem hrdinům"
     ],
     [
      "Fialové",
      "Phoren – Flame Student",
      "20",
      "ATK +40 – Phorena už máš"
     ],
     [
      "Fialové",
      "Shari – Shaman Sacrifice",
      "40",
      "Max HP +150"
     ],
     [
      "Fialové",
      "Urasil – Royal Knight / Black Order",
      "55 / 60",
      "Max HP +150 za každý"
     ],
     [
      "Fialové",
      "Ayana – Little Witch",
      "145",
      "ATK +60"
     ],
     [
      "Zlaté",
      "Bonnie – Pirate Captain",
      "20",
      "Max HP +250 – jde hned"
     ],
     [
      "Zlaté",
      "Rolla – Ice Empress",
      "70",
      "ATK +100"
     ],
     [
      "Zlaté",
      "Ryan – Christmas Elf",
      "100",
      "Weapon drop +8 %"
     ],
     [
      "Zlaté",
      "Taiga – Asura",
      "200",
      "ATK +1 %"
     ],
     [
      "Červené",
      "Zeus – King of the Gods",
      "60 nebo 80",
      "Blesk +3 %"
     ],
     [
      "Honor (bez kupónů)",
      "Shade – Crimson Blade",
      "3 000 Honor",
      "ATK +120"
     ]
    ]
   },
   [
    "Před nákupem zkontroluj, že outfit ještě nemáš a že toho hrdinu vlastníš.",
    "Zlaté a červené teď nedávej do Level Up – nové outfity dají víc (Outfit Collection).",
    "Až fialové přebývají (jen když je máš, oba byly jen z eventů): Phoren Brawler na lv.40 (Max HP +1 % všem) nebo Shari Tribe Chief na lv.80 (Projectile Resistance +2 %)."
   ],
   {
    "nadpis": "Jak to funguje"
   },
   [
    "Každý outfit má bonus pro hrdinu, který ho nosí, a bonus pro všechny hrdiny. Ten druhý platí trvale.",
    "Od 10 outfitů je jde levelovat, na Lv.5, 20, 40, 60 a 80 přibude další bonus všem. Máš 13 ze 128.",
    "Pořadí podle wiki: nejdřív koupit outfit s procenty, pak levelovat, až potom kupovat outfity s pevným číslem."
   ],
   {
    "nadpis": "Procentní bonusy – na co čekat"
   },
   {
    "tab": [
     [
      "Outfit",
      "Bonus všem hrdinům",
      "Cena / zdroj"
     ],
     [
      "Wukong – Golden Eyes",
      "Max HP +2 %",
      "60 červených (máš)"
     ],
     [
      "Eventové Wukong/Zeus/Arthur",
      "Max HP +2,5 %",
      "event (~10–40 tis. gemů)"
     ],
     [
      "Eventové Athena/Dragon Girl/Wukong…",
      "ATK +1 %",
      "event"
     ],
     [
      "Wukong – Sage Above Heaven",
      "Crit +1 %",
      "event"
     ],
     [
      "Lv.40: Wukong / Zeus / Athena eventové",
      "ATK +3 %",
      "po vylevelování"
     ],
     [
      "Lv.40: Phoren Brawler",
      "Max HP +1 %",
      "fialové"
     ],
     [
      "Lv.80: Shari Tribe Chief, Bonnie",
      "Projectile resist +2 %",
      "fialové / zlaté"
     ]
    ]
   }
  ],
  "zdroj": "Zdroj: Gemini Notebook 8. 12. 2026 a archero.wiki, stránka Outfity (30. 11. 2026)."
 },
 {
  "id": "empyrium",
  "skupina": "Hrdina a pomocníci",
  "ikona": "x_g17",
  "nazev": "Empyrium",
  "znamka": "ted",
  "plna": [
   "co_empyrium"
  ],
  "otazka": "Které Empyrium dodělat první?",
  "kratce": "Stardust Scepter: máš 10/30. Clan Shop dá 5 úlomků týdně a Honor Shop dalších 5, takže za 2 týdny je hotový. Druhý slot patří Die of Destiny (34/60).",
  "obrazky": [
   {
    "obr": "s_empyrium",
    "popis": "Empyrium 13. 12.: oba sloty prázdné, Die of Destiny 34/60.",
    "kde": "Equipment → Empyrium"
   }
  ],
  "bloky": [
   {
    "karty": [
     {
      "o": "e_scepter",
      "n": "Stardust Scepter · A",
      "s": "10/30",
      "t": "Každých 6 s hvězdy po celé mapě. Clan Shop ×5 za 5 000 bodů (máš 13 589), Honor Shop ×5 za 2 000 (máš 1 590).",
      "z": "ted"
     },
     {
      "o": "e_die",
      "n": "Die of Destiny · S",
      "s": "34/60",
      "t": "Do druhého slotu. Kostka skáče mezi nepřáteli. Úlomky dává los v Gourmet Feast (#1 Reward ×8), Empyrium Trial a eventové S krabice.",
      "z": "cil"
     },
     {
      "o": "e_lamp",
      "n": "Evernight Lamp · SS",
      "s": "1/90",
      "t": "Nejlepší ze všech, ale na dlouho. Clan Shop má náhodný SS úlomek za 5 000 týdně, tenhle týden už ho máš.",
      "z": "cil"
     },
     {
      "o": "e_globe",
      "n": "Radiant Globe · SS",
      "s": "20/90",
      "t": "Do ★3 slabé, nehoň ho.",
      "z": "nechat"
     },
     {
      "o": "e_echo",
      "n": "Ethereal Echo · S",
      "s": "6/60",
      "t": "Nehoň ho.",
      "z": "nechat"
     }
    ]
   },
   [
    "★1 stojí u A 30 úlomků, 2 000 Crystal Sand a 2,65 mil. zlata, u S 60 úlomků, 5 000 a 6,6 mil. Crystal Sand padá v Quick Raidu všech tří režimů.",
    "Bonus za ★1: Stardust Scepter Attack +2 %, Die of Destiny Attack +3 %, Evernight Lamp Max HP +4 %. Stardust Scepter na ★2 dá všem Boss Damage +5 %."
   ],
   {
    "odkaz": [
     [
      "obchody",
      "Co brát v obchodech"
     ],
     [
      "stage",
      "Kde padá Crystal Sand"
     ],
     [
      "gourmet",
      "Gourmet Feast"
     ]
    ]
   }
  ],
  "zdroj": "Tvoje video 13. 12. 2026 a Gemini Notebook."
 },
 {
  "id": "obchody",
  "skupina": "Nákupy a klíče",
  "ikona": "x_g25",
  "nazev": "Obchody – co brát",
  "znamka": "ted",
  "plna": [
   "co_obchody",
   "obchody"
  ],
  "plnaPozn": "První text je nový (13. 12.). Druhý je z 8. 12., Temple Gift Tower a Hunt Bounty z něj už skončily.",
  "otazka": "Co kupovat v obchodech za herní měnu?",
  "kratce": "Clan Shop ještě před pondělním resetem: Stardust Scepter ×5 a 3× Soulfire Embers na totemy. Honor Stones (1 590) nech dorůst na Stardust Scepter za 2 000.",
  "obrazky": [
   {
    "obr": "s_clan_shop",
    "popis": "Clan Shop týdně: Random SS-Grade Empyrium Shard 5 000, Stardust Scepter Shard ×5 5 000.",
    "kde": "Clan → Clan Shop"
   }
  ],
  "bloky": [
   {
    "nadpis": "Teď podle toho, co máš"
   },
   {
    "karty": [
     {
      "o": "e_scepter",
      "n": "Clan Shop: Stardust Scepter ×5",
      "s": "5 000 z 13 589",
      "t": "10/30 → 15/30. Obchod se obnovuje v pondělí.",
      "z": "ted"
     },
     {
      "o": "tt_box",
      "n": "Clan Shop: Soulfire Embers ×10",
      "s": "3× za 1 000",
      "t": "30 Ash na totemy z krabic.",
      "z": "ted"
     },
     {
      "o": "e_scepter",
      "n": "Honor Shop: Stardust Scepter ×5",
      "s": "2 000, máš 1 590",
      "t": "Počkej pár zápasů Hero Duel. Notebook radí spíš Prismastone klíč za 1 200, ten ale nic nedokončí.",
      "z": "cil"
     },
     {
      "o": "x_h_onir",
      "n": "Soulstone Shop: Onir ×15",
      "s": "300, máš 291",
      "t": "Dobereš z Ancient Maze. K ★7 chybí 148 úlomků, tedy 10 nákupů.",
      "z": "cil"
     },
     {
      "o": "p_cat",
      "n": "Pet Shop",
      "s": "úlomek zdarma",
      "t": "Za mince nejdřív Pet Awakening Core.",
      "z": "ted"
     }
    ]
   },
   {
    "nadpis": "Každý týden"
   },
   {
    "tab": [
     [
      "Obchod",
      "Reset",
      "Co brát v tomhle pořadí"
     ],
     [
      "Clan Shop",
      "pondělí",
      "Stardust Scepter Shard ×5 (5 000), Random SS-Grade Empyrium Shard (5 000), Obsidian Chest Key (1 500)"
     ],
     [
      "Honor Shop",
      "pondělí",
      "vajíčko zdarma, jednou Shade – Crimson Blade (3 000, ATK +120 všem), Void Fragment ×10, Stardust Scepter ×5 (podle wiki 2 000), kupóny"
     ],
     [
      "Soulstone Shop",
      "úterý",
      "úlomek zdarma, Onir ×15 (300), 30× Random Hero Shards, Trial stones. Void Fragment ani materiály tu ne"
     ],
     [
      "Pet Shop",
      "týdně",
      "úlomek zdarma, Pet Awakening Core"
     ],
     [
      "Weekly Quests",
      "pondělí",
      "5× Void Fragment, klíče, kupóny"
     ]
    ]
   },
   {
    "nadpis": "Jednou za měsíc (Clan Shop)"
   },
   [
    "Goldwish Cudgel Shard (10 000), Random Perfect Epic Equipment (20 000) na fúze, Sunfire Crystal (30 000) na konec.",
    "Bodů nasbíráš omezeně, takže týdenní nákupy mají přednost."
   ],
   {
    "nadpis": "Eventové obchody"
   },
   [
    "S zbraň na výběr má přednost, chybí ti na Trident. Potom úlomky Wukonga a úlomky Empyria.",
    "Dragon Chest klíče před Prismastone klíči. Zbylou měnu utrať včas, po konci eventu propadne."
   ],
   {
    "odkaz": [
     [
      "empyrium",
      "Empyrium"
     ],
     [
      "onir",
      "Proč Onir"
     ],
     [
      "nakupy",
      "Za co platit"
     ]
    ]
   }
  ],
  "zdroj": "Zdroj: tvůj Gemini Notebook (archero.wiki – obchody, eventy), 8. 12. 2026. Stav měn z tvého videa 7. 12."
 },
 {
  "id": "klice",
  "skupina": "Nákupy a klíče",
  "ikona": "c_prisma",
  "nazev": "Klíče a krabice",
  "znamka": "ted",
  "plna": [
   "co_klice"
  ],
  "otazka": "Co z klíčů a krabic v batohu otevřít hned a na co čekat?",
  "kratce": "Hned: krabice se Stellou, 5 Celestite, 8 Golden, 3 Estate a 10 Sigil klíčů. Čekat: Prismastone (172), Dragon (134), Relic, Obsidian a Pet.",
  "plnaPozn": "„S Epic za 32 otevření“ je odpočet, který ti teď zbývá. Další garance jsou podle wiki po 60, takže ze 172 klíčů jsou jisté 3 S Epic kusy, ne 5.",
  "obrazky": [
   {
    "obr": "s_box_legend",
    "popis": "Legend Luxury Giftbox: vybereš jednoho hrdinu. Stella (žluté vlasy, horní řada) ×10.",
    "kde": "Equipment → Backpack Favorite → Gift Pouch"
   },
   {
    "obr": "s_box_choice",
    "popis": "Hero Shard Choice Giftbox: 1 až 5 úlomků za kus podle hrdiny.",
    "kde": "Equipment → Backpack Favorite → Gift Pouch"
   },
   {
    "obr": "s_truhly",
    "popis": "Truhly a klíče 13. 12.",
    "kde": "Shop → Chests"
   }
  ],
  "bloky": [
   {
    "nadpis": "Krabice v batohu"
   },
   {
    "karty": [
     {
      "o": "h_stella",
      "n": "Hero Shard Legend Luxury Giftbox → Stella",
      "s": "42 + 10 = 52/50",
      "t": "Odemkne nového hrdinu. Na Lv.20 dá všem Attack +125, na Lv.60 Attack +6 %. Nejlepší jednotlivý krok, co máš.",
      "z": "ted"
     },
     {
      "o": "h_dragongirl",
      "n": "4× Hero Shard Choice Giftbox → Dragon Girl",
      "s": "26 + 4 = 30/40",
      "t": "Na ★3 a Hero Assist Lv.20 dá všem Attack +260. Wukong ani jiný S hrdina v krabici není.",
      "z": "ted"
     },
     {
      "o": "h_bobo",
      "n": "Fialová krabice úlomků → Bobo",
      "s": "+2",
      "t": "Dragon Girl v ní není. Boba potřebuješ na Hero Assist Lv.40 (Attack +3 % všem).",
      "z": "mozna"
     },
     {
      "o": "tt_box",
      "n": "4× Great Legendary Totem Choice Box",
      "s": "po jedné",
      "t": "Nejdřív Jewel, potom Relic a Hero.",
      "z": "ted"
     }
    ]
   },
   {
    "nadpis": "Klíče: otevřít"
   },
   {
    "karty": [
     {
      "o": "c_celestite",
      "n": "Celestite Chest",
      "s": "5 klíčů",
      "t": "Přesně pátým otevřením padne jistý Lv.4 nebo Lv.5 jewel.",
      "z": "ted"
     },
     {
      "o": "c_golden",
      "n": "Golden Chest",
      "s": "8 klíčů",
      "t": "V eventech s vracením klíčů nebývá, není na co čekat.",
      "z": "ted"
     },
     {
      "o": "c_estate",
      "n": "Estate Hiring",
      "s": "3 Manor Key",
      "t": "Stejný důvod. Dělníci a suroviny pro Estate.",
      "z": "ted"
     },
     {
      "o": "c_sigil",
      "n": "Sigil Chest",
      "s": "10 ze 14",
      "t": "Každých 5 otevření jeden celý sigil. 4 klíče nech na úkoly eventů.",
      "z": "ted"
     }
    ]
   },
   {
    "nadpis": "Klíče: nech zavřené"
   },
   {
    "karty": [
     {
      "o": "x_key_prisma",
      "n": "Prismastone Chest",
      "s": "172 klíčů",
      "t": "Čekej na Prismastone Chest Rebate. Teď běží rate-up, ale bez vracení klíčů.",
      "z": "nechat"
     },
     {
      "o": "x_key_dragon",
      "n": "Dragon Chest",
      "s": "134 klíčů",
      "t": "Čekej na rate-up. 180 otevření zaručí vybraného draka, chybí 46.",
      "z": "nechat"
     },
     {
      "o": "c_relic",
      "n": "Relic Chest",
      "s": "15 klíčů",
      "t": "Na garanci máš (14), ale víc dá Chest Rebate.",
      "z": "nechat"
     },
     {
      "o": "c_obsidian",
      "n": "Obsidian Chest",
      "s": "13 klíčů",
      "t": "Také na Chest Rebate. Když nutně chceš Epic kus, otevři 6.",
      "z": "nechat"
     },
     {
      "o": "c_pet",
      "n": "Pet Chest",
      "s": "9 klíčů",
      "t": "Čekej, až budou ve výběru Starfire Fox a Empyrean Unicorn.",
      "z": "nechat"
     }
    ]
   },
   {
    "odkaz": [
     [
      "totemy",
      "Totemy"
     ],
     [
      "hrdinove",
      "Hrdinové"
     ],
     [
      "dragonklice",
      "Kde brát Dragon klíče"
     ]
    ]
   }
  ],
  "zdroj": "Gemini Notebook a tvoje video 13. 12. 2026, obsah krabic přečtený z videa."
 },
 {
  "id": "nakupy",
  "skupina": "Nákupy a klíče",
  "ikona": "x_g11",
  "nazev": "Za co platit",
  "znamka": "ano",
  "plna": true,
  "plnaPozn": "Odpověď je z 8. 12. Obě Privilege Card i oba Return Passy už máš. Část o gemech je v otázce Eventy a gemy.",
  "otazka": "Co koupit za peníze a kdy?",
  "kratce": "Nejvíc dají Favored Growth Fund (699 a 249 Kč), Value Sub (79 Kč měsíčně) a BattlePass na začátku sezóny. Kupuj, když běží Purchase Rewards, ale ne poslední den.",
  "obrazky": [
   {
    "obr": "s_fund699",
    "popis": "Favored Growth Fund 699 Kč – 14 500 gemů hned.",
    "kde": "Shop → Growth Fund"
   },
   {
    "obr": "s_gemy",
    "popis": "Gemy samotné – nejhorší poměr, nekupovat.",
    "kde": "Shop → Gems"
   }
  ],
  "bloky": [
   {
    "plan": true
   },
   {
    "pozor": "Dokud máš na účtu Stellarite, hra chce platit jím místo peněz. Dokupuj ho přes Habby Store (web, bonus navíc), ne v aplikaci."
   },
   {
    "nadpis": "Kdy kupovat"
   },
   [
    "Purchase Rewards přijde zhruba jednou za 2–3 měsíce. Neplést s Total Purchase, ten je slabší. Poslední den už nákupy body nepřidávají.",
    "Utrácení gemů (Spend Gifts) jednou za pár měsíců, rozumný cíl je asi 10 000 gemů.",
    "Vánoce jsou jeden z hlavních eventů roku. Do té doby šetři peníze, gemy i klíče."
   ],
   {
    "odkaz": [
     [
      "tab:penize",
      "Všechny nabídky a rozpočty"
     ],
     [
      "eventy",
      "Na co gemy"
     ]
    ]
   }
  ],
  "zdroj": "Zdroj: tvůj Gemini Notebook (archero.wiki – obchod, eventy, FAQ), 8. 12. 2026. Ceny z tvého videa 7. 12."
 },
 {
  "id": "dragonklice",
  "skupina": "Nákupy a klíče",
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
      "t": "Klíče na úrovni 990, 1000 a 1010 až 1040. Podmínky (H60-50 a H61-30) už máš splněné.",
      "z": "ano"
     },
     {
      "o": "x_key_dragon",
      "n": "Inferno kapitoly",
      "s": "0",
      "t": "Sady po 4–6 klíčích: nejbližší i14, pak i20 a i22. Jsi na i12.",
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
  "skupina": "Nákupy a klíče",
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
  "id": "onir",
  "skupina": "Nákupy a klíče",
  "ikona": "x_h_onir",
  "nazev": "Onir – brát úlomky?",
  "znamka": "ano",
  "plna": true,
  "plnaPozn": "Notebook v téhle odpovědi ještě nevěděl, že je Onir na ★6.",
  "otazka": "Brát úlomky Onira v Soulstone Shopu?",
  "kratce": "Ano, 15 úlomků týdně za 300 Soulstones. Onir je na ★6 a má 252/400, do ★7 chybí 148 úlomků, tedy asi 10 týdnů. Na ★7 dostanou všichni hrdinové +10 % Projectile Resistance.",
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
      "o": "sk_shield",
      "n": "★7: hlavní cíl",
      "s": "252/400",
      "t": "Projectile Resistance +10 % všem hrdinům.",
      "z": "ted"
     },
     {
      "o": "sk_attack",
      "n": "Hero Assist Lv.40",
      "s": "Trialstones",
      "t": "Damage to Airborne +6 % všem.",
      "z": "mozna"
     },
     {
      "o": "sk_headshot",
      "n": "★8",
      "s": "další úlomky",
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
      "t": "Každý týden jako první. Teď máš 291.",
      "z": "ano"
     },
     {
      "o": "x_g57",
      "n": "Random Hero Shards ×30",
      "s": "potom",
      "t": "Onir v nich padá s šancí asi 4 %.",
      "z": "mozna"
     }
    ]
   },
   [
    "Úlomky Onira neobětuj v Hero Altaru, dokud nemá ★7.",
    "V klanu o Onira nežádej, dostaneš jen 3 úlomky místo 5.",
    "Soulstones ber z Ancient Maze (Misery, Po, St, Pá, Ne), i 2. vstup za 100 gemů."
   ]
  ],
  "zdroj": "Notebook 11. 12. 2026, hvězdy a úlomky z tvého videa 13. 12."
 },
 {
  "id": "nazvy",
  "skupina": "Slovník",
  "ikona": "i_book",
  "nazev": "Názvy ve hře",
  "znamka": "ok",
  "otazka": "Jak se věci jmenují v anglické hře – a jak jinde?",
  "kratce": "Wiki je japonská a starší přehledy tady překládaly názvy po svém. Tabulka ukazuje, jak se to jmenuje v anglické hře (ověřeno z tvých snímků a videa), a co se ve hře zatím neukázalo.",
  "obrazky": [
   {
    "obr": "s_cudgel",
    "popis": "Goldwish Cudgel – ve hře takhle, ne „Ruyi“.",
    "kde": "Talent → Relic → Supreme Treasure"
   },
   {
    "obr": "s_drak",
    "popis": "Draci se jmenují Magmar, Geogon a Shadex Statue.",
    "kde": "Dragon Magic"
   },
   {
    "obr": "s_pety",
    "popis": "Mazlíčci s anglickými názvy ze hry.",
    "kde": "Pets"
   }
  ],
  "bloky": [
   {
    "tab": [
     [
      "Ve hře",
      "Dřív tady / na wiki",
      "Co to je"
     ],
     [
      "Goldwish Cudgel",
      "Ruyi, Ruyi Jingu Bang",
      "Wukongova hůl a relikvie Supreme Treasure"
     ],
     [
      "Stardust Scepter",
      "Star Scepter",
      "A Empyrium"
     ],
     [
      "Magmar / Geogon / Shadex",
      "Magma / Rock / Shadow drak",
      "tvoji draci SS / S / A"
     ],
     [
      "Frothy Capy",
      "Bath Capybara",
      "S mazlíček"
     ],
     [
      "Fiery Frog",
      "Flame Frog",
      "A mazlíček"
     ],
     [
      "Amethyne Turtle",
      "Amethyst Turtle",
      "mazlíček"
     ],
     [
      "Verdafrost Bear, Furious Blitzbeak, Ignitus Bird",
      "Frost Bear, Thunder Hawk, Blast Bird",
      "S mazlíčci"
     ],
     [
      "Supreme Treasure",
      "Treasure",
      "nejvyšší relikvie (SSS)"
     ],
     [
      "Zeus Belt, Sword in Stone",
      "Zeus's Belt, Sword in the Stone",
      "relikvie"
     ],
     [
      "Bloodthirst Stone",
      "Bloodthirsty Stone",
      "červený kámen na oltáře (relikvie Bloodthirsty Grail se píše s y)"
     ],
     [
      "Up-close Dangers",
      "Up-Close Danger",
      "denní event na zlato"
     ],
     [
      "Hero Patrol",
      "Patrol",
      "pasivní odměny (Patrol je i talent)"
     ],
     [
      "Spirit",
      "mazlíček-medailon",
      "slot Laser Bat a Bone Warrior"
     ],
     [
      "Crit Chance",
      "Crit rate",
      "stat"
     ],
     [
      "Projectile Resistance",
      "bullet res",
      "stat"
     ],
     [
      "Pet Awakening Core",
      "Awakening Core",
      "materiál mazlíčků"
     ],
     [
      "Golden Eyes",
      "Fiery Eyes",
      "Wukongův outfit"
     ],
     [
      "Permanent Privilege Card",
      "Gem Privilege Card",
      "karta za 9 999 gemů"
     ],
     [
      "Return Pass / Return Supreme Pass",
      "Returnee Pass",
      "pass se 100 % návratem (Returnee Pack je jiný balík)"
     ],
     [
      "Ascension",
      "Breakthrough",
      "průlom oltáře"
     ]
    ]
   },
   {
    "nadpis": "Spirity a jejich Core glyfy (wiki JP → hra EN, 10. 12.)"
   },
   {
    "tab": [
     [
      "Ve hře (EN)",
      "Japonská wiki",
      "Co dělá"
     ],
     [
      "Elf · Scythe Mage · Living Bomb",
      "エルフ · 大鎌の魔法使い · ゾンビボム",
      "spirity"
     ],
     [
      "Laser Bat · Flaming Ghost · Noisy Owl · Bone Warrior",
      "レーザーコウモリ · 炎のゴースト · うるさいフクロウ · 骸骨の戦士",
      "spirity (Flaming, ne „Flame“ Ghost)"
     ],
     [
      "S Assist - Attack Upgrade",
      "サポート・攻撃強化",
      "crit spiritu → šance +12 % ATK hrdiny – nejlepší, na Bone Warrior"
     ],
     [
      "S Assist - Create Weakness",
      "サポート・弱点作り",
      "zásah spiritu → nepřítel oslaben – na Laser Bat"
     ],
     [
      "S Crit - Attack Speed Command",
      "クリティカル・攻撃速度指令",
      "crit hrdiny → rychlejší spirit"
     ],
     [
      "A Crit - Attack Command",
      "クリティカル・攻撃指令",
      "crit spiritu → ATK spiritu +16 %"
     ],
     [
      "A Reborn - Attack Command",
      "復活・攻撃指令",
      "po oživení ATK spiritu +12 % (ikona svatozáře)"
     ],
     [
      "A Desolation - Attack Command",
      "絶境・攻撃指令",
      "HP pod 15 % → ATK spiritu +22 %"
     ],
     [
      "A Evolution - Attack",
      "進化・攻撃",
      "za každý skill spiritu +3 % ATK spiritu"
     ]
    ]
   },
   [
    "Core glyf = „Kategorie - Efekt“. Kategorie: 絶境 Desolation, 同調 Sync, 殺戮 Slaughter, 移動 Movement, 完全な状態 Max State, 復活 Reborn, リカバー Revival, 先攻 First Strike, 準備完了 Prepared, 究極 Ultimate, 傷跡 Agony, 攻撃 Strike, 機敏 Agility, クリティカル Crit, サポート Assist, 進化 Evolution. Celý slovník všech slotů je v notebooku (zdroj „Slovník: glyfy a spirity“)."
   ],
   {
    "nadpis": "Ve hře zatím neověřeno"
   },
   [
    "Bez anglického názvu: Crystal Sand (surovina na Empyrium), Starlight Stone (relikvie), Soulsmith Essence (ruda Divine Arms), Flawless Divinite, věže v Guard the Crystal. Až je ve hře uvidíš, pošli snímek a opravím je.",
    "Dohledáno 13. 12.: Void Fragment (dřív tu bylo Void Crystal), Winged Breath (peří na křídla), Sunfire Crystal, Dragon Ring, hrdina Taiga (dřív Tiger), outfity Shaman Sacrifice, Royal Knight, Black Order, Little Witch, Ice Empress, King of the Gods, Brawler."
   ]
  ],
  "zdroj": "Zdroj: kontrola názvů proti přepisům tvého videa a snímků (7. 12.), 8. 12. 2026."
 }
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
        'Každý den a týden podle Poradny → Denní rutina a Obchody.',
        'Gemy hlavně na 2. vstup do Ancient Maze, zbytek do rezervy na eventy.',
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
        'Hrdinské „1300 %“ balíčky odměn za kapitoly (Melinda, Wukong Wings) – pro tebe hned celé, protože kapitoly už máš.',
        'Return Pass / Return Supreme Pass se 100 % návratem (Returnee Pack je jiný balík, bez vrácení).',
        'Ne: samotné gemy, Daily Pack, Chapter packy (6x), kupony.'] },
      { nazev: 'Gemy – na které eventy šetřit', znamka: 'ok', cena: 'rezerva 5–10 tis.', body: [
        'Gem spending event (bývá kolem Vánoc a výročí) – milníky 2 000 a 3 500 stačí.',
        'Prismastone Chest Rebate – jediný čas na Prismastone klíče.',
        'Dragon rate-up – 180–200 otevření = jistý vybraný drak.',
        'Výročí v červnu – největší akce roku, šetřit na ni.',
        'Mimo eventy viz Poradna → Eventy a gemy.'] }
    ],
    plan: [
      { co: 'Favored Growth Fund 699 Kč', cena: '699 Kč', proc: 'Hned 14 500 gemů, 20 Prismastone klíčů a 25 Void Fragment, do Lv.111 celkem až 27 500 gemů. Asi 4× lepší než gemy samotné.' },
      { co: 'Favored Growth Fund 249 Kč', cena: '249 Kč', proc: 'Hned 5 900 gemů, celkem 10 400. Jde koupit vedle toho prvního.' },
      { co: 'Value Sub', cena: '79 Kč / měsíc', proc: '50 gemů denně, +3 Quick Raid, +30 % líhnutí. První 3 dny zdarma.' },
      { co: 'BattlePass / Advanced BattlePass', cena: '129 / 499 Kč', proc: 'Jen na začátku 13denní sezóny, bonusy platí jen v ní.' },
      { co: 'Chapter 5 Value Explorer Pack (Inferno)', cena: '799 Kč', proc: 'Až potom: 6 000 gemů, náhodný SS předmět, 60 Relic Chest klíčů. Zlato z něj nepotřebuješ.' }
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
        odpoved: ['Při Purchase Rewards, nejblíž kolem Vánoc (v roce 2024 tehdy běžel i gem spending event). Nejlepší akce roku je výročí v červnu.'],
        nazory: [
          { kdo: 'r/Archero (~11/2026)', text: 'The only event you should save up for is the archero anniversary every year in the month of June.', url: 'https://www.reddit.com/r/Archero/comments/1y1z35o/is_there_supposed_to_be_a_big_christmas_or_new/' }
        ] }
    ]
  },

  nabidkyUvod: 'Nabídky z tvých videí. Skončené se samy přesunou dolů. Klepni pro detail a snímek.',
  nabidky: [
    { skupina: 'Vyplatí se', polozky: [
      { id: 'n_fund', nazev: 'Favored Growth Fund', cena: '699 Kč + 249 Kč', obr: 's_fund699', znamka: 'ano', kratce: 'Hned 14 500 (+5 900) gemů',
        detail: ['699 Kč: hned 14 500 gemů, 20 Prismastone klíčů, 25 Void Fragment (VC); s levely dál až 27 500 gemů. 249 Kč: hned 5 900 gemů, celkem 10 400.', 'Free řadu máš vybranou do 108. Jde koupit oba naráz. Nejlepší poměr gemů za Kč, co máš v obchodě.'] },
      { id: 'n_return', konec: '2026-12-10', nazev: 'Return Pass / Return Supreme Pass', cena: '129 / 499 Kč', obr: 's_return_supreme', znamka: 'ano', kratce: '30x, 100 % zpět ve Stellarite',
        detail: ['Oba passy máš koupené. Cena se vrací ve Stellarite (platidlo na placený obsah).'] },
      { id: 'n_melinda', konec: '2026-12-09', nazev: "Melinda's Empyrium Power", cena: '499 Kč', obr: 's_melinda', znamka: 'ano', kratce: '1300 %, Empyrium úlomky',
        detail: ['Odměny za kapitoly 39–47 (máš 83 → hned): S úlomky Empyria 20, A 30, gemy 4 000, krystaly 8 000, zlato 540 000.', 'Řeší tvoji největší díru – prázdné Empyrium.'] },
      { id: 'n_wings', konec: '2026-12-12', nazev: "Wukong's Winged Blessing", cena: '999 Kč', obr: 's_wukong_wings', znamka: 'ano', kratce: '1300 %, křídla + gemy',
        detail: ['Kapitoly 42–50: S úlomky křídel ~40, A ~80, gemy 7 000, peří 7 000, zlato ~1,08 mil.', 'Gemy samy vyjdou lépe než v obchodě s gemy, křídla navrch.'] },
      { id: 'n_value', nazev: 'Value Sub', cena: '79 Kč / měsíc', obr: 's_chapter83', znamka: 'ano', kratce: '20x · 50 gemů denně',
        detail: ['3 dny zdarma, pak se obnovuje (zrušit v App Store). 50 gemů + 3 Quick Raid denně, +30 % líhnutí, +50 % Wish.'] },
      { id: 'n_bp', nazev: 'Advanced BattlePass', cena: '499 Kč', znamka: 'ano', kratce: '20x · kupovat na začátku sezóny',
        detail: ['Běžný BattlePass 129 Kč (15x). Bonusy platí jen v sezóně, kupuj hned na jejím začátku.'] },
      { id: 'n_explorer', nazev: 'Chapter 5 Value Explorer Pack (Inferno)', cena: '799 Kč (z 7 990)', obr: 's_explorer', znamka: 'ano', kratce: '10x · 6 000 gemů, SS, 6 mil. zlata',
        detail: ['6 000 gemů, 1× SS předmět (náhodný), 60 Relic Chest klíčů, 6 000 000 zlata. Jednorázový. Zlata máš dost.'] }
    ] },
    { skupina: 'Možná – až po těch nahoře', polozky: [
      { id: 'n_hook', konec: '2026-12-10', nazev: 'Temple Gift Tower – Hook packy', cena: '29–2 790 Kč', obr: 's_hook_packs', znamka: 'mozna', kratce: 'Za ~700 oken skin s ATK +285 všem zbraním',
        detail: ['Máš 418 oken. 129 Kč (12x): 12 háčků, 1 000 gemů, 400 000 zlata – nejrozumnější. Dražší (8–9x) ne.', 'Skin zbraně jde i do Weapon Skin Collection (trvalé staty).'] },
      { id: 'n_returnee', konec: '2026-12-11', nazev: 'Returnee Pack 1–7', cena: '29–2 790 Kč', obr: 's_returnee', znamka: 'mozna', kratce: '10x · gemy + zlato',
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
        detail: ['Kupony na outfity a skiny. Fialových máš 71, nejdřív je utrať.'] },
      { id: 'n_prisma', nazev: 'Prismastone Chest za gemy', cena: '400 / 3 500 gemů', obr: 's_prisma', znamka: 'ne', kratce: 'Jen v Rebate eventu',
        detail: ['S zbraň ~0,5 % na otevření. Teď běží rate-up 3× na vybrané S kusy, ale bez Rebate se to nevyplatí.'] },
      { id: 'n_skylight', nazev: 'Skylight Wish (Frostgleam)', cena: '2 400 gemů / tah', obr: 's_skylight', znamka: 'ne', kratce: '16 800 za kolo',
        detail: ['Skin kopí Frostgleam. Hráči hlásí 40 000+ gemů na hlavní cenu. Gemy dej jinam.'] }
    ] },
    { skupina: 'Obchody za herní měnu', polozky: [
      { id: 'n_torch', konec: '2026-12-10', nazev: 'Temple Torch shop', cena: '12 440 pochodní', obr: 's_torch_shop', znamka: 'ano', kratce: 'Random S-Grade Empyrium Shard 8 400',
        detail: ['S zbraň za 32 000 pochodní = jediná levná cesta k S zbraním. Celestial Equipment Choice (S výbava na výběr) 18 000. Teď: Empyrium úlomek.'] },
      { id: 'n_clan', nazev: 'Clan Shop', cena: 'máš 13 589 bodů', obr: 's_clan_shop', znamka: 'ano', kratce: 'SS Empyrium týdně, Goldwish Cudgel měsíčně',
        detail: ['Co brát a v jakém pořadí: Poradna → Obchody.'] },
      { id: 'n_hunt', konec: '2026-12-13', nazev: 'Hunt Shop', cena: '45 510 mincí', obr: 's_hunt_shop', znamka: 'ano', kratce: 'SS úlomek 20 000, S 8 000',
        detail: ['V Hunt Bounty jsi #1 v Gold lize. Klíče po 4 000, SS úlomek 20 000.'] },
      { id: 'n_apple', konec: '2026-12-10', nazev: 'Apple Coin shop', cena: '969 Apple Coin', obr: 's_apple_shop', znamka: 'mozna', kratce: 'Hook 35, S úlomek 2 000',
        detail: ['Hook za 35 denně. Hrdina za 12 500 je mimo dosah.'] }
    ] }
  ],

  knihaUvod: 'Kniha znalostí o Archero 1 k verzi 8.4.1. Klepni na kapitolu. Odpovědi na tvoje konkrétní otázky jsou v záložce Poradna; na cokoli dalšího se ptej Clauda nebo svého Gemini Notebooku (odkaz v záložce Zdroje).',
  kniha: [
    { nazev: 'Priority pro tvůj účet', kratce: 'Pořadí investic na úrovni ~109',
      body: ['Podle archero.wiki pro hráče kolem levelu 109 bez velkých plateb, upraveno na tvůj stav:',
        ['Denně zdarma: Hero Patrol, modlitba u oltáře, Soulstone Shop (úlomky + 3 Void Fragment), Honor Shop (10 VC týdně), Clan Shop, Maze, Mine, Up-close Dangers, Expedition, Hero Duel.',
          'Void Fragment (VC) šetřit – je to nejvzácnější surovina nad Mythic (~18 týdně).',
          'Hrdinové: všichni na Lv60 a ★2 (buff všem), pak Hero Assist 40 u „zelených“ hrdinů, Wukong ★4–5.',
          'Oltáře: průlomy Equipment a Hero Altaru na Lv50 / 60 / 80.',
          'Empyrium: aspoň Stardust Scepter ★1 z levných úlomků, cíl Evernight Lamp.',
          'Draci: Shadex LE, Swordian LE, Magmar PE – ALE stačí, Mythic draci moc nepřidají.',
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
        'Supreme Treasure (SSS) jsou hrdinské: Goldwish Cudgel a Somersault Cloud (Wukong), Zeus Belt, Sword in Stone (Arthur), Aegis Shield (Athena).',
        'Úlomky z kapitol mají denní limit ~50–65 (+10 % s Battle Passem); Hero Patrol jich dává hodně. Relic Chest je běžně v obchodě (klíče, zdarma po odpočtu).'] },
    { nazev: 'Empyrium, křídla, totemy', kratce: 'Systémy od kapitoly 14 dál',
      body: [['Empyrium: 2 sloty, A/S/SS (30/60/90 úlomků). Nejlepší Evernight Lamp (SS) – HP drží na 1 a spouští Rage. Die of Destiny (S), Stardust Scepter (A) je použitelný. Aspoň ★1 (★0 nemá collection buff).',
        'Křídla: level max 240 (peří + zlato). Support slot od ★4. Nejlepší SS Judgment (PvE), SS Phoenix (PvP); mimo SS Cupid (crit dmg). Random S fragment je past.',
        'Totemy: sloty Hero (N30), Equipment (N45), Jewel (N60), Relic (N80), Dragon (N100), Pet (N120). Nejlepší extra buff „All damage +X %“; nepovedené +1 hned rozebrat.']] },
    { nazev: 'Draci, mazlíčci, drahokamy', kratce: 'Co nasadit',
      body: [['Draci: start Stormra + Geogon; mid–late Shadex (A, LE – crit + imunita proti kolizi), Swordian (S, LE – na bosse), Magmar (SS, PE – MP + fire res). Fúze vrací kameny i krystaly → přecházení bez ztráty. Dragon Chest 20 otevření = Epic, rate-up 180 = jistý drak.',
        'Mazlíčci: nejde je resetovat → nekrmit A mazlíčky, které vyhodíš. Pet Awakening Core je brzda (Pet Shop 1 týdně). Titan kvalita od 8.2.',
        'Drahokamy: 36 slotů. Nejdřív všechny zaplnit a součet Lv16 (4× Lv4), pak Lv28 (4× Lv7) na zbraň, knihu a zbroj, pak procentní kameny (Topaz, Amber, Amethyst, Emerald, Tourmaline). Nejvíc jich dává Mystery Mine. Podrobně Poradna → Drahokamy.']] },
    { nazev: 'Sigily a Faith', kratce: 'Posílení skillů v běhu',
      body: ['Kvality Rare / Epic / Legendary / Arcana. Rank ★→🌙→☀→👑 chce Divine Revelation Stone (vzácný – šetřit na silný skill).',
        'Doporučené ultimate: Rage Berserker, Destroy Aura, Frost Impact (Frozen Prison byl v 2026 oslaben). Z běžných Rear Arrow do 🌙, Strong Heart.',
        'Faith = pasivní buffy z celkového postupu, od 8.3 až Lv40.'] },
    { nazev: 'Režimy a co z nich padá', kratce: 'Kam chodit pro co',
      body: [['Normal N1–230: XP, zlato, vybavení, scrolly, drahokamy, relikvie, totemy.',
        'Hero H1–200: navíc Bloodthirst Stone a dračí kameny. Peří a Crystal Sand padají v Quick Raidu ve všech třech režimech (přehled v Poradně → Stage).',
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
        'Utrácet Void Fragment jinde než na TT / Chaos / SS.',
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
