// Archero – data stránky (píše Claude; zdroj: záznamy obrazovky účtu 7. 12. a 10. 12. 2026 + rešerše archero.wiki, Reddit, PocketGamer).
// Obrázky: archero/i_*.jpg = výřezy vybavení, s_*.jpg = snímky obrazovky (442×960), k_*.jpg = kusy z kolekce.
// Herní data, žádné osobní údaje.

export const DATA = {
  stav: {
    kdy: 'Stav 25. 12. 2026 (video večer)',
    titul: 'Wukong ★★★★ v Golden Eyes',
    podnadpis: 'Level 110 · N97 · H63 · i12',
    postup: { N: [97, '39/50'], H: [63, '9/10'], I: [12, '20/30'] }, // rozdělaná kapitola; podle ní se počítá přehled kapitol i „kterou do Quick Raidu“
    zamceno: { N: [88, 89, 90, 91, 92, 93, 94, 95, 96], H: [61, 62], I: [] }, // Quick Raid chce dvě dohrání; 88, 90, 93, 94 a 95 byly ve videu zamčené, ostatní nejisté
    shrnuti: 'Za den přibylo skoro 9 tisíc útoku a 38 tisíc HP: Shadex je Ancient Legendary, Magmar Perfect Epic a všechny čtyři totemy jsou žluté. Dál všechno míří k Tridentu, potom k prstenu Warsignet. Úlomky na výběr dostane Wukong a hned po něm Athena. Klíče počkají na akce.',
    cisla: [
      ["Úroveň účtu", "110", "41 % do 111, odhad 31. 12. až 4. 1."],
      ["ATK", "300 278", "+8 747 za den"],
      ["HP", "1 510 806", "+38 247 za den"],
      ["Gemy", "8 805", "Stellarite 5 750"],
      ["Zlato", "130,4 mil.", "45 mil. nech na level 111"],
      ["Klíče", "236 Prismastone", "106 Dragon · 37 Relic · 13 Pet · 10 Manor · 3 Sigil"],
      ["Kapitoly", "N97 · H63 · i12", "N97 39/50 · H63 9/10 · i12 20/30"],
      ["Expedition", "N 1555 · H 1540", "strop je teď 1560"],
      ["Faith (Sigil)", "36", "1 185 / 1 650 bodů"],
      ["Mazlíčci", "ATK 13 695", "HP 61 888"],
      ["Relikvie", "Supreme 2/7", "Holy 13/43"],
      ["Divine Arms ruda", "1 714 / 2 500", "zbytek dají běžné kusy z batohu"]
    ]
  },

  vybaveni: [
    { nazev: 'Celestial Might', obr: 'i_might', kratce: 'Zbraň · S Mythic M+2 · Lv.103', verdikt: 'nechat',
      detail: ['Nejlepší zbraň, kterou teď můžeš mít. Nahradí ji až Trident.', 'Quality Down (snížení kvality) na ní teď nedělej. Přišel bys o bonusy M+1 a M+2 a nic bys za to nezískal. Udělej ho až v den, kdy budeš mít hotovou druhou S Mythic zbraň.', 'Refine stojí na 50/50 a chce obyčejnou Perfect Epic zbraň. Hra nabízí S kusy a Tornado v Perfect Epic, nic z toho nedávej, všechno patří na Trident.'] },
    { nazev: 'Divine Insight: Warplate', obr: 'i_warplate', kratce: 'Zbroj · SS Mythic · Lv.100', verdikt: 'nechat',
      detail: ['Tvoje první SS výbava.', 'Refine dál nedělej. Zbylo 345 svitků zbroje a na Equipment Altar jich potřebuješ 400.', 'Na další stupeň Mythic +1 chybí S zbroj v Ancient Legendary, viz Poradna → SS zbroj.'] },
    { nazev: 'Celestial Band', obr: 'i_band', kratce: 'Prsten · S Mythic M+2 · Lv.105', verdikt: 'nechat', detail: ['Refine → Advance nedělej, i když svítí. Obyčejné Perfect Epic prsteny patří na Warsignet.', 'Přeskládáním jewelů ho zvedneš na stupeň 28 zadarmo: při plném HP Attack Speed +20 %. Pár dvojic Lv.6 přitom nevratně sloučíš. Viz Poradna → Drahokamy.'] },
    { nazev: 'Celestial Bracer', obr: 'i_bracer', kratce: 'Náramek · S Mythic M+2 · Lv.100', verdikt: 'nechat',
      detail: ['Refine stojí na 50/50 a chce obyčejný Perfect Epic náramek. Na levelu 104 bude o 104 Attack silnější, svitky na to máš.', 'Přeskládáním jewelů ho zvedneš na stupeň 28 zadarmo, pár dvojic Lv.6 přitom nevratně sloučíš. Viz Poradna → Drahokamy.'] },
    { nazev: 'Celestial Talisman', obr: 'i_talisman', kratce: 'Locket · S Mythic M+2 · Lv.105', verdikt: 'nechat',
      detail: ['Refine je nejdál ze všech kusů. Další krok za 300 svitků locketu máš hotový.', 'S kusy do Refine nedávej.'] },
    { nazev: "Dragon's Ring", obr: 'i_dring', kratce: 'Prsten · M+2 · Lv.98', verdikt: 'nechat',
      detail: ['Refine za 200 svitků prstenu máš hotový.', 'V Normal a Hero ho nech, chrání proti střelám (Projectile Resistance +12 %).', 'V Infernu zkus místo něj Bull Ring z batohu. Odolnost proti střelám tam skoro nefunguje.', 'Druhý Dragon\'s Ring v Perfect Epic do Refine nedávej, patří na Warsignet.'] },
    { nazev: 'Laser Bat', obr: 'i_bat', kratce: 'Spirit · TT+1 · Lv.105', verdikt: 'nechat',
      detail: ['Refine má plnou lištu (50/50). Advance chce Laser Bat v Perfect Epic, máš v batohu dva: jeden sem, druhý do Bone Warriora.', 'Void Fragment do něj nedávej.'] },
    { nazev: 'Bone Warrior', obr: 'i_bone', kratce: 'Spirit · Titan Tales · Lv.105', verdikt: 'nechat',
      detail: ['Titan Tales i Evolve glyfu máš hotové. Refine má plnou lištu (50/50), Advance chce jeden Laser Bat v Perfect Epic z batohu.'] },
    { nazev: 'Enlightenment', obr: 'i_book', kratce: 'Kniha · M+1 · Lv.110', verdikt: 'nechat',
      detail: ['Kniha je na Epic ★7 a lišta je zase plná (50/50). Místo na zlatý glyf otevře další Advance, ten chce dvě obyčejné Epic knihy a ty nemáš.', 'Zůstává na M+1, druhý stupeň jsi označil jako Nebudu. Giant\'s Contract a Arcanum of Time nech ležet v batohu, kdyby sis to rozmyslel.'] }
  ],

  kolekce: [
    { obr: 'k_mightS', nazev: 'S Celestial Might', co: 'Legendary a Perfect Epic · na Trident' },
    { obr: 'k_spearS', nazev: 'S Demon King Spearshield', co: 'Legendary · na Trident Mythic +1' },
    { obr: 'k_kolaz_batoh', nazev: 'S Expedition Fist', co: 'Legendary a Perfect Epic · na Trident' },
    { obr: 'x_krabice_zbran', nazev: 'Krabice S zbraně', co: 'zavřená · otevřít až po první zbrani z truhel' },
    { obr: 'k_bandS', nazev: 'S Celestial Bracer', co: 'Ancient Legendary · na Warbracer, ten až jako poslední' },
    { obr: 'k_talismanS', nazev: 'S Celestial Talisman', co: 'Ancient Legendary · nechat' },
    { obr: 'k_wolfS', nazev: 'S Expedition Locket', co: 'Legendary · na Hero Duel' },
    { obr: 'x_rg_dragon1', nazev: "Dragon's Ring", co: 'Ancient Legendary · na Hero Duel' },
    { obr: 'x_rg_bull', nazev: 'Bull Ring', co: 'Ancient Legendary a Legendary · cílem je Mythic' },
    { obr: 'k_bluebookS', nazev: 'S Celestial Codex', co: 'Legendary · nechat' },
    { obr: 'k_bookpS', nazev: 'S Demon King Grimoire', co: 'Perfect Epic · nechat' },
    { obr: 'k_ringpS', nazev: 'S Expedition Ring', co: 'Perfect Epic · nechat' }
  ],

  zasoby: [
    {"obr": "m_sapphire", "nazev": "Sapphire", "co": "57 558 · levely hrdinů"},
    {"obr": "x_g58", "nazev": "Evolution Chip", "co": "7 152 · nech na Wukonga, po ★5 jich spolkne 6 000"},
    {"obr": "x_g35", "nazev": "Pet Awakening Core", "co": "16 · 10 pro Penguin King, ostatní pro Capy a Unicorna"},
    {"obr": "st_pero", "nazev": "Winged Breath", "co": "56 z asi 875 · Nocturne Wings Lv.73"},
    {"obr": "st_pisek", "nazev": "Glittersand", "co": "8 426 · hvězda Stardust Scepter"},
    {"obr": "x_void_fragment", "nazev": "Void Fragment", "co": "38 · šetřit na Trident Mythic +1"},
    {"obr": "m_ruda", "nazev": "Soulsmith Essence", "co": "1 714 / 2 500 · Trident"},
    {"obr": "x_modstone", "nazev": "Weapon Modstone", "co": "3 085 · skiny zbraní"},
    {"obr": "m_rune", "nazev": "Runes", "co": "1 613 · 100 pokusů teď, zbytek počká"},
    {"obr": "m_blood", "nazev": "Bloodthirst Stone", "co": "391 / 350 · Equipment Altar, chybí svitky zbroje"},
    {"obr": "m_balanced", "nazev": "Balanced Magestone", "co": "154"},
    {"obr": "m_attack", "nazev": "Attack Magestone", "co": "178"},
    {"obr": "st_dD", "nazev": "Defense Magestone", "co": "790 / 800 · Shadex na Lv.77"},
    {"obr": "m_glinting", "nazev": "Glinting Dragonite", "co": "84"},
    {"obr": "m_trial", "nazev": "Eternal Trialstone", "co": "38 / 50 · Wukong v Hero Assist"},
    {"obr": "m_emblem", "nazev": "Brave Emblem", "co": "7 210 · Hero Assist"},
    {"obr": "x_oracle", "nazev": "Oracle Chapter", "co": "42 / 60 · Pain Suppression a Frost Strike"},
    {"obr": "x_vision", "nazev": "Vision Stone", "co": "1 · druhý dá 300. hod v Lucky Ball"}
  ],

  systemy: [
    {"nazev":"SS zbroj", "obr":"i_kolaz_vybava", "ikona":"i_warplate", "otazka":"sszbroj", "znamka":"ok", "stav":"Hotová, Mythic, Lv.100", "tip":"Další stupeň Mythic +1 počká, chybí S zbroj v Ancient Legendary."},
    {"nazev":"Trident", "obr":"s_trident", "ikona":"x_krabice_zbran", "otazka":"trident", "znamka":"cil", "stav":"Chybí 1 S zbraň a 6 obyčejných Epic zbraní", "tip":"Sbírej obyčejné zbraně, Wish dej na Stalker Staff. Prismastone klíče počkají na Rebate."},
    {"nazev":"Empyrium", "obr":"s_empyrium", "ikona":"e_scepter", "otazka":"empyrium", "znamka":"cil", "stav":"Stardust Scepter ★0 nasazený, 8/30", "tip":"Do druhého slotu míří Die of Destiny, chybí jí 9 úlomků (51/60)."},
    {"nazev":"Hrdinové", "obr":"s_assist", "ikona":"h_wukong", "otazka":"hrdinove", "znamka":"ted", "stav":"30 z 32 · Wukong ★4, 35/120", "tip":"Úlomky na výběr dál Wukongovi, do Hero Assist Lv.30 chybí 25. Hned po něm odemknout Athenu."},
    {"nazev":"Draci (Dragon Magic)", "obr":"s_drak", "ikona":"x_dr_mistarion", "otazka":"draci", "znamka":"ted", "stav":"Shadex 76 · Magmar 50 · Necrogon 57", "tip":"Shadex je Ancient Legendary. Další je Swordian, chybí mu 2 S sochy v Epic."},
    {"nazev":"Mazlíčci", "obr":"s_pety", "ikona":"p_penguin", "otazka":"mazlicci", "znamka":"ted", "stav":"Unicorn 89 · Penguin King 79 · Capy 81", "tip":"Penguin King na 80. Pet truhly i Core drž pro trojici Capy, Unicorn a Penguin."},
    {"nazev":"Totemy", "obr":"s_totemy3", "ikona":"tt_jewel", "otazka":"totemy", "znamka":"ted", "stav":"Všechny čtyři žluté na +4", "tip":"Hotovo. Dvě krabice počkají na pátou a šestou pozici."},
    {"nazev":"Drahokamy", "obr":"s_jewel_levely", "ikona":"x_g47", "otazka":"drahokamy", "znamka":"ted", "stav":"5 kusů z 9 má součet 28+", "tip":"Přeskládáním zvedneš Ring 1 i Bracelet na 28. Nejdřív všechno vyfoť."},
    {"nazev":"Runy", "obr":"s_runy", "ikona":"r_power", "otazka":"runy", "znamka":"ted", "stav":"1 613 run · všech pět na Lv.13", "tip":"Teď Power na 900 a Courage na 800 pokusů. Stojí to 500 Runes, zbylých 1 113 nech na Rune Lv.15."},
    {"nazev":"Sigily", "obr":"s_sigil", "ikona":"c_sigil", "otazka":"systemy", "znamka":"ted", "stav":"Faith 36 · 13 sigilů čeká na Vision Stone", "tip":"Bouncy Wall je na ★3. Teď Pain Suppression za 30 Oracle Chapter, Frost Strike po balíčku za 700 v Pirate Ship."},
    {"nazev":"Relikvie", "obr":"s_relikvie", "ikona":"c_relic", "otazka":"systemy", "znamka":"ted", "stav":"Supreme 2/7 · Holy 13/43", "tip":"Tři hvězdy máš hotové. V Pirate Ship je Radiant relikvie na výběr."},
    {"nazev":"Křídla", "obr":"s_kridla", "ikona":"w_nocturne", "otazka":"systemy", "znamka":"ok", "stav":"Nocturne Lv.72/120 · ★0", "tip":"Všechno Winged Breath sem. U Winter Wings zkus Star Up."},
    {"nazev":"Outfity a skiny", "obr":"s_outfit", "ikona":"x_kupon_dazzling", "otazka":"kupony", "znamka":"ted", "stav":"Kupony 98 / 23 / 9", "tip":"Urasil – Royal Knight za 55 fialových. Dazzling jen na Golden Eyes Lv.40."},
    {"nazev":"Equipment Altar", "obr":"s_equip_altar", "ikona":"o_equip", "otazka":"oltare", "znamka":"ok", "stav":"56/60 · Bloodthirst Stone 391/350", "tip":"Na level 57 chybí už jen 55 svitků zbroje."},
    {"nazev":"Hero Altar", "obr":"s_hero_altar", "ikona":"o_hero", "otazka":"oltare", "znamka":"ok", "stav":"60/60", "tip":"Nechat."},
    {"nazev":"Talenty", "obr":"s_talenty", "ikona":"x_talent", "znamka":"ok", "stav":"191 upgradů · další na levelu 111", "tip":"Nech na ně 45 mil. zlata."}
  ],

  smer: [
    "Cíl je Wukong se čtyřmi SS kusy a draci Shadex, Swordian a jeden SS. Pořadí SS kusů: Trident, Warsignet a Warbracer až nakonec. Celý plán je v záložce Cíl.",
    "Raidara's Empyrium Power nekupuj, úlomky z ní nechceš. Z Pirate Ship ber balíčky za 200 a 700 Stellarite, 3 500 nech na příští Growth Fund.",
    "Prismastone, Pet, Relic, Manor i Sigil klíče počkají na akci, která něco vrátí.",
    "Trident teď brzdí obyčejné zbraně. Sbírej je v Quick Raidu Normal 87, ve Wish a v truhlách. Žádnou nerozebírej.",
    "Kapitoly: do 2. 1. přes N97 až na N100-40 a hned za ní N101, potom H63 a i12.",
    "Quick Raid jen Normal 87. Normal 94 a výš se otevřou až po druhém ručním dohrání, to jsem dřív radil špatně.",
    "Úlomky hrdinů: Wukong do Hero Assist Lv.30, hned potom odemknout Athenu. King Arthur zatím ne.",
    "Level 111 vyjde mezi 31. 12. a 4. 1.: Hero Duo, denní eventy a zbytek energie do kapitol.",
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
    side: ["Side Arrows +1", "", "2 střely do stran", "Na dálku bez postihu, zblízka −20 % ATK. Notebook je po kontrole snížil z A na B."],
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
    spdaura: ["Speed Aura", "", "rychlost útoku +62,5 % na 2 s z 8 s", "V průměru jen asi +15,6 %."],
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
    a_war: ["War Frenzy", "", "útok, crit a léčení výš, úhyb −20 %", "Crit Damage +50 % (na měsíci +80 %), léčení +30 %. Sigil odemkneš, až budeš mít na měsíci sigily Rage, Critical Hit (?) a Bloodthirst. Rage ti ještě chybí, na Critical Hit máš 3/30 úlomků."],
    a_aura: ["Destruction Aura", "", "nepřátelé v auře dostávají o 18 % víc", "Sigil odemkneš, až budeš mít na měsíci sigily Crit Aura, Speed Aura, úhybnou auru a léčivou auru."],
    a_cryo: ["Cryocharge", "", "ledová vlna zmrazí nepřátele kolem tebe", "Nepotřebuje k tomu žádný další skill. Máš 22/30 úlomků, takže ji odemkneš nejdřív."],
    a_sword: ["Infinite Swordlight", "", "3 meče zaútočí samy každých 5 s", "Sigil odemkneš, až budeš mít na měsíci všechny čtyři sigily Strike. Frost Strike už tam máš, Blazing, Toxic i Bolt mají 5 hvězd."],
    a_summon: ["Master Summoner", "", "2 klony při vstupu do místnosti", "Když přivolaný pomocník zanikne, vybuchne. Plně se vyplatí jen s dalšími přivolávači."],
    a_frigid: ["Frigid Frost", "", "štíty zraňují a střílejí mrazivý paprsek", "Potřebuje Spinning Shield. Začátkem roku 2026 ho hra oslabila."],
    a_shower: ["Arrow Shower", "", "zásah občas spustí déšť šípů", "Plošné poškození. Sigil potřebuje 30 úlomků, máš 2."],
    a_swift: ["Swift Counter", "", "vyšší úhyb, po úhybu 5 mečů", "Meče nejvýš jednou za 5 s. Úhyb je podle japonské wiki +15 %, podle dat hry 8.5.1 +10 %. Potřebuje 30 úlomků, máš 0."],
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
   "kratce": "Do 2. 1. tlač Normal co nejdál, dokud Golden Bell oslabuje příšery. Pirate Ship a Ball Shop stihni v termínu. Potom level 111, Wukong v Hero Assist, Athena a Trident. Klíče a SS sochy nech být. Kam to celé míří, je v záložce Cíl.",
   "obrazky": [],
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook, rady hráčů z karty Co kdo doporučuje a Astra. (?) = ověřit ve hře.",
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
       "so 26. 12. 17:00",
       "Pirate Ship, denní nákup",
       "první balíček za 700 a balíček za 200"
      ],
      [
       "ne 27. 12. 17:00",
       "Pirate Ship",
       "druhý balíček za 700 a poslední za 200"
      ],
      [
       "ne 27. 12. 17:00",
       "Clan Shop, Pet Shop, Estate Shop, Monster Arena",
       "Dazzling Coupon, 4× Verdafrost Bear, 2 Manor klíče a 10× plánky, ještě 2 zápasy v aréně"
      ],
      [
       "út 29. 12. 17:00",
       "Lucky Ball",
       "300 hodů (máš 271) a k tomu aspoň dvakrát balíček za 100 Stellarite"
      ],
      [
       "st 30. 12. 17:00",
       "Ball Shop",
       "2× náhodná Epic zbraň po 200 rukavicích, potom utratit soby"
      ],
      [
       "so 2. 1. 17:00",
       "Golden Bell, Hero Defense, Magic Tile, Login Rewards, Spend Gifts",
       "v Normal dojít na N100-40, 50 000 bodů v Hero Defense, vybrat všechny odměny ručně"
      ],
      [
       "po 4. 1. 17:00",
       "passy sezony 191",
       "dohrát a dát Receive All"
      ],
      [
       "po 18. 1. 17:00",
       "Champions' Christmas",
       "nasbírat co nejvíc Memoir karet (máš 48 ze 108)"
      ]
     ]
    },
    {
     "pozor": "Dvě výjimky z 17:00: vánoční úkol na energii (Champions' Christmas) a reklamy v Perks Packu se obnovují o půlnoci."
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
       "s": "ještě 2× za 200 a 2× za 700 Stellarite",
       "t": "První balíček za 700 kup před sobotou 17:00, druhý do neděle. Ostatní balíčky ne.",
       "z": "ted"
      },
      {
       "o": "x_sleigh",
       "n": "Ball Shop: 2× náhodná Epic zbraň",
       "s": "200 rukavic za kus, máš 205",
       "t": "První kup hned. Na Trident ti pak po druhé budou chybět 4 Epic zbraně místo 6.",
       "z": "ted"
      },
      {
       "o": "p_penguin",
       "n": "Polar Penguin King na 80",
       "s": "Damage to Mobs +5 %",
       "t": "600 Pet Snack a 500 000 zlata. Hra tě na to tečkou neupozorní.",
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
       "n": "Normal 97 (39/50) a dál k N100-40",
       "s": "do 2. 1., dokud běží Golden Bell",
       "t": "Nejtěžší jsou N99 a N100. Za N100-40 je pátý totem.",
       "z": "ted"
      },
      {
       "o": "x_krabice_zbran",
       "n": "Klepnout na fialovou krabici S v Lucky Ball",
       "s": "nic nekupovat",
       "t": "Pošli mi snímek, co si z ní jde vybrat. Expedition Fist by plán na Trident hodně zkrátila.",
       "z": "ted"
      }
     ]
    },
    "Další kroky jsou v záložce Co teď, můžeš je tam odškrtávat.",
    {
     "nadpis": "Každý den"
    },
    [
     "160 energie: stačí jedno dokoupení za 60 gemů, podruhé za 80 jen na raidy nebo Normal 97. Počítá se naráz do Champions' Christmas, Magic Tile i Golden Bell.",
     "Hero Defense 2× a k tomu, co ten den běží: v úterý, čtvrtek a sobotu Hero Duo (3 hry), v pondělí, středu a pátek Ancient Maze i s druhým vstupem, v neděli oboje.",
     "Zbytek energie do Quick Raidu Normal 87. Normal 94 jsem ti radil špatně, raid v ní ještě nejde. Důvod je v kartě Farmení.",
     "Expedition dojdi na konec: v Normal zbývá pár pater, v Hero asi dvacet."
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
       "t": "Mistarion a Viridax ti leží v batohu v Epic. Počkej, až jich bude dost na jeden Legendary.",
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
       "31. 12. až 4. 1.",
       "level 111: talenty a 11 000 gemů z Growth Fundu",
       "59 % úrovně; nech si 45 mil. zlata"
      ],
      [
       "leden",
       "Wukong v Hero Assist na Lv.30",
       "25 úlomků Wukonga a 12 fialových Trialstone"
      ],
      [
       "hned potom",
       "Athena na Lv.60 (všem Attack +8 %)",
       "41 úlomků, zlato a Sapphire"
      ],
      [
       "potom",
       "Wukong v Hero Assist na Lv.40, vedle toho Dragon Girl na Lv.20",
       "asi 90 úlomků a 100 fialových Trialstone; Dragon Girl 39 úlomků a 20 Trialstone (dnešních 38 vezme Wukong)"
      ],
      [
       "únor až březen",
       "Trident",
       "1 S zbraň a 6 obyčejných Epic zbraní"
      ],
      [
       "úplně nakonec",
       "náramek Warbracer",
       "až po prstenu Warsignet a Warplate M+1"
      ]
     ]
    },
    {
     "nadpis": "Co mi poslat jako snímek"
    },
    "Seznam S hrdinů v krabici s úlomky (jestli v ní je Athena), Medal → Equipment, kalendář akcí a obsah truhel v Magic Tile. Celý seznam je v záložce Co teď.",
    {
     "odkaz": [
      [
       "tab:cil",
       "Cíl účtu"
      ],
      [
       "doporuceni",
       "Co kdo doporučuje"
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
   "id": "doporuceni",
   "skupina": "Plán na svátky",
   "ikona": "x_memoir",
   "nazev": "Co kdo doporučuje",
   "znamka": "ted",
   "otazka": "Co radí wiki, YouTube, fóra a notebook? V čem se shodnou s naším plánem a v čem ne?",
   "kratce": "Hlavní cíl se nemění: Trident, k němu Wukong do Hero Assist Lv.30. Z rad hráčů jsem převzal hlavně tři změny: Warbracer až nakonec, Athenu hned po Wukongovi a tlačit kapitoly do 2. ledna. Kde se názory liší, jsou tu oba.",
   "bloky": [
    {
     "pozor": "Není to hlas celé komunity. Anglicky je skoro všechno od jednoho kanálu (ARCHERO PLAY, Attack přes 1,5 mil.), japonsky z archero.wiki a čínsky od jednoho hráče, který z nákupů uvádí jen Permanent Privilege Card (小馬宅日常). Náš plán z archero.wiki vychází, takže shoda s ní není nezávislé potvrzení. Reddit a korejská fóra mi stránky nepustily."
    },
    {
     "nadpis": "Kde se skoro všichni shodnou"
    },
    {
     "tab": [
      [
       "Téma",
       "Co radí",
       "Kdo"
      ],
      [
       "Trident",
       "první SS kus, a co nejrychleji",
       "wiki, ARCHERO PLAY, 小馬宅日常, notebook, Astra"
      ],
      [
       "Prismastone klíče",
       "otevírat jen v akci na truhly",
       "ARCHERO PLAY, Astra"
      ],
      [
       "Hlavní hrdina",
       "Wukong, do jiných teď neinvestovat",
       "wiki, 小馬宅日常, Astra"
      ],
      [
       "Wukong: co dřív",
       "Hero Assist před hvězdami, samotná ★5 skoro nic nedá",
       "wiki, Astra"
      ],
      [
       "Zeus",
       "nechat, na kapitoly je slabý",
       "wiki, ARCHERO PLAY"
      ],
      [
       "Gemy",
       "energie a Ancient Maze ano, Lucky Ball a Spend Gifts za gemy nedohánět",
       "wiki, ARCHERO PLAY, notebook"
      ],
      [
       "Draci",
       "Shadex a Swordian, k nim SS drak",
       "ARCHERO PLAY, wiki"
      ],
      [
       "Empyrium",
       "odemknout první SS kus; pro nás Evernight Lamp a k ní Die of Destiny",
       "první SS kus ARCHERO PLAY, tuhle dvojici wiki"
      ],
      [
       "Totemy",
       "jen kusy se 4 řádky a procentem základu",
       "ARCHERO PLAY"
      ]
     ]
    },
    {
     "nazory": [
      {
       "kdo": "archero.wiki (japonsky), prosinec 2026",
       "text": "Trident je první SS kus, na který se má šetřit. Ostatní SS až po něm.",
       "url": "https://archero.wiki/ja/%E8%A3%85%E5%82%99/S%E7%B4%9A%E8%A3%85%E5%82%99/%E7%A5%9E%E8%A6%9A%E3%83%BB%E3%83%88%E3%83%A9%E3%82%A4%E3%83%87%E3%83%B3%E3%83%88"
      },
      {
       "kdo": "ARCHERO PLAY, 15. 5. 2026",
       "text": "Trident před vším ostatním.",
       "url": "https://www.youtube.com/watch?v=79BUapgNzd8"
      },
      {
       "kdo": "小馬宅日常, 19. 6. 2026",
       "text": "Po Tridentu mu Attack stoupl z 638 537 na 696 183.",
       "url": "https://www.youtube.com/watch?v=lU08ofUYhW4"
      },
      {
       "kdo": "ARCHERO PLAY, 14. 9. 2026",
       "text": "Klíče šetřit na akce, které za otevřené truhly odměňují.",
       "url": "https://www.youtube.com/watch?v=DZ24LmFF2vE"
      },
      {
       "kdo": "小馬宅日常, 20. 6. 2026",
       "text": "N119 prošel až po přepnutí na Wukonga ★3. Jiné hrdiny nevylepšovat.",
       "url": "https://www.youtube.com/watch?v=pZYhsuuqtWc"
      }
     ]
    },
    {
     "nadpis": "Co jsem podle rad změnil"
    },
    {
     "karty": [
      {
       "o": "i_bracer",
       "n": "Warbracer až jako poslední SS",
       "s": "dřív byl hned po Tridentu",
       "t": "Wiki: vyplatí se až v nejvyšší kvalitě a bez Celestial Bracer se umírá. Čínský hráč píše, že litoval a že se s ním nemá spěchat. Po Tridentu proto Warsignet.",
       "z": "cil"
      },
      {
       "o": "hdf_athena",
       "n": "Athena hned po Wukong Assist 30",
       "s": "dřív jsem psal, že není cesta",
       "t": "Kvůli bonusu všem hrdinům (Lv.60: Attack +8 %), ne jako hlavní hrdinka.",
       "z": "cil"
      },
      {
       "o": "st_k",
       "n": "Kapitoly tlačit do 2. ledna",
       "s": "Golden Bell snižuje obtížnost kapitol",
       "t": "Píšou to poznámky k aktualizaci v App Storu. Potom zase hlavně raidy a šetření.",
       "z": "ted"
      },
      {
       "o": "x_rg_bull",
       "n": "Bull Ring do Mythic",
       "s": "i pro Normal",
       "t": "Hráč 小馬宅日常 (dnes N141) ho označuje za nutný, odpustí mnohem víc chyb.",
       "z": "cil"
      },
      {
       "o": "h_phoren",
       "n": "Záložní sestava s Phorenem",
       "s": "Projectile Resistance aspoň 130 %",
       "t": "Pro kapitoly, kde tě zabíjejí střely. Nepřátelé část odolnosti probíjejí, proto víc než 100 %. Sto procent stačí jen s Bulletproof Locket a při nízkém HP.",
       "z": "mozna"
      },
      {
       "o": "x_g11",
       "n": "Část gemů držet na léto 2027",
       "s": "odhad podle roku 2026",
       "t": "V létě 2026 šly v akcích koupit konkrétní S zbraně, tedy jistý kus na Trident.",
       "z": "cil"
      }
     ]
    },
    {
     "nazory": [
      {
       "kdo": "archero.wiki, 23. 12. 2026",
       "text": "Warbracer dává smysl až v kvalitě M+2 nebo Titan Tale.",
       "url": "https://archero.wiki/ja/%E8%A3%85%E5%82%99/S%E7%B4%9A%E8%A3%85%E5%82%99"
      },
      {
       "kdo": "小馬宅日常, 8. 10. 2026",
       "text": "S SS náramkem nespěchat, sám litoval. Důvod neuvádí.",
       "url": "https://www.youtube.com/watch?v=lb5fQstC2D8"
      },
      {
       "kdo": "Archero Wiki by DQ (data hry)",
       "text": "Athena na Lv.60 dává Attack +8 % všem hrdinům, na Lv.120 Max HP +10 %.",
       "url": "https://dqservice.fyi/wiki/archero/en/athena/"
      },
      {
       "kdo": "ARCHERO PLAY, 18. 7. 2026",
       "text": "V letním obchodě radí vzít konkrétní S zbraň (fists nebo hammer) jako materiál na Trident.",
       "url": "https://www.youtube.com/watch?v=4o_TxL0-_xI"
      },
      {
       "kdo": "Bisonbeastgaming, 7. 12. 2026",
       "text": "Hero prošel až na H69, takže H63 není strop.",
       "url": "https://www.youtube.com/watch?v=_CJAI0UAWS4"
      },
      {
       "kdo": "ARCHERO PLAY, 13. 4. 2025",
       "text": "Inferno 12 prošel s Attackem 491 909 a HP 1,86 mil. (duben 2025).",
       "url": "https://www.youtube.com/watch?v=NiVZqR1FuOM"
      }
     ]
    },
    {
     "nadpis": "Kde se neshodnou"
    },
    {
     "tab": [
      [
       "Téma",
       "Jeden názor",
       "Druhý názor",
       "Co bych dělal já"
      ],
      [
       "Athena",
       "ARCHERO PLAY: úlomky dávat jí a Arthurovi, Wukong už podle něj není moc aktuální",
       "wiki: silná jen zblízka, skok až na ★4; Wukong se vyvíjí nejsnáz",
       "Wukong Assist 30, potom Athena kvůli bonusu všem; Astra souhlasí"
      ],
      [
       "Magic Tile",
       "ARCHERO PLAY: gemy do lístků ano",
       "wiki: jen první deska; notebook: kupovat jen bez jediné hlavní ceny",
       "lístky zdarma a poslední den nejvýš 3 za gemy (můj výpočet)"
      ],
      [
       "Vision Stone",
       "notebook: Toxic Strike nebo Bolt Strike hned",
       "wiki, teď i Astra: držet",
       "počkat na tři kameny, vrátit se to nedá"
      ],
      [
       "Quick Raid",
       "wiki: Hero kvůli vejcím",
       "my: Normal kvůli Epic zbraním",
       "Normal, dokud chybí zbraně na Trident"
      ],
      [
       "Penguin",
       "ARCHERO PLAY: nejslabší z SS",
       "wiki, notebook: ano kvůli bonusům",
       "nechat, už je na Lv.79"
      ],
      [
       "Clan Shop",
       "wiki: Premium Coupon, Void Fragment",
       "my: Dazzling Coupon",
       "Dazzling do Golden Eyes Lv.40"
      ],
      [
       "Celestite truhla",
       "Astra: jedno Open x10",
       "notebook: nic",
       "není to nutné"
      ],
      [
       "Nightstar Cat",
       "Astra: zvednout",
       "notebook: ne",
       "ne, Core brzdí celou trojici"
      ],
      [
       "Hero Defense",
       "wiki: Bonnie, Helix, Taranis, Melinda",
       "anglický návod: Rolla místo Bonnie",
       "nech svoje Taranis, Shingen, Wukong a Rolla, dokud vyhráváš; tyhle dvě zkus po prohře"
      ],
      [
       "Onir ★7",
       "wiki: nejdůležitější z obyčejných",
       "ty: později",
       "po Trialstone pro Wukonga"
      ]
     ]
    },
    {
     "nadpis": "Jak jsi na tom proti ostatním"
    },
    {
     "tab": [
      [
       "Hráč",
       "Kde byl",
       "Attack",
       "HP"
      ],
      [
       "ty, 25. 12. 2026, level 110",
       "N97 39/50",
       "300 tis.",
       "1,51 mil."
      ],
      [
       "小馬宅日常, 12. 12. 2025",
       "N97",
       "?",
       "1,63 mil."
      ],
      [
       "小馬宅日常, 20. 12. 2025, level 119",
       "N100",
       "?",
       "1,64 mil."
      ],
      [
       "Unmezy, 28. 7. 2026, level 125",
       "N97",
       "460 tis.",
       "1,86 mil."
      ]
     ]
    },
    "S HP jsi kousek pod hráčem, který z N97 na N100 došel za devět dní. Na N101 pak stál tři měsíce a pomohl mu až Shadex. Počítej s tím, že další velká zeď je tam.",
    {
     "odkaz": [
      [
       "plan",
       "Plán do 4. ledna"
      ],
      [
       "tab:cil",
       "Cíl účtu"
      ],
      [
       "athena",
       "Athena a King Arthur"
      ],
      [
       "trident",
       "Trident"
      ],
      [
       "gemy",
       "Gemy"
      ]
     ]
    }
   ],
   "zdroj": "Zdroj: rešerše z 25. 12. 2026 (asi 35 videí, archero.wiki, Archero Wiki by DQ, App Store), Gemini Notebook a Astra. U videí vycházím z obrazu, názvů a titulků, takže detail se může lišit. (?) = ověřit ve hře."
  },
  {
   "id": "stage",
   "skupina": "Kapitoly a farmení",
   "ikona": "st_k",
   "nazev": "Stage – co kde padá",
   "znamka": "ted",
   "otazka": "Co padá v N / H / I kolem mého postupu a co nového mě čeká?",
   "kratce": "Stojíš na Normal 97, místnost 39 z 50. Do Quick Raidu dávej Normal 87. Raid se totiž odemkne až po druhém dohrání a kapitoly 88 až 96 máš většinou dohrané jen jednou. Seznam níž jde v Normal až po 120: výbava, XP, suroviny, vejce s Crit Damage, gemy za první průchod a jak silné jsou příšery.",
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
       "n": "Normal 97 · 39/50",
       "s": "50 místností · do 2. 1.",
       "t": "Pozor na skákající mumie, dávají dvě rány po sobě. Potom N98 (10 bossů), N99 (30, zemní drak) a N100 (40). Za N100-40 se otevře pátý totem, za N120-20 šestý.",
       "z": "ted"
      },
      {
       "o": "st_k",
       "n": "Hero 63 · 9/10",
       "s": "chybí poslední místnost",
       "t": "Můžeš kdykoli, Golden Bell v Hero nepomáhá. Potom H64 (50 místností), H65 (20) a krátká H67 (10 bossů), dobrá na farmení.",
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
     "nadpis": "Která kapitola jde do Quick Raidu"
    },
    "Tabulka počítá jen kapitoly, ve kterých raid opravdu jde, tedy dohrané dvakrát. Ve videu byly zamčené Normal 88, 90, 93, 94 a 95. U ostatních nad 87 a u Hero nad 60 to nevím jistě, proto s nimi nepočítám.",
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
   "zdroj": "Tabulky archero.wiki a Archero Wiki by DQ (data hry 8.5.0), postup z tvého videa 25. 12. 2026."
  },
  {
   "id": "posun",
   "skupina": "Kapitoly a farmení",
   "ikona": "sk_life",
   "nazev": "Kam se zkusit dostat",
   "znamka": "ted",
   "otazka": "Stojím na N97 39/50, H63 9/10 a i12 20/30. Kam se zkusit dostat a co cestou změnit?",
   "kratce": "Miř na Normal 100, místnost 40, a to do 2. 1., dokud Golden Bell příšery v Normal oslabuje. Otevře pátý totem. Hned za ní je krátká Normal 101 s třetinovými HP a lepším raidem na Trident. Nejtěžší jsou N99 a N100. A počítej s tím, že se na N101 můžeš zaseknout: silnější hráč na ní zůstal tři měsíce.",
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
       "n": "Normal 97 (39/50) a 98",
       "s": "50 místností a 10 bossů",
       "t": "Podobně silné jako N95, kterou máš hotovou. V N97 příšery ignorují 30 % odolnosti proti střelám a skákající mumie dávají dvě rány po sobě, proto u nich nestůj. N98 je deset bossů.",
       "z": "ted"
      },
      {
       "o": "tt_dragon",
       "n": "Normal 99 a 100",
       "s": "30 a 40 místností · do 2. 1.",
       "t": "Tady je stěna: N100 má dvojnásobné HP i útok proti N95, v N99 je zemní drak. Za N100-40 je pátý totem, máš na něj připravenou krabici.",
       "z": "cil"
      },
      {
       "o": "st_w",
       "n": "Normal 101",
       "s": "10 bossů · 300 gemů",
       "t": "HP jen třetina N95. Dohraj ji dvakrát, potom sem přepni Quick Raid: padá v něm zbraň i náramek.",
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
       "s": "9/10 · klidně hned",
       "t": "Chybí poslední místnost. Jeden hráč ji prošel ze stejného místa a za 16 dní byl na H69. Golden Bell v Hero nepomáhá.",
       "z": "cil"
      },
      {
       "o": "st_pisek",
       "n": "Inferno 12",
       "s": "20/30 · po 2. 1.",
       "t": "Místo Dragon's Ring zkus Bull Ring z batohu a místo kladiva Demon King Spearshield, pohlcuje střely. U ďábla ber Through the Wall, projdeš pastmi. Hru během Inferna nevypínej.",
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
       "o": "i_bat",
       "n": "Advance glyfu u obou spiritů",
       "s": "2× Laser Bat Perfect Epic z batohu",
       "t": "Základní staty spiritů z +24 na +28 %. Dragon's Ring ani Bulletproof Locket na to nedávej.",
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
     "Bonus Golden Bell (teď Lv.9) platí jen v Normal, v Infernu ho video neukázalo (?).",
     "Před bossem měj Frothy Capy nabitou, ne rozjetou."
    ],
    {
     "rada": [
      "ricochet",
      "multishot",
      "front",
      "aspd",
      "rage",
      "life",
      "invincible"
     ],
     "text": "Ber Ricochet, Multishot, Front Arrow, Attack Speed, Rage a Extra Life. Živly kromě Freeze a Greed nech být."
    },
    {
     "nadpis": "Když se zasekneš: záložní sestava"
    },
    "Podle archero.wiki je sestava na odolnost proti střelám s Phorenem hlavní cesta bez placení od Normal 97. Od N97 příšery 30 % odolnosti ignorují, proto miř na 130 %. Sto procent stačí jen s Bulletproof Locket a při nízkém HP.",
    {
     "karty": [
      {
       "o": "h_phoren",
       "n": "Phoren",
       "s": "Lv.60 · ★5",
       "t": "Hrdina pro tuhle sestavu, máš ho.",
       "z": "mozna"
      },
      {
       "o": "f_cloak",
       "n": "Phantom Cloak",
       "s": "Mythic · v batohu",
       "t": "Místo SS zbroje, jen na tuhle sestavu.",
       "z": "mozna"
      },
      {
       "o": "k_lion",
       "n": "Bulletproof Locket",
       "s": "Legendary · v batohu",
       "t": "S ním a při nízkém HP stačí 100 % odolnosti místo 130 %. Proto ho neobětuj do Advance.",
       "z": "mozna"
      },
      {
       "o": "x_rg_dragon1",
       "n": "2× Dragon's Ring",
       "s": "nasazený a jeden v batohu",
       "t": "Každý přidá odolnost proti střelám.",
       "z": "mozna"
      },
      {
       "o": "x_dr_necrogon",
       "n": "Necrogon",
       "s": "Perfect Epic · Lv.57",
       "t": "Už ho máš nasazeného.",
       "z": "mozna"
      }
     ]
    },
    "Nic do ní nevylepšuj, je to jen pokus zdarma pro případ, že dnešní sestava nestačí.",
    {
     "nadpis": "Expedition"
    },
    "Normal jsi vyzvedl do patra 1 555 a Hero do 1 540. Hra má teď patra jen do 1 560, takže ti zbývá pár pater v Normal a asi dvacet v Hero. Energii to nestojí. Potom Expedition počká na další verzi hry.",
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
      ],
      [
       "doporuceni",
       "Co kdo doporučuje"
      ]
     ]
    }
   ],
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook, rady hráčů z karty Co kdo doporučuje a Astra. (?) = ověřit ve hře.",
   "obrazky": [
    {
     "obr": "s_expedition",
     "popis": "Tlačítko Expedition, starší snímek z 24. 12.",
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
   "kratce": "Do Quick Raidu teď dávej Normal 87. Včera jsem radil Normal 94 a to byla chyba: raid se odemkne až po druhém dohrání a ty ji máš dohranou jednou. Dohraj ji ručně podruhé a přepni na ni, nakonec na Normal 101. Level 111 vychází na 31. 12. až 4. 1.",
   "obrazky": [],
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook, rady hráčů z karty Co kdo doporučuje a Astra. (?) = ověřit ve hře.",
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
       "s": "zbývá pár pater v Normal a asi 20 v Hero",
       "t": "Skoro hotová. Hra má teď patra jen do 1 560.",
       "z": "ted"
      },
      {
       "o": "x_g58",
       "n": "4. Quick Raid Normal 87",
       "s": "118 000 XP za energii",
       "t": "Všechna zbylá energie. Dá zbraň i náramek a může padnout všech pět druhů vajec s Crit Damage.",
       "z": "ted"
      },
      {
       "o": "st_tL",
       "n": "5. Normal 97 a druhé dohrání Normal 94",
       "s": "asi o dvě třetiny víc XP než raid",
       "t": "Když dojdou raidy nebo máš čas. Quick Raid dává jen asi 60 % odměn běžné hry.",
       "z": "ted"
      }
     ]
    },
    {
     "nadpis": "Kdy to vyjde"
    },
    [
     "Máš 41 % úrovně 110, do levelu 111 zbývá asi 265 mil. XP. Při dnešním tempu to vyjde na 31. 12. až 4. 1.",
     "Počítá se s jedním až dvěma dokoupeními energie denně. Dvě další zkrátí čekání jen asi o den, proto víc než 60 a 80 gemů nedávej.",
     "Na levelu 111 čeká 11 000 gemů z Growth Fundu a dva talenty. Nech na ně 45 mil. zlata. Samotný level sílu skoro nepřidá."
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
       "n": "Normal 87",
       "s": "teď · 587 800 XP",
       "t": "Zbraň na Trident a náramek. Poslední z novějších kapitol, kterou máš v raidu odemčenou.",
       "z": "ted"
      },
      {
       "o": "st_w",
       "n": "Normal 94",
       "s": "až po druhém dohrání · asi 617 000 XP",
       "t": "Stejná výbava jako N87 a o 5 % víc XP. Teď máš raid zamčený (1/2).",
       "z": "cil"
      },
      {
       "o": "st_n",
       "n": "Normal 101",
       "s": "až ji dohraješ dvakrát · asi 650 000 XP",
       "t": "Zase zbraň a náramek, o 5 % víc XP než N94. Vejce s Crit Damage v ní nejsou, čekej je z náhodných. Další stejná je N108.",
       "z": "cil"
      },
      {
       "o": "st_s",
       "n": "Normal 97",
       "s": "ne · asi 629 000 XP",
       "t": "XP jen o 2 % víc než N94 a místo náramku dává spirit. Ty máš hotové.",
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
     "Padne-li v Infernu 11 aspoň jedna modrá (Rare) nebo lepší zbraň na pět raidů, jezdi zbraně tam. Jinak zůstaň u Hero 60 a Normal 87, 94 nebo 101.",
     "Na 6 Epic zbraní, které chybí, počítej asi týden. Dvě z nich dá Ball Shop."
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
       "Normal 87, po druhém dohrání Normal 94 a potom 101"
      ],
      [
       "zbroje na Warplate",
       "Hero 61, 57 nebo 54 (u 61 zkontroluj, jestli raid jde)"
      ],
      [
       "Attack Magestone",
       "Inferno 11 a 8, Hero 58"
      ],
      [
       "Defense Magestone",
       "Hero 60, 57 a 54"
      ],
      [
       "Winged Breath a Glittersand",
       "nejvyšší, ve které jde raid"
      ],
      [
       "vejce s Crit Damage",
       "Normal 87, všech pět druhů"
      ]
     ]
    },
    {
     "nadpis": "Kolik energie"
    },
    [
     "Zdarma máš asi 156 denně. První dokoupení (60 gemů) dělej každý den. Druhé (80 gemů) hlavně v pondělí, středu, pátek a neděli, v ostatní dny ti dřív dojdou raidy.",
     "Než dokoupíš, podívej se, kolik Quick Raidů ti ještě zbývá. Až skončí Value Sub (26. nebo 27. 12.), bude jich o tři méně, pokud ho neprodloužíš, a po 4. 1. bez nového passu asi o deset (?).",
     "Wish (Shop → Chests → Wishes) nastavíš jen na jednu zbraň. Dej tam Stalker Staff místo Laser Bat, do Epic mu chybí nejméně. Laser Bat už nepotřebuješ.",
     "Zbraně nerozebírej ani nedávej do Refine, slučuj je po třech.",
     "Extra Earnings u Hero Patrolu stojí 10 energie a dá 468 864 XP a asi 200 náhodných svitků. XP je to méně než polovina raidu, ber je jen kvůli svitkům."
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
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook, rady hráčů z karty Co kdo doporučuje a Astra. (?) = ověřit ve hře. XP z eventů je z tabulky hráče z roku 2023, u tebe se může lišit.",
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
       "Expedition",
       "energii nestojí, zbývá ale už jen pár pater do 1 560"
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
       "Quick Raid Normal 101, 94 a 87",
       "130 000, 123 000 a 118 000"
      ],
      [
       "Quick Raid Hero 62 a 60",
       "105 000 a 103 000"
      ],
      [
       "Extra Earnings (Hero Patrol)",
       "47 000 a k tomu asi 20 svitků"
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
       "31. prosince 2026 až 4. ledna 2027, dá 11 000 gemů z Growth Fundu"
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
    "Level sám dává málo síly. Do 111 ho hnát můžeš, Normal 87 dá zbraň i náramek stejně jako Hero 60. Hráči, kteří prošli tvoje kapitoly dřív, měli level 119 až 125, ale rozhodla výbava a draci.",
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
       "t": "Útok, crit a léčení výš, úhyb −20 %. Crit Damage +50 % (na měsíci +80 %), léčení +30 %. Sigil odemkneš, až budeš mít na měsíci sigily Rage, Critical Hit (?) a Bloodthirst. Rage ti ještě chybí, na Critical Hit máš 3/30 úlomků.",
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
       "t": "3 meče zaútočí samy každých 5 s. Sigil odemkneš, až budeš mít na měsíci všechny čtyři sigily Strike. Frost Strike už tam máš, Blazing, Toxic i Bolt mají 5 hvězd.",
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
       "s": "Tier B · máš 2/30",
       "t": "Zásah občas spustí déšť šípů. Plošné poškození. Sigil potřebuje 30 úlomků, chybí ti 28.",
       "z": "nechat"
      },
      {
       "o": "sk_a_swift",
       "n": "Swift Counter",
       "s": "nikdo ho nehodnotí · máš 0/30",
       "t": "Úhyb +10 až 15 % (zdroje se liší). Po úhybu vyletí 5 mečů a na chvíli máš vyšší poškození, nejvýš jednou za 5 s. Odemkne se přímo za 30 úlomků. Zdarma jsem k nim cestu nenašel, viděl jsem je jen v balíčku za 1 990 Kč. Kvůli sigilu ho nekupuj.",
       "z": "nechat"
      }
     ]
    },
    "Pořadí pro Wukonga s kladivem v Normal 97 a dál: Cryocharge → Infinite Swordlight → Swift Counter → Master Summoner → Spinning Rim. Je to odhad můj a Astry, nikdo to nezměřil. War Frenzy a Destruction Aura jsou nad nimi, ale ještě daleko.",
    "Úlomky Arcana na výběr dávej na Cryocharge, chybí jich 8. Kdyby ti Swift Counter někdy padl celý, vlož ho místo Felflare Descent. S War Frenzy se bije, ta úhyb o 20 % snižuje. Do Hero Duel ho nepočítej, japonská wiki tam z Arcana uvádí jen War Frenzy, Destruction Aura a Master Summoner.",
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
     "pozor": "Wiki zná skilly do verze 6.12, ty hraješ 8.5. Když ti hra nabídne skill, který tu není, pošli snímek a doplním ho."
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
     "popis": "Celestial Might M+2 Lv.103 – tvoje zbraň.",
     "kde": "Výbava → zbraň (rozklikni pro popis forem)"
    },
    {
     "obr": "s_hero_wukong",
     "popis": "Wukong ★4 v Golden Eyes, 35/120 úlomků na ★5.",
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
       "Ricochet + Piercing dohromady; Front Arrow sníží sílu jednoho zásahu, na Normal 97 a dál ho ale ber"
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
     "Slabina: kontaktní poškození. K bossům na tělo jen ve Shadow Form od Shadexe nebo během Heavenly Havoc (imunita na střely).",
     "★3 (podle hry): +25 % dmg nepřátelům pod 30 % HP – doráží načaté moby."
    ],
    {
     "nadpis": "Celestial kusy spolu"
    },
    [
     "Sada nemá klasický bonus za počet kusů – podporují se přes Chain Lightning a momentum.",
     "Celestial Warplate už nenosíš, nahradila ji SS zbroj Divine Insight: Warplate. Ta do sady nepatří, ale je silnější.",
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
   "plnaPozn": "Celá odpověď je z 10. 12. Neplatí z ní Quick Raid (teď Normal 87), stav Equipment Altaru ani rozpočet gemů.",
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
       "Dew a Gold Leaf do Fountain; v Exchange jen směny ×3, hledej je i u cizích přes Visit"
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
       "cíl 50 000 bodů, hrdinové a postup jsou v kartě Hero Defense"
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
       "Soulstones na fialové Trialstone (máš 298), úlomky hrdinů, Evolution Chip"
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
       "Bloodthirst Stone na Equipment Altar (na 57 už máš), runy"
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
     "Quick Raid máš teď 26× denně, po konci Value Sub (26. nebo 27. 12.) asi 23× a po konci sezony 4. 1. asi 13×. Všechno do Normal 87. Normal 94 a 101 až po druhém ručním dohrání.",
     "Expedition (0 energie): zbývá pár pater v Normal a asi 20 v Hero, dál zatím hra patra nemá.",
     "Úlomky relikvií padají denně jen do ~65 kusů – potom už nic do resetu."
    ],
    {
     "nadpis": "Gemy za den do 2. 1."
    },
    [
     "Po, St, Pá a Ne nejvýš 240 (energie 140 + druhý vstup do Ancient Maze 100), Út, Čt a So 60.",
     "Dohromady nejvýš asi 1 300 do 2. 1. Placená modlitba (50 za kus) v tom není."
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
       "so 26. a ne 27. 12. 17:00",
       "Pirate Ship",
       "pokaždé jeden balíček za 200 a jeden za 700 Stellarite"
      ],
      [
       "ne 27. 12. 17:00",
       "Clan Shop",
       "Dazzling Coupon za 3 000 ze 17 397 bodů"
      ],
      [
       "ne 27. 12. 17:00",
       "Estate a Pet Shop",
       "2× Manor Key za 800 a 10× plánky za 2 000 mincí, 4× Verdafrost Bear za 160"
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
      ],
      [
       "st 30. 12. 17:00",
       "Ball Shop",
       "2× náhodná Epic zbraň po 200 rukavicích, potom utratit soby"
      ]
     ]
    },
    {
     "nadpis": "Před resetem"
    },
    [
     "Reset je v 17:00 (v létě v 18:00). O půlnoci se obnovují jen reklamy v Perks Packu a úkol na energii v Champions' Christmas: za 120, 160, 200 a 250 dá vždy 2 karty.",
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
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook, rady hráčů z karty Co kdo doporučuje a Astra. (?) = ověřit ve hře. Dny a ceny eventů podle wiki, ve hře se můžou lišit."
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
       "jak": "Odklikni přes Quick Raid. Vyšší obtížnost nezvyšuje šanci na kámen, jen strop odměny. Bloodthirst Stone na další level Equipment Altar už máš (391 z 350)."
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
       "jak": "Vpravo od Play. Patra jsou zatím jen do 1 560, v Normal ti jich zbývá pár a v Hero asi dvacet. Lahvičku stojí jen prohra. Před 17:00 jich měj pod 10, jinak přijdeš o denní doplnění."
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
   "kratce": "Nech Taranis, Shingen, Wukong a Rolla. S touhle čtveřicí jsi porazil Stage 7 a máš 17 580 bodů. V zápase měj co nejvíc hrdinů: přidávej (Add), dokud je to levnější než Enhance, a slučuj až při posledních dvou volných místech. Cíl je 50 000 bodů, na ten stačí vyhrávat do Stage 9.",
   "obrazky": [
    {
     "obr": "s_defense_sestava",
     "popis": "Starší snímek z 24. 12.: Helix, Taranis, Shingen, Bonnie. Dnes máš místo Helixe Wukonga a místo Bonnie Rollu.",
     "kde": "World → Events → Hero Defense → Pre-Battle Setup"
    },
    {
     "obr": "s_defense_truhly",
     "popis": "Truhly za body, starší snímek. 25. 12. večer máš 17 580 bodů, do další truhly za 20 000 chybí 2 420.",
     "kde": "World → Events → Hero Defense → Event Rewards"
    }
   ],
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki (stránka eventu a poznámky hráče demi z 25. 12. 2026), rozbor hráče na Redditu ze záznamů hry (sám píše, že ho dělala AI a část je odhad) a výpočet. Event je nový, měření je zatím málo. (?) = ověřit ve hře.",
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
       "t": "Nejjistější volba, shodnou se na něm všechny zdroje. Kolem něj stav zbytek.",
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
       "o": "hdf_wukong",
       "n": "Wukong ★4",
       "s": "v tvé vítězné sestavě",
       "t": "Zabitý nepřítel zraní ty kolem sebe, v úzké cestě to dává smysl. Měření k němu zatím nejsou.",
       "z": "ano"
      },
      {
       "o": "hdf_rolla",
       "n": "Rolla ★4",
       "s": "28,7",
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
       "o": "hdf_helix",
       "n": "Helix ★5",
       "s": "38,6, když trefí obě střely",
       "t": "Tvůj hrdina s nejvíc hvězdami a dobrá náhrada za Wukonga. Za překážkami část střel mine.",
       "z": "mozna"
      },
      {
       "o": "hdf_bonnie",
       "n": "Bonnie ★3",
       "s": "15,1 na modrém stupni",
       "t": "Neshoda zdrojů: měření z Redditu ji má nejslabší, demi z archero.wiki ji 25. 12. řadí mezi silné. Zkus ji, jen když dnešní čtveřice prohraje.",
       "z": "mozna"
      },
      {
       "o": "hdf_melinda",
       "n": "Melinda ★2",
       "s": "zhruba jako Helix",
       "t": "Demi ji taky řadí mezi silné. Šikmé šípy využije nejlíp blízko cesty. Máš ji ale jen na dvou hvězdách.",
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
     "Wukong do úzké cesty, kde jdou nepřátelé těsně za sebou. Helix, když ho nasadíš, potřebuje rovný kus bez překážek.",
     "Shingen na místo, které zbude. Jeho blesky berou celou obrazovku.",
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
       "7",
       "asi 47 000",
       "45 000: 5× Legendary Sigil Sourcestone (?), 20 Soulfire Embers, Premium Coupon"
      ],
      [
       "8",
       "asi 49 900",
       "do 50 000 chybí asi 80 bodů, tedy jeden pokus"
      ],
      [
       "9",
       "asi 56 800",
       "50 000: 300 gemů a 5 úlomků hrdinů"
      ],
      [
       "10",
       "asi 60 000",
       "do 60 000 chybí asi 40 bodů"
      ],
      [
       "11",
       "asi 61 900",
       "60 000: 5 Void Fragment a Premium Coupon"
      ]
     ]
    },
    "Můj výpočet: 17 580 bodů a k tomu 14 vyhraných zápasů od 26. 12. večer, vždy na nejvyšší otevřené Stage do uvedeného stropu. S prohrami to bude míň. Body za Stage 7 a výš jsou i na wiki s otazníkem.",
    {
     "nadpis": "Jak vybírat Stage"
    },
    [
     "Každý den v 17:00 se otevře další: Stage 8 od 26. 12., 9 od 27. 12. a 10 od 28. 12.",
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
   "kratce": "Do 2. 1. dávej gemy jen do energie (60 denně, nejvýš 140) a do druhého vstupu Ancient Maze. Dvě malé výjimky: poslední den Hero Defense třetí pokus za 200, když ti jedna výhra chybí do 50 000, a poslední den Magic Tile nejvýš 3 lístky do třetí hlavní ceny. Stellarite jen do Pirate Ship (200 a 700) a do balíčku za 100 v Lucky Ball. Klíče počkají na akci, která za ně něco vrátí.",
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
       "ještě 2× za 200 a 2× za 700 Stellarite"
      ],
      [
       "Lucky Ball",
       "29. 12.",
       "300 hodů (Vision Stone), aspoň dvakrát balíček za 100 Stellarite"
      ],
      [
       "Ball Shop",
       "30. 12.",
       "2× náhodná Epic zbraň po 200 rukavicích, potom 5 Pet klíčů a kupony za soby"
      ],
      [
       "Login Rewards",
       "2. 1.",
       "přihlásit se každý den, sedmý vychází na 29. 12."
      ],
      [
       "Golden Bell",
       "2. 1.",
       "každých 10 ponožek hned losovat, v Shopu Holy Relic Sourcestone 4×"
      ],
      [
       "Hero Defense",
       "2. 1.",
       "2× denně, cíl 50 000 bodů"
      ],
      [
       "Magic Tile",
       "2. 1.",
       "asi 7 lístků zdarma, losuj až poslední dva dny; má vlastní kartu"
      ],
      [
       "Spend Gifts",
       "2. 1.",
       "práh 70 000 ne, chybí 11 275 gemů"
      ],
      [
       "Sigil a Celestite Carnival",
       "2. 1.",
       "jen odměny zdarma"
      ],
      [
       "Champions' Christmas",
       "18. 1.",
       "za 120, 160, 200 a 250 energie denně vždy 2 karty; k 160 stačí jedno dokoupení"
      ]
     ]
    },
    [
     "Na práh 70 000 ve Spend Gifts nechoď. Chybí 11 275 gemů a stál by tě celou rezervu.",
     "Energie se počítá naráz do Champions' Christmas, Magic Tile, Golden Bell i klanu.",
     "Champions' Christmas dokonči celé: trvalé bonusy z karet a za celé téma 3 krabice úlomků S hrdinů. Na tom se shodne wiki i hráči.",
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
       "přihlas se předem, jinak se hrát nedá. V červnu tam stála Expedition Fist 18 000 mincí, jednou za sezonu. Body akcí nech na konci dne nejvýš na 20"
      ],
      [
       "Sea Adventure a letní výročí (6. až 8. měsíc)",
       "rezerva",
       "1",
       "v roce 2026 v nich šlo koupit přímo S zbraně na Trident; jestli se to bude opakovat, nevíme (?)"
      ],
      [
       "Up-close Dangers, Mystery Mine",
       "0",
       "2",
       "dokupy ne"
      ],
      [
       "Flying Bullets",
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
       "do 700",
       "3",
       "100 denně před započtením výher: stůl za 10 gemů, nejvýš 10 zápasů denně, dokud vyhráváš aspoň 6 z 10; stoly za 30 a 60 ne"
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
       "těch 236 (s akcemi asi 266) počká na Rebate"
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
       "magictile",
       "Magic Tile"
      ],
      [
       "doporuceni",
       "Co kdo doporučuje"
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
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook, rady hráčů z karty Co kdo doporučuje a Astra. (?) = ověřit ve hře."
  },
  {
   "id": "magictile",
   "skupina": "Každý den a eventy",
   "ikona": "ev_tile",
   "nazev": "Magic Tile (bingo)",
   "znamka": "ted",
   "otazka": "Jak hrát Magic Tile a vyplatí se dokupovat lístky?",
   "kratce": "Hraj jen lístky zdarma z misí, čeká jich na tebe asi 7. S nimi máš 98% šanci aspoň na jednu hlavní cenu. Gemy zatím ne, poslední den (2. 1.) dokup nejvýš 3 lístky, když bude chybět málo. Druhou desku za gemy nehraj.",
   "obrazky": [
    {
     "obr": "s_tile",
     "popis": "Tvoje deska 25. 12. večer, 12 políček z 25.",
     "kde": "World → Events → Magic Tile"
    }
   ],
   "bloky": [
    {
     "karty": [
      {
       "o": "x_tile",
       "n": "Lístky z misí",
       "s": "0 lístků, čeká asi 7 (?)",
       "t": "Energie 150 a 200 (máš 101), zabité příšery 2 000, 3 500, 5 000 a 7 500 (máš 1 927) a jeden za reklamy nebo denní eventy.",
       "z": "ted"
      },
      {
       "o": "x_g11",
       "n": "Lístky za gemy",
       "s": "200 gemů za kus",
       "t": "Až poslední den a nejvýš 3.",
       "z": "mozna"
      },
      {
       "o": "ev_tile",
       "n": "Druhá deska",
       "s": "asi 3 800 gemů",
       "t": "Vrátila by jen asi 3 500.",
       "z": "ne"
      }
     ]
    },
    {
     "nadpis": "Pravidla"
    },
    [
     "Lístek odkryje náhodné políčko. Celá řada, sloupec nebo úhlopříčka = hlavní cena.",
     "Po třech hlavních cenách se deska vymění za novou a rozdělané čáry propadnou.",
     "Nevyužité lístky 2. 1. v 17:00 zmizí.",
     "Truhly jsou za 10, 25, 40, 70, 100 a 180 losů, první už máš."
    ],
    {
     "nadpis": "Které ceny jsou nejblíž"
    },
    {
     "tab": [
      [
       "Cena",
       "Chybí políček",
       "Šance"
      ],
      [
       "3 Prismastone klíče",
       "1",
       "59 %"
      ],
      [
       "5 úlomků Stardust Scepter",
       "1",
       "58 %"
      ],
      [
       "3 Sigil klíče",
       "2",
       "32 %"
      ],
      [
       "Reforge Stone",
       "2",
       "32 %"
      ],
      [
       "15 Alchemist Stone",
       "2",
       "32 %"
      ],
      [
       "800 gemů",
       "3",
       "17 %"
      ],
      [
       "2 úlomky Die of Destiny",
       "3",
       "18 %"
      ],
      [
       "2 úlomky King Arthura",
       "4",
       "9 %"
      ]
     ]
    },
    {
     "nadpis": "Kolik lístků ještě stojí za to"
    },
    {
     "tab": [
      [
       "Další lístky",
       "Aspoň 1 cena",
       "Všechny 3 ceny"
      ],
      [
       "3",
       "50 %",
       "0 %"
      ],
      [
       "5",
       "83 %",
       "10 %"
      ],
      [
       "7 (zdarma)",
       "98 %",
       "57 %"
      ],
      [
       "8",
       "99,8 %",
       "85 %"
      ],
      [
       "10",
       "100 %",
       "100 %"
      ]
     ]
    },
    "Šance jsou můj výpočet z tvojí desky. Co je v dalších truhlách, z videa nevím.",
    {
     "nadpis": "Co na to ostatní"
    },
    {
     "nazory": [
      {
       "kdo": "archero.wiki, 21. 12. 2026",
       "text": "Hrát jen první desku, dokupovat až poslední den, když chybí málo.",
       "url": "https://archero.wiki/ja/%E3%82%B9%E3%83%86%E3%83%BC%E3%82%B8/%E3%82%A4%E3%83%99%E3%83%B3%E3%83%88/%E4%B8%8D%E5%AE%9A%E6%9C%9F%E3%82%A4%E3%83%99%E3%83%B3%E3%83%88"
      },
      {
       "kdo": "ARCHERO PLAY, 7. 4. 2026",
       "text": "Splnit mise a utratit i gemy, na desce byly úlomky Arthura a křídla.",
       "url": "https://www.youtube.com/watch?v=NZOxAv2nTA0"
      }
     ]
    },
    {
     "odkaz": [
      [
       "eventy",
       "Eventy"
      ],
      [
       "gemy",
       "Gemy a rozpočet"
      ],
      [
       "empyrium",
       "Empyrium"
      ]
     ]
    }
   ],
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook, rady hráčů z karty Co kdo doporučuje a Astra. (?) = ověřit ve hře."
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
   "kratce": "Event skončil kolem 19. 12. Pořadí nákupů si nech na příště: nejdřív gemy za 1 každý den, potom Die of Destiny ×10, když ještě nebude odemčená, a pak Empyrean Unicorn ×20, na další hvězdu mu chybí 5 úlomků.",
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
       "o": "x_g18",
       "n": "Die of Destiny ×10",
       "s": "5 000",
       "t": "Máš 51/60, jeden nákup ji odemkne do prázdného druhého slotu. Neplatí, když ji mezitím dokončí jiný event.",
       "z": "ted"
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
       "t": "Jeden dá 3 lístky, 300 gemů, 2 Prismastone klíče a 50 000 zlata. Rezervu 3 500 Stellarite na Growth Fund nech být.",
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
       "t": "Nejlepší Empyrium, ale na odemčení chce 90 úlomků a máš 2.",
       "z": "ne"
      },
      {
       "o": "x_g35",
       "n": "Pet Awakening Core",
       "s": "4 000",
       "t": "Máš 16 a brzdí celou trojici mazlíčků. Jen když zbude.",
       "z": "mozna"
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
       "t": "Máš jich 7 152.",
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
     "V obchodu eventu ber: úlomky Empyrium → S úlomky hrdinů (Wukong do Hero Assist Lv.30) → klíče → Bloodthirst Stone a Winged Breath.",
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
   "kratce": "Desert Ruins je na ★★ hotová, otevřela místo na dělníka a patří tam Richard. Do neděle kup v Estate Shopu 10× Random Estate Building Design, na Desert Ruins Lv.40 ti chybí 104 zelených plánků. Další velký krok je Jewel Tower ★★.",
   "obrazky": [
    {
     "obr": "es_sipky",
     "popis": "Zelená šipka = jde Promote, snímek z 24. 12. Desert Ruins už máš hotovou, na Blacksmith chybí modré kameny.",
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
       "o": "ew_richard",
       "n": "Richard do Desert Ruins",
       "s": "Max HP +1 130",
       "t": "Je to jeho budova, takže přidá i výrobu. Jestli tam už je, máš hotovo. Na druhou hvězdu mu chybí 3 úlomky, pak dá 1 490.",
       "z": "ted"
      },
      {
       "o": "es_design",
       "n": "10× Random Estate Building Design",
       "s": "2 000 z 6 652 mincí · do 27. 12. 17:00",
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
    "Zásoby Iron a Leather ti teď leží ladem, tady mají konečně využití. Proti tvým 1,51 mil. HP je to malý přírůstek, ale skoro zadarmo.",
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
       "s": "Epic · Desert Ruins",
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
       "Richard, místo je otevřené"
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
       "n": "Desert Ruins 39 · ★★",
       "s": "Lv.40 za 400 zelených plánků, máš 296",
       "t": "Potom až do Lv.49 jen Iron a Leather.",
       "z": "ted"
      },
      {
       "o": "es_blacksmith",
       "n": "Blacksmith 49 · ★",
       "s": "★★ za 80 modrých kamenů, teď máš 0",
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
       "t": "Víc ametystu, máš ho 28 993 a velké budovy chtějí i 42 000.",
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
     "Modré plánky na Amethyst Mine Lv.60. Ametyst brzdí velké budovy."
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
       "t": "Máš 10, do Rebate chceš 15.",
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
    "Po pláncích a klíčích ti zbude 3 852 mincí a denně jich přibude asi 210. Dál kupuj jen klíče do 15 kusů a šetři na 16 000: bude to asi začátkem března. Zboží se po dvou týdnech střídá, výbava v něm teď není.",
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
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki a Archero Wiki by DQ (data hry 8.5.0). (?) = ověřit ve hře. Dělníci jsou určení podle obrázků na DQ. Počty z náhodných plánků jsou průměr."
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
   "kratce": "Kvůli vejcím kapitolu nevybírej. Vejce s Crit Damage čekej z raidů nejdřív za dva týdny, přesnou šanci nikdo nezná. Spíš ti padne z náhodných vajec. Do nízkých Hero 24 a 27 nechoď, dají jen asi 40 % XP. V obraně vyměň Fire Lizarda za Wolfhounda a Archera postav dozadu.",
   "obrazky": [
    {
     "obr": "s_obrana",
     "popis": "Tvoje obrana 24. 12.: vpředu Skeleton Archer, Skeleton Soldier a Rock Puppet, vzadu Fire Lizard a One-eyed Bat.",
     "kde": "World → Estate → Pet Park → Arena → Defense Settings"
    }
   ],
   "bloky": [
    {
     "nadpis": "Co je o šanci na vejce opravdu známé"
    },
    "Procenta neukazuje hra a nemá je ani jedna wiki. Doložené je jen to, které druhy v kapitole padají (Monster Book) a že takhle daleko padne jakékoli vejce z kapitol zhruba jednou za dva až tři dny. K tomu jsou dvě až tři náhodná vejce denně. Je to zkušenost autora japonské wiki, ne měření.",
    [
     "Z raidů čekej vejce s Crit Damage nejdřív asi za dva týdny (?), spíš déle. Příšery z nízkých kapitol jsou u vysokých často jen v seznamu a skoro se v nich neobjeví.",
     "Kapitoly podle vejce mezi sebou neporovnávej. Wiki píše, že se skutečná šance při Quick Raidu hodně liší a data k tomu skoro nejsou.",
     "Spíš padne z náhodných vajec: arénu, Honor Shop, Weekly Quests, cizí farmy, patra 5, 10, 15 a dál v Hero Expedition. Zadarmo je ber vždycky, vejce za 50 gemů teď nekupuj. Padají z nich jen druhy, které už máš, a ty máš všech šest s Crit Damage.",
     "Po každém vejci má hra podle hráčů pauzu, kdy několik kapitol nepadne nic. Quick Raid ji prý zkracuje na polovinu a pomáhá jet raidy za sebou.",
     "Skutečné číslo dá jen tvůj účet: vyfoť zásobu vajec teď a znovu po padesáti raidech Normal 87."
    ],
    {
     "nadpis": "Kde mají tvoje příšery Recommended"
    },
    "Recommended v Monster Book (klepni u příšery na lupu) znamená, že se v kapitole objevuje často, takže její vejce tam padá spíš než jinde. O kolik spíš, nikde napsané není.",
    {
     "tab": [
      [
       "Příšera",
       "Recommended kapitoly"
      ],
      [
       "Fire Demon",
       "5, 13, 18, 21"
      ],
      [
       "Scarlet Mage",
       "11, 16, 24, 25, 36, 39, 45, 52"
      ],
      [
       "Skull Wizard",
       "11, 16, 18, 24, 48"
      ],
      [
       "Ice Mage",
       "9, 46"
      ],
      [
       "Fallen Bat",
       "1, 31"
      ],
      [
       "Flame Ghost",
       "4"
      ]
     ]
    },
    "Tabulka je z japonské wiki pro starší verzi hry 6.4.0, takže ve hře už může být něco jinak. Kvůli ní teď nikam nechoď: nejvyšší z nich je 52 a i Hero 52 dá asi o pětinu míň XP než Normal 87.",
    {
     "vejceKapitol": true
    },
    [
     "Všech pět naráz padá dál před tebou až v Normal 128."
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
       "t": "Na další hvězdu chybí jediné vejce. Recommended má jen do kapitoly 21, padá i v Ancient Maze.",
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
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, Archero Wiki by DQ (vejce v kapitolách podle Monster Book), archero.wiki (Ranch: jak často vejce padají, Arena) a vlastní výpočet. Rage Golem je určený podle obrázku. (?) = předpoklad, hra to neukazuje."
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
   "plnaPozn": "První dva texty jsou z 21. 12., třetí z 13. 12. SS zbroj, Bone Warrior a většina Refine jsou mezitím hotové a rada obětovat obyčejnou Perfect Epic zbraň už neplatí, protože jediné Tornado patří Tridentu.",
   "otazka": "Co dál s výbavou: Refine, fúze, levely, glyfy?",
   "kratce": "Z Refine zbývá jen jeden krok: Advance u obou spiritů za dva Laser Bat z batohu. Potom přeskládej drahokamy, je to zdarma. Všechno ostatní míří k Tridentu, který brzdí obyčejné zbraně. Změna v pořadí: náramek Warbracer až úplně nakonec.",
   "obrazky": [
    {
     "obr": "i_kolaz_vybava",
     "popis": "Starší snímek z 21. 12., ještě s Celestial Warplate. Dnes nosíš SS zbroj a máš Attack 300 278 a HP 1 510 806.",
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
       "o": "i_bat",
       "n": "Spirity: Refine → Advance",
       "s": "2× Laser Bat Perfect Epic z batohu",
       "t": "Ve videu je lišta u obou plná a oba Laser Bat leží v batohu, takže se to 24. 12. nejspíš neprovedlo. Základní staty z +24 na +28 %.",
       "z": "ted"
      },
      {
       "o": "x_g47",
       "n": "Drahokamy: Ring 1 a Bracelet",
       "s": "na stupeň 28 · zdarma",
       "t": "Přeskládáš kameny a několik dvojic Lv.6 sloučíš na Lv.7, to už nejde vrátit. Nejdřív všech devět kusů vyfoť, postup je na kartě Drahokamy.",
       "z": "ted"
      },
      {
       "o": "i_band",
       "n": "Ring 1 a Locket: Refine → Advance",
       "s": "nedělat, i když svítí",
       "t": "Dragon's Ring je tvůj jediný obyčejný Perfect Epic prsten a Warsignet potřebuje dva. Bulletproof Locket patří do záložní sestavy. Včera jsem radil je obětovat a byla to chyba.",
       "z": "ne"
      }
     ]
    },
    {
     "nadpis": "Hotovo"
    },
    [
     "Refine za svitky u Locketu, Ring 2 a zbroje. Dál zbroj nerefinuj: zbylo 345 svitků a na Equipment Altar jich potřebuješ 400.",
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
       "s": "jediné Tornado PE patří Tridentu",
       "t": "Hra vezme i Expedition Fist a Celestial Might, a ty patří Tridentu taky. Trident potřebuje dvě obyčejné PE zbraně, máš zatím jednu.",
       "z": "nechat"
      },
      {
       "o": "i_bracer",
       "n": "Bracelet",
       "s": "chybí obyčejný PE náramek",
       "t": "Lišta je plná. První dva obyčejné PE náramky ale patří na Warbracer a jeho zálohu, sem až další.",
       "z": "cil"
      },
      {
       "o": "i_book",
       "n": "Spellbook",
       "s": "chybí 1 Epic kniha, jednu máš",
       "t": "Lišta je zase plná. Celestial Codex, Demon King Grimoire ani Giant's Contract tam nedávej.",
       "z": "nechat"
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
       "s": "chybí 1 S zbraň a 6 Epic zbraní",
       "t": "Expedition Fist nebo Celestial Might z truhel, druhou dá zavřená krabice. Trident první radí wiki i oba hráči, které jsme četli.",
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
       "s": "chybí 2 Demon King Ring Epic, 6 obyčejných Epic a 1 obyčejný Perfect Epic prsten",
       "t": "Půjde do něj Celestial Band M+2. Nestojí Void Fragment.",
       "z": "cil"
      },
      {
       "o": "k_warplate11",
       "n": "SS zbroj na Mythic +1",
       "s": "chybí S zbroj v Ancient Legendary",
       "t": "Chce druhý Flawless Divinite, první patří Tridentu.",
       "z": "cil"
      },
      {
       "o": "x_ss_warbracer",
       "n": "Náramek Warbracer",
       "s": "až úplně nakonec",
       "t": "Vyrobit by šel skoro hned, ale nedělej to. Přišel bys o 20 % odolnosti proti dotyku z Celestial Bracer a podle wiki se vyplatí až na M+2. Hráč z Normal 141 jeho předčasné výroby litoval.",
       "z": "nechat"
      },
      {
       "o": "x_rg_bull",
       "n": "Vedle toho: Bull Ring do Mythic",
       "s": "v batohu Ancient Legendary a Legendary",
       "t": "Odpustí ti víc chyb v těžkých kapitolách. V Normal by vystřídal Celestial Band, v Infernu Dragon's Ring. Až po Warsignetu, ten nejspíš spotřebuje i Legendary kus.",
       "z": "mozna"
      }
     ]
    },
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
       "všechny, i Tornado v Epic a Perfect Epic; nízké kvality slučuj po třech",
       "Trident"
      ],
      [
       "Prsteny",
       "2 obyčejné PE (máš 1), 1 Legendary (máš Bull Ring) a 8 Epic (máš 2 Bull Ring)",
       "Warsignet; Bull Ring v Ancient Legendary nech na Mythic"
      ],
      [
       "Náramky",
       "2 PE a 8 Epic (zatím nemáš), 1 Legendary (máš 2)",
       "Warbracer i se záložním Celestial Bracer"
      ],
      [
       "Lockety",
       "Bulletproof Locket Legendary",
       "záložní sestava na těžké kapitoly"
      ],
      [
       "Zbroje",
       "2 PE (máš 3) a 6 Epic (máš 4)",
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
     "Weapon chce na další level 1 500 svitků, máš 1 252. U zbroje patří svitky na oltář.",
     "Prsteny a duchy už nelevelovat. Bracelet zvedni ze 100 na 104, svitky na něj nemají lepší využití.",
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
      ],
      [
       "doporuceni",
       "Co kdo doporučuje"
      ]
     ]
    }
   ],
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook, rady hráčů z karty Co kdo doporučuje a Astra. (?) = ověřit ve hře."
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
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook, rady hráčů z karty Co kdo doporučuje a Astra. (?) = ověřit ve hře.",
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
     "Chybí 3 stejné S Epic zbroje a 2 obyčejné Epic zbroje, čtyři už máš. Potřebné 2 obyčejné Perfect Epic zbroje máš taky.",
     "Třikrát: S Epic + 2 obyčejné Epic → S Perfect Epic.",
     "Dvakrát: 2 stejné S Perfect Epic + 1 obyčejná Perfect Epic → S Legendary.",
     "Nakonec 2 stejné S Legendary → Ancient Legendary."
    ],
    "Klíče kvůli zbroji neotvírej. Půjdou na ni až ty, které zbudou po první zbrani na Trident. Kdyby dřív padly tři Expedition Plate, postav ji z nich.",
    {
     "pozor": "S zbroje nerozebírej, neobětuj a nedávej do Refine. Flawless Divinite máš jeden a patří Tridentu, na zbroj bude potřeba další."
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
    "SS zbroj do kapitol radí i ARCHERO PLAY. Hotové Mythic +1 přidá odolnost podle rychlosti útoku, asi 2 až 5 %, proto s ním nespěchej.",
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
   "kratce": "Chybí ti jediná S zbraň: Expedition Fist, nebo Celestial Might. Druhou dá zavřená krabice. Skutečná brzda jsou obyčejné zbraně: po Tornadech z batohu jich chybí ještě 6 v Epic kvalitě a dvě dá Ball Shop, jednu hned a druhou po posledním hodu. Klíče proto v klidu počkají na Rebate.",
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
       "s": "chybí 6 Epic",
       "t": "3 libovolné a jedna trojice stejného názvu. Tornado v Epic i Perfect Epic už máš. Nejblíž je Stalker Staff, má 25 z 27. Dvě zbraně dá Ball Shop, pak zbudou 4.",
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
     "Do 30. 12. 17:00 Ball Shop: 2× náhodná Epic zbraň po 200 rukavicích. Máš 205, takže první hned.",
     "Quick Raid na Normal 87, po druhém dohrání Normal 94 a potom Normal 101. Jestli není lepší Inferno 11, ukáže zkouška v kartě Farmení.",
     "Shop → Chests → Wishes: na zbraně jde nastavit jen jeden kus. Dej tam Stalker Staff místo Laser Bat.",
     "Expedition v Normal: do konce, tedy do patra 1 560, ti zbývá pár pater. Hned potom to nech být.",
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
       "s": "236, s akcemi asi 266",
       "t": "S zbraň by jen ležela, dokud nemáš obyčejné zbraně. Klíče nepropadají. Otevírat je jen v akci na truhly radí i hráči na YouTube.",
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
       "s": "šance asi 75 %",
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
     "Žádnou obyčejnou zbraň, ani nízké kvality. Skládáš z nich Epic.",
     "Refine zbraně má lištu 50/50 a chce Perfect Epic zbraň. Tornado ani S kusy tam nedávej, patří Tridentu."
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
       "Age of Voyages",
       "v červnu 2026 tam stála Expedition Fist 18 000 mincí, jednou za sezonu; wiki další sezonu chystá",
       "přihlas se předem, může to být nejlevnější cesta (?)"
      ],
      [
       "Sea Adventure a letní výročí",
       "v roce 2026 v nich byly konkrétní S zbraně za měnu akce",
       "pojistka na léto 2027, opakování je odhad (?)"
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
       "2 Demon King Ring Epic, 6 obyčejných Epic prstenů, 1 obyčejný Perfect Epic (3 stejné Epic) a 2 500 rudy"
      ],
      [
       "Warplate Mythic +1",
       "odolnost podle rychlosti útoku, asi 2 až 5 %",
       "3 Demon King Warplate Epic, 2 obyčejné Epic zbroje a druhý Flawless Divinite"
      ],
      [
       "náramek Warbracer",
       "čtvrtý SS kus, útočný; vyplatí se až na M+2",
       "až úplně nakonec: bez Celestial Bracer přijdeš o 20 % odolnosti proti dotyku"
      ]
     ]
    },
    "Nejdřív prsten, náramek až po Warplate M+1. Dřív jsem psal, že na pořadí nezáleží, to už neplatí. Druhý Flawless Divinite přijde nejspíš až za pět měsíců: stojí 300 Void Fragment a máš jich 38.",
    {
     "pozor": "Předtím, než spojíš první S Mythic kusy, pošli mi snímek Medal → Equipment. Wiki píše o medaili za 7 Mythic S kusů (Damage to Mobs +2 %) a po kování by ti jich ubylo."
    },
    {
     "nadpis": "Co od něj čekat"
    },
    "Čínský hráč, který došel na Normal 141, ukázal při výměně kladiva za Trident Attack z 638 537 na 696 183, tedy asi o 9 %. Trident podle něj navíc unese dvakrát Multishot. V Hero Duel je kladivo pořád špička, Trident se tam podle wiki dorovná až na M+1.",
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
      ],
      [
       "doporuceni",
       "Co kdo doporučuje"
      ]
     ]
    }
   ],
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook, rady hráčů z karty Co kdo doporučuje a Astra. (?) = ověřit ve hře.",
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
   "kratce": "Přeskládáním kamenů a sloučením pěti dvojic Lv.6 zvedneš Ring 1 i Bracelet na stupeň 28, nic za to neplatíš. Ring 1 pak dá Attack Speed +20 % při plném HP. Než začneš slučovat, vyfoť všech devět kusů, sloučení nejde vrátit.",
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
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook, rady hráčů z karty Co kdo doporučuje a Astra. (?) = ověřit ve hře.",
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
   "kratce": "Dnešní sady nech, žádná nečeká na Swap. Toč jen k nejbližší odměně: 50× Power a 50× Courage. Stojí to 500 z 1 613 Runes a dá natrvalo Attack +60. Zbytek nech, až bude Rune na Lv.15 a pokusy budou dávat lepší hodnoty.",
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
     "Zbude 1 113 Runes. Nech si z nich i na denní úkol v Daily Quests."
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
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook, rady hráčů z karty Co kdo doporučuje a Astra. (?) = ověřit ve hře."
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
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook, rady hráčů z karty Co kdo doporučuje a Astra. (?) = ověřit ve hře.",
   "bloky": [
    {
     "nadpis": "Co si nasadit"
    },
    {
     "postava": {
      "stred": "postava_wukong",
      "popis": "Wukong ★4 v Golden Eyes Lv.39",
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
       "t": "Attack +120 všem hrdinům. Máš 1 344, chybí 1 656. Při deseti zápasech denně asi týden.",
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
   "kratce": "Všechny čtyři nasazené totemy jsou žluté na +4, víc teď udělat nejde. Popel (3 169) a obě krabice nech na pátou pozici, ta se otevře po Normal 100, místnost 40.",
   "plnaPozn": "Obě odpovědi jsou ze 13. 12. Zásoba popela, nasazené kusy a rady ke krabicím v nich už neplatí.",
   "obrazky": [
    {
     "obr": "s_totemy3",
     "popis": "Starší snímek z 21. 12. Dnes jsou všechny čtyři nasazené na +4. Dragon a Pet jsou zamčené.",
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
       "s": "+4",
       "t": "Tourmaline Stats 180 %, Front Damage Resistance a elite damage.",
       "z": "ok"
      },
      {
       "o": "tt_box",
       "n": "Dvě krabice",
       "s": "zavřené",
       "t": "Great Legendary Totem Choice Box: totem v nich má vždy 4 řádky. První na Dragon totem po N100-40, druhá na Pet totem po N120-20.",
       "z": "nechat"
      }
     ]
    },
    "Další krok je pátá pozice, ta se otevře po Normal 100-40. Tlačítko Reforge zatím nepoužívej.",
    {
     "nadpis": "Jaký kus vybrat z krabice"
    },
    [
     "Žlutý, se čtyřmi řádky a prvním řádkem v procentech základu (Hero Skin, Equipment Base, Relic Base), ne s pevným číslem. Stejně to má ARCHERO PLAY u Hero, Equipment i Relic totemu.",
     "Dragon totem: první řádek kratší cooldown magie, nebo Attack draků v procentech.",
     "Vedlejší řádky podle tabulky níž, nejlepší je All Damage."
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
     "Žluté totemy padají jen od N81, H76 a i26. U tebe tedy N87 v Quick Raidu a ručně N97 a výš.",
     "Reforge jde jen u žlutého na +4."
    ],
    {
     "odkaz": [
      [
       "doporuceni",
       "Co kdo doporučuje"
      ]
     ]
    }
   ],
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook, rady hráčů z karty Co kdo doporučuje a Astra. (?) = ověřit ve hře."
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
   "plnaPozn": "Celá odpověď je z 13. 12. (level 54). Dva Laser Bat Perfect Epic nech na Advance obou spiritů, na oltář nepatří.",
   "otazka": "Co dál s oltáři?",
   "kratce": "Equipment Altar je na 56 z 60. Bloodthirst Stone na další level už máš (391 z 350), chybí 55 svitků zbroje. Do té doby nedělej Refine zbroje. Hero Altar je na 60 a tam ho nech.",
   "obrazky": [
    {
     "obr": "s_equip_altar",
     "popis": "Starší snímek z 21. 12., dnes je level 56.",
     "kde": "Talent → Altar"
    },
    {
     "obr": "s_hero_altar",
     "popis": "Hero Altar 60/60, starší snímek. Bloodthirst Stone máš dnes 391.",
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
       "t": "Level 57: 350 Bloodthirst Stone (máš 391) a 400 svitků zbroje (máš 345). Dá +22 Attack a +108 HP.",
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
       "t": "Otevře se s 5 Radiant relikviemi na ★6, máš jednu. Bloodthirst Stone budeš potřebovat i tam.",
       "z": "cil"
      }
     ]
    },
    [
     "Na 60 chybí asi 1 009 Bloodthirst Stone (výpočet), potom ještě 800 svitků prstenů (máš 729, chybí 71) a 400 duchů (máš).",
     "Bloodthirst Stone dává Evil Dungeon, Hero kapitoly a Guard the Crystal.",
     "Nikdy neobětuj S kusy, zbraně, zbroje, náramky ani knihy. Nejlepší krmivo jsou spirity.",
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
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook, rady hráčů z karty Co kdo doporučuje a Astra. (?) = ověřit ve hře."
  },
  {
   "id": "hrdinove",
   "skupina": "Hrdina a pomocníci",
   "ikona": "x_g12",
   "nazev": "Hrdinové – jak dál",
   "znamka": "ted",
   "otazka": "Koho vylepšit a jak pokračovat, aby to dalo co nejvíc Wukongovi?",
   "kratce": "Úlomky S hrdinů dávej dál Wukongovi, do Hero Assist Lv.30 mu chybí 25 a k tomu 12 fialových Trialstone. Hned potom odemkni Athenu: hrát za ni nebudeš, ale na Lv.60 dá všem hrdinům Attack +8 %. Teprve potom Wukong na Lv.40. King Arthur teď ne. Krabice s úlomky zatím neotevírej.",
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
       "s": "35/60 úlomků · 38/50 fialových Trialstone",
       "t": "Attack +85, HP +340 a po zásahu na chvíli Attack +20 % a Dodge +10 %. Trialstone kup po 28. 12. v Soulstone Shopu, první pětici máš z čeho.",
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
       "proto je dalším cílem Athena (Attack +8 %) a potom Dragon Girl (Attack +260)"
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
       "Leden",
       "Wukong Hero Assist Lv.30",
       "25 úlomků a 12 fialových Trialstone (máš 35/60 a 38/50)",
       "Attack +85, po zásahu vyšší Attack a Dodge"
      ],
      [
       "Hned potom",
       "Athena odemknout a na Lv.60",
       "41 úlomků (máš 19/60), potom asi 1,6 mil. zlata a 2 120 Sapphire (?)",
       "všem Attack +8 %, na Lv.120 ještě Max HP +10 %"
      ],
      [
       "Potom",
       "Wukong Hero Assist Lv.40",
       "asi 90 úlomků a 100 fialových Trialstone (?)",
       "všem Damage to Bosses +15 %"
      ],
      [
       "Vedle toho",
       "Dragon Girl Hero Assist Lv.20",
       "39 úlomků a 20 fialových Trialstone (dnešních 38 vezme Wukong)",
       "všem Attack +260"
      ],
      [
       "Průběžně",
       "Shari Hero Assist Lv.40",
       "13 úlomků a 67 zelených Trialstone (máš 107/120 a 33/100)",
       "všem Damage to normal enemies +5 %"
      ],
      [
       "Dlouhodobě",
       "Onir ★7",
       "134 úlomků (máš 266/400)",
       "všem Projectile Resistance +10 %"
      ],
      [
       "Nakonec",
       "Wukong ★5",
       "85 úlomků (máš 35/120)",
       "podle wiki sama tahle hvězda skoro nic, otevře jen další skilly"
      ]
     ]
    },
    [
     "Fialové Trialstone (Eternal) kup po 28. 12. 17:00 v Soulstone Shopu: 5 za 160, až 15 kusů za 480 Soulstones. Máš jich 298, takže první pětici hned. Na druhou stačí nasbírat 22, na všech 15 ještě 182.",
     "Taize ani Elaine fialové Trialstone teď nedávej, na Lv.10 pomůžou jen samy sobě.",
     "Luxury krabici a 12 oranžových nech pro Dragon Girl.",
     "3 fialové krabice (1 Elite, 2 Choice) nech pro Shari na Lv.40, Dragon Girl v nich není.",
     "Krabice s úlomky S hrdinů: ber z nich Wukonga, dokud nemá 60. Potom se podívej, jestli nabízejí i Athenu."
    ],
    {
     "nadpis": "Všichni tvoji hrdinové"
    },
    {
     "karty": [
      {
       "o": "h_wukong",
       "n": "Wukong ★4",
       "s": "Lv.110 · 35/120",
       "t": "Úlomky na Hero Assist Lv.30, potom Lv.40. ★5 až nakonec.",
       "z": "cil"
      },
      {
       "o": "h_zeus",
       "n": "Zeus ★2",
       "s": "Lv.108 · 12/50",
       "t": "Další úlomky nepotřebuje, i ARCHERO PLAY ho dává na konec. Další level stojí miliony zlata.",
       "z": "nechat"
      },
      {
       "o": "x_h_onir",
       "n": "Onir ★6",
       "s": "Lv.80 · 266/400",
       "t": "★7 dá všem Projectile Resistance +10 %.",
       "z": "cil"
      },
      {
       "o": "h_phoren",
       "n": "Phoren ★5",
       "s": "Lv.60 · 98/250",
       "t": "Outfit máš. Hrdina pro záložní sestavu na odolnost, viz Kam se zkusit dostat."
      },
      {
       "o": "h_urasil",
       "n": "Urasil ★5",
       "s": "Lv.60 · 10/250",
       "t": "★5 hotová, dál nespěchá.",
       "z": "nechat"
      },
      {
       "o": "h_helix",
       "n": "Helix ★5",
       "s": "Lv.90 · 48/250",
       "t": "★5 hotová, dál nespěchá.",
       "z": "nechat"
      },
      {
       "o": "h_meowgik",
       "n": "Meowgik ★5",
       "s": "Lv.90 · 22/250",
       "t": "★5 hotová, dál nespěchá.",
       "z": "nechat"
      },
      {
       "o": "h_ayana",
       "n": "Ayana ★5",
       "s": "Lv.90 · 77/250",
       "t": "★5 hotová, dál nespěchá.",
       "z": "nechat"
      },
      {
       "o": "h_taranis",
       "n": "Taranis ★4",
       "s": "Lv.60 · 137/150",
       "t": "Farmení a Hero Defense. Na ★5 chybí 13 úlomků."
      },
      {
       "o": "h_shari",
       "n": "Shari ★4",
       "s": "Lv.90 · 107/150",
       "t": "Pomocnice Wukonga. Do Hero Assist Lv.40 chybí 13 úlomků.",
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
       "s": "Lv.74 · 1/80",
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
       "s": "Lv.60 · 44/80",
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
       "s": "Lv.60 · 21/80",
       "t": "Druhý nejlepší v Hero Defense."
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
       "s": "Lv.60 · 10/80",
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
       "s": "Lv.80 · 16/80",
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
       "s": "Lv.60 · 1/80",
       "t": "Hero Assist Lv.20 až po Wukongovi, chybí 39 úlomků.",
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
       "s": "Lv.60 · 14/40",
       "t": "Bonus Attack +60 už máš.",
       "z": "ok"
      },
      {
       "o": "h_gugu",
       "n": "Gugu ★2",
       "s": "Lv.80 · 9/40",
       "t": "Dlouhodobý cíl pro Hero Assist.",
       "z": "cil"
      },
      {
       "o": "h_blazo",
       "n": "Blazo ★1",
       "s": "Lv.80 · 17/20",
       "t": "★2 dá Damage to Ground Units +80 všem, chybí 3. Krabice na něj nedávej.",
       "z": "cil"
      },
      {
       "o": "h_stella",
       "n": "Stella ★0",
       "s": "Lv.60 · 5/10",
       "t": "Lv.60 hotový. ★2 dá všem Rear Damage Resistance +3 %.",
       "z": "ok"
      }
     ]
    },
    "Zatím zamčení: Athena 19 z 60 a King Arthur 13 z 60. Athena je další cíl hned po Wukongovi, Arthur až dlouho po ní. Proč, je v kartě Athena a King Arthur.",
    {
     "odkaz": [
      [
       "athena",
       "Athena a King Arthur"
      ],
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
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook, rady hráčů z karty Co kdo doporučuje a Astra. (?) = ověřit ve hře.",
   "plna": [
    "hrdinove21",
    "co_hrdinove",
    "hrdinove"
   ],
   "plnaPozn": "První text je z 21. 12., další dva jsou starší. Neplatí z nich pořadí hrdinů ani rady, komu dát krabice s úlomky: teď jsou pro Dragon Girl a Shari."
  },
  {
   "id": "athena",
   "skupina": "Hrdina a pomocníci",
   "ikona": "hdf_athena",
   "nazev": "Athena a King Arthur",
   "znamka": "cil",
   "otazka": "Dávat úlomky Atheně nebo King Arthurovi?",
   "kratce": "Teď ne, úlomky na výběr dávej dál Wukongovi, chybí mu 25 do Hero Assist Lv.30. Hned potom je na řadě Athena, chybí jí 41 do odemčení a všem hrdinům přidá Attack. King Arthur (chybí 47) až dlouho po ní.",
   "obrazky": [
    {
     "obr": "s_arthur_athena",
     "popis": "Oba jsou zamčení, odemknou se za 60 úlomků.",
     "kde": "Hero → dolů na konec seznamu"
    }
   ],
   "bloky": [
    {
     "karty": [
      {
       "o": "h_wukong",
       "n": "1. Wukong",
       "s": "35 z 60 na Hero Assist Lv.30",
       "t": "Nejrychlejší síla a je to hrdina, se kterým hraješ. Chce i 12 fialových Trialstone.",
       "z": "ted"
      },
      {
       "o": "hdf_athena",
       "n": "2. Athena",
       "s": "19/60, chybí 41",
       "t": "Odemknout a zvednout na Lv.60. Hrát s ní nemusíš.",
       "z": "cil"
      },
      {
       "o": "h_wukong",
       "n": "3. Wukong na Assist Lv.40",
       "s": "dalších asi 90 úlomků a 100 Trialstone",
       "t": "Až po Atheně.",
       "z": "cil"
      },
      {
       "o": "h_arthur",
       "n": "4. King Arthur",
       "s": "13/60, chybí 47",
       "t": "Dva úlomky může dát Magic Tile. Jinak ho neřeš.",
       "z": "nechat"
      }
     ]
    },
    {
     "nadpis": "Co dají všem hrdinům"
    },
    {
     "tab": [
      [
       "Kdy",
       "Athena",
       "King Arthur"
      ],
      [
       "Lv.60",
       "Attack +8 %",
       "Max HP +8 %"
      ],
      [
       "Lv.120",
       "Max HP +10 %",
       "Attack +10 %"
      ],
      [
       "★2",
       "Attack +8 %",
       "Max HP +8 %"
      ]
     ]
    },
    "U tebe by Attack +8 % mohl dát asi 5 000 (?). Je to úměra podle hráče, kterému Athena nad Lv.120 přidala asi 25 000. Přesné číslo ukáže až hra.",
    {
     "nadpis": "Kolik stojí Athena na Lv.60"
    },
    [
     "60 úlomků, máš 19.",
     "Asi 1,6 mil. zlata a 2 120 Sapphire (?). Obojí máš.",
     "Úlomky ber z eventů. Než otevřeš krabici S hrdinů, podívej se, jestli Athenu nabízí, nikde jsem to nedohledal."
    ],
    {
     "pozor": "Balíček Athena ×15 za 20 000 gemů nekupuj. Do odemčení by ti stejně chybělo 26 úlomků."
    },
    {
     "nadpis": "Co o ní říkají ostatní"
    },
    {
     "nazory": [
      {
       "kdo": "archero.wiki, 24. 12. 2026",
       "text": "Je silná hned po odemčení, ale jen zblízka. Skutečný skok přijde na ★4.",
       "url": "https://archero.wiki/ja/%E5%9F%BA%E6%9C%AC/%E3%83%92%E3%83%BC%E3%83%AD%E3%83%BC/%E3%82%A2%E3%83%86%E3%83%8A"
      },
      {
       "kdo": "ARCHERO PLAY, 8. 8. 2026",
       "text": "Radí Athenu odemknout a zvednout přes Lv.120. Jemu to přidalo asi 25 000 Attack při účtu kolem 1,5 mil.",
       "url": "https://www.youtube.com/watch?v=Y9UVdv-esto"
      },
      {
       "kdo": "ARCHERO PLAY, 19. 7. 2026",
       "text": "Opačný názor: úlomky dávat Atheně a Arthurovi, Wukong už není moc aktuální. Jeho účet má ale Attack přes 1,5 mil. a hraje za Arthura.",
       "url": "https://www.youtube.com/watch?v=JxevC6uSpOA"
      },
      {
       "kdo": "Hiroku, 1. 9. 2026",
       "text": "V měření vyšla Athena ★6 před Arthurem ★6, Wukongem a Zeusem. Hvězdy ale nebyly stejné, takže to není čisté srovnání.",
       "url": "https://www.youtube.com/watch?v=-cTMaoLjtus"
      },
      {
       "kdo": "archero.wiki, 24. 12. 2026",
       "text": "King Arthur na nízkých hvězdách poslouží jen jako bonus.",
       "url": "https://archero.wiki/ja/%E5%9F%BA%E6%9C%AC/%E3%83%92%E3%83%BC%E3%83%AD%E3%83%BC/%E3%82%A2%E3%83%BC%E3%82%B5%E3%83%BC%E7%8E%8B"
      }
     ]
    },
    "Pořadí Wukong Assist 30 → Athena → Wukong Assist 40 je moje a Astra s ním souhlasí: Athena stojí 41 úlomků proti asi 90 a bonus dostane i Wukong. Assist 40 dá +15 % proti bossům. Dřív jsem psal, že k Atheně cesta nevede, to byla chyba.",
    {
     "odkaz": [
      [
       "hrdinove",
       "Hrdinové"
      ],
      [
       "doporuceni",
       "Co kdo doporučuje"
      ],
      [
       "magictile",
       "Magic Tile"
      ]
     ]
    }
   ],
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook, rady hráčů z karty Co kdo doporučuje a Astra. (?) = ověřit ve hře."
  },
  {
   "id": "mazlicci",
   "skupina": "Hrdina a pomocníci",
   "ikona": "x_g36",
   "nazev": "Mazlíčci",
   "znamka": "ted",
   "otazka": "Které mazlíčky nasadit a do koho dát Pet Snack a Core?",
   "kratce": "Cíl je dnešní trojice Capy, Unicorn a Penguin až do Mythic. Teď zvedni Penguina na Lv.80 a v Pet Shopu kup 4× Verdafrost Bear, vyjde na další hvězdu. Pet truhly nech na Pet Chest Carnival a Core nedávej nikomu jinému.",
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
       "s": "600 z 6 474 Pet Snack · 500 000 zlata",
       "t": "All Heroes Damage to Mobs +5 %. Dalších 1 000 Pet Snack denně dá Pirate Ship za 200.",
       "z": "ted"
      },
      {
       "o": "p_cat",
       "n": "Nightstar Cat: Evolution ne",
       "s": "stojí 4 Core",
       "t": "Dá jen All Pet Attack +1 %. Astra ji zvedla, já s notebookem ne: Core brzdí celou trojici, máš jich 16 a do Legendary chybí asi 115.",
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
       "o": "p_bear",
       "n": "Pet Shop: 4× Verdafrost Bear",
       "s": "160 z 219 mincí · do 27. 12. 17:00",
       "t": "Bude 31/30, potom hvězda: Attack +67 a HP +342. Core by chtít neměla (?). Kdyby chtěla i jediné, nech hvězdu být, Core patří Penguinovi, Capy a Unicornovi.",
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
       "t": "Na modrou hvězdu chce 10 Core a chybí mu 5 úlomků. ARCHERO PLAY ho má za nejslabšího z SS, sám ho ale nemá. My ho necháváme kvůli meči a bonusům pro všechny.",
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
       "t": "Hvězda z Pet Shopu, chybí 7 úlomků.",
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
       "s": "Lv.40",
       "t": "Hvězda s Pyromaniac hotová. Dál nic.",
       "z": "ok"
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
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook, rady hráčů z karty Co kdo doporučuje a Astra. (?) = ověřit ve hře."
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
   "kratce": "Shadex (Ancient Legendary) i Magmar (Perfect Epic) jsou hotoví, teď nic nespojuj. Další je Swordian, chybí mu 2 S sochy v Epic a pak jde rovnou na Legendary. Sochy Mistarion a Viridax nech ležet na SS draka. Dragon klíčů máš 106, další zvýšená šance je odhadem polovina února až začátek dubna.",
   "obrazky": [
    {
     "obr": "s_drak",
     "popis": "Starší snímek z 21. 12. Dnes je Magmar Perfect Epic Lv.50, Shadex Ancient Legendary Lv.76 a Necrogon Perfect Epic Lv.57.",
     "kde": "Equipment → Dragon Magic"
    },
    {
     "obr": "s_promote",
     "popis": "Promote, starší snímek. Tečka jen říká, že spojení jde, ne že je dobré.",
     "kde": "Dragon Magic → Promote"
    }
   ],
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook, rady hráčů z karty Co kdo doporučuje a Astra. (?) = ověřit ve hře.",
   "bloky": [
    {
     "nadpis": "Kam to celé míří"
    },
    {
     "karty": [
      {
       "o": "x_dr_shadex",
       "n": "Shadex Ancient Legendary",
       "s": "hotovo · Lv.76 · magie 8/7/7",
       "t": "Na 10 až 12 sekund ti skoro nevadí dotyk bosse a máš i Crit Chance navíc. V pozdních kapitolách část dotykového poškození projde.",
       "z": "ok"
      },
      {
       "o": "x_dr_swordian",
       "n": "Swordian na Legendary",
       "s": "chybí 2 S sochy v Epic",
       "t": "Dá nejvíc poškození do bosse. Spotřebuje Geogona i nasazeného Necrogona, kameny z nich se ale vrátí.",
       "z": "cil"
      },
      {
       "o": "x_dr_voideon",
       "n": "SS drak na Legendary",
       "s": "Voideon, nebo Thunderfrost Wings · na rok i déle",
       "t": "ARCHERO PLAY radí Thunderfrost Wings, náš výpočet Voideona. Vezmi toho, který padne dřív a víckrát. Do té doby slouží Magmar.",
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
       "n": "Shadex na Lv.77",
       "s": "chybí 10 Defense Magestone",
       "t": "Dá je Random Magestone z Ball Shopu (100 za 20 rukavic) nebo Honor Shopu, druh kamene je ale náhodný.",
       "z": "ted"
      },
      {
       "o": "x_dr_swordian",
       "n": "Swordian na Perfect Epic",
       "s": "chybí 2 S sochy v Epic",
       "t": "Jednu dá 15 dalších S Sourcestone (máš 45 z 60), druhou čtvrtý Swordian Rare (máš 3).",
       "z": "cil"
      },
      {
       "o": "x_dr_swordian",
       "n": "Hned potom Swordian na Legendary",
       "s": "padne Geogon a Necrogon Perfect Epic",
       "t": "Oba už čekají. Místo Necrogona pak nastoupí Swordian.",
       "z": "cil"
      },
      {
       "o": "x_dr_magmar",
       "n": "Magmar: Magma Might na Lv.6",
       "s": "chybí 12 Splendid Dragonite",
       "t": "Skill je na Lv.5. Splendid Dragonite přijde časem, nekupuj ho.",
       "z": "cil"
      },
      {
       "o": "x_key_dragon",
       "n": "106 Dragon klíčů",
       "s": "na příští zvýšenou šanci",
       "t": "Jistý drak ze zvýšené šance je za 179 otevření, jistá Epic socha za 19. Z passů do 4. 1. přibude asi 30.",
       "z": "nechat"
      }
     ]
    },
    {
     "nadpis": "Co máš v batohu a co s tím"
    },
    {
     "tab": [
      [
       "Socha",
       "Co s ní"
      ],
      [
       "Mistarion a Viridax, SS Epic",
       "nech oba. Každý chce na Perfect Epic toho druhého a ještě 2 S sochy, a ty patří Swordianovi"
      ],
      [
       "Swordian, S Epic a 3× Rare",
       "nech všechny, i modré"
      ],
      [
       "Geogon, S Perfect Epic",
       "nech, padne do Swordiana na Legendary"
      ],
      [
       "Necrogon 2× a Geogon 1×, Rare",
       "nech; čtyři stejné dají další S Epic"
      ],
      [
       "Shadex Epic a 2× Great",
       "nech na další stupně"
      ],
      [
       "pět zlatých A soch (Dominus, Jadeon, Glacion, Stormra, Infernox)",
       "svítí u nich tečka a povýšit jdou, ale nemá to užitek. Stormra slouží v Expedition"
      ],
      [
       "ostatní A sochy",
       "spojuj jen stejné se stejnými"
      ],
      [
       "kdyby padl Voideon, Thunderfrost Wings, Starrite nebo Magmar",
       "nech každého, je to základ nebo materiál na SS draka"
      ]
     ]
    },
    {
     "pozor": "SS sochy ani S sochy v Epic teď nikam nedávej, i když to hra nabídne. Tlačítko Max Upgrade nepoužívej."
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
         "s": "SS · teď žádný",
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
       "Shadex, Magmar, Necrogon",
       "Shadex, Swordian a SS drak"
      ],
      [
       "Inferno",
       "Shadex, Magmar, Necrogon nebo Mistarion (?)",
       "Shadex, Mistarion a SS drak"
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
     "nadpis": "Tip do boje"
    },
    "Hráč z Normal 141 nasadí Shadexe a hned po něm kamenného draka, který ho kryje, když Shadex doběhne. U tebe to může dělat Geogon z batohu. Zkus to na těžkém bossovi v N98 až N100, zdarma.",
    {
     "nadpis": "Proč jsem ti dřív radil jinak"
    },
    [
     "Shadex: na Perfect Epic byl slabý, proto měl na chvíli do batohu. Od Legendary už zůstane. Rozebrat ho nesmíš nikdy.",
     "Geogon: držel jen jako štít, než bude Shadex. Úplně nakonec skončí ve Swordianovi.",
     "Voideon: ze 101 truhel otevřených od 21. 12. nepadl. Fialový drak s tmavými rohy a znakem vah byl Starrite a ten nejspíš skončil v Magmarovi.",
     "Klíče: radil jsem čekat na zvýšenou šanci na Magmara nebo Voideona. Voideon v ní byl naposledy v květnu 2023 a Magmar v prosinci 2023, takže to byla špatná rada."
    ],
    {
     "nadpis": "Kolik truhel to ještě stojí"
    },
    "Swordian Legendary vyjde polovině hráčů do 285 truhel a Voideon až kolem 460, počítáno od začátku i se 101, které už máš otevřené. Je to výpočet ze šancí v datech hry, ne slib. Proto je to cíl na dlouho a klíče otevírej jen při zvýšené šanci.",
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
      ],
      [
       "doporuceni",
       "Co kdo doporučuje"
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
   "kratce": "Bouncy Wall je na ★3 hotová. Teď Oracle Chapter: máš jich 42 a 100 přidá každý balíček za 700 v Pirate Ship, takže zvedni Pain Suppression a potom Frost Strike. Winged Breath jen do Nocturne Wings. Vision Stone zatím nepoužívej, sbírej tři na Infinite Swordlight.",
   "obrazky": [
    {
     "obr": "s_kridla",
     "popis": "Starší snímek z 21. 12., dnes Lv.72.",
     "kde": "Equipment → Wings"
    },
    {
     "obr": "s_sigil",
     "popis": "Strom Faith, starší snímek. Dnes level 36, 1 185/1 650.",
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
     "nadpis": "Relikvie: zbývá 702 Starlight Stone"
    },
    {
     "tab": [
      [
       "Krok",
       "Teď",
       "Co dá"
      ],
      [
       "Challenger Headband",
       "+24, hotovo",
       "Attack"
      ],
      [
       "1. Pirate's Shank na +17",
       "+15",
       "Damage to Mobs"
      ],
      [
       "2. Spirit Bait Pouch na +12",
       "+7 · asi 390 kamenů",
       "Attack, Projectile Resistance"
      ],
      [
       "3. Talon Pendant na +12",
       "+7 · asi 390 kamenů",
       "Attack, poškození létajících"
      ],
      [
       "4. Dragon Eye na +12",
       "+7 · asi 390 kamenů",
       "Attack, poškození střelců"
      ]
     ]
    },
    "Kameny stačí asi na první dva kroky. Přesnou cenu ukáže okno (Talent → Relic → Enhance). Levely jsi odložil na později a nic tím neztrácíš.",
    {
     "tab": [
      [
       "Další relikvie",
       "Máš",
       "Jak na ni"
      ],
      [
       "náhodná Holy",
       "38 z 60 Sourcestone",
       "Golden Bell Shop do 2. 1.: 4 nákupy za 40 zvonků přidají 24, dohromady 62"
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
       "Pirate Ship za 700, jen když ji fialová krabice nabízí; Attack +1,8 %"
      ]
     ]
    },
    [
     "Relic klíče (37, s Pirate Ship 43) nech na Relic Chest Rebate.",
     "Goldwish Cudgel dál nežeň, pečeť chce nejspíš Wukonga ★7 (?)."
    ],
    {
     "nadpis": "Sigily"
    },
    {
     "karty": [
      {
       "o": "x_oracle",
       "n": "Pain Suppression, potom Frost Strike",
       "s": "30 a 30 Oracle Chapter, máš 42",
       "t": "Oba na druhý měsíček. Zbytek knih šetři na Legendary sigily, tam stojí hvězda jen 15.",
       "z": "ted"
      },
      {
       "o": "sk_bouncy",
       "n": "Bouncy Wall ★3",
       "s": "hotovo",
       "t": "Damage to Mobs +150 a HP +140.",
       "z": "ok"
      },
      {
       "o": "x_vision",
       "n": "Vision Stone: zatím nepoužívat",
       "s": "máš 1, druhý dá 300. hod v Lucky Ball",
       "t": "Sbírej je na Infinite Swordlight. Chybí k němu tři sigily (Toxic, Bolt a Blazing Strike), každý za jeden kámen. Povyš je, až budeš mít tři kameny a 30 úlomků Blazing Strike. Astra a notebook dřív radili Toxic Strike hned, demi z archero.wiki radí držet. Vrátit se to nedá.",
       "z": "nechat"
      },
      {
       "o": "x_g36",
       "n": "Toxic Star: podívat se na cenu",
       "s": "62 úlomků · svítí",
       "t": "Když karta nechce Vision Stone, povyš ho.",
       "z": "mozna"
      }
     ]
    },
    [
     "V Golden Bell Shopu je Vision Stone už vykoupený. Oracle Chapter tam ber až úplně nakonec.",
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
       "s": "Lv.72/120 · ★0",
       "t": "Všechno Winged Breath sem. Další level stojí asi 875 a máš 56. Velký bonus je Lv.90 (Attack +300).",
       "z": "cil"
      },
      {
       "o": "w_winter",
       "n": "Winter Wings · S",
       "s": "★1 · 12 úlomků",
       "t": "Zkus Star Up, naposledy stačilo 7 úlomků (?). Nelevluj, v Support slotu jsou správně.",
       "z": "ted"
      },
      {
       "o": "x_g15",
       "n": "Judgment Wings · SS",
       "s": "12/80",
       "t": "Dalších 5 úlomků dá konec Inferna 12. ARCHERO PLAY dává na konec hry spíš Phoenix Wings, z těch ale nemáš ani úlomek.",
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
      ],
      [
       "doporuceni",
       "Co kdo doporučuje"
      ]
     ]
    }
   ],
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook, rady hráčů z karty Co kdo doporučuje a Astra. (?) = ověřit ve hře.",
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
   "plnaPozn": "První text je z 21. 12., druhý z 9. 12. Počty kuponů v nich neplatí, dnes máš 98 fialových, 23 zlatých a 9 červených (Dazzling).",
   "otazka": "Které outfity a skiny kupovat, co levelovat a kde šetřit?",
   "kratce": "Kup jediný outfit: Urasil – Royal Knight za 55 fialových (Max HP +150 všem). Dazzling (červené) šetři na Golden Eyes Lv.40, chybí jich 13. Podívej se na skiny zbraní, Weapon Modstone na ně máš 3 085.",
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
       "s": "55 z 98 fialových (Exquisite)",
       "t": "Max HP +150 všem hrdinům.",
       "z": "ted"
      },
      {
       "o": "x_modstone",
       "n": "Skiny zbraní",
       "s": "3 085 Weapon Modstone",
       "t": "Equipment → zbraň → tričko. Za 2 850 mají jít čtyři skiny s Attack dohromady +660, i když tu zbraň nenosíš (?). Když hra ukáže cenu v gemech, nekupuj.",
       "z": "ted"
      },
      {
       "o": "x_kupon_dazzling",
       "n": "Golden Eyes Lv.39 → 40",
       "s": "chce 22 Dazzling, máš 9 · 380 000 zlata",
       "t": "Front Damage Resistance +2 % všem hrdinům. Včera jsem level špatně přečetl jako 29. Clan Shop prodává 1 týdně za 3 000 bodů, tenhle kup do 27. 12. 17:00.",
       "z": "cil"
      }
     ]
    },
    {
     "nadpis": "Kde šetřit"
    },
    [
     "Zlaté kupony (23) dej za nový outfit, ne do levelů. Šetři na Rolla – Ice Empress za 70, chybí 47 (Attack +100 všem). Dva kup po 2 sobech v Ball Shopu po posledním hodu, do 30. 12.",
     "Outfit Essence máš 5 132, levely brzdí kupony. Nekupuj ji.",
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
       "3 000 Honor (máš 1 344)",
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
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook, rady hráčů z karty Co kdo doporučuje a Astra. (?) = ověřit ve hře."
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
   "kratce": "Do druhého slotu patří Die of Destiny, chybí jí 9 úlomků. Stardust Scepter nech nasazený, na ★1 mu chybí 22. Raidara's Empyrium Power nekupuj, většina úlomků by ležela ladem.",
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
       "s": "★0 · 8/30",
       "t": "★1 přidá Attack +160 a HP +800. Pět úlomků je každý týden v Clan Shopu za 5 000 bodů a pět může dát Magic Tile. Attack +2 % platí jen pro všechna Empyria, ne pro celý účet.",
       "z": "cil"
      },
      {
       "o": "e_die",
       "n": "Die of Destiny · S",
       "s": "51/60",
       "t": "Do druhého slotu. Kostka skáče mezi nepřáteli. Chybí 9 úlomků: 2 může dát Magic Tile, zbytek Empyrium Trial a eventové obchody.",
       "z": "cil"
      },
      {
       "o": "e_lamp",
       "n": "Evernight Lamp · SS",
       "s": "2/90",
       "t": "Nejlepší ze všech a s Die of Destiny je to i cíl podle hráčů. Je ale na dlouho, úlomky za gemy nekupuj.",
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
     "Die of Destiny odemkneš za 60 úlomků. Na ★1 pak bude chtít další úlomky, asi 5 000 Glittersand a 6,6 mil. zlata (?). Glittersand máš 8 426, zbytek drž.",
     "Stardust Scepter na ★2 přidá Damage to Bosses +5 %.",
     "Náhodný úlomek za 5 000 bodů v Clan Shopu je třídy SS, tedy jen na Evernight Lamp nebo Radiant Globe. Na Die of Destiny nepomůže, ber ho, až když ti body zbydou."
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
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook, rady hráčů z karty Co kdo doporučuje a Astra. (?) = ověřit ve hře.",
   "plnaPozn": "Celá odpověď je z 13. 12. Počty úlomků v ní už neplatí, pořadí ano."
  },
  {
   "id": "cenik",
   "skupina": "Nákupy a klíče",
   "ikona": "x_zlato",
   "nazev": "Co kolik stojí – ceník upgradů",
   "znamka": "ted",
   "otazka": "Co jde vylepšit hned, kolik to stojí a co mi na zbytek chybí?",
   "kratce": "Hned a levně: Bracelet na Lv.104, Penguin King na Lv.80, Power na 900 a Courage na 800. Dohromady asi 6 mil. zlata, s Unicornem na Lv.90 asi 7 mil. Rezerva 45 mil. na level 111 zůstane.",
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
       "s": "asi 5 600 ze 7 048 svitků · asi 5 mil. zlata",
       "t": "Základní Attack +104, k tomu se přičítají procenta. Svitky na nic lepšího nečekají. Kdyby na poslední level nevyšly, skonči na 103. Až budeš jednou kovat Warbracer, Downgrade za 500 gemů je vrátí.",
       "z": "ted"
      },
      {
       "o": "p_penguin",
       "n": "Polar Penguin King Lv.79 → 80",
       "s": "600 z 6 474 Pet Snack · 500 000 zlata",
       "t": "Všem hrdinům Damage to Mobs +5 %.",
       "z": "ted"
      },
      {
       "o": "r_power",
       "n": "Power 850 → 900",
       "s": "250 z 1 613 Runes · 250 000 zlata",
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
       "t": "Přeskládat drahokamy a pět dvojic Lv.6 sloučit na Lv.7, to nejde vrátit. Nejdřív všechno vyfoť.",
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
       "Verdafrost Bear, další hvězda",
       "23/30",
       "4 nákupy v Pet Shopu za 160 mincí (máš 219)",
       "Attack +67, HP +342"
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
       "Pain Suppression a Frost Strike",
       "42/60",
       "18 Oracle Chapter, 100 dá Pirate Ship za 700",
       "druhý měsíček obou"
      ],
      [
       "Blazo ★2",
       "17/20",
       "3 úlomky a 30 000 zlata",
       "všem Damage to Ground +80"
      ],
      [
       "Melinda ★3",
       "35/40",
       "5 úlomků a 50 000 zlata",
       "vlastní skill a strop Hero Assist 39 místo 19"
      ],
      [
       "Stella ★1",
       "5/10",
       "5 úlomků a 10 000 zlata",
       "bonus k Patrol (?)"
      ],
      [
       "Nocturne Wings Lv.73",
       "56/875",
       "asi 819 Winged Breath a 1,3 mil. zlata",
       "HP a Attack"
      ],
      [
       "Equipment Altar 57",
       "391/350 kamenů, 345/400 svitků",
       "55 svitků zbroje",
       "+22 Attack, +108 HP"
      ],
      [
       "Shadex Lv.77",
       "790/800",
       "10 Defense Magestone a 1,35 mil. zlata",
       "odolnost a HP"
      ],
      [
       "Die of Destiny",
       "51/60",
       "9 úlomků",
       "druhý slot Empyria"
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
       "level, vyjde 31. 12. až 4. 1."
      ],
      [
       "Level 111: Wukong na Lv.111",
       "500 Sapphire a 3,2 mil. zlata",
       "level"
      ],
      [
       "Wukong v Hero Assist Lv.30",
       "60 úlomků, 50 fialových Trialstone, 60 000 zlata",
       "25 úlomků a 12 Trialstone"
      ],
      [
       "Athena na Lv.60",
       "60 úlomků, asi 1,6 mil. zlata a 2 120 Sapphire (?)",
       "41 úlomků, jde po Wukongovi"
      ],
      [
       "Dragon Girl v Hero Assist Lv.20",
       "40 úlomků, 20 fialových Trialstone",
       "39 úlomků (Trialstone máš 38, přednost má Wukong)"
      ],
      [
       "Trident",
       "2 S zbraně, obyčejné zbraně, 2 500 Soulsmith Essence",
       "1 S zbraň, 6 Epic zbraní, 786 Essence"
      ],
      [
       "Zbraň Lv.104",
       "1 500 svitků a 1,4 mil. zlata",
       "248 svitků"
      ],
      [
       "Stardust Scepter ★1",
       "30 úlomků",
       "22 úlomků"
      ],
      [
       "Taranis ★5",
       "150 úlomků a 200 000 zlata",
       "13 úlomků"
      ],
      [
       "Wukong ★5",
       "120 úlomků a 300 000 zlata",
       "85 úlomků"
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
       "s": "729 svitků, na level nestačí",
       "t": "Svitky na prsten nech, až půjde levelovat Celestial Band.",
       "z": "nechat"
      },
      {
       "o": "i_talisman",
       "n": "Locket Lv.105 → 106",
       "s": "asi 1 700 svitků, máš 284",
       "t": "Po Refine zbylo málo, počká.",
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
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki a Archero Wiki by DQ (data hry 8.5.0). (?) = ověřit ve hře. Ceny jednotlivých levelů výbavy jsou dopočítané ze součtu za deset levelů, přesnou ukáže okno kusu."
  },
  {
   "id": "ship",
   "skupina": "Nákupy a klíče",
   "ikona": "s_ship_ik",
   "nazev": "Pirate Ship",
   "znamka": "ted",
   "otazka": "Pirate Ship: co koupit a co ne?",
   "kratce": "Do neděle ještě dvakrát balíček za 200 a dvakrát za 700 Stellarite. První za 700 kup do soboty 17:00, jinak denní nákup propadne. Ostatní nech být. Z 5 750 ti po lodi zbude 3 950 a dalších 800 dají Login Rewards. Loď odpluje v neděli 27. 12. v 17:00.",
   "zdroj": "Zdroj: tvoje snímky 24. 12. a video 25. 12. 2026, obsah krabic podle Archero Wiki by DQ (data hry 8.5.0), kontrola Astra a Gemini Notebook. (?) = ověřit ve hře.",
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
       "s": "ještě 2× do neděle = 400 Stellarite",
       "t": "500 gemů, 3 Relic klíče, 1 000 Pet Snack a 300 000 zlata. Relic klíčů pak budeš mít 43 na Rebate.",
       "z": "ano"
      },
      {
       "o": "x_key_prisma",
       "n": "Za 700, dvakrát",
       "s": "do soboty a do neděle 17:00 = 1 400 Stellarite",
       "t": "10 Prismastone klíčů, Radiant relikvie na výběr, 100 Oracle Chapter (Pain Suppression a Frost Strike stojí 60, máš 42) a 1,5 mil. zlata. Klíč vyjde na 70 Stellarite, v Lucky Ball ve velkém balíčku na 83.",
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
       "t": "Dobrý, ale nic teď neodemkne. Na Infinite Swordlight chybí i 27 úlomků Blazing Strike. S rezervou na fond by se vešel jen při dvou nákupech Lucky Ball (zbude 3 550 Stellarite).",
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
       "t": "Nejlepší balíček za koruny, jaký jsem u tebe viděl. Koruny jsi ale 22. 12. odmítl a cíl na něm nestojí. Swift Counter důvod ke koupi není.",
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
       "60 míčků a 100 Oracle Chapter"
      ],
      [
       "Lucky Ball za 100",
       "2,0",
       "20 Prismastone",
       "10 míčků, denně jeden kus"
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
     "Prismastone klíče jsou hlavní cesta k S zbrani na Trident a později k M+1. Druhá je Age of Voyages, když se vrátí. Neotvírej je, nech je na Rebate jako ostatní.",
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
   "kratce": "Z Pirate Ship vezmi do 27. 12. balíčky za 200 a 700 Stellarite a v Lucky Ball aspoň dva balíčky za 100. 3 500 nech na příští Growth Fund, ten dá asi 11 gemů za 1 Stellarite (?). Gemy teď sypou samy, máš jich 8 805. Na levelu 111 přijde dalších 11 000.",
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook, rady hráčů z karty Co kdo doporučuje a Astra. (?) = ověřit ve hře.",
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
       "8 805",
       "1 000 Pirate Ship, 400 až 800 Lucky Ball, zbytek Login Rewards, předplatné a passy",
       "energie 60 až 140 denně, Ancient Maze a nejvýš 600 Magic Tile",
       "asi 11 000"
      ],
      [
       "Stellarite",
       "5 750",
       "800 Login Rewards",
       "1 800 Pirate Ship a 200 až 400 Lucky Ball",
       "4 350 až 4 550, z toho 3 500 na fond"
      ],
      [
       "Zlato",
       "130,4 mil.",
       "denní příjem a 3,6 mil. z Pirate Ship",
       "asi 8 mil. za kroky z plánu",
       "45 mil. nech na level 111"
      ]
     ]
    },
    "Rezerva je na leden až březen: Quality Down v den kování Tridentu a akce s útratou gemů. Klíče za gemy nekupuj, jedině kartu do 150 gemů u Mysterious Mage. Growth Fund za level 111 (11 000 gemů) vyzvedni až v akci, která za získané gemy odměňuje, pokud je do té doby nebudeš potřebovat. Část drž i na léto, kdy v roce 2026 šly v akcích koupit konkrétní S zbraně.",
    {
     "nadpis": "Práh 70 000 ve Spend Gifts: ne"
    },
    {
     "karty": [
      {
       "o": "x_g29",
       "n": "Co by dal",
       "s": "jedna Holy relikvie",
       "t": "50 Holy Relic Sourcestone (s tvými 38 na jednu relikvii a 28 zbude), 10 Aegis Shield Shard a 960 000 zlata.",
       "z": "mozna"
      },
      {
       "o": "x_g11",
       "n": "Co by stál",
       "s": "ještě 11 275 gemů",
       "t": "Běžné útraty se do něj počítají samy, ale zbytek by sebral celou rezervu. Za jednu náhodnou Holy relikvii to nestojí.",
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
       "na levelu 111 dalších 2 500, 8 000 a 500 zdarma",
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
       "Lucky Ball za 100",
       "100 Stellarite denně do 29. 12.",
       "200 a k tomu 2 Prismastone klíče a 10 míčků",
       "2,0"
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
     "Po nákupech v Pirate Ship a Lucky Ball ti s Login Rewards zůstane 4 350 až 4 550 Stellarite. Na oba příští fondy to stačí a zbytek je rezerva, kdyby byly dražší. Level 112 bude nejdřív koncem ledna.",
     "Na webu Habby Store je Stellarite asi o 10 % levnější než ve hře."
    ],
    {
     "nadpis": "Nekupuj"
    },
    [
     "Další řádky v Discount Gem Pack, truhly přímo za gemy ani míčky do Lucky Ball.",
     "Inferno 5, Inferno 10 a samotné gemy za Stellarite.",
     "Balíčky za koruny. Obyčejné zbraně, které teď brzdí Trident, se za peníze rozumně koupit nedají.",
     "Athena ×15 za 20 000 gemů. Do odemčení by ti stejně chybělo 26 úlomků."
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
      ],
      [
       "doporuceni",
       "Co kdo doporučuje"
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
   "kratce": "Do neděle 27. 12. 17:00: Clan Shop Dazzling Coupon, Estate Shop 2× Manor Key a 10× plánky, Pet Shop 4× Verdafrost Bear. Do středy 30. 12. Ball Shop: dvě náhodné Epic zbraně za rukavice. Od pondělí Soulstone Shop: první pětice fialových Trialstone.",
   "obrazky": [
    {
     "obr": "s_clan_shop",
     "popis": "Clan Shop, snímek z 21. 12. Bodů máš teď 17 397.",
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
       "s": "3 000 ze 17 397 bodů",
       "t": "Krok ke Golden Eyes Lv.40.",
       "z": "ted"
      },
      {
       "o": "e_scepter",
       "n": "Clan Shop: 5 úlomků Stardust Scepter",
       "s": "5 000 bodů · až od 27. 12. 17:00",
       "t": "Tenhle týden je už máš koupené. Na ★1 chybí 22, takže je ber každý týden.",
       "z": "cil"
      },
      {
       "o": "c_estate",
       "n": "Estate Shop: 2× Manor Key a 10× plánky",
       "s": "2 800 z 6 652 mincí",
       "t": "Klíčů máš 10 a do příští Estate Hiring Rebate (odhadem v únoru) stačí 15. Plánky (Random Estate Building Design) jsou na Desert Ruins.",
       "z": "ted"
      },
      {
       "o": "p_bear",
       "n": "Pet Shop: 4× Verdafrost Bear",
       "s": "160 z 219 mincí",
       "t": "Úlomky 31/30 a další hvězda.",
       "z": "ted"
      },
      {
       "o": "ev_maze",
       "n": "Soulstone Shop: fialový Eternal Trialstone",
       "s": "5 za 160, všech 15 za 480 · od 28. 12.",
       "t": "Máš 298 Soulstones, první pětici kup hned po obnově. Další po Ancient Maze.",
       "z": "ted"
      },
      {
       "o": "x_sleigh",
       "n": "Ball Shop: 2× náhodná Epic zbraň",
       "s": "200 rukavic za kus, máš 205 · do 30. 12.",
       "t": "První hned, druhou po dalších hodech. Zbytek rukavic do Random Magestone ×100 za 20.",
       "z": "ted"
      },
      {
       "o": "c_pet",
       "n": "Ball Shop: 5 Pet klíčů a kupony",
       "s": "26 sobů z 36 · do 30. 12.",
       "t": "Pet klíče 20, dva Premium Coupon 4, dva fialové 2. Až po posledním hodu. Kdyby na druhou zbraň chyběly rukavice, vyměň na ně soby (5 za 25 rukavic), ale 20 nech na Pet klíče.",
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
       "1. Dazzling Coupon (3 000), 2. Stardust Scepter ×5 (5 000), 3. náhodný SS úlomek Empyria (5 000) nebo Goldwish Cudgel jen z přebytku"
      ],
      [
       "Estate Shop",
       "neděle 17:00",
       "2× Manor Key (800), dokud jich nebude 15. Plánky (10× Random Estate Building Design za 2 000) kup jen jednou, tenhle týden"
      ],
      [
       "Honor Shop",
       "neděle 17:00",
       "vajíčko zdarma, jednou Shade – Crimson Blade (3 000, ATK +120 všem, máš 1 344), Void Fragment ×10"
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
     "Goldwish Cudgel Shard (10 000) jen z přebytku, na ★1 chybí 54 úlomků. Random Perfect Epic Equipment (20 000) a Sunfire Crystal (30 000) teď ne.",
     "Přednost mají týdenní nákupy.",
     "Japonská wiki dává v Clan Shopu přednost Goldwish Cudgel, Void Fragment a Premium Coupon. My máme na prvním místě Dazzling, protože ti na Golden Eyes Lv.40 chybí a jinde se skoro neprodává."
    ],
    {
     "nadpis": "Eventové obchody"
    },
    [
     "Golden Bell Shop: 4× Holy Relic Sourcestone za 40 zvonků (38 → 62, za 60 je Holy relikvie), potom Prismastone klíče ×5 za 15. Oracle Chapter až úplně nakonec, 100 jich dá Pirate Ship za 700.",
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
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook, rady hráčů z karty Co kdo doporučuje a Astra. (?) = ověřit ve hře."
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
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook, rady hráčů z karty Co kdo doporučuje a Astra. (?) = ověřit ve hře. Termíny akcí jsou odhad podle roku 2026.",
   "bloky": [
    {
     "nadpis": "Pravidla pro každou truhlu"
    },
    [
     "Otevření zdarma ber hned. Další odpočet začne běžet až potom.",
     "Klíče otevírej v akci, která část vrátí (Rebate, Carnival) nebo dá za otevření jinou odměnu. Dragon klíčům stačí zvýšená šance na SS draka.",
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
       "s": "106 klíčů · nech je",
       "t": "Drak ze zvýšené šance je jistý za 179 otevření, chybí ti na něj 73. Počítadlo se přenáší. Další zvýšená šance je odhadem mezi polovinou února a začátkem dubna.",
       "z": "nechat"
      },
      {
       "o": "c_celestite",
       "n": "Celestite Chest",
       "s": "jen co dostaneš zdarma",
       "t": "Do 2. 1. běží Carnival. Jedno Open x10 za 850 gemů vrátí 8 klíčů: Astra je pro, notebook proti a fóra o tom nepíšou. Není to nutné.",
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
       "236, s akcemi asi 266",
       "Prismastone Rebate, k tomu okno Expedition nebo Celestial",
       "druhá polovina ledna až začátek března"
      ],
      [
       "Pet",
       "13, s Ball Shopem 18",
       "Pet Chest Carnival, vrátí 2 až 3 klíče",
       "polovina února až začátek března"
      ],
      [
       "Relic",
       "37, s Pirate Ship 43",
       "nech si 40 na Relic Rebate, co je navíc, dej do Surprise Cache nebo Mystarium",
       "1. až 5. 2. (Rebate), 29. 12. (Surprise Cache)"
      ],
      [
       "Manor",
       "10",
       "15 klíčů a Estate Rebate",
       "1. až 5. 2."
      ],
      [
       "Sigil",
       "3",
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
     "K Tridentu chybí i 6 obyčejných Epic zbraní. S zbraň by zatím jen ležela.",
     "Rebate vrátí asi pětinu klíčů a někdy přidá S kus při 100 a při 300 otevřeních.",
     "Pojistka: když Rebate nepřijde do poloviny března, otevři klíče v nejbližším okně Expedition nebo Celestial. Okna se vracejí po devíti dnech.",
     "Po první Expedition Fist nebo Celestial Might přestaň. Druhou zbraň vybereš z krabice a zbylé klíče půjdou na sadu Demon King.",
     "Otevírat je jen v akci na truhly radí i ARCHERO PLAY."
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
       "s": "2",
       "t": "Na pátou a šestou pozici (po N100-40 a N120-20).",
       "z": "nechat"
      },
      {
       "o": "h_dragongirl",
       "n": "Luxury Giftbox a 12 oranžových",
       "s": "pro Dragon Girl",
       "t": "Otevři je, až Wukong dojde v Hero Assist na Lv.30.",
       "z": "nechat"
      },
      {
       "o": "h_shari",
       "n": "3 fialové (1 Elite, 2 Choice)",
       "s": "pro Shari",
       "t": "Na Hero Assist Lv.40 má 107 ze 120 úlomků. Chybí jí i 67 zelených Trialstone.",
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
   "kratce": "Koruny teď nedávej. Za Stellarite ber jen Pirate Ship za 200 a 700 a balíček za 100 v Lucky Ball, zbytek nech na příští Growth Fund. Value Sub za 79 Kč měsíčně je dál nejlepší pravidelná platba a běží do 26. nebo 27. 12.",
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
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook, rady hráčů z karty Co kdo doporučuje a Astra. (?) = ověřit ve hře."
  },
  {
   "id": "dragonklice",
   "skupina": "Nákupy a klíče",
   "ikona": "x_key_dragon",
   "nazev": "Dragon klíče – kde levně",
   "znamka": "ok",
   "plna": true,
   "plnaPozn": "Odpověď je z 11. 12. Returnee Pack 3 už neplatí. Garance SS sochy z UP nabídky je podle hry teď za 179 otevření.",
   "otazka": "Kde a za kolik nakoupit dragon klíče?",
   "kratce": "Teď žádné nekupuj. Máš jich 106 a dalších asi 30 přijde ze zaplacených passů do 4. 1. Jistý drak ze zvýšené šance je za 179 otevření, jistá Epic socha za 19. Dlouhodobě jich bude potřeba hodně: Swordian na Legendary stojí v průměru kolem 300 truhel.",
   "obrazky": [],
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook, rady hráčů z karty Co kdo doporučuje a Astra. (?) = ověřit ve hře.",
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
       "t": "Do patra 1 560 ti zbývá asi dvacet pater, klíče z těch hotových už máš.",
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
       "t": "Jediný nákup klíčů za gemy, který se vyplatí. Nejvýš 150 gemů za celou kartu.",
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
     "Při příští zvýšené šanci na SS draka. Nejlíp když zároveň běží Lucky Ball, ale nečekej na to: v roce 2026 se to sešlo jen v červenci a v prosinci.",
     "Počítadlo na jistého draka stojí na 179 a přenáší se do další akce, takže nic nepřijde nazmar.",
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
   "znamka": "ne",
   "plna": true,
   "otazka": "4 relic klíče za 700 gemů u Mysterious Mage – koupit?",
   "kratce": "Teď ne. Karta stojí 700 a gemy drží rezervu 5 000 až 10 000. U Mysterious Mage ber jen karty do 150 gemů. Dřív jsem psal ano, to bylo s 50 tisíci gemy.",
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
     "text": "Gemy za každou další kartu. Ber první 3–4, potom odejdi. Karty nad 150 gemů teď vynech."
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
       "t": "Jen tady se klíč vyplatí.",
       "z": "ano"
      },
      {
       "o": "x_key_relic",
       "n": "Tahle nabídka (4 za 700)",
       "s": "175",
       "t": "Teď ne, 700 gemů patří do rezervy.",
       "z": "ne"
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
     "Klíče neotvírej. Máš jich 37 a s Pirate Ship 43. Čtyřicet si nech na Relic Chest Rebate (odhad 1. až 5. 2.), co je navíc, dej do Surprise Cache nebo Mystarium.",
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
   "kratce": "Ano, ale teď ještě ne. Soulstones máš 298 a po 28. 12. patří nejdřív fialovým Trialstone pro Wukonga, potom Shari. Onir je na ★6 a má 266/400, do ★7 chybí 134 úlomků. Wiki ho má z obyčejných hrdinů jako nejdůležitějšího, takže na řadu přijde.",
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
       "s": "266/400",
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
       "t": "První v pořadí, od 28. 12. 17:00. Chybí jich 12, první pětici za 160 máš z čeho.",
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
   "zdroj": "Zdroj: tvoje video 25. 12. 2026, archero.wiki, Archero Wiki by DQ (data hry 8.5.0), Gemini Notebook, rady hráčů z karty Co kdo doporučuje a Astra. (?) = ověřit ve hře."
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
       "Radiant Relic Choice Giftbox / Supreme Relic Shard Choice Giftbox",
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
      'Máš 5 750 Stellarite a 800 přijde z Login Rewards. Po Pirate Ship a dvou až čtyřech balíčcích za 100 v Lucky Ball zbude 4 350 až 4 550. Asi 3 500 nech na příští Growth Fund (level 112 až 122), ten dá asi 11 gemů za 1 Stellarite (?).',
      'Kupovat Prismastone klíče kvůli Tridentu se nevyplatí. Na druhou S zbraň chybí jediný S kus a na něj máš 236 klíčů, s akcemi asi 266. Šance je asi 75 %. Obyčejné zbraně se za peníze rozumně koupit nedají.',
      'Kolik gemů zbude a na co je nechat, je v Poradna → Gemy a rozpočet.'
    ],
    varianty: [
      { nazev: 'Zdarma (0 Kč)', znamka: 'ok', cena: '0 Kč', body: [
        'Každý den a týden podle Poradny → Denní rutina a Obchody.',
        'Gemy hlavně na 2. vstup do Ancient Maze, zbytek do rezervy na eventy.',
        'Habby Store: denní dárky zdarma a body; gift kódy na h5-archero.habby.com.',
        'Value Sub končí 26. nebo 27. 12. Když ho nechceš platit dál, zruš ho v App Store hned.'] },
      { nazev: 'Jen srovnání: ~79 Kč měsíčně', znamka: 'mozna', cena: '79 Kč / měsíc', body: [
        'Jen Value Sub: 57 gemů denně = asi 1 700 gemů měsíčně, +3 Quick Raid, +30 % líhnutí, +50 % Wish.',
        'Nejlepší poměr ze všeho – wiki „skoro 5× lepší než nákup gemů“, Reddit shodně „subscriptions first“.',
        'Koruny teď dávat nechceš a cíl na nich nestojí. Kdybys to změnil, je to první volba, přes Habby Store o něco levněji.'] },
      { nazev: 'Jen srovnání: ~340–600 Kč měsíčně', znamka: 'mozna', cena: '79 + 2× 129 Kč (+ Advanced)', body: [
        'Value Sub 79 Kč + BattlePass 129 Kč každou sezónu (13 dní ≈ 2× za měsíc).',
        'Kdo chce víc: Advanced BattlePass 499 Kč místo běžného – jen na začátku sezóny, bonusy platí jen v ní.',
        'Week Pack ani Daily Pack teď ne. Platí se Stellarite a to šetříš na Growth Fund.',
        'Japonská wiki: předplatné brát cíleně v měsíci, kdy běží Charge Campaign (útrata se započítá do odměn).'] },
      { nazev: 'Jednorázově – na co čekat', znamka: 'mozna', cena: 'když se objeví', body: [
        'Growth Fund na level 112 až 122: vyplácí se podle levelu účtu. Čím později ho koupíš, tím víc dá naráz.',
        'Value Explorer packy (10x, gemy + SS předmět + zlato) – každý jen jednou.',
        'Hrdinské „1300 %“ balíčky odměn za kapitoly (Melinda, Wukong Wings) – pro tebe hned celé, protože kapitoly už máš.',
        'Return Pass / Return Supreme Pass se 100 % návratem (Returnee Pack je jiný balík, bez vrácení).',
        'Ne: samotné gemy, Daily Pack, Chapter packy (6x), kupony.'] },
      { nazev: 'Gemy – na které eventy šetřit', znamka: 'ok', cena: 'rezerva 5–10 tis.', body: [
        'Spend Gifts (do 2. 1.): na 50 000 už jsi došel, další práh 70 000 nech být. Mimo Vánoce stačí první prahy.',
        'Prismastone klíče: až v Prismastone Chest Rebate, když je zvýšená Expedition nebo Celestial, do první Expedition Fist nebo Celestial Might. Bez Rebate do poloviny března v nejbližší z nich. Zbytek na zvýšenou Demon King.',
        'Dragon rate-up: 180 otevření = jistý drak ze zvýšené šance, tobě jich zbývá 179 a počítadlo se přenáší.',
        'Výročí v červnu – největší akce roku, šetřit na ni.',
        'Mimo eventy viz Poradna → Eventy a gemy.'] }
    ],
    plan: [
      { co: 'Pirate Ship', cena: 'ještě 2× 200 a 2× 700 Stellarite', proc: 'Do 27. 12. 17:00. Dohromady 1 000 gemů, 20 Prismastone klíčů, 6 Relic klíčů a dvě Radiant relikvie za 1 800 Stellarite.' },
      { co: 'Lucky Ball Pack', cena: '100 Stellarite denně, 2× až 4×', proc: 'Do 29. 12. 17:00. Pokaždé 10 míčků, 2 Prismastone klíče a 200 gemů. Dojdeš s nimi na 300. hod a k Vision Stone.' },
      { co: 'Příští Growth Fund (level 112 až 122)', cena: 'asi 3 500 Stellarite za oba (?)', proc: 'Objeví se po levelu 111. Asi 11 gemů za 1 Stellarite (?), proto si na něj nech asi 3 500 Stellarite.' },
      { co: 'Value Sub', cena: '79 Kč / měsíc', proc: 'Končí 26. nebo 27. 12. 57 gemů denně, +3 Quick Raid, +30 % líhnutí a silnější Wish. Jen za koruny, prodlužovat nemusíš.' },
      { co: 'VIP Sub', cena: '259 Kč / měsíc', proc: 'Běží. 200 gemů denně, poměr stejný jako u Value Sub. Prodlužovat nemusíš.' },
      { co: 'BattlePass / Advanced BattlePass', cena: '129 / 499 Kč', proc: 'Tuhle sezonu máš, končí 4. 1. Další nemusíš, a kdyby, tak jen na jejím začátku.' }
    ],
    otazky: [
      { otazka: 'Vyplatí se Prismastone klíče na Trident?', znamka: 'ne',
        odpoved: ['Kupovat ne. Klíče, které máš, otevři až v Prismastone Chest Rebate (vrací klíče), když je zvýšená Expedition nebo Celestial, do první Expedition Fist nebo Celestial Might. Bez Rebate do poloviny března v nejbližší z nich. Zbytek nech na zvýšenou Demon King. Každých 60 otevření je jistý S kus, ale druh je náhodný.'],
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
        odpoved: ['6x Value – horší než fondy (15–20x) a passy (20–30x). Má smysl až po všem ostatním, a záleží na klíčích: 93 a 97 mají Manor Key, Hero 61 má 4 Vision Stone, 5 Pet Awakening Core a Winged Breath, Hero 62 má Pet klíče a 3 Vision Stone, Hero 63 má Holy relikvii na výběr a Sigil klíče, 64 Prismastone klíče (~28 000 gemů hodnoty).'],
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
      { id: 'n_ship', konec: '2026-12-27', nazev: 'Pirate Ship: 200 a 700 Stellarite', cena: '200 každý den, 700 dvakrát, do 27. 12. 17:00', obr: 's_ship', znamka: 'ano', kratce: 'Zbývá 1 800 Stellarite, na fond zbude dost',
        detail: ['Za 200 denně: 500 gemů, 3 Relic klíče, 1 000 Pet Snack a 300 000 zlata.', 'Za 700 dvakrát: 10 Prismastone klíčů, Radiant relikvie na výběr (vezmi Gold Bunny, když tam je), 100 Oracle Chapter a 1,5 mil. zlata.', 'Porovnání všech osmi balíčků je v Poradna → Pirate Ship.'] },
      { id: 'n_fund', nazev: 'Favored Growth Fund (level 101 až 111)', cena: 'koupeno', obr: 's_fund699', znamka: 'ok', kratce: 'Máš, na levelu 111 ještě 11 000 gemů',
        detail: ['Oba fondy jsou koupené a vyzvednuté do levelu 110. Na levelu 111 dají ještě 8 000 a 2 500 gemů a 500 řada zdarma.', 'Další fond bude na level 112 až 122. Nech si na něj asi 3 500 Stellarite.', 'Kde: World → Packs → Growth Fund.'] },
      { id: 'n_lucky', konec: '2026-12-29', nazev: 'Lucky Ball Pack', cena: '100 Stellarite denně, do 29. 12. 17:00', obr: 'x_sleigh', znamka: 'ano', kratce: '2× až 4×: 10 míčků, 2 Prismastone klíče a 200 gemů',
        detail: ['Máš 271 hodů. Na 300 dojdeš po dvou až čtyřech balíčcích, tam je Vision Stone.', 'Míčky za gemy ani balíčky za 1 000, 2 000 a 5 000 Stellarite nekupuj.', 'Podrobně Poradna → Eventy.'] },
      { id: 'n_sleva', konec: '2026-12-29', nazev: 'Discount Gem Pack', cena: 'za gemy, do 29. 12. 17:00', obr: 'x_krabice_zbran', znamka: 'ok', kratce: 'Hotovo: řádky 6 a 9',
        detail: ['Krabici zbroje jsi použil na SS zbroj, krabice zbraně leží zavřená v batohu.', 'Další řádky nekupuj. Řádek 1 (3 Obsidian klíče za 300 gemů) se vrací každý den, taky ho nech.'] },
      { id: 'n_spend', konec: '2027-01-02', nazev: 'Spend Gifts', cena: 'odměny za utracené gemy, do 2. 1. 17:00', obr: 'x_g11', znamka: 'ok', kratce: 'Utraceno 58 725 · vybráno do 50 000',
        detail: ['Na 70 000 chybí 11 275 gemů. Radši je drž.', 'Dal by 50 Holy Relic Sourcestone (jedna Holy relikvie), 10 Aegis Shield Shard a 960 000 zlata. Astra a Claude radí nechat být, notebook by ho vzal.', 'Běžné denní útraty se počítají dál samy.'] },
      { id: 'n_return', konec: '2026-12-10', nazev: 'Return Pass / Return Supreme Pass', cena: '129 / 499 Kč', obr: 's_return_supreme', znamka: 'ano', kratce: '30x, 100 % zpět ve Stellarite',
        detail: ['Oba passy máš koupené. Cena se vrací ve Stellarite (platidlo na placený obsah).'] },
      { id: 'n_melinda', konec: '2026-12-09', nazev: "Melinda's Empyrium Power", cena: '499 Kč', obr: 's_melinda', znamka: 'ano', kratce: '1300 %, Empyrium úlomky',
        detail: ['Odměny za kapitoly 39–47 (máš 83 → hned): S úlomky Empyria 20, A 30, gemy 4 000, krystaly 8 000, zlato 540 000.', 'Řeší tvoji největší díru – prázdné Empyrium.'] },
      { id: 'n_wings', konec: '2026-12-12', nazev: "Wukong's Winged Blessing", cena: '999 Kč', obr: 's_wukong_wings', znamka: 'ano', kratce: '1300 %, křídla + gemy',
        detail: ['Kapitoly 42–50: S úlomky křídel ~40, A ~80, gemy 7 000, peří 7 000, zlato ~1,08 mil.', 'Gemy samy vyjdou lépe než v obchodě s gemy, křídla navrch.'] },
      { id: 'n_value', nazev: 'Value Sub', cena: '79 Kč / měsíc', obr: 's_chapter83', znamka: 'ano', kratce: '57 gemů denně',
        detail: ['3 dny zdarma, pak se obnovuje (zrušit v App Store). K tomu 3 Quick Raid denně, +30 % líhnutí, +50 % Wish. Za Stellarite koupit nejde.', 'Končí 26. nebo 27. 12. VIP Sub (259 Kč, 200 gemů denně) běží taky.'] },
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
      { id: 'n_week', nazev: 'Week Pack', cena: '200 až 5 000 Stellarite', obr: 's_week', znamka: 'ne', kratce: 'Teď nech být, Stellarite šetři',
        detail: ['Elite 200: 200 gemů, 2 fialové krabice úlomků, 1 Dragon Chest klíč, 50 náhodných Magestone. Rare 500: 500 gemů, 5 krabic, 2 Relic klíče. Epic 1 000: 1 000 gemů a 4 Relic nebo 4 Prismastone klíče. Legendary 5 000: 5 000 gemů, 35 Sigil klíčů, Vision Stone (?) a 5 mil. zlata.', 'Obnovuje se každý týden, teď 27. 12. v 17:00.'] },
      { id: 'n_chapter', nazev: "Chapter 93's Pack (a 61–64)", cena: '2 790 Kč', obr: 's_chapter61', znamka: 'ne', kratce: '20 000 gemů + 80 Manor Key',
        detail: ['93: 20 000 gemů, 15 krabic úlomků, 80 Manor Key, 5 000 Winged Breath. 62: 80 Pet klíčů a 3 Vision Stone, 63: Holy relikvie na výběr a 80 Sigil klíčů. Teď se nabízí balíček za Normal 97 se stejným obsahem jako 93.', 'Jednorázový a nikam neuteče. Teď koruny nedávej, máš Stellarite.'] }
    ] },
    { skupina: 'Nekupovat', polozky: [
      { id: 'n_ship_ne', konec: '2026-12-27', nazev: 'Pirate Ship: ostatní balíčky', cena: '1 000 až 5 000 Stellarite, 1 990 a 2 790 Kč', obr: 's_ship', znamka: 'ne', kratce: 'Stellarite patří na Growth Fund',
        detail: ['Za 1 000: s rezervou na fond by se vešel jen při dvou nákupech Lucky Ball (zbude 3 550 Stellarite). Vision Stone ani 15 Pet klíčů teď nic neodemknou.', 'Za 2 000: náhodný S Epic kus, zbraň padne jen v 5,6 %.', 'Za 5 000: vánoční outfit a 10 000 gemů, na fond by nezbylo.', 'Za 1 990 Kč je nejlepší z balíčků za koruny, ty jsi ale 22. 12. odmítl.'] },
      { id: 'n_raidara', konec: '2026-12-26', utc: 12, nazev: 'Raidara\'s Empyrium Power', cena: '3 500 Stellarite, do 26. 12. asi 13:00', obr: 's_empyrium', znamka: 'ne', kratce: 'Nekupovat, úlomky Empyria nechceš',
        detail: ['Většina obsahu jsou úlomky Empyria, které používat nebudeš, a gemy teď nepotřebuješ.', 'Dala by 7 000 gemů, 49 úlomků Stardust Scepter (8 → 57, na ★1 stačí 30), 21 Ethereal Echo (32/60), 6 Radiant Globe (26/90), 13 100 Glittersand a 1,28 mil. zlata.', 'Stardust Scepter by šel hned na ★1: Attack +160, HP +800.'] },
      { id: 'n_gemy', nazev: 'Gemy samotné', cena: '100 až 5 000 Stellarite, 2 790 Kč', obr: 's_gemy', znamka: 'ne', kratce: 'Chest of Gems: 5 000 Stellarite → 13 000 napoprvé',
        detail: ['Dá 2,6 gemu za 1 Stellarite, Growth Fund asi 11 (?). Napoprvé je dvojnásobek, i tak je to horší než fondy.', 'Stellarite si nech na příští fond.'] },
      { id: 'n_daily', nazev: 'Daily Pack', cena: '100 až 3 000 Stellarite', obr: 's_daily', znamka: 'ne', kratce: 'Teď nech být, Stellarite šetři',
        detail: ['Nízký násobek. Supply Pack zdarma vybírej denně (máš).'] },
      { id: 'n_kupony', nazev: 'Kupony', cena: '200 až 1 300 Stellarite', obr: 's_kupony', znamka: 'ne', kratce: 'Za Stellarite ne',
        detail: ['Kupony na outfity a skiny. Fialových máš 98, zlatých 23 a Dazzling 9. Nejdřív utrať ty.'] },
      { id: 'n_prisma', nazev: 'Prismastone Chest za gemy', cena: '400 gemů za klíč, 3 500 za 10', obr: 's_prisma', znamka: 'ne', kratce: 'Máš 236 klíčů, s akcemi asi 266',
        detail: ['S zbraň padá asi s 0,5 % na otevření.', 'Zavřené počkají na Prismastone Chest Rebate, viz Poradna → Klíče a krabice.'] },
      { id: 'n_skylight', konec: '2026-12-08', nazev: 'Skylight Wish (Frostgleam)', cena: '2 400 gemů / tah', obr: 's_skylight', znamka: 'ne', kratce: '16 800 za kolo',
        detail: ['Skin kopí Frostgleam. Hráči hlásí 40 000+ gemů na hlavní cenu. Gemy dej jinam.'] }
    ] },
    { skupina: 'Obchody za herní měnu', polozky: [
      { id: 'n_torch', konec: '2026-12-10', nazev: 'Temple Torch shop', cena: '12 440 pochodní', obr: 's_torch_shop', znamka: 'ano', kratce: 'Random S-Grade Empyrium Shard 8 400',
        detail: ['S zbraň stála 32 000 pochodní. Až se obchod vrátí, má přednost. Celestial Equipment Choice (S výbava na výběr) 18 000. Teď: Empyrium úlomek.'] },
      { id: 'n_clan', konec: '2026-12-27', nazev: 'Clan Shop', cena: 'máš 17 397 bodů', obr: 's_clan_shop', znamka: 'ano', kratce: 'Dazzling Coupon 3 000, od 27. 12. znovu i Stardust Scepter 5 000',
        detail: ['Do 27. 12. Dazzling Coupon za 3 000. Po obnově obchodu 5 úlomků Stardust Scepter za 5 000, Goldwish Cudgel (10 000) jen z přebytku. Manor Key kupuj v Estate Shopu, je tam za mince. Random SS-Grade Empyrium Shard za 5 000 je jen na Evernight Lamp nebo Radiant Globe, ber ho až z přebytku.'] },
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
        ['Denně zdarma: Hero Patrol, modlitba u oltáře, Soulstone Shop (úlomky zdarma, za Soulstones jen Eternal Trialstone), Honor Shop (šetři na Shade – Crimson Blade), Clan Shop, Maze, Mine, Up-close Dangers, Expedition, Hero Duel.',
          'Void Fragment (VC) šetřit – je to nejvzácnější surovina nad Mythic (~18 týdně).',
          'Hrdinové: všichni na Lv60 a ★2 (buff všem), pak Hero Assist 40 u „zelených“ hrdinů, Wukong ★4–5.',
          'Oltáře: průlomy Equipment a Hero Altaru na Lv50 / 60 / 80.',
          'Empyrium: aspoň Stardust Scepter ★1 z levných úlomků, cíl Evernight Lamp.',
          'Draci: Shadex ALE, Swordian LE a jeden SS drak na LE (do té doby Magmar PE). Mythic draci moc nepřidají.',
          'Mazlíčci: Frothy Capy (Projectile Resistance na Lv80), Fiery Frog (dědičný skill Flame Resistance +15 %).',
          'Totemy: LE s „All damage +X %“, u draka zkrácení CD.',
          'Gemy: energie a Ancient Maze. Klíče za gemy nekupuj, jedině kartu do 150 gemů u Mysterious Mage. Otevírej je jen v rebate / rate-up eventech.']] },
    { nazev: 'Hrdinové a hvězdy', kratce: 'Co dávají levely, ★ a ☀ – a proč Wukong',
      body: ['Buff pro VŠECHNY hrdiny dávají: Lv20, 60, 120, 160, ★2, ★7, ★8, ☀3, Hero Assist 20/40/100 a outfity. Mezi Lv80 a 120 žádný buff – proto se vyplatí všechny hrdiny vytáhnout na Lv60 + ★2.',
        'S hrdina (Wukong, Zeus, Arthur, Athena) potřebuje úlomky na hvězdu: ★3 50, ★4 80, ★5 120, ★6 180, ★7 260, ★8 400.',
        ['Wukong ★4: hůl + klony při zásahu · ★5 skilly 72 Forms · ★7 odpečetí relikvie Goldwish Cudgel · ★8 All dmg +6 % všem.',
          'Wukong Lv80: elemental dmg reduction +15 % · Lv120 HP +10 % všem · Lv160 crit dmg +30 % všem.',
          'Wukong v Hero Assist (úroveň 30) dává crit +7 % – nejlepší efekt pomocníka.',
          'Zeus ★2 HP +8 % všem (máš) · Lv120 HP +10 % všem. Zeus je král PvP s kladivem, v kapitolách průměrný.',
          'Awakening ☀ až po ★8 – potřebuje Sunfire Crystal z klanového obchodu.'],
        'Verdikt: Wukong = hlavní hrdina na kapitoly, Zeus jen pro buffy. V PvP je první volba taky Wukong, Zeuse můžeš porovnat. Athena je nejsilnější, ale naplno až od ★4. Odemknout se vyplatí hned po Wukong Assist Lv.30, na Lv.60 dá všem Attack +8 %.',
        'Hlavní hrdina Lv120 stojí ~96 mil. zlata kumulativně – do té doby zlato spíš do vybavení a talentů.'] },
    { nazev: 'Vybavení a fúze', kratce: 'Kvality od Common po Chaos',
      body: ['Běžné: C→G→R→E→PE→LE vždy 3 stejné. ALE = 2 LE stejné kategorie. M = 2 stejné ALE. M+1 a M+2 = + ALE stejného slotu. TT (Titan Tales) = + stejný M + 10 VC. TT+1/+2/+3 a Chaos (nejvyšší, Chaos+1 neexistuje) = + M a 20/50/100/200 VC.',
        ['Při fúzi se vrací všechny scrolly a zlato ze sežraných kusů.',
          'Každých +10 levelů ≈ dvojnásobná cena. Zbraň a zbroj mají velký efekt, prsteny a spirity malý.',
          'TT buffy: zbraň dmg +8–12 %, zbroj HP +10 %, prsten +10 %, náramek ATK +8 %, kniha staty +5 %.',
          'Downgrade od M+1 stojí 500 gemů (M…M+2) / 1 000 (TT…Chaos).',
          'Wishes v obchodě (Chests): 5 přání ×3 (s Value Sub ještě +95 %), 4 nechtěné −80 %. Nastav si je.'],
        'Refinement a glyfy nezačínat, dokud nejsou hlavní kusy hotové – „žerou“ vybavení bez konce. Nejlepší glyf: kniha „Reborn - Rewind Time“.'] },
    { nazev: 'S výbava, Trident a SS', kratce: 'Kolik kusů je potřeba a proč je to běh na roky',
      body: ['S fúze: PE = S Epic + 2 libovolné Epic · LE = S PE + stejný S PE + libovolný PE · ALE = 2 stejné S LE · M = S ALE + libovolný S ALE stejného slotu + libovolný LE.',
        ['1 S Mythic zbraň = 8 S Epic zbraní (4× jedna S zbraň + 4× druhá stejného druhu, třeba 4× Fist a 4× Might) + ~37 běžných Epic jako palivo.',
          'Trident = 2× S Mythic zbraň + 2 500 Soulsmith Essence (rozbitím: E 27, R 9, G 3, C 1 → ~93 Epic kusů). Ve hře to vidíš jako rudu v Divine Arms (1 714/2 500).',
          'Další úrovně SS chtějí Flawless Divinite (1 ks = 300 VC, jeden máš): M+1 300 VC … Chaos 6 300 VC.',
          'S kusy určené na SS nedávej nad Mythic – zpátky to stojí gemy.',
          'Medaile za 7 nasazených S kusů (E/LE/M/Chaos) – jednou si je nasaď, než něco sloučíš.'],
        'SS sada Divine Insight: Trident (7.6, nejlepší PvE zbraň, okamžité zabití pod 20 % HP i u bossů), Warplate (7.9, téměř nejlepší zbroj), Warbracer (8.2, čistě útočný, vyrábět až jako poslední), Warsignet (8.5.0, prsten).',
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
        'Křídla: level max 240 (peří + zlato). Support slot od ★4 nebo úrovně účtu 100, u SS druhý od ★2 nebo Lv.80. Nejlepší SS Judgment (PvE), SS Phoenix (PvP); ze S křídel Cupid\'s Wings (crit dmg). Random S fragment je past.',
        'Totemy: sloty Hero (N30), Equipment (N45), Jewel (N60), Relic (N80), Dragon (N100), Pet (N120). Nejlepší extra buff „All damage +X %“; nepovedené +1 hned rozebrat.']] },
    { nazev: 'Draci, mazlíčci, drahokamy', kratce: 'Co nasadit',
      body: [['Draci: start Stormra + Geogon; mid–late Shadex (A, LE – crit + imunita proti kolizi), Swordian (S, LE – na bosse), Magmar (SS, PE – MP + fire res). Fúze vrací kameny i krystaly → přecházení bez ztráty. Dragon Chest: 20 otevření = Epic, při zvýšené šanci 180 = jistý drak.',
        'Mazlíčci: nejde je resetovat → nekrmit A mazlíčky, které vyhodíš. Pet Awakening Core je brzda (Pet Shop 1 týdně). Titan kvalita od 8.2.',
        'Drahokamy: 36 slotů. Nejdřív všechny zaplnit a součet Lv16 (4× Lv4), pak Lv28 (4× Lv7) na zbraň, knihu a zbroj, pak procentní kameny (Topaz, Amber, Amethyst, Emerald, Tourmaline). Nejvíc jich dává Mystery Mine. Podrobně Poradna → Drahokamy.']] },
    { nazev: 'Sigily a Faith', kratce: 'Posílení skillů v běhu',
      body: ['Kvality Rare / Epic / Legendary / Arcana. Rank ★→🌙→☀→👑 chce Vision Stone (vzácný – šetřit na silný skill).',
        'Doporučené ultimate: War Frenzy, Destruction Aura, Cryocharge (Frigid Frost byl v 2026 oslaben). Z běžných Strong Heart (máš ☽3). Rear Arrow na měsíc teď ne, Vision Stone drž na tři Strike.',
        'Faith = pasivní buffy z celkového postupu, od 8.3 až Lv40.'] },
    { nazev: 'Režimy a co z nich padá', kratce: 'Kam chodit pro co',
      body: [['Normal N1–235: XP, zlato, vybavení, scrolly, drahokamy, relikvie, totemy.',
        'Hero H1–200: navíc Bloodthirst Stone a dračí kameny. Peří a Glittersand padají v Quick Raidu ve všech třech režimech (přehled v Poradně → Stage).',
        'Inferno i1–85: vše z Hero + Epic vybavení; síla podle „Blessing/Guard“ skóre, nerf res a crit dmg.',
        'Expedition 1–1560: bez energie, zlato, XP, gemy každých 5.',
        'Ancient Maze: Soulstones, úlomky hrdinů, outfit kupony · Mystery Mine: drahokamy · Up-close Dangers: zlato a XP · Evil Dungeon: Bloodthirst Stone · Hero Duel: Honor Shop (VC).']] },
    { nazev: 'Ekonomika a truhly', kratce: 'Zlato, gemy, šance truhel',
      body: ['Zlato je hlavní brzda: hrdina Lv120 96 mil., jeden kus na Mythic Lv120 61 mil. Zdroje: Hero/Inferno kapitoly, Up-close Dangers, Expedition, Hero Patrol, Jade drak, prsteny Bull/Wolf, Mini Atreus.',
        ['Obsidian: 10 otevření = Epic, S 0,76 %.',
          'Prismastone: 60 otevření = Epic S kus, S celkem 2,26 % (3,9 % s rate-upem). Jen v Chest Rebate, nejlíp když se potká se zvýšenou šancí na sadu, kterou potřebuješ.',
          'Dragon: 20 = Epic drak, při zvýšené šanci 180 = jistý. Relic: 20 = Radiant/Holy. Pet: hotový mazlíček 4,1 %.',
          'Šance ukáže tlačítko „i“ u truhly.'],
        'Lifetime Privilege Card (máš): zámek skillu na ruletě, +1 strop skillu, quick raid na denní eventy.'] },
    { nazev: 'Nejčastější chyby', kratce: '14 chyb podle archero.wiki',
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
        'Farmit Normal, když potřebuješ Bloodthirst Stone (je jen v Hero, Infernu a Evil Dungeon).']] },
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
