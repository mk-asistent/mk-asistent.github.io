// Archero – data stránky (píše Claude; zdroj: záznamy obrazovky účtu 7. 12. a 10. 12. 2026 + rešerše archero.wiki, Reddit, PocketGamer).
// Obrázky: archero/i_*.jpg = výřezy vybavení, s_*.jpg = snímky obrazovky (442×960), k_*.jpg = kusy z kolekce.
// Herní data, žádné osobní údaje.

export const DATA = {
  stav: {
    kdy: 'Stav 24. 12. 2026 (video dopoledne, snímky večer), kapitola Normal 25. 12.',
    titul: 'Wukong ★★★★ v Golden Eyes',
    podnadpis: 'Level 110 · N97 · H63 · i12',
    postup: { N: [97, ''], H: [63, '5/10'], I: [12, '20/30'] }, // rozdělaná kapitola; podle ní se počítá přehled kapitol i „kterou do Quick Raidu“
    shrnuti: 'Za tři dny přibylo 22 tisíc útoku a 254 tisíc HP, hlavně díky SS zbroji. Od teď všechno míří k cíli v záložce Cíl: nejdřív Trident, k němu Shadex, Swordian a jeden SS drak. Dragon truhly máš otevřené, ostatní klíče počkají na akci.',
    cisla: [
      ["Úroveň účtu", "110", "29 % do 111, odhad 5. až 7. 1."],
      ["ATK", "291 531", "+22 082 od 21. 12."],
      ["HP", "1 472 559", "+254 053 od 21. 12."],
      ["Gemy", "5 180", "Stellarite 5 750"],
      ["Zlato", "113,2 mil.", "45 mil. nech na level 111"],
      ["Klíče", "225 Prismastone", "asi 80 Dragon · 34 Relic · 13 Pet · 9 Manor · 2 Sigil"],
      ["Kapitoly", "N97 · H63 · i12", "N95 i N96 hotové; H63 5/10 a i12 20/30 z 21. 12."],
      ["Expedition", "N 1425 · H 1410", "naposledy ověřeno 13. 12., otevřeno je do 1520"],
      ["Faith (Sigil)", "36", "1 085 / 1 650 bodů"],
      ["Mazlíčci", "ATK 13 695", "HP 61 888"],
      ["Relikvie", "Supreme 2/7", "Holy 13/43"],
      ["Divine Arms ruda", "1 714 / 2 500", "zbytek dají běžné kusy z batohu"]
    ]
  },

  vybaveni: [
    { nazev: 'Celestial Might', obr: 'i_might', kratce: 'Zbraň · S Mythic M+2 · Lv.103', verdikt: 'nechat',
      detail: ['Nejlepší zbraň, kterou teď můžeš mít. Nahradí ji až Trident.', 'Quality Down (snížení kvality) na ní teď nedělej. Přišel bys o bonusy M+1 a M+2 a nic bys za to nezískal. Udělej ho až v den, kdy budeš mít hotovou druhou S Mythic zbraň.', 'Refine stojí na 50/50 a chce obyčejnou Perfect Epic zbraň. Hra nabízí jen S kusy, ty nedávej, patří na Trident.'] },
    { nazev: 'Divine Insight: Warplate (?)', obr: 'i_warplate', kratce: 'Zbroj · SS Mythic · Lv.100', verdikt: 'nechat',
      detail: ['Tvoje první SS výbava. Název a kvalita ve videu nejsou napsané, příště otevři její detail.', 'Refine za svitky máš hotové. Zbylo asi 421 svitků zbroje, 400 z nich nech na Equipment Altar.', 'Na další stupeň Mythic +1 chybí S zbroj v Ancient Legendary, viz Poradna → SS zbroj.'] },
    { nazev: 'Celestial Band', obr: 'i_band', kratce: 'Prsten · S Mythic M+2 · Lv.105', verdikt: 'nechat', detail: ['Refine → Advance nedělej, i když svítí. Obyčejné Perfect Epic prsteny patří na Warsignet.', 'Přeskládáním jewelů ho zvedneš na stupeň 28 zadarmo: při plném HP Attack Speed +20 %. Viz Poradna → Drahokamy.'] },
    { nazev: 'Celestial Bracer', obr: 'i_bracer', kratce: 'Náramek · S Mythic M+2 · Lv.100', verdikt: 'nechat',
      detail: ['Refine stojí na 50/50 a chce obyčejný Perfect Epic náramek. První dva takové patří na Warbracer a jeho zálohu, sem až další.', 'Přeskládáním jewelů ho zvedneš na stupeň 28 zadarmo, viz Poradna → Drahokamy.'] },
    { nazev: 'Celestial Talisman', obr: 'i_talisman', kratce: 'Locket · S Mythic M+2 · Lv.105', verdikt: 'nechat',
      detail: ['Refine je nejdál ze všech kusů. Další krok za 300 svitků locketu máš hotový.', 'S kusy do Refine nedávej.'] },
    { nazev: "Dragon's Ring", obr: 'i_dring', kratce: 'Prsten · M+2 · Lv.98', verdikt: 'nechat',
      detail: ['Refine za 200 svitků prstenu máš hotový.', 'V Normal a Hero ho nech, chrání proti střelám (Projectile Resistance +12 %).', 'V Infernu zkus místo něj Bull Ring z batohu. Odolnost proti střelám tam skoro nefunguje.'] },
    { nazev: 'Laser Bat', obr: 'i_bat', kratce: 'Spirit · TT+1 · Lv.105', verdikt: 'nechat',
      detail: ['Refine → Advance máš hotové, nic dalšího teď nepotřebuje.', 'Void Fragment do něj nedávej.'] },
    { nazev: 'Bone Warrior', obr: 'i_bone', kratce: 'Spirit · Titan Tales · Lv.105', verdikt: 'nechat',
      detail: ['Titan Tales, Refine → Advance i Evolve glyfu máš hotové. Nic dalšího teď nepotřebuje.'] },
    { nazev: 'Enlightenment', obr: 'i_book', kratce: 'Kniha · M+1 · Lv.110', verdikt: 'nechat',
      detail: ['Refine → Advance máš hotové, kniha je na Epic ★7. Místo na zlatý glyf otevře až další Advance.', 'Zůstává na M+1, druhý stupeň jsi označil jako Nebudu. Giant\'s Contract a Arcanum of Time nech ležet v batohu, kdyby sis to rozmyslel.'] }
  ],

  kolekce: [
    { obr: 'k_mightS', nazev: 'S Celestial Might', co: 'Legendary a Perfect Epic · na Trident' },
    { obr: 'k_spearS', nazev: 'S Demon King Spearshield', co: 'Legendary · záloha na Trident' },
    { obr: 'k_kolaz_batoh', nazev: 'S Expedition Fist', co: 'Legendary a Perfect Epic · na Trident' },
    { obr: 'x_krabice_zbran', nazev: 'Krabice S zbraně', co: 'zavřená · otevřít až po první zbrani z truhel' },
    { obr: 'k_bandS', nazev: 'S Celestial Bracer', co: 'Ancient Legendary · na Warbracer' },
    { obr: 'k_talismanS', nazev: 'S Celestial Talisman', co: 'Ancient Legendary · nechat' },
    { obr: 'k_wolfS', nazev: 'S Expedition Locket', co: 'Legendary · na Hero Duel' },
    { obr: 'x_rg_dragon1', nazev: "Dragon's Ring", co: 'Ancient Legendary · na Hero Duel' },
    { obr: 'k_bluebookS', nazev: 'S Celestial Codex', co: 'Legendary · nechat' },
    { obr: 'k_bookpS', nazev: 'S Demon King Grimoire', co: 'Perfect Epic · nechat' },
    { obr: 'k_ringpS', nazev: 'S Expedition Ring', co: 'Perfect Epic · nechat' }
  ],

  zasoby: [
    {"obr": "m_sapphire", "nazev": "Sapphire", "co": "55 347 · levely hrdinů"},
    {"obr": "x_g58", "nazev": "Evolution Chip", "co": "6 051 · šetřit na Wukonga ★5"},
    {"obr": "x_g35", "nazev": "Pet Awakening Core", "co": "16 · 4 Nightstar Cat, 10 Penguin King"},
    {"obr": "st_pero", "nazev": "Winged Breath", "co": "693 / 825 · Nocturne Wings Lv.71"},
    {"obr": "st_pisek", "nazev": "Glittersand", "co": "7 327 · hvězda Stardust Scepter"},
    {"obr": "x_void_fragment", "nazev": "Void Fragment", "co": "36 · šetřit na Trident Mythic +1"},
    {"obr": "m_ruda", "nazev": "Soulsmith Essence", "co": "1 714 / 2 500 · Trident"},
    {"obr": "x_modstone", "nazev": "Weapon Modstone", "co": "3 050 · skiny zbraní"},
    {"obr": "m_rune", "nazev": "Runes", "co": "1 458 · 100 pokusů teď, zbytek počká"},
    {"obr": "m_blood", "nazev": "Bloodthirst Stone", "co": "259 / 350 · Equipment Altar"},
    {"obr": "m_balanced", "nazev": "Balanced Magestone", "co": "asi 1 900 · po Mistarionovi na Lv.48"},
    {"obr": "m_attack", "nazev": "Attack Magestone", "co": "asi 430 · po Magmarovi na Lv.49"},
    {"obr": "st_dD", "nazev": "Defense Magestone", "co": "asi 800 · Shadex"},
    {"obr": "m_glinting", "nazev": "Glinting Dragonite", "co": "364"},
    {"obr": "m_trial", "nazev": "Eternal Trialstone", "co": "38 / 50 · Wukong v Hero Assist"},
    {"obr": "m_emblem", "nazev": "Brave Emblem", "co": "7 124 · Hero Assist"}
  ],

  systemy: [
    {"nazev":"SS zbroj", "obr":"i_kolaz_vybava", "ikona":"i_warplate", "otazka":"sszbroj", "znamka":"ok", "stav":"Hotová, Lv.100", "tip":"Další stupeň Mythic +1 počká, chybí S zbroj v Ancient Legendary."},
    {"nazev":"Trident", "obr":"s_trident", "ikona":"x_krabice_zbran", "otazka":"trident", "znamka":"cil", "stav":"Chybí 1 S zbraň a 10 obyčejných Epic zbraní", "tip":"Sbírej obyčejné zbraně, Wish dej na Stalker Staff. Prismastone klíče počkají na Rebate."},
    {"nazev":"Empyrium", "obr":"s_empyrium", "ikona":"e_scepter", "otazka":"empyrium", "znamka":"cil", "stav":"Stardust Scepter ★0 nasazený, 7/30", "tip":"Na ★1 chybí 23 úlomků. Do druhého slotu míří Die of Destiny, 45/60."},
    {"nazev":"Hrdinové", "obr":"s_assist", "ikona":"h_wukong", "otazka":"hrdinove", "znamka":"ted", "stav":"30 z 32 · Wukong ★4, 32/120", "tip":"Dragon Girl máš na ★3. Další úlomky patří Wukongovi do Hero Assist."},
    {"nazev":"Draci (Dragon Magic)", "obr":"s_drak", "ikona":"x_dr_mistarion", "otazka":"draci", "znamka":"ted", "stav":"88 truhel otevřeno, Magmar a Shadex povýšení", "tip":"Pošli snímek draků, ať vím, co z truhel padlo. Další SS sochy zatím nespojuj."},
    {"nazev":"Mazlíčci", "obr":"s_pety", "ikona":"p_penguin", "otazka":"mazlicci", "znamka":"ted", "stav":"Unicorn 89 · Penguin King 79 · Capy 81", "tip":"Penguin King na 80. Pet truhly i Core drž pro trojici Capy, Unicorn a Penguin."},
    {"nazev":"Totemy", "obr":"s_totemy3", "ikona":"tt_jewel", "otazka":"totemy", "znamka":"ted", "stav":"Tři žluté na +4", "tip":"Hotovo. Krabice počkají na pátou a šestou pozici."},
    {"nazev":"Drahokamy", "obr":"s_jewel_levely", "ikona":"x_g47", "otazka":"drahokamy", "znamka":"ted", "stav":"5 kusů z 9 má součet 28+", "tip":"Přeskládáním zvedneš Ring 1 i Bracelet na 28. Nejdřív všechno vyfoť."},
    {"nazev":"Runy", "obr":"s_runy", "ikona":"r_power", "otazka":"runy", "znamka":"ted", "stav":"1 458 run · všech pět na Lv.13", "tip":"Teď Power na 900 a Courage na 800 pokusů. Stojí to 500 Runes, zbylých 958 nech na Rune Lv.15."},
    {"nazev":"Sigily", "obr":"s_sigil", "ikona":"c_sigil", "otazka":"systemy", "znamka":"ted", "stav":"Faith 36 · 12 sigilů čeká na Vision Stone", "tip":"Bouncy Wall na ★3 po koupi Pirate Ship za 700. Vision Stone nech na Toxic Strike."},
    {"nazev":"Relikvie", "obr":"s_relikvie", "ikona":"c_relic", "otazka":"systemy", "znamka":"ted", "stav":"Supreme 2/7 · Holy 13/43", "tip":"Tři hvězdy máš hotové. V Pirate Ship je Radiant relikvie na výběr."},
    {"nazev":"Křídla", "obr":"s_kridla", "ikona":"w_nocturne", "otazka":"systemy", "znamka":"ok", "stav":"Nocturne Lv.70/120 · ★0", "tip":"Na Lv.71 chybí 132 Winged Breath."},
    {"nazev":"Outfity a skiny", "obr":"s_outfit", "ikona":"x_kupon_dazzling", "otazka":"kupony", "znamka":"ted", "stav":"Kupony 94 / 22 / 8", "tip":"Urasil – Royal Knight za 55 fialových. Dazzling jen na Golden Eyes."},
    {"nazev":"Equipment Altar", "obr":"s_equip_altar", "ikona":"o_equip", "otazka":"oltare", "znamka":"ok", "stav":"56/60 · Bloodthirst Stone 259/350", "tip":"Kameny přijdou samy. Nech na něj 400 svitků zbroje."},
    {"nazev":"Hero Altar", "obr":"s_hero_altar", "ikona":"o_hero", "otazka":"oltare", "znamka":"ok", "stav":"60/60", "tip":"Nechat."},
    {"nazev":"Talenty", "obr":"s_talenty", "ikona":"x_talent", "znamka":"ok", "stav":"191 upgradů · další na levelu 111", "tip":"Nech na ně 45 mil. zlata."}
  ],

  smer: [
    "Cíl je Wukong se čtyřmi SS kusy a draci Shadex, Swordian a jeden SS. Celý plán je v záložce Cíl.",
    "Raidara's Empyrium Power nekupuj, úlomky z ní nechceš. Z Pirate Ship ber balíčky za 200 a 700 Stellarite, 3 500 nech na příští Growth Fund.",
    "Prismastone, Pet, Relic, Manor i Sigil klíče počkají na akci, která něco vrátí.",
    "Trident teď brzdí obyčejné zbraně. Sbírej je v Quick Raidu Normal 94, po dohrání v Normal 101, ve Wish a v Expedition. Žádnou nerozebírej.",
    "Kapitoly: do 2. 1. přes N97 až na N100-40 a hned za ní N101, potom H63 a i12.",
    "Level 111: Hero Duo, Expedition a denní eventy, zbytek energie do Quick Raidu Normal 94. Dá XP i zbraně a náramky; Normal 96 má XP jen o 1 % víc.",
    "Zlato: 45 mil. nech ležet na level 111."
  ],

  poradnaUvod: 'Odpovědi z tvého Gemini Notebooku. Stručně je zkrácená verze zkontrolovaná proti tvému účtu a wiki, Celá odpověď je původní text. Obrázky zvětšíš klepnutím.',
  // Skilly v běhu (12. 12. 2026): id → [název, jistota názvu ('' potvrzený | 'o' ověřit | 'p' jen český popis), efekt, proč]; ikona archero/sk_<id>.jpg
  // Obrázky k názvům v celé odpovědi notebooku (kromě skillů výše, ty se berou z názvu)
  ikony: {
    "Starrite": "x_dr_starrite",
    "Stormra": "x_dr_stormra",
    "Glacion": "x_dr_glacion",
    "Infernox": "x_dr_infernox",
    "Jadeon": "x_dr_jadeon",
    "Noxion": "x_dr_noxion",
    "Dominus": "x_dr_dominus",
    "Mistarion": "x_dr_mistarion",
    "Warsignet": "x_ss_warsignet",
    "Warbracer": "x_ss_warbracer",
    "Expedition Locket": "x_lk_expedition","Vision Stone": "x_vision", "Pet Snack": "x_snack", "Oracle Chapter": "x_oracle", "Radiant Relic Choice Giftbox": "x_box_radiant", "Winged Breath": "st_pero", "Glittersand": "st_pisek", "Dragon Chest keys": "x_key_dragon", "Dragon Chest key": "x_key_dragon", "Dragon Chest": "x_key_dragon", "Prismastone Chest keys": "x_key_prisma", "Prismastone Chest key": "x_key_prisma", "Prismastone Chest": "x_key_prisma", "Relic Chest keys": "x_key_relic", "Relic Chest key": "x_key_relic", "Relic Chest": "x_key_relic", "Mysterious Mage": "x_mage", "Shadex": "x_dr_shadex", "Magmar": "x_dr_magmar", "Geogon": "x_dr_geogon", "Necrogon": "x_dr_necrogon", "Swordian": "x_dr_swordian", "Voideon": "x_dr_voideon", "Auspicious Mistarion": "x_dr_mistarion", "Thorny Snake": "x_m_snake", "Thorny Snake Egg": "x_m_snake", "4× Thorny Snake Egg": "x_m_snake", "Fire Demon": "x_m_firedemon", "Scarlet Mage": "x_m_scarlet", "Flame Ghost": "x_m_flameghost", "Ice Mage": "x_m_icemage", "Fallen Bat": "x_m_fallenbat", "Skull Wizard": "x_m_skull", "Onir": "x_h_onir", "Evolution Chips": "x_g58", "Evolution Chip": "x_g58", "Random Hero Shards": "x_g57", "Random Hero Shards ×5": "x_g57", "Gems ×10": "x_g11", "Judgment Wings": "x_g15", "Nocturne Wings": "x_g16", "Empyrean Unicorn": "p_unicorn", "Goldwish Cudgel": "x_g39", "Pet Awakening Core": "x_g35", "Random S": "x_g21", "Random Lv.5 Jewel": "x_g48", "Random Lv. 5 Jewel": "x_g48", "Random Lv. 8 Jewel": "x_g46", "Random Lv.8 Jewel": "x_g46", "Lv. 8 Jewel": "x_g46", "Lv.6 Jewel": "x_g47", "Lv. 6": "x_g47", "Random SS Dragon Statue": "x_g51", "Demon King Spearshield": "x_g23", "Celestial Might": "i_might", "Strike": "sk_strike", "Star": "sk_star", "Circle": "sk_circle", "Sword": "sk_sword", "Meteor": "sk_meteor", "Spirit Freeze": "sk_sp_freeze", "One-Eyed Bat": "sk_bat", "Plus": "sk_atkplus", "Spirit Multi-shot / Front Arrow / Bolt": "sk_sp_multi", "Spirit - Multishot / Front Arrow / Bolt": "sk_sp_multi", "Attack/Crit/HP/Speed Plus": "sk_critplus", "Wukong: točení holí (od Lv. 70)": "sk_wukong_hul", "Wukong: opičky (★5)": "sk_opicky", "Wukong: proměna (★5)": "sk_promena", "posílení blesku (Celestial Might)": "sk_lightning", "létající kladiva (Celestial Might)": "sk_hammer", "volné přepínání forem (Celestial Might)": "sk_thunder", "aura s léčením za zabití": "sk_halo", "boty (rychlost + úhyb)": "sk_boots", "6 seker po zabití": "sk_axe_death", "točící se sekery": "sk_axe_whirl", "házené sekery při útoku": "sk_axe_hurl", "výbušné šípy po nabití": "sk_explo", "10 s síly na začátku místnosti": "sk_price", "posílení summonů": "sk_sumup", "CM": "sk_critmaster", "AB": "sk_attack", "Polar Penguin King": "x_g36", "Evernight Lamp": "x_g17", "Ethereal Echo": "x_g18", "Void Fragment": "x_void_fragment", "Weapon Modstone": "x_modstone", "X'mas Sleigh": "x_sleigh", "Dazzling Coupon": "x_kupon_dazzling", "Giant's Contract": "x_giants_contract", "Thunderfrost Wings": "x_dr_thunderfrost", "Viridax": "x_dr_viridax", "Heavenly Havoc": "sk_wukong_hul", "72 Forms": "sk_promena", "Monkey Mirage": "sk_opicky", "Thunder 'n Lightning": "sk_lightning", "Infinity Hammers": "sk_hammer", "Thunderbolt Strike": "sk_thunder", "Enhanced Summon": "sk_sumup", "Radiant Globe": "e_globe"},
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
    a_cryo: ["Cryocharge", "", "ledová vlna zmrazí nepřátele kolem tebe", "Nepotřebuje k tomu žádný další skill. Máš 22/30 úlomků, takže ji odemkneš nejdřív."],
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
    "cil24",
    "kontrola24"
   ],
   "plnaPozn": "První text je cíl účtu podle notebooku. Druhý je kontrola staršího plánu z 24. 12. dopoledne a radí otevřít Prismastone klíče hned a jít na práh 70 000. Ani jedno neplatí.",
   "otazka": "Co dělat v jakém pořadí do 4. ledna?",
   "kratce": "Teď hlavně level 111, Pirate Ship do neděle a v Normal do 2. 1. až na N100-40. Draky, relikvie, totemy i Refine už máš hotové. Ostatní klíče a SS sochy nech být. Kam to celé míří, je v záložce Cíl.",
   "obrazky": [],
   "zdroj": "Zdroj: tvoje video 24. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook a Astra. (?) = ověřit ve hře.",
   "bloky": [
    {
     "nadpis": "Co končí a kdy"
    },
    {
     "tab": [
      [
       "Kdy",
       "Co",
       "Co stihnout"
      ],
      [
       "ne 27. 12. 17:00",
       "Pirate Ship",
       "balíček za 200 každý den, za 700 dvakrát"
      ],
      [
       "ne 27. 12. 17:00",
       "Clan Shop, Pet Shop, Estate Shop, Monster Arena",
       "Dazzling Coupon, 2 Manor klíče, 10× plánky do Estate, 2× Fiery Frog"
      ],
      [
       "po 28. 12. 17:00",
       "první týden Champions' Christmas, Soulstone Shop",
       "900 XP, máš 675"
      ],
      [
       "út 29. 12. 17:00",
       "Lucky Ball",
       "dohrát všechny hody; obchod běží do 30. 12."
      ],
      [
       "so 2. 1. 17:00",
       "Golden Bell, Hero Defense, Login Rewards, zvýšená šance na draky",
       "v Normal dojít na N100-40, v Hero Defense 40 000 až 50 000 bodů, všechny odměny vybrat ručně"
      ],
      [
       "po 4. 1. 17:00",
       "passy sezony 191",
       "dohrát a dát Receive All"
      ]
     ]
    },
    {
     "pozor": "Jediná výjimka z 17:00: vánoční úkol na spotřebovanou energii (Champions' Christmas) se nuluje o půlnoci."
    },
    {
     "nadpis": "Teď, v tomhle pořadí"
    },
    {
     "cislovat": true,
     "karty": [
      {
       "o": "s_ship_ik",
       "n": "Pirate Ship",
       "s": "200 denně a dvakrát 700 Stellarite",
       "t": "Do neděle 27. 12. 17:00. Ostatní balíčky ne.",
       "z": "ted"
      },
      {
       "o": "p_penguin",
       "n": "Polar Penguin King na 80",
       "s": "Damage to Mobs +5 %",
       "t": "600 Pet Snack a 500 000 zlata.",
       "z": "ted"
      },
      {
       "o": "x_g47",
       "n": "Přeskládat drahokamy",
       "s": "Ring 1 a Bracelet na stupeň 28",
       "t": "Zdarma. Nejdřív všechno vyfoť.",
       "z": "ted"
      },
      {
       "o": "st_tL",
       "n": "Normal 97 a dál k N100-40",
       "s": "do 2. 1., dokud běží Golden Bell",
       "t": "Nejtěžší jsou N99 a N100. Za N100-40 je pátý totem, potom krátká N101 s třetinovými HP.",
       "z": "ted"
      },
      {
       "o": "x_krabice_zbran",
       "n": "Klepnout na fialovou krabici S v Lucky Ball",
       "s": "nic nekupovat",
       "t": "Pošli mi snímek, co si z ní jde vybrat.",
       "z": "ted"
      }
     ]
    },
    "Další kroky jsou v záložce Co teď, můžeš je tam odškrtávat.",
    {
     "nadpis": "Každý den"
    },
    [
     "160 energie: stačí jedno dokoupení za 60 gemů. Druhé za 80 jen tehdy, když ti ještě zbývají raidy.",
     "Hero Defense 2× a k tomu, co ten den běží: v úterý, čtvrtek a sobotu Hero Duo (3 hry), v pondělí, středu a pátek Ancient Maze i s druhým vstupem, v neděli oboje.",
     "Zbytek energie do Quick Raidu Normal 94. Po dohrání N101 přepni na ni.",
     "Expedition, co nejvíc pater. Energii nestojí, dá hodně XP a v Normal od patra 1 426 i výbavu na Trident."
    ],
    {
     "nadpis": "Čtyři věci nedělej"
    },
    {
     "karty": [
      {
       "o": "x_dr_magmar",
       "n": "Nespojuj SS sochy",
       "s": "do 4. 1.",
       "t": "Dvě jsi dal do Magmara. Další nech, dokud neuvidím, co z truhel padlo.",
       "z": "ne"
      },
      {
       "o": "x_key_prisma",
       "n": "Neotvírej Prismastone klíče",
       "s": "čekají na Rebate",
       "t": "Ani krabici zbraně.",
       "z": "ne"
      },
      {
       "o": "c_pet",
       "n": "Neotvírej Pet truhly",
       "s": "čekají na Carnival",
       "t": "Zvýšená šance je u nich pořád.",
       "z": "ne"
      },
      {
       "o": "k_kolaz_batoh",
       "n": "Nerozebírej zbraně a S kusy",
       "s": "patří do cíle",
       "t": "Ani na oltář nebo do Refine. Fuse All nepoužívej.",
       "z": "ne"
      }
     ]
    },
    {
     "nadpis": "Potom"
    },
    {
     "tab": [
      [
       "Kdy",
       "Cíl",
       "Co chybí"
      ],
      [
       "začátek ledna",
       "level 111: talenty a 10 500 gemů z Growth Fundu",
       "71 % úrovně, vyjde to asi na 5. až 7. 1.; nech si 45 mil. zlata"
      ],
      [
       "leden",
       "Wukong v Hero Assist na Lv.30",
       "28 úlomků Wukonga a 12 fialových Trialstone"
      ],
      [
       "potom",
       "Dragon Girl v Hero Assist na Lv.20 (všem Attack +260)",
       "40 úlomků a 20 fialových Trialstone"
      ],
      [
       "únor až březen",
       "Trident",
       "1 S zbraň a 10 obyčejných Epic zbraní"
      ]
     ]
    },
    {
     "nadpis": "Co mi poslat jako snímek"
    },
    "Draky po otevřených truhlách, patro v Expedition, kalendář akcí a detail SS zbroje. Celý seznam je v záložce Co teď.",
    {
     "odkaz": [
      [
       "tab:cil",
       "Cíl účtu"
      ],
      [
       "ship",
       "Pirate Ship"
      ],
      [
       "draci",
       "Draci"
      ],
      [
       "klice",
       "Klíče a krabice"
      ],
      [
       "farmeni",
       "Farmení"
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
   "kratce": "Stojíš na Normal 97. Do Quick Raidu dávej Normal 94, po dohrání Normal 101. Seznam níž jde v Normal až po 120: výbava, XP, suroviny, vejce s Crit Damage, gemy za první průchod a jak silné jsou příšery proti tomu, co už máš hotové.",
   "plna": [
    "stage"
   ],
   "plnaPozn": "Celá odpověď je ze 13. 12. a počítá s N88 a H62. Neplatí v ní Magestone v Infernu (správně i10 Defense, i11 Attack, i12 Balanced a dál dokola), všechny vlny v jedné místnosti mají N80, N85 a N95.",
   "bloky": [
    {
     "nadpis": "Kde jsi a co tě čeká"
    },
    {
     "karty": [
      {
       "o": "st_tL",
       "n": "Normal 97",
       "s": "50 místností · do 2. 1.",
       "t": "Potom N98 (10 bossů), N99 (30) a N100 (40). Za N100-40 se otevře pátý totem, za N120-20 šestý.",
       "z": "ted"
      },
      {
       "o": "st_k",
       "n": "Hero 63 · 5/10",
       "s": "10 vln, 26 bossů · stav z 21. 12.",
       "t": "Až po 2. 1. Andělé jsou jen v místnostech 4 a 9. Potom H64 (50 místností), H65 (20) a krátká H67 (10 bossů), dobrá na farmení.",
       "z": "cil"
      },
      {
       "o": "st_pisek",
       "n": "Inferno 12 · 20/30",
       "s": "30 místností, pasti",
       "t": "Až po 2. 1. Za zbylých 10 místností je 200 gemů, 4 Relic klíče, 10 Radiant Relic Sourcestone a 5 úlomků Judgment Wings. i13 je potom stěna: 50 místností a jewely se tam počítají dvakrát.",
       "z": "cil"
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
     "nadpis": "Co padá v každém Quick Raidu stejně"
    },
    "V Normal kolem N94 až N101 je to vždycky 17 až 26 Sapphire, 1 Rune, 11 až 17 Evolution Chip, 10 až 15 Starlight Stone, 2 jewely Lv.1, 15 až 19 Pet Snack, 18 až 22 Book of Visions a pár Dew, Gold Leaf a Outfit Essence. Kvůli nim kapitolu nevybírej. Liší se výbava, XP, vejce a trochu peří a písek.",
    {
     "nadpis": "Všechny kapitoly kolem tebe"
    },
    "Klepni na kus výbavy nebo na příšeru a zůstanou jen kapitoly, kde padá. Vejce jsou podle Monster Book, který režimy nerozlišuje. V Infernu padají podle wiki mnohem hůř.",
    {
     "stage": true
    },
    {
     "pozor": "Čísla platí pro jeden Quick Raid. Ruční běh dá podle notebooku víc surovin (Quick Raid asi 60 %). XP, peří a písek od N92 výš jsou z dat hry na DQ, zvednuté o 25 % jako u nižších kapitol (?)."
    },
    {
     "odkaz": [
      [
       "farmeni",
       "Co z toho farmit denně"
      ],
      [
       "posun",
       "Kam se zkusit dostat"
      ],
      [
       "petpark",
       "Šance na vejce"
      ]
     ]
    }
   ],
   "zdroj": "Tabulky archero.wiki a Archero Wiki by DQ (data hry 8.5.0), postup podle tebe 25. 12. 2026."
  },
  {
   "id": "posun",
   "skupina": "Kapitoly a farmení",
   "ikona": "sk_life",
   "nazev": "Kam se zkusit dostat",
   "znamka": "ted",
   "otazka": "Stojím na N97, H63 5/10 a i12 20/30. Kam se zkusit dostat a co cestou změnit?",
   "kratce": "Miř na Normal 100, místnost 40, a to do 2. 1., dokud Golden Bell ubírá příšerám v Normal 17 % útoku i HP. Otevře pátý totem. Hned za ní je krátká Normal 101 s třetinovými HP a lepším raidem na Trident. Nejtěžší jsou N99 a N100. N101 až N107 mají HP pod tvojí hotovou N95, útok ale roste až na 139 %.",
   "plna": [
    "uniklo21",
    "posun"
   ],
   "plnaPozn": "První text je z 21. 12. (N93), druhý ze 13. 12. (N88). Pořadí kapitol v nich už neplatí.",
   "bloky": [
    {
     "nadpis": "V jakém pořadí"
    },
    {
     "cislovat": true,
     "karty": [
      {
       "o": "st_tL",
       "n": "Normal 97 a 98",
       "s": "50 místností a 10 bossů",
       "t": "Podobně silné jako N95, kterou máš hotovou. V N97 příšery ignorují 30 % odolnosti proti střelám.",
       "z": "ted"
      },
      {
       "o": "tt_dragon",
       "n": "Normal 99 a 100",
       "s": "30 a 40 místností · do 2. 1.",
       "t": "Tady je stěna: N100 má dvojnásobné HP i útok proti N95. Za N100-40 je pátý totem, máš na něj připravenou krabici.",
       "z": "cil"
      },
      {
       "o": "st_w",
       "n": "Normal 101",
       "s": "10 bossů · 300 gemů",
       "t": "HP jen třetina N95. Po dohrání sem přepni Quick Raid, padá v něm zbraň i náramek.",
       "z": "cil"
      },
      {
       "o": "x_g29",
       "n": "Normal 102 až 107",
       "s": "200 až 300 gemů za každou",
       "t": "HP pod N95, útok ale pomalu roste. Jdi, dokud to jde samo. Dohromady s N101 je to 1 900 gemů.",
       "z": "cil"
      },
      {
       "o": "st_k",
       "n": "Hero 63",
       "s": "5/10 (stav z 21. 12.) · po 2. 1.",
       "t": "Golden Bell v Hero nepomáhá.",
       "z": "cil"
      },
      {
       "o": "st_pisek",
       "n": "Inferno 12",
       "s": "20/30 · po 2. 1.",
       "t": "Místo Dragon's Ring zkus Bull Ring z batohu. U ďábla ber Through the Wall, projdeš pastmi. Hru během Inferna nevypínej.",
       "z": "cil"
      }
     ]
    },
    {
     "nadpis": "Jak těžké jsou kapitoly dál"
    },
    {
     "silaKapitol": true
    },
    "Je to síla příšer na posledním patře podle dat hry. Podle poznámek k verzím letos vývojáři obtížnost Normal po kapitole 100 snížili a pak ještě jednou ubrali příšerám útok. Jak ti to půjde, ukáže až pokus. Další velký milník je N120-20 se šestým totemem, tam už mají příšery trojnásobný útok.",
    {
     "nadpis": "Síla, která ti leží na účtu"
    },
    {
     "karty": [
      {
       "o": "p_penguin",
       "n": "Polar Penguin King 79 → 80",
       "s": "600 Pet Snack · 500 000 zlata",
       "t": "Damage to Mobs +5 % všem hrdinům.",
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
       "o": "sk_bouncy",
       "n": "Bouncy Wall na ★3",
       "s": "15 Oracle Chapter, máš 7",
       "t": "100 jich je v balíčku Pirate Ship za 700.",
       "z": "ted"
      }
     ]
    },
    {
     "nadpis": "Na co si dát pozor"
    },
    [
     "Magii Shadexe (nebo štít Geogona, když je nasazený on) střídej s nesmrtelností Frothy Capy, ať se kryjí za sebou.",
     "Odolnost proti střelám nestačí. Příšery v N95 z ní ignorují pětinu, v N97 už 30 %. Spoléhej na rychlé zabití, nezranitelnost a srdce.",
     "Bonus Golden Bell platí jen v Normal, v Infernu ho video neukázalo (?)."
    ],
    {
     "rada": [
      "ricochet",
      "aspd",
      "multishot",
      "invincible"
     ],
     "text": "Ber Ricochet, Attack Speed, Multishot a nezranitelnost."
    },
    {
     "nadpis": "Expedition"
    },
    "Normal i Hero máš otevřené až do patra 1520 a energii to nestojí. Celé to dá asi 60 mil. XP, to jsou skoro dva dny k levelu 111. V Normal leží na patrech 1426 až 1520 pět Perfect Epic a pět Epic kusů náhodné výbavy, na Hero patrech 10 Dragon klíčů, 110 úlomků hrdinů a 2 600 Evolution Chip.",
    {
     "pozor": "Poslední patra, která znám, jsou z 13. 12.: Normal 1425 a Hero 1410. Pošli mi snímek, odhad levelu 111 na tom stojí."
    },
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
   "zdroj": "Tvoje zpráva z 25. 12. a video 24. 12. 2026, Archero Wiki by DQ (síla příšer, data hry 8.5.0), poznámky k verzím v App Store, archero.wiki, Gemini Notebook a Astra. (?) = ověřit ve hře.",
   "obrazky": [
    {
     "obr": "s_expedition",
     "popis": "Tlačítko Expedition ve tvém videu z 24. 12.",
     "kde": "World → vpravo od Play"
    }
   ]
  },
  {
   "id": "farmeni",
   "skupina": "Kapitoly a farmení",
   "ikona": "x_g58",
   "nazev": "Farmení",
   "znamka": "ted",
   "plna": true,
   "plnaPozn": "Odpověď je z 8. 12. pro N83 / H58 / i10. Dvě věci v ní neplatí: i9 dává Balanced a i10 Defense Magestone, a peří i Glittersand padají také v Normal.",
   "otazka": "Kam dávat energii, aby to pomáhalo cíli?",
   "kratce": "Do Quick Raidu teď dávej Normal 94, ne Normal 87. Dá o 5 % víc XP, stejnou zbraň a náramek a nově vím, že v něm padají i vejce s Crit Damage. Až dohraješ Normal 101, přepni na ni. Normal 97 do raidu nedávej, místo náramku má spirit. Level 111 vyjde asi na 5. až 7. ledna.",
   "obrazky": [],
   "zdroj": "Zdroj: tvoje video 24. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook a Astra. (?) = ověřit ve hře.",
   "bloky": [
    {
     "nadpis": "Level 111 a výbava na Trident: pořadí každý den"
    },
    {
     "karty": [
      {
       "o": "ev_duo",
       "n": "1. Hero Duo, 3 hry",
       "s": "asi 5 mil. XP zadarmo",
       "t": "Úterý, čtvrtek, sobota a neděle. Energii nestojí.",
       "z": "ted"
      },
      {
       "o": "ev_upclose",
       "n": "2. Up-close Dangers, Flying Bullets",
       "s": "290 000 a 328 000 XP za energii",
       "t": "Vždycky 2×, dají přes dvakrát víc než raid.",
       "z": "ted"
      },
      {
       "o": "ev_expedition",
       "n": "3. Expedition, co nejvíc pater",
       "s": "do patra 1520 asi 60 mil. XP zadarmo",
       "t": "To jsou skoro dva dny. Cestou leží výbava na Trident.",
       "z": "ted"
      },
      {
       "o": "x_g58",
       "n": "4. Quick Raid Normal 94",
       "s": "123 000 XP za energii",
       "t": "Všechna zbylá energie. N96 dá XP jen o 1 % víc, ale bez zbraní. Po dohrání N101 raidi tu.",
       "z": "ted"
      },
      {
       "o": "st_tL",
       "n": "5. Normal 97 a dál ručně",
       "s": "asi o dvě třetiny víc XP než raid",
       "t": "Když dojdou raidy nebo máš čas. Quick Raid dává jen asi 60 % odměn běžné hry.",
       "z": "ted"
      }
     ]
    },
    {
     "nadpis": "Kdy to vyjde"
    },
    {
     "tab": [
      [
       "Zbytek energie do",
       "S celou Expedition",
       "Bez ní"
      ],
      [
       "Normal 87 až 101",
       "5. až 7. ledna",
       "8. až 10. ledna"
      ],
      [
       "Hero 27 (vejce)",
       "11. až 12. ledna",
       "16. až 17. ledna"
      ],
      [
       "Hero 60",
       "6. až 7. ledna",
       "10. až 11. ledna"
      ],
      [
       "Inferno 11",
       "15. ledna",
       "19. až 20. ledna"
      ]
     ]
    },
    [
     "Počítá se s jedním až dvěma dokoupeními energie denně. Do levelu 111 zbývá asi 320 mil. XP (29 %, 24. 12. večer).",
     "Dvě další dokoupení denně zkrátí čekání jen asi o den, proto víc než 60 a 80 gemů nedávej.",
     "Na levelu 111 čeká 10 500 gemů z Growth Fundu a dva talenty. Nech na ně 45 mil. zlata. Samotný level sílu skoro nepřidá."
    ],
    {
     "nadpis": "Co běží který den"
    },
    {
     "tab": [
      [
       "Den",
       "Co odjet"
      ],
      [
       "Út, Čt, So a Ne",
       "Hero Duo 3× (energii nestojí), Flying Bullets 2×, Mystery Mine 2×"
      ],
      [
       "Po, St, Pá a Ne",
       "Up-close Dangers 2×, Ancient Maze, Evil Dungeon, Infinite Challenge"
      ],
      [
       "každý den",
       "klanový event Monster Treasure; do 2. 1. Hero Defense 2×"
      ]
     ]
    },
    {
     "nadpis": "Zbytek energie do Quick Raidu"
    },
    {
     "karty": [
      {
       "o": "st_w",
       "n": "Normal 94",
       "s": "teď · asi 617 000 XP",
       "t": "Zbraň na Trident a náramek na Warbracer. K tomu vejce Scarlet Mage, Skull Wizard a Fallen Bat.",
       "z": "ted"
      },
      {
       "o": "st_n",
       "n": "Normal 101",
       "s": "až ji dohraješ · asi 650 000 XP",
       "t": "Zase zbraň a náramek, o 5 % víc XP. Vejce s Crit Damage v ní nejsou, čekej je z náhodných. Další stejná je N108.",
       "z": "cil"
      },
      {
       "o": "st_s",
       "n": "Normal 97",
       "s": "ne · asi 629 000 XP",
       "t": "XP jen o 2 % víc než N94 a místo náramku dává spirit. Ty máš hotové, náramky na Warbracer chybí.",
       "z": "ne"
      },
      {
       "o": "st_w",
       "n": "Hero 60",
       "s": "po levelu 111",
       "t": "Zbraň a náramek, navíc Defense Magestone a Bloodthirst Stone na oltář.",
       "z": "mozna"
      },
      {
       "o": "st_w",
       "n": "Inferno 11",
       "s": "zbraň a spirit · jen na zkoušku",
       "t": "Může dát i modré zbraně, XP má ale čtvrtinové.",
       "z": "mozna"
      }
     ]
    },
    {
     "nadpis": "Zkouška po levelu 111"
    },
    [
     "Odjeď 10× Hero 60 a 10× Inferno 11 a zapiš si zbraně podle barvy.",
     "Padne-li v Infernu 11 aspoň jedna modrá zbraň na pět raidů, jezdi zbraně tam. Jinak zůstaň u Hero 60 a Normal 94 nebo 101.",
     "Na 10 Epic zbraní počítej jeden až dva týdny."
    ],
    {
     "nadpis": "Když potřebuješ něco jiného"
    },
    {
     "tab": [
      [
       "Chci",
       "Kam"
      ],
      [
       "co nejrychleji level 111",
       "Normal 96 dá o 1 % víc XP než 94, ale prsten a knihu; po dohrání Normal 101"
      ],
      [
       "zbroje na Warplate",
       "Hero 61, 57 nebo 54"
      ],
      [
       "Attack Magestone",
       "Inferno 11 a 8, Hero 61 a 58"
      ],
      [
       "Defense Magestone",
       "Hero 60, 57 a 54"
      ],
      [
       "Winged Breath a Glittersand",
       "nejvyšší hotová, od N94 dál je rozdíl malý"
      ],
      [
       "vejce s Crit Damage",
       "Normal 90 nebo 94, jen na Fire Demona Normal 88"
      ]
     ]
    },
    {
     "nadpis": "Kolik energie"
    },
    [
     "Zdarma máš asi 156 denně. První dokoupení (60 gemů) dělej každý den. Druhé (80 gemů) hlavně v pondělí, středu, pátek a neděli, v ostatní dny ti dřív dojdou raidy.",
     "Než dokoupíš, podívej se, kolik Quick Raidů ti ještě zbývá. Od 27. 12. jich po konci Value Sub bude o tři méně a po 4. 1. bez nového passu asi o deset (?).",
     "Wish (Shop → Chests → Wishes) nastavíš jen na jednu zbraň. Dej tam Stalker Staff místo Bone Warriora, do Epic mu chybí nejméně.",
     "Zbraně nerozebírej ani nedávej do Refine, slučuj je po třech."
    ],
    {
     "odkaz": [
      [
       "xp",
       "Jak získat víc XP"
      ],
      [
       "stage",
       "Celý přehled kapitol"
      ],
      [
       "petpark",
       "Šance na vejce"
      ],
      [
       "trident",
       "Trident"
      ],
      [
       "rutina",
       "Denní rutina"
      ]
     ]
    }
   ]
  },
  {
   "id": "xp",
   "skupina": "Kapitoly a farmení",
   "ikona": "x_talent",
   "nazev": "Jak získat víc XP",
   "znamka": "ok",
   "plna": [
    "xp24"
   ],
   "plnaPozn": "Kde se notebook liší, platí tabulky wiki v téhle kartě.",
   "otazka": "Existuje výbava, která přidá XP při Quick Raidu?",
   "kratce": "Ne. Převlékat se kvůli Quick Raidu nemá smysl. „Battle XP Gain“ zrychluje jen level uvnitř kapitoly, ne level účtu. Nejvíc XP dají denní eventy.",
   "obrazky": [],
   "zdroj": "Zdroj: tvoje video 24. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook a Astra. (?) = ověřit ve hře. XP z eventů je z tabulky hráče z roku 2023, u tebe se může lišit.",
   "bloky": [
    {
     "nadpis": "Co XP z Quick Raidu opravdu zvedá"
    },
    {
     "karty": [
      {
       "o": "s_lifetime",
       "n": "Permanent Privilege Card",
       "s": "+25 %",
       "t": "Máš ji, počítá se sama.",
       "z": "ok"
      },
      {
       "o": "h_taranis",
       "n": "Taranis, Bobo a Melinda",
       "s": "každý +15 % za první ☀",
       "t": "Stačí je vlastnit. Každému ale chybí přes 1 600 úlomků, takže je to cíl na roky.",
       "z": "nechat"
      },
      {
       "o": "c_relic",
       "n": "Relikvie Aegis Shield",
       "s": "+3 %, na maximu +20 %",
       "t": "Máš 5 z 60 úlomků. Kvůli XP se na ni nezaměřuj.",
       "z": "nechat"
      },
      {
       "o": "o_equip",
       "n": "Modlitba na Equipment Altar",
       "s": "náhodná, 6 hodin",
       "t": "Když padne bonus na XP, odjeď raidy hned po ní. Jestli na Quick Raid platí, zdroj výslovně nepíše (?).",
       "z": "mozna"
      }
     ]
    },
    {
     "nadpis": "Kde je XP nejlevnější"
    },
    {
     "tab": [
      [
       "Kde",
       "XP za 1 energii"
      ],
      [
       "Hero Duo, 3 hry",
       "energii nestojí, za den asi 5 milionů XP"
      ],
      [
       "Expedition do patra 1520",
       "energii nestojí, dohromady asi 60 milionů XP"
      ],
      [
       "Flying Bullets",
       "328 000"
      ],
      [
       "Up-close Dangers",
       "290 000"
      ],
      [
       "Monster Treasure (klan)",
       "170 000"
      ],
      [
       "Quick Raid Normal 101 a 94",
       "130 000 a 123 000"
      ],
      [
       "Quick Raid Hero 62 a 60",
       "105 000 a 103 000"
      ],
      [
       "Quick Raid Inferno 11",
       "31 000"
      ]
     ]
    },
    {
     "nadpis": "Kdy energii dokupovat ve velkém"
    },
    "Občas přijde akce Harvest Time (Crazy Challenges), kapitoly v ní stojí méně energie. To je ve hře nejbližší věc ke „XP boostu“. Kdy bude příště, se mi najít nepodařilo.",
    {
     "nadpis": "Jak jsi daleko"
    },
    {
     "tab": [
      [
       "Level",
       "Odhad při dnešním tempu"
      ],
      [
       "111",
       "5. až 7. ledna 2027, dá 10 500 gemů z Growth Fundu"
      ],
      [
       "112",
       "konec ledna 2027, dá další Growth Fund"
      ],
      [
       "120",
       "listopad 2027"
      ]
     ]
    },
    "Level sám dává málo síly. Do 111 ho hnát můžeš, Normal 94 dá zbraní na Trident stejně jako Hero 60.",
    {
     "odkaz": [
      [
       "farmeni",
       "Farmení"
      ],
      [
       "denni",
       "Denní eventy"
      ]
     ]
    }
   ]
  },
  {
   "id": "skilly",
   "skupina": "Kapitoly a farmení",
   "ikona": "sk_multishot",
   "nazev": "Skilly – tier list",
   "plna": true,
   "plnaPozn": "Text obsahuje čtyři odpovědi: tier list, jeho doplnění, Smart a skilly ze sigilů a kladiva. V doplnění notebook po mém upozornění opravil pořadí (Diagonal Arrows z S+ na S, Side Arrows z A na B, Wingman z C na B). Ve stručné verzi už je opravené pořadí.",
   "otazka": "Které skilly v běhu jsou nejlepší a jak vybírat?",
   "kratce": "Nejdřív víc zásahů (Multishot, Ricochet), potom Crit Master a Attack Boost zhruba 1 : 1, rychlost útoku stačí 1–2×. Seřazeno pro Wukonga s Celestial Might, postup N97 / H63 / i12.",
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
       "s": "Tier B · máš 22/30",
       "t": "Ledová vlna zmrazí nepřátele kolem tebe. Nepotřebuje k tomu žádný další skill. Máš 22/30 úlomků, takže ji odemkneš nejdřív.",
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
   "plnaPozn": "Celá odpověď je z 10. 12. Neplatí z ní Quick Raid (teď Normal 94), stav Equipment Altaru ani rozpočet gemů.",
   "otazka": "Co mám každý den odjet a udělat?",
   "kratce": "Klan → odměny a karty → modlitba → Hero Patrol → Estate a Monster Farm, potom denní režimy, Expedition a Quick Raidy. Den ve hře končí v 17:00. Do 2. 1. přidej jedno dokoupení energie a Hero Defense.",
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
       "Shop → Daily Pack, Privilege Card, VIP Sub, Value Sub",
       "Supply Pack, gemy z karet a předplatného, náhodný úlomek hrdiny; k tomu Login Rewards"
      ],
      [
       "4. Modlitba",
       "Talent → Altar → Pray",
       "jen ta zdarma, dočasný buff – modli se PŘED vybráním Hero Patrolu"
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
       "Denně do 2. 1.",
       "Hero Defense (2×)",
       "2× 5 energie",
       "cíl 40 000 až 50 000 bodů, hrdinové a postup jsou v kartě Hero Defense"
      ],
      [
       "Denně",
       "Hero Duel (až 10×)",
       "stůl za 10 gemů; za 30 a 60 ne. Energy Match bere 3 energie, ty nech na XP",
       "Honor Stones do Honor Shopu, týdenní úkoly"
      ],
      [
       "Po, St, Pá (+ Ne)",
       "Ancient Maze",
       "20 energie + 2. vstup 100 gemů – NIKDY nevynechat",
       "Soulstones (máš jen 8), úlomky hrdinů, Evolution Chip"
      ],
      [
       "Po, St, Pá (+ Ne)",
       "Up-close Dangers",
       "2× 10 energie; dokup 100 gemů vynech",
       "nejvíc XP, zlato, Brave Emblem, Dew, Gold Leaf"
      ],
      [
       "Po, St, Pá (+ Ne)",
       "Evil Dungeon",
       "10 energie; dokup 150 gemů ne",
       "Bloodthirst Stone na Equipment Altar (56/60, máš 259 z 350), runy"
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
       "XP, scrolly, výbava"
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
     "pozor": "Neděle = všechny eventy naráz. Herní den začíná v 17:00, takže páteční eventy běží už od čtvrtka 17:00."
    },
    {
     "nadpis": "Energie, Quick Raid, Expedition"
    },
    [
     "Energii dokup každý den jednou za 60 gemů. Podruhé za 80 jen tehdy, když ti ještě zbývají raidy.",
     "Quick Raid máš teď asi 26× denně (?), po konci Value Sub 27. 12. asi 23× a po konci sezony 4. 1. asi 13×. Přesný počet ukáže okno Quick Raid. Všechno do Normal 94, po dohrání do Normal 101.",
     "Expedition (0 energie): do levelu 111 co nejvíc pater. Před resetem měj pod 10 lahviček, jinak nedostaneš denní.",
     "Úlomky relikvií padají denně jen do ~65 kusů – potom už nic do resetu."
    ],
    {
     "nadpis": "Gemy za den do 2. 1."
    },
    [
     "Po, St, Pá a Ne nejvýš 240 (energie 140 + druhý vstup do Ancient Maze 100), Út, Čt a So 60.",
     "Dohromady nejvýš asi 1 440 do 2. 1. Placená modlitba (50 za kus) v tom není."
    ],
    {
     "nadpis": "Týdenní nákupy"
    },
    {
     "tab": [
      [
       "Do kdy",
       "Kde",
       "Co"
      ],
      [
       "ne 27. 12. 17:00",
       "Pirate Ship",
       "za 200 Stellarite každý den, za 700 dvakrát"
      ],
      [
       "ne 27. 12. 17:00",
       "Clan Shop",
       "Dazzling Coupon za 3 000 ze 14 883 bodů"
      ],
      [
       "ne 27. 12. 17:00",
       "Estate a Pet Shop",
       "2× Manor Key za 800 a 10× plánky za 2 000 mincí, 2× Fiery Frog za 30"
      ],
      [
       "ne 27. 12. 17:00",
       "Monster Arena",
       "ještě 2 souboje do truhly za 35"
      ],
      [
       "až po 28. 12. 17:00",
       "Soulstone Shop",
       "fialový Eternal Trialstone, 5 za 160"
      ]
     ]
    },
    {
     "nadpis": "Před resetem"
    },
    [
     "Reset je v 17:00 (v létě v 18:00). Jen úkol na energii v Champions' Christmas se nuluje o půlnoci.",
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
   "zdroj": "Tvoje video 24. 12. 2026, společný plán Claude, Gemini Notebook a Astra, archero.wiki. Dny a ceny eventů podle wiki, ve hře se můžou lišit."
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
       "v": "Do 10 zápasů, když vyhráváš",
       "en": "3 energie (Energy Match)",
       "vst": "10×",
       "dok": "10 gemů: ano, od 6 výher z 10; 30 a 60: ne",
       "pada": "Honor Stones i za prohru, trofeje do sezóny",
       "jak": "Do denního úkolu stačí 1 zápas. Postava, hrdina a skilly jsou v kartě Hero Duel."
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
   "id": "defense",
   "skupina": "Každý den a eventy",
   "ikona": "ev_defense",
   "nazev": "Hero Defense – hrdinové a postup (do 2. 1.)",
   "znamka": "ted",
   "otazka": "Jaké hrdiny dát do Hero Defense a jak postupovat?",
   "kratce": "Nasaď Taranis, Shingen, Helix a Rolla. Proti tvé sestavě je to jediná změna: Bonnie ven, Rolla dovnitř. V zápase měj co nejvíc hrdinů: přidávej (Add), dokud je to levnější než Enhance, a slučuj až při posledních dvou volných místech. Od Stage 7 zkus Wukonga místo Helixe. Reálný cíl je 40 000 až 50 000 bodů, ne jen nejbližší truhla za 11 000.",
   "obrazky": [
    {
     "obr": "s_defense_sestava",
     "popis": "Tvoje sestava z 24. 12.: Helix, Taranis, Shingen, Bonnie. Bonnie vyměň za Rollu, je v nabídce první vlevo.",
     "kde": "World → Events → Hero Defense → Pre-Battle Setup"
    },
    {
     "obr": "s_defense_truhly",
     "popis": "Truhly za body. 24. 12. dopoledne jsi měl 9 155 bodů.",
     "kde": "World → Events → Hero Defense → Event Rewards"
    }
   ],
   "zdroj": "Zdroj: archero.wiki (stránka eventu z 24. 12. 2026), rozbor hráče na Redditu ze záznamů hry (sám píše, že ho dělala AI a část je odhad) a tvoje video. Event je nový, měření je zatím málo. (?) = ověřit ve hře.",
   "bloky": [
    {
     "nadpis": "Koho nasadit"
    },
    {
     "karty": [
      {
       "o": "hdf_taranis",
       "n": "Taranis ★4",
       "s": "základ 32,7 poškození za sekundu",
       "t": "Nejjistější volba. Kolem něj stav zbytek.",
       "z": "ano"
      },
      {
       "o": "hdf_shingen",
       "n": "Shingen ★3",
       "s": "zhruba jako Taranis",
       "t": "Blesky zasahují nepřátele po celé obrazovce, takže útočí i zdálky.",
       "z": "ano"
      },
      {
       "o": "hdf_helix",
       "n": "Helix ★5",
       "s": "38,6, když trefí obě střely",
       "t": "Tvůj hrdina s nejvíc hvězdami. Za překážkami část střel mine.",
       "z": "ano"
      },
      {
       "o": "hdf_rolla",
       "n": "Rolla ★4",
       "s": "28,7, nově místo Bonnie",
       "t": "Střely si nepřítele samy najdou. Zpomaluje jeho útoky a občas shodí ledový meteor.",
       "z": "ano"
      }
     ]
    },
    "Čísla jsou změřená na modrém stupni bez vylepšení: Helix ★6, ostatní ★5. Hrdinové ti v boji chodí náhodně, takže jeden slabý ve čtveřici zkazí zhruba každé čtvrté přidání.",
    {
     "nadpis": "Koho nechat a na koho počkat"
    },
    {
     "karty": [
      {
       "o": "hdf_bonnie",
       "n": "Bonnie ★3",
       "s": "15,1",
       "t": "Asi poloviční poškození proti ostatním a krátký dosah.",
       "z": "ne"
      },
      {
       "o": "hdf_melinda",
       "n": "Melinda ★2",
       "s": "zhruba jako Helix",
       "t": "Šikmé šípy využije nejlíp blízko cesty. Máš ji ale jen na dvou hvězdách.",
       "z": "ne"
      },
      {
       "o": "hdf_wukong",
       "n": "Wukong ★4",
       "s": "od Stage 7",
       "t": "Zabitý nepřítel zraní ty kolem sebe. V úzké cestě to dává smysl, čísla ale zatím nikdo nemá. Zkus ho místo Helixe.",
       "z": "mozna"
      },
      {
       "o": "hdf_athena",
       "n": "Athena",
       "s": "od Stage 10",
       "t": "Ve Fortress Frontline měla silný útok a omráčení okolí. Nevlastníš ji, takže uvidíš, jestli ji hra pustí (?).",
       "z": "mozna"
      }
     ]
    },
    "Level hrdinů ani výbava se nejspíš nepočítají a hvězdy přidají jen trochu. Kvůli tomuhle eventu nic nevylepšuj.",
    {
     "nadpis": "Jak hrát jeden zápas"
    },
    [
     "Na začátku jen přidávej hrdiny (Add). Cena jde 10, 20, 30, 45, 60, 80, 100 a pak vždy o 20 nahoru až na 500 (?).",
     "Jakmile stojí vylepšení (Enhance) míň než další hrdina, je lepší koupit ho. Stojí 100, 200, 400, 600 (?).",
     "Slučuj, až když zbývá jedno nebo dvě volná místa. Útok roste podle stupně 1,7×, 2× a 1,47×, takže z osmi základních hrdinů vznikne jeden asi pětkrát silnější. Dokud je kam stavět, je lepší mít jich víc.",
     "Po sloučení vyjde náhodný hrdina. Slučuj proto ty bez skillů a toho, který jich má nejvíc, nech být.",
     "Skilly dávej do jednoho hrdiny, nejlíp do Taranise nebo Shingena.",
     "Když je pole plné silných hrdinů, už jen vylepšuj."
    ],
    {
     "nadpis": "Kam je postavit"
    },
    [
     "Dopředu k cestě, ne ke krystalu. Co dojde až ke krystalu, už se špatně dohání.",
     "Taranis a Rolla k zatáčce nebo zúžení, kudy musí projít všichni.",
     "Helix tam, kde má před sebou rovný kus cesty bez překážek.",
     "Shingen na místo, které zbude. Jeho blesky berou celou obrazovku. Jak si povede na pozdějších mapách s překážkami, se zatím neví.",
     "Hrdiny přesuneš tažením. Hráči si stěžují, že to občas chytne až napotřetí."
    ],
    {
     "nadpis": "Které skilly brát"
    },
    {
     "karty": [
      {
       "o": "sk_attack",
       "n": "Attack Boost",
       "s": "útok +50 %",
       "t": "V tomhle režimu víc než v kapitolách.",
       "z": "ano"
      },
      {
       "o": "sk_dark",
       "n": "Dark Touch",
       "s": "stačí jednou",
       "t": "Výbuch po zásahu bere okolí. Komukoli, podruhé už nepomůže.",
       "z": "ano"
      },
      {
       "o": "sk_headshot",
       "n": "Headshot",
       "s": "útok +20 %",
       "t": "Navíc občas zabije slabšího nepřítele hned.",
       "z": "ano"
      },
      {
       "o": "sk_ricochet",
       "n": "Ricochet",
       "s": "odraz na další",
       "t": "Dobré, když jdou nepřátelé ve skupině.",
       "z": "ano"
      }
     ]
    },
    "Dobrý je i delší dosah, přidá také 25 % útoku. Hodnoty skillů i ceny Add a Enhance jsou z příbuzného eventu Fortress Frontline. Ten má podle wiki téměř stejná pravidla, v Hero Defense je ale ještě nikdo nepotvrdil.",
    {
     "nadpis": "Kolik bodů z toho vyjde"
    },
    {
     "tab": [
      [
       "Nejvyšší Stage, kterou vyhráváš",
       "Body 2. 1.",
       "Kam dosáhneš"
      ],
      [
       "6",
       "asi 41 900",
       "40 000: 2 Prismastone klíče a úlomek S hrdiny"
      ],
      [
       "7",
       "asi 46 400",
       "45 000: 5× Legendary Sigil Sourcestone (?), 20 Soulfire Embers, Premium Coupon (?)"
      ],
      [
       "8",
       "asi 49 300",
       "do 50 000 chybí asi 700 bodů"
      ],
      [
       "9",
       "asi 56 200",
       "50 000: 300 gemů a 5 úlomků hrdinů"
      ],
      [
       "11",
       "asi 61 300",
       "60 000: 5 Void Fragment a Premium Coupon"
      ]
     ]
    },
    "Můj výpočet: 9 155 bodů a k tomu všech 18 zápasů od večera 24. 12. vyhraných, vždy na nejvyšší otevřené Stage do uvedeného stropu. S prohrami to bude míň. Body za Stage 7 a výš jsou i na wiki s otazníkem.",
    {
     "nadpis": "Jak vybírat Stage"
    },
    [
     "Každý den v 17:00 se otevře další: Stage 7 od 25. 12., 8 od 26. 12., 9 od 27. 12., 10 od 28. 12. (?)",
     "První pokus dne dej nejvyšší otevřené Stage. Když vyhraješ, druhý hraj tam taky.",
     "Když prohraješ, druhý pokus odehraj na té, kterou vyhráváš jistě. Sousední Stage se liší jen o 7 až 25 % bodů.",
     "Třetí pokus za 200 gemů nekupuj. Výjimka je poslední den, když ti do 50 000 chybí jediná výhra. Truhla vrátí 300 gemů."
    ],
    {
     "pozor": "V posledních vlnách aplikaci nezavírej. V příbuzném eventu zavření vrátí zápas na první vlnu a pád hry těsně po výhře znamená 0 bodů."
    }
   ]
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
   "plnaPozn": "První text je z 21. 12., před velkým nákupem: krabici zbraně i práh 50 000 už máš. Další dva jsou z 10. a 13. 12., počty gemů v nich neplatí.",
   "otazka": "Kolik gemů dávat do kterého eventu a co se vyplatí?",
   "kratce": "Do 2. 1. dávej gemy jen do energie (60 denně, nejvýš 140) a do druhého vstupu Ancient Maze. Jediná výjimka je poslední den Hero Defense: třetí pokus za 200, když ti jedna výhra chybí do 50 000 bodů. Stellarite jen do Pirate Ship za 200 a 700. Dragon truhly máš otevřené, ostatní klíče počkají na akci, která za ně něco vrátí.",
   "obrazky": [
    {
     "obr": "s_eventy",
     "popis": "Eventy ve hře.",
     "kde": "Events (terč vpravo dole)"
    }
   ],
   "bloky": [
    {
     "nadpis": "Co běží a do kdy (vždy v 17:00)"
    },
    {
     "tab": [
      [
       "Akce",
       "Do kdy",
       "Co udělat"
      ],
      [
       "Pirate Ship",
       "27. 12.",
       "balíček za 200 Stellarite každý den, za 700 dvakrát"
      ],
      [
       "Champions' Christmas",
       "28. 12.",
       "675 → 900 XP, k 160 energie stačí jedno dokoupení denně"
      ],
      [
       "Lucky Ball",
       "29. 12.",
       "dohrát všechny hody, míčky za gemy nekupovat"
      ],
      [
       "Ball Shop",
       "30. 12.",
       "po posledním hodu 5 Pet klíčů a Premium Coupon; klíče nech zavřené"
      ],
      [
       "Login Rewards",
       "2. 1.",
       "přihlásit se každý den, sedmý vychází na 30. 12."
      ],
      [
       "Golden Bell",
       "2. 1.",
       "každých 10 ponožek hned losovat, v Shopu Holy Relic Sourcestone 4×"
      ],
      [
       "Hero Defense",
       "2. 1.",
       "2× denně, cíl 40 000 až 50 000 bodů, sestava v kartě Hero Defense"
      ],
      [
       "Spend Gifts",
       "2. 1.",
       "práh 70 000 ne"
      ]
     ]
    },
    [
     "Na práh 70 000 chybí 12 805 gemů a tolik jich do 2. 1. mít nebudeš.",
     "Energie se počítá do Champions' Christmas i do Golden Bell.",
     "Prismastone, Pet, Relic, Manor ani Sigil klíče teď neotvírej. Kdy na ně přijde řada, je v kartě Klíče a krabice."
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
       "Soulstones, úlomky hrdinů, Evolution Chip"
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
       "druhý slot Empyrium máš prázdný"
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
       "Up-close Dangers, Mystery Mine",
       "0",
       "2",
       "dokupy ne"
      ],
      [
       "Flying Bullets",
       "0–200",
       "2",
       "max 1. dokup 50"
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
       "Backpack Battle, Summit Clash (když běží)",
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
     "pozor": "Revive za gemy a balíčky v eventech skoro nikdy. Výjimka: dokupy vstupů u velkých eventů (Legendary Challenge, Demon King Clash, Age of Voyages), kde se gemy vrací v odměnách."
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
       "Dokup energie",
       "jednou denně",
       "60 gemů; za 80 jen když zbývají raidy"
      ],
      [
       "Mysterious Mage",
       "levné karty",
       "klíče do 100 gemů, úlomky a kupóny za 50"
      ],
      [
       "Pray u oltáře",
       "zdarma ano",
       "placená za 50 není v rozpočtu"
      ],
      [
       "Quality Down kladiva v den kování",
       "500 až 1 000 stranou",
       "poslední krok před Tridentem"
      ],
      [
       "Prismastone klíče",
       "nekupovat",
       "těch 225 (s Pirate Ship 245) počká na Rebate"
      ],
      [
       "Truhly, Skylight Wish, rulety",
       "ne",
       "10–40 tisíc gemů za jednu věc"
      ],
      [
       "Hero Duel za 30 a 60 gemů, zlato za gemy",
       "ne",
       "stůl za 10 gemů je v kartě PvP"
      ]
     ]
    },
    [
     "Celá karta ke každému eventu (cena, co padá, gemy, hrdina, nejčastější chyba) je v „Celá odpověď“."
    ],
    {
     "odkaz": [
      [
       "ship",
       "Pirate Ship"
      ],
      [
       "klice",
       "Na jakou akci čeká který klíč"
      ],
      [
       "tab:cil",
       "Cíl účtu"
      ]
     ]
    }
   ],
   "zdroj": "Tvoje video 24. 12. 2026, společný plán Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře."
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
   "id": "estate",
   "skupina": "Každý den a eventy",
   "ikona": "c_estate",
   "nazev": "Estate – budovy a dělníci",
   "znamka": "ted",
   "otazka": "Co v Estate vylepšit, kolik to stojí a kterého dělníka kam dát?",
   "kratce": "Hned povyš Desert Ruins na ★★ za 80 modrých Alchemist Stone, máš jich přesně tolik. Otevře se místo na dělníka a patří tam Richard. Potom kup 10× Random Estate Building Design, na Desert Ruins Lv.40 ti chybí 104 zelených plánků.",
   "obrazky": [
    {
     "obr": "es_sipky",
     "popis": "Zelená šipka = jde Promote. Svítí u Blacksmith a Desert Ruins, modré kameny ale stačí jen na jednu z nich.",
     "kde": "World → Estate"
    }
   ],
   "bloky": [
    {
     "nadpis": "Hned, v tomhle pořadí"
    },
    {
     "cislovat": true,
     "karty": [
      {
       "o": "es_desert",
       "n": "Desert Ruins: Promote na ★★",
       "s": "80 z 80 modrých Alchemist Stone",
       "t": "Otevře místo na dalšího dělníka a Damage to Ranged Units zvedne z 1 na 2 %. Blacksmith místo na dělníka už má, proto až druhý.",
       "z": "ted"
      },
      {
       "o": "ew_richard",
       "n": "Richard do Desert Ruins",
       "s": "Max HP +1 130",
       "t": "Je to jeho budova, takže přidá i výrobu. Na druhou hvězdu mu chybí 3 úlomky, pak dá 1 490.",
       "z": "ted"
      },
      {
       "o": "es_design",
       "n": "10× Random Estate Building Design",
       "s": "2 000 z 6 168 mincí · do 27. 12. 17:00",
       "t": "Vyjde z toho asi 120 zelených, 60 modrých a 20 fialových plánků. Jednou stačí, další mince už šetři.",
       "z": "ted"
      },
      {
       "o": "c_estate",
       "n": "2× Manor Key",
       "s": "800 mincí",
       "t": "Klíče nech zavřené do příští Estate Hiring Rebate, odhadem v únoru.",
       "z": "ted"
      },
      {
       "o": "es_desert",
       "n": "Desert Ruins na Lv.40",
       "s": "400 zelených plánků, máš 296",
       "t": "K tomu 13 600 Iron a 9 650 Leather, to máš. Levely 41 až 49 pak plánky nechtějí a do Lv.49 z nich je asi +2 200 Max HP.",
       "z": "cil"
      }
     ]
    },
    "Zásoby Iron a Leather ti teď leží ladem, tady mají konečně využití. Proti tvým 1,47 mil. HP je to malý přírůstek, ale skoro zadarmo.",
    {
     "nadpis": "Kterého dělníka kam"
    },
    "Útok a Max HP dává dělník v kterékoli budově. Bonus k výrobě jen v té své. Nasazuj proto nejdřív ty nejsilnější, a když je to skoro stejné, rozhodne budova.",
    {
     "karty": [
      {
       "o": "ew_mia",
       "n": "Mia",
       "s": "Mythic · Furnace · nech",
       "t": "Attack +560, nejvíc ze všech. Vlastní budovu nemá, platí všude. Na hvězdu 6 z 10 úlomků.",
       "z": "ok"
      },
      {
       "o": "ew_jessica",
       "n": "Jessica ★★★",
       "s": "Legend · Altar · nech",
       "t": "Je ve své budově, dává Attack a navíc Damage +2 %.",
       "z": "ok"
      },
      {
       "o": "ew_kevin",
       "n": "Kevin ★",
       "s": "Legend · Castle · nech",
       "t": "Max HP +1 590. Doma je v Jewel Tower, Max HP ale dává všude stejné.",
       "z": "ok"
      },
      {
       "o": "ew_lily",
       "n": "Lily ★",
       "s": "Epic · Blacksmith · nech",
       "t": "Attack +300. Její budova je Altar, tam je ale Jessica silnější.",
       "z": "ok"
      },
      {
       "o": "ew_richard",
       "n": "Richard ★",
       "s": "Epic · Desert Ruins, po Promote",
       "t": "Max HP +1 130.",
       "z": "ted"
      },
      {
       "o": "ew_john",
       "n": "John",
       "s": "Epic · do Jewel Tower, až bude ★★",
       "t": "Attack +300. Je to i jeho budova, takže Kevina nemusíš stěhovat.",
       "z": "mozna"
      }
     ]
    },
    {
     "tab": [
      [
       "Budova",
       "Komu patří",
       "Místo od",
       "U tebe"
      ],
      [
       "Blacksmith",
       "Brian, Emma",
       "★",
       "Lily"
      ],
      [
       "Castle",
       "Eason, Liam",
       "★",
       "Kevin"
      ],
      [
       "Altar",
       "Jessica, Lily",
       "★★",
       "Jessica"
      ],
      [
       "Furnace",
       "James, Noah",
       "★★",
       "Mia"
      ],
      [
       "Desert Ruins",
       "Richard",
       "★★",
       "Richard, hned po Promote"
      ],
      [
       "Jewel Tower",
       "Kevin, John",
       "★★",
       "zatím zavřené"
      ],
      [
       "Dragon Ruins",
       "Robert, Ivan",
       "★★",
       "zatím zavřené"
      ],
      [
       "kterákoli",
       "Mia, Sebu, Adam",
       "",
       ""
      ]
     ]
    },
    {
     "nadpis": "Ostatní Epic dělníci"
    },
    {
     "karty": [
      {
       "o": "ew_robert",
       "n": "Robert",
       "s": "Dragon Ruins · 3/10",
       "t": "Max HP +1 130."
      },
      {
       "o": "ew_james",
       "n": "James",
       "s": "Furnace · 3/10",
       "t": "Damage +450 proti jednomu druhu nepřátel."
      },
      {
       "o": "ew_eason",
       "n": "Eason",
       "s": "Castle · 2/10",
       "t": "Damage +450 proti jednomu druhu nepřátel."
      },
      {
       "o": "ew_liam",
       "n": "Liam",
       "s": "Castle · 1/10",
       "t": "Damage +450 proti jednomu druhu nepřátel."
      },
      {
       "o": "ew_brian",
       "n": "Brian",
       "s": "Blacksmith · 0/10",
       "t": "Damage +450 proti jednomu druhu nepřátel."
      }
     ]
    },
    "Čísla jsou pro dělníka bez hvězdy a s první hvězdou. Emmu, Ivana a Sebu ještě nemáš (1, 13 a 5 z 30 úlomků).",
    {
     "nadpis": "Kolik co stojí a co máš"
    },
    {
     "karty": [
      {
       "o": "es_desert",
       "n": "Desert Ruins 39 · ★",
       "s": "★★ za 80 modrých kamenů, máš 80",
       "t": "Nové místo na dělníka. Potom Lv.40 za 400 zelených plánků, máš 296.",
       "z": "ted"
      },
      {
       "o": "es_blacksmith",
       "n": "Blacksmith 49 · ★",
       "s": "★★ za 80 modrých kamenů, po Desert Ruins máš 0",
       "t": "Damage to Ground Units z 1 na 2 %.",
       "z": "cil"
      },
      {
       "o": "es_jewel",
       "n": "Jewel Tower 49 · ★",
       "s": "★★ za 80 fialových kamenů, máš 56",
       "t": "Místo pro Johna a Jewel Base Stats z 1 na 2,5 %.",
       "z": "cil"
      },
      {
       "o": "es_furnace",
       "n": "Furnace 49 · ★★",
       "s": "Lv.50 za 700 zelených plánků",
       "t": "Levely 51 až 59 pak stojí jen Iron a Leather, na Lv.60 je potřeba dalších 1 000 zelených. Celkem asi +2 370 Max HP.",
       "z": "cil"
      },
      {
       "o": "es_amethyst",
       "n": "Amethyst Mine 59 · ★★",
       "s": "Lv.60 za 1 000 modrých plánků, máš 373",
       "t": "Víc ametystu, toho máš ze všeho nejmíň.",
       "z": "cil"
      },
      {
       "o": "es_fountain",
       "n": "Fountain 59 · ★★",
       "s": "Lv.60 za 1 000 fialových plánků, máš 507",
       "t": "Attack +32 a víc krádeží v cizích Exchange.",
       "z": "cil"
      },
      {
       "o": "es_dragon",
       "n": "Dragon Ruins 49 · ★",
       "s": "★★ za 80 fialových kamenů",
       "t": "Místo na dělníka a Max MP z 1 na 2,5 %. Až po Jewel Tower.",
       "z": "mozna"
      },
      {
       "o": "es_altar",
       "n": "Altar 49 · ★★",
       "s": "★★★ za 150 fialových kamenů",
       "t": "Jen procenta navíc, je to daleko.",
       "z": "nechat"
      },
      {
       "o": "es_castle",
       "n": "Castle 49 · ★★",
       "s": "★★★ za 150 modrých kamenů",
       "t": "Jen procenta navíc, je to daleko.",
       "z": "nechat"
      },
      {
       "o": "es_exchange",
       "n": "Exchange 57 · ★",
       "s": "42 000 Wood a 42 000 Amethyst za level",
       "t": "Dá jen Max HP +93. Nezvedej.",
       "z": "ne"
      }
     ]
    },
    {
     "nadpis": "Co potom, v tomhle pořadí"
    },
    [
     "Fialové kameny (56 z 80) na Jewel Tower ★★ a na nové místo John. Dřív jsem ti radil šetřit je na Exchange, Jewel Tower je ale lepší kvůli místu na dělníka.",
     "Modré kameny znovu na 80 a Blacksmith ★★.",
     "Zelené plánky na Furnace Lv.50. Chybí ti jich hodně, vyjde to na měsíce.",
     "Modré plánky na Amethyst Mine Lv.60. Ametystu máš nejmíň ze všeho."
    ],
    {
     "nadpis": "Estate Shop"
    },
    {
     "karty": [
      {
       "o": "es_design",
       "n": "Random Building Design ×20",
       "s": "200 mincí · nejvýš 10×",
       "t": "Teď ano, chybí ti na Desert Ruins Lv.40. Zelených padá nejvíc, asi 12 z 20.",
       "z": "ano"
      },
      {
       "o": "c_estate",
       "n": "Manor Key",
       "s": "400 mincí · nejvýš 2×",
       "t": "Máš 9, do Rebate chceš 15.",
       "z": "ano"
      },
      {
       "o": "o_equip",
       "n": "Random S Grade Epic equipment",
       "s": "16 000 mincí · velký cíl",
       "t": "S kus výbavy, druh je náhodný. Z Prismastone vyjde jeden v průměru asi na 15 500 gemů. Proti tomu dají další plánky jen pár tisíc HP.",
       "z": "cil"
      },
      {
       "o": "es_stone",
       "n": "Random Alchemist Stone ×10",
       "s": "1 000 mincí",
       "t": "Jen asi 3 modré a 1 fialový. Moc drahé.",
       "z": "ne"
      }
     ]
    },
    "Po pláncích a klíčích ti zbude 3 368 mincí a denně jich přibude asi 210. Dál kupuj jen klíče do 15 kusů a šetři na 16 000: bude to asi začátkem března. Zboží se po dvou týdnech střídá, výbava v něm teď není.",
    {
     "nadpis": "Exchange"
    },
    [
     "Ber jen objednávky ×3. Hledej je i u ostatních přes Visit.",
     "Nejvýhodnější je platit šedými ingoty a zlatými medailemi, mají nejnižší hodnotu. Zelené krystaly a tyrkysové si nech, mají nejvyšší.",
     "Budovu Exchange dál nezvedej, ametyst patří jinam."
    ],
    {
     "odkaz": [
      [
       "cenik",
       "Co kolik stojí jinde"
      ],
      [
       "petpark",
       "Pet Park a aréna"
      ],
      [
       "klice",
       "Klíče a krabice"
      ],
      [
       "obchody",
       "Obchody"
      ]
     ]
    }
   ],
   "zdroj": "Zdroj: tvoje video 24. 12. 2026, archero.wiki a Archero Wiki by DQ (data hry 8.5.0). (?) = ověřit ve hře. Dělníci jsou určení podle obrázků na DQ. Počty z náhodných plánků jsou průměr."
  },
  {
   "id": "petpark",
   "skupina": "Každý den a eventy",
   "ikona": "x_m_flameghost",
   "nazev": "Pet Park – vejce a obrana v aréně",
   "znamka": "ted",
   "plna": true,
   "plnaPozn": "Celá odpověď je z 11. 12. Farmit vejce v Hero 21 až 31 už neplatí.",
   "otazka": "Vyplatí se farmit vejce a koho dát do obrany v Monster Areně?",
   "kratce": "Kvůli vejcím kapitolu nevybírej. Vejce s Crit Damage čekej z raidů zhruba jednou za dva týdny, ať jezdíš Normal 90, 94, nebo 97. Spíš ti padne z náhodných vajec, tam je to asi jednou za tři až čtyři dny. Do nízkých Hero 24 a 27 nechoď, dají jen asi 40 % XP. V obraně vyměň Fire Lizarda za Wolfhounda a Archera postav dozadu.",
   "obrazky": [
    {
     "obr": "s_obrana",
     "popis": "Tvoje obrana 24. 12.: vpředu Skeleton Archer, Skeleton Soldier a Rock Puppet, vzadu Fire Lizard a One-eyed Bat.",
     "kde": "World → Estate → Pet Park → Arena → Defense Settings"
    }
   ],
   "bloky": [
    {
     "nadpis": "S jakou šancí vejce padne"
    },
    "Přesná procenta hra nikde neukazuje a nemá je ani jedna wiki. Tohle je odhad: autor japonské wiki píše, že takhle daleko ve hře padne jakékoli vejce jednou za dva až tři dny. Díl s Crit Damage počítám tak, že všechny druhy mají stejnou šanci, v kapitole i u náhodných vajec (?). Není to šance na jeden raid, ale díl z vajec, která padnou.",
    {
     "tab": [
      [
       "Odkud",
       "Jak často",
       "Kolik z toho má Crit Damage",
       "Vejce s Crit Damage zhruba"
      ],
      [
       "Quick Raid Normal 90",
       "1 vejce za 2 až 3 dny",
       "4 z 19 druhů",
       "za 10 až 14 dní"
      ],
      [
       "Quick Raid Normal 94 a 97",
       "1 za 2 až 3 dny",
       "3 ze 17",
       "za 11 až 17 dní"
      ],
      [
       "Quick Raid Normal 87",
       "1 za 2 až 3 dny",
       "5 z 33",
       "za 13 až 20 dní"
      ],
      [
       "Quick Raid Normal 101",
       "1 za 2 až 3 dny",
       "0 z 12",
       "nikdy"
      ],
      [
       "náhodná vejce",
       "2 až 3 denně",
       "6 ze 47 druhů, co máš",
       "za 3 až 4 dny"
      ],
      [
       "jen Fire Demon, Normal 88",
       "1 za 2 až 3 dny",
       "1 z 10",
       "za 20 až 30 dní"
      ]
     ]
    },
    [
     "Náhodné vejce dá aréna, Honor Shop, Weekly Quests, cizí farmy, patra 5, 10, 15 a dál v Hero Expedition a jednou denně vlastní farma za 50 gemů. Padají z něj jen druhy, které už máš, a ty máš všech šest s Crit Damage.",
     "Po každém vejci má hra podle hráčů pauzu, kdy několik kapitol nepadne nic. Čím víc vajec jsi celkem získal, tím je delší. Quick Raid ji prý zkracuje na polovinu a pomáhá jet raidy za sebou.",
     "Odhad zpřesní tvoje čísla. Vyfoť zásobu vajec teď a pak po padesáti raidech Normal 94."
    ],
    {
     "vejceKapitol": true
    },
    [
     "Flame Ghost je jen v kapitolách 4 až 27, spoléhej u něj na náhodná vejce.",
     "Hero 24 má Crit Damage u 3 z 15 druhů a Hero 27 u 4 z 28. Šance je tedy podobná jako v Normal 90 a XP jsou míň než polovina.",
     "Všech pět naráz padá dál před tebou až v Normal 128.",
     "V Monster Book klepni u příšery na lupu, ukáže její kapitoly. Ty doporučené dávají její vejce častěji, takhle vysoko ale wiki u Crit Damage žádnou doporučenou neuvádí."
    ],
    {
     "nadpis": "Co máš v In Use"
    },
    "Crit Damage platí jen u pěti příšer v In Use. Teď máš dohromady asi +56 %. Pět dobrých dá zhruba +150 %, úplné maximum je +290 %.",
    {
     "karty": [
      {
       "o": "x_m_scarlet",
       "n": "Scarlet Mage · 5★",
       "s": "Crit Damage +22 % · 0/4",
       "t": "Roste až na +70 %. Nech.",
       "z": "ok"
      },
      {
       "o": "x_m_firedemon",
       "n": "Fire Demon · 3★",
       "s": "Crit Damage +19 % · 1/2",
       "t": "Na další hvězdu chybí jediné vejce. Největší díl má v Normal 88, padá i v Ancient Maze.",
       "z": "ted"
      },
      {
       "o": "x_m_skull",
       "n": "Skull Wizard · 5★",
       "s": "Crit Damage +15 % · 0/4",
       "t": "Roste až na +50 %. Nech.",
       "z": "ok"
      }
     ]
    },
    {
     "nadpis": "Kdo nahradí Queen Bee a Ice Worma"
    },
    {
     "karty": [
      {
       "o": "x_m_icemage",
       "n": "Ice Mage · 2★",
       "s": "do ★5 chybí 6 vajec",
       "t": "Padá v Normal 87, 92, 93, 95 a 97. Od ★5 dá +15 %.",
       "z": "cil"
      },
      {
       "o": "x_m_flameghost",
       "n": "Flame Ghost · 3★",
       "s": "do ★5 chybí 4 vejce",
       "t": "Naposledy padá v kapitole 27, takže spoléhej na náhodná vejce. Wiki radí později stejně přejít na Ice Mage.",
       "z": "mozna"
      },
      {
       "o": "x_m_fallenbat",
       "n": "Fallen Bat · 3★",
       "s": "0/2",
       "t": "Padá v Normal 90, 94 a 95, takže ho můžeš chytit při běžném raidu.",
       "z": "mozna"
      }
     ]
    },
    {
     "nadpis": "Hatchery"
    },
    [
     "Nech dolíhnout 2× Ice Worm a 2× Queen Bee.",
     "Potom dávej přednost vejcím s Crit Damage, jakmile nějaké padne: Fire Demon, Ice Mage, Skull Wizard, Scarlet Mage.",
     "Když žádné nemáš, líhni Rage Golema. Máš 7 vajec a do arény ho wiki chválí.",
     "Do všech čtyř míst dej stejné vejce, každé zabití se počítá všem."
    ],
    {
     "nadpis": "Monster Arena: obrana (Defense Settings)"
    },
    {
     "karty": [
      {
       "o": "xm_puppet",
       "n": "Vpředu: Rock Puppet · 6★",
       "s": "2 místa · nech",
       "t": "Drží přední řadu.",
       "z": "ok"
      },
      {
       "o": "xm_wolf",
       "n": "Vpředu: Wolfhound · 6★",
       "s": "2 místa · místo Fire Lizarda",
       "t": "Wiki ho doporučuje dopředu, Fire Lizarda mezi osvědčenými neuvádí.",
       "z": "vymenit"
      },
      {
       "o": "xm_archer",
       "n": "Vzadu: Skeleton Archer · 7★",
       "s": "2 místa · přesuň dozadu",
       "t": "Teď ti stojí vpředu. Střílí na dálku, takže patří za ostatní.",
       "z": "vymenit"
      },
      {
       "o": "xm_bat",
       "n": "Vzadu: One-eyed Bat · 5★",
       "s": "2 místa · nech",
       "t": "Taky střelec dozadu.",
       "z": "ok"
      },
      {
       "o": "xm_soldier",
       "n": "Deváté místo: Skeleton Soldier · 8★",
       "s": "1 místo · nech",
       "t": "Probíjí se dozadu k soupeřovým střelcům.",
       "z": "ok"
      }
     ]
    },
    [
     "Dohromady 9 z 9 míst, čtyři vpředu, čtyři vzadu a jedno navíc. Tak to wiki doporučuje.",
     "Víc času obraně nevěnuj. Podle wiki v ní body nezískáš ani neztratíš, měň ji jen po hodně prohrách.",
     "V útoku nasazuj Reward Monsters: +5 bodů za zápas a dalších +5 za výhru.",
     "Do truhly za 35 zápasů ti chybí 2. Stihneš je zdarma do neděle 27. 12. 17:00, denně máš 3."
    ],
    {
     "nadpis": "Každý den"
    },
    [
     "U nového vejce klepni na podání ruky, klan zkrátí líhnutí asi o 30 %.",
     "2× denně zrychli vejce reklamou, po 6 hodinách.",
     "Posbírej kameny a exkrementy, vykopej Symbol (zlato zdarma).",
     "5 návštěv cizích farem zdarma (+3 za reklamu), dávají energii.",
     "3 zápasy v Monster Areně zdarma."
    ],
    {
     "pozor": "Neplať: Lucky Machine za 100 gemů a Mystery Chest za 100. Volné vejce za 50 gemů je nejlevnější, jaké jde koupit. Když mají všechny druhy stejnou šanci (?), stálo by tě jedno s Crit Damage v průměru asi 400 gemů. Teď ho nech být."
    },
    {
     "odkaz": [
      [
       "farmeni",
       "Farmení"
      ],
      [
       "estate",
       "Estate"
      ]
     ]
    }
   ],
   "zdroj": "Zdroj: tvoje video 24. 12. 2026, Archero Wiki by DQ (vejce v kapitolách podle Monster Book), archero.wiki (Ranch: jak často vejce padají, Arena) a vlastní výpočet. Rage Golem je určený podle obrázku. (?) = předpoklad, hra to neukazuje."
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
   "plnaPozn": "První dva texty jsou z 21. 12., třetí z 13. 12. SS zbroj, Bone Warrior a většina Refine jsou mezitím hotové a rada obětovat obyčejnou Perfect Epic zbraň už neplatí, protože žádnou nemáš.",
   "otazka": "Co dál s výbavou: Refine, fúze, levely, glyfy?",
   "kratce": "Refine, Advance i glyfy máš hotové. Teď jen přeskládej drahokamy v Ring 1 a Braceletu, je to zdarma. Dál se skládá Trident a ten brzdí obyčejné zbraně, ne ruda.",
   "obrazky": [
    {
     "obr": "i_kolaz_vybava",
     "popis": "Starší snímek z 21. 12., ještě s Celestial Warplate. Dnes nosíš SS zbroj a máš Attack 291 531 a HP 1 472 559.",
     "kde": "Equipment"
    },
    {
     "obr": "s_fuze",
     "popis": "Kovárna na starším snímku z 21. 12.: červené tečky svítí i u fúzí, které by sežraly S kus.",
     "kde": "Equipment → Blacksmith → Fuse Equipment"
    },
    {
     "obr": "k_kolaz_batoh",
     "popis": "Starší snímek batohu. S kusy mají písmeno S vlevo dole, nerozebírat a nedávat do fúzí.",
     "kde": "Equipment → My Collection"
    }
   ],
   "bloky": [
    {
     "nadpis": "Teď"
    },
    {
     "karty": [
      {
       "o": "x_g47",
       "n": "Drahokamy: Ring 1 a Bracelet",
       "s": "na stupeň 28 · zdarma",
       "t": "Stačí přeskládat kameny. Nejdřív všech devět kusů vyfoť, postup je na kartě Drahokamy.",
       "z": "ted"
      },
      {
       "o": "i_band",
       "n": "Ring 1: Refine → Advance",
       "s": "nedělat, i když svítí",
       "t": "Dragon's Ring a Vilebat Ring v Perfect Epic jsou v receptu na Warsignet. Kvůli +3 % je neobětuj.",
       "z": "ne"
      }
     ]
    },
    {
     "nadpis": "Hotovo"
    },
    [
     "Refine → Advance u obou spiritů a Spellbooku.",
     "Refine za svitky u Locketu, Ring 2 a zbroje. Svitků zbroje zbylo asi 421, z toho 400 nech na Equipment Altar.",
     "Evolve obou nasazených glyfů. Glyfy v batohu staty nepřidají, dokud je nenasadíš.",
     "Dřív: SS zbroj, Bone Warrior na Titan Tales a medaile za S kusy."
    ],
    {
     "nadpis": "Refine, které čeká"
    },
    {
     "karty": [
      {
       "o": "i_might",
       "n": "Weapon",
       "s": "chybí obyčejná PE zbraň",
       "t": "Hra nabízí jen Expedition Fist a Celestial Might, a ty patří Tridentu. Také první dvě obyčejné PE zbraně půjdou na Trident.",
       "z": "nechat"
      },
      {
       "o": "i_bracer",
       "n": "Bracelet",
       "s": "chybí obyčejný PE náramek",
       "t": "Lišta je plná. První dva obyčejné PE náramky ale patří na Warbracer a jeho zálohu, sem až další.",
       "z": "cil"
      }
     ]
    },
    {
     "nadpis": "Pořadí na příští měsíce"
    },
    {
     "cislovat": true,
     "karty": [
      {
       "o": "k_spearS",
       "n": "Trident",
       "s": "chybí 1 S zbraň a 10 Epic zbraní",
       "t": "Expedition Fist nebo Celestial Might z truhel, druhou dá zavřená krabice. Odhad je leden až únor.",
       "z": "cil"
      },
      {
       "o": "x_void_fragment",
       "n": "Trident na Mythic +1",
       "s": "chybí 2 Demon King Spearshield Epic",
       "t": "Největší skok po výrobě. Flawless Divinite na něj máš.",
       "z": "cil"
      },
      {
       "o": "x_ss_warsignet",
       "n": "Prsten Warsignet",
       "s": "chybí 2 Demon King Ring Epic a 6 obyčejných Epic prstenů",
       "t": "Půjde do něj Celestial Band M+2. Nestojí Void Fragment.",
       "z": "cil"
      },
      {
       "o": "x_ss_warbracer",
       "n": "Náramek Warbracer",
       "s": "S kusy na něj máš, na zálohu chybí jeden",
       "t": "Nejdřív záložní Celestial Bracer v Legendary, na ten chybí 1 Celestial Bracer v Epic. Může být hotový dřív než prsten.",
       "z": "cil"
      },
      {
       "o": "k_warplate11",
       "n": "SS zbroj na Mythic +1",
       "s": "chybí S zbroj v Ancient Legendary",
       "t": "Chce druhý Flawless Divinite, nebo ten první, kdyby byla zbroj hotová dřív než Trident M+1.",
       "z": "cil"
      }
     ]
    },
    "Ruda Trident nebrzdí. Máš 1 714 z 2 500 a obyčejné kusy v batohu dají i bez zbraní přes 3 000 (výpočet). Rozebírej až v den kování, a to spirity, lockety a knihy.",
    {
     "nadpis": "Co si odložit stranou"
    },
    {
     "tab": [
      [
       "Druh",
       "Co nechat",
       "Na co"
      ],
      [
       "Zbraně",
       "všechny; nízké kvality slučuj po třech",
       "Trident"
      ],
      [
       "Prsteny",
       "2 obyčejné PE, 1 Legendary a 8 Epic (máš 2)",
       "Warsignet"
      ],
      [
       "Náramky",
       "1 PE, 1 Legendary a 4 Epic",
       "Warbracer"
      ],
      [
       "Zbroje",
       "2 PE (máš 4) a 6 Epic (máš 0)",
       "Warplate na Mythic +1"
      ],
      [
       "Knihy",
       "Giant's Contract a Arcanum of Time",
       "nic, jen je nech ležet (M+2 jsi označil jako Nebudu)"
      ],
      [
       "Všechny S kusy",
       "bez výjimky",
       "SS výbava"
      ]
     ]
    },
    {
     "nadpis": "Které levely zvedat"
    },
    [
     "Levely až po Refine. Dá 4× až 9× víc za stejné svitky.",
     "Weapon chce na další level 1 500 svitků, máš 285. U zbroje patří svitky na oltář.",
     "Prsteny a duchy už nelevelovat.",
     "Nech si svitky na Equipment Altar: 400 zbroje, 800 prstenů a 400 duchů."
    ],
    {
     "nadpis": "Nedělat"
    },
    {
     "karty": [
      {
       "o": "m_ruda",
       "n": "Fuse All a hromadné rozebírání",
       "s": "jen po kontrole výběru",
       "t": "Zbraně ani S kusy v něm nesmí být.",
       "z": "ne"
      },
      {
       "o": "x_giants_contract",
       "n": "Celestial Codex a Demon King Grimoire",
       "s": "neobětovat",
       "t": "Kovárna je nabídne jako materiál u Enlightenmentu, ale jsou to S knihy. Nech si je, dokud nebude jasné, jestli přijde SS kniha.",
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
       "tab:cil",
       "Cíl účtu"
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
   "zdroj": "Tvoje video 24. 12. 2026, společný plán (Claude, Gemini Notebook a Astra), archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře."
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
   "plnaPozn": "Celá odpověď je z 21. 12. a řeší nákup za gemy a jestli vyrobit dřív zbroj, nebo Trident. Zbroj už máš, takže tahle část neplatí.",
   "otazka": "Co s dalším stupněm SS zbroje (Mythic +1)?",
   "kratce": "První SS kus máš hotový a nosíš ho na Lv.100. Mythic +1 počká až po Tridentu, protože k němu chybí S zbroj v Ancient Legendary. Flawless Divinite a všechny S zbroje z truhel do té doby nech ležet.",
   "zdroj": "Tvoje video 24. 12. 2026, společný plán (Claude, Gemini Notebook a Astra), archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře.",
   "obrazky": [
    {
     "obr": "k_kolaz_batoh",
     "popis": "Starší snímek batohu z doby před kováním. Celestial Warplate z něj jsou spotřebované, dnes máš ze S zbrojí jen Expedition Plate a Demon King Warplate, obě Perfect Epic.",
     "kde": "Equipment → My Collection"
    }
   ],
   "bloky": [
    {
     "nadpis": "Co chce Mythic +1"
    },
    {
     "tab": [
      [
       "Materiál",
       "Máš",
       "Chybí"
      ],
      [
       "Flawless Divinite",
       "1",
       "–"
      ],
      [
       "libovolná zbroj v Ancient Legendary",
       "Armor Fuse Material 1×",
       "– (?)"
      ],
      [
       "S zbroj v Ancient Legendary",
       "0",
       "1"
      ]
     ]
    },
    "Recept je podle wiki. Jestli hra vezme Armor Fuse Material místo obyčejné zbroje, ukáže až okno Upgrade (?).",
    {
     "nadpis": "Jak vznikne chybějící S zbroj"
    },
    [
     "Drž se jednoho druhu: Demon King Warplate. Loví se ve stejné zvýšené sadě jako Spearshield na Trident a prsten na Warsignet. Expedition Plate nech jako zálohu.",
     "Chybí 3 stejné S Epic zbroje a 6 obyčejných Epic zbrojí, nemáš zatím žádnou. 2 obyčejné Perfect Epic zbroje máš.",
     "Třikrát: S Epic + 2 obyčejné Epic → S Perfect Epic.",
     "Dvakrát: 2 stejné S Perfect Epic + 1 obyčejná Perfect Epic → S Legendary.",
     "Nakonec 2 stejné S Legendary → Ancient Legendary."
    ],
    "Klíče kvůli zbroji neotvírej. Půjdou na ni až ty, které zbudou po první zbrani na Trident. Kdyby dřív padly dvě Expedition Plate, postav ji z nich.",
    {
     "pozor": "S zbroje nerozebírej, neobětuj a nedávej do Refine. Flawless Divinite máš jeden a dostane ho ten kus, který bude mít S díly dřív: Trident, nebo zbroj."
    },
    {
     "nadpis": "Co ti zbroj dává"
    },
    {
     "tab": [
      [
       "",
       "Dřív Celestial Warplate M+1",
       "Teď Divine Insight: Warplate"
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
    "Název a kvalitu Mythic známe jen podle ikony (?). Otevři detail zbroje a vyfoť název, kvalitu a okno Upgrade.",
    {
     "odkaz": [
      [
       "trident",
       "Trident"
      ],
      [
       "klice",
       "Klíče a krabice"
      ],
      [
       "vybava",
       "Refine a další kroky"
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
    "prisma24",
    "sporne21",
    "co_trident",
    "trident",
    "trident_ss"
   ],
   "otazka": "Kolik S zbraní chybí na Trident a co s červeným kladivem?",
   "kratce": "Chybí ti jediná S zbraň: Expedition Fist, nebo Celestial Might. Druhou dá zavřená krabice. Skutečná brzda jsou obyčejné zbraně, potřebuješ jich 10 v Epic kvalitě a nemáš žádnou. Klíče proto v klidu počkají na Rebate.",
   "obrazky": [
    {
     "obr": "s_povyseni_zbrane",
     "popis": "Povyšování S zbraně od Epic po Chaos: co se spotřebuje a kolik Void Fragment. Autor tabulky: Blazo bot.",
     "kde": "obrázek od hráčů"
    },
    {
     "obr": "s_trident",
     "popis": "Divine Insight: Trident ve snímku z 21. 12. Dnes máš rudy 1 714 / 2 500.",
     "kde": "Blacksmith → Divine Arms"
    },
    {
     "obr": "k_kolaz_batoh",
     "popis": "S kusy v batohu, základ druhé S Mythic zbraně. Nerozebírat.",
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
       "n": "S zbraň v Epic",
       "s": "chybí 1",
       "t": "Expedition Fist, nebo Celestial Might. Která chybí, rozhodne až první zbraň z truhel. Druhou si vybereš z krabice.",
       "z": "cil"
      },
      {
       "o": "s_povyseni_zbrane",
       "n": "Obyčejné zbraně",
       "s": "chybí 4 Epic a 2 Perfect Epic",
       "t": "To je dohromady 10 Epic zbraní: 4 libovolné a dvě trojice stejného názvu. V batohu máš jen nižší kvality, dohromady asi za 3,4 Epic.",
       "z": "ted"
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
       "s": "1 714 / 2 500",
       "t": "Zbytek nebrzdí. V kusech k rozebrání ti v batohu leží i bez zbraní přes 3 000.",
       "z": "ok"
      }
     ]
    },
    {
     "nadpis": "Odkud brát obyčejné zbraně"
    },
    [
     "Quick Raid na Normal 94, po dohrání Normal 101. Po levelu 111 klidně i Hero 60. Jestli není lepší Inferno 11, ukáže zkouška v kartě Farmení.",
     "Shop → Chests → Wishes: na zbraně jde nastavit jen jeden kus. Dej tam Stalker Staff místo Bone Warriora.",
     "Expedition v Normal, patra 1 426 až 1 520. Náhodná výbava leží na patrech 1 430, 1 455, 1 470, 1 495, 1 515 (Epic) a 1 440, 1 460, 1 480, 1 500, 1 520 (Perfect Epic).",
     "Kovárna → Exchange ne. Ze dvou zbraní udělá jednu stejné kvality a ještě stojí gemy. Smysl má až těsně před kováním, když do trojice chybí jeden konkrétní název."
    ],
    {
     "nadpis": "Prismastone klíče"
    },
    {
     "karty": [
      {
       "o": "x_key_prisma",
       "n": "Teď nechat zavřené",
       "s": "225, s Pirate Ship 245",
       "t": "S zbraň by jen ležela, dokud nemáš 10 obyčejných Epic zbraní. Klíče nepropadají.",
       "z": "nechat"
      },
      {
       "o": "x_key_prisma",
       "n": "Otevřít v Prismastone Rebate",
       "s": "odhad 20. 1. až 8. 3.",
       "t": "Vrátí asi pětinu klíčů. Otevírej v okně, kdy je zvýšená Expedition nebo Celestial.",
       "z": "cil"
      },
      {
       "o": "x_krabice_zbran",
       "n": "Po první zbrani přestat",
       "s": "šance asi 65 %",
       "t": "Padne Expedition Fist → z krabice vyber Celestial Might. Padne Celestial Might → vyber Expedition Fist. Demon King Spearshield nevybírej.",
       "z": "cil"
      },
      {
       "o": "k_spearS",
       "n": "Zbylé klíče na Demon King",
       "s": "až po první zbrani",
       "t": "Stejná sada dá Spearshield na Trident M+1, zbroj na Warplate M+1 i prsten na Warsignet.",
       "z": "cil"
      }
     ]
    },
    "První S zbraň padne polovině hráčů do 149 truhel a třem ze čtyř do 295 (výpočet). Klíče proto otevírej až v Rebate. Pojistka: když nepřijde do poloviny března, otevři je v nejbližším okně Expedition nebo Celestial.",
    {
     "nadpis": "Kování krok za krokem"
    },
    [
     "1. Expedition Fist Epic + 2 běžné Epic zbraně → Perfect Epic, s druhou Perfect Epic a běžnou Perfect Epic → Legendary, s druhou Legendary → Ancient Legendary. Stejně Celestial Might.",
     "2. Ancient Legendary Fist + Ancient Legendary Might + běžná Legendary zbraň → druhá S Mythic zbraň.",
     "3. V den kování: nasazené kladivo M+2 → Quality Down na Mythic (500 až 1 000 gemů, cenu ukáže okno).",
     "4. Rozebrat přebytky na 2 500 Soulsmith Essence. Zbraně ne.",
     "5. Blacksmith → Divine Arms: 2× S Mythic a ruda → Divine Insight: Trident."
    ],
    {
     "nadpis": "Quality Down a Weapon Fuse Material"
    },
    {
     "karty": [
      {
       "o": "i_might",
       "n": "Quality Down kladiva",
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
     "Žádnou obyčejnou zbraň, ani nízké kvality. Skládáš z nich těch 10 Epic.",
     "Refine zbraně má lištu 50/50, hra ale nabízí jen S kusy z Tridentu. Nedávej je tam."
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
       "nejlepší – vybereš si přesně kladivo nebo pěst"
      ],
      [
       "Prismastone Chest",
       "400 gemů za klíč, 10× za 3 500; jistá S věc každých 60 otevření",
       "jen klíče, které máš, a jen v Rebate"
      ],
      [
       "Obsidian Chest",
       "S zbraň 0,02–0,06 %",
       "jen klíče zdarma, nikdy za gemy"
      ],
      [
       "Cargo Ship",
       "občas konkrétní S kus za tisíce gemů",
       "pojistka, když se objeví kladivo nebo pěst"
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
       "Co chybí"
      ],
      [
       "Trident Mythic +1",
       "víc poškození nad 50 % HP; pod 50 % léčení 20 % HP a další rána vezme nejvýš 10 %, jednou za 15 s",
       "2 Demon King Spearshield Epic; Flawless Divinite máš"
      ],
      [
       "prsten Warsignet",
       "třetí SS kus, nestojí Void Fragment",
       "2 Demon King Ring Epic, 6 obyčejných Epic prstenů a 2 500 rudy"
      ],
      [
       "náramek Warbracer",
       "čtvrtý SS kus",
       "S kusy máš; záložní Celestial Bracer v Legendary, 4 Epic a 1 Perfect Epic náramek a 2 500 rudy"
      ],
      [
       "Warplate Mythic +1",
       "odolnost podle rychlosti útoku, asi 2 až 5 %",
       "3 Demon King Warplate Epic, 6 obyčejných Epic zbrojí a druhý Flawless Divinite"
      ]
     ]
    },
    "Prsten a náramek vyrob v tom pořadí, v jakém je dřív složíš. Druhý Flawless Divinite přijde nejspíš až za pět měsíců: stojí 300 Void Fragment a máš jich 36.",
    {
     "pozor": "V Hero Duel je kladivo špička. Trident na čisté kvalitě Mythic tam podle wiki prohrává, dorovná se až na M+1."
    },
    {
     "odkaz": [
      [
       "tab:cil",
       "Cíl účtu"
      ],
      [
       "klice",
       "Klíče a krabice"
      ],
      [
       "sszbroj",
       "SS zbroj"
      ],
      [
       "posun",
       "Expedition a kapitoly"
      ]
     ]
    }
   ],
   "zdroj": "Zdroj: tvoje video 24. 12. 2026, společná kontrola Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře.",
   "plnaPozn": "První text je z 24. 12. a radí otevřít klíče hned, platí počkat na Prismastone Chest Rebate. Ostatní texty jsou starší a počítají ještě se 2 až 4 chybějícími S zbraněmi."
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
   "kratce": "Přeskládáním kamenů zvedneš Ring 1 i Bracelet na stupeň 28 zadarmo. Ring 1 pak dá Attack Speed +20 % při plném HP. Než začneš slučovat, vyfoť všech devět kusů, sloučení nejde vrátit.",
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
       "Ring 1 (25 → 28)",
       "Topaz 7, Topaz 7, Amber 7, Amethyst 7",
       "Topaz 7 už tam je · 2× Topaz 6 z Ring 2 · Amber 6 z Ring 1 + Amber 6 z Ring 2 · 2× Amethyst 6 z Ring 1"
      ],
      [
       "Bracelet (23 → 28)",
       "Calaite 7, Lapis 7, Emerald 7, Emerald 7",
       "Calaite 6 + 6 a Lapis 6 + 6 ze Spirit 2 a Braceletu · Emerald 7 ze Spirit 2 a z Armoru"
      ],
      [
       "Armor (29 → 28)",
       "místo Emerald 7 dej Emerald 6 ze Spirit 2",
       "bonus stupně 28 zůstane"
      ],
      [
       "Ring 2 (23 → 21)",
       "Topaz 6, Amethyst 5, Amethyst 5, Amber 5",
       "Topaz 6 a Amethyst 5 z Braceletu · vlastní Amethyst 5 · Amber 5 ze zásoby"
      ],
      [
       "Spirit 2 (25 → 20)",
       "Calaite 5, Calaite 5, Emerald 5, Lapis 5",
       "všechno ze zásoby"
      ]
     ]
    },
    {
     "pozor": "Nejdřív vyfoť všech devět kusů. Dva nasazené kameny naráz sloučit nejde, jeden musíš předtím sundat. Celkový součet zůstane 239 a Ring 2 i Spirit 2 si nechají bonus stupně 16."
    },
    "Další velký bonus je stupeň 33. Zbrani k němu chybí 3 levely (Attack +5 %), zbroji po přeskládání 5 (Max HP +5 %).",
    {
     "nadpis": "Tvoje kusy před přeskládáním"
    },
    {
     "karty": [
      {
       "o": "i_band",
       "n": "Ring 1 · Celestial Band",
       "s": "25 · chybí 3",
       "t": "Při plném HP Attack Speed +20 %. Teď: Topaz 7, Amber 6, Amethyst 6, Amethyst 6.",
       "z": "ted"
      },
      {
       "o": "i_bracer",
       "n": "Bracelet",
       "s": "23 · chybí 5",
       "t": "Po critu na chvíli víc útoku. Teď: Topaz 6, Lapis 6, Calaite 6, Amethyst 5.",
       "z": "ted"
      },
      {
       "o": "i_dring",
       "n": "Ring 2 · Dragon's Ring",
       "s": "23 · chybí 5",
       "t": "Pod 25 % HP Damage Resistance +10 %. Teď: Topaz 6, Amethyst 5, Topaz 6, Amber 6.",
       "z": "nechat"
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
       "s": "30 · hotovo",
       "t": "Nepřítel nad 75 % HP dostává +50 % poškození. Kunzite 8, Tourmaline 8, Kunzite 7, Tourmaline 7.",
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
     "Celestite Chest: Lv.4 nebo Lv.5 máš jistý za 10 otevření. Klíče teď nemáš žádné.",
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
   "zdroj": "Tvoje video 24. 12. 2026, společný plán (Claude, Gemini Notebook a Astra), archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře.",
   "plna": [
    "co_jewely"
   ],
   "plnaPozn": "Celá odpověď je z 13. 12., počty kamenů a pořadí kusů už neplatí. Že žádný kus na 28 nezvedneš, platí jen bez přeskládání."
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
   "plnaPozn": "První text je z 21. 12., další dva jsou starší. Popisují staré sady a větší zásobu Runes, proto z nich neplatí, co zahodit, ani kolik kam točit.",
   "otazka": "Které runy točit a na co čekat?",
   "kratce": "Dnešní sady nech, žádná nečeká na Swap. Toč jen k nejbližší odměně: 50× Power a 50× Courage. Stojí to 500 z 1 458 Runes a dá natrvalo Attack +60. Zbytek nech, až bude Rune na Lv.15 a pokusy budou dávat lepší hodnoty.",
   "obrazky": [
    {
     "obr": "s_runy",
     "popis": "Starší snímek z 21. 12.: takhle vypadá nabídka na Swap. Dnes má Luck jinou sadu a nic nečeká.",
     "kde": "Talent → Rune"
    }
   ],
   "bloky": [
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
       "1. Power 850 → 900",
       "50 (250 Runes)",
       "+30 Attack"
      ],
      [
       "2. Courage 750 → 800",
       "50 (250 Runes)",
       "+30 Attack"
      ],
      [
       "Celkem",
       "100 (500 Runes a 500 000 zlata)",
       "+60 Attack"
      ],
      [
       "Potom",
       "Power do 1 000: 100 · Courage do 1 000: 200",
       "+30 Attack každých 50 pokusů"
      ],
      [
       "Nakonec",
       "Recovery 611 → 650, Saviour 603 → 650, Luck 651 → 700",
       "+100 HP za každou"
      ]
     ]
    },
    [
     "Talent → Rune → Forge. Jeden pokus stojí 5 Runes a 5 000 zlata.",
     "Od 450 do 1 000 je odměna po 50 pokusech (+30 Attack nebo +100 HP).",
     "Zbude 958 Runes. Nech si z nich i na denní úkol v Daily Quests."
    ],
    {
     "nadpis": "Tvých 5 run řádek po řádku"
    },
    {
     "runy": [
      {
       "n": "Luck",
       "z": "ok",
       "co": "Nechat, teď netočit",
       "r": [
        [
         "sk_hp",
         "Max HP +2 375",
         "ok"
        ],
        [
         "sk_star",
         "All Star Skills Damage +293",
         "mozna",
         "Max HP +%"
        ],
        [
         "sk_smart",
         "Battle XP Gain +10,7 %",
         "ok"
        ],
        [
         "i_warplate",
         "Armor droprate +9,2 %",
         "ok"
        ],
        [
         "sk_meteor",
         "Frost Meteor chance +43 %",
         "ne",
         "Egg Hatching Speed +%"
        ]
       ]
      },
      {
       "n": "Saviour",
       "z": "ok",
       "co": "Nechat, teď netočit",
       "r": [
        [
         "sk_hp",
         "Max HP +2 416",
         "ok"
        ],
        [
         "sk_shield",
         "Projectile Resistance +380",
         "ok"
        ],
        [
         "sk_shield",
         "Projectile Resistance +7,3 %",
         "ok"
        ],
        [
         "sk_shield",
         "Rear Damage Resistance +357",
         "ne",
         "Damage Resistance +%"
        ],
        [
         "sk_dodge",
         "Dodge +6,1 %",
         "ok"
        ]
       ]
      },
      {
       "n": "Recovery",
       "z": "ok",
       "co": "Nechat sadu, forge jen k milníku",
       "r": [
        [
         "sk_strongheart",
         "Healing Effect of Red Heart +487",
         "ok"
        ],
        [
         "sk_rear",
         "Rear Arrow +1 chance +27 %",
         "mozna",
         "Diagonal Arrows"
        ],
        [
         "x_vejce",
         "Egg Auto Hatching Speed +53 %",
         "ok"
        ],
        [
         "sk_hpplus",
         "HP Recovery Chance 1.5x +7,7 %",
         "mozna",
         "Giant nebo HP Drops"
        ],
        [
         "sk_multishot",
         "Multishot chance +33 %",
         "ok"
        ]
       ]
      },
      {
       "n": "Power",
       "z": "nechat",
       "co": "Nechat sadu, forge jen k milníku",
       "r": [
        [
         "sk_attack",
         "Attack +517",
         "ok"
        ],
        [
         "sk_critmaster",
         "Crit Damage +22,2 %",
         "ok"
        ],
        [
         "sk_headshot",
         "Damage to Airborne Units +5,1 %",
         "mozna",
         "Crit Chance +%"
        ],
        [
         "sk_attack",
         "All Damage +5 %",
         "ok"
        ],
        [
         "sk_elup",
         "Element Upgrade chance +32 %",
         "mozna",
         "Attack Speed +%"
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
     "nadpis": "Kdy při točení dát Swap"
    },
    {
     "karty": [
      {
       "o": "r_power",
       "n": "Power",
       "s": "50 pokusů",
       "t": "Jen kdyby padl Crit Chance spolu s All Damage aspoň 5 %.",
       "z": "ted"
      },
      {
       "o": "r_courage",
       "n": "Courage",
       "s": "50 pokusů",
       "t": "Jen kdyby padl vyšší Attack než +5,9 %.",
       "z": "ted"
      },
      {
       "o": "r_recovery",
       "n": "Recovery",
       "s": "netočit",
       "t": "Multishot i rychlejší líhnutí už máš.",
       "z": "ted"
      },
      {
       "o": "r_saviour",
       "n": "Saviour",
       "s": "netočit",
       "t": "Projectile Resistance i Dodge v procentech už máš.",
       "z": "nechat"
      },
      {
       "o": "r_luck",
       "n": "Luck",
       "s": "netočit",
       "t": "Počká na další Runes.",
       "z": "nechat"
      }
     ]
    },
    {
     "pozor": "Pevné číslo na prvním řádku klame, rozhodují procenta. Když si nejsi jistý, nabídku zavři křížkem a nech starou sadu."
    },
    {
     "nadpis": "Vyplatí se s točením na něco čekat?"
    },
    "Kvůli akcím ne, za Forge žádná letošní vánoční neodměňuje. Větší dávku ale nech na Rune Lv.15, dnes máš všech pět na Lv.13."
   ],
   "zdroj": "Tvoje videa 24. 12. 2026, společný plán Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře."
  },
  {
   "id": "pvp",
   "skupina": "Výbava",
   "ikona": "ev_duel",
   "nazev": "Hero Duel – postava na výhru",
   "znamka": "ted",
   "plna": [
    "heroduel24",
    "runypvp21"
   ],
   "plnaPozn": "Notebook staví na první místo Zeuse. Rešerše z japonské wiki dává prvního Wukonga, protože Zeus nemáš v žádném outfitu a bez něj je v PvP slabý. Rozhodnou to až tvoje zápasy.",
   "otazka": "Jak si co nejvíc zvýšit šanci na výhru v Hero Duel? Funguje to líp s Lv.1 kusy?",
   "kratce": "Trik s Lv.1 kusy fungoval dřív, od roku 2026 už ne: soupeř se losuje náhodně. Rozhoduje kvalita kusu, hvězdy hrdiny, outfit a skilly. Tobě stačí před zápasem přehodit dva kusy z batohu, zdarma.",
   "obrazky": [
    {
     "obr": "s_hd_batoh",
     "popis": "Oba kusy na výměnu ve tvém batohu, video z 24. 12.: Dragon's Ring místo Celestial Band a Expedition Locket místo Celestial Talisman. Pořadí v batohu se může posunout, podstatná je ikona.",
     "kde": "Equipment → My Collection"
    }
   ],
   "zdroj": "Zdroj: tvoje video 24. 12. 2026, archero.wiki, Archero Wiki by DQ, Gemini Notebook a Astra. (?) = ověřit ve hře.",
   "bloky": [
    {
     "nadpis": "Co si nasadit"
    },
    {
     "postava": {
      "stred": "postava_wukong",
      "popis": "Wukong ★4 v Golden Eyes Lv.29",
      "sloty": {
       "zbran": {
        "o": "i_might",
        "n": "Celestial Might M+2",
        "t": "Nejsilnější zbraň v PvP. Široký zásah, bije i přes zeď.",
        "z": "nech"
       },
       "ring1": {
        "o": "x_rg_dragon1",
        "n": "Dragon's Ring ALE",
        "t": "Z batohu místo Celestial Band. Crit a odolnost proti střelám. Stačí na Lv.1.",
        "z": "zmen"
       },
       "spirit1": {
        "o": "i_bat",
        "n": "Laser Bat TT+1",
        "t": "Spirity v Hero Duel nehrají. Nemusíš řešit.",
        "z": "nic"
       },
       "naramek": {
        "o": "i_bracer",
        "n": "Celestial Bracer M+2",
        "t": "Blesky na začátku a znovu při nízkém HP.",
        "z": "nech"
       },
       "zbroj": {
        "o": "i_warplate",
        "n": "Divine Insight: Warplate",
        "t": "Tlumí silné zásahy a léčí, když soupeře trefíš.",
        "z": "nech"
       },
       "ring2": {
        "o": "i_dring",
        "n": "Dragon's Ring M+2",
        "t": "Navíc bonus proti lidským hrdinům.",
        "z": "nech"
       },
       "spirit2": {
        "o": "i_bone",
        "n": "Bone Warrior TT",
        "t": "V Hero Duel nehraje.",
        "z": "nic"
       },
       "medailon": {
        "o": "x_lk_expedition",
        "n": "Expedition Locket LE",
        "t": "Z batohu místo Celestial Talisman. Jednou léčí pod 25 % HP. Stačí na Lv.1.",
        "z": "zmen"
       },
       "kniha": {
        "o": "i_book",
        "n": "Enlightenment M+1",
        "t": "Jediná kniha, která v PvP k něčemu je.",
        "z": "nech"
       }
      },
      "pod": [
       {
        "j": "Wings",
        "o": "w_nocturne",
        "n": "Nocturne Wings",
        "t": "Pomáhají léčení.",
        "z": "nech"
       },
       {
        "j": "Empyrium",
        "o": "e_scepter",
        "n": "Stardust Scepter",
        "t": "Druhý slot nech prázdný.",
        "z": "nech"
       }
      ]
     }
    },
    "Ulož si to jako vlastní sestavu (tlačítka 1, 2, 3 pod postavou) a po zápasech přepni zpátky. V kapitolách Expedition Locket ani druhý Dragon’s Ring nechceš.",
    {
     "nadpis": "Kterého hrdinu"
    },
    {
     "karty": [
      {
       "o": "h_wukong",
       "n": "Wukong ★4",
       "s": "první volba i podle Astry",
       "t": "Má outfit i hvězdy. Po zásahu nechává při pohybu oheň, takže nestůj.",
       "z": "ano"
      },
      {
       "o": "h_iris",
       "n": "Iris ★3",
       "s": "druhá volba",
       "t": "Outfit Merry Christmas jednou zachrání při 18 % HP. S Expedition Locket máš dvě záchrany.",
       "z": "mozna"
      },
      {
       "o": "h_zeus",
       "n": "Zeus ★2",
       "s": "jen na zkoušku",
       "t": "Notebook ho dává prvního, ale počítá s outfitem, který nemáš. Kvůli Duelu ho nekupuj.",
       "z": "mozna"
      }
     ]
    },
    "Rozhodne zkouška: Wukong a Zeus po 30 zápasech, stejná výbava, střídej je po pěti. Po deseti zápasech je rozdíl 6:4 a 5:5 jen náhoda. Iris přidej, jen když máš outfit Merry Christmas.",
    {
     "nadpis": "Proč už neplatí trik s Lv.1"
    },
    [
     "Dřív hra hledala soupeře podle ATK a HP. Kdo měl silný kus na Lv.1, vypadal slabě a dostal slabšího soupeře.",
     "Od roku 2026 se losuje náhodně, i proti mnohem silnějším. Schválně nic nesnižuj ani nesundávej.",
     "Co z toho zbylo: level kusu v Duelu skoro nehraje. Oba kusy z batohu proto nech na Lv.1 a svitky do nich nedávej."
    ],
    {
     "nadpis": "Které skilly brát"
    },
    {
     "tiery": [
      {
       "t": "Ber",
       "popis": "skoro vždy",
       "s": [
        "bouncy",
        "front",
        "dwarf",
        "blaze",
        "elup"
       ]
      },
      {
       "t": "Dobré",
       "popis": "když není nic lepšího",
       "s": [
        "meteor",
        "strike",
        "circle"
       ]
      },
      {
       "t": "Podle situace",
       "popis": "přečti si popis u ikony",
       "s": [
        "diagonal",
        "shield",
        "hp",
        "bolt",
        "price"
       ]
      },
      {
       "t": "Neber",
       "popis": "v PvP nefungují",
       "s": [
        "giant",
        "poison",
        "critaura",
        "spdaura"
       ]
      }
     ]
    },
    "Pro Wukonga v tomhle pořadí: oheň, Element Upgrade, Dwarf, Bouncy Wall, Front Arrow, jeden Circle. Element Upgrade ber jen, když už máš oheň nebo led.",
    {
     "nadpis": "Jak hrát"
    },
    [
     "Nemíří se samo. Střela letí směrem šipky ve chvíli, kdy pustíš prst. Krátké rychlé tahy střílejí nejrychleji.",
     "Na začátku běž ke svítícímu kruhu (energy echo). Dvě vteřiny v něm dají na chvíli sílu nebo léčení.",
     "S kladivem jdi na tělo a hýbej se. Soupeřem se dá projít.",
     "Při nízkém HP utíkej a nech Expedition Locket léčit.",
     "Po prohře s mnohem silnějším soupeřem pár minut počkej, ať ho nevylosuješ znovu.",
     "Nehraj přes VPN, hrozí za to zákaz."
    ],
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
     "nadpis": "Co z Hero Duel zůstane napořád"
    },
    {
     "karty": [
      {
       "o": "ev_duel",
       "n": "200 zápasů za gemy",
       "s": "Attack +150",
       "t": "Medaile, stačí zápasy odehrát. Kolik jich máš, uvidíš v medailích.",
       "z": "cil"
      },
      {
       "o": "ev_duel",
       "n": "50 výher",
       "s": "Attack +70",
       "t": "Druhá medaile.",
       "z": "cil"
      },
      {
       "o": "h_shade",
       "n": "Shade – Crimson Blade",
       "s": "3 000 Honor Stones",
       "t": "Attack +120 všem hrdinům. Máš 798, při deseti zápasech denně asi 9 dní.",
       "z": "cil"
      }
     ]
    },
    {
     "pozor": "Jistá výhra to nebude. Podle wiki se hráč bez velkých plateb do plusu v gemech skoro nedostane, i s dobrou sestavou. Hraj kvůli medailím a Honor Stones."
    },
    {
     "odkaz": [
      [
       "runy",
       "Runy"
      ],
      [
       "obchody",
       "Obchody"
      ],
      [
       "tab:cil",
       "Cíl účtu"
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
   "kratce": "Tři žluté totemy máš na +4. Když po porovnání zůstal nasazený žlutý Griffin's Heart, dej ho taky na +4, jinak popel nech. Zbývá ti ho asi 2 700. Krabice zatím neotvírej.",
   "plnaPozn": "Obě odpovědi jsou ze 13. 12. Zásoba popela, nasazené kusy a rady ke krabicím v nich už neplatí.",
   "obrazky": [
    {
     "obr": "s_totemy3",
     "popis": "Starší snímek z 21. 12. Tři žluté jsou dnes na +4. Dragon a Pet jsou zamčené.",
     "kde": "Talent → Totem"
    }
   ],
   "bloky": [
    {
     "nadpis": "Kde jsi"
    },
    {
     "karty": [
      {
       "o": "tt_equip",
       "n": "Equipment · Skyborne Armor",
       "s": "+4",
       "t": "Equipment Base Stats 36 %.",
       "z": "ok"
      },
      {
       "o": "tt_relic",
       "n": "Relic · Earthborne Relic",
       "s": "+4",
       "t": "Relic Base Stats 42 % a nový řádek.",
       "z": "ok"
      },
      {
       "o": "tt_hero",
       "n": "Hero · Oathblade's Vow",
       "s": "+4",
       "t": "Hero Skin Stats 42 %.",
       "z": "ok"
      },
      {
       "o": "tt_jewel",
       "n": "Jewel · žlutý Griffin's Heart",
       "s": "+2 → +4 · 220 popela",
       "t": "Jen když po porovnání vyhrál nad fialovým. Když zůstal fialový, nedávej do něj nic a počkej na lepší kus.",
       "z": "ted"
      },
      {
       "o": "tt_box",
       "n": "Čtyři krabice",
       "s": "zavřené",
       "t": "1 na Dragon totem po N100-40, 1 na Pet totem po N120-20, 1 na nejslabší místo a 1 do zásoby.",
       "z": "nechat"
      }
     ]
    },
    "Další krok je pátá pozice, ta se otevře po Normal 100-40.",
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
     "Popel z Clan Shopu teď nepotřebuješ.",
     "Nasazené totemy zamkni zámečkem, ať je nerozebereš hromadně.",
     "Žluté totemy padají jen od N81, H76 a i26. U tebe tedy N81 až N96 v Quick Raidu.",
     "Reforge jde jen u žlutého na +4."
    ]
   ],
   "zdroj": "Tvoje videa 24. 12. 2026, společný plán Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře."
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
   "plnaPozn": "Celá odpověď je z 13. 12. (level 54). Dva Laser Bat Perfect Epic jsi mezitím dal do Refine.",
   "otazka": "Co dál s oltáři?",
   "kratce": "Equipment Altar je na 56 z 60. Na další level chybí 91 Bloodthirst Stone, nekupuj je za body ani za gemy. Svitky zbroje stačí, 400 jich nech stranou.",
   "obrazky": [
    {
     "obr": "s_equip_altar",
     "popis": "Starší snímek z 21. 12., dnes je level 56.",
     "kde": "Talent → Altar"
    },
    {
     "obr": "s_hero_altar",
     "popis": "Hero Altar 60/60. Starší snímek, Bloodthirst Stone máš dnes 259.",
     "kde": "Talent → Altar → Hero Altar → Sacrifice"
    }
   ],
   "bloky": [
    {
     "karty": [
      {
       "o": "o_equip",
       "n": "Equipment Altar",
       "s": "56 / 60",
       "t": "Level 57: 350 Bloodthirst Stone (máš 259) a 400 svitků zbroje (po Refine zbylo asi 421). Dá +22 Attack a +108 HP.",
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
       "t": "Otevře se s 5 Radiant relikviemi na ★6, máš jednu. Bloodthirst Stone budeš potřebovat i tam.",
       "z": "cil"
      }
     ]
    },
    [
     "Na 60 chybí 1 141 Bloodthirst Stone (výpočet), potom ještě 800 svitků prstenů a 400 duchů. Svitky máš.",
     "Bloodthirst Stone dává Evil Dungeon, Hero kapitoly a Guard the Crystal.",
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
   "zdroj": "Tvoje video 24. 12. 2026, společný plán (Claude, Gemini Notebook a Astra), archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře."
  },
  {
   "id": "hrdinove",
   "skupina": "Hrdina a pomocníci",
   "ikona": "x_g12",
   "nazev": "Hrdinové – jak dál",
   "znamka": "ted",
   "otazka": "Koho vylepšit a jak pokračovat, aby to dalo co nejvíc Wukongovi?",
   "kratce": "Dragon Girl máš na ★3. Teď šetři na Wukongův Hero Assist Lv.30, chybí mu 28 úlomků a 12 fialových Trialstone. Krabice s úlomky hrdinů zatím neotevírej.",
   "obrazky": [
    {
     "obr": "s_assist",
     "popis": "Starší snímek z 21. 12. Dnes je místo Shade nasazená Raidara: Shari 39, Bobo 39, Raidara 29.",
     "kde": "Hero → Wukong → Hero Assist"
    },
    {
     "obr": "s_box_legend2",
     "popis": "Hero Shard Legend Luxury Giftbox: Dragon Girl dá ×10. Zatím ji neotevírej.",
     "kde": "Equipment → Backpack Favorite → Gift Pouch"
    }
   ],
   "bloky": [
    {
     "nadpis": "Jeden cíl, na který teď šetřit"
    },
    {
     "karty": [
      {
       "o": "h_wukong",
       "n": "Wukong v Hero Assist na Lv.30",
       "s": "32/60 úlomků · 38/50 fialových Trialstone",
       "t": "Attack +85, HP +340 a po zásahu na chvíli vyšší Attack a Dodge. Trialstone kup po 28. 12. v Soulstone Shopu, Soulstones dá Ancient Maze.",
       "z": "cil"
      }
     ]
    },
    "Hotovo: Dragon Girl, Raidara a Bonnie na ★3, Stella na Lv.60, Raidara v Hero Assist i medaile za hrdiny na ★3.",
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
       "Jeho vlastní Hero Assist",
       "všechno",
       "Lv.29 mu dává 1 281 Attack"
      ],
      [
       "Tři pomocníci v Hero Assist",
       "16 až 18 % jejich statů",
       "Shari, Bobo a Raidara; i s Wukongem celkem 1 722 Attack a 6 774 HP"
      ],
      [
       "Bonusy všem hrdinům",
       "celé, i bez nasazení",
       "proto je dalším cílem Dragon Girl (Attack +260)"
      ]
     ]
    },
    {
     "nadpis": "Další cíle v pořadí"
    },
    {
     "tab": [
      [
       "Kdy",
       "Cíl",
       "Co chybí",
       "Co to dá"
      ],
      [
       "Leden až únor",
       "Wukong Hero Assist Lv.30",
       "28 úlomků a 12 fialových Trialstone (máš 32/60 a 38/50)",
       "Attack +85, po zásahu vyšší Attack a Dodge"
      ],
      [
       "Potom",
       "Dragon Girl Hero Assist Lv.20",
       "dalších 40 úlomků a 20 fialových Trialstone",
       "všem Attack +260"
      ],
      [
       "Průběžně",
       "Shari Hero Assist Lv.40",
       "15 úlomků a 67 zelených Trialstone (máš 105/120 a 33/100)",
       "všem Damage to normal enemies +5 %"
      ],
      [
       "Dlouhodobě",
       "Onir ★7",
       "141 úlomků (máš 259/400)",
       "všem Projectile Resistance +10 %"
      ]
     ]
    },
    [
     "Fialové Trialstone (Eternal) kup po 28. 12. 17:00 v Soulstone Shopu: až 15 kusů za 480 Soulstones. Máš jich 8, takže nejdřív Ancient Maze.",
     "Taize ani Elaine fialové Trialstone teď nedávej, na Lv.10 pomůžou jen samy sobě.",
     "Luxury krabici a 2 oranžové nech pro Dragon Girl.",
     "3 fialové krabice (1 Elite, 2 Choice) nech pro Shari na Lv.40, Dragon Girl v nich není.",
     "Úlomky Wukonga jen na Hero Assist Lv.30. ★5 chce 120 stejných úlomků, počká."
    ],
    {
     "nadpis": "Všichni tvoji hrdinové"
    },
    {
     "karty": [
      {
       "o": "h_wukong",
       "n": "Wukong ★4",
       "s": "Lv.110 · 32/120",
       "t": "Úlomky šetři na Hero Assist Lv.30, ★5 až potom.",
       "z": "cil"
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
       "s": "Lv.80 · 259/400",
       "t": "★7 dá všem Projectile Resistance +10 %.",
       "z": "cil"
      },
      {
       "o": "h_phoren",
       "n": "Phoren ★5",
       "s": "Lv.60 · 93/250",
       "t": "Outfit máš."
      },
      {
       "o": "h_urasil",
       "n": "Urasil ★5",
       "s": "Lv.60 · 9/250",
       "t": "★5 hotová, dál nespěchá.",
       "z": "nechat"
      },
      {
       "o": "h_helix",
       "n": "Helix ★5",
       "s": "Lv.90 · 46/250",
       "t": "★5 hotová, dál nespěchá.",
       "z": "nechat"
      },
      {
       "o": "h_meowgik",
       "n": "Meowgik ★5",
       "s": "Lv.90 · 15/250",
       "t": "★5 hotová, dál nespěchá.",
       "z": "nechat"
      },
      {
       "o": "h_ayana",
       "n": "Ayana ★5",
       "s": "Lv.90 · 75/250",
       "t": "★5 hotová, dál nespěchá.",
       "z": "nechat"
      },
      {
       "o": "h_taranis",
       "n": "Taranis ★4",
       "s": "Lv.60 · 133/150",
       "t": "Farmení. Na ★5 chybí 17 úlomků."
      },
      {
       "o": "h_shari",
       "n": "Shari ★4",
       "s": "Lv.90 · 105/150",
       "t": "Pomocnice Wukonga. Do Hero Assist Lv.40 chybí 15 úlomků.",
       "z": "cil"
      },
      {
       "o": "h_rolla",
       "n": "Rolla ★4",
       "s": "Lv.60 · 57/150",
       "t": "Odolnosti pro konec hry."
      },
      {
       "o": "h_bobo",
       "n": "Bobo ★3",
       "s": "Lv.74 · 0/80",
       "t": "Pomocník Wukonga, Hero Assist Lv.39. Krabice kvůli němu neotevírej.",
       "z": "ok"
      },
      {
       "o": "h_bonnie",
       "n": "Bonnie ★3",
       "s": "Lv.80 · 29/80",
       "t": "Hero Assist Lv.20 má nejspíš hotový (?).",
       "z": "ok"
      },
      {
       "o": "h_raidara",
       "n": "Raidara ★3",
       "s": "Lv.63 · 28/80",
       "t": "Nasazená v Hero Assist, Lv.29.",
       "z": "ok"
      },
      {
       "o": "h_sylvan",
       "n": "Sylvan ★3",
       "s": "Lv.60 · 42/80",
       "t": "Sbírat."
      },
      {
       "o": "h_ophelia",
       "n": "Ophelia ★3",
       "s": "Lv.60 · 27/80",
       "t": "★3 hotová."
      },
      {
       "o": "h_shingen",
       "n": "Shingen ★3",
       "s": "Lv.60 · 19/80",
       "t": "★3 hotová."
      },
      {
       "o": "h_atreus",
       "n": "Atreus ★3",
       "s": "Lv.60 · 8/80",
       "t": "★3 hotová."
      },
      {
       "o": "h_iris",
       "n": "Iris ★3",
       "s": "Lv.60 · 7/80",
       "t": "★3 hotová."
      },
      {
       "o": "h_aquea",
       "n": "Aquea ★3",
       "s": "Lv.60 · 23/80",
       "t": "Hero Assist Lv.20 dá všem Attack +200, chybí 17 úlomků. Fialové Trialstone teď patří Wukongovi.",
       "z": "nechat"
      },
      {
       "o": "h_ryan",
       "n": "Ryan ★3",
       "s": "Lv.80 · 12/80",
       "t": "Sbírat."
      },
      {
       "o": "h_shade",
       "n": "Shade ★3",
       "s": "Lv.80 · 7/80",
       "t": "Místo Shade je v Hero Assist nasazená Raidara.",
       "z": "nechat"
      },
      {
       "o": "h_dragongirl",
       "n": "Dragon Girl ★3",
       "s": "Lv.60 · 0/80 (?)",
       "t": "Hero Assist Lv.20 až po Wukongovi, chce 40 úlomků.",
       "z": "cil"
      },
      {
       "o": "h_melinda",
       "n": "Melinda ★2",
       "s": "Lv.61 · 35/40",
       "t": "Vánoční outfit už máš."
      },
      {
       "o": "h_elaine",
       "n": "Elaine ★2",
       "s": "Lv.60 · 27/40",
       "t": "Hero Assist Lv.20 dá všem Max HP +770. Teď ne.",
       "z": "nechat"
      },
      {
       "o": "h_taiga",
       "n": "Taiga ★2",
       "s": "Lv.80 · 23/40",
       "t": "Teď nic, Hero Assist nech být.",
       "z": "nechat"
      },
      {
       "o": "h_lina",
       "n": "Lina ★2",
       "s": "Lv.60 · 10/40",
       "t": "Bonus Attack +60 už máš.",
       "z": "ok"
      },
      {
       "o": "h_gugu",
       "n": "Gugu ★2",
       "s": "Lv.80 · 7/40",
       "t": "Dlouhodobý cíl pro Hero Assist.",
       "z": "cil"
      },
      {
       "o": "h_blazo",
       "n": "Blazo ★1",
       "s": "Lv.80 · 16/20",
       "t": "★2 dá Damage to Ground Units +80 všem, chybí 4. Krabice na něj nedávej.",
       "z": "cil"
      },
      {
       "o": "h_stella",
       "n": "Stella ★0",
       "s": "Lv.60 · 2/10",
       "t": "Lv.60 hotový. ★2 dá všem Rear Damage Resistance +3 %.",
       "z": "ok"
      }
     ]
    },
    "King Arthur (13 z 50) a Athena (19 z 50) zatím chybí. Kvůli Atheně gemy neutrácej.",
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
   "zdroj": "Tvoje videa 24. 12. 2026, společný plán Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře.",
   "plna": [
    "hrdinove21",
    "co_hrdinove",
    "hrdinove"
   ],
   "plnaPozn": "První text je z 21. 12., další dva jsou starší. Neplatí z nich pořadí hrdinů ani rady, komu dát krabice s úlomky: teď jsou pro Dragon Girl a Shari."
  },
  {
   "id": "mazlicci",
   "skupina": "Hrdina a pomocníci",
   "ikona": "x_g36",
   "nazev": "Mazlíčci",
   "znamka": "ted",
   "otazka": "Které mazlíčky nasadit a do koho dát Pet Snack a Core?",
   "kratce": "Cíl je dnešní trojice Capy, Unicorn a Penguin až do Mythic. Teď zvedni Penguina na Lv.80, zbylý Pet Snack dej Unicornovi a kup 2× Fiery Frog. Pet truhly nech na Pet Chest Carnival a Core nedávej nikomu jinému.",
   "plna": [
    "co_mazlicci",
    "mazlicci_deploy"
   ],
   "plnaPozn": "Obě odpovědi jsou ze 13. 12. Levely, počty a nákupy v nich už neplatí.",
   "obrazky": [
    {
     "obr": "s_pety",
     "popis": "Starší snímek z 21. 12., sestava platí: nahoře Assist, pod nimi Deploy, dole odpočívající.",
     "kde": "Equipment → Pet"
    }
   ],
   "bloky": [
    {
     "nadpis": "Co teď a co nechat"
    },
    {
     "cislovat": true,
     "karty": [
      {
       "o": "p_penguin",
       "n": "Polar Penguin King Lv.79 → 80",
       "s": "600 z 4 114 Pet Snack · 500 000 zlata",
       "t": "All Heroes Damage to Mobs +5 %. Dalších 1 000 Pet Snack denně dá Pirate Ship za 200.",
       "z": "ted"
      },
      {
       "o": "p_cat",
       "n": "Nightstar Cat: Evolution ne",
       "s": "stojí 4 Core",
       "t": "Dá jen All Pet Attack +1 %. Core brzdí celou trojici, máš jich 16 a do Legendary chybí asi 115.",
       "z": "ne"
      },
      {
       "o": "c_pet",
       "n": "Pet Chest",
       "s": "13 klíčů, s Lucky Ball 18",
       "t": "Nech zavřené do Pet Chest Carnival, odhadem polovina února až začátek března. Zvýšená šance je u Pet truhly pořád, čekáním o nic nepřijdeš.",
       "z": "nechat"
      },
      {
       "o": "p_frog",
       "n": "Pet Shop: 2× Fiery Frog",
       "s": "30 ze 127 mincí · do 27. 12. 17:00",
       "t": "Bude 30/30, potom mu dej hvězdu: Kindred Skill Pyromaniac.",
       "z": "ted"
      },
      {
       "o": "x_g35",
       "n": "Core v tomhle pořadí",
       "s": "Penguin 10 → Unicorn 15 → Capy 10",
       "t": "Penguinovi chybí 5 úlomků, potom dostane modrou hvězdu a skill Penguin Sword.",
       "z": "cil"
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
       "s": "Lv.81 · ★4 modrá · 11/40",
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
       "t": "Na modrou hvězdu chce 10 Core a chybí mu 5 úlomků.",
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
       "t": "Core až po trojici.",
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
       "s": "Lv.40 · ★3 modré · 23/30",
       "t": "Chybí 7 úlomků, v Pet Shopu za 160 mincí. Na to nemáš.",
       "z": "nechat"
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
       "s": "Lv.40 · ★2 fialové · 26/30",
       "t": "Hvězda z Pet Shopu.",
       "z": "ted"
      },
      {
       "o": "p_worm",
       "n": "Thunderworm · A",
       "s": "Lv.40 · ★5 modrých · 0/25",
       "t": "Lv.40 hotový.",
       "z": "ok"
      },
      {
       "o": "p_turtle",
       "n": "Amethyne Turtle · A",
       "s": "Lv.40 · ★3 zelené · 9/10",
       "t": "Lv.40 hotový, na hvězdu chybí 1 úlomek.",
       "z": "ok"
      },
      {
       "o": "p_butterfly",
       "n": "Spirit Butterfly · A",
       "s": "Lv.40 · ★1 fialová · 11/30",
       "t": "Nechat."
      },
      {
       "o": "p_fox",
       "n": "Starfire Fox · SS",
       "s": "3/80",
       "t": "Nezačínej ho, stál by Core pro celou trojici.",
       "z": "cil"
      },
      {
       "o": "p_phoenix",
       "n": "Firebask Phoenix · SS",
       "s": "3/80",
       "t": "Nezačínej ho."
      }
     ]
    },
    {
     "pozor": "Mazlíčky nejde resetovat. Přes Lv.40 u těch odpočívajících nejdi, další bonus pro všechny hrdiny je až na Lv.80."
    }
   ],
   "zdroj": "Tvoje videa 24. 12. 2026 (detail všech mazlíčků), Gemini Notebook a Archero Wiki by DQ."
  },
  {
   "id": "draci",
   "skupina": "Hrdina a pomocníci",
   "ikona": "x_dr_shadex",
   "nazev": "Draci – cíl a tier list",
   "znamka": "ted",
   "plna": [
    "draci24",
    "hrdinove21",
    "co_draci",
    "co_opravy"
   ],
   "plnaPozn": "První text je tier list notebooku z 24. 12. Ostatní jsou starší a neplatí z nich rady obětovat Mistariona a šetřit klíče na Magmara.",
   "otazka": "Kam s draky mířím, co si nechat a kdy teprve spojovat SS sochy?",
   "kratce": "Truhly, Shadexe i Magmara máš podle odškrtnutých úkolů hotové. Teď nic dalšího nespojuj a pošli mi snímek draků, ať vím, co padlo. Další v pořadí je Swordian, potom jeden SS drak na Legendary.",
   "obrazky": [
    {
     "obr": "s_drak",
     "popis": "Starší snímek z 21. 12.: Magmar 48, Shadex 60, Geogon 56. Od té doby jsou povýšení.",
     "kde": "Equipment → Dragon Magic"
    },
    {
     "obr": "s_promote",
     "popis": "Promote, starší snímek. Tečka jen říká, že spojení jde, ne že je dobré.",
     "kde": "Dragon Magic → Promote"
    }
   ],
   "zdroj": "Zdroj: tvoje video 24. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook a Astra. (?) = ověřit ve hře.",
   "bloky": [
    {
     "nadpis": "Kam to celé míří"
    },
    {
     "karty": [
      {
       "o": "x_dr_shadex",
       "n": "Shadex na Ancient Legendary",
       "s": "odškrtnuto 24. 12., stupeň ověřím ze snímku",
       "t": "Na Legendary ti na 10 až 12 sekund skoro nevadí dotyk bosse, s magií Lv.7 máš i Crit Chance +50 %. V pozdních kapitolách část dotykového poškození projde.",
       "z": "ok"
      },
      {
       "o": "x_dr_swordian",
       "n": "Swordian na Legendary",
       "s": "chybí 1 Swordian Epic a 2 libovolné S Epic",
       "t": "Dá nejvíc poškození do bosse. Spotřebuje i Geogona, toho už Shadex vystřídal.",
       "z": "cil"
      },
      {
       "o": "x_dr_voideon",
       "n": "SS drak: Voideon na Legendary",
       "s": "chybí 1 Voideon a asi 8 dalších SS Epic (?)",
       "t": "Počítá se s tím, že si Magmara i Mistariona necháš. Cesta na rok i déle, do té doby slouží Magmar. Když dřív složíš celé Thunderfrost Wings na Legendary, vezmeš je.",
       "z": "cil"
      }
     ]
    },
    {
     "nadpis": "Co dál a v jakém pořadí"
    },
    {
     "cislovat": true,
     "karty": [
      {
       "o": "x_dr_shadex",
       "n": "Vyfotit draky",
       "s": "batoh se sochami a tři nasazení",
       "t": "Podle toho řeknu, co z truhel nechat a co je materiál.",
       "z": "ted"
      },
      {
       "o": "x_dr_shadex",
       "n": "Shadexovi zvednout magii na Lv.7",
       "s": "470 Exquisite Dragonite",
       "t": "Teprve ta dá Crit Chance +50 %. Jestli jsi to udělal rovnou s povýšením, přeskoč to.",
       "z": "ted"
      },
      {
       "o": "x_dr_magmar",
       "n": "Magmarovi magii na 5/5",
       "s": "150 Splendid Dragonite",
       "t": "Dá odolnost ohni. Splendid Dragonite přijde časem, nekupuj ho.",
       "z": "cil"
      },
      {
       "o": "x_dr_swordian",
       "n": "Swordian",
       "s": "až padne první Swordian Epic",
       "t": "Dva z trojice Necrogon, Necrogon a Geogon jdou rovnou do něj. Do té doby je nespojuj.",
       "z": "cil"
      },
      {
       "o": "x_key_dragon",
       "n": "Zbylých asi 80 Dragon klíčů",
       "s": "na příští zvýšenou šanci",
       "t": "Odhadem mezi polovinou února a začátkem dubna. Z passů do 4. 1. přibude 30.",
       "z": "nechat"
      }
     ]
    },
    {
     "nadpis": "Co z truhel padlo a co s tím"
    },
    {
     "tab": [
      [
       "Padne",
       "Co s ním"
      ],
      [
       "Shadex",
       "nech každého, i zeleného, je na další stupně"
      ],
      [
       "Swordian",
       "nech každého, i modrého"
      ],
      [
       "Thunderfrost Wings",
       "nech všechny, tři stejné otevřou druhou cestu k SS drakovi"
      ],
      [
       "Voideon",
       "nech, je to základ cíle"
      ],
      [
       "Auspicious Mistarion",
       "nech, hraje hned"
      ],
      [
       "Viridax, Starrite, druhý Magmar",
       "nech, budou materiál na SS draka"
      ],
      [
       "Geogon, Necrogon, Ferron v Epic",
       "schovej na Swordiana"
      ],
      [
       "Dominus, Jadeon, Noxion v Epic",
       "spojuj jen stejné se stejnými; zlatou Noxion nech na Shadexe"
      ]
     ]
    },
    {
     "pozor": "Zlaté A sochy (Infernox, Stormra, Glacion) nespojuj, i když u nich svítí tečka. Stormra slouží v Expedition. Noxion patří Shadexovi, jestli ho ještě máš."
    },
    {
     "nadpis": "Tier list draků"
    },
    "Pořadí pro tvoji fázi hry a zbraň na dálku. Rozhoduje kvalita: Shadex je na Perfect Epic slabý a od Legendary špička.",
    {
     "tierKarty": [
      {
       "t": "S",
       "popis": "cíl, většinou od Legendary",
       "k": [
        {
         "o": "x_dr_shadex",
         "n": "Shadex",
         "s": "A · od Legendary",
         "t": "Dotyk mu skoro nevadí, s magií Lv.7 Crit Chance +50 %.",
         "z": "cil"
        },
        {
         "o": "x_dr_swordian",
         "n": "Swordian",
         "s": "S · od Legendary",
         "t": "Nejvíc poškození do bosse.",
         "z": "cil"
        },
        {
         "o": "x_dr_voideon",
         "n": "Voideon",
         "s": "SS · od Legendary",
         "t": "Portály na celou místnost, z dálky skoro dvojnásobné poškození.",
         "z": "cil"
        },
        {
         "o": "x_dr_thunderfrost",
         "n": "Thunderfrost Wings",
         "s": "SS · od Legendary",
         "t": "Nejlepší na vlny a ničí střely. Na bosse slabý.",
         "z": "cil"
        },
        {
         "o": "x_dr_mistarion",
         "n": "Auspicious Mistarion",
         "s": "SS · dobrý už v Epic",
         "t": "Vysoké staty a nižší přijaté poškození, i v Infernu.",
         "z": "ok"
        }
       ]
      },
      {
       "t": "A",
       "popis": "silní už od Perfect Epic",
       "k": [
        {
         "o": "x_dr_magmar",
         "n": "Magmar",
         "s": "SS · od Perfect Epic",
         "t": "Doplňuje manu ostatním, s magií Lv.5 dá odolnost ohni +30 %.",
         "z": "ok"
        },
        {
         "o": "x_dr_necrogon",
         "n": "Necrogon",
         "s": "S · od Perfect Epic",
         "t": "Odolnost proti střelám. V Infernu nefunguje.",
         "z": "mozna"
        }
       ]
      },
      {
       "t": "B",
       "popis": "na jednu věc",
       "k": [
        {
         "o": "x_dr_geogon",
         "n": "Geogon",
         "s": "S · materiál na Swordiana",
         "t": "Krátký štít. V pozdních kapitolách rychle praskne.",
         "z": "ok"
        },
        {
         "o": "x_dr_stormra",
         "n": "Stormra",
         "s": "A · Expedition, farmení",
         "t": "Levná magie, která si cíl najde sama.",
         "z": "ok"
        },
        {
         "o": "x_dr_glacion",
         "n": "Glacion",
         "s": "A",
         "t": "Dech zastavuje střely.",
         "z": "mozna"
        },
        {
         "n": "Ferron",
         "s": "S",
         "t": "Crit Damage, ale těžko se trefuje.",
         "z": "mozna"
        },
        {
         "o": "x_dr_infernox",
         "n": "Infernox",
         "s": "A",
         "t": "Oheň do bosse.",
         "z": "mozna"
        }
       ]
      },
      {
       "t": "C",
       "popis": "materiál",
       "k": [
        {
         "o": "x_dr_jadeon",
         "n": "Jadeon",
         "s": "A · zlato od Legendary",
         "t": "Dobrý jedině na farmení zlata.",
         "z": "nechat"
        },
        {
         "o": "x_dr_noxion",
         "n": "Noxion",
         "s": "A",
         "t": "Slabý jed, zlevní magii ostatním.",
         "z": "nechat"
        },
        {
         "o": "x_dr_starrite",
         "n": "Starrite",
         "s": "SS · máš jednoho",
         "t": "Meteory padají náhodně a jsou drahé.",
         "z": "nechat"
        },
        {
         "o": "x_dr_viridax",
         "n": "Viridax",
         "s": "SS",
         "t": "Jeho golemové zastavují i tvoje střely.",
         "z": "nechat"
        },
        {
         "o": "x_dr_dominus",
         "n": "Dominus",
         "s": "A",
         "t": "Krátký bonus za hodně many.",
         "z": "nechat"
        }
       ]
      }
     ]
    },
    {
     "nadpis": "Koho kam nasadit"
    },
    {
     "tab": [
      [
       "Kde",
       "Koho teď",
       "Nakonec"
      ],
      [
       "Normal a Hero",
       "Shadex, Magmar, Mistarion (?)",
       "Shadex, Swordian, Voideon"
      ],
      [
       "Inferno",
       "Shadex, Magmar, Mistarion (?)",
       "Shadex, Mistarion, Voideon"
      ],
      [
       "Expedition a obrana věže",
       "jeden drak Stormra Legendary",
       "stejně"
      ],
      [
       "Hero Duel",
       "draci oficiálně neplatí",
       "kvůli němu nic nestav"
      ]
     ]
    },
    {
     "nadpis": "Proč jsem ti dřív radil jinak"
    },
    [
     "Shadex: na Perfect Epic byl slabý, proto měl na chvíli do batohu. Od Legendary už zůstane. Rozebrat ho nesmíš nikdy.",
     "Geogon: držel jen jako štít, než bude Shadex. Úplně nakonec skončí ve Swordianovi.",
     "Voideon: na dopoledním videu to nebyl on. Fialový drak s tmavými rohy a znakem vah je Starrite. Jestli padl z 88 truhel, uvidím ze snímku.",
     "Klíče: radil jsem čekat na zvýšenou šanci na Magmara nebo Voideona. Voideon v ní byl naposledy v květnu 2023 a Magmar v prosinci 2023, takže to byla špatná rada."
    ],
    {
     "nadpis": "Kolik truhel to ještě stojí"
    },
    "Swordian Legendary vyjde polovině hráčů do 285 truhel a Voideon až kolem 460, počítáno i s 88, které už máš otevřené. Je to výpočet ze šancí v datech hry, ne slib. Proto je to cíl na dlouho a klíče otevírej jen při zvýšené šanci.",
    {
     "nadpis": "Kde se zdroje neshodnou"
    },
    {
     "tab": [
      [
       "Drak",
       "Tahle karta",
       "Notebook",
       "Astra"
      ],
      [
       "Magmar",
       "A",
       "S+",
       "nejvyšší"
      ],
      [
       "Geogon",
       "B",
       "A",
       "nejvyšší"
      ],
      [
       "Necrogon",
       "A",
       "S+",
       "druhá skupina"
      ],
      [
       "Viridax",
       "C",
       "C",
       "druhá skupina"
      ],
      [
       "Stormra, Glacion",
       "B",
       "A",
       "druhá skupina"
      ]
     ]
    },
    "U Shadexe, Swordiana, Voideona, Mistariona a Thunderfrost Wings se shodneme všichni tři. Geogona řadím níž, protože jeho štít v pozdních kapitolách rychle praskne.",
    {
     "odkaz": [
      [
       "tab:cil",
       "Cíl účtu"
      ],
      [
       "klice",
       "Klíče a krabice"
      ],
      [
       "dragonklice",
       "Kde brát Dragon klíče"
      ]
     ]
    }
   ]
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
   "kratce": "Tři hvězdy relikvií máš hotové. Teď zvedni Bouncy Wall na ★3, knihy na něj dá Pirate Ship za 700. Jediný Vision Stone patří do Toxic Strike, Winged Breath do Nocturne Wings.",
   "obrazky": [
    {
     "obr": "s_kridla",
     "popis": "Starší snímek z 21. 12., dnes Lv.70 a 693/825 Winged Breath.",
     "kde": "Equipment → Wings"
    },
    {
     "obr": "s_sigil",
     "popis": "Strom Faith, starší snímek. Dnes level 36, 1 085/1 650.",
     "kde": "Equipment → Sigil → Faith"
    },
    {
     "obr": "s_relikvie",
     "popis": "Starší snímek z 21. 12., dnes Supreme 2/7, Holy 13/43.",
     "kde": "Talent → Relic"
    }
   ],
   "bloky": [
    {
     "nadpis": "Relikvie: 2 827 Starlight Stone"
    },
    {
     "tab": [
      [
       "Krok",
       "Cena",
       "Co dá"
      ],
      [
       "Challenger Headband, Pirate's Shank na ★5 a Holy Water na ★3",
       "hotovo",
       "Attack, Damage to Mobs, Attack po srdci"
      ],
      [
       "1. Challenger Headband +8 → +17",
       "nejvýš 840 kamenů",
       "Attack"
      ],
      [
       "2. Pirate's Shank +12 → +17",
       "580 kamenů",
       "Damage to Mobs"
      ],
      [
       "3. Spirit Bait Pouch +7 → +12",
       "390 kamenů",
       "Attack, Projectile Resistance"
      ],
      [
       "4. Talon Pendant +7 → +12",
       "390 kamenů",
       "Attack, poškození létajících"
      ],
      [
       "5. Dragon Eye +7 → +12",
       "390 kamenů",
       "Attack, poškození střelců"
      ]
     ]
    },
    "Levely jsi odložil na později a nic tím neztrácíš. Dohromady stojí asi 2 590 kamenů, cenu ukáže okno (Talent → Relic → Enhance).",
    {
     "tab": [
      [
       "Další relikvie",
       "Máš",
       "Jak na ni"
      ],
      [
       "náhodná Holy",
       "37 z 60 Sourcestone",
       "Golden Bell Shop do 2. 1.: 4 nákupy za 40 zvonků"
      ],
      [
       "Demon King Trove (Holy)",
       "27/30",
       "přijde z truhel a úlomků"
      ],
      [
       "Golden Pickax (Radiant)",
       "24/30",
       "Max HP +1,5 %"
      ],
      [
       "Gold Bunny (Radiant)",
       "zatím ne",
       "Pirate Ship za 700, Attack +1,8 %"
      ]
     ]
    },
    [
     "Relic klíče (34, s Pirate Ship 43) nech na Relic Chest Rebate.",
     "Goldwish Cudgel dál nežeň, pečeť chce nejspíš Wukonga ★7 (?)."
    ],
    {
     "nadpis": "Sigily: 12 čeká na Evolve, Vision Stone je jediný"
    },
    {
     "karty": [
      {
       "o": "sk_bouncy",
       "n": "Bouncy Wall na ★3",
       "s": "7 z 15 Oracle Chapter, 100 dá Pirate Ship za 700",
       "t": "Damage to Mobs +150 a HP +140.",
       "z": "ted"
      },
      {
       "o": "sk_strike",
       "n": "Toxic Strike",
       "s": "30 z 32 úlomků + 1 Vision Stone",
       "t": "Začne dávat kritické zásahy. Odložil jsi ho na později, nespěchá.",
       "z": "nechat"
      }
     ]
    },
    [
     "Zbylých 11 počká. Další Vision Stone (10 zvonků) ber v Golden Bell Shopu až po Holy relikvii. Oracle Chapter tam už nekupuj.",
     "Oracle Chapter nedávej do Rare sigilů jen proto, že svítí tečka."
    ],
    {
     "nadpis": "Křídla"
    },
    {
     "karty": [
      {
       "o": "w_nocturne",
       "n": "Nocturne Wings · S",
       "s": "Lv.70/120 · ★0",
       "t": "Všechno Winged Breath sem, na další level chybí 132. Velký bonus je Lv.90 (Attack +300).",
       "z": "ted"
      },
      {
       "o": "w_winter",
       "n": "Winter Wings · S",
       "s": "★1 · 8 úlomků",
       "t": "Nelevluj, v Support slotu jsou správně. Na hvězdu má stačit 7 úlomků (?).",
       "z": "nechat"
      },
      {
       "o": "x_g15",
       "n": "Judgment Wings · SS",
       "s": "12/80",
       "t": "Dalších 5 úlomků dá konec Inferna 12.",
       "z": "cil"
      }
     ]
    },
    {
     "odkaz": [
      [
       "klice",
       "Klíče a krabice"
      ],
      [
       "eventy",
       "Eventy"
      ],
      [
       "draci",
       "Draci"
      ]
     ]
    }
   ],
   "zdroj": "Tvoje video 24. 12. 2026, společný plán (Claude, Gemini Notebook a Astra), archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře.",
   "plnaPozn": "Celá odpověď je z 13. 12. a relikvie v ní nejsou. Levely, úlomky a ceny už neplatí."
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
   "plnaPozn": "První text je z 21. 12., druhý z 8. 12. Počty kuponů v nich neplatí, dnes máš 94 fialových, 22 zlatých a 8 červených.",
   "otazka": "Které outfity a skiny kupovat, co levelovat a kde šetřit?",
   "kratce": "Kup jediný outfit: Urasil – Royal Knight za 55 fialových (Max HP +150 všem). Dazzling (červené) šetři na Golden Eyes Lv.30. Podívej se na skiny zbraní, Weapon Modstone na ně máš 3 050.",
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
       "s": "55 z 94 fialových (Exquisite)",
       "t": "Max HP +150 všem hrdinům.",
       "z": "ted"
      },
      {
       "o": "x_modstone",
       "n": "Skiny zbraní",
       "s": "3 050 Weapon Modstone",
       "t": "Equipment → zbraň → tričko. Za 2 850 mají jít čtyři skiny s Attack dohromady +660, i když tu zbraň nenosíš (?). Když hra ukáže cenu v gemech, nekupuj.",
       "z": "ted"
      },
      {
       "o": "x_kupon_dazzling",
       "n": "Golden Eyes na Lv.30",
       "s": "chce 16 Dazzling, máš 8",
       "t": "Wukong Attack +3 %. Clan Shop prodává 1 týdně za 3 000 bodů, tenhle kup do 27. 12. 17:00.",
       "z": "cil"
      }
     ]
    },
    {
     "nadpis": "Kde šetřit"
    },
    [
     "Zlaté kupony (22) dej za nový outfit, ne do levelů. Šetři na Rolla – Ice Empress za 70 (Attack +100 všem). Jeden kup za 2 soby v Ball Shopu po posledním hodu, do 30. 12.",
     "Outfit Essence máš 4 910, levely brzdí kupony. Nekupuj ji.",
     "Vedlejší outfity nelevluj na 10 a 15. Všem hrdinům dávají něco jen levely 5, 20, 40, 60 a 80.",
     "Pirate Captain (Bonnie), Shaman Sacrifice (Shari) a vánoční outfit pro Melindu už máš.",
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
       "3 000 Honor (máš 798)",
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
   "zdroj": "Tvoje videa 24. 12. 2026, společný plán Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře."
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
   "kratce": "Stardust Scepter nech nasazený, na ★1 mu chybí 23 úlomků. Druhý slot patří Die of Destiny, má 45/60. Raidara's Empyrium Power nekupuj, většina úlomků by ležela ladem.",
   "obrazky": [
    {
     "obr": "s_empyrium",
     "popis": "Starší snímek z 21. 12., dnes je v prvním slotu Stardust Scepter.",
     "kde": "Equipment → Empyrium"
    }
   ],
   "bloky": [
    {
     "karty": [
      {
       "o": "e_scepter",
       "n": "Stardust Scepter · A",
       "s": "★0 · 7/30",
       "t": "★1 přidá Attack +160 a HP +800. Attack +2 % platí jen pro všechna Empyria, ne pro celý účet.",
       "z": "cil"
      },
      {
       "o": "e_die",
       "n": "Die of Destiny · S",
       "s": "45/60",
       "t": "Do druhého slotu. Kostka skáče mezi nepřáteli. Chybí 15 úlomků.",
       "z": "cil"
      },
      {
       "o": "e_lamp",
       "n": "Evernight Lamp · SS",
       "s": "2/90",
       "t": "Nejlepší ze všech, ale na dlouho. Úlomky za gemy nekupuj.",
       "z": "cil"
      },
      {
       "o": "e_echo",
       "n": "Ethereal Echo · S",
       "s": "11/60",
       "t": "Nehoň ho.",
       "z": "nechat"
      },
      {
       "o": "e_globe",
       "n": "Radiant Globe · SS",
       "s": "20/90",
       "t": "Do ★3 slabé, nehoň ho.",
       "z": "nechat"
      }
     ]
    },
    [
     "Raidara's Empyrium Power by za 3 500 Stellarite dala 7 000 gemů a hlavně úlomky Ethereal Echo a Stardust Scepter. Ethereal Echo používat nechceš, proto ne.",
     "Stardust Scepter na ★1: 30 úlomků, 2 000 Glittersand a asi 2,65 mil. zlata. Doplatek může být nižší (?).",
     "Die of Destiny odemkneš za 60 úlomků, chybí 15. Na ★1 pak bude chtít další úlomky, asi 5 000 Glittersand a 6,6 mil. zlata (?). Glittersand máš 7 327, zbytek drž.",
     "Stardust Scepter na ★2 přidá Damage to Bosses +5 %."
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
   "zdroj": "Tvoje video 24. 12. 2026, společný plán (Claude, Gemini Notebook a Astra), archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře.",
   "plnaPozn": "Celá odpověď je z 13. 12. Počty úlomků v ní už neplatí, pořadí ano."
  },
  {
   "id": "cenik",
   "skupina": "Nákupy a klíče",
   "ikona": "x_zlato",
   "nazev": "Co kolik stojí – ceník upgradů",
   "znamka": "ted",
   "otazka": "Co jde vylepšit hned, kolik to stojí a co mi na zbytek chybí?",
   "kratce": "Hned a levně: Desert Ruins ★★, Bracelet na Lv.104, Locket na Lv.106, Penguin King na Lv.80, Power na 900 a Courage na 800. Dohromady asi 7,5 mil. zlata, s Unicornem na Lv.90 asi 8,5 mil. Rezerva 45 mil. na level 111 zůstane.",
   "obrazky": [],
   "bloky": [
    {
     "nadpis": "Jde hned"
    },
    {
     "cislovat": true,
     "karty": [
      {
       "o": "i_bracer",
       "n": "Bracelet Lv.100 → 104",
       "s": "asi 5 600 z 6 086 svitků · asi 5 mil. zlata",
       "t": "Základní Attack +104, k tomu se přičítají procenta. Svitky na nic lepšího nečekají. Kdyby na poslední level nevyšly, skonči na 103. Až budeš jednou kovat Warbracer, Downgrade za 500 gemů je vrátí.",
       "z": "ted"
      },
      {
       "o": "i_talisman",
       "n": "Locket Lv.105 → 106",
       "s": "asi 1 700 svitků, máš kolem 1 900 · asi 1,5 mil. zlata",
       "t": "Základní Max HP +100.",
       "z": "ted"
      },
      {
       "o": "es_desert",
       "n": "Desert Ruins na ★★",
       "s": "80 z 80 modrých Alchemist Stone",
       "t": "Nové místo na dělníka.",
       "z": "ted"
      },
      {
       "o": "p_penguin",
       "n": "Polar Penguin King Lv.79 → 80",
       "s": "600 z 4 114 Pet Snack · 500 000 zlata",
       "t": "Všem hrdinům Damage to Mobs +5 %.",
       "z": "ted"
      },
      {
       "o": "r_power",
       "n": "Power 850 → 900",
       "s": "250 z 1 458 Runes · 250 000 zlata",
       "t": "50 pokusů. Dál už ne, zbytek patří na Rune Lv.15.",
       "z": "ted"
      },
      {
       "o": "r_courage",
       "n": "Courage 750 → 800",
       "s": "250 Runes · 250 000 zlata",
       "t": "50 pokusů.",
       "z": "ted"
      },
      {
       "o": "x_g47",
       "n": "Ring 1 a Bracelet na stupeň 28",
       "s": "zdarma",
       "t": "Jen přeskládat drahokamy mezi kusy. Nejdřív všechno vyfoť.",
       "z": "ted"
      },
      {
       "o": "p_unicorn",
       "n": "Empyrean Unicorn Lv.89 → 90",
       "s": "700 Pet Snack · 1 mil. zlata",
       "t": "Attack +60 a HP +297. Až po Penguinovi, Snack ti zbude.",
       "z": "ano"
      }
     ]
    },
    {
     "nadpis": "Chybí málo"
    },
    {
     "tab": [
      [
       "Co",
       "Máš",
       "Chybí",
       "Co to dá"
      ],
      [
       "Fiery Frog, další hvězda",
       "26/30",
       "4 úlomky = 30 mincí v Pet Shopu",
       "skill Pyromaniac"
      ],
      [
       "Desert Ruins Lv.40",
       "296/400",
       "104 zelených plánků",
       "levely za Iron a Leather"
      ],
      [
       "Penguin King, modrá hvězda",
       "25/30 a 16 Core",
       "5 úlomků",
       "skill Penguin Sword"
      ],
      [
       "Unicorn, další hvězda",
       "45/50",
       "5 úlomků",
       "Attack +149, HP +746"
      ],
      [
       "Bouncy Wall ★3",
       "7/15",
       "8 Oracle Chapter, dá je Pirate Ship za 700",
       "Damage to Mobs +150, HP +140"
      ],
      [
       "Blazo ★2",
       "16/20",
       "4 úlomky a 30 000 zlata",
       "všem Damage to Ground +80"
      ],
      [
       "Melinda ★3",
       "35/40",
       "5 úlomků a 50 000 zlata",
       "jen vlastní skill"
      ],
      [
       "Stella ★1",
       "2/10",
       "8 úlomků a 10 000 zlata",
       "bonus k Patrol (?)"
      ],
      [
       "Nocturne Wings Lv.71",
       "693/825",
       "132 Winged Breath a 1,24 mil. zlata",
       "HP +624, Attack +78"
      ],
      [
       "Equipment Altar 57",
       "259/350",
       "91 Bloodthirst Stone a 400 svitků zbroje",
       "síla výbavy"
      ]
     ]
    },
    "Luxury krabici s úlomky kvůli Blazovi neotvírej, patří Dragon Girl.",
    {
     "nadpis": "Velké kroky, na které se šetří"
    },
    {
     "tab": [
      [
       "Co",
       "Stojí",
       "Chybí"
      ],
      [
       "Level 111: dva talenty",
       "39 mil. zlata (19 a 20)",
       "level, vyjde asi 5. až 7. ledna"
      ],
      [
       "Level 111: Wukong na Lv.111",
       "500 Sapphire a 3,2 mil. zlata",
       "level"
      ],
      [
       "Wukong v Hero Assist Lv.30",
       "60 úlomků, 50 fialových Trialstone, 60 000 zlata",
       "28 úlomků a 12 Trialstone"
      ],
      [
       "Dragon Girl v Hero Assist Lv.20",
       "40 úlomků, 20 fialových Trialstone",
       "všechno, jde po Wukongovi"
      ],
      [
       "Trident",
       "2 S zbraně, 10 Epic zbraní, 2 500 Soulsmith Essence",
       "1 S zbraň, 10 Epic zbraní, 786 Essence"
      ],
      [
       "Zbraň Lv.104",
       "1 500 svitků a 1,4 mil. zlata",
       "1 215 svitků"
      ],
      [
       "Stardust Scepter ★1",
       "30 úlomků",
       "23 úlomků"
      ],
      [
       "Taranis ★5",
       "150 úlomků a 200 000 zlata",
       "17 úlomků"
      ],
      [
       "Wukong ★5",
       "120 úlomků a 300 000 zlata",
       "88 úlomků"
      ]
     ]
    },
    {
     "nadpis": "Může počkat nebo to nech být"
    },
    {
     "karty": [
      {
       "o": "i_bat",
       "n": "Oba spirity a Spellbook",
       "s": "svítí šipka, svitky máš",
       "t": "Až po levelu 111, ať nejdřív zůstane zlato na talenty.",
       "z": "nechat"
      },
      {
       "o": "i_dring",
       "n": "Dragon's Ring",
       "s": "svítí šipka",
       "t": "Svitky na prsten nech, až půjde levelovat Celestial Band.",
       "z": "nechat"
      },
      {
       "o": "r_recovery",
       "n": "Recovery 611 → 650",
       "s": "195 Runes",
       "t": "Dá jen Max HP +100. Runes nech na Rune Lv.15.",
       "z": "nechat"
      },
      {
       "o": "p_cat",
       "n": "Nightstar Cat, hvězda",
       "s": "4 Core",
       "t": "Core patří trojici Penguin, Unicorn a Capy.",
       "z": "ne"
      },
      {
       "o": "h_zeus",
       "n": "Zeus",
       "s": "další level i hvězda",
       "t": "Safíry patří Wukongovi.",
       "z": "ne"
      },
      {
       "o": "w_winter",
       "n": "Winter a Irridescent Wings",
       "s": "svítí šipka",
       "t": "Winged Breath patří jen do Nocturne.",
       "z": "ne"
      }
     ]
    },
    {
     "nadpis": "Ceny pro vlastní počítání"
    },
    {
     "tab": [
      [
       "Hvězda hrdiny",
       "Úlomky",
       "Zlato"
      ],
      [
       "★1",
       "10",
       "10 000"
      ],
      [
       "★2",
       "20",
       "30 000"
      ],
      [
       "★3",
       "40",
       "50 000"
      ],
      [
       "★4",
       "80",
       "100 000"
      ],
      [
       "★5",
       "150",
       "200 000"
      ],
      [
       "★6",
       "250",
       "350 000"
      ],
      [
       "★7",
       "400",
       "500 000"
      ]
     ]
    },
    "Hrdinové S mají jiné ceny: ★3 stojí 50 úlomků a 75 000 zlata, ★5 stojí 120 úlomků a 300 000 zlata.",
    {
     "tab": [
      [
       "Levely jednoho kusu výbavy",
       "Svitky",
       "Zlato"
      ],
      [
       "91 → 101",
       "11 500",
       "8,3 mil."
      ],
      [
       "101 → 111",
       "18 500",
       "16,6 mil."
      ],
      [
       "111 → 121",
       "28 100",
       "33 mil."
      ]
     ]
    },
    {
     "odkaz": [
      [
       "estate",
       "Estate"
      ],
      [
       "mazlicci",
       "Mazlíčci"
      ],
      [
       "drahokamy",
       "Drahokamy"
      ],
      [
       "runy",
       "Runy"
      ],
      [
       "trident",
       "Trident"
      ],
      [
       "hrdinove",
       "Hrdinové"
      ]
     ]
    }
   ],
   "zdroj": "Zdroj: tvoje video 24. 12. 2026, archero.wiki a Archero Wiki by DQ (data hry 8.5.0). (?) = ověřit ve hře. Ceny jednotlivých levelů výbavy jsou dopočítané ze součtu za deset levelů, přesnou ukáže okno kusu."
  },
  {
   "id": "ship",
   "skupina": "Nákupy a klíče",
   "ikona": "s_ship_ik",
   "nazev": "Pirate Ship",
   "znamka": "ted",
   "otazka": "Pirate Ship: co koupit a co ne?",
   "kratce": "Každý den balíček za 200 Stellarite a dvakrát balíček za 700. Ostatní nech být. Zůstane ti 4 750 a z toho 3 500 čeká na příští Growth Fund. Loď odpluje v neděli 27. 12. v 17:00.",
   "zdroj": "Zdroj: tvoje snímky 24. 12. 2026, obsah krabic podle Archero Wiki by DQ (data hry 8.5.0), kontrola Astra a Gemini Notebook. (?) = ověřit ve hře.",
   "obrazky": [
    {
     "obr": "s_ship",
     "popis": "Všech osm balíčků, snímky z 24. 12.",
     "kde": "World → Pirate Ship"
    }
   ],
   "bloky": [
    {
     "nadpis": "Kup"
    },
    {
     "karty": [
      {
       "o": "x_snack",
       "n": "Za 200, každý den",
       "s": "3× do neděle = 600 Stellarite",
       "t": "500 gemů, 3 Relic klíče, 1 000 Pet Snack a 300 000 zlata. Celkem 9 Relic klíčů, takže budeš mít 43 na Rebate.",
       "z": "ano"
      },
      {
       "o": "x_key_prisma",
       "n": "Za 700, dvakrát",
       "s": "jednou denně, kterékoli dva dny do neděle = 1 400 Stellarite",
       "t": "10 Prismastone klíčů, Radiant relikvie na výběr, 100 Oracle Chapter (Bouncy Wall na ★3 stojí 15, máš 7, chybí 8) a 1,5 mil. zlata. Klíč vyjde na 70 Stellarite, v Lucky Ball na 83.",
       "z": "ano"
      }
     ]
    },
    {
     "pozor": "Před koupí balíčku za 700 klepni na fialovou krabici. Když je v ní Gold Bunny (Attack +1,8 %), vezmi ho, podruhé Fright Box (Damage to Mobs +1,5 %). Obě ti chybí. Když tam nejsou, vyber relikvii, které chybí nejmíň do hvězdy."
    },
    {
     "nadpis": "Nech být"
    },
    {
     "karty": [
      {
       "o": "x_vision",
       "n": "Za 1 000",
       "s": "2 000 gemů, Vision Stone, 15 Pet klíčů, 4 mil. zlata",
       "t": "Dobrý, ale nic teď neodemkne. Na Infinite Swordlight chybí i 27 úlomků Blazing Strike. Vešel by se jen bez rezervy na fond.",
       "z": "mozna"
      },
      {
       "o": "x_s_nahodny",
       "n": "Za 2 000",
       "s": "náhodný S Epic kus, 50 Void Fragment, 20 Sigil klíčů",
       "t": "Zbraň z něj padne jen v 5,6 %. Na Trident nepomůže.",
       "z": "ne"
      },
      {
       "o": "x_box_outfit",
       "n": "Za 5 000",
       "s": "vánoční outfit, 10 000 gemů, 90 Dragon klíčů",
       "t": "Na Growth Fund by nezbylo a ten dá za 3 500 skoro čtyřikrát víc gemů.",
       "z": "ne"
      },
      {
       "o": "x_swift",
       "n": "Za 1 990 Kč",
       "s": "14 000 gemů, celý Swift Counter, 120 Prismastone klíčů",
       "t": "Nejlepší balíček za koruny, jaký jsem u tebe viděl. Koruny jsi ale 22. 12. odmítl a cíl na něm nestojí.",
       "z": "nechat"
      },
      {
       "o": "x_box_supreme",
       "n": "Za 2 790 Kč",
       "s": "40 úlomků Supreme relikvie, 5 Vision Stone, 150 klíčů na výběr",
       "t": "Horší než ten za 1 990 Kč. Na Angel of Judgment by i tak chyběly 3 úlomky.",
       "z": "ne"
      }
     ]
    },
    {
     "nadpis": "Porovnání s ostatními nabídkami"
    },
    {
     "tab": [
      [
       "Nabídka",
       "Gemů za 1 Stellarite",
       "Klíčů za 1 000 Stellarite",
       "Co navíc"
      ],
      [
       "Growth Fund 112 až 122 (?)",
       "10,8",
       "6 Prismastone",
       "120 Void Fragment"
      ],
      [
       "Pirate Ship za 200",
       "2,5",
       "15 Relic",
       "1 000 Pet Snack"
      ],
      [
       "Pirate Ship za 700",
       "0",
       "14 Prismastone",
       "Radiant relikvie"
      ],
      [
       "Pirate Ship za 1 000",
       "2,0",
       "15 Pet",
       "Vision Stone"
      ],
      [
       "Pirate Ship za 5 000",
       "2,0",
       "18 Dragon",
       "vánoční outfit"
      ],
      [
       "Lucky Ball za 1 000",
       "0",
       "12 Prismastone",
       "60 míčků"
      ],
      [
       "Inferno 5 za 3 000",
       "2,0",
       "20 Relic",
       "náhodná Holy relikvie"
      ],
      [
       "Chest of Gems, první nákup",
       "2,6",
       "0",
       "nic"
      ]
     ]
    },
    {
     "nadpis": "Proč zrovna takhle"
    },
    [
     "Největší hodnotu má Growth Fund, proto na něj 3 500 zůstane vždycky. Cenu zatím neznáme, 1 250 navíc je rezerva.",
     "Prismastone klíče jsou jediná cesta k S zbrani na Trident a později k M+1. Neotvírej je, nech je na Rebate jako ostatní.",
     "Dvacet klíčů zvedne šanci na zbraň jen asi o 1 až 2 procenta. Hlavní užitek přijde až u M+1, proto stačí dva balíčky.",
     "Astra s nákupem za 200 a 700 souhlasí. Notebook by nekoupil nic, protože Trident teď brzdí obyčejné zbraně."
    ],
    {
     "odkaz": [
      [
       "gemy",
       "Gemy a rozpočet"
      ],
      [
       "farmeni",
       "Co farmit na level 111"
      ],
      [
       "klice",
       "Klíče a truhly"
      ]
     ]
    }
   ]
  },
  {
   "id": "gemy",
   "skupina": "Nákupy a klíče",
   "ikona": "x_g11",
   "nazev": "Gemy a rozpočet",
   "znamka": "ted",
   "plna": [
    "nakupy24",
    "gemy21"
   ],
   "plnaPozn": "První text je z 24. 12. Notebook v něm radí koupit Raidara's Empyrium Power a utratit 10 000 gemů za práh 70 000. Obojí jsi zamítl. Druhý text je z 21. 12., popisuje velký nákup, který už máš za sebou.",
   "otazka": "Co teď s gemy, Stellarite a zlatem?",
   "kratce": "Z Pirate Ship vezmi do 27. 12. balíčky za 200 a 700 Stellarite. 3 500 nech na příští Growth Fund, ten dá asi 11 gemů za 1 Stellarite (?). Začátkem ledna budeš mít asi 10 000 gemů a na levelu 111 přijde dalších 10 500.",
   "zdroj": "Zdroj: tvoje video 24. 12. 2026, společná kontrola Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře.",
   "obrazky": [
    {
     "obr": "s_gemy",
     "popis": "Gemy za Stellarite, snímek z 21. 12. Chest of Gems (5 000) dá napoprvé 13 000 gemů.",
     "kde": "Shop → Gems"
    }
   ],
   "bloky": [
    {
     "nadpis": "Raidara's Empyrium Power: nekupovat"
    },
    [
     "Většina obsahu jsou úlomky Empyria. Ethereal Echo ani Radiant Globe používat nebudeš.",
     "Zbylo by jen 7 000 gemů a ty teď nepotřebuješ. Příští Growth Fund jich za stejný Stellarite dá asi pětkrát víc (?).",
     "Přijdeš jen o Stardust Scepter na ★1 hned teď, to je Attack +160 a HP +800."
    ],
    {
     "nadpis": "Kolik zbude začátkem ledna"
    },
    {
     "tab": [
      [
       "",
       "Teď",
       "Přijde",
       "Utratíš",
       "Zbude"
      ],
      [
       "Gemy",
       "5 180",
       "1 500 Pirate Ship, zbytek Login Rewards, předplatné a passy",
       "energie 60 až 140 denně a Ancient Maze",
       "asi 10 000"
      ],
      [
       "Stellarite",
       "5 750",
       "1 000 Login Rewards",
       "2 000 Pirate Ship",
       "4 750, z toho 3 500 na fond"
      ],
      [
       "Zlato",
       "113,2 mil.",
       "denní příjem a 3,9 mil. z Pirate Ship",
       "asi 15 mil. za kroky z plánu",
       "45 mil. nech na level 111"
      ]
     ]
    },
    "Rezerva je na leden až březen: Quality Down v den kování Tridentu a akce s útratou gemů. Klíče za gemy nekupuj. Growth Fund za level 111 (10 500 gemů) vyzvedni až v akci, která za získané gemy odměňuje, pokud je do té doby nebudeš potřebovat.",
    {
     "nadpis": "Práh 70 000 ve Spend Gifts: ne"
    },
    {
     "karty": [
      {
       "o": "x_g29",
       "n": "Co by dal",
       "s": "2 náhodné Holy relikvie",
       "t": "K tomu 15 Prismastone klíčů, 5 Dazzling Coupon, 10 Aegis Shield Shard a 1,56 mil. zlata.",
       "z": "mozna"
      },
      {
       "o": "x_g11",
       "n": "Co by stál",
       "s": "ještě 12 805 gemů",
       "t": "Do 2. 1. jich tolik mít nebudeš, muselo by se dokupovat.",
       "z": "ne"
      }
     ]
    },
    {
     "nadpis": "Nejlevnější gemy"
    },
    {
     "tab": [
      [
       "Zdroj",
       "Cena",
       "Gemy",
       "Gemů za 1 Stellarite"
      ],
      [
       "Growth Fund (level 101 až 111, máš)",
       "249 a 699 Kč",
       "na levelu 111 dalších 2 500 a 8 000",
       "skoro 8"
      ],
      [
       "Příští Growth Fund (112 až 122)",
       "asi 3 500 Stellarite za oba (?)",
       "37 900 a k tomu předměty, objeví se po levelu 111 (?)",
       "skoro 11"
      ],
      [
       "Pirate Ship za 200",
       "200 Stellarite denně",
       "500 a k tomu předměty",
       "2,5"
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
       "Raidara's Empyrium Power",
       "3 500 Stellarite",
       "7 000 a k tomu předměty",
       "2,0"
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
     "Po nákupech v Pirate Ship a s Login Rewards ti zůstane 4 750 Stellarite. Na oba příští fondy to stačí a 1 250 je rezerva, kdyby byly dražší. Level 112 bude nejdřív koncem ledna.",
     "Na webu Habby Store je Stellarite asi o 10 % levnější než ve hře."
    ],
    {
     "nadpis": "Nekupuj"
    },
    [
     "Další řádky v Discount Gem Pack, truhly přímo za gemy ani míčky do Lucky Ball.",
     "Inferno 5, Inferno 10 a samotné gemy za Stellarite.",
     "Balíčky za koruny. Obyčejné zbraně, které teď brzdí Trident, se za peníze rozumně koupit nedají."
    ],
    {
     "odkaz": [
      [
       "empyrium",
       "Empyrium"
      ],
      [
       "plan",
       "Termíny"
      ],
      [
       "trident",
       "Trident"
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
   "plnaPozn": "Obě odpovědi jsou starší (13. 12. a 8. 12.), dnešní pořadí je v téhle kartě.",
   "otazka": "Co kupovat v obchodech za herní měnu?",
   "kratce": "Do neděle 27. 12. 17:00: Clan Shop Dazzling Coupon, Estate Shop 2× Manor Key a 10× plánky, Pet Shop 2× Fiery Frog. Soulstones šetři na fialový Eternal Trialstone, soby utrať až po posledním hodu.",
   "obrazky": [
    {
     "obr": "s_clan_shop",
     "popis": "Clan Shop, snímek z 21. 12. Bodů máš teď 14 883.",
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
       "s": "3 000 ze 14 883 bodů",
       "t": "Krok ke Golden Eyes Lv.30. Nabídka naposledy vidět 21. 12.",
       "z": "ted"
      },
      {
       "o": "e_scepter",
       "n": "Clan Shop: 5 úlomků Stardust Scepter",
       "s": "5 000 bodů · až od 27. 12. 17:00",
       "t": "Tenhle týden je už máš koupené. Na ★1 chybí 23, takže je ber každý týden.",
       "z": "cil"
      },
      {
       "o": "c_estate",
       "n": "Estate Shop: 2× Manor Key a 10× plánky",
       "s": "2 800 z 6 168 mincí",
       "t": "Klíčů máš 9 a do příští Estate Hiring Rebate (odhadem v únoru) stačí 15. Plánky (Random Estate Building Design) jsou na Desert Ruins.",
       "z": "ted"
      },
      {
       "o": "p_frog",
       "n": "Pet Shop: 2× Fiery Frog",
       "s": "30 ze 127 mincí",
       "t": "Úlomky 30/30 a další hvězda.",
       "z": "ted"
      },
      {
       "o": "ev_maze",
       "n": "Soulstone Shop: fialový Eternal Trialstone",
       "s": "5 za 160, všech 15 za 480 · od 28. 12.",
       "t": "Máš jen 8 Soulstones, nejdřív Ancient Maze.",
       "z": "cil"
      },
      {
       "o": "c_pet",
       "n": "Ball Shop: 5 Pet klíčů a Premium Coupon",
       "s": "20 + 2 soby ze 22 · do 30. 12.",
       "t": "Až po posledním hodu. Rukavice jen když přibudou další sobi.",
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
       "neděle 17:00",
       "1. Dazzling Coupon (3 000), 2. Stardust Scepter ×5 (5 000), 3. zbytek šetřit na Goldwish Cudgel"
      ],
      [
       "Estate Shop",
       "neděle 17:00",
       "2× Manor Key (800) a 10× Random Estate Building Design (2 000)"
      ],
      [
       "Honor Shop",
       "neděle 17:00",
       "vajíčko zdarma, jednou Shade – Crimson Blade (3 000, ATK +120 všem, máš 798), Void Fragment ×10"
      ],
      [
       "Pet Shop",
       "neděle 17:00",
       "úlomek zdarma, Pet Awakening Core"
      ],
      [
       "Soulstone Shop",
       "pondělí 17:00",
       "úlomek zdarma, fialový Trialstone, potom zelený pro Shari a Onir. Void Fragment ani materiály tu ne"
      ],
      [
       "Weekly Quests",
       "neděle 17:00 (?)",
       "5× Void Fragment, klíče, kupóny"
      ]
     ]
    },
    {
     "nadpis": "Jednou za měsíc (Clan Shop, další obnova 31. 12. 17:00)"
    },
    [
     "Goldwish Cudgel Shard (10 000), na něj šetři. Random Perfect Epic Equipment (20 000) a Sunfire Crystal (30 000) teď ne.",
     "Nejdřív týdenní nákupy, z toho, co zbude, jednou za čas úlomky Goldwish Cudgel."
    ],
    {
     "nadpis": "Eventové obchody"
    },
    [
     "Golden Bell Shop: 4× Holy Relic Sourcestone za 40 zvonků (37 → 61, za 60 je Holy relikvie), potom Vision Stone (10). Oracle Chapter tu nekupuj, 100 jich dá Pirate Ship za 700.",
     "Zbylou měnu utrať včas, po konci eventu propadne."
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
   "zdroj": "Tvoje video 24. 12. 2026, společný plán Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře."
  },
  {
   "id": "klice",
   "skupina": "Nákupy a klíče",
   "ikona": "c_prisma",
   "nazev": "Klíče a krabice",
   "znamka": "ted",
   "plna": [
    "prisma24",
    "co_klice"
   ],
   "plnaPozn": "První text je z 24. 12. a radí otevřít Prismastone klíče hned, platí počkat na Rebate. Druhý je ze 13. 12. a radí otevřít Pet truhly, ani to už neplatí.",
   "otazka": "Které klíče otevřít teď a na jakou akci čekat s ostatními?",
   "kratce": "Dragon truhly máš otevřené, teď neotvírej žádné další. Klíče nepropadají, proto je otevírej, až za ně něco dostaneš navíc. Na co který klíč čeká, je v tabulce.",
   "obrazky": [
    {
     "obr": "s_truhly",
     "popis": "Truhly a klíče, starší snímek z 21. 12.",
     "kde": "Shop → Chests"
    },
    {
     "obr": "s_box_legend2",
     "popis": "Hero Shard Legend Luxury Giftbox: zatím neotvírat, je pro Dragon Girl.",
     "kde": "Equipment → Backpack Favorite → Gift Pouch"
    }
   ],
   "zdroj": "Zdroj: tvoje video 24. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook a Astra. (?) = ověřit ve hře. Termíny akcí jsou odhad podle roku 2026.",
   "bloky": [
    {
     "nadpis": "Pravidla pro každou truhlu"
    },
    [
     "Otevření zdarma ber hned. Další odpočet začne běžet až potom.",
     "Klíče otevírej v akci, která část vrátí (Rebate, Carnival) nebo dá za otevření jinou odměnu.",
     "V akci otevírej až poslední den. Často se k ní přidá druhá na stejnou truhlu. U Prismastone je to poslední den, kdy s Rebate běží i správná zvýšená sada, protože ta se mění každé tři dny.",
     "Kromě Dragon a Prismastone nedrž víc než 20 až 40 klíčů."
    ],
    {
     "nadpis": "Teď"
    },
    {
     "karty": [
      {
       "o": "x_key_dragon",
       "n": "Dragon Chest",
       "s": "asi 80 klíčů · nech je",
       "t": "88 truhel je otevřených. Zbytek počká na příští zvýšenou šanci na draka, odhadem mezi polovinou února a začátkem dubna.",
       "z": "nechat"
      },
      {
       "o": "c_celestite",
       "n": "Celestite Chest",
       "s": "jen co dostaneš zdarma",
       "t": "Do 2. 1. běží Carnival, za gemy ho ale nedoháněj.",
       "z": "mozna"
      }
     ]
    },
    {
     "nadpis": "Počkat"
    },
    {
     "tab": [
      [
       "Klíče",
       "Máš",
       "Na co čekají",
       "Kdy asi"
      ],
      [
       "Prismastone",
       "225, s Pirate Ship 245",
       "Prismastone Rebate, k tomu okno Expedition nebo Celestial",
       "druhá polovina ledna až začátek března"
      ],
      [
       "Pet",
       "13, s Lucky Ball 18",
       "Pet Chest Carnival, vrátí 2 až 3 klíče",
       "polovina února až začátek března"
      ],
      [
       "Relic",
       "34, s Pirate Ship 43",
       "nech si 40 na Relic Rebate, co je navíc, dej do Surprise Cache nebo Mystaria",
       "1. až 5. 2. (Rebate), 29. 12. (Surprise Cache)"
      ],
      [
       "Manor",
       "9",
       "15 klíčů a Estate Rebate",
       "1. až 5. 2."
      ],
      [
       "Sigil",
       "2",
       "Sigil Carnival, po pěti",
       "konec února až března"
      ]
     ]
    },
    {
     "pozor": "Data jsou odhad podle loňska. Ve hře je kalendář akcí. Pošli mi jeho snímek, má přednost před celou tabulkou."
    },
    {
     "nadpis": "Prismastone: proč ne hned"
    },
    [
     "K Tridentu chybí i 10 obyčejných Epic zbraní. S zbraň by zatím jen ležela.",
     "Rebate vrátí asi pětinu klíčů a někdy přidá S kus při 100 a při 300 otevřeních.",
     "Pojistka: když Rebate nepřijde do poloviny března, otevři klíče v nejbližším okně Expedition nebo Celestial. Okna se vracejí po devíti dnech.",
     "Po první Expedition Fist nebo Celestial Might přestaň. Druhou zbraň vybereš z krabice a zbylé klíče půjdou na sadu Demon King."
    ],
    {
     "nadpis": "Krabice"
    },
    {
     "karty": [
      {
       "o": "x_krabice_zbran",
       "n": "S Grade Epic Weapon Choice Giftbox",
       "s": "1",
       "t": "Až po první Expedition Fist nebo Celestial Might z truhly. Vyber z ní tu druhou. Demon King Spearshield se nepočítá, ten na Trident nestačí.",
       "z": "nechat"
      },
      {
       "o": "tt_box",
       "n": "Krabice totemů",
       "s": "4",
       "t": "Dvě patří na pátou a šestou pozici (po N100-40 a N120-20), jedna na nejslabší místo a jedna do zásoby.",
       "z": "nechat"
      },
      {
       "o": "h_dragongirl",
       "n": "Luxury Giftbox a 2 oranžové",
       "s": "pro Dragon Girl",
       "t": "Otevři je, až Wukong dojde v Hero Assist na Lv.30.",
       "z": "nechat"
      },
      {
       "o": "h_shari",
       "n": "3 fialové (1 Elite, 2 Choice)",
       "s": "pro Shari",
       "t": "Na Hero Assist Lv.40 má 105 ze 120 úlomků. Chybí jí i 67 zelených Trialstone.",
       "z": "nechat"
      }
     ]
    },
    {
     "odkaz": [
      [
       "tab:cil",
       "Cíl účtu"
      ],
      [
       "trident",
       "Trident"
      ],
      [
       "draci",
       "Draci"
      ],
      [
       "totemy",
       "Totemy"
      ],
      [
       "ship",
       "Pirate Ship"
      ]
     ]
    }
   ]
  },
  {
   "id": "nakupy",
   "skupina": "Nákupy a klíče",
   "ikona": "x_g11",
   "nazev": "Za co platit",
   "znamka": "ano",
   "plna": true,
   "plnaPozn": "Odpověď je z 8. 12. Obě Privilege Card, oba Return Passy i Growth Fund už máš. Dnešní postup je v otázce Gemy a rozpočet.",
   "otazka": "Co koupit za peníze a kdy?",
   "kratce": "Koruny teď nedávej. Za Stellarite ber jen Pirate Ship za 200 a 700, zbytek nech na příští Growth Fund. Value Sub za 79 Kč měsíčně je dál nejlepší pravidelná platba a běží do 27. 12.",
   "obrazky": [
    {
     "obr": "s_fund699",
     "popis": "Favored Growth Fund, starší snímek. Ten na level 101 až 111 už máš, další bude na 112 až 122.",
     "kde": "World → Packs → Growth Fund"
    },
    {
     "obr": "s_gemy",
     "popis": "Gemy za Stellarite, snímek z 21. 12.",
     "kde": "Shop → Gems"
    }
   ],
   "bloky": [
    {
     "plan": true
    },
    {
     "pozor": "Dokud máš na účtu Stellarite, hra chce platit jím místo peněz. Teď ho nedokupuj, na plán stačí to, co máš. Kdybys ho někdy chtěl, je přes Habby Store (web) levnější než v aplikaci."
    },
    {
     "nadpis": "Kdy kupovat"
    },
    [
     "Purchase Rewards přijde zhruba jednou za 2–3 měsíce, ve videu z 24. 12. neběžel. Neplést s Total Purchase, ten je slabší. Poslední den už nákupy body nepřidávají.",
     "Spend Gifts běží do 2. 1. Na 50 000 už jsi došel, na 70 000 nechoď.",
     "Další velká akce roku je výročí v červnu."
    ],
    {
     "odkaz": [
      [
       "gemy",
       "Gemy a rozpočet"
      ],
      [
       "tab:penize",
       "Všechny nabídky a rozpočty"
      ]
     ]
    }
   ],
   "zdroj": "Zdroj: tvoje video 24. 12. 2026, společná kontrola Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře."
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
   "kratce": "Teď žádné nekupuj. Zbylo ti jich asi 80 a dalších 30 přijde ze zaplacených passů do 4. 1. Dlouhodobě je ale budeš potřebovat: Swordian na Legendary stojí v průměru kolem 300 truhel.",
   "obrazky": [],
   "zdroj": "Zdroj: tvoje video 24. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook a Astra. (?) = ověřit ve hře.",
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
       "t": "Čeká tam 10 klíčů. Hero máš otevřené do patra 1520, naposledy (13. 12.) jsi byl na 1410.",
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
       "t": "20 klíčů za 3 500. Teď ne, gemy nech na leden a únor.",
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
       "t": "Dražší než Mysterious Mage.",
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
     "nadpis": "Kdy je otevírat"
    },
    [
     "Když běží zvýšená šance na SS draka a zároveň Lucky Ball. V roce 2026 se to sešlo jen dvakrát: v červenci a v prosinci.",
     "Po 88 truhlách začalo počítadlo nejspíš znovu od 100 (?). Přenáší se do další akce, takže nic nepřijde nazmar.",
     "Na Magmara ani Voideona nečekej. Ve zvýšené šanci byli naposledy v roce 2023.",
     "Další zvýšená šance přijde odhadem mezi polovinou února a začátkem dubna."
    ],
    {
     "odkaz": [
      [
       "draci",
       "Draci – cíl a tier list"
      ],
      [
       "klice",
       "Klíče a krabice"
      ]
     ]
    }
   ]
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
     "Klíče neotvírej. Máš jich 34 a s Pirate Ship 43. Čtyřicet si nech na Relic Chest Rebate (odhad 1. až 5. 2.), co je navíc, dej do Surprise Cache nebo Mystaria.",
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
   "plnaPozn": "Odpověď je z 11. 12. a nevěděla, že je Onir na ★6. Že má v Soulstone Shopu přednost, už neplatí.",
   "otazka": "Brát úlomky Onira v Soulstone Shopu?",
   "kratce": "Ano, ale teď ještě ne. Soulstones máš jen 8 a po 28. 12. patří nejdřív fialovým Trialstone pro Wukonga, potom Shari. Onir je na ★6 a má 259/400, do ★7 chybí 141 úlomků.",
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
       "s": "259/400",
       "t": "Projectile Resistance +10 % všem hrdinům.",
       "z": "cil"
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
       "o": "m_trial",
       "n": "Eternal Trialstone (fialový) ×15",
       "s": "480 Soulstones",
       "t": "První v pořadí, od 28. 12. 17:00. Chybí jich 12.",
       "z": "ano"
      },
      {
       "o": "x_h_onir",
       "n": "Onir ×15",
       "s": "300 Soulstones",
       "t": "Každý týden, až bude hotový Wukong a Shari.",
       "z": "cil"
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
   "zdroj": "Tvoje videa 24. 12. 2026, společný plán Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře."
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
      ],
      [
       "Pet Snack",
       "svitek s tlapkou",
       "krmení mazlíčků na levely"
      ],
      [
       "Oracle Chapter",
       "červená kniha",
       "materiál na hvězdy sigilů"
      ],
      [
       "Radiant / Supreme Relic Choice Giftbox",
       "krabice relikvií",
       "relikvie nebo její úlomky na výběr"
      ],
      [
       "Chest Key Choice Giftbox",
       "fialová krabice s klíči",
       "klíče od truhel na výběr"
      ],
      [
       "Swift Counter",
       "červený dílek",
       "sigil Arcana, protiúder po úhybu"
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
    titul: 'Pirate Ship za 200 a 700, 3 500 Stellarite nech ležet',
    shrnuti: [
      'Pirate Ship do 27. 12. 17:00: balíček za 200 Stellarite každý den, za 700 dvakrát. Ostatní nech být. Porovnání je v Poradna → Pirate Ship.',
      'Raidara\'s Empyrium Power nekupuj. Úlomky Empyria z ní nechceš a gemy teď nepotřebuješ.',
      'Máš 5 750 Stellarite a 1 000 přijde z Login Rewards. Po Pirate Ship zbude 4 750. Asi 3 500 nech na příští Growth Fund (level 112 až 122), ten dá asi 11 gemů za 1 Stellarite (?).',
      'Kupovat Prismastone klíče kvůli Tridentu se nevyplatí. Na druhou S zbraň chybí jediný S kus a na něj máš 225 klíčů, s Pirate Ship 245. Šance je 61 až 74 %. Obyčejné zbraně se za peníze rozumně koupit nedají.',
      'Kolik gemů zbude a na co je nechat, je v Poradna → Gemy a rozpočet.'
    ],
    varianty: [
      { nazev: 'Zdarma (0 Kč)', znamka: 'ok', cena: '0 Kč', body: [
        'Každý den a týden podle Poradny → Denní rutina a Obchody.',
        'Gemy hlavně na 2. vstup do Ancient Maze, zbytek do rezervy na eventy.',
        'Habby Store: denní dárky zdarma a body; gift kódy na h5-archero.habby.com.',
        'Value Sub máš zapnutý do 27. 12. Když ho nechceš platit dál, zruš ho do té doby v App Store.'] },
      { nazev: 'Jen srovnání: ~79 Kč měsíčně', znamka: 'mozna', cena: '79 Kč / měsíc', body: [
        'Jen Value Sub: 57 gemů denně = asi 1 700 gemů měsíčně, +3 Quick Raid, +30 % líhnutí, +50 % Wish.',
        'Nejlepší poměr ze všeho – wiki „skoro 5× lepší než nákup gemů“, Reddit shodně „subscriptions first“.',
        'Koruny teď dávat nechceš a cíl na nich nestojí. Kdybys to změnil, je to první volba, přes Habby Store o něco levněji.'] },
      { nazev: 'Jen srovnání: ~340–600 Kč měsíčně', znamka: 'mozna', cena: '79 + 2× 129 Kč (+ Advanced)', body: [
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
        'Spend Gifts (do 2. 1.): na 50 000 už jsi došel, dál nechoď. Mimo Vánoce stačí první prahy.',
        'Prismastone klíče: jen v Prismastone Chest Rebate, do první Expedition Fist nebo Celestial Might. Zbytek na zvýšenou Demon King.',
        'Dragon rate-up: 100 otevření = jistý drak ze zvýšené šance.',
        'Výročí v červnu – největší akce roku, šetřit na ni.',
        'Mimo eventy viz Poradna → Eventy a gemy.'] }
    ],
    plan: [
      { co: 'Pirate Ship', cena: '200 denně a 2× 700 Stellarite', proc: 'Do 27. 12. 17:00. Dohromady 1 500 gemů, 20 Prismastone klíčů, 9 Relic klíčů a dvě Radiant relikvie za 2 000 Stellarite.' },
      { co: 'Příští Growth Fund (level 112 až 122)', cena: 'asi 3 500 Stellarite za oba (?)', proc: 'Objeví se po levelu 111. Asi 11 gemů za 1 Stellarite (?), proto si na něj nech asi 3 500 Stellarite.' },
      { co: 'Value Sub', cena: '79 Kč / měsíc', proc: 'Běží do 27. 12. 57 gemů denně, +3 Quick Raid, +30 % líhnutí a silnější Wish. Jen za koruny, prodlužovat nemusíš.' },
      { co: 'VIP Sub', cena: '259 Kč / měsíc', proc: 'Běží. 200 gemů denně, poměr stejný jako u Value Sub. Prodlužovat nemusíš.' },
      { co: 'BattlePass / Advanced BattlePass', cena: '129 / 499 Kč', proc: 'Tuhle sezonu máš, končí 4. 1. Další nemusíš, a kdyby, tak jen na jejím začátku.' }
    ],
    otazky: [
      { otazka: 'Vyplatí se Prismastone klíče na Trident?', znamka: 'ne',
        odpoved: ['Kupovat ne. Klíče, které máš, otevři až v Prismastone Chest Rebate (vrací klíče), do první Expedition Fist nebo Celestial Might. Zbytek nech na zvýšenou Demon King. Každých 60 otevření je jistý S kus, ale druh je náhodný.'],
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
        odpoved: ['Koruny při Purchase Rewards, ve videu z 24. 12. neběžel. Gemy utrácej, když běží Spend Gifts, teď do 2. 1. Nejlepší akce roku je výročí v červnu.'],
        nazory: [
          { kdo: 'r/Archero (~11/2026)', text: 'The only event you should save up for is the archero anniversary every year in the month of June.', url: 'https://www.reddit.com/r/Archero/comments/1y1z35o/is_there_supposed_to_be_a_big_christmas_or_new/' }
        ] }
    ]
  },

  nabidkyUvod: 'Nabídky z tvých videí. Skončené se samy přesunou dolů. Klepni pro detail a snímek.',
  nabidky: [
    { skupina: 'Vyplatí se', polozky: [
      { id: 'n_ship', konec: '2026-12-27', nazev: 'Pirate Ship: 200 a 700 Stellarite', cena: '200 každý den, 700 dvakrát, do 27. 12. 17:00', obr: 's_ship', znamka: 'ano', kratce: 'Dohromady 2 000, na fond zbude dost',
        detail: ['Za 200 denně: 500 gemů, 3 Relic klíče, 1 000 Pet Snack a 300 000 zlata.', 'Za 700 dvakrát: 10 Prismastone klíčů, Radiant relikvie na výběr (vezmi Gold Bunny, když tam je), 100 Oracle Chapter a 1,5 mil. zlata.', 'Porovnání všech osmi balíčků je v Poradna → Pirate Ship.'] },
      { id: 'n_fund', nazev: 'Favored Growth Fund (level 101 až 111)', cena: 'koupeno', obr: 's_fund699', znamka: 'ok', kratce: 'Máš, na levelu 111 ještě 10 500 gemů',
        detail: ['Oba fondy jsou koupené a vyzvednuté do levelu 110. Na levelu 111 dají ještě 8 000 a 2 500 gemů.', 'Další fond bude na level 112 až 122. Nech si na něj asi 3 500 Stellarite.', 'Kde: World → Packs → Growth Fund.'] },
      { id: 'n_sleva', konec: '2026-12-29', nazev: 'Discount Gem Pack', cena: 'za gemy, do 29. 12. 17:00', obr: 'x_krabice_zbran', znamka: 'ok', kratce: 'Hotovo: řádky 1, 6 a 9',
        detail: ['Krabici zbroje jsi použil na SS zbroj, krabice zbraně leží zavřená v batohu.', 'Další řádky nekupuj.'] },
      { id: 'n_spend', konec: '2027-01-02', nazev: 'Spend Gifts', cena: 'odměny za utracené gemy, do 2. 1. 17:00', obr: 'x_g11', znamka: 'ok', kratce: 'Utraceno 57 195 · vybráno do 50 000',
        detail: ['Na 70 000 chybí 12 805 gemů a do 2. 1. jich tolik mít nebudeš.', 'Dal by 2 náhodné Holy relikvie, 15 Prismastone, 5 Dazzling a 10 Aegis Shield. Astra a Claude radí nechat být, notebook by ho vzal.', 'Běžné denní útraty se počítají dál samy.'] },
      { id: 'n_return', konec: '2026-12-10', nazev: 'Return Pass / Return Supreme Pass', cena: '129 / 499 Kč', obr: 's_return_supreme', znamka: 'ano', kratce: '30x, 100 % zpět ve Stellarite',
        detail: ['Oba passy máš koupené. Cena se vrací ve Stellarite (platidlo na placený obsah).'] },
      { id: 'n_melinda', konec: '2026-12-09', nazev: "Melinda's Empyrium Power", cena: '499 Kč', obr: 's_melinda', znamka: 'ano', kratce: '1300 %, Empyrium úlomky',
        detail: ['Odměny za kapitoly 39–47 (máš 83 → hned): S úlomky Empyria 20, A 30, gemy 4 000, krystaly 8 000, zlato 540 000.', 'Řeší tvoji největší díru – prázdné Empyrium.'] },
      { id: 'n_wings', konec: '2026-12-12', nazev: "Wukong's Winged Blessing", cena: '999 Kč', obr: 's_wukong_wings', znamka: 'ano', kratce: '1300 %, křídla + gemy',
        detail: ['Kapitoly 42–50: S úlomky křídel ~40, A ~80, gemy 7 000, peří 7 000, zlato ~1,08 mil.', 'Gemy samy vyjdou lépe než v obchodě s gemy, křídla navrch.'] },
      { id: 'n_value', nazev: 'Value Sub', cena: '79 Kč / měsíc', obr: 's_chapter83', znamka: 'ano', kratce: '57 gemů denně',
        detail: ['3 dny zdarma, pak se obnovuje (zrušit v App Store). K tomu 3 Quick Raid denně, +30 % líhnutí, +50 % Wish. Za Stellarite koupit nejde.', 'Běží do 27. 12. VIP Sub (259 Kč, 200 gemů denně) běží taky.'] },
      { id: 'n_bp', nazev: 'Advanced BattlePass', cena: '499 Kč', znamka: 'mozna', kratce: 'Tuhle sezonu máš, dál jen když budeš chtít',
        detail: ['Sezóna 191 končí 4. 1. 2027 a na další nic kupovat nemusíš. Kdybys chtěl, má to smysl jen hned na začátku sezóny, bonusy platí jen v ní. Běžný BattlePass stojí 129 Kč.'] },
      { id: 'n_explorer', nazev: 'Inferno 5 (Chapter 5 Value Explorer Pack)', cena: '3 000 Stellarite', obr: 's_explorer', znamka: 'nechat', kratce: 'Vynechal jsi ho, neuteče',
        detail: ['6 000 gemů, celá náhodná Holy relikvie, 60 Relic klíčů, 6 mil. zlata.', 'Není časově omezený. Teď ho neber, po nákupech v Pirate Ship by na příští Growth Fund (asi 3 500) nezbylo. Označil jsi ho 22. 12. jako Nebudu.'] }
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
      { id: 'n_ship_ne', konec: '2026-12-27', nazev: 'Pirate Ship: ostatní balíčky', cena: '1 000 až 5 000 Stellarite, 1 990 a 2 790 Kč', obr: 's_ship', znamka: 'ne', kratce: 'Vzaly by Stellarite na Growth Fund',
        detail: ['Za 1 000: Vision Stone a 15 Pet klíčů teď nic neodemknou.', 'Za 2 000: náhodný S Epic kus, zbraň padne jen v 5,6 %.', 'Za 5 000: vánoční outfit a 10 000 gemů, na fond by nezbylo.', 'Za 1 990 Kč je nejlepší z balíčků za koruny, ty jsi ale 22. 12. odmítl.'] },
      { id: 'n_raidara', konec: '2026-12-26', utc: 12, nazev: 'Raidara\'s Empyrium Power', cena: '3 500 Stellarite, do 26. 12. asi 13:00', obr: 's_empyrium', znamka: 'ne', kratce: 'Nekupovat, úlomky Empyria nechceš',
        detail: ['Většina obsahu jsou úlomky Empyria, které používat nebudeš, a gemy teď nepotřebuješ.', 'Dala by 7 000 gemů, 49 úlomků Stardust Scepter (7 → 56, na ★1 stačí 30), 21 Ethereal Echo (32/60), 6 Radiant Globe (26/90), 13 100 Glittersand a 1,28 mil. zlata.', 'Stardust Scepter by šel hned na ★1: Attack +160, HP +800.'] },
      { id: 'n_gemy', nazev: 'Gemy samotné', cena: '100 až 5 000 Stellarite, 2 790 Kč', obr: 's_gemy', znamka: 'ne', kratce: 'Chest of Gems: 5 000 Stellarite → 13 000 napoprvé',
        detail: ['Dá 2,6 gemu za 1 Stellarite, Growth Fund asi 11 (?). Napoprvé je dvojnásobek, i tak je to horší než fondy.', 'Stellarite si nech na příští fond.'] },
      { id: 'n_daily', nazev: 'Daily Pack', cena: '29–799 Kč', obr: 's_daily', znamka: 'ne', kratce: 'Supreme 799 Kč = 3 000 gemů',
        detail: ['Nízký násobek. Supply Pack zdarma vybírej denně (máš).'] },
      { id: 'n_kupony', nazev: 'Kupony', cena: '200 až 1 300 Stellarite', obr: 's_kupony', znamka: 'ne', kratce: 'Za Stellarite ne',
        detail: ['Kupony na outfity a skiny. Fialových máš 94, zlatých 22 a Dazzling 8. Nejdřív utrať ty.'] },
      { id: 'n_prisma', nazev: 'Prismastone Chest za gemy', cena: '400 gemů za klíč, 3 500 za 10', obr: 's_prisma', znamka: 'ne', kratce: 'Máš 225 klíčů, s Pirate Ship 245',
        detail: ['S zbraň padá asi s 0,5 % na otevření.', 'Zavřené počkají na Prismastone Chest Rebate, viz Poradna → Klíče a krabice.'] },
      { id: 'n_skylight', konec: '2026-12-08', nazev: 'Skylight Wish (Frostgleam)', cena: '2 400 gemů / tah', obr: 's_skylight', znamka: 'ne', kratce: '16 800 za kolo',
        detail: ['Skin kopí Frostgleam. Hráči hlásí 40 000+ gemů na hlavní cenu. Gemy dej jinam.'] }
    ] },
    { skupina: 'Obchody za herní měnu', polozky: [
      { id: 'n_torch', konec: '2026-12-10', nazev: 'Temple Torch shop', cena: '12 440 pochodní', obr: 's_torch_shop', znamka: 'ano', kratce: 'Random S-Grade Empyrium Shard 8 400',
        detail: ['S zbraň stála 32 000 pochodní. Až se obchod vrátí, má přednost. Celestial Equipment Choice (S výbava na výběr) 18 000. Teď: Empyrium úlomek.'] },
      { id: 'n_clan', konec: '2026-12-27', nazev: 'Clan Shop', cena: 'máš 14 883 bodů', obr: 's_clan_shop', znamka: 'ano', kratce: 'Dazzling Coupon 3 000, od 27. 12. Stardust Scepter 5 000',
        detail: ['Do 27. 12. Dazzling Coupon za 3 000. Po obnově obchodu 5 úlomků Stardust Scepter za 5 000, zbytek šetři na Goldwish Cudgel (10 000). Manor Key kupuj v Estate Shopu, je tam za mince. Nabídku jsem naposledy viděl 21. 12.'] },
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
        ['Denně zdarma: Hero Patrol, modlitba u oltáře, Soulstone Shop (úlomky zdarma, za Soulstones jen Eternal Trialstone), Honor Shop (10 VC týdně), Clan Shop, Maze, Mine, Up-close Dangers, Expedition, Hero Duel.',
          'Void Fragment (VC) šetřit – je to nejvzácnější surovina nad Mythic (~18 týdně).',
          'Hrdinové: všichni na Lv60 a ★2 (buff všem), pak Hero Assist 40 u „zelených“ hrdinů, Wukong ★4–5.',
          'Oltáře: průlomy Equipment a Hero Altaru na Lv50 / 60 / 80.',
          'Empyrium: aspoň Stardust Scepter ★1 z levných úlomků, cíl Evernight Lamp.',
          'Draci: Shadex ALE, Swordian LE a jeden SS drak na LE (do té doby Magmar PE). Mythic draci moc nepřidají.',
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
        ['1 S Mythic zbraň = 8 S Epic zbraní (4× jedna S zbraň + 4× druhá stejného druhu, třeba 4× Fist a 4× Might) + ~37 běžných Epic jako palivo.',
          'Trident = 2× S Mythic zbraň + 2 500 Soulsmith Essence (rozbitím: E 27, R 9, G 3, C 1 → ~93 Epic kusů). Ve hře to vidíš jako rudu v Divine Arms (1 714/2 500).',
          'Další úrovně SS chtějí Flawless Divinite (1 ks = 300 VC, jeden máš): M+1 300 VC … Chaos 6 300 VC.',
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
        'Tvoje Power je dobrá: All Damage +5 % (slot 4) je nejcennější řádek a Crit Damage +22,2 % je skoro na stropu 23 %. Slabší je slot 3 (Damage to Airborne Units +5,1 %) – ideál Crit Chance.',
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
          'Prismastone: 60 otevření = Epic S kus, S celkem 2,26 % (3,9 % s rate-upem). Jen v Chest Rebate, nejlíp když se potká se zvýšenou šancí na sadu, kterou potřebuješ.',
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
