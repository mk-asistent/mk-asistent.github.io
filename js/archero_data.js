// Archero – data stránky (píše Claude; zdroj: záznamy obrazovky účtu 7. 12. a 10. 12. 2026 + rešerše archero.wiki, Reddit, PocketGamer).
// Obrázky: archero/i_*.jpg = výřezy vybavení, s_*.jpg = snímky obrazovky (442×960), k_*.jpg = kusy z kolekce.
// Herní data, žádné osobní údaje.

export const DATA = {
  stav: {
    kdy: 'Stav z videa 24. 12. 2026 dopoledne',
    titul: 'Wukong ★★★★ v Golden Eyes',
    podnadpis: 'Level 110 · N95 · H63 · i12',
    postup: { N: [95, '39/40'], H: [63, '5/10'], I: [12, '20/30'] }, // rozdělaná kapitola; podle ní se počítá přehled kapitol i „kterou do Quick Raidu“
    shrnuti: 'Za tři dny přibylo 22 tisíc útoku a 254 tisíc HP, hlavně díky SS zbroji. Teď je nejvíc síly zdarma v dracích. Prismastone klíče neotvírej dřív než 25. 12. po 17:00 a Stellarite si nech na příští Growth Fund.',
    cisla: [
      ["Úroveň účtu", "110", "26 % do 111"],
      ["ATK", "291 531", "+22 082 od 21. 12."],
      ["HP", "1 472 559", "+254 053 od 21. 12."],
      ["Gemy", "3 867", "Stellarite 5 550"],
      ["Zlato", "130,7 mil.", "45 mil. nech na level 111"],
      ["Klíče", "225 Prismastone", "168 Dragon · 34 Relic · 13 Pet · 9 Manor · 2 Sigil"],
      ["Kapitoly", "N95 · H63 · i12", "39/40, 5/10 a 20/30; Hero naposledy ověřeno 21. 12."],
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
      detail: ['Tvoje první SS výbava. Název a kvalita ve videu nejsou napsané, příště otevři její detail.', 'Refine za svitky udělej dvakrát (400 svitků a 46 000 zlata). Dalších 400 svitků zbroje nech na Equipment Altar.', 'Na další stupeň Mythic +1 chybí S zbroj v Ancient Legendary, viz Poradna → SS zbroj.'] },
    { nazev: 'Celestial Band', obr: 'i_band', kratce: 'Prsten · S Mythic M+2 · Lv.105', verdikt: 'nechat', detail: ['Refine → Advance jde hned. Dej do něj jeden obyčejný Perfect Epic prsten (Dragon\'s Ring nebo Vilebat Ring), ne Expedition Ring.', 'Přeskládáním jewelů ho zvedneš na stupeň 28 zadarmo: při plném HP Attack Speed +20 %. Viz Poradna → Drahokamy.'] },
    { nazev: 'Celestial Bracer', obr: 'i_bracer', kratce: 'Náramek · S Mythic M+2 · Lv.100', verdikt: 'nechat',
      detail: ['Refine stojí na 50/50 a chce obyčejný Perfect Epic náramek. Žádný teď nemáš, počkej na něj.', 'Přeskládáním jewelů ho zvedneš na stupeň 28 zadarmo, viz Poradna → Drahokamy.'] },
    { nazev: 'Celestial Talisman', obr: 'i_talisman', kratce: 'Locket · S Mythic M+2 · Lv.105', verdikt: 'nechat',
      detail: ['Refine je nejdál ze všech kusů: Legendary ★1. Další krok stojí 300 svitků locketu (máš 2 136) a 40 000 zlata.', 'S kusy do Refine nedávej.'] },
    { nazev: "Dragon's Ring", obr: 'i_dring', kratce: 'Prsten · M+2 · Lv.98', verdikt: 'nechat',
      detail: ['Refine za 200 svitků prstenu a 28 000 zlata jde hned.', 'V Normal a Hero ho nech, chrání proti střelám (Projectile Resistance +12 %).', 'V Infernu zkus místo něj Bull Ring z batohu. Odolnost proti střelám tam skoro nefunguje.'] },
    { nazev: 'Laser Bat', obr: 'i_bat', kratce: 'Spirit · TT+1 · Lv.105', verdikt: 'nechat',
      detail: ['Refine → Advance jde hned. Dej do něj jeden Laser Bat v Perfect Epic, druhý patří Bone Warriorovi.', 'Void Fragment do něj nedávej.'] },
    { nazev: 'Bone Warrior', obr: 'i_bone', kratce: 'Spirit · Titan Tales · Lv.105', verdikt: 'nechat',
      detail: ['Titan Tales je hotové.', 'Refine → Advance jde hned, materiál je druhý Laser Bat v Perfect Epic.', 'Běžnému glyfu (Spirit Glyph VI) svítí Evolve, udělej ho jako první.'] },
    { nazev: 'Enlightenment', obr: 'i_book', kratce: 'Kniha · M+1 · Lv.110', verdikt: 'nechat',
      detail: ['Refine → Advance jde hned za jednu obyčejnou Epic knihu (Ice Realm nebo Enlightenment). Kniha bude na Epic ★7, místo na zlatý glyf otevře až další Advance.', 'Na M+2 potřebuje obyčejnou knihu v Ancient Legendary a tu nemáš. Celestial Codex je S kus, ten ne. Nespěchá.'] }
  ],

  kolekce: [
    { obr: 'k_mightS', nazev: 'S Celestial Might', co: 'Legendary a Perfect Epic · na Trident' },
    { obr: 'k_spearS', nazev: 'S Demon King Spearshield', co: 'Legendary · záloha na Trident' },
    { obr: 'k_kolaz_batoh', nazev: 'S Expedition Fist', co: 'Legendary a Perfect Epic · na Trident' },
    { obr: 'x_krabice_zbran', nazev: 'Krabice S zbraně', co: 'zavřená · otevřít až po první zbrani z truhel' },
    { obr: 'k_bandS', nazev: 'S Celestial Bracer', co: 'Ancient Legendary · na Titan Tales' },
    { obr: 'k_talismanS', nazev: 'S Celestial Talisman', co: 'Ancient Legendary · na Titan Tales' },
    { obr: 'k_wolfS', nazev: 'S Expedition Locket', co: 'Legendary · nechat' },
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
    {"obr": "m_rune", "nazev": "Runes", "co": "1 458 · 289 pokusů podle plánu"},
    {"obr": "m_blood", "nazev": "Bloodthirst Stone", "co": "259 / 350 · Equipment Altar"},
    {"obr": "m_balanced", "nazev": "Balanced Magestone", "co": "9 791 · Mistarion na Lv.48"},
    {"obr": "m_attack", "nazev": "Attack Magestone", "co": "831 · Magmar"},
    {"obr": "st_dD", "nazev": "Defense Magestone", "co": "797 · Geogon"},
    {"obr": "m_glinting", "nazev": "Glinting Dragonite", "co": "364"},
    {"obr": "m_trial", "nazev": "Eternal Trialstone", "co": "38 / 50 · Wukong v Hero Assist"},
    {"obr": "m_emblem", "nazev": "Brave Emblem", "co": "7 124 · Hero Assist"}
  ],

  systemy: [
    {"nazev":"SS zbroj", "obr":"i_kolaz_vybava", "ikona":"i_warplate", "otazka":"sszbroj", "znamka":"ok", "stav":"Hotová, Lv.100", "tip":"Další stupeň Mythic +1 počká, chybí S zbroj v Ancient Legendary."},
    {"nazev":"Trident", "obr":"s_trident", "ikona":"x_krabice_zbran", "otazka":"trident", "znamka":"cil", "stav":"Chybí 1 S zbraň a 10 obyčejných Epic zbraní", "tip":"Nastav Wish na zbraně a otevři Prismastone, až bude zvýšená Expedition."},
    {"nazev":"Empyrium", "obr":"s_empyrium", "ikona":"e_scepter", "otazka":"empyrium", "znamka":"cil", "stav":"Stardust Scepter ★0 nasazený, 7/30", "tip":"Na ★1 chybí 23 úlomků. Do druhého slotu míří Die of Destiny, 45/60."},
    {"nazev":"Hrdinové", "obr":"s_assist", "ikona":"h_wukong", "otazka":"hrdinove", "znamka":"ted", "stav":"30 z 32 · Wukong ★4, 32/120", "tip":"Dragon Girl povyš na ★3, úlomky máš 40/40."},
    {"nazev":"Draci (Dragon Magic)", "obr":"s_drak", "ikona":"x_dr_mistarion", "otazka":"draci", "znamka":"ted", "stav":"Magmar 48 · Geogon 56 · Shadex 60", "tip":"Největší zisk zdarma: Magmar na Perfect Epic a Mistarion místo Shadexe."},
    {"nazev":"Mazlíčci", "obr":"s_pety", "ikona":"p_penguin", "otazka":"mazlicci", "znamka":"ted", "stav":"Unicorn 89 · Penguin King 79 · Capy 81", "tip":"Penguin King na 80 a Nightstar Cat Evolution. Pet truhly do prvního celého mazlíčka."},
    {"nazev":"Totemy", "obr":"s_totemy3", "ikona":"tt_jewel", "otazka":"totemy", "znamka":"ted", "stav":"Tři žluté na +3, jeden fialový na +3", "tip":"Tři nasazené žluté na +4. Popela máš 3 149."},
    {"nazev":"Drahokamy", "obr":"s_jewel_levely", "ikona":"x_g47", "otazka":"drahokamy", "znamka":"ted", "stav":"5 kusů z 9 má součet 28+", "tip":"Přeskládáním zvedneš Ring 1 i Bracelet na 28. Nejdřív všechno vyfoť."},
    {"nazev":"Runy", "obr":"s_runy", "ikona":"r_power", "otazka":"runy", "znamka":"ted", "stav":"1 458 run · všech pět na Lv.13", "tip":"Power na 1 000, Courage na 850, Recovery na 650 pokusů."},
    {"nazev":"Sigily", "obr":"s_sigil", "ikona":"c_sigil", "otazka":"systemy", "znamka":"ted", "stav":"Faith 36 · 12 sigilů čeká na Vision Stone", "tip":"Jediný Vision Stone dej do Toxic Strike."},
    {"nazev":"Relikvie", "obr":"s_relikvie", "ikona":"c_relic", "otazka":"systemy", "znamka":"ted", "stav":"Supreme 2/7 · Holy 13/43", "tip":"Challenger Headband na ★5, máš 182 úlomků ze 180."},
    {"nazev":"Křídla", "obr":"s_kridla", "ikona":"w_nocturne", "otazka":"systemy", "znamka":"ok", "stav":"Nocturne Lv.70/120 · ★0", "tip":"Na Lv.71 chybí 132 Winged Breath."},
    {"nazev":"Outfity a skiny", "obr":"s_outfit", "ikona":"x_kupon_dazzling", "otazka":"kupony", "znamka":"ted", "stav":"Kupony 94 / 22 / 8", "tip":"Urasil – Royal Knight za 55 fialových. Dazzling jen na Golden Eyes."},
    {"nazev":"Equipment Altar", "obr":"s_equip_altar", "ikona":"o_equip", "otazka":"oltare", "znamka":"ok", "stav":"56/60 · Bloodthirst Stone 259/350", "tip":"Kameny přijdou samy. Nech na něj 400 svitků zbroje."},
    {"nazev":"Hero Altar", "obr":"s_hero_altar", "ikona":"o_hero", "otazka":"oltare", "znamka":"ok", "stav":"60/60", "tip":"Nechat."},
    {"nazev":"Talenty", "obr":"s_talenty", "ikona":"x_talent", "znamka":"ok", "stav":"191 upgradů · další na levelu 111", "tip":"Nech na ně 45 mil. zlata."}
  ],

  smer: [
    "Dnes vyber, co leží zdarma: Magmar na Perfect Epic a Mistarion místo Shadexe dají asi +2 500 Attack a +4 900 HP.",
    "Raidara's Empyrium Power nekupuj, úlomky z ní nechceš. Stellarite si nech na příští Growth Fund.",
    "Prismastone klíče otevři až 25. 12. po 17:00, a jen když je zvýšená Expedition. Po první Expedition Fist nebo Celestial Might přestaň.",
    "Trident teď brzdí obyčejné zbraně. Sbírej je v Quick Raid H60 a H56, ve Wish a v Expedition. Žádnou nerozebírej.",
    "Kapitoly v pořadí N95 do 2. 1., potom N96 a dál k N100-40, pak H63 a i12.",
    "Dragon klíče drž na zvýšenou šanci na Magmara nebo Voideona. Práh 70 000 ve Spend Gifts nech být.",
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
    "kontrola24"
   ],
   "plnaPozn": "Kontrola plánu notebookem z 24. 12. před opravami. Co v ní platilo, je v téhle kartě už opravené. Notebook by otevřel všech 225 Prismastone klíčů hned a šel na práh 70 000, po přepočtu platí počkat a práh vynechat.",
   "otazka": "Co dělat v jakém pořadí do 4. ledna?",
   "kratce": "Dnes vyber, co leží zdarma, hlavně Magmara a Mistariona. Nic nekupuj, Stellarite si nech na příští Growth Fund. Prismastone klíče otevři až po 25. 12. 17:00, a jen když je zvýšená Expedition.",
   "zdroj": "Zdroj: tvoje video 24. 12. 2026, společná kontrola Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře.",
   "obrazky": [],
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
       "pá 25. 12. 17:00",
       "zvýšená šance v Prismastone",
       "po 17:00 se podívat, která sada je zvýšená; do té doby klíče neotvírat"
      ],
      [
       "ne 27. 12. 17:00",
       "Clan Shop, Pet Shop, Estate Shop, Monster Arena",
       "Dazzling Coupon, 5 Manor klíčů, 2× Fiery Frog"
      ],
      [
       "po 28. 12. 17:00",
       "první týden Champions' Christmas, Soulstone Shop",
       "900 XP, máš 675"
      ],
      [
       "út 29. 12. 17:00",
       "Lucky Ball",
       "dohrát všechny hody, obchod běží do 30. 12."
      ],
      [
       "so 2. 1. 17:00",
       "Golden Bell, Hero Defense, Login Rewards, zvýšená šance na draky",
       "Normal 95, 11 000 bodů, všechny odměny vybrat ručně"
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
     "nadpis": "Dnes zdarma, v tomhle pořadí"
    },
    {
     "karty": [
      {
       "o": "x_dr_magmar",
       "n": "Magmar na Perfect Epic",
       "s": "Attack +274, HP +779",
       "t": "Jako materiál dej Magmara na Lv.1 a Starrite na Lv.1. Level zůstane.",
       "z": "ted"
      },
      {
       "o": "x_dr_mistarion",
       "n": "Mistarion místo Shadexe",
       "s": "Attack +2 231, HP +4 143",
       "t": "Hned ho dej na Lv.48. Stojí 7 900 Balanced Magestone a asi 8,6 mil. zlata.",
       "z": "ted"
      },
      {
       "o": "p_penguin",
       "n": "Polar Penguin King na 80",
       "s": "Damage to Mobs +5 %",
       "t": "Chybí mu jediný level: 600 Pet Snack a 500 000 zlata.",
       "z": "ted"
      },
      {
       "o": "r_power",
       "n": "Runy na další odměny",
       "s": "Attack +150, HP +100",
       "t": "Power 150, Courage 100 a Recovery 39 pokusů.",
       "z": "ted"
      },
      {
       "o": "c_relic",
       "n": "Tři hvězdy relikvií",
       "s": "úlomky máš",
       "t": "Challenger Headband, Pirate's Shank a Holy Water, potom levely.",
       "z": "ted"
      },
      {
       "o": "tt_equip",
       "n": "Tři totemy na +4",
       "s": "440 až 500 z 3 149 popela",
       "t": "Předtím otevři jednu ze čtyř krabic a vyber Griffin's Heart.",
       "z": "ted"
      }
     ],
     "cislovat": true
    },
    "Dalších deset kroků (Refine, glyfy, jewely, Toxic Strike, Dragon Girl, Wish…) je v záložce Co teď, můžeš je tam odškrtávat.",
    {
     "nadpis": "Každý den"
    },
    [
     "160 energie: dvakrát dokoupit za 60 a 80 gemů. Počítá se do několika akcí naráz.",
     "Hero Defense 2×, Hero Duo 3 hry, Ancient Maze i s druhým vstupem.",
     "Login Rewards: sedmý den vychází na 30. 12. Dohromady ještě 1 200 Stellarite, 1 400 gemů a 6 Prismastone klíčů.",
     "Expedition v Normal od patra 1 426. Leží tam výbava zdarma, může z ní padnout zbraň na Trident."
    ],
    {
     "nadpis": "Tři věci nedělej"
    },
    {
     "karty": [
      {
       "o": "x_key_prisma",
       "n": "Prismastone klíče a krabici zbraně",
       "s": "zatím neotvírat",
       "t": "Klíče až 25. 12. po 17:00, když je zvýšená Expedition. Krabici, až padne první Expedition Fist nebo Celestial Might.",
       "z": "ne"
      },
      {
       "o": "k_kolaz_batoh",
       "n": "Zbraně a S kusy",
       "s": "nerozebírat",
       "t": "Neobětuj je ani na oltáři a nedávej je do Refine. Fuse All nepoužívej.",
       "z": "ne"
      },
      {
       "o": "x_key_dragon",
       "n": "8 Dragon truhel kvůli Lucky Ball",
       "s": "ne",
       "t": "Na další odměnu za 250 hodů to stejně nevyjde. Klíče patří zvýšené šanci na Magmara nebo Voideona.",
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
       "225 Prismastone klíčů",
       "notebook všechny hned, Astra a Claude počkat na Expedition",
       "počkat a otevírat jen do první zbraně"
      ],
      [
       "Raidara's Empyrium Power",
       "všichni koupit",
       "nekupovat, úlomky Empyria z ní nechceš"
      ],
      [
       "Práh 70 000",
       "notebook ano, Astra a Claude ne",
       "ne, gemy na něj nemáš"
      ],
      [
       "8 Dragon truhel",
       "Astra a Claude nejdřív ano, po přepočtu všichni ne",
       "ne"
      ],
      [
       "Čtyři krabice totemů",
       "notebook všechny Skyborne Armor, Astra a Claude jednu Griffin's Heart",
       "jednu na Griffin's Heart, tři nechat"
      ],
      [
       "Runy",
       "notebook nejbližší odměnu u všech pěti",
       "Power, Courage a Recovery"
      ],
      [
       "První relikvie",
       "notebook Pirate's Shank, Astra a Claude Challenger Headband",
       "Challenger Headband, úlomky máš na obě"
      ]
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
       "level 111: talenty, Wukong 111, 10 500 gemů z Growth Fundu",
       "74 % úrovně; nech si 45 mil. zlata"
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
       "leden až únor",
       "Trident",
       "1 S zbraň a 10 obyčejných Epic zbraní"
      ],
      [
       "21. 1. až 9. 3. (?)",
       "Prismastone Chest Rebate",
       "zbylé klíče"
      ]
     ]
    },
    {
     "nadpis": "Co mi poslat jako snímek"
    },
    "Okno zvýšené šance u Prismastone a Pet Chest, detail SS zbroje, Hero kapitoly a batoh zbraní dva dny po sobě. Celý seznam je v záložce Co teď.",
    {
     "odkaz": [
      [
       "gemy",
       "Gemy a rozpočet"
      ],
      [
       "klice",
       "Klíče a krabice"
      ],
      [
       "trident",
       "Trident"
      ],
      [
       "draci",
       "Draci"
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
   "kratce": "Normal 93 i 94 máš hotové a stojíš na Normal 95, vlna 39 ze 40. Dokonči ho jako první: do 2. 1. mají příšery v Normal díky Golden Bell o 17 % nižší útok i HP. Do Quick Raidu dávej Hero 60 a Hero 56 kvůli obyčejným zbraním na Trident.",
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
       "n": "Normal 95 · 39/40",
       "s": "40 vln v jedné místnosti",
       "t": "Chybí už jen poslední vlna. Potom N96 (20 vln), N97 (50 místností), N98 (10 bossů), N99 (30) a N100 (40). Za N100-40 se otevře pátý totem.",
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
   "zdroj": "Tabulky archero.wiki a Archero Wiki by DQ, stav z videa 24. 12. 2026."
  },
  {
   "id": "posun",
   "skupina": "Kapitoly a farmení",
   "ikona": "sk_life",
   "nazev": "Zaseknutý postup",
   "znamka": "ted",
   "otazka": "Stojím na N95 (39 ze 40 vln), H63 5/10 a i12 20/30. Co změnit a jak se posunout?",
   "kratce": "Nejdřív Normal 95, chybí ti poslední vlna a do 2. 1. jsou příšery v Normal díky Golden Bell o 17 % slabší. Potom N96 a dál k N100, teprve po 2. 1. H63 a i12. Před pokusem si nasaď nové draky, leží na účtu zdarma.",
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
       "n": "Normal 95",
       "s": "39/40 · do 2. 1.",
       "t": "Všech 40 vln je v jedné místnosti. Zkus to s novými draky a předtím hru restartuj, kapitola se umí sekat.",
       "z": "ted"
      },
      {
       "o": "tt_dragon",
       "n": "Normal 96 až 100",
       "s": "N96 má 20 vln",
       "t": "Dokud běží Golden Bell. Za N100-40 se otevře pátý totem.",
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
     "nadpis": "Síla, která ti leží na účtu"
    },
    {
     "karty": [
      {
       "o": "x_dr_mistarion",
       "n": "Dva draci",
       "s": "největší zisk",
       "t": "Magmar na Perfect Epic a Auspicious Mistarion místo Shadexe. Dohromady asi +2 500 Attack a +4 900 HP.",
       "z": "ted"
      },
      {
       "o": "p_penguin",
       "n": "Polar Penguin King 79 → 80",
       "s": "600 Pet Snack · 500 000 zlata",
       "t": "Damage to Mobs +5 % všem hrdinům.",
       "z": "ted"
      },
      {
       "o": "i_band",
       "n": "Refine → Advance",
       "s": "materiál v batohu",
       "t": "Ring 1, Spirit 1, Spirit 2 a Spellbook, základ kusu +1 až +4 %.",
       "z": "ted"
      },
      {
       "o": "x_g47",
       "n": "Přeskládat jewely",
       "s": "zdarma",
       "t": "Ring 1 na stupni 28 dá Attack Speed +20 % při plném HP.",
       "z": "ted"
      }
     ]
    },
    {
     "nadpis": "Na co si dát pozor"
    },
    [
     "Štít Geogona střídej s nesmrtelností Frothy Capy, ať se kryjí za sebou.",
     "Odolnost proti střelám nestačí, příšery v N95 z ní pětinu ignorují. Spoléhej na rychlé zabití, nezranitelnost a srdce.",
     "Bonus Golden Bell platí jen v Normal, v Infernu ho video neukázalo (?)."
    ],
    {
     "rada": [
      "ricochet",
      "aspd",
      "multishot",
      "invincible"
     ],
     "text": "Na N95 ber Ricochet, Attack Speed, Multishot a nezranitelnost."
    },
    {
     "nadpis": "Expedition"
    },
    "Normal i Hero máš otevřené až do patra 1520 a energii to nestojí. V Normal leží na patrech 1426 až 1520 pět Perfect Epic a pět Epic kusů náhodné výbavy, na Hero patrech 10 Dragon klíčů, 110 úlomků hrdinů a 2 600 Evolution Chip.",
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
   "zdroj": "Tvoje video 24. 12. 2026, společný plán Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře."
  },
  {
   "id": "farmeni",
   "skupina": "Kapitoly a farmení",
   "ikona": "x_g58",
   "nazev": "Farmení",
   "znamka": "ted",
   "plna": true,
   "otazka": "Kam dávat energii a Quick Raid na N95, H63 a i12?",
   "kratce": "Quick Raid dávej na Hero 60 a Hero 56: oba dávají obyčejné zbraně, které teď nejvíc brzdí Trident. Do 2. 1. utrať každý den 160 energie, část nech na pokusy o Normal 95.",
   "obrazky": [
    {
     "obr": "s_drak",
     "popis": "Snímek z 21. 12. Teď máš 831 Attack, 797 Defense a 9 791 Balanced Magestone. Padají jen v Hero a Infernu.",
     "kde": "Equipment → Dragon Magic"
    },
    {
     "obr": "s_kridla",
     "popis": "Snímek z 21. 12. Teď jsou Nocturne Wings Lv.70, 693/825 Winged Breath.",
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
       "Zbraně na Trident",
       "Hero 60",
       "zbraň + náramek, Defense Magestone"
      ],
      [
       "Zbraně na Trident",
       "Hero 56",
       "zbraň + spirit, Balanced Magestone"
      ],
      [
       "Attack Magestone a zbroj",
       "Hero 61",
       "další levely Magmara"
      ],
      [
       "Knihy a prsteny",
       "Hero 62",
       "kniha + prsten"
      ],
      [
       "Vejce Flame Ghost",
       "Hero 27",
       "do Pet Parku, k tomu zbraň + kniha"
      ],
      [
       "Legendary totem",
       "Normal od 81",
       "nejvíc XP, ale žádné kameny na draky ani Bloodthirst Stone"
      ]
     ]
    },
    [
     "Inferno 12 do Quick Raidu zatím nejde, nejdřív ho dokonči (20/30). Potom dá Balanced Magestone.",
     "N93 a N94 možná ještě taky ne (?), hra u nové kapitoly chce dvě dokončení."
    ],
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
       "ne, není v rozpočtu"
      ]
     ]
    },
    [
     "Nejdřív Hero Defense 2×5 a denní režimy, zbytek do pokusů o N95 a do Quick Raidu.",
     "Energii ze 7 nevybraných Stage Rewards ber postupně, nad 40 se přestane sama doplňovat.",
     "Nastav Wish na zbraně (Shop → Chests → Wishes), platí i pro kapitoly.",
     "Zbraně a S kusy nerozebírej, neobětuj ani nedávej do Refine, dokud není hotový Trident."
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
   "zdroj": "Tvoje video 24. 12. 2026, společný plán Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře.",
   "plnaPozn": "Odpověď je z 8. 12. pro N83 / H58 / i10. Dvě věci v ní neplatí: i9 dává Balanced a i10 Defense Magestone, a peří i Glittersand padají také v Normal."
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
   "plnaPozn": "Celá odpověď je z 10. 12. Neplatí z ní Quick Raid (teď Hero 60 a 56), stav Equipment Altaru ani rozpočet gemů.",
   "otazka": "Co mám každý den odjet a udělat?",
   "kratce": "Klan → odměny a karty → modlitba → Hero Patrol → Estate a Monster Farm, potom denní režimy, Expedition a Quick Raidy. Den ve hře končí v 17:00. Do 2. 1. přidej 160 energie denně (dva dokupy) a Hero Defense.",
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
       "máš 9 155 bodů, další truhla je za 11 000"
      ],
      [
       "Denně",
       "Hero Duel (až 10×)",
       "3 energie; stoly za 30 a 60 gemů ne",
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
     "Do 2. 1. dokup energii každý den dvakrát (60 + 80 gemů), po svátcích zase nejvýš jednou.",
     "Quick Raid máš teď 17 až 19× denně, protože 10 přidává pass. Základ: Hero 60 a Hero 56 kvůli zbraním na Trident.",
     "Expedition (0 energie): před resetem měj pod 10 lahviček, jinak nedostaneš denní.",
     "Úlomky relikvií padají denně jen do ~65 kusů – potom už nic do resetu."
    ],
    {
     "nadpis": "Gemy za den do 2. 1."
    },
    [
     "Po, St, Pá a Ne 240 (energie 140 + druhý vstup do Ancient Maze 100), Út, Čt a So 140.",
     "Dohromady asi 1 760 do 2. 1. Placená modlitba (50 za kus) v tom není."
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
       "Clan Shop",
       "Dazzling Coupon a 3× Manor Key, 9 000 ze 14 883 bodů"
      ],
      [
       "ne 27. 12. 17:00",
       "Estate a Pet Shop",
       "2× Manor Key za 800 mincí, 2× Fiery Frog za 30"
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
   "plnaPozn": "První text je z 21. 12., před velkým nákupem: krabici zbraně i práh 50 000 už máš. Další dva jsou z 10. a 13. 12., počty gemů v nich neplatí.",
   "otazka": "Kolik gemů dávat do kterého eventu a co se vyplatí?",
   "kratce": "Do 2. 1. dávej gemy jen do energie (140 denně) a do druhého vstupu Ancient Maze, dohromady asi 1 760. Práh 70 000 ve Spend Gifts vynech. Nejdřív končí Champions' Christmas (28. 12.) a Lucky Ball (29. 12.).",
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
       "Champions' Christmas",
       "28. 12.",
       "675 → 900 XP, 160 energie denně"
      ],
      [
       "Lucky Ball",
       "29. 12.",
       "dohrát všechny hody, Dragon truhly kvůli němu neotvírat"
      ],
      [
       "Ball Shop",
       "30. 12.",
       "po posledním hodu 5 Pet klíčů a Premium Coupon"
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
       "2× denně, 9 155 → 11 000 bodů"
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
     "Energie se počítá do Champions' Christmas i do Golden Bell, proto 160 denně.",
     "Prismastone klíče neotvírej do 25. 12. 17:00, potom má přijít zvýšená šance na Expedition (?)."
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
       "do 2. 1. dvakrát denně",
       "60 + 80 gemů, víc ne"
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
       "jen Rebate nebo zvýšená šance",
       "mimo event nikdy"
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
    ]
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
   "id": "petpark",
   "skupina": "Každý den a eventy",
   "ikona": "x_m_flameghost",
   "nazev": "Pet Park – která vejce",
   "znamka": "ok",
   "plna": true,
   "otazka": "Která vejce líhnout v Pet Parku a co tam dělat každý den?",
   "kratce": "Teď se líhnou 2× Ice Worm a 2× Queen Bee. Potom líhni monstra s Crit Damage. Pět takových dá dohromady asi +150 až +290 % Crit Damage.",
   "obrazky": [],
   "bloky": [
    {
     "nadpis": "Teď líhneš"
    },
    [
     "2× Ice Worm: 98 z 250. Na další hvězdu mu chybí jediný kus.",
     "2× Queen Bee: 97 a 86 z 200.",
     "Nech je dolíhnout, místa uvolní pro monstra s Crit Damage."
    ],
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
   "plnaPozn": "První dva texty jsou z 21. 12., třetí z 13. 12. SS zbroj, Bone Warrior a většina Refine jsou mezitím hotové a rada obětovat obyčejnou Perfect Epic zbraň už neplatí, protože žádnou nemáš.",
   "otazka": "Co dál s výbavou: Refine, fúze, levely, glyfy?",
   "kratce": "Dnes udělej Refine → Advance u Ring 1, obou spiritů a Spellbooku, potom Refine za svitky a Evolve dvou nasazených glyfů. Materiál na Refine máš v batohu a zlepšení zůstane i po výměně kusu. Trident teď brzdí obyčejné zbraně, ne ruda.",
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
     "nadpis": "Hned: Refine → Advance"
    },
    "Obětuj jen obyčejné kusy, nikdy S. PE = Perfect Epic, fialový kus se zlatými rohy. Kolik kusů krok vezme, ukáže okno.",
    {
     "cislovat": true,
     "karty": [
      {
       "o": "i_band",
       "n": "Ring 1",
       "s": "1 obyčejný PE prsten",
       "t": "Základ prstenu +30 → +33 %. Vlož Dragon's Ring nebo Vilebat Ring, ne Expedition Ring, ten je S.",
       "z": "ted"
      },
      {
       "o": "i_bat",
       "n": "Spirit 1 · Laser Bat",
       "s": "1 Laser Bat PE",
       "t": "Základ spiritu +24 → +28 %.",
       "z": "ted"
      },
      {
       "o": "i_bone",
       "n": "Spirit 2 · Bone Warrior",
       "s": "1 Laser Bat PE",
       "t": "Základ spiritu +24 → +28 %. V batohu máš přesně dva, na každého jeden.",
       "z": "ted"
      },
      {
       "o": "i_book",
       "n": "Spellbook",
       "s": "1 obyčejná Epic kniha",
       "t": "Základ knihy +6 → +7 %. Bude Epic ★7, místo na zlatý glyf otevře až další Advance na PE ★1.",
       "z": "ted"
      }
     ]
    },
    {
     "nadpis": "Hned: Refine za svitky"
    },
    {
     "tab": [
      [
       "Kus",
       "Cena",
       "Svitků potom zbude"
      ],
      [
       "Locket, jeden krok",
       "300 svitků, 40 000 zlata",
       "1 836"
      ],
      [
       "Ring 2, jeden krok",
       "200 svitků, 28 000 zlata",
       "1 153"
      ],
      [
       "Armor, dva kroky",
       "po 200 svitcích a 23 000 zlata",
       "421, z toho 400 nech na oltář"
      ]
     ]
    },
    {
     "nadpis": "Hned: glyfy a drahokamy"
    },
    [
     "Evolve svítí u 14 glyfů. Začni dvěma nasazenými: Spirit Glyph VI u Bone Warriora a Spellbook Glyph II. Jen ty přidají staty hned, zbylých 12 leží v batohu.",
     "Cesta: Equipment → kus → Refine → Glyph → Evolve. Materiál ukáže až okno, před potvrzením ho zkontroluj.",
     "Ring 1 a Bracelet zvedneš na stupeň 28 přeskládáním kamenů, postup je na kartě Drahokamy."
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
       "t": "Lišta je plná. Jakmile nějaký padne, dej ho sem.",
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
       "o": "k_warplate11",
       "n": "SS zbroj na Mythic +1",
       "s": "chybí S zbroj v Ancient Legendary",
       "t": "Flawless Divinite už máš. Až po Tridentu.",
       "z": "cil"
      },
      {
       "o": "x_void_fragment",
       "n": "Trident na Mythic +1",
       "s": "Void Fragment 36 z 300",
       "t": "Šetři je sem. K tomu bude potřeba další S zbraň v Ancient Legendary.",
       "z": "cil"
      }
     ]
    },
    "Ruda Trident nebrzdí. Máš 1 714 z 2 500 a obyčejné kusy v batohu dají i bez zbraní přes 3 000 (výpočet). Rozebírej až v den kování.",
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
       "všechny; obyčejnou Epic ani PE teď nemáš",
       "Trident"
      ],
      [
       "Zbroje",
       "2 PE (máš 4) a 6 Epic (máš 0)",
       "SS zbroj na Mythic +1"
      ],
      [
       "Náramky",
       "první obyčejný PE",
       "Refine Braceletu"
      ],
      [
       "Knihy",
       "druhá obyčejná Epic",
       "další Advance Spellbooku (?)"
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
     "Weapon chce na další level 1 500 svitků, máš 285. U Armoru svitky padnou na Refine a oltář.",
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
       "n": "Giant's Contract, Arcanum of Time, Celestial Codex",
       "s": "neobětovat",
       "t": "Kovárna je nabídne u Enlightenmentu. Codex je S kus.",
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
    "Hotovo: SS zbroj, Bone Warrior na Titan Tales a medaile za S kusy.",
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
     "Vyber jeden druh: Expedition Plate, nebo Demon King Warplate. Od každého máš jeden kus v Perfect Epic.",
     "Chybí 3 stejné S Epic zbroje a 6 obyčejných Epic zbrojí, nemáš zatím žádnou. 2 obyčejné Perfect Epic zbroje máš.",
     "Třikrát: S Epic + 2 obyčejné Epic → S Perfect Epic.",
     "Dvakrát: 2 stejné S Perfect Epic + 1 obyčejná Perfect Epic → S Legendary.",
     "Nakonec 2 stejné S Legendary → Ancient Legendary."
    ],
    "Expedition Plate má v Prismastone truhlách padat častěji asi od 25. do 28. 12. (?). Klíče ale otevírej kvůli zbrani na Trident, zbroj je jen zisk navíc.",
    {
     "pozor": "S zbroje nerozebírej, neobětuj a nedávej do Refine. Šetři i Void Fragment (máš 36), dalších 300 patří Tridentu na Mythic +1."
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
   "kratce": "Chybí ti jediná S zbraň: Expedition Fist, nebo Celestial Might. Druhou dá zavřená krabice. Skutečná brzda jsou teď obyčejné zbraně, potřebuješ jich 10 v Epic kvalitě a nemáš žádnou.",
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
     "Quick Raid na Hero 60 a Hero 56, oba dávají zbraně.",
     "Shop → Chests → Wishes: nastav všechna přání na zbraně.",
     "Expedition v Normal, patra 1 426 až 1 520. Náhodná výbava leží na patrech 1 430, 1 455, 1 470, 1 495, 1 515 (Epic) a 1 440, 1 460, 1 480, 1 500, 1 520 (Perfect Epic).",
     "Kovárna → Exchange ne. Ze dvou zbraní udělá jednu stejné kvality a ještě stojí gemy. Smysl má až těsně před kováním, když do trojice chybí jeden konkrétní název."
    ],
    {
     "nadpis": "225 Prismastone klíčů"
    },
    {
     "karty": [
      {
       "o": "x_key_prisma",
       "n": "Do 25. 12. 17:00",
       "s": "neotvírat",
       "t": "Teď je zvýšená Celestial. Podle pořadí sad má po ní přijít Expedition.",
       "z": "nechat"
      },
      {
       "o": "x_key_prisma",
       "n": "Po 17:00 otevřít okno zvýšené šance",
       "s": "jen se podívat",
       "t": "Když je tam Expedition Fist, otevírej po deseti. Když přijde jiná sada, nech klíče zavřené.",
       "z": "ted"
      },
      {
       "o": "x_krabice_zbran",
       "n": "Po první zbrani přestaň",
       "s": "šance 61 až 74 %",
       "t": "Padne Expedition Fist → z krabice vyber Celestial Might. Padne Celestial Might → vyber Expedition Fist. Demon King Spearshield nevybírej.",
       "z": "cil"
      },
      {
       "o": "x_key_prisma",
       "n": "Zbylé klíče",
       "s": "na Rebate",
       "t": "Prismastone Chest Rebate vrací 10 až 20 % klíčů. Nejspíš přijde mezi 21. 1. a 9. 3.",
       "z": "nechat"
      }
     ],
     "cislovat": true
    },
    "Když zbraň padne, bývá to kolem 91. až 95. otevření. Při otevírání po deseti spotřebuješ průměrně 130 až 149 klíčů (výpočet i s případy, kdy nepadne).",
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
       "jen klíče, které máš, a při zvýšené Expedition nebo Celestial"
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
       "Flawless Divinite (máš) a S zbroj v Ancient Legendary (chybí)"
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
   "plnaPozn": "První text je z 24. 12. Notebook v něm radí otevřít klíče hned, po přepočtu s Astrou platí počkat na zvýšenou Expedition. Ostatní texty jsou starší a počítají ještě se 2 až 4 chybějícími S zbraněmi."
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
   "kratce": "Dnešní sady nech, žádná nečeká na Swap. Toč kvůli pevným odměnám za počet pokusů: Power 150×, Courage 100× a Recovery 39×. Stojí to 1 445 z 1 458 Runes a dá natrvalo Attack +150 a HP +100.",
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
       "1. Power 850 → 1 000",
       "150 (750 Runes)",
       "+90 Attack"
      ],
      [
       "2. Courage 750 → 850",
       "100 (500 Runes)",
       "+60 Attack"
      ],
      [
       "3. Recovery 611 → 650",
       "39 (195 Runes)",
       "+100 HP"
      ],
      [
       "Celkem",
       "289 (1 445 Runes a 1,45 mil. zlata)",
       "+150 Attack a +100 HP"
      ],
      [
       "Až budou další Runes",
       "Saviour 603 → 650: 47 · Luck 651 → 700: 49",
       "+100 HP za každou"
      ]
     ]
    },
    [
     "Talent → Rune → Forge. Jeden pokus stojí 5 Runes a 5 000 zlata.",
     "Od 450 do 1 000 je odměna po 50 pokusech (+30 Attack nebo +100 HP).",
     "Zbude 13 Runes, to jsou 2 pokusy (výpočet). Nech si je na denní úkol v Daily Quests."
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
       "s": "150 pokusů",
       "t": "Jen kdyby padl Crit Chance spolu s All Damage aspoň 5 %.",
       "z": "ted"
      },
      {
       "o": "r_courage",
       "n": "Courage",
       "s": "100 pokusů",
       "t": "Jen kdyby padl vyšší Attack než +5,9 %.",
       "z": "ted"
      },
      {
       "o": "r_recovery",
       "n": "Recovery",
       "s": "39 pokusů",
       "t": "Multishot i rychlejší líhnutí už máš. Jen kdyby obojí zůstalo a přibyly Diagonal Arrows.",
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
    "Ne. Žádná z letošních vánočních akcí za Forge neodměňuje. Dokonalé sady hledej až na Rune Lv.15, dnes máš všech pět na Lv.13."
   ],
   "zdroj": "Tvoje videa 24. 12. 2026, společný plán Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře."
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
   "plnaPozn": "Odpověď je z 21. 12. a závěr platí dál: notebook, Astra i Claude se shodli, že samostatný build ne. Počty run a kamenů v ní jsou starší.",
   "otazka": "Mám stavět PvP build?",
   "kratce": "Ne. Samostatný build by stál gemy, runy i materiál, který chybí na Trident. Kladivo je v Hero Duelu samo o sobě špička, takže stačí před zápasem zdarma přehodit hrdinu a dva kusy z batohu.",
   "obrazky": [],
   "zdroj": "Tvoje video 24. 12. 2026, společný plán Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře.",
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
    "Máš 460 pohárů. Season 154 končí 3. 1. v 17:00.",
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
    "Kvůli Honor Stones. Teď jich máš 798. Nejdřív za 3 000 outfit Shade – Crimson Blade (Attack +120 všem hrdinům, zůstane i po skončení outfitu), potom každý týden 10 Void Fragment za 2 500.",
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
   "kratce": "Nejdřív otevři jednu ze 4 krabic a vyber Griffin's Heart. Potom dej tři žluté nasazené totemy na +4 a lepšího žlutého Griffina na +2. Stačí 440 až 500 popela z 3 149.",
   "plnaPozn": "Obě odpovědi jsou ze 13. 12. Zásoba popela, nasazené kusy a rady ke krabicím v nich už neplatí.",
   "obrazky": [
    {
     "obr": "s_totemy3",
     "popis": "Starší snímek z 21. 12., fialový Jewel je dnes na +3. Dragon a Pet jsou zamčené.",
     "kde": "Talent → Totem"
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
       "o": "tt_box",
       "n": "Jedna krabice: Griffin's Heart",
       "s": "1 ze 4 · Equipment → Gift Pouch",
       "t": "Porovnej ho se žlutým +1 z batohu (Jewel Base Stats +15 %, Attack +2,05 %) a vyber lepší řádky.",
       "z": "ted"
      },
      {
       "o": "tt_equip",
       "n": "Equipment · Skyborne Armor",
       "s": "+3 → +4 · 120 popela",
       "t": "Equipment Base Stats 31,5 → 36 %.",
       "z": "ted"
      },
      {
       "o": "tt_relic",
       "n": "Relic · Earthborne Relic",
       "s": "+3 → +4 · 120 popela",
       "t": "Relic Base Stats 36,75 → 42 % a nový řádek.",
       "z": "ted"
      },
      {
       "o": "tt_hero",
       "n": "Hero · Oathblade's Vow",
       "s": "+3 → +4 · 120 popela",
       "t": "Hero Skin Stats 36,75 → 42 %.",
       "z": "ted"
      },
      {
       "o": "tt_jewel",
       "n": "Jewel · lepší žlutý Griffin's Heart",
       "s": "na +2 · 80 popela z +1, 140 z +0",
       "t": "Porovnej ho s nasazeným fialovým +3. Nech ten, po kterém je vyšší Attack a HP.",
       "z": "ted"
      }
     ]
    },
    [
     "Zlata to stojí asi 1,3 milionu (?). Zbylé 3 krabice nech zavřené.",
     "Dragon totem se otevře po N100-40, Pet totem po N120-20."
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
     "Popel z Clan Shopu teď nepotřebuješ.",
     "Nasazené totemy zamkni zámečkem, ať je nerozebereš hromadně.",
     "Žluté totemy padají jen od N81, H76 a i26. U tebe tedy N81 až N94 v Quick Raidu.",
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
   "plnaPozn": "Celá odpověď je z 13. 12. (level 54). Duchy podle ní neobětuj, dva Laser Bat Perfect Epic patří do Refine.",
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
       "t": "Level 57: 350 Bloodthirst Stone (máš 259) a 400 svitků zbroje (máš 821). Dá +22 Attack a +108 HP.",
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
   "kratce": "Dnes dej Dragon Girl na ★3, úlomky máš 40/40. Potom šetři na Wukongův Hero Assist Lv.30, chybí mu 28 úlomků a 12 fialových Trialstone. Krabice s úlomky hrdinů zatím neotevírej.",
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
     "nadpis": "Udělat hned"
    },
    {
     "cislovat": true,
     "karty": [
      {
       "o": "h_dragongirl",
       "n": "Dragon Girl na ★3",
       "s": "40 úlomků · 50 000 zlata",
       "t": "Hero → Dragon Girl → Evolution. Se ★2 má Hero Assist strop Lv.19, bez ★3 ho dál nezvedneš.",
       "z": "ted"
      }
     ]
    },
    "Hotovo: Stella na Lv.60, Raidara a Bonnie na ★3, Raidara v Hero Assist i medaile za hrdiny na ★3.",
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
       "n": "Dragon Girl ★2",
       "s": "Lv.60 · 40/40",
       "t": "★3 hned, potom Hero Assist Lv.20.",
       "z": "ted"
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
   "kratce": "Dnes zvedni Polar Penguin King na Lv.80 a dej Nightstar Cat Evolution, materiál máš. Pet truhly otevírej do prvního celého mazlíčka, nespěchají. V Pet Shopu kup jen 2× Fiery Frog.",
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
     "nadpis": "Udělat teď, v tomhle pořadí"
    },
    {
     "cislovat": true,
     "karty": [
      {
       "o": "p_penguin",
       "n": "Polar Penguin King Lv.79 → 80",
       "s": "600 z 4 114 Pet Snack · 500 000 zlata",
       "t": "All Heroes Damage to Mobs +5 %.",
       "z": "ted"
      },
      {
       "o": "p_cat",
       "n": "Nightstar Cat: Evolution",
       "s": "25/25 úlomků · 4 z 16 Core",
       "t": "All Pet Attack +1 %. Ze zbylých 12 Core patří 10 Penguin Kingovi.",
       "z": "ted"
      },
      {
       "o": "c_pet",
       "n": "Pet Chest",
       "s": "13 klíčů · nespěchá",
       "t": "Celý mazlíček padne nejpozději za 12 otevření, pak přestaň. Zvýšená šance se podle wiki střídá po třech dnech.",
       "z": "ted"
      },
      {
       "o": "p_frog",
       "n": "Pet Shop: 2× Fiery Frog",
       "s": "30 ze 127 mincí · do 27. 12. 17:00",
       "t": "Bude 30/30, potom mu dej hvězdu: Kindred Skill Pyromaniac.",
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
       "t": "Dlouhodobý cíl z Pet truhel.",
       "z": "cil"
      },
      {
       "o": "p_phoenix",
       "n": "Firebask Phoenix · SS",
       "s": "3/80",
       "t": "Nemáš."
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
   "nazev": "Draci",
   "plna": [
    "hrdinove21",
    "co_draci",
    "co_opravy"
   ],
   "otazka": "Které draky sloučit a do koho dávat kameny?",
   "kratce": "Největší kus síly je teď tady a bez klíčů: Magmara Lv.48 povyš na Perfect Epic a místo Shadexe nasaď Auspicious Mistariona na Lv.48. Dohromady asi +2 500 Attack a +4 900 HP. Dragon truhly teď neotevírej.",
   "obrazky": [
    {
     "obr": "s_drak",
     "popis": "Starší snímek z 21. 12.: Magmar 48, Shadex 60, Geogon 56. Levely jsou zatím stejné.",
     "kde": "Equipment → Dragon Magic"
    },
    {
     "obr": "s_promote",
     "popis": "Promote, starší snímek bez Starrita. Dnes svítí červená tečka u 10 soch.",
     "kde": "Dragon Magic → Promote"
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
       "o": "x_dr_magmar",
       "n": "Magmar Lv.48 na Perfect Epic",
       "s": "zdarma · Magmar Lv.1 + Starrite Lv.1",
       "t": "Attack +274, HP +779, level zůstane. Když ho seznam v Promote nenabídne, na chvíli ho sundej přes Swap.",
       "z": "ted"
      },
      {
       "o": "x_dr_mistarion",
       "n": "Auspicious Mistarion místo Shadexe",
       "s": "7 900 z 9 791 Balanced Magestone · asi 8,6 mil. zlata",
       "t": "Swap a hned Upgrade na Lv.48: Attack +2 231, HP +4 143 a medaile Attack +80 (?).",
       "z": "ted"
      },
      {
       "o": "x_dr_magmar",
       "n": "Magmar Lv.48 → 49",
       "s": "400 z 831 Attack Magestone",
       "t": "Zisk je malý, ale kámen jinam nejde.",
       "z": "ted"
      },
      {
       "o": "x_dr_geogon",
       "n": "Geogon Lv.56 → 57",
       "s": "480 ze 797 Defense Magestone",
       "t": "Kameny dej jemu, Shadex jde do batohu. S Magmarem to stojí asi 1,4 mil. zlata.",
       "z": "ted"
      }
     ]
    },
    {
     "pozor": "Sloučení je nevratné a materiál nabízí hra sama. Základ musí být Magmar Lv.48 a materiál Magmar Lv.1 a Starrite. Mistariona nepouštěj, budeš ho nasazovat."
    },
    [
     "Shadexe nerozebírej, nech ho v batohu na Lv.60.",
     "Ztráta 928 Front Damage Resistance je malá: z rány se odečte jen pevná částka a v Inferno platí asi pětina.",
     "Magii nového draka nepouštěj (500 MP). Manu nech Magmarovi a štítu Geogona.",
     "N95 zkus až s těmihle draky. Štít Geogona střídej s nesmrtelností Frothy Capy."
    ],
    {
     "nadpis": "Dragon truhly: teď ne"
    },
    {
     "karty": [
      {
       "o": "x_dr_thunderfrost",
       "n": "Thunderfrost Wings",
       "s": "bílý drak s rohem · zvýšená šance do 2. 1.",
       "t": "Proti Mistarionovi by na Lv.48 přidal jen asi +300 Attack a +700 HP a na bosse je slabý.",
       "z": "ne"
      },
      {
       "o": "x_dr_viridax",
       "n": "Viridax",
       "s": "šedý drak s parohy · zvýšená šance do 2. 1.",
       "t": "V boji nepoužitelný, jeho golem blokuje i tvoje střely.",
       "z": "ne"
      }
     ]
    },
    "Všech 168 klíčů nech na zvýšenou šanci na Magmara nebo Voideona. Jména obou draků jsou určená podle vzhledu (?).",
    {
     "nadpis": "Později"
    },
    {
     "karty": [
      {
       "o": "x_dr_shadex",
       "n": "Shadex · A",
       "s": "cíl Legendary",
       "t": "Chce 3 Shadexe na Perfect Epic, máš 2. Potom drží u bosse: chvíle bez kolizí a Crit Chance +50 %.",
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
       "Starrite, Viridax, náhradní Magmar",
       "nasazený Magmar, Voideon, Thunderfrost Wings, Mistarion (dokud hraje)"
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
   "zdroj": "Tvoje videa 24. 12. 2026, společný plán Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře.",
   "znamka": "ted",
   "plnaPozn": "První text je z 21. 12., další dva ze 13. 12. Neplatí z nich rady otevírat Dragon truhly, obětovat Mistariona do Magmara ani tvrzení, že Shadex jde na Legendary hned."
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
   "kratce": "Dnes dej hvězdu relikviím Challenger Headband, Pirate's Shank a Holy Water, teprve potom levely. Jediný Vision Stone patří do Toxic Strike, Winged Breath do Nocturne Wings.",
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
       "1. Challenger Headband na ★5, potom +8 → +17",
       "180 z 182 úlomků, nejvýš 840 kamenů",
       "Attack 3,5 → 4,2 %"
      ],
      [
       "2. Pirate's Shank na ★5, potom +12 → +17",
       "180 z 197 úlomků, 580 kamenů",
       "Damage to Mobs 3,5 → 4,2 %"
      ],
      [
       "3. Holy Water na ★3",
       "60 z 68 úlomků",
       "Attack po srdci 6,8 → 8,2 %"
      ],
      [
       "4. Spirit Bait Pouch +7 → +12",
       "390 kamenů",
       "Attack, Projectile Resistance"
      ],
      [
       "5. Talon Pendant +7 → +12",
       "390 kamenů",
       "Attack, poškození létajících"
      ],
      [
       "6. Dragon Eye +7 → +12",
       "390 kamenů",
       "Attack, poškození střelců"
      ]
     ]
    },
    "Nejdřív všechny tři hvězdy, potom levely, dohromady asi 2 590 kamenů. Cenu ukáže okno (Talent → Relic → Advance, Enhance).",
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
      ]
     ]
    },
    [
     "Relic klíče (34) nech na jejich vlastní akci.",
     "Goldwish Cudgel dál nežeň, pečeť chce nejspíš Wukonga ★7 (?)."
    ],
    {
     "nadpis": "Sigily: 12 čeká na Evolve, Vision Stone je jediný"
    },
    {
     "karty": [
      {
       "o": "sk_strike",
       "n": "Toxic Strike",
       "s": "30 z 32 úlomků + 1 Vision Stone",
       "t": "Začne dávat kritické zásahy.",
       "z": "ted"
      },
      {
       "o": "sk_bouncy",
       "n": "Bouncy Wall na ★3",
       "s": "7 z 15 Oracle Chapter",
       "t": "Zatím nejde, chybí 8.",
       "z": "cil"
      }
     ]
    },
    [
     "Zbylých 11 počká. Další Vision Stone (10 zvonků) a 20 Oracle Chapter (5) ber v Golden Bell Shopu až po Holy relikvii.",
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
   "kratce": "Velký nákup máš hotový. Teď nekupuj nic. Stellarite nech na příští Growth Fund, ten dá skoro 8 gemů za 1 Stellarite. Začátkem ledna budeš mít asi 9 000 gemů a na levelu 111 přijde dalších 10 500.",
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
     "Zbylo by jen 7 000 gemů a ty teď nepotřebuješ. Příští Growth Fund jich za stejný Stellarite dá skoro čtyřikrát víc.",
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
       "3 867",
       "1 400 Login Rewards, asi 2 300 předplatné, asi 3 100 passy",
       "energie 140 denně a Ancient Maze",
       "asi 9 000"
      ],
      [
       "Stellarite",
       "5 550",
       "1 200 Login Rewards",
       "nic",
       "6 750"
      ],
      [
       "Zlato",
       "130,7 mil.",
       "denní příjem",
       "asi 15 mil. za kroky z plánu",
       "45 mil. nech na level 111"
      ]
     ]
    },
    "Rezerva je na leden a únor: Quality Down v den kování Tridentu, Prismastone Chest Rebate a další zvýšené šance. Na levelu 111 přijde z Growth Fundu dalších 10 500 gemů.",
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
       "objeví se po levelu 111",
       "skoro 8"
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
     "S Login Rewards budeš mít 6 750 Stellarite. Na oba příští fondy to stačí a zbude asi 3 250. Level 112 bude nejdřív koncem ledna.",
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
   "plnaPozn": "Obě odpovědi jsou starší (13. 12. a 8. 12.). Úlomky Stardust Scepter v nich mají přednost, ten už máš nasazený.",
   "otazka": "Co kupovat v obchodech za herní měnu?",
   "kratce": "Do neděle 27. 12. 17:00: Clan Shop Dazzling Coupon a 3× Manor Key, Estate Shop 2× Manor Key, Pet Shop 2× Fiery Frog. Soulstones šetři na fialový Eternal Trialstone, soby utrať až po posledním hodu.",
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
       "o": "c_estate",
       "n": "3× Manor Key v Clan Shopu, 2× v Estate Shopu",
       "s": "6 000 bodů · 800 z 6 168 mincí",
       "t": "Máš 9, budeš jich mít 14. Zaručený Epic dělník je za 15.",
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
       "Random SS-Grade Empyrium Shard (5 000), Dazzling Coupon (3 000), 3× Manor Key (6 000)"
      ],
      [
       "Estate Shop",
       "neděle 17:00",
       "2× Manor Key (800)"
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
     "Goldwish Cudgel Shard (10 000), Random Perfect Epic Equipment (20 000) na fúze, Sunfire Crystal (30 000) na konec.",
     "Týdenní nákupy mají přednost, na měsíční ti po nich body nezbudou."
    ],
    {
     "nadpis": "Eventové obchody"
    },
    [
     "Golden Bell Shop: 4× Holy Relic Sourcestone za 40 zvonků (37 → 61, za 60 je Holy relikvie), potom Vision Stone (10) a Oracle Chapter (5).",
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
   "otazka": "Co z klíčů a krabic v batohu otevřít hned a na co čekat?",
   "kratce": "Hned můžeš otevřít Pet truhly do prvního celého mazlíčka. Po 25. 12. 17:00 se podívej na zvýšenou šanci v Prismastone Chest a otevírej jen tehdy, když je tam Expedition. Dragon, Relic i krabice zbraně zůstávají zavřené.",
   "plnaPozn": "První text je z 24. 12. a radí otevřít Prismastone klíče hned; platí počkat na zvýšenou Expedition. Druhý je ze 13. 12., tehdy neběžela zvýšená šance na draky. Garance draka je po 100 otevřeních, ne po 180.",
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
    },
    {
     "obr": "s_box_choice",
     "popis": "Hero Shard Choice Giftbox: fialové pro Shari, oranžové pro Dragon Girl.",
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
       "s": "13 klíčů · nespěchá",
       "t": "Celý mazlíček přijde nejpozději za 12 otevření, pak přestaň. Ve zvýšené šanci je podle wiki vždy Penguin King, nebo Unicorn, oběma chybí 5 úlomků.",
       "z": "ted"
      },
      {
       "o": "x_key_prisma",
       "n": "Prismastone Chest",
       "s": "225 klíčů · až 25. 12. po 17:00",
       "t": "Jen když je zvýšená Expedition. Po deseti, dokud nepadne první Expedition Fist nebo Celestial Might, potom přestaň.",
       "z": "cil"
      },
      {
       "o": "x_krabice_zbran",
       "n": "S Grade Epic Weapon Choice Giftbox",
       "s": "hned po té první zbrani",
       "t": "Vyber z ní tu druhou. Demon King Spearshield ne.",
       "z": "cil"
      },
      {
       "o": "c_sigil",
       "n": "Sigil Chest",
       "s": "2 klíče",
       "t": "Není na co čekat, nejpozději do 2. 1.",
       "z": "ok"
      },
      {
       "o": "c_estate",
       "n": "Manor Key",
       "s": "9 z 15",
       "t": "Z Clan Shopu 3 a z Estate Shopu 2 do 27. 12., to je 14. Patnácté otevření je zdarma kolem 29. 12. a v něm je zaručený Epic dělník.",
       "z": "cil"
      }
     ]
    },
    {
     "nadpis": "Nech zavřené"
    },
    {
     "karty": [
      {
       "o": "x_key_dragon",
       "n": "Dragon Chest",
       "s": "168 klíčů",
       "t": "Čekej na zvýšenou šanci na Magmara nebo Voideona. Počítadlo garance se přenáší. Ani 8 truhel kvůli Lucky Ball neotvírej.",
       "z": "nechat"
      },
      {
       "o": "c_relic",
       "n": "Relic Chest",
       "s": "34 klíčů",
       "t": "Čekej na vlastní akci.",
       "z": "nechat"
      }
     ]
    },
    {
     "nadpis": "Krabice totemů"
    },
    "Ze čtyř krabic otevři jednu a vyber Griffin's Heart. Tři nech zavřené, dokud nebude jasné, co chybí. Podrobně je to v kartě Totemy.",
    {
     "nadpis": "Krabice s úlomky hrdinů"
    },
    {
     "karty": [
      {
       "o": "h_dragongirl",
       "n": "Luxury Giftbox a 2 oranžové",
       "s": "pro Dragon Girl",
       "t": "Na Hero Assist Lv.20 bude po ★3 potřebovat dalších 40 úlomků. Otevři je, až Wukong dojde na Lv.30.",
       "z": "nechat"
      },
      {
       "o": "h_shari",
       "n": "3 fialové (1 Elite, 2 Choice)",
       "s": "pro Shari",
       "t": "Na Hero Assist Lv.40 má 105 ze 120 úlomků. Chybí jí i 67 zelených Trialstone, takže nespěchají.",
       "z": "nechat"
      }
     ]
    },
    {
     "pozor": "Dragon Girl ve fialových krabicích není. Luxury na Shari neutrácej."
    },
    {
     "odkaz": [
      [
       "trident",
       "Proč čekat na Expedition"
      ],
      [
       "totemy",
       "Totemy"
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
   "zdroj": "Zdroj: tvoje video 24. 12. 2026, společná kontrola Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře."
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
   "kratce": "Koruny teď nedávej a Stellarite si nech na příští Growth Fund. Value Sub za 79 Kč měsíčně je dál nejlepší pravidelná platba a běží do 27. 12.",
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
     "pozor": "Dokud máš na účtu Stellarite, hra chce platit jím místo peněz. Dokupuj ho přes Habby Store (web, bonus navíc), ne v aplikaci."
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
   "kratce": "Teď žádné nekupuj ani neotevírej, máš jich 168. Zvýšená šance do 2. 1. 17:00 je na draky, které nepotřebuješ. Dalších 30 klíčů zbývá v zaplacených passech do 4. 1.",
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
     "nadpis": "Co s nimi"
    },
    [
     "Nech je na zvýšenou šanci na Magmara nebo Voideona. Thunderfrost Wings a Viridax (?) za ně nestojí.",
     "Neotevírej ani 8 truhel kvůli Lucky Ball, na milník 250 to nevyjde.",
     "Draka ze zvýšené šance zaručí 100 otevření. Zbývá nejspíš 88 (výpočet) a počítadlo se přenáší."
    ]
   ],
   "zdroj": "Tvoje videa 24. 12. 2026, společný plán Claude, Gemini Notebook a Astra, archero.wiki a Archero Wiki by DQ. (?) = ověřit ve hře."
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
    titul: 'Teď nic nekupuj, Stellarite si nech',
    shrnuti: [
      'Raidara\'s Empyrium Power nekupuj. Úlomky Empyria z ní nechceš a gemy teď nepotřebuješ.',
      'K 5 550 Stellarite přijde z Login Rewards dalších 1 200. Asi 3 500 nech na příští Growth Fund (level 112 až 122), ten dá skoro 8 gemů za 1 Stellarite.',
      'Kupovat Prismastone klíče kvůli Tridentu se nevyplatí. Na druhou S zbraň chybí jediný S kus a na něj máš 225 klíčů, šance je 61 až 74 %. Obyčejné zbraně se za peníze rozumně koupit nedají.',
      'Kolik gemů zbude a na co je nechat, je v Poradna → Gemy a rozpočet.'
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
        'Spend Gifts (do 2. 1.): na 50 000 už jsi došel, dál nechoď. Mimo Vánoce stačí první prahy.',
        'Prismastone klíče: teď jen při zvýšené Expedition do první Expedition Fist nebo Celestial Might, zbytek na Prismastone Chest Rebate.',
        'Dragon rate-up: 100 otevření = jistý drak ze zvýšené šance.',
        'Výročí v červnu – největší akce roku, šetřit na ni.',
        'Mimo eventy viz Poradna → Eventy a gemy.'] }
    ],
    plan: [
      { co: 'Příští Growth Fund (level 112 až 122)', cena: 'asi 3 500 Stellarite za oba (?)', proc: 'Objeví se po levelu 111. Skoro 8 gemů za 1 Stellarite, proto si na něj nech asi 3 500 Stellarite.' },
      { co: 'Value Sub', cena: '79 Kč / měsíc', proc: 'Běží do 27. 12. 57 gemů denně, +3 Quick Raid, +30 % líhnutí a silnější Wish. Jen za koruny.' },
      { co: 'VIP Sub', cena: '259 Kč / měsíc', proc: 'Běží. 200 gemů denně, poměr stejný jako u Value Sub.' },
      { co: 'BattlePass / Advanced BattlePass', cena: '129 / 499 Kč', proc: 'Jen na začátku sezóny. Sezóna 191 končí 4. 1.' }
    ],
    otazky: [
      { otazka: 'Vyplatí se Prismastone klíče na Trident?', znamka: 'ne',
        odpoved: ['Kupovat ne. Klíče, které máš, otevírej při zvýšené Expedition do první Expedition Fist nebo Celestial Might. Zbytek nech na Prismastone Chest Rebate (vrací klíče). Každých 60 otevření je jistý S kus, ale druh je náhodný.'],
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
      { id: 'n_bp', nazev: 'Advanced BattlePass', cena: '499 Kč', znamka: 'ano', kratce: 'Kupovat na začátku sezóny',
        detail: ['Běžný BattlePass stojí 129 Kč. Bonusy platí jen v sezóně, kupuj hned na jejím začátku. Sezóna 191 končí 4. 1. 2027.'] },
      { id: 'n_explorer', nazev: 'Inferno 5 (Chapter 5 Value Explorer Pack)', cena: '3 000 Stellarite', obr: 's_explorer', znamka: 'nechat', kratce: 'Vynechal jsi ho, neuteče',
        detail: ['6 000 gemů, celá náhodná Holy relikvie, 60 Relic klíčů, 6 mil. zlata.', 'Není časově omezený. Po něm by i s Login Rewards zbylo 3 750 Stellarite, takže by příští Growth Fund (asi 3 500) pořád vyšel. Označil jsi ho 22. 12. jako Nebudu.'] }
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
      { id: 'n_raidara', konec: '2026-12-26', utc: 12, nazev: 'Raidara\'s Empyrium Power', cena: '3 500 Stellarite, do 26. 12. asi 13:00', obr: 's_empyrium', znamka: 'ne', kratce: 'Nekupovat, úlomky Empyria nechceš',
        detail: ['Většina obsahu jsou úlomky Empyria, které používat nebudeš, a gemy teď nepotřebuješ.', 'Dala by 7 000 gemů, 49 úlomků Stardust Scepter (7 → 56, na ★1 stačí 30), 21 Ethereal Echo (32/60), 6 Radiant Globe (26/90), 13 100 Glittersand a 1,28 mil. zlata.', 'Stardust Scepter by šel hned na ★1: Attack +160, HP +800.'] },
      { id: 'n_gemy', nazev: 'Gemy samotné', cena: '100 až 5 000 Stellarite, 2 790 Kč', obr: 's_gemy', znamka: 'ne', kratce: 'Chest of Gems: 5 000 Stellarite → 13 000 napoprvé',
        detail: ['Dá 2,6 gemu za 1 Stellarite, Growth Fund skoro 8. Napoprvé je dvojnásobek, i tak je to horší než fondy.', 'Stellarite si nech na příští fond.'] },
      { id: 'n_daily', nazev: 'Daily Pack', cena: '29–799 Kč', obr: 's_daily', znamka: 'ne', kratce: 'Supreme 799 Kč = 3 000 gemů',
        detail: ['Nízký násobek. Supply Pack zdarma vybírej denně (máš).'] },
      { id: 'n_kupony', nazev: 'Kupony', cena: '200 až 1 300 Stellarite', obr: 's_kupony', znamka: 'ne', kratce: 'Za Stellarite ne',
        detail: ['Kupony na outfity a skiny. Fialových máš 94, zlatých 22 a Dazzling 8. Nejdřív utrať ty.'] },
      { id: 'n_prisma', nazev: 'Prismastone Chest za gemy', cena: '400 gemů za klíč, 3 500 za 10', obr: 's_prisma', znamka: 'ne', kratce: 'Máš 225 klíčů, ty stačí',
        detail: ['S zbraň padá asi s 0,5 % na otevření.', 'Do 25. 12. 17:00 je zvýšená Celestial, potom má přijít Expedition. Otevírat až ji, viz Poradna → Klíče a krabice.'] },
      { id: 'n_skylight', konec: '2026-12-08', nazev: 'Skylight Wish (Frostgleam)', cena: '2 400 gemů / tah', obr: 's_skylight', znamka: 'ne', kratce: '16 800 za kolo',
        detail: ['Skin kopí Frostgleam. Hráči hlásí 40 000+ gemů na hlavní cenu. Gemy dej jinam.'] }
    ] },
    { skupina: 'Obchody za herní měnu', polozky: [
      { id: 'n_torch', konec: '2026-12-10', nazev: 'Temple Torch shop', cena: '12 440 pochodní', obr: 's_torch_shop', znamka: 'ano', kratce: 'Random S-Grade Empyrium Shard 8 400',
        detail: ['S zbraň stála 32 000 pochodní. Až se obchod vrátí, má přednost. Celestial Equipment Choice (S výbava na výběr) 18 000. Teď: Empyrium úlomek.'] },
      { id: 'n_clan', konec: '2026-12-27', nazev: 'Clan Shop', cena: 'máš 14 883 bodů', obr: 's_clan_shop', znamka: 'ano', kratce: 'Dazzling Coupon 3 000, 3× Manor Key 6 000',
        detail: ['Dazzling Coupon 3 000 a 3× Manor Key 6 000 do 27. 12. Nabídka byla naposledy vidět 21. 12. Pořadí: Poradna → Obchody.'] },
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
          'Prismastone: 60 otevření = Epic S kus, S celkem 2,26 % (3,9 % s rate-upem). Jen při zvýšené šanci na zbraň, kterou potřebuješ, nebo v Chest Rebate.',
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
