// Archero – úkoly k zaškrtávání (Michal 21. 12. 2026: „abych zaklikával, co jsem již udělal, co dělat nebudu … přehled na všech
// frontách“). Píše Claude po každém videu; zobrazení, stavy a ukládání js/archero_ukoly.js. Podklad: SKILLY/osobni-archero/zdroje/plan_….md.
//   fronta { id, nazev, o (obrázek), uvod, otazka (karta Poradny), ukoly, nedelat }
//   úkol   { id, o, co, jak, kde?, zisk?, cena?, do? ('RRRR-MM-DD' = konec herního dne, 17:00; jiná hodina = utc: hodina v UTC), az? (na co čeká = „Až potom“), od? (ISO čas, kdy se z „Až potom“ sám přesune mezi dnešní),
//            opak? 'den' | 'tyden' (+ den = den v týdnu, kdy se v 17:00 obnoví: 0 neděle, 1 pondělí), dny? (herní dny 0–6), otazka? }
// id se nikdy nemění ani nepoužije znovu na jinou věc – visí na něm Michalovo zaškrtnutí.

export const KDY = '25. 12. 2026 večer';

export const FRONTY = [
  { id: 'nakup', nazev: 'Gemy a nákupy', o: 'x_g29', otazka: 'gemy',
    uvod: 'Z Pirate Ship ber jen balíčky za 200 a 700. Asi 3 500 Stellarite musí zůstat na příští Growth Fund.',
    ukoly: [
      { id: 'nakup-ship200', o: 'x_snack', co: 'Pirate Ship: balíček za 200', jak: 'Každý den jednou, do neděle to vyjde třikrát. Pet Snack použij na Polar Penguin King, Relic klíče nech na Rebate.', kde: 'World → Pirate Ship', cena: '200 Stellarite', zisk: '500 gemů, 3 Relic klíče, 1 000 Pet Snack a 300 000 zlata', opak: 'den', do: '2026-12-27', otazka: 'ship' },
      { id: 'nakup-ship700', o: 'x_key_prisma', co: 'Pirate Ship: první balíček za 700', jak: 'Nejdřív klepni na fialovou krabici a podívej se, co v ní je. Vyber Gold Bunny, když tam není, tak relikvii, které chybí nejmíň do hvězdy. Prismastone klíče neotvírej.', kde: 'World → Pirate Ship', cena: '700 Stellarite', zisk: '10 Prismastone klíčů, Radiant relikvie, 100 Oracle Chapter a 1,5 mil. zlata', do: '2026-12-27', otazka: 'ship' },
      { id: 'nakup-ship700-2', o: 'x_box_radiant', co: 'Pirate Ship: druhý balíček za 700', jak: 'Podruhé vyber Fright Box. Když v krabici není, vezmi relikvii, které chybí nejmíň do hvězdy. Třetí už nekupuj, ať zbude rezerva na Growth Fund.', kde: 'World → Pirate Ship', cena: '700 Stellarite', zisk: 'dalších 10 Prismastone klíčů a Radiant relikvie', do: '2026-12-27', az: '25. 12. po 17:00', od: '2026-12-25T16:00Z', otazka: 'ship' },
      { id: 'nakup-krabice-s', o: 'x_krabice_zbran', co: 'Klepnout na fialovou krabici S v Lucky Ball', jak: 'Je v balíčku za 5 000 Stellarite. Nekupuj ho, jen se podívej, co si z krabice jde vybrat, a pošli mi snímek. Kdyby tam byla Expedition Fist nebo Celestial Might, byla by to jistá zbraň na Trident a plán bych přepočítal. Čekám ale spíš sadu bez zbraně.', kde: 'World → Events → Lucky Ball → Pack', cena: 'zdarma', do: '2026-12-27', otazka: 'trident' },
      { id: 'nakup-lv111', o: 'x_g11', co: 'Level 111: vyzvedni zbytek Growth Fundu', jak: 'Když gemy nebudeš hned potřebovat, počkej s vyzvednutím na akci s úkolem „Get Gems“, nejspíš Mystarium kolem 22. 1. Měly by se do něj počítat (?). Potom je drž na Quality Down v den kování a na Rebate.', kde: 'World → Packs → Growth Fund', zisk: '8 000 gemů z většího a 2 500 z menšího fondu', az: 'na levelu 111, odhadem začátkem ledna' },
      { id: 'nakup-dalsifond', o: 'x_g11', co: 'Příští Growth Fund (level 112 až 122)', jak: 'Nejlevnější gemy ve hře. Po Pirate Ship a s Login Rewards ti na něj zbude 4 750 Stellarite.', kde: 'World → Packs → Growth Fund', cena: 'asi 3 500 Stellarite za oba (?)', az: 'až se objeví, po levelu 111' }
    ],
    nedelat: ['Pirate Ship: balíčky za 1 000, 2 000 a 5 000 Stellarite nech být, sebraly by rezervu na Growth Fund.', 'Raidara\'s Empyrium Power nekupuj, úlomky Empyria z ní nechceš a gemy teď nepotřebuješ.', 'Koruny teď nedávej za nic.', 'Další řádky v Discount Gem Pack ani truhly a míčky přímo za gemy nekupuj.', 'Práh 70 000 ve Spend Gifts nech být, gemy na něj nemáš.'] },

  { id: 'eventy', nazev: 'Akce, které končí', o: 'x_g55', otazka: 'eventy',
    uvod: 'Konce jsou v 17:00. Co nevybereš ručně, propadne.',
    ukoly: [
      { id: 'ev-energie', o: 'x_g55', co: 'Utratit 160 energie', jak: 'Dokup energii za 60 gemů. Podruhé za 80 jen tehdy, když ti ještě zbývají raidy nebo chceš hrát Normal 97 ručně. Počítá se do několika akcí naráz. Pozor, úkol v Champions\' Christmas se nuluje až o půlnoci.', cena: '60 až 140 gemů denně', opak: 'den', do: '2027-01-02', otazka: 'farmeni' },
      { id: 'ev-defense', o: 'ev_defense', co: 'Hero Defense 2×', jak: 'V Pre-Battle Setup vyměň Bonnie za Rollu, ostatní nech. První pokus dej nejvyšší otevřené Stage, od Stage 7 zkus Wukonga místo Helixe.', kde: 'World → Events → Hero Defense', zisk: 'cíl 40 000 až 50 000 bodů: Prismastone klíče, gemy, úlomky hrdinů', cena: '2× 5 energie', opak: 'den', do: '2027-01-02', otazka: 'defense' },
      { id: 'ev-login', o: 'x_g46', co: 'Login Rewards: vybrat denní odměnu', jak: 'Stačí se každý den přihlásit. Sedmý den vychází na 30. 12.', kde: 'World → Events', zisk: 'ještě 1 000 Stellarite, gemy a Prismastone klíče', opak: 'den', do: '2027-01-02' },
      { id: 'ev-christmas900', o: 'x_g21', co: 'Champions\' Christmas: ze 675 na 900 XP', jak: 'Plň denní úkoly. Na 900 XP si vybereš Memoir kartu, hned ji zapni tlačítkem Activate.', kde: 'World → Events', do: '2026-12-28' },
      { id: 'ev-lucky-dohrat', o: 'x_g55', co: 'Lucky Ball: dohrát všechny hody', jak: 'Dragon truhly máš otevřené, takže míčky můžeš naházet. Další za gemy nekupuj.', kde: 'World → Events → Lucky Ball', zisk: 'vyjde to i na odměnu za 250 hodů', do: '2026-12-29' },
      { id: 'ev-ballshop', o: 'c_pet', co: 'Lucky Ball obchod: utratit 22 sobů', jak: '5 Pet klíčů za 20 sobů a Premium Coupon za 2. Udělej to až po posledním hodu. Klíče pak nech zavřené, počkají na Pet Chest Carnival. Rukavice ber, jen když přibudou další sobi.', kde: 'World → Events → Lucky Ball → Shop', cena: 'všech 22 sobů', do: '2026-12-30' },
      { id: 'ev-zvonky', o: 'c_relic', co: 'Golden Bell: Holy Relic Sourcestone 4×', jak: 'Každých 10 ponožek hned losuj, může padnout i 5 zvonků. Když zvonky zbudou, vezmi 1× Vision Stone (10). Oracle Chapter ne, ty dá Pirate Ship. Když jich nebude 40, vezmi Sourcestone, kolik to jde.', kde: 'World → Events → Golden Bell → Shop', cena: '40 zvonků, s Vision Stone 50', zisk: 'z 37 na 61, tedy celá náhodná Holy relikvie', do: '2027-01-02' },
      { id: 'ev-vybrat', o: 'x_g29', co: 'Vybrat všechny odměny', jak: 'Golden Bell, Hero Defense, Spend Gifts, Sigil a Celestite Carnival. Zbylou měnu utrať v jejich obchodech.', kde: 'World → Events', do: '2027-01-02', az: 'až 1. nebo 2. 1.', od: '2027-01-01T00:00Z' },
      { id: 'ev-passy', o: 'x_g46', co: 'Passy sezony 191: dohrát a Receive All', jak: 'Večer 24. 12. jsi byl na stupni 19. Projdi všechny tři passy a vyber, co svítí. Před koncem sezony to udělej ještě jednou.', zisk: 'Dragon a Prismastone klíče, gemy, úlomky S hrdinů', do: '2027-01-04', az: 'až 3. nebo 4. 1.', od: '2027-01-03T00:00Z' }
    ],
    nedelat: ['Oživení a balíčky v akcích nekupuj.', 'Dokupy v Up-close Dangers, Flying Bullets a Mystery Mine vynech.', 'Kvůli Lucky Ball neotvírej žádné další truhly.'] },

  { id: 'draci', nazev: 'Draci', o: 'x_dr_shadex', otazka: 'draci',
    uvod: 'Cíl je Shadex, Swordian a jeden SS drak. Truhly, Shadex i Magmar jsou hotové. Teď nic dalšího nespojuj a pošli mi snímek draků.',
    ukoly: [
      { id: 'dr-swordian', o: 'x_dr_swordian', co: 'Swordian na Perfect Epic', jak: 'Materiál budou dvě ze tří S soch v batohu: dva Necrogoni a zásobní Geogon. Proto je do té doby nespojuj.', kde: 'Equipment → Dragon Magic → Promote', cena: '2 S sochy v Epic', az: 'až padne první Swordian Epic' },
    ],
    nedelat: ['Další SS sochy zatím nespojuj, i když u nich svítí tečka.', 'Shadexe, Swordiana, Voideona, Thunderfrost Wings ani Mistariona nikdy nedávej jako materiál.', 'Zlaté A sochy mezi sebou nespojuj, Stormra slouží v Expedition.', 'Magii Mistariona nepouštěj, manu potřebuje Shadex a Magmar.'] },

  { id: 'mazlicci', nazev: 'Mazlíčci a Pet Park', o: 'p_penguin', otazka: 'mazlicci',
    uvod: 'Cíl je dnešní trojice Capy, Unicorn a Penguin až do Mythic. Brzdí ji Pet Awakening Core, proto ho nedávej jinam. Pet truhly nech zavřené.',
    ukoly: [
      { id: 'pet-carnival', o: 'c_pet', co: 'Pet klíče otevřít až v Pet Chest Carnival', jak: 'Máš jich 13 a s Lucky Ball jich bude 18. Carnival vrací asi pětinu klíčů. Zvýšená šance je u Pet truhly pořád a klíče nepropadají, takže čekáním o nic nepřijdeš.', kde: 'Shop → Chests → Pet Chest', zisk: '2 až 3 klíče zpátky', az: 'až poběží Pet Chest Carnival, odhadem polovina února až začátek března', otazka: 'klice' },
      { id: 'pet-penguin', o: 'p_penguin', co: 'Polar Penguin King na Lv.80', jak: 'Chybí mu jediný level. Pet Snack dá Pirate Ship za 200. Bonus platí pro všechny hrdiny.', kde: 'Equipment → Pet → Upgrade', cena: '600 Pet Snack a 500 000 zlata', zisk: 'Damage to Mobs +5 %' },
      { id: 'pet-frog', o: 'p_frog', co: 'Fiery Frog: třetí fialová hvězda', jak: 'Nejdřív kup v Pet Shopu 2× Fiery Frog Shard, tím budeš mít 30 ze 30.', kde: 'World → Estate → Pet Shop, potom Equipment → Pet', cena: '30 ze 127 mincí', zisk: 'skill Pyromaniac', do: '2026-12-27' },
      { id: 'pet-obrana', o: 'xm_wolf', co: 'Monster Arena: upravit obranu', jak: 'Fire Lizarda vyměň za Wolfhounda a dej ho dopředu, Skeleton Archera přesuň dozadu. Rock Puppet, One-eyed Bat a Skeleton Soldier zůstanou. Stačí jednou.', kde: 'World → Estate → Pet Park → Arena → Defense Settings', cena: 'zdarma', otazka: 'petpark' },
      { id: 'pet-vejce2', o: 'x_m_firedemon', co: 'Líhnout vejce s Crit Damage, která padnou', jak: 'Přednost mají Fire Demon (na další hvězdu chybí jediné vejce), Ice Mage, Skull Wizard a Scarlet Mage. Nejspíš přijdou z náhodných vajec, odhadem jednou za tři až čtyři dny. Z raidů Normal 94 zhruba jednou za dva týdny, v Normal 101 nepadají. Když žádné nemáš, líhni Rage Golema do arény.', kde: 'World → Estate → Hatchery', zisk: 'Crit Damage', az: 'až se vylíhnou 2× Ice Worm a 2× Queen Bee', otazka: 'petpark' },
      { id: 'pet-unicorn90', o: 'p_unicorn', co: 'Empyrean Unicorn na Lv.90', jak: 'Pet Snack ti po Penguinovi zbude a nic lepšího na něj nečeká.', kde: 'Equipment → Pet → Upgrade', cena: '700 Pet Snack a 1 mil. zlata', zisk: 'Attack +60, HP +297', az: 'po Penguinovi na Lv.80' },
      { id: 'pet-penguin-hvezda', o: 'x_g35', co: 'Polar Penguin King: modrá hvězda', jak: 'Máš 25 ze 30 úlomků. Ze 16 Core si 10 nech na něj, je první v pořadí.', kde: 'Equipment → Pet', cena: '10 Core', zisk: 'skill Penguin Sword', az: 'až bude 30 úlomků' },
      { id: 'pet-unicorn', o: 'p_unicorn', co: 'Empyrean Unicorn: další hvězda', jak: 'Máš 45 z 50 úlomků. Přednost má v obchodě Gourmet Feast, až se vrátí.', kde: 'Equipment → Pet', zisk: 'Attack +149 a HP +746', az: 'až bude 50 úlomků' }
    ],
    nedelat: ['Pet truhly teď neotvírej, zisk z nich nikam neuteče.', 'Nightstar Cat hvězdu nedávej. Stojí 4 Core a ty patří Penguinovi, Unicornovi a Capy.', 'Firebask Phoenix a Starfire Fox nezačínej, máš 3 z 80 úlomků.', 'Odpočívající mazlíčky přes Lv.40 nelevluj.', 'V Pet Parku neplať Lucky Machine, Mystery Chest ani volná vejce.', 'Hero 27, 24 ani 21 kvůli vejcím nefarmi. Level 111 by se zdržel asi o šest dní a šance je podobná jako v Normal 90.'] },

  { id: 'runy', nazev: 'Runy', o: 'm_rune', otazka: 'runy',
    uvod: 'Nasazené sady neměň, jsou dobré. Toč jen k nejbližší pevné odměně, zbytek Runes počká na Rune Lv.15.',
    ukoly: [
      { id: 'runy-power-900', o: 'r_power', co: 'Power: 50 pokusů na 900', jak: 'Odměna za počet pokusů zůstane napořád.', kde: 'Talent → Rune → Forge', cena: '250 z 1 458 Runes a 250 000 zlata', zisk: 'Attack +30' },
      { id: 'runy-courage-800', o: 'r_courage', co: 'Courage: 50 pokusů na 800', jak: 'Potom přestaň, 958 Runes ti zůstane.', kde: 'Talent → Rune → Forge', cena: '250 Runes a 250 000 zlata', zisk: 'Attack +30' },
      { id: 'runy-lv15-zbytek', o: 'r_recovery', co: 'Zbytek Runes', jak: 'Nejdřív Power do 1 000, potom Courage. Každých 50 pokusů dá Attack +30.', kde: 'Talent → Rune → Forge', az: 'až bude Rune na Lv.15' }
    ],
    nedelat: ['Swap dej jen u sady, která má lepší procenta než dnešní. Vysoké pevné číslo na prvním řádku klame.', 'Runes za gemy nekupuj.'] },

  { id: 'systemy', nazev: 'Relikvie, Empyrium, křídla', o: 'c_relic', otazka: 'systemy',
    uvod: 'Tři hvězdy relikvií máš hotové. Levely nespěchají, Starlight Stone máš 2 827 a nic mu neuteče.',
    ukoly: [
      { id: 'rel-levely', o: 'c_relic', co: 'Levely relikvií', jak: 'Challenger Headband na +17, Pirate\'s Shank na +17, potom Spirit Bait Pouch, Talon Pendant a Dragon Eye na +12.', kde: 'Talent → Relic → Enhance', cena: 'nejvýš 2 590 Starlight Stone' },
      { id: 'emp-scepter1', o: 'e_scepter', co: 'Stardust Scepter na ★1', jak: 'Máš 7 úlomků. Pět jich je každý týden v Clan Shopu za 5 000 bodů, další od 27. 12. 17:00. Cenu ve zlatě ukáže okno, možná bude nižší.', kde: 'Equipment → Empyrium', cena: '30 úlomků, 2 000 Glittersand a asi 2,65 mil. zlata (?)', zisk: 'Attack +160, HP +800', az: 'až bude 30 úlomků', otazka: 'empyrium' },
      { id: 'emp-die', o: 'e_die', co: 'Die of Destiny do druhého slotu', jak: 'Máš 45 úlomků, za 60 ji odemkneš. Ber náhodné S úlomky Empyria v akcích, v Clan Shopu teď nejsou. Na ★1 bude chtít další úlomky, asi 5 000 Glittersand a 6,6 mil. zlata (?).', kde: 'Equipment → Empyrium', cena: '60 úlomků', az: 'až bude 60 úlomků', otazka: 'empyrium' },
      { id: 'kr-nocturne', o: 'w_nocturne', co: 'Nocturne Wings na Lv.90', jak: 'Všechno Winged Breath dávej sem. Na další level chybí 132.', kde: 'Equipment → Wings', zisk: 'Attack +300', az: 'průběžně, teď Lv.70' }
    ],
    nedelat: ['Winter Wings nelevluj.', 'Evernight Lamp ani Radiant Globe za gemy nekupuj.', 'Goldwish Cudgel dál nežeň, na ★1 chybí 54 úlomků a pečeť chce Wukonga ★7.'] },

  { id: 'totemy', nazev: 'Totemy, sigily, oltář', o: 'tt_equip', otazka: 'totemy',
    uvod: 'Tři žluté totemy máš na +4 a popela zbývá asi 2 700. Krabice počkají na pátou a šestou pozici.',
    ukoly: [
      { id: 'tot-griffin4', o: 'tt_jewel', co: 'Žlutý Griffin\'s Heart na +4', jak: 'Jen když po porovnání zůstal nasazený on. Když zůstal fialový, dej Nebudu a popel nech.', kde: 'Talent → Totem → Enhance', cena: '220 popela' },
      { id: 'sig-bouncy3', o: 'sk_bouncy', co: 'Bouncy Wall na ★3', jak: 'Potřebuje 15 Oracle Chapter (červená kniha), máš 7. Zbylé knihy nech na další Legendary sigily.', kde: 'Equipment → Sigil', cena: '15 Oracle Chapter', zisk: 'Damage to Mobs +150 a HP +140', az: 'po koupi balíčku Pirate Ship za 700', otazka: 'systemy' },
      { id: 'sig-toxicstrike', o: 'c_sigil', co: 'Toxic Strike: Evolve', jak: 'Je to první ze tří kroků k Infinite Swordlight. Potom přijde Bolt Strike a Blazing Strike, na ně chybí dva Vision Stone a 27 úlomků Blazing Strike.', kde: 'Equipment → Sigil', cena: '30 úlomků a 1 Vision Stone', zisk: 'Toxic Strike může dávat kritické zásahy', otazka: 'systemy' },
      { id: 'olt-57', o: 'o_equip', co: 'Equipment Altar na 57', jak: 'Bloodthirst Stone máš 259, přijdou samy. Nech na něj 400 svitků zbroje.', kde: 'Talent → Altar', cena: '350 kamenů a 400 svitků zbroje', zisk: '+22 Attack a +108 HP', az: 'až bude 350 kamenů', otazka: 'oltare' }
    ],
    nedelat: ['Krabice totemů nech zavřené: jedna je na místo po N100-40, druhá po N120-20, třetí na nejslabší místo a čtvrtá do zásoby.', 'Bloodthirst Stone nekupuj za gemy ani za klanové body.', 'Další Vision Stone nedávej do Rare sigilů jen proto, že u nich svítí tečka.'] },

  { id: 'vybava', nazev: 'Výbava: další kroky', o: 'i_warplate', otazka: 'vybava',
    uvod: 'Cíl jsou čtyři SS kusy: Warplate (máš), Trident, a potom prsten a náramek podle toho, který složíš dřív. Trident teď brzdí obyčejné zbraně.',
    ukoly: [
      { id: 'vyb-bracelet104', o: 'i_bracer', co: 'Bracelet na Lv.104', jak: 'Máš 6 086 svitků a nic lepšího na ně nečeká. Kdyby poslední level nevyšel, skonči na 103. Až budeš jednou kovat Warbracer, Downgrade za 500 gemů materiál vrátí.', kde: 'Equipment → Bracelet → Upgrade', cena: 'asi 5 600 svitků a 5 mil. zlata', zisk: 'základní Attack +104', otazka: 'cenik' },
      { id: 'vyb-locket106', o: 'i_talisman', co: 'Locket na Lv.106', jak: 'Jeden level. Kdyby svitky nestačily, nech to na příště.', kde: 'Equipment → Locket → Upgrade', cena: 'asi 1 700 svitků a 1,5 mil. zlata', zisk: 'základní Max HP +100', otazka: 'cenik' },
      { id: 'vyb-ref-bracelet', o: 'i_bracer', co: 'Refine: Bracelet', jak: 'Lišta je plná a chce obyčejný Perfect Epic náramek. Dva takové ale nejdřív potřebuje Warbracer a jeho záloha. S kus tam nedávej.', kde: 'Equipment → Bracelet → Refine', az: 'až budeš mít obyčejný Perfect Epic náramek navíc, po Warbraceru i záloze' },
      { id: 'vyb-ref-weapon', o: 'i_might', co: 'Refine: Weapon', jak: 'Lišta je plná, hra ale nabízí jen S zbraně z Tridentu. Ty tam nedávej.', kde: 'Equipment → Weapon → Refine', az: 'až po Tridentu, až budeš mít obyčejnou Perfect Epic zbraň navíc' },
      { id: 'vyb-trident', o: 'k_spearS', co: 'Divine Insight: Trident', jak: 'Chybí jediná S zbraň (Expedition Fist nebo Celestial Might, druhou dá krabice) a 10 obyčejných Epic zbraní: 4 libovolné a dvě trojice stejného názvu. V den kování sniž kladivo na Mythic (Quality Down) a rozeber přebytky na rudu.', kde: 'Equipment → Blacksmith → Divine Arms Smithing', cena: '2 500 Soulsmith Essence (máš 1 714) a 500 až 1 000 gemů', az: 'až budou zbraně, odhadem leden až únor', otazka: 'trident' },
      { id: 'vyb-trident1', o: 'x_void_fragment', co: 'Trident na Mythic +1', jak: 'Největší skok po výrobě: víc poškození nad 50 % HP, pod 50 % léčení 20 % HP a slabší další rána. Chce S zbraň v Ancient Legendary. Demon King Spearshield máš v Legendary, chybí 2 další na Epic. Flawless Divinite, který máš, dostane ten kus, na který budou dřív S kusy: Trident, nebo Warplate.', cena: 'Flawless Divinite (máš 1; další stojí 300 Void Fragment)', az: 'po výrobě Tridentu', otazka: 'trident' },
      { id: 'vyb-warplate1', o: 'k_warplate11', co: 'SS zbroj na Mythic +1', jak: 'Flawless Divinite máš, Armor Fuse Material taky (jestli ho recept vezme, není jisté). Chybí tři stejné S zbroje na Epic, buď Expedition Plate, nebo Demon King Warplate, a k nim 6 obyčejných Epic zbrojí. Obyčejné Perfect Epic zbroje stačí dvě, máš čtyři. Demon King je lepší cesta, padá ze stejné zvýšené sady jako Spearshield a prsten.', cena: 'S zbroj v Ancient Legendary', az: 'až po Tridentu a s hotovou S zbrojí', otazka: 'sszbroj' },
      { id: 'vyb-warsignet', o: 'x_ss_warsignet', co: 'Třetí SS kus: prsten Warsignet', jak: 'Půjde do něj Celestial Band M+2 a Ancient Legendary. Chybí 2 Demon King Ring v Epic a 6 obyčejných Epic prstenů. Nestojí žádné Void Fragment. Nejdřív se podívej, jestli ho kovárna už nabízí.', kde: 'Equipment → Blacksmith → Divine Arms Smithing', cena: '2 500 Soulsmith Essence a nejspíš 500 gemů', az: 'po Tridentu, odhadem do léta' },
      { id: 'vyb-warbracer', o: 'x_ss_warbracer', co: 'Čtvrtý SS kus: náramek Warbracer', jak: 'S kusy na samotný Warbracer máš. Přijdeš ale o Collision Damage Resistance 20 % z Celestial Bracer, proto si nejdřív postav druhý na Legendary jako zálohu. Na tu chybí 1 Celestial Bracer v Epic.', kde: 'Equipment → Blacksmith → Divine Arms Smithing', cena: '2 500 Soulsmith Essence, 500 gemů a se zálohou 8 obyčejných Epic, 2 Perfect Epic a 1 Legendary náramek (ten máš)', az: 'po Tridentu; může být hotový dřív než Warsignet' },
      { id: 'vyb-kniha2', o: 'i_book', co: 'Enlightenment na Mythic +2', jak: 'Nejdřív slož Giant\'s Contract a Arcanum of Time (obě Legendary) do jedné Ancient Legendary knihy, potom ji dej do Enlightenment. Před potvrzením zkontroluj materiál: Celestial Codex a Demon King Grimoire jsou S kusy a zůstanou.', kde: 'Equipment → Blacksmith → Fuse Equipment', cena: '2 Legendary knihy, jinde je nepotřebuješ', zisk: 'silnější efekt knihy' }
    ],
    nedelat: ['Obyčejné prsteny, náramky a zbroje taky nerozebírej. Common až Rare slučuj po třech na Epic, budou z nich SS kusy.', 'Zbraně nerozebírej, ani nízké kvality. Neobětuj je na oltáři a nedávej do Refine.', 'S kusy nikam nedávej. Fuse All nepoužívej.', 'Kovárna → Exchange na zbraně ne: ze dvou udělá jednu a stojí gemy.', 'Quality Down na kladivu až v den, kdy budeš kovat Trident.', 'Dragon\'s Ring, Laser Bat a Bone Warrior dál nezvedej, Void Fragment patří Tridentu.'] },

  { id: 'jewely', nazev: 'Drahokamy', o: 'x_g47', otazka: 'drahokamy',
    uvod: 'Přeskládáním zvedneš Ring 1 i Bracelet na stupeň 28 zadarmo. Sloučení ale nejde vrátit.',
    ukoly: [
      { id: 'jew-foto', o: 's_jewel_levely', co: 'Vyfotit všech devět kusů', jak: 'Než cokoli sundáš. Podle fotek vrátíš kameny na místo, ale jen dokud nic nesloučíš. Sloučení vrátit nejde.', kde: 'Equipment → kus → Jewel' },
      { id: 'jew-ring28', o: 'i_band', co: 'Ring 1 na stupeň 28', jak: 'Cíl: 2× Topaz 7, Amber 7, Amethyst 7. Druhý Topaz 7 slož ze dvou Topaz 6 z Ring 2, Amber 7 z Amber 6 v Ring 1 a Ring 2, Amethyst 7 ze dvou Amethyst 6, které už v Ring 1 jsou.', kde: 'Equipment → kus → Jewel', zisk: 'Attack Speed +20 % při plném HP' },
      { id: 'jew-bracelet28', o: 'i_bracer', co: 'Bracelet na stupeň 28', jak: 'Cíl: Calaite 7, Lapis 7, 2× Emerald 7. Calaite a Lapis slož z Lv.6 kamenů v Bracelet a Spirit 2, Emerald 7 vezmi ze Spirit 2 a z Armoru. Do Armoru přijde Emerald 6 ze Spirit 2. Prázdná místa doplň ze zásoby.', kde: 'Equipment → kus → Jewel', zisk: 'víc útoku po kritickém zásahu (?)' }
    ],
    nedelat: ['Random Lv.7 Jewel za 45 000 klanových bodů nekupuj, druh je náhodný.', 'Tlačítko „Opravit“ v nastavení umí sundat všech 36 kamenů naráz.'] },

  { id: 'hrdinove', nazev: 'Hrdinové a Hero Assist', o: 'h_wukong', otazka: 'hrdinove',
    uvod: 'Hlavní cíl je Wukong v Hero Assist na Lv.30. Chybí mu 28 úlomků a 12 fialových Trialstone.',
    ukoly: [
      { id: 'hrd-wukong30', o: 'h_wukong', co: 'Wukong v Hero Assist na Lv.30', jak: 'Máš 32 z 60 úlomků a 38 z 50 fialových Trialstone. Z každé krabice s úlomky S hrdiny ber Wukonga. Fialové Trialstone nedávej nikomu jinému.', kde: 'Hero → Wukong → Hero Assist', cena: '60 úlomků Wukonga, 50 fialových Trialstone a 60 000 zlata', zisk: 'Attack +85, HP +340, po zásahu Attack +20 % a Dodge +10 % na 3,5 s', az: 'až bude 60 úlomků, odhadem leden až únor' },
      { id: 'hrd-dg20', o: 'h_dragongirl', co: 'Dragon Girl v Hero Assist na Lv.20', jak: 'Po ★3 chce dalších 40 úlomků. Dají je Luxury krabice, 2 oranžové a běžný přísun.', kde: 'Hero → Hero Assist', cena: '40 úlomků, 20 fialových Trialstone a 20 000 zlata', zisk: 'všem Attack +260', az: 'po Wukongovi na Lv.30' },
      { id: 'hrd-aquea20', o: 'h_aquea', co: 'Aquea v Hero Assist na Lv.20', jak: 'Chybí jí 17 úlomků. Krabice na ni nedávej, patří Dragon Girl.', kde: 'Hero → Hero Assist', zisk: 'všem Attack +200 (?)', az: 'až úlomky přijdou samy' },
      { id: 'hrd-shari', o: 'h_shari', co: 'Shari v Hero Assist na Lv.40', jak: 'Má 105 ze 120 úlomků a 33 ze 100 zelených Trialstone. Tři fialové krabice dají asi 12 úlomků, zbytek přijde běžně.', kde: 'Hero → Hero Assist', cena: '120 úlomků, 100 zelených Trialstone a 120 000 zlata', zisk: 'všem Damage to normal enemies +5 %', az: 'až bude 100 zelených Trialstone' },
      { id: 'hrd-onir', o: 'x_h_onir', co: 'Onir na ★7', jak: 'Soulstones teď patří fialovým Trialstone pro Wukonga, Onir přijde na řadu potom.', kde: 'World → Cargo Ship → Soulstone Shop', zisk: 'všem Projectile Resistance +10 %', az: 'po Wukongovi a Shari', otazka: 'onir' },
      { id: 'hrd-wukong40', o: 'h_wukong', co: 'Wukong v Hero Assist na Lv.40', jak: 'Úlomky pošli sem dřív než do hvězd. Bonus platí pro všechny hrdiny.', kde: 'Hero → Wukong → Hero Assist', cena: 'asi 90 úlomků a 100 fialových Trialstone (?)', zisk: 'všem Damage to Bosses +15 %', az: 'po Lv.30, odhadem do léta' },
      { id: 'hrd-wukong', o: 'h_wukong', co: 'Wukong na ★5', jak: 'Bere stejné úlomky jako Hero Assist, proto až po něm. Nech si na něj Evolution Chip a 300 000 zlata.', kde: 'Hero → Wukong', zisk: 'skilly 72 Forms a Monkey Mirage', az: 'až po Hero Assist Lv.40' }
    ],
    nedelat: ['Fialové Trialstone nedávej Taize ani Elaine, i když u nich svítí šipka. Na Lv.10 pomůžou jen samy sobě.', 'Krabice s úlomky zatím neotvírej. Dragon Girl ve fialových není, ty jsou pro Shari.', '45 mil. zlata nech ležet na level 111.'] },

  { id: 'truhly', nazev: 'Klíče a truhly', o: 'x_key_prisma', otazka: 'klice',
    uvod: 'Klíče otevírej jen v akci, která za otevírání něco vrací, a až její poslední den. Výjimky jsou dvě: truhlu zdarma ber vždycky a Prismastone otevírej poslední den souběhu Rebate se správnou zvýšenou sadou. Když Rebate nepřijde do poloviny března, využij nejbližší okno Expedition nebo Celestial. Klíče nepropadají.',
    ukoly: [
      { id: 'tr-wish2', o: 'x_g54', co: 'Wish: místo Bone Warrior dát Stalker Staff', jak: 'Na zbraně jde nastavit jen jeden kus. Stalker Staff chybí do Epic poslední. Shadow Robe nech kvůli zbroji. Platí i na Quick Raid v Normal a Hero.', kde: 'Shop → Chests → Wishes', cena: 'zdarma', zisk: 'rychleji trojice stejných zbraní na Trident', otazka: 'trident' },
      { id: 'tr-prisma-rebate', o: 'x_key_prisma', co: 'Prismastone klíče: až v Prismastone Chest Rebate', jak: 'Máš jich 225 a s Pirate Ship 245. Rebate vrátí asi pětinu klíčů a k tomu někdy S kus. Zbraň teď stejně nespěchá, chybí ti i 10 Epic zbraní. V Rebate otevírej, když je zvýšená Expedition nebo Celestial, dokud nepadne Expedition Fist nebo Celestial Might. Zbytek nech na zvýšenou Demon King.', kde: 'Shop → Chests → Prismastone Chest', zisk: 'asi 30 až 45 klíčů zpátky; šance na zbraň 61 až 74 %', az: 'až přijde Rebate, odhadem 20. 1. až 8. 3. Když nepřijde do poloviny března, otevři je v nejbližší zvýšené Expedition nebo Celestial', otazka: 'klice' },
      { id: 'tr-krabice-zbran', o: 'x_krabice_zbran', co: 'Otevřít krabici S zbraně', jak: 'Padne Expedition Fist → vyber Celestial Might. Padne Celestial Might → vyber Expedition Fist. Když padne jen Demon King Spearshield nebo nic, krabici nech zavřenou.', kde: 'Equipment → Gift Pouch', az: 'až padne Expedition Fist nebo Celestial Might', otazka: 'trident' },
      { id: 'tr-dragon-zbytek', o: 'x_key_dragon', co: 'Dragon klíče: zbytek na příští zvýšenou šanci', jak: 'Zbylo jich asi 80 a do 4. 1. přibude z passů asi 30. Otevři je, až zase poběží zvýšená šance na draka, nejlíp spolu s Lucky Ball.', kde: 'Shop → Chests → Dragon Chest', zisk: 'cesta ke Swordianovi', az: 'odhadem polovina února až začátek dubna', otazka: 'dragonklice' },
      { id: 'tr-relic40', o: 'c_relic', co: 'Relic klíče: držet 40', jak: 'Máš 34 a s Pirate Ship jich bude 43. Čtyřicet je na Relic Chest Rebate, někdy je v něm za 40 otevření relikvie Radiant. Co bude navíc, otevři po deseti v akci, která má úkol na Relic truhly: Surprise Cache nebo Mystarium.', kde: 'Shop → Chests → Relic Chest', az: 'Rebate odhadem 1. až 5. 2.', otazka: 'klice' },
      { id: 'tr-manor-rebate', o: 'c_estate', co: 'Manor klíče: otevřít až v Estate Hiring Rebate', jak: 'Máš 9, na zaručeného Epic dělníka je potřeba 15 otevření. Do té doby kupuj každý týden 2 v Estate Shopu.', kde: 'World → Estate', zisk: 'Epic dělník a část klíčů zpátky', az: 'odhadem 1. až 5. 2., nejpozději konec března', otazka: 'klice' },
      { id: 'tr-sigil-carnival', o: 'c_sigil', co: 'Sigil klíče: počkat na další Sigil Carnival', jak: 'Máš 2. Ten běžící už nedoháněj, na další odměnu chybí 20 otevření.', kde: 'Shop → Chests → Sigil Chest', az: 'odhadem 23. 2. až 28. 3.', otazka: 'klice' }
    ],
    nedelat: ['Prismastone, Pet ani Relic truhly teď neotvírej, i když u nich svítí tečka.', 'Demon King Spearshield z krabice nevybírej.', 'Klíče za gemy nekupuj.'] },

  { id: 'den', nazev: 'Každý den', o: 's_daily', otazka: 'rutina',
    uvod: 'Tyhle úkoly se samy odškrtnou zpátky vždycky v 17:00, kdy začíná nový herní den.',
    ukoly: [
      { id: 'den-klan', o: 'x_g25', co: 'Clan otevřít jako první', jak: 'Teprve potom se počítají Clan Quests. Rovnou zrychli všem vejce a odehraj Monster Treasure (2 energie).', kde: 'World → Clan', opak: 'den' },
      { id: 'den-karty', o: 'x_g11', co: 'Denní gemy z karet', jak: 'Supply Pack zdarma, 50 gemů a úlomek z Permanent Privilege Card, VIP Sub a Value Sub.', kde: 'Shop', opak: 'den' },
      { id: 'den-pray', o: 'x_talent', co: 'Modlitba a hned potom Hero Patrol', jak: 'Modlitba zdarma zvedne na pár hodin šanci na kořist, proto Patrol vybírej až po ní.', kde: 'Talent → Altar → Pray', opak: 'den' },
      { id: 'den-maze', o: 'ev_maze', co: 'Ancient Maze, oba vstupy', jak: 'Druhý vstup kup vždycky. Je to skoro jediný zdroj Soulstones a ty teď chceš na fialové Trialstone.', kde: 'World → Events', cena: '20 energie a 100 gemů', opak: 'den', dny: [1, 3, 5, 0], otazka: 'denni' },
      { id: 'den-duo', o: 'ev_duo', co: 'Hero Duo, 3 hry zdarma', jak: 'Vezmi Iris, Blazo nebo Melindu. Odměna je jen za první tři hry.', kde: 'World → Events', zisk: 'až 30 gemů za hru', opak: 'den', dny: [2, 4, 6, 0], otazka: 'denni' },
      { id: 'den-expedice', o: 'ev_expedition', co: 'Expedition: co nejvíc pater', jak: 'XP je tu zadarmo, do patra 1 520 v Normal i Hero asi 60 mil. To jsou skoro dva dny k levelu 111. Začni v Normal od patra 1 426. Do patra 1 520 tam leží pět kusů Perfect Epic a pět kusů Epic výbavy, může z nich být zbraň na Trident.', kde: 'vpravo od Play', opak: 'den', otazka: 'posun' },
      { id: 'den-raid94', o: 'x_g58', co: 'Quick Raid: Normal 94', jak: 'Rada se změnila z Normal 87: N94 dá o 5 % víc XP, stejnou zbraň a náramek a vejce s Crit Damage v ní padají taky. Jakmile dohraješ Normal 101, přepni na ni. Level 111 vyjde asi na 5. až 7. ledna. Když raidy dojdou, hraj ručně nejvyšší kapitolu. Nejdřív ale odehraj, co ten den běží: Flying Bullets (út, čt, so, ne) nebo Up-close Dangers (po, st, pá, ne). Dají za energii dvakrát až třikrát víc XP.', opak: 'den', otazka: 'farmeni' },
      { id: 'den-estate', o: 'c_estate', co: 'Estate: Collect All a 3 objednávky', jak: 'V Exchange ber jen nabídky ×3 a hledej je i u ostatních přes Visit. Plať hlavně šedými ingoty a zlatými medailemi.', kde: 'World → Estate', opak: 'den' },
      { id: 'den-farma', o: 'x_vejce', co: 'Pet Park: vejce, cizí farmy, aréna', jak: 'Dvakrát zrychli vejce reklamou, navštiv 5 cizích farem a odehraj 3 zápasy v Monster Arena zdarma.', kde: 'World → Estate → Hatchery / Pet Park', opak: 'den', otazka: 'petpark' },
      { id: 'den-stage7', o: 'x_g29', co: 'Vybrat 7 Stage Rewards', jak: 'Neber všechny naráz. Je v nich energie a nad 40 se přestane sama doplňovat.', kde: 'World → truhla pod kapitolou', zisk: 'gemy, energie a klíče' },
      { id: 'den-questy', o: 's_week', co: 'Daily Quests: vybrat truhly', jak: 'Stačí 150 Activity. Úkol s nákupem vynech.', kde: 'Quests', opak: 'den' }
    ],
    nedelat: ['Quick Raid nejezdi v Hero 27 ani 24 kvůli vejcím, dají jen asi 40 % XP.'] },

  { id: 'estate', nazev: 'Estate', o: 'c_estate', otazka: 'estate',
    uvod: 'Přírůstky jsou malé, ale skoro zadarmo. Materiál na ně ti leží ladem. Nejvíc dají nová místa na dělníky.',
    ukoly: [
      { id: 'est-desert2', o: 'es_desert', co: 'Desert Ruins: Promote na ★★', jak: 'Modré kameny stačí jen na jednu budovu. Desert Ruins má přednost před Blacksmithem, protože otevře místo na dělníka.', kde: 'World → Estate → Desert Ruins → Promote', cena: '80 modrých Alchemist Stone (máš 80)', zisk: 'místo na dělníka, Damage to Ranged Units 1 → 2 %' },
      { id: 'est-richard', o: 'ew_richard', co: 'Richard do Desert Ruins', jak: 'Je to jeho budova, takže přidá i výrobu. Mia, Jessica, Kevin a Lily zůstanou, kde jsou.', kde: 'World → Estate → Desert Ruins → místo na dělníka', zisk: 'Max HP +1 130', az: 'po Promote na ★★' },
      { id: 'est-plany', o: 'es_design', co: 'Estate Shop: 10× Random Estate Building Design', jak: 'Padne asi 120 zelených plánků. Na Desert Ruins Lv.40 jich chybí 104.', kde: 'World → Estate → Estate Shop', cena: '2 000 z 6 168 mincí', do: '2026-12-27' },
      { id: 'est-s-epic', o: 'o_equip', co: 'Šetřit mince na Random S Grade Epic equipment', jak: 'Po pláncích už kupuj jen Manor Key, a to do 15 kusů. Přibývá asi 210 mincí denně, takže 16 000 bude asi začátkem března. Zboží se po dvou týdnech střídá, teď tam výbava není.', kde: 'World → Estate → Estate Shop', cena: '16 000 mincí', zisk: 'náhodný S kus výbavy', az: 'až bude 16 000 mincí a výbava v nabídce' },
      { id: 'est-desert40', o: 'es_desert', co: 'Desert Ruins na Lv.40 a dál na 49', jak: 'Plánky chce jen level 40. Další až do 49 stojí jen Iron a Leather, kterých máš dost.', kde: 'World → Estate → Desert Ruins', cena: '400 zelených plánků (máš 296), 13 600 Iron, 9 650 Leather', zisk: 'do Lv.49 asi +2 200 Max HP', az: 'až bude 400 zelených plánků' },
      { id: 'est-jewel2', o: 'es_jewel', co: 'Jewel Tower: Promote na ★★', jak: 'Na nové místo dej Johna, je to jeho budova. Starší rada šetřit fialové kameny na Exchange neplatí.', kde: 'World → Estate → Jewel Tower → Promote', cena: '80 fialových Alchemist Stone (máš 56)', zisk: 'další místo na dělníka, Jewel Base Stats 1 → 2,5 %', az: 'až bude 80 fialových kamenů' },
      { id: 'est-blacksmith2', o: 'es_blacksmith', co: 'Blacksmith: Promote na ★★', jak: 'Místo na dělníka už má, dá jen procento navíc.', kde: 'World → Estate → Blacksmith → Promote', cena: '80 modrých Alchemist Stone', zisk: 'Damage to Ground Units 1 → 2 %', az: 'až se znovu nasbírá 80 modrých kamenů' }
    ],
    nedelat: ['Exchange dál nelevluj. 42 000 Wood a 42 000 Amethyst dá jen Max HP +93.', 'Random Alchemist Stone za 1 000 mincí nekupuj, padnou z něj jen asi 3 modré a 1 fialový.', 'Manor klíče neotvírej, počkají na Estate Hiring Rebate.'] },

  { id: 'kapitoly', nazev: 'Kapitoly', o: 'x_g58', otazka: 'posun',
    uvod: 'Cíl je do 2. 1. Normal 100, místnost 40. Do té doby Golden Bell ubírá příšerám v Normal 17 % útoku i HP. Nejtěžší jsou N99 a N100. Za nimi mají příšery míň HP, ale útok do N107 roste na 139 % proti N95, takže pokračuj, dokud to půjde.',
    ukoly: [
      { id: 'kap-n97', o: 'st_tL', co: 'Normal 97 a 98', jak: 'N97 má 50 místností a je podobně silná jako N95, N98 je jen 10 bossů. Každý pokus dá asi o dvě třetiny víc XP než raid za stejnou energii. Magii Shadexe střídej s nesmrtelností Frothy Capy. Ber Ricochet, Attack Speed, Multishot a nezranitelnost.', do: '2027-01-02' },
      { id: 'kap-n100-totem', o: 'tt_dragon', co: 'Normal 99 a 100: pátý totem', jak: 'Nejtěžší dvě kapitoly na cestě. N100 má proti N95 dvojnásobné HP i útok. Stačí dojít do místnosti 40, pátý totem si pak vyber z připravené krabice. Když to do 2. 1. nepůjde, nech to být a vrať se po dalším vylepšení.', zisk: 'pátá pozice na totem', do: '2027-01-02', az: 'po Normal 98' },
      { id: 'kap-n101', o: 'st_w', co: 'Normal 101 a přepnout Quick Raid', jak: 'Deset bossů s třetinovými HP proti N95. Potom do ní dávej Quick Raid místo Normal 94.', zisk: '300 gemů, raid se zbraní a náramkem a o 5 % víc XP', az: 'po Normal 100', otazka: 'farmeni' },
      { id: 'kap-n107', o: 'x_g29', co: 'Normal 102 až 107', jak: 'Jdi, dokud to jde samo. HP mají příšery menší než v N95, útok pomalu roste.', zisk: '200 až 300 gemů za kapitolu', az: 'po Normal 101', otazka: 'posun' },
      { id: 'kap-h63-po', o: 'st_k', co: 'Hero 63', jak: 'Naposledy 5/10 (21. 12.). Bonus z Golden Bell tu neplatí.', az: 'po 2. 1.', od: '2027-01-02T16:00Z' },
      { id: 'kap-i12-po', o: 'st_pisek', co: 'Dohrát Inferno 12', jak: 'Zbývá 10 místností. Místo Dragon\'s Ring zkus Bull Ring z batohu a u ďábla ber Through the Wall. Hru během Inferna nevypínej.', zisk: '5 úlomků Judgment Wings', az: 'po 2. 1.', od: '2027-01-02T16:00Z' },
      { id: 'kap-zkouska-raid', o: 'k_kolaz_batoh', co: 'Zkouška: 10× Hero 60 a 10× Inferno 11', jak: 'Zapiš, kolik padne zbraní a v jaké kvalitě. Inferno umí i Rare. Když jich bude aspoň jedna na pět raidů, farmíme zbraně na Trident tam. Než začneš, vyfoť mi okno Quick Raidu.', kde: 'World → kapitola → Quick Raid', cena: '100 energie, klidně na dva dny', zisk: 'víme, kde se Trident nasbírá nejrychleji', az: 'po levelu 111, do té doby má přednost XP', otazka: 'farmeni' }
    ],
    nedelat: ['Oživovat za gemy se vyplatí jen těsně před koncem kapitoly.', 'Sestavu na odolnost proti střelám teď nestav, příšery v N97 z ní 30 % ignorují.'] },

  { id: 'obchody', nazev: 'Obchody každý týden', o: 's_clan_shop', otazka: 'obchody',
    uvod: 'Samy se odškrtnou zpátky, když se obchod obnoví.',
    ukoly: [
      { id: 'ob-clan', o: 'x_kupon_dazzling', co: 'Clan Shop', jak: 'Každý týden v tomhle pořadí: Dazzling Coupon na Golden Eyes (3 000), 5 úlomků Stardust Scepter (5 000) a co zbude, šetři na úlomky Goldwish Cudgel (10 000). Nabídku jsem naposledy viděl 21. 12., koukni, co zbývá.', kde: 'World → Clan → Clan Shop', cena: '8 000 z 14 883 bodů', opak: 'tyden', den: 0 },
      { id: 'ob-estate', o: 'c_estate', co: 'Estate Shop: 2× Manor Key', jak: 'K tomu 10× plánky, ty jsou ve frontě Estate.', kde: 'World → Estate → Estate Shop', cena: '800 z 6 168 mincí', opak: 'tyden', den: 0 },
      { id: 'ob-soul-fialove', o: 'm_trial', co: 'Soulstone Shop: 15 fialových Eternal Trialstone', jak: 'Patří Wukongovi. Máš jen 8 Soulstones, takže nejdřív Ancient Maze. Kup je i po částech, 5 stojí 160.', kde: 'World → Cargo Ship → Soulstone Shop', cena: '480 Soulstones', az: 'až po pondělní obnově 28. 12.', od: '2026-12-28T16:00Z' },
      { id: 'ob-honor', o: 'ev_duel', co: 'Honor Shop', jak: 'Vajíčko zdarma. Honor Stones máš 798, šetři je na Shade – Crimson Blade, potom Void Fragment ×10 za 2 500. Každý týden na něj nevyjde, při polovině výher přibude asi 1 750 Honor Stones.', opak: 'tyden', den: 0 },
      { id: 'ob-weekly', o: 'x_void_fragment', co: 'Weekly Quests: vybrat', jak: 'Je v nich 5 Void Fragment, klíče a kupony.', kde: 'Quests', opak: 'tyden', den: 0 }
    ],
    nedelat: ['Void Fragment za 30 000 klanových bodů nekupuj.', 'Mysterious Mage: karty do 150 gemů ano, za 300 a víc ne.', 'Materiály ani Void Fragment v Soulstone Shopu nekupuj, Soulstones patří hrdinům.'] },

  { id: 'skiny', nazev: 'Skiny a outfity', o: 's_outfit', otazka: 'kupony',
    uvod: 'Kvůli skinům žádný balíček nekupuj. Na to, co se vyplatí, už kupony máš.',
    ukoly: [
      { id: 'skin-urasil', o: 'h_urasil', co: 'Koupit Urasil – Royal Knight', jak: 'Jediný fialový outfit, který teď dává smysl.', kde: 'Hero → Outfits', cena: '55 z 94 fialových', zisk: 'HP +150 všem' },
      { id: 'skin-zbrane', o: 'x_modstone', co: 'Skiny zbraní za Weapon Modstone', jak: 'Čtyři skiny s Attack dají bonus, i když tu zbraň nenosíš. Když hra ukáže cenu v gemech, nekupuj.', kde: 'Equipment → zbraň → tričko', cena: '2 850 z 3 050 Weapon Modstone', zisk: 'dohromady Attack +660 (?)' },
      { id: 'skin-rolla', o: 'h_rolla', co: 'Šetřit zlaté kupony na Rolla – Ice Empress', jak: 'Máš 22, chybí 48.', kde: 'Hero → Outfits', cena: '70 zlatých', zisk: 'Attack +100 všem', az: 'až bude 70 zlatých kuponů' },
      { id: 'skin-golden', o: 'x_kupon_dazzling', co: 'Golden Eyes na Lv.30', jak: 'Všechny červené kupony (Dazzling) jdou sem. Máš 8 a Clan Shop prodává 1 týdně.', kde: 'Hero → Outfits', cena: '16 Dazzling', zisk: 'Wukong Attack +3 %', az: 'až bude 16 Dazzling' }
    ],
    nedelat: ['Vedlejší outfity nelevluj na 10 a 15. Všem hrdinům dávají něco jen levely 5, 20, 40, 60 a 80.', 'Zlaté kupony dávej za nový outfit, ne do levelů.', 'Skin zbraně za 50 000 gemů (řádek 10) nekupuj, zbraň v něm není.'] },

  { id: 'pvp', nazev: 'PvP (Hero Duel)', o: 'ev_duel', otazka: 'pvp',
    uvod: 'Samostatný PvP build nestavěj, stál by gemy, runy i materiál z výbavy. Stačí před zápasem zdarma přehodit pár kusů z batohu.',
    ukoly: [
      { id: 'pvp-sestava2', o: 'postava_wukong', co: 'Uložit si sestavu na Hero Duel', jak: 'Wukong v Golden Eyes. Změň jen dva kusy z batohu: Ring 1 na Dragon\'s Ring (Ancient Legendary) a Locket na Expedition Locket (Legendary). Zbytek nech. Ulož to pod tlačítko 2 a po zápasech přepni zpátky.', kde: 'Equipment → tlačítka 1, 2, 3 pod postavou', cena: 'zdarma, oba kusy stačí na Lv.1' },
      { id: 'pvp-porovnat2', o: 'h_wukong', co: 'Vyzkoušet Wukonga a Zeuse po 30 zápasech', jak: 'Stejná výbava, střídej je po pěti zápasech a zapisuj výhry. Nech si toho, kdo vyhrává víc. Iris přidej, jen když máš její outfit Merry Christmas.', cena: '10 gemů za zápas, výhra vrátí 18' },
      { id: 'pvp-denne', o: 'ev_duel', co: 'Do 10 zápasů denně za 10 gemů', jak: 'Hraj, dokud vyhráváš aspoň 6 z 10, potom jsi na gemech v plusu. I prohra dá 20 Honor Stones.', opak: 'den' },
      { id: 'pvp-shade', o: 'h_shade', co: 'Shade – Crimson Blade', jak: 'Outfit je na 7 dní, ale Attack pro všechny hrdiny zůstane podle wiki natrvalo. Kupuje se jen jednou.', kde: 'Honor Shop', cena: '3 000 Honor Stones', zisk: 'Attack +120 všem hrdinům', az: 'až budeš mít 3 000 Honor Stones', otazka: 'obchody' }
    ],
    nedelat: ['Výbavu na Lv.1 kvůli slabším soupeřům nesundávej. Od roku 2026 se soupeř losuje náhodně.', 'Druhý Dragon\'s Ring ani Expedition Locket nedávej do fúzí ani do Refine.', 'Zápasy za 30 a 60 gemů nehraj, soupeři tam mají mnohem dražší účty.', 'Kvůli PvP netoč runy, nekupuj hrdiny a nestav druhé kladivo.', 'Trident kvůli PvP neodkládej. V kapitolách ti dá víc, i když v PvP bude do M+1 slabší než kladivo.'] },

  { id: 'foto', nazev: 'Vyfotit pro mě', o: 's_gemy', otazka: 'nazvy',
    uvod: 'Nejdůležitější jsou teď draci po otevřených truhlách. Zbytek ve videu z 24. 12. chyběl. Stačí natočit další video nebo poslat snímky do chatu.',
    ukoly: [
      { id: 'foto-draci', o: 'x_dr_shadex', co: 'Draci po 88 truhlách', jak: 'Batoh se sochami a tři nasazení draci. Podle toho řeknu, které sochy nechat a co spojit.', kde: 'Equipment → Dragon Magic' },
      { id: 'foto-expedice', o: 'ev_expedition', co: 'Patro v Expedition, Normal i Hero', jak: 'Naposledy ho znám z 13. 12.: Normal 1425 a Hero 1410. Podle něj zpřesním, kdy bude level 111. Kdybys tam tlačítko neměl nebo byl na konci, napiš mi to.', kde: 'World → vpravo od Play' },
      { id: 'foto-kalendar', o: 'x_g55', co: 'Kalendář akcí ve hře', jak: 'Podle něj nahradím moje odhady, kdy přijde Rebate a Carnival. Kalendář je ve hře od verze 8.3.0 (?).', kde: 'World → Events' },
      { id: 'foto-dragonchest', o: 'x_key_dragon', co: 'Dragon Chest s počítadlem', jak: 'Potřebuju vidět, za kolik otevření je teď jistý drak ze zvýšené šance.', kde: 'Shop → Chests → Dragon Chest' },
      { id: 'foto-raid', o: 'x_g58', co: 'Okno Quick Raidu', jak: 'Počet zbývajících raidů a rozsah XP.', kde: 'World → kapitola → Quick Raid' },
      { id: 'foto-sszbroj', o: 'i_warplate', co: 'Detail SS zbroje', jak: 'Název, kvalita a okno Upgrade.', kde: 'Equipment → Armor' },
      { id: 'foto-hero', o: 'st_k', co: 'Kde stojíš v Hero kapitolách', jak: 'Naposledy jsem viděl H63 5/10.', kde: 'World → Hero' },
      { id: 'foto-batoh', o: 'k_kolaz_batoh', co: 'Batoh zbraní dva dny po sobě', jak: 'Uvidím, kolik zbraní denně padá, a spočítám ti datum Tridentu.', kde: 'Equipment → My Collection' },
      { id: 'foto-zvonky', o: 'x_sleigh', co: 'Kolik máš zvonků v Golden Bell Shopu', jak: 'Podle toho řeknu, co všechno ještě vyjde.', kde: 'World → Events → Golden Bell → Shop' },
      { id: 'foto-fond', o: 's_fund699', co: 'Cena Growth Fundu 112 až 122', jak: 'Objeví se až po levelu 111.', kde: 'World → Packs → Growth Fund', az: 'po levelu 111' }
    ],
    nedelat: [] }
];
