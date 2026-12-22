// Archero – data stránky (píše Claude; zdroj: záznamy obrazovky účtu 7. 12. a 10. 12. 2026 + rešerše archero.wiki, Reddit, PocketGamer).
// Obrázky: archero/i_*.jpg = výřezy vybavení, s_*.jpg = snímky obrazovky (442×960), k_*.jpg = kusy z kolekce.
// Herní data, žádné osobní údaje.

export const DATA = {
  stav: {
    kdy: 'Stav z videa 21. 12. 2026 večer',
    titul: 'Wukong ★★★★ v Golden Eyes',
    podnadpis: 'Level 110 · N93 · H63 · i12',
    postup: { N: [93, '6/10'], H: [63, '5/10'], I: [12, '20/30'] }, // rozdělaná kapitola; podle ní se počítá přehled kapitol i „kterou do Quick Raidu“
    shrnuti: 'Za osm dní přibylo přes 18 tisíc útoku a 110 tisíc HP. Do 2. 1. běží akce, které vracejí odměny za utracené gemy. První velký cíl je SS zbroj Divine Insight: Warplate: chybí ti na ni jediná zbroj, kterou možná prodává Discount Gem Pack.',
    cisla: [
      ["Úroveň účtu", "110", "9 % do 111"],
      ["ATK", "269 449", "+18 281 od 13. 12."],
      ["HP", "1 218 506", "+109 904 od 13. 12."],
      ["Gemy", "52 872", "Stellarite 6 850"],
      ["Zlato", "151,3 mil.", "45 mil. nech na level 111"],
      ["Klíče", "199 Prismastone", "157 Dragon · 25 Relic · 15 Sigil · 13 Celestite · 11 Obsidian"],
      ["Kapitoly", "N93 · H63 · i12", "6/10, 5/10 a 20/30 místností"],
      ["Expedition", "N 1425 · H 1410", "naposledy ověřeno 13. 12., otevřeno je do 1520"],
      ["Faith (Sigil)", "35", "895 / 1 600 bodů"],
      ["Mazlíčci", "ATK 13 635", "HP 61 088"],
      ["Relikvie", "Supreme 1/7", "Holy 11/43"],
      ["Divine Arms ruda", "1 692 / 2 500", "zbytek dají běžné kusy z batohu"]
    ]
  },

  vybaveni: [
    { nazev: 'Celestial Might', obr: 'i_might', kratce: 'Zbraň · S Mythic M+2 · Lv.100', verdikt: 'nechat',
      detail: ['Nejlepší zbraň, kterou teď můžeš mít. Nahradí ji až Trident.', 'Quality Down (snížení kvality) na ní teď nedělej. Přišel bys o bonusy M+1 a M+2 a nic bys za to nezískal. Udělej ho až v den, kdy budeš mít hotovou druhou S Mythic zbraň.', 'Svitky ti stačí na 2 levely: Attack +62. Nech si 400 svitků zbraně na oltář.'] },
    { nazev: 'Celestial Warplate', obr: 'i_warplate', kratce: 'Zbroj · S Mythic M+1 · Lv.97', verdikt: 'cil',
      detail: ['Z ní a z druhé S Mythic zbroje vznikne SS zbroj Divine Insight: Warplate. Chybí k tomu jediná Celestial Warplate Epic, viz Poradna → SS zbroj.', 'Na M+2 ji nedávej. Kovárna by jako materiál vzala S Warplate z batohu, tedy polovinu budoucí SS zbroje.', 'Podívej se na glyf (Refine → Glyph). 10. 12. v ní byl modrý a tři fialové ležely v batohu. Výměna je zdarma a dá aspoň +80 HP.'] },
    { nazev: 'Celestial Band', obr: 'i_band', kratce: 'Prsten · S Mythic M+2 · Lv.105', verdikt: 'nechat', detail: ['Zmáčkni u něj Refine → Advance. Materiál leží v batohu a dá +287 Attack v základu.', 'Dál ho nelevluj a nedávej do něj Void Fragment. Svitky prstenu patří do Refine.'] },
    { nazev: 'Celestial Bracer', obr: 'i_bracer', kratce: 'Náramek · S Mythic M+2 · Lv.98', verdikt: 'nechat',
      detail: ['Refine → Advance dá +309 Attack v základu, materiál máš.', 'Přeskládáním jewelů ho zvedneš na stupeň 28 zadarmo, viz Poradna → Drahokamy.'] },
    { nazev: 'Celestial Talisman', obr: 'i_talisman', kratce: 'Locket · S Mythic M+2 · Lv.105', verdikt: 'nechat',
      detail: ['Refine → Advance je tady nejvýhodnější ze všech kusů: +2 106 HP v základu a třetí místo na glyf. Stojí 8 běžných Perfect Epic locketů (máš 10) a 6 000 svitků (máš 7 248).', 'S kusy do Refine nedávej.'] },
    { nazev: "Dragon's Ring", obr: 'i_dring', kratce: 'Prsten · M+2 · Lv.98', verdikt: 'nechat',
      detail: ['V Normal a Hero ho nech, chrání proti střelám (Projectile Resistance +12 %).', 'V Infernu zkus místo něj Bull Ring z batohu. Odolnost proti střelám tam skoro nefunguje.'] },
    { nazev: 'Laser Bat', obr: 'i_bat', kratce: 'Spirit · TT+1 · Lv.103', verdikt: 'nechat',
      detail: ['Titan Tales +1. Nech nasazený, dál nelevluj a nedávej do něj Void Fragment.'] },
    { nazev: 'Bone Warrior', obr: 'i_bone', kratce: 'Spirit · M+2 · Lv.105', verdikt: 'nechat',
      detail: ['Jde na Titan Tales z věcí v batohu: dva Bone Warriory v Ancient Legendary slouč na Mythic, ten vlož do nasazeného a přidej 10 Void Fragment (máš 270). Útok spiritu +14,6 %.', 'Levely mu nepřidávej.'] },
    { nazev: 'Enlightenment', obr: 'i_book', kratce: 'Kniha · M+1 · Lv.106', verdikt: 'nechat',
      detail: ['Na M+2 potřebuje obyčejnou knihu v Ancient Legendary. Teď by na ni padly Arcanum of Time a Giant\'s Contract, a tu neobětuj. Celestial Codex je S kus, ten taky ne. Počkej na další běžnou Legendary knihu.', 'Zisk je malý (+280 HP), nespěchá.'] }
  ],

  kolekce: [
    { obr: 'k_mightS', nazev: 'S Celestial Might', co: 'Legendary · na Trident' },
    { obr: 'k_spearS', nazev: 'S Demon King Spearshield', co: 'Legendary · záloha na Trident' },
    { obr: 'k_warplate11', nazev: 'S Celestial Warplate', co: 'Ancient Legendary · na SS zbroj' },
    { obr: 'k_warplate13', nazev: 'S Celestial Warplate', co: 'Legendary · na SS zbroj' },
    { obr: 'k_bandS', nazev: 'S Celestial Bracer', co: 'Ancient Legendary · nechat' },
    { obr: 'k_talismanS', nazev: 'S Celestial Talisman', co: 'Ancient Legendary · nechat' },
    { obr: 'k_wolfS', nazev: 'S Expedition Locket', co: 'Legendary · nechat' },
    { obr: 'k_bluebookS', nazev: 'S Celestial Codex', co: 'Legendary · na medaili za 7 S kusů' },
    { obr: 'k_bookpS', nazev: 'S Demon King Grimoire', co: 'Perfect Epic · nechat' },
    { obr: 'k_ringpS', nazev: 'S Expedition Ring', co: 'Perfect Epic · nechat' }
  ],

  zasoby: [
    {"obr": "m_sapphire", "nazev": "Sapphire", "co": "54 646 · levely hrdinů"},
    {"obr": "x_g58", "nazev": "Evolution Chip", "co": "31 175 · 9 000 nech na Wukonga ★5"},
    {"obr": "x_g35", "nazev": "Pet Awakening Core", "co": "15 · 4 Nightstar Cat, 11 Penguin King"},
    {"obr": "st_pero", "nazev": "Winged Breath", "co": "69 / 750 · jen Nocturne Wings"},
    {"obr": "st_pisek", "nazev": "Glittersand", "co": "6 887 · hvězda Stardust Scepter"},
    {"obr": "x_void_fragment", "nazev": "Void Fragment", "co": "270 · šetřit na SS výbavu"},
    {"obr": "m_ruda", "nazev": "Soulsmith Essence", "co": "1 692 / 2 500 · SS zbroj"},
    {"obr": "x_modstone", "nazev": "Weapon Modstone", "co": "2 960 · skiny zbraní"},
    {"obr": "m_rune", "nazev": "Runes", "co": "7 219 · forge k milníkům"},
    {"obr": "m_blood", "nazev": "Bloodthirst Stone", "co": "288 / 350 · Equipment Altar"},
    {"obr": "m_balanced", "nazev": "Balanced Magestone", "co": "9 707 · nový drak na Lv.48"},
    {"obr": "m_attack", "nazev": "Attack Magestone", "co": "614 · Magmar"},
    {"obr": "st_dD", "nazev": "Defense Magestone", "co": "671 · Geogon"},
    {"obr": "m_glinting", "nazev": "Glinting Dragonite", "co": "304"},
    {"obr": "m_trial", "nazev": "Eternal Trialstone", "co": "21 · Aquea chce 20 (?)"},
    {"obr": "m_emblem", "nazev": "Brave Emblem", "co": "7 286 · Hero Assist"}
  ],

  systemy: [
    {"nazev":"SS zbroj", "obr":"i_kolaz_vybava", "ikona":"i_warplate", "otazka":"sszbroj", "znamka":"cil", "stav":"Chybí 1 Celestial Warplate Epic", "tip":"Podívej se do krabice v Discount Gem Pack, řádek 6."},
    {"nazev":"Trident", "obr":"s_trident", "ikona":"x_krabice_zbran", "otazka":"trident", "znamka":"cil", "stav":"Chybí 2 S Epic zbraně", "tip":"Krabice za 40 000 dá jednu, druhou musí dát Prismastone truhla."},
    {"nazev":"Empyrium", "obr":"s_empyrium", "ikona":"e_scepter", "otazka":"empyrium", "znamka":"ted", "stav":"Oba sloty prázdné · Stardust Scepter 30/30", "tip":"Odemkni ho a nasaď. Je zdarma."},
    {"nazev":"Hrdinové", "obr":"s_assist", "ikona":"h_wukong", "otazka":"hrdinove", "znamka":"ted", "stav":"29 z 32 · Wukong ★4, 30/120", "tip":"Odemkni Stellu a dej ji na Lv.60. Do Hero Assist Raidaru místo Shade."},
    {"nazev":"Draci (Dragon Magic)", "obr":"s_drak", "ikona":"x_dr_mistarion", "otazka":"draci", "znamka":"ted", "stav":"Magmar 48 · Geogon 56 · Shadex 60", "tip":"Nejvyšší zisk ze všech oblastí: Mistarion místo Shadexe."},
    {"nazev":"Mazlíčci", "obr":"s_pety", "ikona":"p_penguin", "otazka":"mazlicci", "znamka":"ted", "stav":"Unicorn 89 · Penguin King 79 · Capy 81", "tip":"Máš 6 665 Pet Snack na čtyři bonusy najednou."},
    {"nazev":"Totemy", "obr":"s_totemy3", "ikona":"tt_jewel", "otazka":"totemy", "znamka":"ted", "stav":"Tři žluté na +3, jeden fialový", "tip":"Nasaď žlutý Griffin's Heart a všechny čtyři dej na +4."},
    {"nazev":"Drahokamy", "obr":"s_jewel_levely", "ikona":"x_g47", "otazka":"drahokamy", "znamka":"ted", "stav":"5 kusů z 9 má součet 28+", "tip":"Přeskládáním zvedneš Ring 1 i Bracelet na 28. Nejdřív všechno vyfoť."},
    {"nazev":"Runy", "obr":"s_runy", "ikona":"r_saviour", "otazka":"runy", "znamka":"ok", "stav":"7 219 run · všech pět na Lv.13", "tip":"Čekající sady u Saviour, Courage a Luck zahoď."},
    {"nazev":"Sigily", "obr":"s_sigil", "ikona":"c_sigil", "otazka":"systemy", "znamka":"ted", "stav":"Faith 35 · 19 průlomů čeká", "tip":"Oracle Chapter dej nejdřív do Frost Strike a Toxic Star."},
    {"nazev":"Relikvie", "obr":"s_relikvie", "ikona":"c_relic", "otazka":"systemy", "znamka":"ok", "stav":"Supreme 1/7 · Holy 11/43", "tip":"X'mas Sleigh za 20 zvonků, Lionhead Key z prahu 50 000."},
    {"nazev":"Křídla", "obr":"s_kridla", "ikona":"w_nocturne", "otazka":"systemy", "znamka":"ok", "stav":"Nocturne Lv.67/120 · ★0", "tip":"Winged Breath 69/750, další level asi za dva dny."},
    {"nazev":"Outfity a skiny", "obr":"s_outfit", "ikona":"x_kupon_dazzling", "otazka":"kupony", "znamka":"ted", "stav":"Kupony 87 / 32 / 8", "tip":"Teď Urasil – Royal Knight za 55 fialových. Dazzling jen na Golden Eyes."},
    {"nazev":"Equipment Altar", "obr":"s_equip_altar", "ikona":"o_equip", "otazka":"oltare", "znamka":"ok", "stav":"55/60 · Bloodthirst Stone 288/350", "tip":"Kameny přijdou samy za pár dní. Nekupuj je."},
    {"nazev":"Hero Altar", "obr":"s_hero_altar", "ikona":"o_hero", "otazka":"oltare", "znamka":"ok", "stav":"60/60", "tip":"Nechat."},
    {"nazev":"Talenty", "obr":"s_talenty", "ikona":"x_talent", "znamka":"ok", "stav":"191 upgradů · další na levelu 111", "tip":"Nech na ně 45 mil. zlata."}
  ],

  smer: [
    "Nejdřív SS zbroj Divine Insight: Warplate, potom Trident.",
    "Growth Fund už máš. Ze Stellarite kup jen Inferno 5 za 3 000 a zbytek nech na příští fond. Další koruny teď nedávej.",
    "V Discount Gem Pack kup jen řádky 1 a 6 hned a řádek 9 do 28. 12. Ve Spend Gifts skonči na prahu 50 000.",
    "Prismastone klíče drž na Prismastone Chest Rebate, nejspíš kolem poloviny února.",
    "Dragon klíče: otevři jen 2 kvůli Lucky Ball, zbytek nech na zvýšenou šanci na Magmara nebo Voideona.",
    "Kapitoly v pořadí i12, N93, H63. Každý den 160 energie a 5 až 10 pater Expedition.",
    "Zlato: 45 mil. nech ležet na level 111."
  ],

  poradnaUvod: 'Odpovědi z tvého Gemini Notebooku. Stručně je zkrácená verze zkontrolovaná proti tvému účtu a wiki, Celá odpověď je původní text. Obrázky zvětšíš klepnutím.',
  // Skilly v běhu (12. 12. 2026): id → [název, jistota názvu ('' potvrzený | 'o' ověřit | 'p' jen český popis), efekt, proč]; ikona archero/sk_<id>.jpg
  // Obrázky k názvům v celé odpovědi notebooku (kromě skillů výše, ty se berou z názvu)
  ikony: {"Winged Breath": "st_pero", "Glittersand": "st_pisek", "Dragon Chest keys": "x_key_dragon", "Dragon Chest key": "x_key_dragon", "Dragon Chest": "x_key_dragon", "Prismastone Chest keys": "x_key_prisma", "Prismastone Chest key": "x_key_prisma", "Prismastone Chest": "x_key_prisma", "Relic Chest keys": "x_key_relic", "Relic Chest key": "x_key_relic", "Relic Chest": "x_key_relic", "Mysterious Mage": "x_mage", "Shadex": "x_dr_shadex", "Magmar": "x_dr_magmar", "Geogon": "x_dr_geogon", "Necrogon": "x_dr_necrogon", "Swordian": "x_dr_swordian", "Voideon": "x_dr_voideon", "Auspicious Mistarion": "x_dr_mistarion", "Thorny Snake": "x_m_snake", "Thorny Snake Egg": "x_m_snake", "4× Thorny Snake Egg": "x_m_snake", "Fire Demon": "x_m_firedemon", "Scarlet Mage": "x_m_scarlet", "Flame Ghost": "x_m_flameghost", "Ice Mage": "x_m_icemage", "Fallen Bat": "x_m_fallenbat", "Skull Wizard": "x_m_skull", "Onir": "x_h_onir", "Evolution Chips": "x_g58", "Evolution Chip": "x_g58", "Random Hero Shards": "x_g57", "Random Hero Shards ×5": "x_g57", "Gems ×10": "x_g11", "Judgment Wings": "x_g15", "Nocturne Wings": "x_g16", "Empyrean Unicorn": "p_unicorn", "Goldwish Cudgel": "x_g39", "Pet Awakening Core": "x_g35", "Random S": "x_g21", "Random Lv.5 Jewel": "x_g48", "Random Lv. 5 Jewel": "x_g48", "Random Lv. 8 Jewel": "x_g46", "Random Lv.8 Jewel": "x_g46", "Lv. 8 Jewel": "x_g46", "Lv.6 Jewel": "x_g47", "Lv. 6": "x_g47", "Random SS Dragon Statue": "x_g51", "Demon King Spearshield": "x_g23", "Celestial Might": "i_might", "Strike": "sk_strike", "Star": "sk_star", "Circle": "sk_circle", "Sword": "sk_sword", "Meteor": "sk_meteor", "Spirit Freeze": "sk_sp_freeze", "One-Eyed Bat": "sk_bat", "Plus": "sk_atkplus", "Spirit Multi-shot / Front Arrow / Bolt": "sk_sp_multi", "Spirit - Multishot / Front Arrow / Bolt": "sk_sp_multi", "Attack/Crit/HP/Speed Plus": "sk_critplus", "Wukong: točení holí (od Lv. 70)": "sk_wukong_hul", "Wukong: opičky (★5)": "sk_opicky", "Wukong: proměna (★5)": "sk_promena", "posílení blesku (Celestial Might)": "sk_lightning", "létající kladiva (Celestial Might)": "sk_hammer", "volné přepínání forem (Celestial Might)": "sk_thunder", "aura s léčením za zabití": "sk_halo", "boty (rychlost + úhyb)": "sk_boots", "6 seker po zabití": "sk_axe_death", "točící se sekery": "sk_axe_whirl", "házené sekery při útoku": "sk_axe_hurl", "výbušné šípy po nabití": "sk_explo", "10 s síly na začátku místnosti": "sk_price", "posílení summonů": "sk_sumup", "CM": "sk_critmaster", "AB": "sk_attack", "Polar Penguin King": "x_g36", "Evernight Lamp": "x_g17", "Ethereal Echo": "x_g18", "Void Fragment": "x_void_fragment", "Weapon Modstone": "x_modstone", "X'mas Sleigh": "x_sleigh", "Dazzling Coupon": "x_kupon_dazzling", "Giant's Contract": "x_giants_contract", "Thunderfrost Wings": "x_dr_thunderfrost", "Viridax": "x_dr_viridax", "Heavenly Havoc": "sk_wukong_hul", "72 Forms": "sk_promena", "Monkey Mirage": "sk_opicky", "Thunder 'n Lightning": "sk_lightning", "Infinity Hammers": "sk_hammer", "Thunderbolt Strike": "sk_thunder", "Enhanced Summon": "sk_sumup", "Radiant Globe": "e_globe"},
  skilly: {
    multishot: ["Multishot", "", "+1 výstřel do všech směrů", "Nejlepší skill. Zblízka bere jen −5 % ATK (na dálku −10 %) a 15 % rychlosti útoku. Ber vždy, i podruhé od ďábla."],
    ricochet: ["Ricochet", "", "střela se odrazí až na 3 další nepřátele", "Každý odraz má o 30 % menší poškození. V pozdních kapitolách chodí bossové po dvou, takže funguje i na ně."],
    life: ["Extra Life", "", "po smrti ožiješ se 100 % HP", "Jen od ďábla, stojí 30 % Max HP (ostatní jeho nabídky 20 %). V N83+ tě zachrání, když umíráš na 1–2 rány."],
    critmaster: ["Crit Master", "", "Crit Chance +10 %, Crit Damage +40 %", "Násobí se s Attack Boost. Padá vzácněji, proto má při volbě přednost."],
    attack: ["Attack Boost", "", "útok +30 %", "Drž ho zhruba 1 : 1 s Crit Master: 1 + 1 = +61,5 % DPS, 2 + 2 = +144 %, 3 + 3 = +252 %."],
    diagonal: ["Diagonal Arrows +1", "", "2 šikmé střely navíc", "Na dálku bez postihu. Zblízka kladivem −20 % ATK a za každý další kus se to sčítá, proto vezmi nejvýš jeden. Notebook ho po kontrole snížil z S+ na S."],
    rage: ["Rage", "", "+1 % útoku za každé 1 % ztraceného HP", "Nejsilnější, když hraješ s málo HP. Nepůsobí na Strike, Star a Meteor."],
    invincible: ["Invincibility Star", "", "2 s nesmrtelnosti každých 10 s", "Kryje výpady kladivem zblízka. Nekombinuj s aurami, mají jiné časovače."],
    wukong_hul: ["Heavenly Havoc", "", "aktivní skill, hůl se točí 4–5 s a roste", "Odemyká se na Wukongovi od Lv. 70. Při točení tě podle notebooku nezasáhnou střely."],
    lightning: ["Thunder 'n Lightning", "", "blesková forma postupně zvyšuje poškození", "Jen s Celestial Might. Popis ve hře slibuje rostoucí poškození; podle wiki ve skutečnosti s určitou šancí spustí hod hromem nebo řetězový blesk."],
    aspd: ["Attack Speed Boost", "", "rychlost útoku +25 %", "Padá nejčastěji. Stačí 1–2, potom dej přednost útoku a critu."],
    inspire: ["Inspire", "", "rychlost útoku +25 %, po zabití +50 %", "Lepší verze Attack Speed Boost – bonus platí do konce místnosti."],
    overdraft: ["Overdraft", "", "rychlost útoku +45 %, zkušenosti −20 %", "Silné, ale zpomalí další levely. Ber ho až později v běhu, na farmení ne."],
    front: ["Front Arrow +1", "", "+1 střela dopředu", "Sám přidá na dálku asi +50 % poškození, ale všem střelám i úderům kladiva bere 25 % útoku. Vezmi nejvýš jeden. Když už máš Diagonal Arrows, přeskoč ho."],
    shield: ["Spinning Shield", "", "2 štíty krouží a chytají střely", "Pomáhá při boji zblízka. Podruhé přidá třetí štít."],
    bloodthirst: ["Bloodthirst", "", "+1,5 % HP za každé zabití", "Hodí se, když umíráš cestou k bossovi."],
    halo: ["Bloodthirst Aura", "", "6 s léčí 5 % HP za zabití, každých 14 s", "Silnější, ale dočasná obdoba Bloodthirst."],
    pain: ["Pain Suppression", "", "−30 % obdrženého poškození při útoku", "Platí jen ve chvíli útoku, ne při běhu. Dobré proti bossovi."],
    fury: ["Fury", "", "+0,4 % rychlosti útoku za 1 % ztraceného HP", "Doplňuje Rage při hře s málo HP."],
    sated: ["Sated", "", "+60 % poškození při plném HP", "Sedí k tvému prstenu s Max State – Crit. Potřebuje léčení (Bloodthirst, Bloodthirst Aura), abys držel plné HP."],
    hammer: ["Infinity Hammers", "", "každých 9 s 6 bleskových kladiv", "Jen s Celestial Might. Kladiva prolétají nepřáteli a mají crit."],
    slow: ["Slow Projectile", "", "střely nepřátel o 50 % pomalejší", "V N83+ usnadní uhýbání i výpady kladivem."],
    side: ["Side Arrows +1", "", "2 střely do stran", "Na dálku bez postihu, zblízka −20 % ATK. V runě Recovery na ně máš +24 % šanci. Notebook je po kontrole snížil z A na B."],
    headshot: ["Headshot", "", "12,5 % šance zabít moba hned", "Na davy výborné, na bosse nefunguje."],
    bouncy: ["Bouncy Wall", "", "střely se 2× odrazí od stěn", "Po odrazu −50 % poškození. Dobré s bočními a šikmými střelami."],
    piercing: ["Piercing Shot", "", "střela projde nepřítelem", "Za každý průlet −33 %. Neber k Ricochet."],
    dodge: ["Dodge Master", "", "úhyb +20 %", "Stálá obrana bez podmínek."],
    boots: ["Hermes Shoes", "", "rychlost pohybu +12 %, úhyb +15 %", "Rychleji utečeš střelám."],
    giant: ["Giant", "", "útok +35 %, HP +5 %, postava +20 %", "Jsi větší cíl. S Dwarf se velikost vyrovná a bonusy zůstanou."],
    dwarf: ["Dwarf", "", "Crit Chance +10 %, postava −20 %", "Menší cíl. Ideální spolu s Giant."],
    axe_death: ["Death Axe", "", "zabitý nepřítel vystřelí 6 seker", "Čistí davy; u zdí nefungují."],
    axe_whirl: ["Whirlwind Axe", "", "občas přivolá 2–5 točících se seker", "Silné na bosse."],
    axe_hurl: ["Hurling Axe", "", "útok má šanci hodit sekery", "Čím víc střel máš, tím víc seker. Silné na bosse."],
    absolute: ["Absolute Strike", "", "po kousku běhu další útok 2×", "Stačí přeběhnout zhruba šířku obrazovky."],
    freeze: ["Freeze", "", "zmrazí nepřítele na 2 s", "Jediná elementální střela, která má v pozdní hře smysl. Na některé bosse nepůsobí."],
    chilling: ["Chilling Blast", "", "zabití zmrazí okolní nepřátele", "S Headshot výbuch mrazu i zabíjí."],
    smart: ["Smart", "", "zkušenosti +30 %, strop levelu +2", "Obětuješ jednu volbu teď a dostaneš dvě až na konci běhu. V těžkých kapitolách ho přeskoč. Hodí se na farmení a do Mystery Mine (efekt 5×). Nezrychluje level účtu. Notebook ho 12. 12. snížil z B na C."],
    clone: ["Shadow Clone", "", "15 % šance přivolat klona na 8 s", "Dává smysl hlavně se sadou přivolávačů."],
    bat: ["Summon One-eyed Bat", "", "15 % šance přivolat netopýra na 8 s", "Jen do sestavy s přivolávači."],
    wall: ["Through the Wall", "", "chodíš skrz zdi, útok +15 %", "Jen od ďábla. Chrání i před pastmi – Ancient Maze a poslední kapitoly."],
    wingman: ["Wingman", "", "spirit zachytává střely", "V N83+ dobré krytí; v místnostech plných střel až A. Notebook ho po kontrole zvedl z C na B."],
    critaura: ["Crit Aura", "", "Crit Chance +47,5 % na 2 s z 8 s", "Méně spolehlivé než Crit Master."],
    promena: ["72 Forms", "", "občas tě promění v monstrum", "Až od Wukonga ★5 (máš ★4). Nepřátelé na tebe chvíli neútočí, ty jen chodíš."],
    opicky: ["Monkey Mirage", "", "při útoku vyšle opičky", "Až od Wukonga ★5 (máš ★4), zatím se ti nenabízí."],
    hp: ["HP Boost", "", "Max HP +20 %", "Jen když potřebuješ přežít o ránu víc nebo mít čím platit ďáblovi."],
    strongheart: ["Strong Heart", "", "léčení srdíčky +40 %, padají častěji", "V těžkých kapitolách slabé."],
    rear: ["Rear Arrow +1", "", "1 střela dozadu", "Zblízka sice +15 %, ale míří za tebe."],
    thunder: ["Thunderbolt Strike", "","kladivo ↔ blesk kdykoli","Hodí se jen v dlouhých kapitolách se zdmi: blesková forma pak nemá časový limit. Na bosse a v krátkých kapitolách (N93, H63) ho přeskoč."],
    strike: ["Strike (4 elementy)", "", "meč spadne na nepřítele", "Nejlepší z elementálních: Strike, Star, Circle, Sword, Meteor. Mimo blesk neber stejný element dvakrát."],
    star: ["Star (4 elementy)", "", "hvězda spadne na nepřítele", "Druhá volba mezi elementálními."],
    circle: ["Circle (5 elementů)", "", "2 koule krouží kolem tebe", "Třetí volba, jen z nouze."],
    sword: ["Sword (4 elementy)", "", "2 meče krouží kolem tebe", "Čtvrtá volba, jen z nouze."],
    meteor: ["Meteor (4 elementy)", "", "meteor spadne na nepřítele", "Poslední z elementálních."],
    bomb: ["Death Bomb", "", "zabitý nepřítel vybuchne", "Na farmení davů ano, na bosse nic."],
    nova: ["Death Nova", "", "zabitý nepřítel vystřelí do 8 směrů", "Na farmení davů ano, na bosse nic."],
    explo: ["Explosive Arrow", "", "po 5 s běhu nebo stání výbušné střely", "Dlouhé nabíjení."],
    price: ["Price of Strength", "", "10 s síly, potom oslabení", "Na začátku místnosti útok +40 %, potom jsi slabší a dostáváš o 20 % víc. Jen na rychlé místnosti."],
    sp_freeze: ["Spirit - Freeze", "", "tvoje rychlost útoku +18 %", "Jediný spirit skill, který za něco stojí."],
    spdaura: ["Speed Aura", "", "rychlost útoku +62,5 % na 2 s z 8 s", "V průměru jen asi +12,5 %."],
    water: ["Water Walker", "", "chodíš po vodě a lávě, útok +15 %", "Jen od ďábla; smysl má na mapách s vodou."],
    agility: ["Agility", "", "+0,3 % úhybu za 1 % ztraceného HP", "Slabší než Dodge Master, dokud nemáš hodně málo HP. Zařadil jsem ho já, notebook k němu neměl čísla."],
    grace: ["Grace", "", "+0,6 % léčení srdíčky za 1 % ztraceného HP", "Bloodthirst je jistější."],
    wolf: ["Summon Wolfhound", "", "15 % šance přivolat vlka na 8 s", "Od března 2024 už neblokuje střely. Jen do sestavy s přivolávači."],
    bone: ["Summon Bone Warrior", "", "15 % šance přivolat kostlivce na 8 s", "Stejné jako vlk."],
    elup: ["Element Upgrade", "", "elementy +100 až +250 %", "Bez elementálních skillů ti nic nepřidá."],
    greed: ["Greed", "", "zlato +20 %, dostáváš o 20 % víc", "V N83 jen škodí. Ber ho pouze při farmení zlata v lehkých kapitolách."],
    atkplus: ["Attack Plus", "", "útok +2,25 % za místnost bez zásahu", "V těžkých kapitolách tě něco trefí skoro vždy."],
    critplus: ["Crit Plus", "", "crit +1,42 % za místnost bez zásahu", "V těžkých kapitolách tě něco trefí skoro vždy."],
    hpplus: ["HP Plus", "", "HP +2,2 % za místnost bez zásahu", "V těžkých kapitolách tě něco trefí skoro vždy."],
    spdplus: ["Speed Plus", "", "rychlost útoku +1,87 % za místnost bez zásahu", "V těžkých kapitolách tě něco trefí skoro vždy."],
    bolt: ["Bolt", "", "střela s bleskem", "Poškození v pozdní hře nestačí na HP nepřátel."],
    blaze: ["Blaze", "", "střela zapálí na 2 s", "Poškození v pozdní hře nestačí na HP nepřátel."],
    poison: ["Poisoned Touch", "", "střela otráví do smrti", "Poškození v pozdní hře nestačí na HP nepřátel."],
    dark: ["Dark Touch", "", "za 1 s po zásahu výbuch", "Slabé a navíc budí spící houby."],
    holy: ["Holy Touch", "", "střely do stran ze zásahu", "Poškození v pozdní hře nestačí na HP nepřátel."],
    radiant: ["Radiant Star", "", "zásah hvězdou spustí Holy Touch", "Podle wiki nejslabší elementální skill."],
    burst: ["Element Burst", "", "elementy mohou dát crit", "Podle wiki pravděpodobně vůbec nefunguje."],
    angelic: ["Heal Overflow", "", "léčení nad plné HP zvedá Max HP", "Zisk 0,35 % a rychle klesá."],
    sp_multi: ["Spirit - Multishot", "", "spirit střílí 2×", "Poškození spiritů je zanedbatelné."],
    sp_front: ["Spirit - Front Arrow +1", "", "spirit +1 střela", "Poškození spiritů je zanedbatelné."],
    sp_bolt: ["Spirit - Bolt", "", "Crit +3 %, Crit Damage +15 %", "Zanedbatelný přínos."],
    // Arcana skilly (ze sigilů), 12. 12. 2026
    a_war: ["War Frenzy", "", "útok, crit a léčení výš, úhyb −20 %", "Crit Damage +50 % (na měsíci +80 %), léčení +30 %. Sigil odemkneš, až budeš mít na měsíci sigily Rage, Crit Master a Bloodthirst. Rage ti ještě chybí, na Crit Master máš 3/30 úlomků."],
    a_aura: ["Destruction Aura", "", "nepřátelé v auře dostávají o 18 % víc", "Sigil odemkneš, až budeš mít na měsíci sigily Crit Aura, Speed Aura, úhybnou auru a léčivou auru."],
    a_cryo: ["Cryocharge", "", "ledová vlna zmrazí nepřátele kolem tebe", "Nepotřebuje k tomu žádný další skill. Máš 20/30 úlomků, takže ji odemkneš nejdřív."],
    a_sword: ["Infinite Swordlight", "", "3 meče zaútočí samy každých 5 s", "Sigil odemkneš, až budeš mít na měsíci všechny čtyři sigily Strike. Frost Strike už tam máš, Blazing a Toxic mají 5 hvězd, Bolt 3."],
    a_summon: ["Master Summoner", "", "2 klony při vstupu do místnosti", "Když přivolaný pomocník zanikne, vybuchne. Plně se vyplatí jen s dalšími přivolávači."],
    a_frigid: ["Frigid Frost", "", "štíty zraňují a střílejí mrazivý paprsek", "Potřebuje Spinning Shield. Začátkem roku 2026 ho hra oslabila."],
    a_shower: ["Arrow Shower", "", "zásah občas spustí déšť šípů", "Plošné poškození. Sigil potřebuje 30 úlomků, máš 0."],
    a_swift: ["Swift Counter", "", "úhyb +15 %, po úhybu 5 mečů", "Desátý Arcana skill z verze 8.3. Data hry 8.5.0 uvádějí úhyb +10 % a po úhybu útok +10 % na 5 s (?)."],
    a_rim: ["Spinning Rim", "", "2 kotouče, Circle se změní na kotouče", "Smysl má jen tehdy, když bereš skilly Circle. Ty ti notebook radí vynechat."],
    a_fel: ["Felflare Descent", "", "ohnivý démon, klony +20 % poškození", "Bez sestavy s přivolávači podle notebooku spíš překáží."],
    sstrong: ["Strong Strong Heart", "", "rychlost útoku +2 % za srdíčko", "Funguje až s dalším Strong Heart mimo anděla, v praxi nic."]
  },
  poradna: [
  {
   "id": "plan",
   "skupina": "Plán na svátky",
   "ikona": "x_krabice_zbran",
   "nazev": "Plán do 4. ledna",
   "znamka": "ted",
   "plna": [
    "kontrola21"
   ],
   "plnaPozn": "Notebook s plánem souhlasí s úpravou. Pet Shop: mincí má vyjít na Fiery Frog, Verdafrost Bear i Pet Awakening Core, i když těsně. Dragon klíče: po druhé kontrole 21. 12. večer jen 2 kvůli Lucky Ball, zbytek na zvýšenou šanci na Magmara nebo Voideona. Anglická wiki u SS zbroje píše dva kusy Mythic +2, okno ve hře ale chtělo jen Mythic.",
   "otazka": "Co dělat v jakém pořadí do 4. ledna?",
   "kratce": "Dnes zkouška za 300 gemů, krabice zbroje a SS zbroj. 28. 12. krabice zbraně. Mezitím vybírej všechno, co ti na účtu leží zdarma.",
   "zdroj": "Zdroj: tvoje video 21. 12. 2026, společná kontrola Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře.",
   "obrazky": [],
   "bloky": [
    {
     "nadpis": "Co končí a kdy (vždy v 17:00)"
    },
    {
     "tab": [
      [
       "Kdy",
       "Co končí",
       "Co stihnout"
      ],
      [
       "út 22. 12.",
       "zvýšená šance v Pet truhlách",
       "otevřít 12 Pet klíčů; po 17:00 dalších 5 her Summit Clash"
      ],
      [
       "st 23. 12.",
       "Summit Clash",
       "35 her, jeden vstup dokoupit, když stojí 50 gemů"
      ],
      [
       "ne 27. 12.",
       "Clan Shop, Honor Shop, Pet Shop, Monster Arena",
       "3 Manor Key, 30 soubojů v aréně"
      ],
      [
       "po 28. 12.",
       "Soulstone Shop, první týden Champions' Christmas",
       "900 XP; koupit Inferno 5 a krabici zbraně"
      ],
      [
       "út 29. 12.",
       "Discount Gem Pack, Lucky Ball",
       "poslední možnost na krabici zbraně, Dragon klíče, hodit všechny míčky"
      ],
      [
       "so 2. 1.",
       "Spend Gifts, Golden Bell, Hero Defense, Sigil a Celestite Carnival, zvýšená šance na draky",
       "všechny odměny vybrat ručně"
      ],
      [
       "po 4. 1.",
       "passy sezony 191",
       "dohrát na 1 550 XP a dát Receive All"
      ]
     ]
    },
    {
     "pozor": "Jediná výjimka z 17:00: vánoční úkol na spotřebovanou energii (Champions' Christmas) se nuluje o půlnoci."
    },
    {
     "nadpis": "Každý den"
    },
    [
     "160 energie: dvakrát dokoupit za 60 a 80 gemů. Nejlevnější tah Vánoc, počítá se do čtyř akcí.",
     "Hero Defense 2×, Hero Duo 3 hry, Ancient Maze i s druhým vstupem, ostatní denní režimy zdarma.",
     "Expedition 5 až 10 pater v Normal i Hero. Nic nestojí a leží tam 10 Dragon klíčů a 110 úlomků hrdinů.",
     "Všechny denní věci do 2. 1. vyjdou na 3 170 gemů. I ty se počítají do Spend Gifts."
    ],
    {
     "nadpis": "Tři věci nedělej"
    },
    {
     "karty": [
      {
       "o": "x_key_prisma",
       "n": "Prismastone klíče a krabici zbraně",
       "s": "neotvírat",
       "t": "Klíče čekají na akci, která je vrací. Krabici otevři, až padne druhá zbraň.",
       "z": "ne"
      },
      {
       "o": "i_might",
       "n": "Quality Down na kladivu",
       "s": "teď ne",
       "t": "Až v den, kdy bude hotová druhá S Mythic zbraň.",
       "z": "ne"
      },
      {
       "o": "x_giants_contract",
       "n": "S kusy, zbraně a Giant's Contract",
       "s": "neobětovat",
       "t": "Nerozebírat ani nedávat do fúzí. Fuse All nepoužívej.",
       "z": "ne"
      }
     ]
    },
    {
     "nadpis": "Kde se Claude, notebook a Astra neshodli"
    },
    {
     "tab": [
      [
       "Věc",
       "Kdo co říkal",
       "Co platí"
      ],
      [
       "Ruda: zbroj, nebo Trident",
       "notebook Trident, Astra a Claude zbroj",
       "zbroj, protože Trident se teď vyrobit nedá"
      ],
      [
       "100 Dragon klíčů",
       "notebook nejdřív počkat, pak otevřít; Astra a Claude po druhé kontrole počkat",
       "jen 2 kvůli Lucky Ball, zbytek na zvýšenou šanci na Magmara nebo Voideona"
      ],
      [
       "Oranžové krabice",
       "notebook nejdřív Blazo, 22. 12. už stejně jako Astra Aquea",
       "Aquea, všem Attack +200; další krabice Bobo"
      ],
      [
       "Bobo, nebo Dragon Girl",
       "notebook Dragon Girl, Astra a Claude Bobo",
       "Bobo, za stejné krabice dá víc a nebere Wukongovi fialové Trialstone"
      ],
      [
       "Soulstones po Shari",
       "notebook Onir, Astra zelené kameny pro Boba",
       "Onir, kameny pro Boba se do té doby nasbírají samy"
      ],
      [
       "Soulstones",
       "notebook Onir, Astra a Claude Shari",
       "Shari, potom Onir"
      ],
      [
       "Pořadí kapitol",
       "notebook N93, Astra a Claude i12",
       "i12, dá 5 úlomků Judgment Wings"
      ],
      [
       "Práh 70 000",
       "Astra ano, notebook spíš ne",
       "ne, gemy z Growth Fundu už jsou započítané v zásobě"
      ],
      [
       "Hledání sad run",
       "notebook až na Lv.15, Astra a Claude teď po 100 pokusech",
       "teď, pokusy se stejně počítají do odměn"
      ],
      [
       "Bone Warrior na Titan Tales",
       "notebook počkat, Astra a Claude hned",
       "hned, stojí 10 Void Fragment"
      ],
      [
       "Třetí SS kus",
       "notebook nechal otevřené, Astra prsten Warsignet",
       "prsten, náramek až po něm"
      ]
     ]
    },
    {
     "nadpis": "Co mi poslat jako snímek"
    },
    "World → Medal → Equipment, skiny zbraní (Equipment → zbraň → tričko), Refine u všech kusů, Estate Shop, Assist List až dolů a počty pokusů u run (Talent → Rune → Forge). Celý seznam je v záložce Co teď.",
    {
     "odkaz": [
      [
       "gemy",
       "Gemy a velký nákup"
      ],
      [
       "sszbroj",
       "SS zbroj"
      ],
      [
       "trident",
       "Trident"
      ],
      [
       "klice",
       "Klíče"
      ]
     ]
    }
   ]
  },
  {
   "id": "stage",
   "skupina": "Kapitoly a farmení",
   "ikona": "st_k",
   "nazev": "Stage – co kde padá",
   "znamka": "ted",
   "otazka": "Co padá v N / H / I kolem mého postupu a co nového mě čeká?",
   "kratce": "Jsi na N93, H63 a i12. Nejlepší jednorázová odměna z těchto tří je i12: 200 gemů, 4 Relic klíče a 5 úlomků Judgment Wings. Z hotových kapitol jezdi hlavně H60, H61 a H62.",
   "plna": [
    "stage"
   ],
   "plnaPozn": "Celá odpověď je ze 13. 12. a počítá s N88 a H62. Ve třech věcech se notebook spletl: Magestone v Infernu je i10 Defense, i11 Attack, i12 Balanced a takhle se točí dál. Všechny vlny v jedné místnosti mají z tvého okolí N80, N85 a N95. V Hero od H62 si tabulka a pravidlo wiki u Defense a Balanced odporují.",
   "bloky": [
    {
     "nadpis": "Kde jsi a co tě čeká"
    },
    {
     "karty": [
      {
       "o": "st_pisek",
       "n": "Inferno 12 · 20/30",
       "s": "30 místností, pasti",
       "t": "Zbývá 10 místností. Odměna: 200 gemů, 4 Relic klíče, 10 Radiant Relic Sourcestone a 5 úlomků Judgment Wings. i13 je potom stěna: 50 místností a jewely se tam počítají dvakrát.",
       "z": "ted"
      },
      {
       "o": "st_tL",
       "n": "Normal 93 · 6/10",
       "s": "10 bossů",
       "t": "Místnost 10 je o třetinu silnější než 6. Za ni 130 gemů, 25 energie a další patra Expedition. N95 má všech 40 vln v jedné místnosti.",
       "z": "ted"
      },
      {
       "o": "st_k",
       "n": "Hero 63 · 5/10",
       "s": "10 vln, 26 bossů",
       "t": "Andělé jsou jen v místnostech 4 a 9. Potom H64 (50 místností), H65 (20) a krátká H67 (10 bossů), dobrá na farmení.",
       "z": "ted"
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
   "zdroj": "Tabulky archero.wiki a Archero Wiki by DQ, stav z videa 21. 12. 2026."
  },
  {
   "id": "posun",
   "skupina": "Kapitoly a farmení",
   "ikona": "sk_life",
   "nazev": "Zaseknutý postup",
   "znamka": "ted",
   "otazka": "Stojím na N93 6/10, H63 5/10 a i12 20/30. Co změnit a jak se posunout?",
   "kratce": "Pořadí je i12, potom N93, potom H63. Energii klidně pal v pokusech, do vánočních akcí se počítá stejně jako Quick Raid. Nejdřív ale vyber sílu, která ti leží na účtu zdarma. Se SS zbrojí to půjde snáz.",
   "plna": [
    "uniklo21",
    "posun"
   ],
   "plnaPozn": "První text je nový (21. 12.). Notebook v něm radí začít N93, Claude s Astrou i12 kvůli jednorázové odměně.",
   "bloky": [
    {
     "nadpis": "V jakém pořadí"
    },
    {
     "cislovat": true,
     "karty": [
      {
       "o": "st_pisek",
       "n": "Inferno 12",
       "s": "zbývá 10 místností",
       "t": "Místo Dragon's Ring zkus Bull Ring z batohu. Odolnost proti střelám v Infernu skoro nefunguje, Damage Resistance ano. U ďábla ber Through the Wall, projdeš pastmi. Hru během Inferna nevypínej.",
       "z": "ted"
      },
      {
       "o": "st_tL",
       "n": "Normal 93",
       "s": "6/10, bossové",
       "t": "Prsteny i zbraň nech. Zkus to s novým drakem i se Shadexem. Geogonův štít střídej s nesmrtelností Frothy Capy, ať se kryjí za sebou.",
       "z": "ted"
      },
      {
       "o": "st_k",
       "n": "Hero 63",
       "s": "5/10",
       "t": "Stejná sestava jako na N93.",
       "z": "ted"
      }
     ]
    },
    {
     "nadpis": "Bossové v N93"
    },
    [
     "Nine-tailed Fox: hned se k ní přilep, oheň tě mine.",
     "Infernal Demon: na začátku uhni do strany a stůj mezi ohnivými kruhy.",
     "Savage Spider: odhazuj ho, nenech ho dojít k sobě."
    ],
    {
     "nadpis": "Síla, která ti leží na účtu"
    },
    {
     "karty": [
      {
       "o": "x_dr_thunderfrost",
       "n": "Nový SS drak",
       "s": "největší zisk",
       "t": "Asi +2 500 až 2 800 Attack a +4 900 až 5 600 HP. Viz Draci.",
       "z": "ted"
      },
      {
       "o": "h_stella",
       "n": "Stella na Lv.60",
       "s": "1,6 mil. zlata",
       "t": "Attack +6 % a +125 všem hrdinům.",
       "z": "ted"
      },
      {
       "o": "i_talisman",
       "n": "Refine → Advance",
       "s": "materiál v batohu",
       "t": "Locket +2 106 HP, Ring 1 +287 Attack, Bracelet +309 Attack v základu.",
       "z": "ted"
      },
      {
       "o": "x_g47",
       "n": "Přeskládat jewely",
       "s": "zdarma",
       "t": "Ring 1 na stupni 28 dá Attack Speed +20 % při plném HP.",
       "z": "ted"
      },
      {
       "o": "e_scepter",
       "n": "Stardust Scepter",
       "s": "30/30",
       "t": "Každých 6 sekund déšť hvězd po celé mapě.",
       "z": "ted"
      }
     ]
    },
    {
     "nadpis": "Na co si dát pozor"
    },
    [
     "Odolnost proti střelám máš asi 37 %. Příšery kolem N93 ji navíc z pětiny až třetiny ignorují. Stavět sestavu na odolnost teď nemá smysl.",
     "Spoléhej na rychlé zabití, chvíle nezranitelnosti, HP a srdce.",
     "Proti ohni pomůže Magmar na Perfect Epic a Fiery Frog.",
     "Za gemy se oživuj jen v místnosti 9 nebo 10."
    ],
    {
     "rada": [
      "invincible",
      "aspd",
      "multishot",
      "ricochet",
      "critmaster",
      "slow"
     ],
     "text": "Štít nezranitelnosti, všechno na Attack Speed a srdce."
    },
    {
     "nadpis": "Expedition"
    },
    "Normal i Hero máš otevřené až do patra 1520 (počítáno z hotových místností). Energii nestojí. Na Hero patrech leží 10 Dragon klíčů, 110 úlomků hrdinů a 2 600 Evolution Chip.",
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
       "draci",
       "Draci"
      ]
     ]
    }
   ],
   "zdroj": "Tvoje video 21. 12. 2026, společná kontrola Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře."
  },
  {
   "id": "farmeni",
   "skupina": "Kapitoly a farmení",
   "ikona": "x_g58",
   "nazev": "Farmení",
   "znamka": "ted",
   "plna": true,
   "otazka": "Kam dávat energii a Quick Raid na N93, H63 a i12?",
   "kratce": "Quick Raid jde jen na hotové kapitoly, tedy do N92, H62 a i11. Základ: H60 (zbraně a Defense Magestone) a H61 (Attack Magestone). Do 2. 1. utrať každý den 160 energie.",
   "obrazky": [
    {
     "obr": "s_drak",
     "popis": "Magmar chce Attack Magestone (614/400), Geogon a Shadex Defense (671). Obojí padá jen v Hero a Infernu.",
     "kde": "Equipment → Dragon Magic"
    },
    {
     "obr": "s_kridla",
     "popis": "Nocturne Wings Lv.67, 69/750 Winged Breath. Další level asi za dva dny.",
     "kde": "Equipment → Wings"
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
       "Zbraně a Defense Magestone",
       "Hero 60",
       "zbraň + náramek, peří, Glittersand"
      ],
      [
       "Attack Magestone a zbroj",
       "Hero 61",
       "další levely Magmara"
      ],
      [
       "Knihy a prsteny",
       "Hero 62",
       "kniha + prsten; tři Epic knihy chybí na zlatý glyf Enlightenmentu"
      ],
      [
       "Vejce Flame Ghost",
       "Hero 27",
       "Crit Damage do Pet Parku, k tomu zbraň + kniha"
      ],
      [
       "Legendary totem",
       "Normal 81–92",
       "nejvíc XP, ale žádné kameny na draky ani Bloodthirst Stone"
      ]
     ]
    },
    {
     "nadpis": "Energie do 2. 1."
    },
    {
     "tab": [
      [
       "Energie za den",
       "Gemy",
       "Verdikt"
      ],
      [
       "120",
       "0",
       "málo"
      ],
      [
       "160",
       "140 (60 + 80)",
       "ano, každý den"
      ],
      [
       "180 až 200",
       "240",
       "jen v neděli, když chybí málo"
      ],
      [
       "250",
       "přes 500 (?)",
       "ne"
      ]
     ]
    },
    [
     "Nejdřív Hero Defense 2×5, potom denní režimy, zbytek do Quick Raidu.",
     "Energii ze 13 nevybraných Stage Rewards si vezmi ve dnech, kdy ti chybí do 160.",
     "Ručně, když máš energii navíc: nejvíc zlata, Epic výbavu a jewely dá i7 (10 místností) nebo i10 (20).",
     "Zbraně, zbroje ani S kusy nerozebírej, dokud není hotová SS zbroj a Trident."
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
   "zdroj": "Tvoje video 21. 12. 2026, společná kontrola Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře.",
   "plnaPozn": "Odpověď je z 8. 12. pro N83 / H58 / i10. Nové kapitoly má Stručně. Dvě věci v ní neplatí: i9 dává Balanced a i10 Defense Magestone, a peří i Glittersand padají také v Normal."
  },
  {
   "id": "skilly",
   "skupina": "Kapitoly a farmení",
   "ikona": "sk_multishot",
   "nazev": "Skilly – tier list",
   "plna": true,
   "plnaPozn": "Text obsahuje čtyři odpovědi: tier list, jeho doplnění, Smart a skilly ze sigilů a kladiva. V doplnění notebook po mém upozornění opravil pořadí (Diagonal Arrows z S+ na S, Side Arrows z A na B, Wingman z C na B). Ve stručné verzi už je opravené pořadí.",
   "otazka": "Které skilly v běhu jsou nejlepší a jak vybírat?",
   "kratce": "Nejdřív víc zásahů (Multishot, Ricochet), potom Crit Master a Attack Boost zhruba 1 : 1, rychlost útoku stačí 1–2×. Seřazeno pro Wukonga s Celestial Might, postup N93 / H63 / i12.",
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
       "n": "Thunder 'n Lightning",
       "s": "Tier S",
       "t": "V bleskové formě zvyšuje poškození s každým dalším zásahem. Ber vždy.",
       "z": "ano"
      },
      {
       "o": "sk_hammer",
       "n": "Infinity Hammers",
       "s": "Tier A",
       "t": "Každých 9 s hodí 6 bleskových kladiv, která prolétnou nepřáteli a mají crit.",
       "z": "ano"
      },
      {
       "o": "sk_thunder",
       "n": "Thunderbolt Strike",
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
       "n": "Infinite Swordlight *",
       "s": "Tier B · máš 1 ze 4 podmínek",
       "t": "3 meče zaútočí samy každých 5 s. Sigil odemkneš, až budeš mít na měsíci všechny čtyři sigily Strike. Frost Strike už tam máš, Blazing a Toxic mají 5 hvězd, Bolt 3.",
       "z": "mozna"
      },
      {
       "o": "sk_a_frigid",
       "n": "Frigid Frost *",
       "s": "Tier B",
       "t": "Štíty zraňují a střílejí mrazivý paprsek. Potřebuje Spinning Shield. Začátkem roku 2026 ho hra oslabila.",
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
       "n": "Swift Counter",
       "s": "bez hodnocení · máš 0/30",
       "t": "Úhyb +15 %, po úhybu 5 mečů. Desátý Arcana skill z verze 8.3. Data hry 8.5.0 uvádějí úhyb +10 % a po úhybu útok +10 % na 5 s (?).",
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
   "zdroj": "Notebook 12. 12. 2026 (čtyři odpovědi), zkontrolováno podle archero.wiki (popisy a ikony), názvy z Archero Wiki Fandom a allclash.com.",
   "obrazky": []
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
     "popis": "Celestial Might M+2 Lv.100 – tvoje zbraň.",
     "kde": "Výbava → zbraň (rozklikni pro popis forem)"
    },
    {
     "obr": "s_hero_wukong",
     "popis": "Wukong ★4 v Golden Eyes, 30/120 úlomků na ★5.",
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
       "N93, H67 a další Boss",
       "Ne",
       "Na bosse stačí běžné nabití bleskové formy. Místo vezmi Multishot, Crit Master nebo Infinity Hammers."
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
    "Cena za to: kladivová forma potom bije jen zblízka, takže přijdeš o hod přes zeď. Nejlíp funguje společně s Thunder 'n Lightning.",
    {
     "pozor": "Formy a efekty jsou podle wiki, zkontroluj je v popisu zbraně."
    },
    {
     "nadpis": "Wukong"
    },
    [
     "Hůl Goldwish Cudgel letí přes zdi a díky ★1 se odráží – střílej kolmo ke zdi.",
     "Slabina: kontaktní poškození. K bossům na tělo jen se štítem draka Shadex nebo během Heavenly Havoc (imunita na střely).",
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
   "plnaPozn": "Odpověď z 10. 12. Ceny platí z obrazovky: první dobití energie 60 gemů, druhé 80. Quick Raid: teď platí Hero 60 a 61, viz Farmení.",
   "otazka": "Co mám každý den odjet a udělat?",
   "kratce": "Klan → odměny a karty → modlitba → Hero Patrol → Estate a Monster Farm, potom denní režimy, Expedition a Quick Raidy. Den ve hře končí v 17:00. Do 2. 1. přidej 160 energie denně, Hero Defense a dva dokupy energie.",
   "obrazky": [
    {
     "obr": "s_daily",
     "popis": "Daily Pack – Supply Pack je zdarma (30 gemů + Evolution Chip – ikona sušenky), vybírej ho denně.",
     "kde": "Shop (truhla vlevo dole) → Daily Pack"
    },
    {
     "obr": "s_talenty",
     "popis": "Modlitba (Pray) je v záložce Altar. Další talenty až na levelu 111.",
     "kde": "Talent (šipka na spodní liště) → Altar"
    },
    {
     "obr": "s_eventy",
     "popis": "Denní eventy: Hero Duo, Hero Defense, Mystery Mine.",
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
       "4 vejce + pomoc klanu, 2× reklama; v Boss parku kameny a poklad; 5 návštěv cizích farem; Lucky Machine netočit; Arena denní truhla a zápasy"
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
       "aktuální dočasný event (teď Hero Defense, 2× 5 energie)",
       "podle eventu",
       "S úlomky, křídla, Empyrium, klíče"
      ],
      [
       "Po, St, Pá (+ Ne)",
       "Up-close Dangers",
       "2× 10 energie; dokup 100 gemů vynech",
       "nejvíc XP, zlato, Brave Emblem, Dew, Gold Leaf"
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
       "Bloodthirst Stone na Equipment Altar (55/60, máš 288), runy"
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
     "pozor": "Neděle = všechny eventy naráz. Up-close Dangers klidně přes Quick Raid."
    },
    {
     "nadpis": "Energie, Quick Raid, Expedition"
    },
    [
     "Do 2. 1. dokup energii každý den dvakrát (60 + 80 gemů), po svátcích zase nejvýš jednou.",
     "Quick Raid máš teď 17 až 19× denně, protože 10 přidává pass. Základ: Hero 60 a Hero 61. Hero 27 jen kvůli vejcím Flame Ghost.",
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
     "Reset je v 17:00 (v létě v 18:00), potvrzují to odpočty z videa. Jen úkoly v Champions' Christmas se nulují o půlnoci.",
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
       "jak": "Odklikni přes Quick Raid. Dokup nemá smysl."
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
       "jak": "World → Clan → Events. Levá brána dává víc kostí, pravá víc masa. Dej submit hned, do dalšího týdne se nepřenáší. Někdy místo něj běží Gold Pillagers."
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
    "Vánoční akce a jejich konce jsou v „Plán do 4. ledna“, ostatní dočasné eventy v „Eventy a gemy“."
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
    "plangemy21",
    "eventy",
    "co_gemy"
   ],
   "plnaPozn": "První text je nový (21. 12.), platí ale nákup z otázky Gemy a velký nákup.",
   "otazka": "Kolik gemů dávat do kterého eventu a co se vyplatí?",
   "kratce": "Do 2. 1. běží akce, které vracejí odměny za utracené gemy: Spend Gifts a Lucky Ball. Velký nákup proto udělej do 29. 12. Mimo to dávej gemy jen do 2. vstupu Ancient Maze a do energie.",
   "obrazky": [
    {
     "obr": "s_eventy",
     "popis": "Eventy ve hře.",
     "kde": "Events (terč vpravo dole)"
    }
   ],
   "bloky": [
    {
     "nadpis": "Co se kam počítá o Vánocích"
    },
    {
     "tab": [
      [
       "Co děláš",
       "Spend Gifts",
       "Lucky Ball",
       "Golden Bell",
       "Champions' Christmas"
      ],
      [
       "Utrácíš gemy",
       "ano",
       "ano, do 1 000 gemů",
       "ne, chce gemy získat",
       "jen úkol za 200 gemů"
      ],
      [
       "Utrácíš energii",
       "jen koupenou",
       "přes denní režimy",
       "ano",
       "ano, 10 až 250 denně"
      ],
      [
       "Otevíráš Dragon truhly",
       "ne",
       "ano",
       "ne",
       "ne"
      ],
      [
       "Otevíráš Prismastone truhly",
       "ne",
       "ne",
       "ne",
       "jen denní úkol"
      ]
     ]
    },
    [
     "Energie pracuje ve čtyřech akcích, proto 160 denně.",
     "Prismastone klíče teď nepracují nikde. Nech je zavřené.",
     "Golden Bell: zvonky šetři na X'mas Sleigh (20 zvonků, Attack +2 % a HP +800).",
     "Summit Clash (do 23. 12.): 35 her. Hero Defense (do 2. 1.): tým Gugu, Iris, Shingen, od obtížnosti 7 Taiga."
    ],
    {
     "nadpis": "Kolik gemů do kterého eventu"
    },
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
       "dokup ne"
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
       "Backpack Battle, Summit Clash",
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
       "Quality Down v den kování",
       "500 stranou",
       "zbroj i kladivo, každé zvlášť"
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
   "zdroj": "Tvoje video 21. 12. 2026, společná kontrola Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře."
  },
  {
   "id": "gourmet",
   "skupina": "Každý den a eventy",
   "ikona": "x_g33",
   "nazev": "Gourmet Feast (skončil)",
   "znamka": "nechat",
   "plna": [
    "co_gourmet",
    "gourmet"
   ],
   "plnaPozn": "V první odpovědi je chyba: 10 úlomků Nocturne Wings na ★1 nestačí, podle wiki chybí asi 24. Proto má přednost Unicorn.",
   "otazka": "Co koupit v obchodě Gourmet Feast?",
   "kratce": "Event skončil kolem 19. 12. Pořadí nákupů si nech na příště: nejdřív gemy za 1 každý den a potom Empyrean Unicorn ×20, na další hvězdu ti pořád chybí 5 úlomků.",
   "obrazky": [],
   "bloky": [
    {
     "nadpis": "Pořadí nákupů, až se event vrátí"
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
       "o": "p_unicorn",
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
       "n": "Evernight Lamp ×6",
       "s": "6 000",
       "t": "Nejlepší Empyrium, ale na ★1 chce 90 úlomků.",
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
       "Bladespin Tower – rotující čepele",
       "30 (+30/40/50)",
       "hlavní věž; bez 1. upgradu slabá – skill ledový meč"
      ],
      [
       "Cannon Tower – dělová věžička",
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
       "Teleportation Tower",
       "30",
       "vrací moby na start (ne bossy), ~5 kusů zablokuje cestu"
      ],
      [
       "Totem Tower",
       "20",
       "přitáhne moby; nikdy přímo před krystal"
      ],
      [
       "Spitfire / Boulder / Mine / Electro Tower",
       "40",
       "oheň, valící kámen, miny, řetězové blesky – doplňky"
      ],
      [
       "Swamp Trap – bažinná past",
       "15",
       "nejlepší past, zpomaluje"
      ],
      [
       "Electro / Poison Mist / Spike Trap",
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
     "Skilly hrdiny: elementární (Element Upgrade, Element Burst) první."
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
     "Gemy: 3. vstup za 100 jen když by v pondělí utekl milník 3 600. Revive za gemy ne (reklama / Revivals z Clan Shopu). Balíčky ne."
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
       "n": "Flame Ghost *",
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
     "pozor": "Neplať: Lucky Machine za 100 gemů, Mystery Chest za 100, volné vejce za 50."
    }
   ],
   "zdroj": "Notebook 11. 12. 2026, obrázky monster z archero.wiki."
  },
  {
   "id": "vybava",
   "skupina": "Výbava",
   "ikona": "i_warplate",
   "nazev": "Výbava – další kroky",
   "znamka": "ted",
   "plna": [
    "runypvp21",
    "vybava21",
    "co_vybava"
   ],
   "plnaPozn": "První dva texty jsou z 21. 12. Bone Warriora v nich notebook radí nechat na Mythic, Titan Tales ale stojí jen 10 Void Fragment a na Trident to nic nezpomalí.",
   "otazka": "Co dál s výbavou: Refine, fúze, levely, glyfy?",
   "kratce": "Teď Refine u Locketu, Ring 1, Braceletu a jednou u zbraně. Potom SS zbroj Warplate, Trident, Trident na Mythic +1, prsten Warsignet a náramek Warbracer. Brzdí tě ruda, konkrétní S kusy a Void Fragment.",
   "obrazky": [
    {
     "obr": "i_kolaz_vybava",
     "popis": "Nasazená výbava 21. 12.: ATK 269 449, HP 1 218 506.",
     "kde": "Equipment"
    },
    {
     "obr": "s_fuze",
     "popis": "Kovárna 21. 12.: červené tečky svítí i u fúzí, které by sežraly S kus.",
     "kde": "Equipment → Blacksmith → Fuse Equipment"
    },
    {
     "obr": "k_kolaz_batoh",
     "popis": "Batoh od nejvyšší kvality. S kusy mají písmeno S vlevo dole, nerozebírat a nedávat do fúzí.",
     "kde": "Equipment → My Collection"
    }
   ],
   "bloky": [
    {
     "nadpis": "Pořadí na příští měsíce"
    },
    {
     "cislovat": true,
     "karty": [
      {
       "o": "i_talisman",
       "n": "Refine a drahokamy",
       "s": "hned",
       "t": "Všechno na to máš v batohu.",
       "z": "ted"
      },
      {
       "o": "k_warplate11",
       "n": "SS zbroj Warplate",
       "s": "chybí 1 S kus",
       "t": "Jeden Celestial Warplate Epic z krabice za 12 000 gemů. První várka 2 500 rudy jde sem.",
       "z": "cil"
      },
      {
       "o": "k_spearS",
       "n": "Trident",
       "s": "chybí 2 S kusy, po krabici 1",
       "t": "Expedition Fist a Celestial Might. Druhá várka rudy, odhad 6 až 8 týdnů.",
       "z": "cil"
      },
      {
       "o": "x_void_fragment",
       "n": "Trident na Mythic +1",
       "s": "300 Void Fragment a S zbraň",
       "t": "Nejlepší využití Void Fragment. Na potřebnou S zbraň v Ancient Legendary ti chybí dva Demon King Spearshield Epic.",
       "z": "cil"
      },
      {
       "o": "k_ringpS",
       "n": "Prsten Warsignet",
       "s": "chybí 2 S kusy",
       "t": "Dva Demon King Ring Epic. Posiluje Trident i zbroj.",
       "z": "cil"
      },
      {
       "o": "i_bracer",
       "n": "Náramek Warbracer",
       "s": "S kusy máš všechny",
       "t": "Přijdeš ale o Collision Damage Resistance 20 %, proto až čtvrtý.",
       "z": "cil"
      }
     ]
    },
    "Void Fragment: 270 máš, 45 dá Spend Gifts a 10 si vezme Bone Warrior. Vyjde to na 305, tedy právě na jedno povýšení za 300. Dokud nemáš potřebnou S zbraň, nech je ležet.",
    {
     "nadpis": "Co si odložit stranou"
    },
    {
     "tab": [
      [
       "Druh",
       "Obyčejné kusy, které nechat",
       "Na co"
      ],
      [
       "Zbraně",
       "4 Epic, 2 Perfect Epic, 1 Legendary",
       "Trident"
      ],
      [
       "Náramky",
       "4 Epic, 1 Perfect Epic, 1 Legendary",
       "Warbracer"
      ],
      [
       "Prsteny",
       "všechny 4 Epic, 2 Perfect Epic, 1 Legendary",
       "Warsignet"
      ],
      [
       "Zbroje",
       "všechny od Epic výš",
       "SS zbroj"
      ],
      [
       "Knihy",
       "Giant's Contract, Arcanum of Time",
       "zbytek na zlatý glyf a Mythic +2"
      ],
      [
       "Všechny S kusy",
       "bez výjimky",
       "SS výbava"
      ]
     ]
    },
    "Na rudu proto rozebírej jen kusy Common až Rare (mimo zbraně), 8 Epic locketů a 2 Epic náramky.",
    {
     "nadpis": "Refine → Advance (materiál máš)"
    },
    {
     "cislovat": true,
     "karty": [
      {
       "o": "i_talisman",
       "n": "Locket",
       "s": "8 Perfect Epic · 6 000 svitků",
       "t": "+2 106 HP v základu a třetí místo na glyf.",
       "z": "ted"
      },
      {
       "o": "i_band",
       "n": "Ring 1",
       "s": "6 Perfect Epic · 5 000 svitků",
       "t": "+287 Attack v základu.",
       "z": "ted"
      },
      {
       "o": "i_bracer",
       "n": "Bracelet",
       "s": "5 Perfect Epic · 4 000 svitků",
       "t": "+309 Attack v základu.",
       "z": "ted"
      },
      {
       "o": "i_might",
       "n": "Weapon",
       "s": "jen jednou · 1 Perfect Epic",
       "t": "+80 Attack. Další dvě Perfect Epic zbraně patří Tridentu.",
       "z": "ted"
      }
     ]
    },
    "Refine patří k místu, ne ke kusu. Zůstane ti i po výměně za SS zbroj nebo Trident. Obětuj jen obyčejné fialové kusy se zlatými rohy (Perfect Epic), nikdy S.",
    {
     "nadpis": "Medaile zdarma"
    },
    {
     "karty": [
      {
       "o": "k_bluebookS",
       "n": "7 nasazených S kusů",
       "s": "World → Medal → Equipment",
       "t": "Nosíš pět. Na chvíli přidej druhý Celestial Band a Celestial Codex a vyber Refined Equipment 5 a 6: natrvalo +250 HP a Max HP +1 %. Potom vrať původní kusy. Levely nepřesouvej. (Jestli je už máš, z videa nepoznám.)",
       "z": "ted"
      }
     ]
    },
    {
     "nadpis": "Bezpečná fúze"
    },
    {
     "karty": [
      {
       "o": "i_bone",
       "n": "Bone Warrior na Titan Tales",
       "s": "2 kusy z batohu + 10 Void Fragment",
       "t": "Dva Ancient Legendary slouč na Mythic, ten vlož do nasazeného. Útok spiritu +14,6 %.",
       "z": "ted"
      }
     ]
    },
    {
     "nadpis": "Glyfy"
    },
    [
     "Armor: místo modrého dej fialový z batohu, jestli tam modrý ještě je. Aspoň +80 HP zdarma.",
     "Zlatý glyf u Enlightenmentu chce 8 Epic knih, máš 5. Přijdou z kapitol a truhel."
    ],
    {
     "nadpis": "Které levely zvedat"
    },
    [
     "Levely až po Refine. Dá 4× až 9× víc za stejné svitky.",
     "Weapon a Armor co nejvýš. Locket, Bracelet a Spellbook klidně o 20 levelů níž.",
     "Prsteny a duchy už nelevelovat.",
     "Nech si svitky na Equipment Altar: 400 zbraně, 400 zbroje, 800 prstenů a 400 duchů."
    ],
    {
     "nadpis": "Nedělat"
    },
    {
     "karty": [
      {
       "o": "k_warplate11",
       "n": "Warplate M+1 → M+2",
       "s": "sežere S Warplate",
       "t": "Hra nabízí jen S kus, a ten je polovina budoucí SS zbroje.",
       "z": "ne"
      },
      {
       "o": "x_giants_contract",
       "n": "Giant's Contract a Celestial Codex",
       "s": "neobětovat",
       "t": "Kovárna je nabídne u Enlightenmentu. Codex je S kus a potřebuješ ho i na medaili.",
       "z": "ne"
      },
      {
       "o": "i_dring",
       "n": "Dragon's Ring a Laser Bat dál",
       "s": "nezvedat",
       "t": "Každý další stupeň bere Void Fragment, a ty patří Tridentu.",
       "z": "ne"
      }
     ]
    },
    {
     "odkaz": [
      [
       "sszbroj",
       "SS zbroj"
      ],
      [
       "trident",
       "Trident"
      ],
      [
       "drahokamy",
       "Drahokamy"
      ],
      [
       "oltare",
       "Oltáře"
      ],
      [
       "runy",
       "Runy"
      ],
      [
       "pvp",
       "PvP"
      ]
     ]
    }
   ],
   "zdroj": "Tvoje video 21. 12. 2026, společná kontrola Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře."
  },
  {
   "id": "sszbroj",
   "skupina": "Výbava",
   "ikona": "i_warplate",
   "nazev": "SS zbroj Warplate",
   "znamka": "cil",
   "plna": [
    "gemy21"
   ],
   "plnaPozn": "Notebook řadí Trident před zbroj, protože u nošené zbroje počítal s obranou 50 %. Podle dat hry je to jen 50% šance na odolnost +12 % na 4 sekundy. Proto platí zbroj první.",
   "otazka": "Jak vyrobit SS zbroj Divine Insight: Warplate?",
   "kratce": "Dobrý nápad: chybí ti jediná Celestial Warplate Epic a v krabici za 12 000 gemů ji vybrat jde (ověřil jsi 21. 12.). Zbroj vyrobíš ještě o svátcích. Ruda i ostatní materiál už leží v batohu.",
   "zdroj": "Zdroj: tvoje video 21. 12. 2026, společná kontrola Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře.",
   "obrazky": [
    {
     "obr": "k_kolaz_batoh",
     "popis": "Batoh: Celestial Warplate máš v Ancient Legendary, Legendary i Perfect Epic.",
     "kde": "Equipment → My Collection"
    }
   ],
   "bloky": [
    {
     "nadpis": "Postup"
    },
    [
     "1. Celestial Warplate Epic z krabice + 2 běžné Epic zbroje → Perfect Epic.",
     "2. S druhou Perfect Epic Warplate z batohu a běžnou Perfect Epic zbrojí → Legendary.",
     "3. S druhou Legendary Warplate z batohu → Ancient Legendary.",
     "4. S druhou Ancient Legendary Warplate a běžnou Legendary zbrojí (Void Robe) → druhá S Mythic zbroj.",
     "5. Blacksmith → Divine Arms: klepni na „+“ a ověř, že hra chce dvě S Mythic zbroje.",
     "6. Nošenou zbroj M+1 sniž přes Quality Down na Mythic (500 gemů).",
     "7. Blacksmith → Equipment Breakdown: 137 běžných kusů Common až Rare bez zbraní, 8 běžných Epic locketů a 2 běžné Epic náramky = 827 rudy. Dohromady 2 519 z 2 500.",
     "8. Divine Arms Smithing → Divine Insight: Warplate. Vznikne rovnou v kvalitě Mythic."
    ],
    {
     "pozor": "Kroky 1 až 8 udělej naráz až ve chvíli, kdy máš krabici v ruce a v kroku 5 hra potvrdí recept. Fúze ani kování vrátit nejde."
    },
    {
     "nadpis": "Co přinese proti dnešní zbroji"
    },
    {
     "tab": [
      [
       "",
       "Celestial Warplate M+1",
       "Divine Insight: Warplate"
      ],
      [
       "Max HP",
       "+12 %",
       "+30 %"
      ],
      [
       "Silný zásah (nad 10 % HP)",
       "bez ochrany",
       "o 20 % slabší a další 1,5 s o 30 %"
      ],
      [
       "Projectile Resistance",
       "–",
       "+6 %"
      ],
      [
       "Navíc",
       "blesky, poškození roste za zabité",
       "léčení za zabití, každých 5 s vodní koule, která nepřítele zpomalí"
      ]
     ]
    },
    [
     "Základní HP zbroje zůstane skoro stejné.",
     "Přijdeš o blesky a o jejich krátkou odolnost."
    ],
    {
     "nadpis": "Proč dřív než Trident"
    },
    "Trident teď vyrobit nejde, chybí mu ještě zbraň z Prismastone truhel, nejspíš až v únoru. Do té doby nasbíráš dalších 2 500 rudy, odhad je 6 až 8 týdnů.",
    {
     "odkaz": [
      [
       "gemy",
       "Velký nákup"
      ],
      [
       "trident",
       "Trident"
      ],
      [
       "vybava",
       "Refine a fúze"
      ]
     ]
    }
   ]
  },
  {
   "id": "trident",
   "skupina": "Výbava",
   "ikona": "k_spearS",
   "nazev": "Trident a SS výbava",
   "znamka": "cil",
   "plna": [
    "sporne21",
    "vybava21",
    "co_trident",
    "trident",
    "trident_ss"
   ],
   "otazka": "Kolik S zbraní chybí na Trident a co s červeným kladivem?",
   "kratce": "Chybí ti 2 S Epic zbraně: jedna Expedition Fist a jedna Celestial Might. Po krabici za 40 000 gemů jediná. Quality Down na nasazeném kladivu teď nedělej.",
   "obrazky": [
    {
     "obr": "s_povyseni_zbrane",
     "popis": "Povyšování S zbraně od Epic po Chaos: co se spotřebuje a kolik Void Fragment. Autor tabulky: Blazo bot.",
     "kde": "obrázek od hráčů"
    },
    {
     "obr": "s_trident",
     "popis": "Divine Insight: Trident 21. 12.: ruda 1 692 / 2 500.",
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
       "o": "x_krabice_zbran",
       "n": "S Epic zbraně",
       "s": "chybí 2",
       "t": "Na jednu S Mythic zbraň je potřeba 8 S Epic, ale většinu už máš sloučenou v batohu: Fist i Might v Legendary a Perfect Epic.",
       "z": "cil"
      },
      {
       "o": "i_might",
       "n": "První S Mythic zbraň",
       "s": "máš",
       "t": "Nasazené Celestial Might M+2. V den kování ho snížíš na Mythic.",
       "z": "ok"
      },
      {
       "o": "m_ruda",
       "n": "Soulsmith Essence",
       "s": "2 500 podruhé",
       "t": "První várka padne na SS zbroj. Další nasbíráš asi za 6 až 8 týdnů.",
       "z": "cil"
      },
      {
       "o": "x_key_prisma",
       "n": "Prismastone klíče",
       "s": "199",
       "t": "Odsud má přijít druhá zbraň. Otevřít až při Prismastone Chest Rebate.",
       "z": "nechat"
      }
     ]
    },
    {
     "nadpis": "Krok za krokem"
    },
    [
     "1. Expedition Fist Epic + 2 běžné Epic zbraně → Perfect Epic, s druhou Perfect Epic a běžnou Perfect Epic → Legendary, s druhou Legendary → Ancient Legendary. Stejně Celestial Might.",
     "2. Ancient Legendary Fist + Ancient Legendary Might + běžná Legendary zbraň → druhá S Mythic zbraň.",
     "3. V den kování: nasazené kladivo M+2 → Quality Down na Mythic (500 gemů, možná 1 000).",
     "4. Blacksmith → Divine Arms: 2× S Mythic a 2 500 Soulsmith Essence → Divine Insight: Trident."
    ],
    {
     "nadpis": "Krabice za 40 000 gemů"
    },
    [
     "Vybereš z ní Fist, Might nebo Spearshield. Je v nabídce jen jednou.",
     "Nech ji zavřenou. Když z truhel padne Fist, vyber Might. Když padne Might, vyber Fist.",
     "Tím je šance dokončit zbraň ze 199 klíčů 55 %, s krabicí otevřenou hned jen 31 %.",
     "Bez krabice je to 11 %. Stejných 40 000 gemů přímo v Prismastone truhlách dá jednu z potřebných zbraní jen v 38 % případů."
    ],
    {
     "nadpis": "Quality Down a Weapon Fuse Material"
    },
    {
     "karty": [
      {
       "o": "i_might",
       "n": "Quality Down červeného kladiva",
       "s": "teď ne",
       "t": "Přišel bys o bonusy M+1 a M+2 a nezískal nic. Dává smysl až s druhou S Mythic zbraní.",
       "z": "ne"
      },
      {
       "o": "x_g23",
       "n": "Weapon Fuse Material",
       "s": "k čemu je",
       "t": "Vrátí se při snížení kvality. Je to náhrada za obyčejnou Ancient Legendary zbraň při povýšení Mythic → M+1 → M+2. S zbraň nenahradí a do Refine ani do oltáře nejde.",
       "z": "ok"
      }
     ]
    },
    {
     "nadpis": "Nikdy nerozebírat"
    },
    [
     "Žádnou S zbraň, ani do oltáře, ani na glyfy.",
     "Běžné zbraně Epic, Perfect Epic a Legendary. Na recept potřebuješ 4 + 2 + 1."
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
     "nadpis": "Co po Tridentu"
    },
    {
     "tab": [
      [
       "Krok",
       "Co dá",
       "Co stojí"
      ],
      [
       "Trident Mythic +1",
       "víc poškození nad 50 % HP; pod 50 % léčení 20 % HP a další rána vezme nejvýš 10 %, jednou za 15 s",
       "300 Void Fragment, další S zbraň v Ancient Legendary a obyčejná zbraň v Ancient Legendary (nebo Weapon Fuse Material (?))"
      ],
      [
       "SS zbroj Mythic +1",
       "odolnost podle rychlosti útoku, asi 2 až 5 %",
       "300 Void Fragment a S zbroj v Ancient Legendary"
      ]
     ]
    },
    "Na tu další S zbraň máš základ: Demon King Spearshield v Legendary. K němu chybí dva Demon King Spearshield Epic. Relikvie Divine Insight Crown Trident přímo posiluje.",
    {
     "pozor": "V Hero Duel je kladivo špička. Trident na čisté kvalitě Mythic tam podle wiki prohrává, dorovná se až na M+1."
    },
    {
     "odkaz": [
      [
       "sszbroj",
       "SS zbroj je první"
      ],
      [
       "gemy",
       "Velký nákup"
      ],
      [
       "klice",
       "Klíče"
      ]
     ]
    }
   ],
   "zdroj": "Tvoje video 21. 12. 2026, společná kontrola Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře.",
   "plnaPozn": "První dva texty jsou z 21. 12. Starší počítají ještě se 3 a 4 chybějícími zbraněmi a s cenou 1 000 gemů za Quality Down, podle japonské wiki je to jeden krok za 500."
  },
  {
   "id": "drahokamy",
   "skupina": "Výbava",
   "ikona": "x_g47",
   "nazev": "Drahokamy",
   "znamka": "ted",
   "otazka": "Co mám v kterém kusu a co dál?",
   "obrazky": [
    {
     "obr": "s_jewel_levely",
     "popis": "Tvar kamene podle levelu (barva = druh): Lv1 malý úlomek · Lv2 kulatý · Lv3 trojúhelník · Lv4 kosočtverec · Lv5 pětiúhelník · Lv6 šestiúhelník · Lv7 sedmiúhelník · Lv8 obdélník · Lv9 osmiúhelník · Lv10 srdce · Lv11 diamant.",
     "kde": "Equipment → kus → Jewel"
    }
   ],
   "kratce": "Přeskládáním kamenů zvedneš Ring 1 i Bracelet na stupeň 28 úplně zadarmo. Ring 1 pak dá Attack Speed +20 % při plném HP. Než začneš slučovat, vyfoť všech devět kusů, sloučení nejde vrátit.",
   "bloky": [
    {
     "nadpis": "Přeskládání zdarma"
    },
    {
     "tab": [
      [
       "Kus",
       "Čtyři kameny potom",
       "Z čeho"
      ],
      [
       "Ring 1 (24 → 28)",
       "Topaz 7, Topaz 7, Amber 7, Amethyst 7",
       "Topaz 7 už tam je · 2× Topaz 6 z Ring 2 · Amber 6 z Ring 1 + Amber 6 z Ring 2 · 3× Amethyst 5 → 6, ten s Amethyst 6 z Ring 1"
      ],
      [
       "Bracelet (22 → 28)",
       "Calaite 7, Lapis 7, Emerald 7, Emerald 7",
       "Calaite 6 + 6 a Lapis 6 + 6 ze Spirit 2 a Braceletu · Emerald 7 ze Spirit 2 a z Armoru"
      ],
      [
       "Armor (29 → 28)",
       "místo Emerald 7 dej Emerald 6 ze Spirit 2",
       "bonus stupně 28 zůstane"
      ],
      [
       "Ring 2 a Spirit 2",
       "co zbude a co je v zásobě",
       "klesnou na 20 a 17, jejich bonusy jsou slabé"
      ]
     ]
    },
    {
     "pozor": "Nejdřív vyfoť všech devět kusů. Dva nasazené kameny naráz sloučit nejde, jeden musíš předtím sundat. Celkový součet klesne z 236 na 234, takže v Infernu bude jewel skóre o kousek nižší."
    },
    "Další krok: dva Tourmaline z prahů 3 000 a 6 000 ve Spend Gifts. S tím, co máš, z nich vznikne Tourmaline 7 do zbraně.",
    {
     "nadpis": "Tvoje kusy před přeskládáním"
    },
    {
     "karty": [
      {
       "o": "i_bracer",
       "n": "Bracelet",
       "s": "22 · chybí 6",
       "t": "Po critu na chvíli víc útoku. Nejlepší bojový bonus ze zbývajících. Teď: Topaz 5, Lapis 6, Calaite 6, Amethyst 5.",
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
       "t": "Coins from Battle +10 %, zlata máš dost. Teď: Calaite 6, Emerald 7, Emerald 6, Lapis 6.",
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
       "t": "Po zásahu krátce Attack +20 %. Emerald 7, Lapis 7, Calaite 8, Calaite 7.",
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
       "t": "Max HP +10 %. Emerald 7, Emerald 7, Calaite 7, Lapis 7.",
       "z": "ok"
      }
     ]
    },
    {
     "nadpis": "Kde vzít Lv.6 a Lv.7"
    },
    [
     "Mystery Mine (Út, Čt, So, Ne) je hlavní zdroj.",
     "Clan Shop: Random Lv.7 Jewel za 45 000 bodů nekupuj, druh je náhodný.",
     "Celestite Chest: každým pátým otevřením jistý Lv.4 nebo Lv.5. Máš 13 klíčů.",
     "Eventové obchody: Random Lv.5, když zbude měna."
    ],
    {
     "nadpis": "Slučování"
    },
    [
     "Do Lv.6 tři stejné na jeden o level vyšší, Lv.6 → Lv.7 dva stejné. V samotné zásobě tři stejné nemáš, stačí ale přeskládat kameny mezi kusy.",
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
       "Lapis (modrý)",
       "Max HP + Heart recovery",
       "1 120 / 230"
      ],
      [
       "Calaite (tyrkysový)",
       "Max HP + Max MP",
       "1 250 / 35"
      ],
      [
       "Dragonblood Stone (červeno-modrý)",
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
   "zdroj": "Tvoje video 21. 12. 2026, společná kontrola Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře.",
   "plna": [
    "co_jewely"
   ],
   "plnaPozn": "Celá odpověď je starší (13. 12.). Dnešní stav a pořadí jsou ve Stručně. Notebook tehdy tvrdil, že ze zásoby žádný kus na 28 nezvedneš. Platí to jen bez přeskládání mezi kusy."
  },
  {
   "id": "runy",
   "skupina": "Výbava",
   "ikona": "sk_critmaster",
   "nazev": "Runy – měnit, nebo točit?",
   "znamka": "ted",
   "plna": [
    "runypvp21",
    "co_runy",
    "runy"
   ],
   "plnaPozn": "První text je z 21. 12., další dva jsou starší. Notebook by lepší sady hledal až na Lv.15. Astra a Claude: pokusy se stejně počítají do odměn, takže 100 u Recovery a 100 u Saviour nic nestojí navíc.",
   "otazka": "Které runy točit a na co čekat?",
   "kratce": "Nasazené sady neměň, tři čekající zahoď. Toč dál kvůli pevným odměnám za počet pokusů: máš na to asi 1 040 pokusů a ještě ti zbude rezerva 2 000 Runes. Při tom hledej lepší sadu jen u Recovery a Saviour.",
   "obrazky": [
    {
     "obr": "s_runy",
     "popis": "Runy 21. 12.: Luck Lv.13 a návrh na Swap, 7 219 run.",
     "kde": "Talent → Rune"
    }
   ],
   "bloky": [
    {
     "nadpis": "Sady, které čekají na Swap"
    },
    {
     "karty": [
      {
       "o": "r_saviour",
       "n": "Saviour",
       "s": "zahodit",
       "t": "Přišel bys o Projectile Resistance +8,5 %. Dodge +4 % to nevyváží.",
       "z": "ne"
      },
      {
       "o": "r_courage",
       "n": "Courage",
       "s": "zahodit",
       "t": "Přišel bys o Attack +5,9 %, jediné opravdu silné procento.",
       "z": "ne"
      },
      {
       "o": "r_luck",
       "n": "Luck",
       "s": "zahodit",
       "t": "Přišel bys o Weapon droprate +10 % a Egg Hatching Speed +30 %.",
       "z": "ne"
      }
     ]
    },
    {
     "nadpis": "Tvých 5 run řádek po řádku"
    },
    {
     "runy": [
      {
       "n": "Luck",
       "z": "ok",
       "co": "Nechat",
       "r": [
        [
         "sk_hp",
         "Max HP +2 136",
         "ok"
        ],
        [
         "sk_strike",
         "All Strikes Damage +422",
         "mozna",
         "Max HP +%"
        ],
        [
         "sk_strike",
         "Strike Summon Time −8,1 %",
         "ne",
         "Battle XP +%"
        ],
        [
         "x_krabice_zbran",
         "Weapon droprate +10 %",
         "ok"
        ],
        [
         "x_vejce",
         "Egg Hatching Speed +30 %",
         "ok"
        ]
       ]
      },
      {
       "n": "Saviour",
       "z": "ok",
       "co": "Nechat sadu, forge jen k milníku",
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
         "sk_shield",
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
       "co": "Forge k milníku, slabý poslední řádek",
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
         "x_vejce",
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
       "co": "Neměnit",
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
       "co": "Nechat sadu, forge jen k milníku",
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
     "nadpis": "V jakém pořadí točit"
    },
    {
     "tab": [
      [
       "Krok",
       "Pokusů",
       "Co dostaneš natrvalo"
      ],
      [
       "1. Power na 650",
       "2",
       "+30 Attack"
      ],
      [
       "2. Courage na 400",
       "podle počítadla",
       "každých 20 pokusů +20 Attack"
      ],
      [
       "3. Recovery, Saviour, Luck na 400",
       "podle počítadla",
       "každých 20 pokusů +60 HP"
      ],
      [
       "4. Power na 1 000",
       "350",
       "+210 Attack"
      ],
      [
       "Rezerva",
       "2 000 Runes nechat",
       "na hledání sad na Lv.15"
      ]
     ]
    },
    [
     "Jeden pokus (Forge) stojí 5 Runes a 5 000 zlata.",
     "Kolik pokusů už která runa má, ukáže okno Forge. Ve videu vidět není, proto mi ho vyfoť.",
     "Až do 400 je odměna po 20 pokusech, od 450 do 1 000 po 50 pokusech (+30 Attack nebo +100 HP)."
    ],
    {
     "nadpis": "Kdy dát Swap"
    },
    {
     "karty": [
      {
       "o": "r_recovery",
       "n": "Recovery",
       "s": "hledat, nejvýš 100 pokusů",
       "t": "Chceš Ricochet nebo Multishot a k tomu rychlejší líhnutí nebo víc srdcí. Padne to asi jednou z 69.",
       "z": "ted"
      },
      {
       "o": "r_saviour",
       "n": "Saviour",
       "s": "hledat, nejvýš 100 pokusů",
       "t": "Projectile Resistance kolem 8,5 % musí zůstat a přidat se Damage Resistance nebo Dodge v procentech. Asi jednou z 55.",
       "z": "ted"
      },
      {
       "o": "r_power",
       "n": "Power",
       "s": "neměnit",
       "t": "Jen kdyby padl Crit Chance spolu s All Damage aspoň 5 %.",
       "z": "nechat"
      },
      {
       "o": "r_courage",
       "n": "Courage",
       "s": "neměnit",
       "t": "Jen kdyby padl vyšší Attack než +5,9 %.",
       "z": "nechat"
      },
      {
       "o": "r_luck",
       "n": "Luck",
       "s": "neměnit",
       "t": "Šanci na zbraně a rychlejší líhnutí už máš.",
       "z": "nechat"
      }
     ]
    },
    {
     "pozor": "Šance jsou orientační, wiki píše, že některé bonusy padají vzácněji. Pevné číslo na prvním řádku klame, rozhodují procenta."
    },
    {
     "nadpis": "Vyplatí se s točením na něco čekat?"
    },
    "Ne. Žádná z letošních vánočních akcí za Forge neodměňuje. Jen si nech jeden pokus na každý den kvůli Daily Quests."
   ],
   "zdroj": "Tvoje video 21. 12. 2026, společná kontrola Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře."
  },
  {
   "id": "pvp",
   "skupina": "Výbava",
   "ikona": "ev_duel",
   "nazev": "PvP – Hero Duel",
   "znamka": "nechat",
   "plna": [
    "runypvp21"
   ],
   "plnaPozn": "Notebook, Astra i Claude se shodli: samostatný build ne.",
   "otazka": "Mám stavět PvP build?",
   "kratce": "Ne. Samostatný build by stál gemy, runy i materiál, který chybí na Trident. Kladivo je v Hero Duelu samo o sobě špička, takže stačí před zápasem zdarma přehodit hrdinu a dva kusy z batohu.",
   "obrazky": [],
   "zdroj": "Tvoje video 21. 12. 2026, společná kontrola Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře.",
   "bloky": [
    {
     "nadpis": "Co přehodit před zápasem (zdarma)"
    },
    {
     "karty": [
      {
       "o": "h_zeus",
       "n": "Zeus místo Wukonga",
       "s": "vyzkoušet",
       "t": "S kladivem má blesky navíc. Wukong má ale víc hvězd, proto porovnej deset zápasů s každým.",
       "z": "ted"
      },
      {
       "o": "i_dring",
       "n": "Druhý Dragon's Ring",
       "s": "místo Celestial Band",
       "t": "Leží v batohu v Ancient Legendary. Dva spolu zvednou kritickou šanci i odolnost proti střelám.",
       "z": "ted"
      },
      {
       "o": "k_kolaz_batoh",
       "n": "Expedition Locket",
       "s": "místo Celestial Talisman",
       "t": "Léčení při nízkém HP v PvP funguje. Část schopností Talismanu ne.",
       "z": "ted"
      },
      {
       "o": "i_might",
       "n": "Kladivo a všechno ostatní",
       "s": "nechat",
       "t": "Levely nepřesouvej, v PvP rozhoduje kvalita. Po zápasech vrať sestavu na kapitoly.",
       "z": "ok"
      }
     ]
    },
    {
     "nadpis": "Za co hrát"
    },
    {
     "tab": [
      [
       "Stůl",
       "Výhra",
       "Prohra",
       "Verdikt"
      ],
      [
       "10 gemů",
       "18 gemů, 30 pohárů, 30 Honor Stones",
       "20 Honor Stones",
       "ano, nejvýš 10 zápasů denně; od 6 výher z 10 jsi v plusu"
      ],
      [
       "3 energie (Energy Match)",
       "20 Honor Stones",
       "10 Honor Stones",
       "jen kvůli úkolům, výbava se tam nepočítá naplno"
      ],
      [
       "30 a 60 gemů",
       "víc gemů",
       "vstupné propadne",
       "ne, soupeři mají mnohem dražší účty"
      ]
     ]
    },
    {
     "nadpis": "Co v PvP neplatí"
    },
    [
     "Duchové (Spirits) jsou vypnutí.",
     "Aktivní schopnosti draků a mazlíčků taky.",
     "Bonusy proti monstrům a bossům neplatí. Platí jen poškození hrdinům a lidem.",
     "Runy kvůli PvP netoč."
    ],
    {
     "nadpis": "Proč se PvP vůbec vyplatí hrát"
    },
    "Kvůli Honor Stones. Nejdřív za 3 000 outfit Shade – Crimson Blade (Attack +120 všem hrdinům, zůstane i po skončení outfitu), potom každý týden 10 Void Fragment za 2 500.",
    {
     "pozor": "Až vyrobíš Trident, kladivo se spotřebuje. V PvP budeš chvíli slabší, než dáš Trident na Mythic +1. Kvůli tomu výrobu neodkládej, v kapitolách ti dá mnohem víc."
    },
    {
     "odkaz": [
      [
       "trident",
       "Trident"
      ],
      [
       "runy",
       "Runy"
      ],
      [
       "obchody",
       "Obchody"
      ]
     ]
    }
   ]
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
   "otazka": "Kam dát popel a co má na kterém totemu být?",
   "kratce": "Nasaď žlutý Griffin's Heart místo fialového, „Free“ dej na něj a pak všechny čtyři nasazené totemy na +4. Stačí na to 660 popela z 2 412.",
   "plnaPozn": "Obě odpovědi jsou ze 13. 12., kdy byly krabice s totemy ještě zavřené.",
   "obrazky": [
    {
     "obr": "s_totemy3",
     "popis": "Nasazené totemy 21. 12.: Hero, Equipment a Relic +3, Jewel fialový. Dragon a Pet jsou zamčené.",
     "kde": "Talent → Totem"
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
       "o": "tt_jewel",
       "n": "Jewel · Griffin's Heart",
       "s": "žlutý místo fialového",
       "t": "Attack +3 %, na +4 to bude +6 % a k tomu další řádky. „Free“ dej na něj.",
       "z": "ted"
      },
      {
       "o": "tt_equip",
       "n": "Equipment · Skyborne Armor",
       "s": "+3 → +4 · 120 popela",
       "t": "Equipment Base Stats 31,5 → 36 %: asi +391 Attack a +1 324 HP.",
       "z": "ted"
      },
      {
       "o": "tt_relic",
       "n": "Relic · Earthborne Relic",
       "s": "+3 → +4 · 120 popela",
       "t": "Relic Base Stats 36,75 → 42 % a nový čtvrtý řádek.",
       "z": "ted"
      },
      {
       "o": "tt_hero",
       "n": "Hero · Oathblade's Vow",
       "s": "+3 → +4 · 120 popela",
       "t": "Hero Skin Stats 36,75 → 42 %.",
       "z": "ted"
      }
     ]
    },
    [
     "Zlata to stojí asi 2 miliony.",
     "Dragon totem se otevře po N100-40, Pet totem po N120-20.",
     "Čtyři žluté Oathblade's Vow +0 v zásobě můžeš rozebrat na popel. Nasazené totemy předtím zamkni."
    ],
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
     "nadpis": "Popel (Soulfire Embers)"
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
     "Popel dej do nasazených žlutých totemů, na +4 se otevře čtvrtý řádek.",
     "Clan Shop prodává 3× 10 popela týdně po 1 000 bodech, teď ho nepotřebuješ.",
     "Nasazené totemy zamkni zámečkem, ať je nerozebereš hromadně.",
     "Žluté totemy padají jen od N81, H76 a i26. U tebe tedy N81 až N92 v Quick Raidu.",
     "Reforge jde jen u žlutého na +4."
    ]
   ],
   "zdroj": "Tvoje video 21. 12. 2026, společná kontrola Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře."
  },
  {
   "id": "oltare",
   "skupina": "Výbava",
   "ikona": "o_equip",
   "nazev": "Oltáře",
   "znamka": "ok",
   "plna": [
    "co_oltare"
   ],
   "plnaPozn": "Celá odpověď je starší (13. 12.). Dnešní stav a pořadí jsou ve Stručně.",
   "otazka": "Co dál s oltáři?",
   "kratce": "Equipment Altar je na 55 z 60. Do dalšího levelu chybí 62 Bloodthirst Stone a ty přijdou samy za pár dní. Nekupuj je za body ani za gemy. Hero Altar na 60 nech.",
   "obrazky": [
    {
     "obr": "s_equip_altar",
     "popis": "Equipment Altar 21. 12.: level 55.",
     "kde": "Talent → Altar"
    },
    {
     "obr": "s_hero_altar",
     "popis": "Hero Altar 60/60. Starší snímek, Bloodthirst Stone máš dnes 288.",
     "kde": "Talent → Altar → Hero Altar → Sacrifice"
    }
   ],
   "bloky": [
    {
     "karty": [
      {
       "o": "o_equip",
       "n": "Equipment Altar",
       "s": "55 / 60",
       "t": "Každý level stojí 350 Bloodthirst Stone a 400 svitků, dá +21 Attack a +107 HP. Na 60 chybí 1 462 kamenů, tedy asi 4 až 5 týdnů.",
       "z": "ok"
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
     "Bloodthirst Stone dává Evil Dungeon, Hero kapitoly a Guard the Crystal, dohromady asi 50 denně.",
     "Nikdy neobětuj S kusy, zbraně, zbroje, náramky ani knihy.",
     "Modlitbu zdarma dělej u obou oltářů a před vybráním Hero Patrolu."
    ],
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
   "zdroj": "Tvoje video 21. 12. 2026, společná kontrola Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře."
  },
  {
   "id": "hrdinove",
   "skupina": "Hrdina a pomocníci",
   "ikona": "x_g12",
   "nazev": "Hrdinové – jak dál",
   "znamka": "ted",
   "otazka": "Koho vylepšit a jak pokračovat, aby to dalo co nejvíc Wukongovi?",
   "kratce": "Hlavní cíl do konce března je Wukong na Bravery Lv.30, úlomky na něj máš 30/60. Hned odemkni Stellu a dej ji na Lv.60, zvedni Atrea, Shingena a Ophelii na ★3 a do Hero Assist dej Raidaru místo Shade. Aquea na Bravery Lv.20 přidá všem Attack +200.",
   "obrazky": [
    {
     "obr": "s_assist",
     "popis": "Hero Assist u Wukonga 21. 12.: Shari 39, Bobo 39, Shade 19.",
     "kde": "Hero → Wukong → Hero Assist"
    },
    {
     "obr": "s_box_legend2",
     "popis": "Druhá Hero Shard Legend Luxury Giftbox: Aquea ×12.",
     "kde": "Equipment → Backpack Favorite → Gift Pouch"
    }
   ],
   "bloky": [
    {
     "nadpis": "Udělat hned"
    },
    {
     "cislovat": true,
     "karty": [
      {
       "o": "h_stella",
       "n": "Stella: odemknout a na Lv.60",
       "s": "jedna Luxury krabice · 1,6 mil. zlata",
       "t": "Na Lv.20 dá všem Attack +125, na Lv.60 Attack +6 %.",
       "z": "ted"
      },
      {
       "o": "h_atreus",
       "n": "Atreus, Shingen, Ophelia na ★3",
       "s": "40 úlomků a 50 000 zlata každý",
       "t": "S nimi budeš mít 20 hrdinů na ★3: medaile Hero base stats +5 %. Kdyby nenaskočila, přidej Iris.",
       "z": "ted"
      },
      {
       "o": "h_raidara",
       "n": "Raidara místo Shade",
       "s": "Hero Assist · zdarma",
       "t": "+85 Attack a +344 HP.",
       "z": "ted"
      },
      {
       "o": "h_aquea",
       "n": "Aquea na Bravery Lv.20",
       "s": "23 + 12 + 5 = 40/40",
       "t": "Druhá Luxury krabice (×12) a 5 oranžových (×5). Všem Attack +200. Nejdřív ověř, že chce fialový Eternal Trialstone, máš jich 21 (?).",
       "z": "ted"
      },
      {
       "o": "h_bonnie",
       "n": "Bonnie na Bravery Lv.20",
       "s": "60 úlomků (?)",
       "t": "Všem Attack +150. Hvězdu jí nedávej, úlomky by nezbyly.",
       "z": "ted"
      }
     ]
    },
    {
     "nadpis": "Co z toho má Wukong"
    },
    {
     "tab": [
      [
       "Odkud",
       "Kolik dostane",
       "U tebe"
      ],
      [
       "Jeho vlastní Bravery",
       "všechno",
       "Lv.29 mu dává 1 281 Attack"
      ],
      [
       "Tři pomocníci v Hero Assist",
       "15 až 20 % jejich statů",
       "Shari, Bobo a Raidara dohromady asi 443 Attack"
      ],
      [
       "Bonusy všem hrdinům",
       "celé, i bez nasazení",
       "Stella na Lv.60 dá asi třikrát víc než všichni tři pomocníci"
      ]
     ]
    },
    {
     "nadpis": "Cesta do konce března"
    },
    {
     "tab": [
      [
       "Kdy",
       "Cíl",
       "Co pro to dělat",
       "Co to dá"
      ],
      [
       "Teď",
       "Stella, Aquea, Bonnie a Raidara",
       "obě Luxury a 5 oranžových krabic",
       "všem Attack +6 % a +475"
      ],
      [
       "Začátek ledna",
       "Shari Bravery Lv.40",
       "6× zelený Trialstone týdně, úlomky přijdou samy",
       "Damage to normal enemies +5 %"
      ],
      [
       "Leden až březen",
       "Onir ★7",
       "15 úlomků týdně za 300 Soulstones",
       "Projectile Resistance +10 %"
      ],
      [
       "Půlka března",
       "Wukong Bravery Lv.30, potom levely do 39",
       "60 jeho úlomků a 50 fialových Trialstone",
       "asi +350 Attack (?), po zásahu +20 % na 3,5 s"
      ],
      [
       "Podle krabic",
       "Bobo ★4",
       "všechny nové krabice, otevřít až na 80 úlomků",
       "půl cesty k Attack +3 %"
      ]
     ]
    },
    [
     "Úlomky Wukonga jen na Bravery Lv.30. ★5 chce 120 stejných úlomků, počká.",
     "Fialové Trialstone po Aquee jen pro Wukonga. Přibývá jich asi 7 za 8 dní, takže 50 jich může být v půlce února (?).",
     "Nové krabice nech zavřené pro Boba: Luxury mu dá 20 úlomků, oranžová i fialová 2.",
     "Blazo dostane poslední 4 úlomky sám, krabice na něj nedávej.",
     "Dragon Girl, Melinda, Taiga, Zeus a Raidara na Lv.30 počkají na duben.",
     "Úlomky Ayany, Meowgika, Helixe a Urasila nech na Hero Assist."
    ],
    {
     "nadpis": "Kde máš být na konci března"
    },
    [
     "Reálně: Stella Lv.60, Aquea a Bonnie Bravery Lv.20, Shari Lv.40, Wukong Lv.30 až 39, Blazo ★2 a Onir ★7 nebo těsně pod ní.",
     "Bobo ★4, když přijdou aspoň 4 Luxury krabice. Bobo na Bravery Lv.40 je jen optimistický cíl, chce jich 10."
    ],
    {
     "nadpis": "Všichni tvoji hrdinové"
    },
    {
     "karty": [
      {
       "o": "h_wukong",
       "n": "Wukong ★4",
       "s": "Lv.110 · 30/120",
       "t": "Úlomky šetři na Bravery Lv.30, ★5 až potom.",
       "z": "ok"
      },
      {
       "o": "h_zeus",
       "n": "Zeus ★2",
       "s": "Lv.108 · 10/50",
       "t": "Další level stojí miliony zlata, nespěchá.",
       "z": "nechat"
      },
      {
       "o": "x_h_onir",
       "n": "Onir ★6",
       "s": "Lv.80 · 258/400",
       "t": "★7 dá všem Projectile Resistance +10 %.",
       "z": "cil"
      },
      {
       "o": "h_phoren",
       "n": "Phoren ★5",
       "s": "Lv.60 · 92/250",
       "t": "Outfit máš."
      },
      {
       "o": "h_urasil",
       "n": "Urasil ★4",
       "s": "Lv.60 · 154/150",
       "t": "★5 všem nic nedá, úlomky nech.",
       "z": "nechat"
      },
      {
       "o": "h_taranis",
       "n": "Taranis ★4",
       "s": "Lv.60 · 131/150",
       "t": "Farmení."
      },
      {
       "o": "h_helix",
       "n": "Helix ★4",
       "s": "Lv.90 · 185/150",
       "t": "Úlomky na Hero Assist.",
       "z": "nechat"
      },
      {
       "o": "h_meowgik",
       "n": "Meowgik ★4",
       "s": "Lv.90 · 163/150",
       "t": "Úlomky na Hero Assist.",
       "z": "nechat"
      },
      {
       "o": "h_shari",
       "n": "Shari ★4",
       "s": "Lv.90 · 101/150",
       "t": "Do Hero Assist Lv.40 chybí 19 úlomků.",
       "z": "cil"
      },
      {
       "o": "h_ayana",
       "n": "Ayana ★4",
       "s": "Lv.90 · 224/150",
       "t": "Úlomky na Hero Assist.",
       "z": "nechat"
      },
      {
       "o": "h_rolla",
       "n": "Rolla ★4",
       "s": "Lv.60 · 53/150",
       "t": "Odolnosti pro konec hry."
      },
      {
       "o": "h_bobo",
       "n": "Bobo ★3",
       "s": "Lv.74 · 0/80",
       "t": "Pomocník Wukonga. Patří mu všechny další krabice s úlomky, nejdřív ★4.",
       "z": "cil"
      },
      {
       "o": "h_bonnie",
       "n": "Bonnie ★3",
       "s": "Lv.80 · 89/80",
       "t": "60 úlomků do Hero Assist Lv.20, ne na hvězdu.",
       "z": "ted"
      },
      {
       "o": "h_sylvan",
       "n": "Sylvan ★3",
       "s": "Lv.60 · 37/80",
       "t": "Sbírat."
      },
      {
       "o": "h_shade",
       "n": "Shade ★3",
       "s": "Lv.80 · 7/80",
       "t": "Sundat z Hero Assist.",
       "z": "ne"
      },
      {
       "o": "h_ryan",
       "n": "Ryan ★3",
       "s": "Lv.80 · 11/80",
       "t": "Sbírat."
      },
      {
       "o": "h_aquea",
       "n": "Aquea ★3",
       "s": "Lv.60 · 23/80",
       "t": "Hero Assist Lv.20: Attack +200 všem.",
       "z": "ted"
      },
      {
       "o": "h_raidara",
       "n": "Raidara ★3",
       "s": "Lv.63 · 26/80",
       "t": "Nasadit do Hero Assist.",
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
       "s": "Lv.60 · 62/40",
       "t": "★3 hned, kvůli medaili.",
       "z": "ted"
      },
      {
       "o": "h_shingen",
       "n": "Shingen ★2",
       "s": "Lv.60 · 59/40",
       "t": "★3 hned.",
       "z": "ted"
      },
      {
       "o": "h_gugu",
       "n": "Gugu ★2",
       "s": "Lv.80 · 5/40",
       "t": "Dlouhodobý cíl pro Hero Assist.",
       "z": "cil"
      },
      {
       "o": "h_iris",
       "n": "Iris ★2",
       "s": "Lv.60 · 43/40",
       "t": "Záloha, kdyby medaile nenaskočila.",
       "z": "mozna"
      },
      {
       "o": "h_melinda",
       "n": "Melinda ★2",
       "s": "Lv.61 · 34/40",
       "t": "Vánoční outfit přijde s prahem 20 000."
      },
      {
       "o": "h_elaine",
       "n": "Elaine ★2",
       "s": "Lv.60 · 27/40",
       "t": "Hero Assist Lv.20: Max HP +770 všem."
      },
      {
       "o": "h_taiga",
       "n": "Taiga ★2",
       "s": "Lv.80 · 21/40",
       "t": "Hero Defense od obtížnosti 7."
      },
      {
       "o": "h_dragongirl",
       "n": "Dragon Girl ★2",
       "s": "Lv.60 · 29/40",
       "t": "Počká na duben: ★3, potom Bravery Lv.20 (všem Attack +260).",
       "z": "nechat"
      },
      {
       "o": "h_lina",
       "n": "Lina ★2",
       "s": "Lv.60 · 9/40",
       "t": "Bonus Attack +60 už máš.",
       "z": "ok"
      },
      {
       "o": "h_blazo",
       "n": "Blazo ★1",
       "s": "Lv.80 · 16/20",
       "t": "★2 dá Damage to Ground Units +80 všem, chybí 4. Přijdou samy.",
       "z": "cil"
      },
      {
       "o": "h_stella",
       "n": "Stella",
       "s": "42/50 + krabice",
       "t": "Odemknout hned.",
       "z": "ted"
      }
     ]
    },
    "King Arthur (7 z 50) a Athena (16 z 50) zatím chybí. Kvůli Atheně gemy neutrácej.",
    {
     "odkaz": [
      [
       "klice",
       "Krabice úlomků"
      ],
      [
       "kupony",
       "Outfity a skiny"
      ],
      [
       "onir",
       "Proč Onir"
      ]
     ]
    }
   ],
   "zdroj": "Tvoje video 21. 12. 2026, společná kontrola Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře.",
   "plna": [
    "hrdinove21",
    "co_hrdinove",
    "hrdinove"
   ],
   "plnaPozn": "První text je nový (21. 12.). Notebook v něm radil povýšit všech devět hrdinů, po přepočtu to vzal zpět. Oranžové krabice úlomků v něm dává Blazovi. Při nové kontrole 22. 12. se notebook i Astra shodli na Aquee. Další krabice patří Bobovi, Blazo dostane úlomky sám."
  },
  {
   "id": "mazlicci",
   "skupina": "Hrdina a pomocníci",
   "ikona": "x_g36",
   "nazev": "Mazlíčci",
   "znamka": "ted",
   "otazka": "Které mazlíčky nasadit a do koho dát Pet Snack a Core?",
   "kratce": "Pet truhly otevři do úterý 22. 12. 17:00. Potom 6 182 Pet Snack v tomhle pořadí: Polar Penguin King 80, Nightstar Cat 40, Thunderworm 40, Amethyne Turtle 40. Core šetři na Penguin Kinga.",
   "plna": [
    "co_mazlicci",
    "mazlicci_deploy"
   ],
   "obrazky": [
    {
     "obr": "s_pety",
     "popis": "Mazlíčci 21. 12.: nahoře Assist, pod nimi Deploy, dole odpočívající.",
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
       "o": "c_pet",
       "n": "Pet truhly",
       "s": "9 klíčů + 3 ze Spend Gifts",
       "t": "Do 22. 12. 17:00 je zvýšená šance. S 12 klíči ti do garance chybí jediný.",
       "z": "ted"
      },
      {
       "o": "p_penguin",
       "n": "Polar Penguin King Lv.79 → 80",
       "s": "600 Pet Snack · 500 000 zlata",
       "t": "All Heroes Damage to Mobs +5 %.",
       "z": "ted"
      },
      {
       "o": "p_cat",
       "n": "Nightstar Cat Lv.40 a Evolution",
       "s": "asi 300 Snack · 25/25 · 4 Core",
       "t": "All Heroes Attack +60 a třetí fialový mazlíček: medaile Attack +100 (?).",
       "z": "ted"
      },
      {
       "o": "p_worm",
       "n": "Thunderworm Lv.40 a Evolution",
       "s": "asi 2 640 Snack · 25/25 · bez Core",
       "t": "All Heroes Max HP +400.",
       "z": "ted"
      },
      {
       "o": "p_turtle",
       "n": "Amethyne Turtle Lv.40",
       "s": "asi 2 640 Snack",
       "t": "All Heroes Max HP +400.",
       "z": "ted"
      },
      {
       "o": "p_frog",
       "n": "Pet Shop: 3× Fiery Frog, 4× Verdafrost Bear",
       "s": "205 mincí ze 483",
       "t": "Oběma přidá hvězdu. Zbylých 278 mincí nech na Pet Awakening Core do 27. 12.",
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
       "t": "Nesmrtelnost a Projectile Resistance +3 %.",
       "z": "ok"
      },
      {
       "o": "p_unicorn",
       "n": "Empyrean Unicorn · SS",
       "s": "Lv.89 · ★1 modrá · 45/50",
       "t": "Štít proti střelám, Damage to Bosses +5 %. Chybí 5 úlomků.",
       "z": "ok"
      },
      {
       "o": "p_penguin",
       "n": "Polar Penguin King · SS",
       "s": "Lv.79 · ★5 zelených · 25/30",
       "t": "Na modrou hvězdu chce 10 Core. Sem jich 11 patří, chybí mu 5 úlomků.",
       "z": "cil"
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
       "s": "Lv.80 · ★5 modrých · 25/40",
       "t": "Další v pořadí na Core.",
       "z": "ok"
      },
      {
       "o": "p_blitzbeak",
       "n": "Furious Blitzbeak · S",
       "s": "Lv.63 · 15/20",
       "t": "Nechat. Lv.80 dá Damage to Ranged Units +3 %.",
       "z": "ok"
      },
      {
       "o": "p_bear",
       "n": "Verdafrost Bear · S",
       "s": "Lv.40 · ★3 · 23/30",
       "t": "Hvězda z Pet Shopu.",
       "z": "ted"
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
       "t": "Hvězda z Pet Shopu. Jeho skill dává Flame Resistance +10 %.",
       "z": "ted"
      },
      {
       "o": "p_butterfly",
       "n": "Spirit Butterfly · A",
       "s": "Lv.40 · 11/30",
       "t": "Nechat."
      },
      {
       "o": "p_fox",
       "n": "Starfire Fox · SS",
       "s": "3/80",
       "t": "Dlouhodobý cíl z Pet truhel.",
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
     "pozor": "Mazlíčky nejde resetovat. Přes Lv.40 u těch odpočívajících nejdi, další bonus je až na Lv.60 a stojí mnohem víc."
    }
   ],
   "zdroj": "Tvoje video 21. 12. 2026 (detail všech mazlíčků), Gemini Notebook a Archero Wiki by DQ."
  },
  {
   "id": "draci",
   "skupina": "Hrdina a pomocníci",
   "ikona": "x_dr_shadex",
   "nazev": "Draci",
   "plna": [
    "hrdinove21",
    "co_draci",
    "co_opravy"
   ],
   "otazka": "Které draky sloučit a do koho dávat kameny?",
   "kratce": "Největší zisk je hned a bez klíčů: Auspicious Mistarion místo Shadexe na Lv.48 dá +2 231 Attack a +4 143 HP. Dragon klíče otevři jen 2 kvůli Lucky Ball, zbytek nech na zvýšenou šanci na Magmara nebo Voideona.",
   "obrazky": [
    {
     "obr": "s_drak",
     "popis": "Nasazení draci 21. 12.: Magmar 48, Shadex 60, Geogon 56.",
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
     "nadpis": "Koho nasadit místo Shadexe"
    },
    {
     "karty": [
      {
       "o": "x_dr_thunderfrost",
       "n": "Thunderfrost Wings",
       "s": "bílý drak s rohem",
       "t": "Proti Mistarionovi by na Lv.48 přidal jen asi +300 Attack a +700 HP a na bosse je slabý. Kvůli němu 100 klíčů neutrácej.",
       "z": "ne"
      },
      {
       "o": "x_dr_viridax",
       "n": "Viridax",
       "s": "šedý drak s parohy",
       "t": "V boji nepoužitelný, jeho golem blokuje i tvoje střely. Hodí se jen jako materiál pro Magmara.",
       "z": "ne"
      },
      {
       "o": "x_dr_mistarion",
       "n": "Auspicious Mistarion",
       "s": "máš ho v batohu",
       "t": "Nasaď ho místo Shadexe a dej mu Lv.48. +2 231 Attack, +4 143 HP a medaile Attack +80 (?).",
       "z": "ano"
      }
     ]
    },
    [
     "Lv.48 stojí 7 900 Balanced Magestone (máš 9 707) a 8,6 mil. zlata.",
     "Dragon klíče otevři jen 2 (úkol v Lucky Ball). Počítadlo garance se přenáší do další zvýšené šance, otevřené truhly nepropadnou.",
     "Shadexe nerozebírej, nech ho v batohu na Lv.60. N93 zkus s Mistarionem i se Shadexem.",
     "Ztráta 926 Front Damage Resistance je malá: z rány se odečte jen pevná částka a v Inferno platí asi pětina.",
     "Magmar na Perfect Epic až se SS drakem ze SS Grade Dragon Sourcestone (60/60, do 4. 1.): Magmar + druhý Magmar + ten nový. Voideona neobětuj.",
     "Magii nového draka nepouštěj (500 MP). Manu nech Magmarovi a štítu Geogona.",
     "Jména obou draků ve zvýšené šanci jsem určil podle vzhledu, ověř je v truhle (?)."
    ],
    {
     "nadpis": "Kameny"
    },
    {
     "karty": [
      {
       "o": "x_dr_magmar",
       "n": "Magmar Lv.48 → 49",
       "s": "614/400 Attack Magestone",
       "t": "Jde hned.",
       "z": "ted"
      },
      {
       "o": "x_dr_geogon",
       "n": "Geogon Lv.56 → 57",
       "s": "480 z 671 Defense Magestone",
       "t": "Kameny dej jemu, Shadex jde do batohu.",
       "z": "ted"
      }
     ]
    },
    {
     "pozor": "Sloučení je nevratné a materiál nabízí hra sama. Před potvrzením zkontroluj, co bere. Kameny, Dragonite a zlato z obětovaných soch se vrátí."
    },
    {
     "nadpis": "Později"
    },
    {
     "karty": [
      {
       "o": "x_dr_shadex",
       "n": "Shadex · A",
       "s": "cíl Legendary",
       "t": "Chce 3 Shadexe na Perfect Epic. Potom drží u bosse: chvíle bez kolizí a Crit Chance +50 %.",
       "z": "cil"
      },
      {
       "o": "x_dr_necrogon",
       "n": "Necrogon · S",
       "s": "Perfect Epic jde hned",
       "t": "Druhý Necrogon a Geogon z batohu. Teď ale nic nedá, dokud ho nenasadíš.",
       "z": "mozna"
      }
     ]
    },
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
       "Starrite, Viridax",
       "Magmar, Voideon, Thunderfrost Wings, Mistarion (dokud hraje)"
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
   "zdroj": "Tvoje video 21. 12. 2026, společná kontrola Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře.",
   "znamka": "ted",
   "plnaPozn": "První text je nový (21. 12.), ostatní jsou starší. Notebook tvrdil, že Shadex jde na Legendary hned. Nejde, chybí třetí Shadex na Perfect Epic. Starší rada obětovat Mistariona do Magmara už neplatí. Druhá kontrola 21. 12. večer (notebook, Astra, Claude): Mistarion hned, Dragon klíče jen 2."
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
   "kratce": "Nocturne Wings zvládnou zhruba jeden level za dva dny. Oracle Chapter dej nejdřív do Frost Strike a Toxic Star. U relikvií ber X'mas Sleigh za 20 zvonků a Lionhead Key z prahu 50 000.",
   "obrazky": [
    {
     "obr": "s_kridla",
     "popis": "Nocturne Wings 21. 12.: Lv.67, 69/750 Winged Breath.",
     "kde": "Equipment → Wings"
    },
    {
     "obr": "s_sigil",
     "popis": "Strom Faith, level 35, 895/1 600.",
     "kde": "Equipment → Sigil → Faith"
    },
    {
     "obr": "s_relikvie",
     "popis": "Relikvie 21. 12.: Supreme 1/7, Holy 11/43.",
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
       "s": "Lv.67/120 · ★0",
       "t": "Všechno Winged Breath sem. Další velký bonus je Lv.90 (Attack +300), asi 8 týdnů.",
       "z": "ted"
      },
      {
       "o": "w_winter",
       "n": "Winter Wings · S",
       "s": "★1 · 6/7",
       "t": "Nelevluj. V Support slotu jsou správně.",
       "z": "nechat"
      },
      {
       "o": "x_g15",
       "n": "Judgment Wings · SS",
       "s": "12/80",
       "t": "Dalších 5 úlomků dá konec i12.",
       "z": "cil"
      }
     ]
    },
    {
     "nadpis": "Sigily: 19 průlomů čeká, Oracle Chapter jen 73"
    },
    {
     "cislovat": true,
     "karty": [
      {
       "o": "sk_strike",
       "n": "Frost Strike",
       "s": "30 Oracle Chapter",
       "t": "Hodně bodů Faith za kus.",
       "z": "ted"
      },
      {
       "o": "sk_star",
       "n": "Toxic Star",
       "s": "30 Oracle Chapter",
       "t": "Totéž.",
       "z": "ted"
      },
      {
       "o": "sk_strike",
       "n": "Bolt Strike",
       "s": "20 Oracle Chapter",
       "t": "Až budou.",
       "z": "mozna"
      },
      {
       "o": "sk_agility",
       "n": "Agility",
       "s": "20 Oracle Chapter",
       "t": "Potom.",
       "z": "mozna"
      }
     ]
    },
    [
     "Potom všechny čtyři vytáhni přes Book of Visions, máš jich 69 728. Dohromady asi +310 Faith.",
     "Krabice zbroje (řádek 6) přidá 150 Oracle Chapter. To má stačit na Faith 36.",
     "Nerozhazuj Oracle Chapter po Rare sigilech jen proto, že svítí tečka.",
     "15 Sigil klíčů otevři do 2. 1., Carnival je částečně vrací."
    ],
    {
     "nadpis": "Relikvie"
    },
    {
     "tab": [
      [
       "Relikvie",
       "Máš",
       "Jak na ni"
      ],
      [
       "X'mas Sleigh",
       "–",
       "Golden Bell Shop za 20 zvonků: Attack +2 %, HP +800"
      ],
      [
       "Lionhead Key (Holy)",
       "–",
       "práh 50 000 ve Spend Gifts, druhá volba War God's Axe"
      ],
      [
       "náhodná Holy",
       "10 z 60 Sourcestone",
       "Inferno 5 dá rovnou celou; práh 15 000 přidá 10 kamenů"
      ],
      [
       "Somersault Cloud (Supreme)",
       "55/60",
       "Max HP +6 %, Damage to Mobs +2 %"
      ],
      [
       "Demon King Trove (Holy)",
       "26/30",
       "přijde z truhel a úlomků"
      ],
      [
       "Golden Pickax (Radiant)",
       "24/30",
       "Max HP +1,5 %"
      ]
     ]
    },
    [
     "Starlight Stone (2 069) dávej do kusů, kterým svítí Enhance. Relic klíče (25) nech na jejich vlastní akci.",
     "Relic Altar se odemkne s 5 Radiant relikviemi na ★6. Goldwish Cudgel dál nežeň, pečeť chce Wukonga ★7."
    ],
    {
     "odkaz": [
      [
       "klice",
       "Klíče a krabice"
      ],
      [
       "gemy",
       "Prahy ve Spend Gifts"
      ],
      [
       "draci",
       "Draci"
      ]
     ]
    }
   ],
   "zdroj": "Tvoje video 21. 12. 2026, společná kontrola Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře.",
   "plnaPozn": "Celá odpověď je starší (13. 12.). Dnešní stav a pořadí jsou ve Stručně. Notebook v ní má u křídel chybu „5 úlomků do ★1“."
  },
  {
   "id": "kupony",
   "skupina": "Hrdina a pomocníci",
   "ikona": "s_outfit",
   "nazev": "Outfity, skiny a kupony",
   "znamka": "ted",
   "plna": [
    "hrdinove21",
    "kupony"
   ],
   "plnaPozn": "První text je nový (21. 12.). Druhý je z 8. 12. a počítá ještě se 157 fialovými kupony, dnes máš 87 fialových, 32 zlatých a 8 červených.",
   "otazka": "Které outfity a skiny kupovat, co levelovat a kde šetřit?",
   "kratce": "Teď kup jediný outfit: Urasil – Royal Knight za 55 fialových (HP +150 všem). Dazzling (červené) šetři na Golden Eyes Lv.30. Podívej se na skiny zbraní, Weapon Modstone na ně máš 2 960. Žádný balíček kvůli skinům nekupuj.",
   "obrazky": [
    {
     "obr": "s_outfit",
     "popis": "Šatník, snímek ze 7. 12.",
     "kde": "Hero → Outfits"
    }
   ],
   "bloky": [
    {
     "nadpis": "Co udělat"
    },
    {
     "cislovat": true,
     "karty": [
      {
       "o": "h_urasil",
       "n": "Urasil – Royal Knight",
       "s": "55 z 87 fialových",
       "t": "Max HP +150 všem hrdinům.",
       "z": "ted"
      },
      {
       "o": "x_modstone",
       "n": "Skiny zbraní",
       "s": "2 960 Weapon Modstone",
       "t": "Equipment → zbraň → tričko. Za 2 850 mají jít čtyři skiny s Attack dohromady +660, i když tu zbraň nenosíš (?). Když hra ukáže cenu v gemech, nekupuj.",
       "z": "ted"
      },
      {
       "o": "x_kupon_dazzling",
       "n": "Golden Eyes na Lv.30",
       "s": "chce 16 Dazzling, máš 8",
       "t": "Wukong Attack +3 %. Clan Shop prodává 1 týdně.",
       "z": "cil"
      }
     ]
    },
    {
     "nadpis": "Kde šetřit"
    },
    [
     "Zlaté kupony (32) dej za nový outfit, ne do levelů. Šetři na Rolla – Ice Empress za 70 (Attack +100 všem). Pirate Captain pro Bonnie a Shaman Sacrifice pro Shari už máš.",
     "Vedlejší outfity nelevluj na 10 a 15. Všem hrdinům dávají něco jen levely 5, 20, 40, 60 a 80.",
     "Vánoční outfit pro Melindu přijde sám s prahem 20 000 ve Spend Gifts.",
     "Řádek 10 v Discount Gem Pack (skin zbraně za 50 000 gemů) nekupuj, zbraň v něm není."
    ],
    {
     "nadpis": "Ceník outfitů"
    },
    {
     "tab": [
      [
       "Kupony",
       "Outfit (hrdina)",
       "Cena",
       "Všem hrdinům"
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
       "Attack +60"
      ],
      [
       "Zlaté",
       "Rolla – Ice Empress",
       "70",
       "Attack +100"
      ],
      [
       "Zlaté",
       "Taiga – Asura",
       "200",
       "Attack +1 %"
      ],
      [
       "Honor",
       "Shade – Crimson Blade",
       "3 000 Honor",
       "Attack +120"
      ]
     ]
    },
    "Před nákupem zkontroluj, že outfit ještě nemáš a že hrdinu vlastníš.",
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
   "zdroj": "Tvoje video 21. 12. 2026, společná kontrola Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře."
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
   "kratce": "Stardust Scepter máš celý (30/30). Odemkni ho a nasaď hned. Druhý slot patří Die of Destiny, má 42/60.",
   "obrazky": [
    {
     "obr": "s_empyrium",
     "popis": "Empyrium 21. 12.: oba sloty prázdné, Die of Destiny 42/60.",
     "kde": "Equipment → Empyrium"
    }
   ],
   "bloky": [
    {
     "karty": [
      {
       "o": "e_scepter",
       "n": "Stardust Scepter · A",
       "s": "30/30",
       "t": "Každých 6 s déšť hvězd po celé mapě. K tomu Attack +280, HP +2 240 a Attack +2 %.",
       "z": "ted"
      },
      {
       "o": "e_die",
       "n": "Die of Destiny · S",
       "s": "42/60",
       "t": "Do druhého slotu. Kostka skáče mezi nepřáteli. Chybí 18 úlomků.",
       "z": "cil"
      },
      {
       "o": "e_lamp",
       "n": "Evernight Lamp · SS",
       "s": "2/90",
       "t": "Nejlepší ze všech, ale na dlouho. Řádek 7 v Discount Gem Pack (15 000 gemů za 10 úlomků) nekupuj.",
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
     "★1 stojí u A 30 úlomků, 2 000 Glittersand a 2,65 mil. zlata. Glittersand máš 6 887.",
     "Die of Destiny na ★1 chce 60 úlomků, 5 000 Glittersand a 6,6 mil. zlata. Zbytek zásoby proto drž.",
     "Stardust Scepter na ★2 dá všem Boss Damage +5 %."
    ],
    {
     "odkaz": [
      [
       "obchody",
       "Co brát v obchodech"
      ],
      [
       "stage",
       "Kde padá Glittersand"
      ],
      [
       "plan",
       "Plán do 4. ledna"
      ]
     ]
    }
   ],
   "zdroj": "Tvoje video 21. 12. 2026, společná kontrola Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře.",
   "plnaPozn": "Celá odpověď je starší (13. 12.). Dnešní stav a pořadí jsou ve Stručně."
  },
  {
   "id": "gemy",
   "skupina": "Nákupy a klíče",
   "ikona": "x_g11",
   "nazev": "Gemy a velký nákup",
   "znamka": "ted",
   "plna": [
    "gemy21",
    "plangemy21"
   ],
   "plnaPozn": "V první odpovědi notebook řadí Trident před SS zbroj a bere obranu nošené zbroje jako 50 %. Podle dat hry je to 50% šance na odolnost +12 % na 4 sekundy. Obě odpovědi vznikly dřív, než jsi potvrdil, že Growth Fund už máš. Platí tabulka nákupu na téhle kartě.",
   "otazka": "Kde nejlevněji vzít gemy a co za ně teď koupit?",
   "kratce": "Nejlevnější je Growth Fund a ten už máš. Teď stačí jeden balíček, Inferno 5 za 3 000 Stellarite. Vyjde krabice zbroje, krabice zbraně i práh 50 000 ve Spend Gifts a zbude asi 2 900 gemů.",
   "zdroj": "Zdroj: tvoje video 21. 12. 2026, společná kontrola Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře.",
   "obrazky": [
    {
     "obr": "s_explorer",
     "popis": "Inferno 5 (Chapter 5 Value Explorer Pack) za 3 000 Stellarite.",
     "kde": "World → Packs → Chapter Packs"
    },
    {
     "obr": "s_gemy",
     "popis": "Gemy za Stellarite. Chest of Gems (5 000) dá napoprvé 13 000 gemů.",
     "kde": "Shop → Gems"
    }
   ],
   "bloky": [
    {
     "nadpis": "Nejlevnější gemy"
    },
    {
     "tab": [
      [
       "Zdroj",
       "Cena",
       "Gemy hned",
       "Gemů za 1 Stellarite"
      ],
      [
       "Growth Fund menší (máš)",
       "249 Kč, podle wiki 1 000 Stellarite (?)",
       "vyzvednuto, na levelu 111 dalších 2 500",
       "7,9"
      ],
      [
       "Growth Fund větší (máš)",
       "699 Kč, podle wiki 2 500 Stellarite (?)",
       "vyzvednuto, na levelu 111 dalších 8 000",
       "7,8"
      ],
      [
       "Chest of Gems, první nákup",
       "5 000 Stellarite",
       "13 000",
       "2,6"
      ],
      [
       "Barrel, první nákup",
       "2 000 Stellarite",
       "5 000",
       "2,5"
      ],
      [
       "Balíčky kapitol (Inferno 5 a 10)",
       "3 000 a 5 000 Stellarite",
       "6 000 a 10 000 a k tomu předměty",
       "2,0"
      ]
     ]
    },
    [
     "Oba fondy jsou podle zásob už započítané: mezi 13. a 21. 12. přibylo 22 000 gemů, 128 Void Fragment a 27 Prismastone klíčů.",
     "Z 6 850 Stellarite dej 3 000 na Inferno 5. Kromě 6 000 gemů dá celou náhodnou Holy relikvii, 60 Relic klíčů a 6 mil. zlata.",
     "Zbylých 3 850 nech na příští Growth Fund (level 112 až 122). Dá třikrát víc gemů než kterýkoli balíček.",
     "Kdyby Stellarite někdy chybělo, na webu Habby Store je o 10 % levnější než ve hře."
    ],
    {
     "nadpis": "Když chceš dát peníze (1 500 až 2 000 Kč, 22. 12.)"
    },
    {
     "tab": [
      [
       "Co",
       "Cena",
       "Dá",
       "Verdikt"
      ],
      [
       "Chapter 11 Value Explorer Pack",
       "1 990 Kč",
       "14 000 gemů, S Epic výbava na výběr, Lv.9 Dragonblood Stone, 60 Prismastone klíčů",
       "ano, když je v krabici Expedition Fist nebo Celestial Might"
      ],
      [
       "Chest of Gems, první nákup",
       "5 000 Stellarite, na Habby Store asi 1 160 Kč",
       "13 000 gemů, asi 11 za 1 Kč",
       "ano, když krabice zbraň nemá"
      ],
      [
       "VIP Sub, Value Sub",
       "259 a 79 Kč měsíčně",
       "200 a 57 gemů denně a výhody",
       "jen jako doplněk, obnovuje se samo"
      ],
      [
       "Balíčky kapitol 91 až 93, 61 až 63",
       "2 790 Kč",
       "20 000 gemů a předměty",
       "ne, gemů za korunu skoro stejně jako Chapter 11"
      ]
     ]
    },
    [
     "Gemy z balíčku dej do Discount Gem Pack: řádek 5 (10 000) a řádek 3 (3 500), případně řádek 2 (2 000). Spend Gifts tím dojde na 70 000.",
     "Práh 70 000 dá spolu s řádkem 5 dvě celé náhodné Holy relikvie, 10 Aegis Shield Shard, 15 Prismastone, 20 Dragon a 10 Sigil klíčů.",
     "Práh 100 000 ne. Chybí 46 640 gemů, na to by nestačilo ani 2 000 Kč.",
     "Bez peněz plán vyjde taky. Notebook to bere jako nejrozumnější volbu, Astra a Claude by s penězi vzali Chapter 11."
    ],
    {
     "nadpis": "Nákup krok za krokem"
    },
    {
     "tab": [
      [
       "Krok",
       "Cena",
       "Zbude gemů",
       "Spend Gifts"
      ],
      [
       "stav z videa",
       "",
       "52 872",
       "1 360"
      ],
      [
       "dnes: zkouška, řádek 1",
       "300",
       "52 572",
       "1 660"
      ],
      [
       "dnes: řádek 6, krabice S zbroje",
       "12 000",
       "40 572",
       "13 660"
      ],
      [
       "Quality Down zbroje v den kování",
       "500",
       "40 072",
       "14 160"
      ],
      [
       "28. 12.: Inferno 5 za 3 000 Stellarite",
       "+6 000",
       "46 072",
       "14 160"
      ],
      [
       "28. 12.: řádek 9, krabice S zbraně, nech zavřenou",
       "40 000",
       "6 072",
       "54 160"
      ],
      [
       "denní věci do 2. 1.",
       "3 170",
       "2 902",
       "57 330"
      ]
     ]
    },
    "Gemy, které do 28. 12. vyhraješ, v tabulce nejsou. Kdybys jich měl před řádkem 9 aspoň 41 500, Inferno 5 nepotřebuješ.",
    "Rezerva se začátkem ledna vrátí: asi 5 700 gemů z passů a 10 500 z Growth Fundu na levelu 111.",
    {
     "pozor": "Zkouška za 300 gemů je pojistka. Když číslo ve Spend Gifts neskočí na 1 660, Discount Gem Pack se do něj nepočítá a dál nekupuj."
    },
    {
     "nadpis": "Co dají prahy ve Spend Gifts"
    },
    {
     "karty": [
      {
       "o": "c_relic",
       "n": "Práh 50 000",
       "s": "Holy relikvie na výběr",
       "t": "Vezmi Lionhead Key, druhá volba je War God's Axe. K tomu 600 Winged Breath.",
       "z": "ano"
      },
      {
       "o": "c_relic",
       "n": "Práh 70 000",
       "s": "tentokrát ne",
       "t": "Stál by dalších 13 500 gemů a ty teď nemáš.",
       "z": "ne"
      }
     ]
    },
    {
     "nadpis": "Nekupuj"
    },
    [
     "Ostatní řádky v Discount Gem Pack (všechny kromě 1, 6 a 9), truhly přímo za gemy ani míčky do Lucky Ball.",
     "Inferno 10 a samotné gemy za Stellarite. Dají jen 2 až 2,6 gemu za kus.",
     "Další balíčky za koruny."
    ],
    "Do Golden Bell se utracené gemy nepočítají. Ten chce gemy získat.",
    {
     "odkaz": [
      [
       "sszbroj",
       "SS zbroj"
      ],
      [
       "trident",
       "Trident"
      ],
      [
       "plan",
       "Termíny"
      ],
      [
       "tab:penize",
       "Všechny nabídky"
      ]
     ]
    }
   ]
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
   "plnaPozn": "Obě odpovědi jsou starší (13. 12. a 8. 12.). Stardust Scepter už máš celý, proto má v obchodech přednost něco jiného.",
   "otazka": "Co kupovat v obchodech za herní měnu?",
   "kratce": "Clan Shop: Dazzling Coupon (3 000) a 3× Manor Key (6 000) z 11 383 bodů. Pet Shop: Fiery Frog a Verdafrost Bear za 205 mincí. Soulstone Shop: zelený Trialstone a Shari.",
   "obrazky": [
    {
     "obr": "s_clan_shop",
     "popis": "Clan Shop 21. 12.: úlomek SS Empyria i Stardust Scepter už koupené.",
     "kde": "World → Clan → Clan Shop"
    }
   ],
   "bloky": [
    {
     "nadpis": "Teď podle toho, co máš"
    },
    {
     "karty": [
      {
       "o": "x_kupon_dazzling",
       "n": "Clan Shop: Dazzling Coupon",
       "s": "3 000 z 11 383",
       "t": "Krok ke Golden Eyes Lv.30.",
       "z": "ted"
      },
      {
       "o": "c_estate",
       "n": "Clan Shop: 3× Manor Key",
       "s": "6 000",
       "t": "Po třech týdně, 3. 1. jich bude 16 a to je zaručený Epic dělník.",
       "z": "ted"
      },
      {
       "o": "p_frog",
       "n": "Pet Shop: 3× Fiery Frog, 4× Verdafrost Bear",
       "s": "205 ze 483 mincí",
       "t": "Dvě hvězdy mazlíčků. Zbytek šetři na Pet Awakening Core do 27. 12.",
       "z": "ted"
      },
      {
       "o": "h_shari",
       "n": "Soulstone Shop: zelený Trialstone",
       "s": "6× týdně",
       "t": "Na Shari Bravery Lv.40. Potom každý týden Onir ×15.",
       "z": "cil"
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
       "Random SS-Grade Empyrium Shard (5 000), Dazzling Coupon (3 000), 3× Manor Key (6 000)"
      ],
      [
       "Honor Shop",
       "pondělí",
       "vajíčko zdarma, jednou Shade – Crimson Blade (3 000, ATK +120 všem), Void Fragment ×10, kupony"
      ],
      [
       "Soulstone Shop",
       "úterý",
       "úlomek zdarma, 6× zelený Trialstone pro Shari, potom Onir ×15 (300). Void Fragment ani materiály tu ne"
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
     "Golden Bell Shop: nejdřív X'mas Sleigh za 20 zvonků. Zbylou měnu utrať včas, po konci eventu propadne."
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
   "zdroj": "Tvoje video 21. 12. 2026, společná kontrola Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře."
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
   "kratce": "Otevřít: Pet do 22. 12., 2 Dragon do 29. 12. (Lucky Ball), Sigil a Celestite do 2. 1. Neotvírat: 199 Prismastone klíčů, 25 Relic a krabici zbraně.",
   "plnaPozn": "Celá odpověď je ze 13. 12., tehdy neběžela zvýšená šance na draky ani Sigil a Celestite Carnival. Garance draka je po 100 otevřeních, ne po 180.",
   "obrazky": [
    {
     "obr": "s_truhly",
     "popis": "Truhly a klíče 21. 12.",
     "kde": "Shop → Chests"
    },
    {
     "obr": "s_box_legend",
     "popis": "Hero Shard Legend Luxury Giftbox: vyber Stellu ×10.",
     "kde": "Equipment → Backpack Favorite → Gift Pouch"
    },
    {
     "obr": "s_box_legend2",
     "popis": "Druhá, novější krabice: vyber Aqueu ×12.",
     "kde": "Equipment → Backpack Favorite → Gift Pouch"
    },
    {
     "obr": "s_box_choice",
     "popis": "Hero Shard Choice Giftbox: pět oranžových dej Aquee.",
     "kde": "Equipment → Backpack Favorite → Gift Pouch"
    }
   ],
   "bloky": [
    {
     "nadpis": "Otevřít"
    },
    {
     "karty": [
      {
       "o": "c_pet",
       "n": "Pet Chest",
       "s": "9 + 3 klíče · do 22. 12.",
       "t": "Zvýšená šance končí v úterý v 17:00.",
       "z": "ted"
      },
      {
       "o": "x_key_dragon",
       "n": "Dragon Chest",
       "s": "157 klíčů · jen 2 do 29. 12.",
       "t": "Dva otevři kvůli úkolu v Lucky Ball. Zbytek nech na zvýšenou šanci na Magmara nebo Voideona, počítadlo garance se přenáší.",
       "z": "ted"
      },
      {
       "o": "c_sigil",
       "n": "Sigil Chest",
       "s": "15 klíčů · do 2. 1.",
       "t": "Carnival část klíčů vrací. S krabicí zbraně přijde dalších 60, potom skonči na 90 otevřeních.",
       "z": "ted"
      },
      {
       "o": "c_celestite",
       "n": "Celestite Chest",
       "s": "13 klíčů · do 2. 1.",
       "t": "S klíči zdarma dojdi na 15, dál podle toho, kolik se vrátí.",
       "z": "ted"
      },
      {
       "o": "c_golden",
       "n": "Golden Chest",
       "s": "10 klíčů",
       "t": "Není na co čekat.",
       "z": "ok"
      }
     ]
    },
    {
     "nadpis": "Nech zavřené"
    },
    {
     "karty": [
      {
       "o": "x_key_prisma",
       "n": "Prismastone Chest",
       "s": "199 klíčů (+35)",
       "t": "Čekej na Prismastone Chest Rebate, nejspíš kolem poloviny února. Ideálně když běží zvýšená šance na Celestial.",
       "z": "nechat"
      },
      {
       "o": "x_krabice_zbran",
       "n": "S Grade Epic Weapon Choice Giftbox",
       "s": "až ji koupíš",
       "t": "Otevři ji, až z Prismastone truhel padne první S zbraň. Vybereš tu druhou.",
       "z": "nechat"
      },
      {
       "o": "c_relic",
       "n": "Relic Chest",
       "s": "25 klíčů",
       "t": "Čekej na vlastní akci.",
       "z": "nechat"
      },
      {
       "o": "c_estate",
       "n": "Manor Key",
       "s": "7",
       "t": "Počkej na 16, to je zaručený Epic dělník.",
       "z": "nechat"
      },
      {
       "o": "c_obsidian",
       "n": "Obsidian Chest",
       "s": "11 klíčů",
       "t": "Na akci s vracením klíčů.",
       "z": "nechat"
      }
     ]
    },
    {
     "nadpis": "Krabice s úlomky hrdinů"
    },
    {
     "karty": [
      {
       "o": "h_stella",
       "n": "Luxury Giftbox (starší) → Stella",
       "s": "42 + 10 = 52/50",
       "t": "Odemknout a rovnou Lv.60.",
       "z": "ted"
      },
      {
       "o": "h_aquea",
       "n": "Luxury Giftbox (nová) → Aquea",
       "s": "23 + 12",
       "t": "A k tomu 5 oranžových Choice Giftbox po jednom úlomku = 40/40.",
       "z": "ted"
      },
      {
       "o": "h_bobo",
       "n": "2 fialové Choice Giftbox",
       "s": "počkají",
       "t": "Pro Boba (2× 2). Kdyby Shari při 100 zelených Trialstone chyběly úlomky, dej je jí (2× 4).",
       "z": "nechat"
      }
     ]
    },
    {
     "odkaz": [
      [
       "trident",
       "Proč krabici neotvírat"
      ],
      [
       "draci",
       "Draci"
      ],
      [
       "dragonklice",
       "Kde brát Dragon klíče"
      ]
     ]
    }
   ],
   "zdroj": "Tvoje video 21. 12. 2026, společná kontrola Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře."
  },
  {
   "id": "nakupy",
   "skupina": "Nákupy a klíče",
   "ikona": "x_g11",
   "nazev": "Za co platit",
   "znamka": "ano",
   "plna": true,
   "plnaPozn": "Odpověď je z 8. 12. Obě Privilege Card i oba Return Passy už máš. Dnešní postup je v otázce Gemy a velký nákup.",
   "otazka": "Co koupit za peníze a kdy?",
   "kratce": "Teď nedávej další koruny. Growth Fund už máš a z 6 850 Stellarite stačí koupit Inferno 5 za 3 000. Value Sub za 79 Kč měsíčně je dál nejlepší pravidelná platba.",
   "obrazky": [
    {
     "obr": "s_fund699",
     "popis": "Favored Growth Fund, starší snímek. Ten na level 101 až 111 už máš, další bude na 112 až 122.",
     "kde": "World → Packs → Growth Fund"
    },
    {
     "obr": "s_gemy",
     "popis": "Gemy za Stellarite 21. 12.",
     "kde": "Shop → Gems"
    },
    {
     "obr": "s_explorer",
     "popis": "Inferno 5 za 3 000 Stellarite: 6 000 gemů, celá Holy relikvie a Relic klíče.",
     "kde": "World → Packs → Chapter Packs"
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
     "Purchase Rewards přijde zhruba jednou za 2–3 měsíce, ve videu z 21. 12. neběžel. Neplést s Total Purchase, ten je slabší. Poslední den už nákupy body nepřidávají.",
     "Spend Gifts běží do 2. 1. Skonči na prahu 50 000.",
     "Další velká akce roku je výročí v červnu."
    ],
    {
     "odkaz": [
      [
       "gemy",
       "Gemy a velký nákup"
      ],
      [
       "tab:penize",
       "Všechny nabídky a rozpočty"
      ]
     ]
    }
   ],
   "zdroj": "Tvoje video 21. 12. 2026, společná kontrola Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře."
  },
  {
   "id": "dragonklice",
   "skupina": "Nákupy a klíče",
   "ikona": "x_key_dragon",
   "nazev": "Dragon klíče – kde levně",
   "znamka": "ok",
   "plna": true,
   "plnaPozn": "Odpověď je z 11. 12. Returnee Pack 3 už neplatí. Garance draka je po 100 otevřeních.",
   "otazka": "Kde a za kolik nakoupit dragon klíče?",
   "kratce": "Teď žádné nekupuj, máš jich 157 a gemy patří krabicím. Zdarma leží 10 klíčů v Expedition. Nejlevnější je řádek 3 v Discount Gem Pack, 175 gemů za kus.",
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
       "t": "Čeká tam 10 klíčů. Hero máš otevřené do patra 1520, naposledy jsi byl na 1410.",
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
       "o": "x_key_dragon",
       "n": "Discount Gem Pack, řádek 3",
       "s": "175 gemů · do 29. 12.",
       "t": "20 klíčů za 3 500. Teď ne, gemy patří krabici zbraně.",
       "z": "ne"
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
     "Teď otevři jen 2 kvůli úkolu v Lucky Ball (do 29. 12.). Thunderfrost Wings a Viridax za 100 klíčů nestojí.",
     "Draka ze zvýšené šance zaručí 100 otevření (data hry 8.5.0).",
     "Zbylé klíče si nech na další zvýšenou šanci, ideálně na Magmara."
    ]
   ],
   "zdroj": "Tvoje video 21. 12. 2026, společná kontrola Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře."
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
   "plnaPozn": "Notebook v téhle odpovědi ještě nevěděl, že je Onir na ★6. V kontrole z 21. 12. by začal Onirem, Claude s Astrou dávají první Shari, protože je blízko.",
   "otazka": "Brát úlomky Onira v Soulstone Shopu?",
   "kratce": "Ano, ale až po Shari. Onir je na ★6 a má 258/400. Do ★7 chybí 142 úlomků, tedy nejméně deset týdnů. Na ★7 dostanou všichni hrdinové Projectile Resistance +10 %.",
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
       "s": "258/400",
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
       "t": "Každý týden, jakmile bude Shari hotová.",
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
   "zdroj": "Tvoje video 21. 12. 2026, společná kontrola Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře."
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
      ],
      [
       "Glittersand",
       "Crystal Sand",
       "surovina na Empyrium"
      ],
      [
       "Vision Stone",
       "Divine Revelation Stone",
       "průlomy sigilů"
      ],
      [
       "Attack / Defense / Balanced Magestone",
       "útočné / obranné / vyvážené kameny",
       "levely draků"
      ],
      [
       "Quality Down",
       "Downgrade",
       "snížení kvality v kovárně, od M+1 za 500 gemů"
      ],
      [
       "Weapon Fuse Material",
       "–",
       "vrátí se při Quality Down, náhrada za běžnou Ancient Legendary zbraň"
      ],
      [
       "Weapon Modstone",
       "–",
       "kámen na skiny zbraní"
      ],
      [
       "Dazzling Coupon",
       "červený kupon",
       "outfity a jejich levely"
      ],
      [
       "Refine → Advance",
       "Refinement",
       "zesílení místa na výbavu"
      ],
      [
       "Swift Counter, Spinning Shield",
       "Protiúder po úhybu, Shield Guard",
       "skilly v běhu"
      ],
      [
       "Heavenly Havoc, 72 Forms, Monkey Mirage",
       "točení holí, proměna, opičky",
       "skilly Wukonga"
      ],
      [
       "Infinity Hammers, Thunder 'n Lightning",
       "létající kladiva, posílení blesku",
       "skilly Celestial Might"
      ],
      [
       "Lionhead Key, X'mas Sleigh",
       "–",
       "relikvie"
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
       "Laser Bat · Flame Ghost · Noisy Owl · Bone Warrior",
       "レーザーコウモリ · 炎のゴースト · うるさいフクロウ · 骸骨の戦士",
       "spirity"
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
     "nadpis": "Opraveno a dohledáno"
    },
    [
     "Bez jistého anglického názvu zůstávají věže v Guard the Crystal. Až je ve hře uvidíš, pošli snímek a opravím je.",
     "Dohledáno 13. 12.: Void Fragment (dřív tu bylo Void Crystal), Winged Breath (peří na křídla), Sunfire Crystal, Dragon Ring, hrdina Taiga (dřív Tiger), outfity Shaman Sacrifice, Royal Knight, Black Order, Little Witch, Ice Empress, King of the Gods, Brawler."
    ]
   ],
   "zdroj": "Přepisy tvých videí a snímků (7. až 21. 12. 2026) a Archero Wiki by DQ, která bere názvy z dat hry 8.5.0."
  }
 ],

  utraceni: {
    titul: 'Teď jen Inferno 5 za Stellarite, další koruny ne',
    shrnuti: [
      'Growth Fund (level 101 až 111) už máš koupený. Na levelu 111 z něj vyzvedneš ještě 10 500 gemů.',
      'Z 6 850 Stellarite dej 28. 12. 3 000 na Inferno 5: 6 000 gemů, celá náhodná Holy relikvie, 60 Relic klíčů a 6 mil. zlata. Zbylých 3 850 nech na příští Growth Fund (level 112 až 122), ten dá skoro 8 gemů za 1 Stellarite.',
      'Kupovat Prismastone klíče kvůli Tridentu se nevyplatí: 400 gemů za klíč, S zbraň padá asi s 0,5 % na otevření. Na Trident ti chybí 2 S Epic zbraně. Jednu dá krabice za 40 000 gemů, druhou nejspíš těch 199 klíčů, co už máš.',
      'Co přesně koupit a v jakém pořadí, je v Poradna → Gemy a velký nákup.'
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
        'Growth Fund na level 112 až 122: vyplácí se podle levelu účtu. Čím později ho koupíš, tím víc dá naráz.',
        'Value Explorer packy (10x, gemy + SS předmět + zlato) – každý jen jednou.',
        'Hrdinské „1300 %“ balíčky odměn za kapitoly (Melinda, Wukong Wings) – pro tebe hned celé, protože kapitoly už máš.',
        'Return Pass / Return Supreme Pass se 100 % návratem (Returnee Pack je jiný balík, bez vrácení).',
        'Ne: samotné gemy, Daily Pack, Chapter packy (6x), kupony.'] },
      { nazev: 'Gemy – na které eventy šetřit', znamka: 'ok', cena: 'rezerva 5–10 tis.', body: [
        'Spend Gifts (teď do 2. 1.): dojít na 50 000. Mimo Vánoce stačí první prahy.',
        'Prismastone Chest Rebate – jediný čas na Prismastone klíče.',
        'Dragon rate-up: 100 otevření = jistý drak ze zvýšené šance.',
        'Výročí v červnu – největší akce roku, šetřit na ni.',
        'Mimo eventy viz Poradna → Eventy a gemy.'] }
    ],
    plan: [
      { co: 'Inferno 5 (Chapter 5 Value Explorer Pack)', cena: '3 000 Stellarite', proc: '6 000 gemů, celá náhodná Holy relikvie, 60 Relic klíčů a 6 mil. zlata. Kup ho 28. 12. před krabicí zbraně.' },
      { co: 'Příští Growth Fund (level 112 až 122)', cena: 'asi 3 500 Stellarite za oba (?)', proc: 'Objeví se po levelu 111. Skoro 8 gemů za 1 Stellarite, proto si na něj 3 850 Stellarite nech.' },
      { co: 'Value Sub', cena: '79 Kč / měsíc', proc: '57 gemů denně, +3 Quick Raid, +30 % líhnutí. Jen za koruny.' },
      { co: 'VIP Sub', cena: '259 Kč / měsíc', proc: '200 gemů denně. Poměr stejný jako u Value Sub, ale teď ho nepotřebuješ.' },
      { co: 'BattlePass / Advanced BattlePass', cena: '129 / 499 Kč', proc: 'Jen na začátku sezóny. Sezóna 191 končí 4. 1.' }
    ],
    otazky: [
      { otazka: 'Vyplatí se Prismastone klíče na Trident?', znamka: 'ne',
        odpoved: ['Kupovat ne. Klíče, které máš, šetři na Prismastone Chest Rebate (vrací klíče) a na zvýšenou šanci Celestial. Každých 60 otevření je jistý S kus, ale druh je náhodný.'],
        nazory: [
          { kdo: 'archero.wiki (JP), stránka Trident', text: 'Nový hráč na Trident čeká roky, pokud neotevře truhly za miliony jenů – hračka pro ty, kdo hru dohráli.', url: 'https://www.archero.wiki/装備/S級装備/神覚・トライデント' },
          { kdo: 'r/Archero, „What did you burn“ (~1/2026)', text: 'You need 8 S weapons for one mythic… You need 16 S weapons.', url: 'https://www.reddit.com/r/Archero/comments/1qha6u3/what_did_you_burn/' },
          { kdo: 'r/Archero, „It\'s worth it?“ (~2025)', text: 'This rebate event is the best time to use them… make sure you have the set you want available.', url: 'https://www.reddit.com/r/Archero/comments/1olau8i/its_worth_it/' }
        ] },
      { otazka: 'Co se za peníze vyplácí nejvíc?', znamka: 'ano',
        odpoved: ['Věci vyplácené po dnech a fondy: Growth Fund, Value/VIP Sub, Battle Pass. Samotné gemy jsou nejhorší, 14 000 za 2 790 Kč, napoprvé dvojnásobek.'],
        nazory: [
          { kdo: 'r/Archero (~2023)', text: 'Overall best value is/are the subscriptions. The battle passes are probably the next best value.', url: 'https://www.reddit.com/r/Archero/comments/10vdgyi/what_is_best_things_to_buy_for_money_and_is_the/' },
          { kdo: 'archero.wiki – ショップ (課金ガイド)', text: 'Při malém utrácení: 1) Value/VIP Sub, 2) Battle Pass, 3) sáčky gemů; produkty vyplácené po dnech mají drtivě nejlepší poměr.', url: 'https://www.archero.wiki/施設/ショップ' },
          { kdo: 'r/Archero (~3/2025)', text: 'Just buying straight up gems does not seem worth it.', url: 'https://www.reddit.com/r/Archero/comments/1j4vqxj/if_i_want_to_dump_money_into_this_game_what/' }
        ] },
      { otazka: 'Chapter Pack za 2 790 Kč?', znamka: 'mozna',
        odpoved: ['6x Value – horší než fondy (15–20x) a passy (20–30x). Má smysl až po všem ostatním, a záleží na klíčích: 93 a 61 mají Manor Key, 63 Dragon Chest klíče, 64 Prismastone klíče (~28 000 gemů hodnoty), 62 Pet Chest klíče.'],
        nazory: [
          { kdo: 'r/Archero (~2023)', text: 'Chapter packs are still the best deal (pro gemy oproti sáčkům).', url: 'https://www.reddit.com/r/Archero/comments/10vdgyi/what_is_best_things_to_buy_for_money_and_is_the/' },
          { kdo: 'r/Archero (2020)', text: "If you just want to buy ONE chapter pack and expect to become much stronger because of it, you'll be disappointed.", url: 'https://www.reddit.com/r/Archero/comments/ggbsft/have_you_bought_chapter_packs_if_so_did_they_seem/' }
        ] },
      { otazka: 'Kdy kupovat?', znamka: 'ok',
        odpoved: ['Koruny při Purchase Rewards, ve videu z 21. 12. neběžel. Gemy utrácej, když běží Spend Gifts, teď do 2. 1. Nejlepší akce roku je výročí v červnu.'],
        nazory: [
          { kdo: 'r/Archero (~11/2026)', text: 'The only event you should save up for is the archero anniversary every year in the month of June.', url: 'https://www.reddit.com/r/Archero/comments/1y1z35o/is_there_supposed_to_be_a_big_christmas_or_new/' }
        ] }
    ]
  },

  nabidkyUvod: 'Nabídky z tvých videí. Skončené se samy přesunou dolů. Klepni pro detail a snímek.',
  nabidky: [
    { skupina: 'Vyplatí se', polozky: [
      { id: 'n_fund', nazev: 'Favored Growth Fund (level 101 až 111)', cena: 'koupeno', obr: 's_fund699', znamka: 'ok', kratce: 'Máš, na levelu 111 ještě 10 500 gemů',
        detail: ['Oba fondy jsou koupené a vyzvednuté do levelu 110. Na levelu 111 dají ještě 8 000 a 2 500 gemů.', 'Další fond bude na level 112 až 122. Nech si na něj 3 850 Stellarite.', 'Kde: World → Packs → Growth Fund.'] },
      { id: 'n_sleva', konec: '2026-12-29', nazev: 'Discount Gem Pack', cena: 'za gemy, do 29. 12. 17:00', obr: 'x_krabice_zbran', znamka: 'ano', kratce: 'Jen řádky 1, 6 a 9',
        detail: ['Řádek 1 (300 gemů): 3 Obsidian klíče, zkouška, jestli se počítá do Spend Gifts.', 'Řádek 6 (12 000): krabice S Epic výbavy a 150 Oracle Chapter. Vyber Celestial Warplate.', 'Řádek 9 (40 000): S Grade Epic Weapon Choice Giftbox, 60 Sigil klíčů, Sunfire Crystal. Nech ji zavřenou.', 'Nekupovat: všechny ostatní řádky.'] },
      { id: 'n_spend', konec: '2027-01-02', nazev: 'Spend Gifts', cena: 'odměny za utracené gemy, do 2. 1. 17:00', obr: 'x_g11', znamka: 'ano', kratce: 'Teď 1 360 · cíl 50 000',
        detail: ['50 000: Holy relikvie na výběr (Lionhead Key) a 600 Winged Breath.', '70 000 tentokrát ne, stál by dalších 13 500 gemů.', 'Odměny vybírej ručně, po konci propadnou.'] },
      { id: 'n_return', konec: '2026-12-10', nazev: 'Return Pass / Return Supreme Pass', cena: '129 / 499 Kč', obr: 's_return_supreme', znamka: 'ano', kratce: '30x, 100 % zpět ve Stellarite',
        detail: ['Oba passy máš koupené. Cena se vrací ve Stellarite (platidlo na placený obsah).'] },
      { id: 'n_melinda', konec: '2026-12-09', nazev: "Melinda's Empyrium Power", cena: '499 Kč', obr: 's_melinda', znamka: 'ano', kratce: '1300 %, Empyrium úlomky',
        detail: ['Odměny za kapitoly 39–47 (máš 83 → hned): S úlomky Empyria 20, A 30, gemy 4 000, krystaly 8 000, zlato 540 000.', 'Řeší tvoji největší díru – prázdné Empyrium.'] },
      { id: 'n_wings', konec: '2026-12-12', nazev: "Wukong's Winged Blessing", cena: '999 Kč', obr: 's_wukong_wings', znamka: 'ano', kratce: '1300 %, křídla + gemy',
        detail: ['Kapitoly 42–50: S úlomky křídel ~40, A ~80, gemy 7 000, peří 7 000, zlato ~1,08 mil.', 'Gemy samy vyjdou lépe než v obchodě s gemy, křídla navrch.'] },
      { id: 'n_value', nazev: 'Value Sub', cena: '79 Kč / měsíc', obr: 's_chapter83', znamka: 'ano', kratce: '57 gemů denně',
        detail: ['3 dny zdarma, pak se obnovuje (zrušit v App Store). K tomu 3 Quick Raid denně, +30 % líhnutí, +50 % Wish. Za Stellarite koupit nejde.', 'VIP Sub za 259 Kč dá 200 gemů denně. Poměr je stejný, teď ho ale nepotřebuješ.'] },
      { id: 'n_bp', nazev: 'Advanced BattlePass', cena: '499 Kč', znamka: 'ano', kratce: 'Kupovat na začátku sezóny',
        detail: ['Běžný BattlePass stojí 129 Kč. Bonusy platí jen v sezóně, kupuj hned na jejím začátku. Sezóna 191 končí 4. 1. 2027.'] },
      { id: 'n_explorer', nazev: 'Inferno 5 (Chapter 5 Value Explorer Pack)', cena: '3 000 Stellarite', obr: 's_explorer', znamka: 'ano', kratce: '6 000 gemů a celá Holy relikvie',
        detail: ['6 000 gemů, celá náhodná Holy relikvie, 60 Relic klíčů, 6 mil. zlata. Kup ho 28. 12., těsně před krabicí zbraně.', 'Inferno 10 (5 000) teď ne. Zbylé Stellarite patří příštímu Growth Fundu.'] }
    ] },
    { skupina: 'Možná – až po těch nahoře', polozky: [
      { id: 'n_hook', konec: '2026-12-10', nazev: 'Temple Gift Tower – Hook packy', cena: '29–2 790 Kč', obr: 's_hook_packs', znamka: 'mozna', kratce: 'Za ~700 oken skin s ATK +285 všem zbraním',
        detail: ['Máš 418 oken. 129 Kč (12x): 12 háčků, 1 000 gemů, 400 000 zlata – nejrozumnější. Dražší (8–9x) ne.', 'Skin zbraně jde i do Weapon Skin Collection (trvalé staty).'] },
      { id: 'n_returnee', konec: '2026-12-11', nazev: 'Returnee Pack 1–7', cena: '29–2 790 Kč', obr: 's_returnee', znamka: 'mozna', kratce: '10x · gemy + zlato',
        detail: ['Pack 2 (129 Kč): 1 000 gemů, 10× Manor Key (Estate Hiring), 150× Dew, 600 000 zlata. Pack 3 (249 Kč): 2 000 gemů, 20× Dragon Chest klíč, 300 dračích magických kamenů. Pack 4 (799 Kč): 6 000 gemů, 5 krabic úlomků hrdinů na výběr, 500 Evolution Chip (sušenky). Pack 5 (1 290 Kč): 10 000 gemů, 50 klíčů na Prismastone Chest (klíč s hvězdou), úlomek S hrdiny. Pack 6: 20 krabic úlomků S hrdiny na výběr + 70 Prismastone klíčů. Pack 7: truhla S výbavy na výběr + 100 Prismastone klíčů.', 'Lepší než sáčky gemů, horší než fondy a passy.'] },
      { id: 'n_login', konec: '2026-12-08', nazev: 'Login Gifts packy', cena: '129 / 249 Kč', obr: 's_login', znamka: 'mozna', kratce: '14x · Pet / Prismastone klíče + gemy',
        detail: ['129 Kč: 2× 10 Pet Chest klíčů (modrobílý s křidélky) + 500 gemů. 249 Kč: 2× 20 Prismastone klíčů + 1 000 gemů. Třetí balík: 40 Pet Chest + 40 Dragon Chest klíčů + 2 000 gemů. Jen pokud chceš ty klíče.'] },
      { id: 'n_week', nazev: 'Week Pack', cena: '49–1 290 Kč', obr: 's_week', znamka: 'mozna', kratce: 'Elite 49 Kč je nejlepší',
        detail: ['Elite 49 Kč: 200 gemů, 2 fialové krabice úlomků, 1 Dragon Chest klíč, 50 dračích magických kamenů. Rare 129 Kč: 2 Relic Chest klíče. Epic 249 Kč: 4 Relic nebo 4 Prismastone klíče. Legendary 1 290 Kč: 5 000 gemů, 35 Sigil Chest klíčů, drahokam Lv6 (Amber nebo Topaz), zlato (číslo useknuté, asi 5 mil.).'] },
      { id: 'n_chapter', nazev: "Chapter 93's Pack (a 61–64)", cena: '2 790 Kč', obr: 's_chapter61', znamka: 'ne', kratce: '20 000 gemů + 80 Manor Key',
        detail: ['93: 20 000 gemů, 15 krabic úlomků, 80 Manor Key, 5 000 Winged Breath. 62: Pet Chest klíče, 63: Dragon klíče, 64: Prismastone klíče.', 'Jednorázový a nikam neuteče. Teď koruny nedávej, máš Stellarite.'] }
    ] },
    { skupina: 'Nekupovat', polozky: [
      { id: 'n_gemy', nazev: 'Gemy samotné', cena: '100 až 5 000 Stellarite, 2 790 Kč', obr: 's_gemy', znamka: 'ne', kratce: 'Chest of Gems: 5 000 Stellarite → 13 000 napoprvé',
        detail: ['Dá 2,6 gemu za 1 Stellarite, Growth Fund skoro 8. Napoprvé je dvojnásobek, i tak je to horší než fondy.', 'Stellarite si nech na příští fond.'] },
      { id: 'n_daily', nazev: 'Daily Pack', cena: '29–799 Kč', obr: 's_daily', znamka: 'ne', kratce: 'Supreme 799 Kč = 3 000 gemů',
        detail: ['Nízký násobek. Supply Pack zdarma vybírej denně (máš).'] },
      { id: 'n_kupony', nazev: 'Kupony', cena: '200 až 1 300 Stellarite', obr: 's_kupony', znamka: 'ne', kratce: 'Za Stellarite ne',
        detail: ['Kupony na outfity a skiny. Fialových máš 87, zlatých 32 a Dazzling 8. Nejdřív utrať ty.'] },
      { id: 'n_prisma', nazev: 'Prismastone Chest za gemy', cena: '400 gemů za klíč, 3 500 za 10', obr: 's_prisma', znamka: 'ne', kratce: 'Máš 199 klíčů, čekají na Rebate',
        detail: ['S zbraň asi 0,5 % na otevření. Teď běží zvýšená šance na Demon King, ale klíče se nevracejí.'] },
      { id: 'n_skylight', konec: '2026-12-08', nazev: 'Skylight Wish (Frostgleam)', cena: '2 400 gemů / tah', obr: 's_skylight', znamka: 'ne', kratce: '16 800 za kolo',
        detail: ['Skin kopí Frostgleam. Hráči hlásí 40 000+ gemů na hlavní cenu. Gemy dej jinam.'] }
    ] },
    { skupina: 'Obchody za herní měnu', polozky: [
      { id: 'n_torch', konec: '2026-12-10', nazev: 'Temple Torch shop', cena: '12 440 pochodní', obr: 's_torch_shop', znamka: 'ano', kratce: 'Random S-Grade Empyrium Shard 8 400',
        detail: ['S zbraň stála 32 000 pochodní. Až se obchod vrátí, má přednost. Celestial Equipment Choice (S výbava na výběr) 18 000. Teď: Empyrium úlomek.'] },
      { id: 'n_clan', nazev: 'Clan Shop', cena: 'máš 11 383 bodů', obr: 's_clan_shop', znamka: 'ano', kratce: 'Dazzling Coupon 3 000, 3× Manor Key 6 000',
        detail: ['Úlomek SS Empyria i Stardust Scepter máš tenhle týden koupené. Pořadí: Poradna → Obchody.'] },
      { id: 'n_hunt', konec: '2026-12-13', nazev: 'Hunt Shop', cena: '45 510 mincí', obr: 's_hunt_shop', znamka: 'ano', kratce: 'SS úlomek 20 000, S 8 000',
        detail: ['V Hunt Bounty jsi #1 v Gold lize. Klíče po 4 000, SS úlomek 20 000.'] },
      { id: 'n_apple', konec: '2026-12-10', nazev: 'Apple Coin shop', cena: '969 Apple Coin', obr: 's_apple_shop', znamka: 'mozna', kratce: 'Hook 35, S úlomek 2 000',
        detail: ['Hook za 35 denně. Hrdina za 12 500 je mimo dosah.'] }
    ] }
  ],

  knihaUvod: 'Kniha znalostí o Archero 1 k verzi 8.5.0. Klepni na kapitolu. Odpovědi na tvoje konkrétní otázky jsou v záložce Poradna; na cokoli dalšího se ptej Clauda nebo svého Gemini Notebooku (odkaz v záložce Zdroje).',
  kniha: [
    { nazev: 'Priority pro tvůj účet', kratce: 'Pořadí investic na úrovni 110',
      body: ['Podle archero.wiki pro hráče kolem levelu 110 bez velkých plateb, upraveno na tvůj stav:',
        ['Denně zdarma: Hero Patrol, modlitba u oltáře, Soulstone Shop (úlomky + 3 Void Fragment), Honor Shop (10 VC týdně), Clan Shop, Maze, Mine, Up-close Dangers, Expedition, Hero Duel.',
          'Void Fragment (VC) šetřit – je to nejvzácnější surovina nad Mythic (~18 týdně).',
          'Hrdinové: všichni na Lv60 a ★2 (buff všem), pak Hero Assist 40 u „zelených“ hrdinů, Wukong ★4–5.',
          'Oltáře: průlomy Equipment a Hero Altaru na Lv50 / 60 / 80.',
          'Empyrium: aspoň Stardust Scepter ★1 z levných úlomků, cíl Evernight Lamp.',
          'Draci: Shadex LE, Swordian LE, Magmar PE – ALE stačí, Mythic draci moc nepřidají.',
          'Mazlíčci: Frothy Capy (Projectile Resistance na Lv80), Fiery Frog (dědičný skill Flame Resistance +10 %).',
          'Totemy: LE s „All damage +X %“, u draka zkrácení CD.',
          'Gemy: energie + Privilege Card; klíče jen v rebate / rate-up eventech.']] },
    { nazev: 'Hrdinové a hvězdy', kratce: 'Co dávají levely, ★ a ☀ – a proč Wukong',
      body: ['Buff pro VŠECHNY hrdiny dávají: Lv20, 60, 120, 160, ★2, ★7, ★8, ☀3, Hero Assist 20/40/100 a outfity. Mezi Lv80 a 120 žádný buff – proto se vyplatí všechny hrdiny vytáhnout na Lv60 + ★2.',
        'S hrdina (Wukong, Zeus, Arthur, Athena) potřebuje úlomky na hvězdu: ★3 50, ★4 80, ★5 120, ★6 180, ★7 260, ★8 400.',
        ['Wukong ★4: hůl + klony při zásahu · ★5 skilly 72 Forms · ★7 odpečetí relikvie Goldwish Cudgel · ★8 All dmg +6 % všem.',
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
        'Refinement a glyfy nezačínat, dokud nejsou hlavní kusy hotové – „žerou“ vybavení bez konce. Nejlepší glyf: kniha „Reborn - Rewind Time“.'] },
    { nazev: 'S výbava, Trident a SS', kratce: 'Kolik kusů je potřeba a proč je to běh na roky',
      body: ['S fúze: PE = S Epic + 2 libovolné Epic · LE = S PE + stejný S PE + libovolný PE · ALE = 2 stejné S LE · M = S ALE + libovolný S ALE stejného slotu + libovolný LE.',
        ['1 S Mythic zbraň = 8 S Epic zbraní (4× stejná + 4× jakákoli S zbraň) + ~37 běžných Epic jako palivo.',
          'Trident = 2× S Mythic zbraň + 2 500 Soulsmith Essence (rozbitím: E 27, R 9, G 3, C 1 → ~93 Epic kusů). Ve hře to vidíš jako rudu v Divine Arms (1 692/2 500).',
          'Další úrovně SS chtějí Flawless Divinite (1 ks = 300 VC): M+1 300 VC … Chaos 6 300 VC.',
          'S kusy určené na SS nedávej nad Mythic – zpátky to stojí gemy.',
          'Medaile za 7 nasazených S kusů (E/LE/M/Chaos) – jednou si je nasaď, než něco sloučíš.'],
        'SS sada Divine Insight: Trident (7.6, nejlepší PvE zbraň, okamžité zabití pod 20 % HP i u bossů), Warplate (7.9, téměř nejlepší zbroj), Warbracer (8.2, čistě útočný), Warsignet (8.5.0, prsten).',
        'Šance: S zbraň z Prismastone ~0,1 % na kus série, náhodný S kus z garance (60 otevření) je zbraň jen ~1,9 %. Zbraně se reálně shání přes eventy s výběrem kusu a obchody (Temple Torch).'] },
    { nazev: 'Runy – co hledat', kratce: 'Odpověď na tvůj dotaz: jaké staty jsou nejlepší',
      body: ['Forge = 5 Rune Stones + 5 000 zlata → nová sada 5 řádků. Každý řádek je pevný slot. Barva čísla (zelená / modrá / fialová) ukazuje, kde v rozsahu hodnota je – fialová = horní část. „Rare“ znamená jen, že padá méně často.',
        ['Power: hledej Crit Chance % (slot 3) + All damage % (slot 4) + Attack speed % (slot 5).',
          'Saviour: Projectile res % + Damage resistance % + Dodge %.',
          'Recovery: Diagonal Arrow + Ricochet / Multishot.',
          'Courage: jen ATK % všem hrdinům (slot 2) se počítá.',
          'Luck: HP % + drop knih + rychlost líhnutí vajec.'],
        'Odměny za počet forge: každý typ runy forguj aspoň do 400 (celkem ATK +800, HP +3 600), do 1000 ještě víc.',
        'Tvoje Power je dobrá: All Damage +5,1 % (slot 4) je nejcennější řádek, ASPD +4,69 % dobrý, Crit dmg +10,6 % v pořádku. Slabý je jen slot 3 (Dmg to Ranged +2,8 %) – ideál Crit Chance.',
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
      body: [['Empyrium: 2 sloty, A / S / SS po 30, 60 a 90 úlomcích. Nejlepší Evernight Lamp (SS) – HP drží na 1 a spouští Rage. Die of Destiny (S), Stardust Scepter (A) je použitelný. Aspoň ★1 (★0 nemá collection buff).',
        'Křídla: level max 240 (peří + zlato). Support slot od ★4. Nejlepší SS Judgment (PvE), SS Phoenix (PvP); ze S křídel Cupid\'s Wings (crit dmg). Random S fragment je past.',
        'Totemy: sloty Hero (N30), Equipment (N45), Jewel (N60), Relic (N80), Dragon (N100), Pet (N120). Nejlepší extra buff „All damage +X %“; nepovedené +1 hned rozebrat.']] },
    { nazev: 'Draci, mazlíčci, drahokamy', kratce: 'Co nasadit',
      body: [['Draci: start Stormra + Geogon; mid–late Shadex (A, LE – crit + imunita proti kolizi), Swordian (S, LE – na bosse), Magmar (SS, PE – MP + fire res). Fúze vrací kameny i krystaly → přecházení bez ztráty. Dragon Chest: 20 otevření = Epic, při zvýšené šanci 100 = jistý drak.',
        'Mazlíčci: nejde je resetovat → nekrmit A mazlíčky, které vyhodíš. Pet Awakening Core je brzda (Pet Shop 1 týdně). Titan kvalita od 8.2.',
        'Drahokamy: 36 slotů. Nejdřív všechny zaplnit a součet Lv16 (4× Lv4), pak Lv28 (4× Lv7) na zbraň, knihu a zbroj, pak procentní kameny (Topaz, Amber, Amethyst, Emerald, Tourmaline). Nejvíc jich dává Mystery Mine. Podrobně Poradna → Drahokamy.']] },
    { nazev: 'Sigily a Faith', kratce: 'Posílení skillů v běhu',
      body: ['Kvality Rare / Epic / Legendary / Arcana. Rank ★→🌙→☀→👑 chce Vision Stone (vzácný – šetřit na silný skill).',
        'Doporučené ultimate: War Frenzy, Destruction Aura, Cryocharge (Frigid Frost byl v 2026 oslaben). Z běžných Rear Arrow do 🌙, Strong Heart.',
        'Faith = pasivní buffy z celkového postupu, od 8.3 až Lv40.'] },
    { nazev: 'Režimy a co z nich padá', kratce: 'Kam chodit pro co',
      body: [['Normal N1–230: XP, zlato, vybavení, scrolly, drahokamy, relikvie, totemy.',
        'Hero H1–200: navíc Bloodthirst Stone a dračí kameny. Peří a Glittersand padají v Quick Raidu ve všech třech režimech (přehled v Poradně → Stage).',
        'Inferno i1–80: vše z Hero + Epic vybavení; síla podle „Blessing/Guard“ skóre, nerf res a crit dmg.',
        'Expedition 1–1540: bez energie, zlato, XP, gemy každých 5.',
        'Ancient Maze: Soulstones, úlomky hrdinů, outfit kupony · Mystery Mine: drahokamy · Up-close Dangers: zlato a XP · Evil Dungeon: Bloodthirst Stone · Hero Duel: Honor Shop (VC).']] },
    { nazev: 'Ekonomika a truhly', kratce: 'Zlato, gemy, šance truhel',
      body: ['Zlato je hlavní brzda: hrdina Lv120 96 mil., jeden kus na Mythic Lv120 61 mil. Zdroje: Hero/Inferno kapitoly, Up-close Dangers, Expedition, Hero Patrol, Jade drak, prsteny Bull/Wolf, Mini Atreus.',
        ['Obsidian: 10 otevření = Epic, S 0,76 %.',
          'Prismastone: 60 otevření = Epic S kus, S celkem 2,26 % (3,9 % s rate-upem). Jen v Chest Rebate.',
          'Dragon: 20 = Epic drak, při zvýšené šanci 100 = jistý. Relic: 20 = Radiant/Holy. Pet: hotový mazlíček 4,1 %.',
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
        '8.2 (9/2026) Warbracer SS, Titan mazlíčci · 8.3 klanový Gold Pillagers, Faith do 40 · 8.4.1 (11/2026) N230, i80, Expedition 1540 · 8.5.0 (12/2026) Warsignet SS.']] }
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
