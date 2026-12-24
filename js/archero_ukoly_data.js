// Archero – úkoly k zaškrtávání (Michal 21. 12. 2026: „abych zaklikával, co jsem již udělal, co dělat nebudu … přehled na všech
// frontách“). Píše Claude po každém videu; zobrazení, stavy a ukládání js/archero_ukoly.js. Podklad: SKILLY/osobni-archero/zdroje/plan_….md.
//   fronta { id, nazev, o (obrázek), uvod, otazka (karta Poradny), ukoly, nedelat }
//   úkol   { id, o, co, jak, kde?, zisk?, cena?, do? ('RRRR-MM-DD' = konec herního dne, 17:00; jiná hodina = utc: hodina v UTC), az? (na co čeká = „Až potom“), od? (ISO čas, kdy se z „Až potom“ sám přesune mezi dnešní),
//            opak? 'den' | 'tyden' (+ den = den v týdnu, kdy se v 17:00 obnoví: 0 neděle, 1 pondělí), dny? (herní dny 0–6), otazka? }
// id se nikdy nemění ani nepoužije znovu na jinou věc – visí na něm Michalovo zaškrtnutí.

export const KDY = '24. 12. 2026';

export const FRONTY = [
  { id: 'nakup', nazev: 'Gemy a nákupy', o: 'x_g29', otazka: 'gemy',
    uvod: 'Velký vánoční nákup máš hotový. Stellarite si nech na příští Growth Fund.',
    ukoly: [
      { id: 'nakup-lv111', o: 'x_g11', co: 'Level 111: vyzvedni zbytek Growth Fundu', jak: 'Gemy si nech na leden a únor: Quality Down v den kování Tridentu a Prismastone Chest Rebate.', kde: 'World → Packs → Growth Fund', zisk: '8 000 gemů z většího a 2 500 z menšího fondu', az: 'na levelu 111, odhadem začátkem ledna' },
      { id: 'nakup-dalsifond', o: 'x_g11', co: 'Příští Growth Fund (level 112 až 122)', jak: 'Nejlevnější gemy ve hře. Stellarite na něj máš: 5 550 a 1 200 přijde z Login Rewards.', kde: 'World → Packs → Growth Fund', cena: 'asi 3 500 Stellarite za oba (?)', az: 'až se objeví, po levelu 111' }
    ],
    nedelat: ['Raidara\'s Empyrium Power nekupuj, úlomky Empyria z ní nechceš a gemy teď nepotřebuješ.', 'Koruny teď nedávej za nic.', 'Další řádky v Discount Gem Pack ani truhly a míčky přímo za gemy nekupuj.', 'Práh 70 000 ve Spend Gifts nech být, gemy na něj nemáš.'] },

  { id: 'eventy', nazev: 'Akce, které končí', o: 'x_g55', otazka: 'eventy',
    uvod: 'Konce jsou v 17:00. Co nevybereš ručně, propadne.',
    ukoly: [
      { id: 'ev-energie', o: 'x_g55', co: 'Utratit 160 energie', jak: 'Dokup energii dvakrát (60 + 80 gemů). Počítá se do několika akcí naráz. Pozor, úkol v Champions\' Christmas se nuluje až o půlnoci.', cena: '140 gemů denně', opak: 'den', do: '2027-01-02', otazka: 'farmeni' },
      { id: 'ev-defense', o: 'x_g54', co: 'Hero Defense 2×', jak: 'Máš 9 155 bodů, nejbližší odměna je na 11 000, další na 15 000.', kde: 'World → Events', cena: '2× 5 energie', opak: 'den', do: '2027-01-02' },
      { id: 'ev-login', o: 'x_g46', co: 'Login Rewards: vybrat denní odměnu', jak: 'Stačí se každý den přihlásit. Sedmý den vychází na 30. 12.', kde: 'World → Events', zisk: 'ještě 1 200 Stellarite, 1 400 gemů a 6 Prismastone klíčů', opak: 'den', do: '2027-01-02' },
      { id: 'ev-christmas900', o: 'x_g21', co: 'Champions\' Christmas: ze 675 na 900 XP', jak: 'Plň denní úkoly. Na 900 XP si vybereš Memoir kartu, hned ji zapni tlačítkem Activate.', kde: 'World → Events', do: '2026-12-28' },
      { id: 'ev-lucky-dohrat', o: 'x_g55', co: 'Lucky Ball: dohrát všechny hody', jak: 'Za úkoly ještě přijdou míčky, naházej je před koncem. Další míčky nekupuj a neotvírej kvůli nim Dragon truhly.', kde: 'World → Events → Lucky Ball', do: '2026-12-29' },
      { id: 'ev-ballshop', o: 'c_pet', co: 'Lucky Ball obchod: utratit 22 sobů', jak: '5 Pet klíčů za 20 sobů a Premium Coupon za 2. Udělej to až po posledním hodu. Rukavice ber, jen když přibudou další sobi.', kde: 'World → Events → Lucky Ball → Shop', cena: 'všech 22 sobů', do: '2026-12-30' },
      { id: 'ev-zvonky', o: 'c_relic', co: 'Golden Bell: Holy Relic Sourcestone 4×', jak: 'Každých 10 ponožek hned losuj, může padnout i 5 zvonků. Když zvonky zbudou, vezmi 1× Vision Stone (10) a 1× Oracle Chapter (5). Když jich nebude 40, vezmi Sourcestone, kolik to jde.', kde: 'World → Events → Golden Bell → Shop', cena: '40 zvonků, se vším 55', zisk: 'z 37 na 61, tedy celá náhodná Holy relikvie', do: '2027-01-02' },
      { id: 'ev-vybrat', o: 'x_g29', co: 'Vybrat všechny odměny', jak: 'Golden Bell, Hero Defense, Spend Gifts, Sigil a Celestite Carnival. Zbylou měnu utrať v jejich obchodech.', kde: 'World → Events', do: '2027-01-02', az: 'až 1. nebo 2. 1.', od: '2027-01-01T00:00Z' },
      { id: 'ev-passy', o: 'x_g46', co: 'Passy sezony 191: dohrát a Receive All', jak: 'Jsi na stupni 15. Na 16 a 17 leží Prismastone a Dragon klíče, gemy a krabice s úlomky S hrdinů.', zisk: 'ještě asi 3 100 gemů a 30 Dragon klíčů', do: '2027-01-04', az: 'až 3. nebo 4. 1.', od: '2027-01-03T00:00Z' }
    ],
    nedelat: ['Oživení a balíčky v akcích nekupuj.', 'Dokupy v Up-close Dangers, Flying Bullets a Mystery Mine vynech.', '8 Dragon truhel kvůli Lucky Ball neotvírej. Na další odměnu za 250 hodů to stejně nevyjde.'] },

  { id: 'draci', nazev: 'Draci', o: 'x_dr_magmar', otazka: 'draci',
    uvod: 'Tady leží nejvíc síly zdarma. Udělej to jako první, v tomhle pořadí.',
    ukoly: [
      { id: 'dr-magmar-pe2', o: 'x_dr_magmar', co: 'Magmar na Perfect Epic', jak: 'Jako materiál dej Magmara na Lv.1 a Starrite na Lv.1. Když nasazeného Magmara seznam nenabídne, na chvíli ho sundej přes Swap. Level zůstane.', kde: 'Equipment → Dragon Magic → Promote', cena: 'zdarma', zisk: 'Attack +274, HP +779' },
      { id: 'dr-nasadit', o: 'x_dr_mistarion', co: 'Mistarion místo Shadexe a hned na Lv.48', jak: 'Shadexe sundej, nasaď Auspicious Mistarion a dej mu Lv.48. Shadex zůstane v batohu na Lv.60. Potom na N95 vyzkoušej oba.', kde: 'Equipment → Dragon Magic → Swap, potom Upgrade', cena: '7 900 z 9 791 Balanced Magestone a asi 8,6 mil. zlata', zisk: 'Attack +2 231, HP +4 143' },
      { id: 'dr-levely', o: 'x_dr_geogon', co: 'Magmar na Lv.49, Geogon na Lv.57', jak: 'Defense Magestone stačí jen na jednoho draka, dej je Geogonovi.', kde: 'Equipment → Dragon Magic → Upgrade', cena: '400 Attack a 480 Defense Magestone, asi 1,4 mil. zlata' },
      { id: 'dr-klice', o: 'x_key_dragon', co: '168 Dragon klíčů', jak: 'Otevři je, až bude zvýšená šance na Magmara nebo Voideona. Teď jsou zvýšení Thunderfrost Wings a Viridax. Počítadlo garance se přenáší.', kde: 'Shop → Chests', az: 'až přijde Magmar nebo Voideon', otazka: 'klice' }
    ],
    nedelat: ['Auspicious Mistariona neobětuj, patří do sestavy.', 'Zlaté A sochy neslučuj.', 'Magii Mistariona nepouštěj, manu potřebuje Magmar a štít Geogona.'] },

  { id: 'mazlicci', nazev: 'Mazlíčci a Pet Park', o: 'p_penguin', otazka: 'mazlicci',
    uvod: 'Penguin King a Nightstar Cat jdou zvednout hned. Pet truhly nespěchají.',
    ukoly: [
      { id: 'pet-truhly13', o: 'c_pet', co: 'Pet truhly do prvního celého mazlíčka', jak: 'Celý mazlíček přijde nejpozději za 12 otevření, pak přestaň a zbylé klíče si nech. Nespěchá: zvýšená šance se podle wiki střídá po třech dnech a vždy je v ní Penguin King, nebo Unicorn. Oběma chybí 5 úlomků.', kde: 'Shop → Chests', cena: 'nejvýš 12 z 13 Pet klíčů', otazka: 'klice' },
      { id: 'pet-penguin', o: 'p_penguin', co: 'Polar Penguin King na Lv.80', jak: 'Chybí mu jediný level. Bonus platí pro všechny hrdiny.', kde: 'Equipment → Pet → Upgrade', cena: '600 Pet Snack a 500 000 zlata', zisk: 'Damage to Mobs +5 %' },
      { id: 'pet-cat-evo', o: 'p_cat', co: 'Nightstar Cat: fialová hvězda', jak: 'Úlomky i Core máš.', kde: 'Equipment → Pet → Evolution', cena: '25 úlomků a 4 z 16 Core', zisk: 'All Pet Attack +1 %' },
      { id: 'pet-frog', o: 'p_frog', co: 'Fiery Frog: třetí fialová hvězda', jak: 'Nejdřív kup v Pet Shopu 2× Fiery Frog Shard, tím budeš mít 30 ze 30.', kde: 'World → Estate → Pet Shop, potom Equipment → Pet', cena: '30 ze 127 mincí', zisk: 'skill Pyromaniac', do: '2026-12-27' },
      { id: 'pet-vejce', o: 'x_m_flameghost', co: 'Líhnout 4× Flame Ghost', jak: 'Vejce padají v Hero 27 a Hero 31. Do všech čtyř míst dej stejné vejce, každé zabití se pak počítá všem.', kde: 'World → Estate → Hatchery', zisk: 'Crit Damage', az: 'až se vylíhnou 2× Ice Worm a 2× Queen Bee', otazka: 'petpark' },
      { id: 'pet-penguin-hvezda', o: 'x_g35', co: 'Polar Penguin King: modrá hvězda', jak: 'Máš 25 ze 30 úlomků. Po Nightstar Cat ti zbude 12 Core, 10 si nech na něj.', kde: 'Equipment → Pet', cena: '10 Core', zisk: 'skill Penguin Sword', az: 'až bude 30 úlomků' },
      { id: 'pet-unicorn', o: 'p_unicorn', co: 'Empyrean Unicorn: další hvězda', jak: 'Máš 45 z 50 úlomků. Přednost má v obchodě Gourmet Feast, až se vrátí.', kde: 'Equipment → Pet', zisk: 'Attack +149 a HP +746', az: 'až bude 50 úlomků' }
    ],
    nedelat: ['Odpočívající mazlíčky přes Lv.40 nelevluj.', 'V Pet Parku neplať Lucky Machine, Mystery Chest ani volná vejce.'] },

  { id: 'runy', nazev: 'Runy', o: 'm_rune', otazka: 'runy',
    uvod: 'Nasazené sady neměň, jsou dobré. Teď toč jen kvůli pevným odměnám za počet pokusů. Runes máš 1 458, na tyhle tři kroky padne 1 445.',
    ukoly: [
      { id: 'runy-power-1000', o: 'r_power', co: 'Power: 150 pokusů na 1 000', jak: 'Po cestě přijdou tři odměny po +30 Attack.', kde: 'Talent → Rune → Forge', cena: '750 Runes a 750 000 zlata', zisk: 'Attack +90' },
      { id: 'runy-courage-850', o: 'r_courage', co: 'Courage: 100 pokusů na 850', jak: 'Dvě odměny po +30 Attack.', kde: 'Talent → Rune → Forge', cena: '500 Runes a 500 000 zlata', zisk: 'Attack +60' },
      { id: 'runy-recovery-650', o: 'r_recovery', co: 'Recovery: 39 pokusů na 650', jak: 'Nejbližší odměna ze zbylých run.', kde: 'Talent → Rune → Forge', cena: '195 Runes a 195 000 zlata', zisk: 'HP +100' }
    ],
    nedelat: ['Swap dej jen u sady, která má lepší procenta než dnešní. Vysoké pevné číslo na prvním řádku klame.', 'Runes za gemy nekupuj.'] },

  { id: 'systemy', nazev: 'Relikvie, Empyrium, křídla', o: 'c_relic', otazka: 'systemy',
    uvod: 'U relikvií nejdřív všechny tři hvězdy, až potom levely. Starlight Stone máš 2 827.',
    ukoly: [
      { id: 'rel-hvezdy', o: 'c_relic', co: 'Tři hvězdy: Challenger Headband ★5, Pirate\'s Shank ★5, Holy Water ★3', jak: 'Úlomky máš na všechny tři.', kde: 'Talent → Relic → Advance', cena: '180, 180 a 60 úlomků', zisk: 'Attack 3,5 → 4,2 %, Damage to Mobs 3,5 → 4,2 %' },
      { id: 'rel-levely', o: 'c_relic', co: 'Levely relikvií', jak: 'Challenger Headband na +17, Pirate\'s Shank na +17, potom Spirit Bait Pouch, Talon Pendant a Dragon Eye na +12.', kde: 'Talent → Relic → Enhance', cena: 'nejvýš 2 590 Starlight Stone' },
      { id: 'emp-scepter1', o: 'e_scepter', co: 'Stardust Scepter na ★1', jak: 'Máš 7 úlomků. Pět jich bývá v Clan Shopu za 5 000 bodů. Cenu ve zlatě ukáže okno, možná bude nižší.', kde: 'Equipment → Empyrium', cena: '30 úlomků, 2 000 Glittersand a asi 2,65 mil. zlata (?)', zisk: 'Attack +160, HP +800', az: 'až bude 30 úlomků', otazka: 'empyrium' },
      { id: 'emp-die', o: 'e_die', co: 'Die of Destiny do druhého slotu', jak: 'Máš 45 úlomků, za 60 ji odemkneš. Ber náhodné S úlomky Empyria v akcích, v Clan Shopu teď nejsou. Na ★1 bude chtít další úlomky, asi 5 000 Glittersand a 6,6 mil. zlata (?).', kde: 'Equipment → Empyrium', cena: '60 úlomků', az: 'až bude 60 úlomků', otazka: 'empyrium' },
      { id: 'kr-nocturne', o: 'w_nocturne', co: 'Nocturne Wings na Lv.90', jak: 'Všechno Winged Breath dávej sem. Na další level chybí 132.', kde: 'Equipment → Wings', zisk: 'Attack +300', az: 'průběžně, teď Lv.70' }
    ],
    nedelat: ['Winter Wings nelevluj.', 'Evernight Lamp ani Radiant Globe za gemy nekupuj.', 'Goldwish Cudgel dál nežeň, další stupeň chce Wukonga ★7.'] },

  { id: 'totemy', nazev: 'Totemy, sigily, oltář', o: 'tt_equip', otazka: 'totemy',
    uvod: 'Popela máš 3 149, na všechno tady stačí asi 500.',
    ukoly: [
      { id: 'tot-krabice1', o: 'tt_jewel', co: 'Otevřít jednu ze čtyř krabic a vybrat Griffin\'s Heart', jak: 'Porovnej ho se žlutým +1, který máš v zásobě. Nech si ten s lepšími řádky, nejcennější je Attack v procentech.', kde: 'Equipment → Gift Pouch', cena: '1 ze 4 krabic' },
      { id: 'tot-tri-na4', o: 'tt_equip', co: 'Skyborne Armor, Earthborne Relic a Oathblade\'s Vow na +4', jak: 'Earthborne dostane na +4 nový řádek. Potom je zamkni.', kde: 'Talent → Totem → Enhance', cena: 'asi 360 popela a asi 1,1 mil. zlata (?)', zisk: 'Equipment Base Stats 31,5 → 36 %' },
      { id: 'tot-griffin2', o: 'tt_jewel', co: 'Lepší žlutý Griffin\'s Heart na +2 a porovnat s fialovým', jak: 'Nasaď ho a podívej se na celkový Attack a HP. Nech toho, po kterém jsou vyšší.', kde: 'Talent → Totem', cena: '80 až 140 popela' },
      { id: 'sig-toxicstrike', o: 'c_sigil', co: 'Toxic Strike: Evolve', jak: 'Čeká dvanáct sigilů, Vision Stone máš ale jen jeden. Dej ho sem.', kde: 'Equipment → Sigil', cena: '30 úlomků a 1 Vision Stone', zisk: 'Toxic Strike může dávat kritické zásahy', otazka: 'systemy' },
      { id: 'olt-57', o: 'o_equip', co: 'Equipment Altar na 57', jak: 'Bloodthirst Stone máš 259, přijdou samy. Nech na něj 400 svitků zbroje.', kde: 'Talent → Altar', cena: '350 kamenů a 400 svitků zbroje', zisk: '+22 Attack a +108 HP', az: 'až bude 350 kamenů', otazka: 'oltare' }
    ],
    nedelat: ['Zbylé tři krabice totemů nech zavřené.', 'Bloodthirst Stone nekupuj za gemy ani za klanové body.', 'Další Vision Stone nedávej do Rare sigilů jen proto, že u nich svítí tečka.'] },

  { id: 'vybava', nazev: 'Výbava: další kroky', o: 'i_warplate', otazka: 'vybava',
    uvod: 'SS zbroj máš. Dál je na řadě Trident, a ten teď brzdí obyčejné zbraně.',
    ukoly: [
      { id: 'vyb-adv4', o: 'i_band', co: 'Refine → Advance: Ring 1, oba Spirity a Spellbook', jak: 'Do každého dej jeden obyčejný kus z batohu, bez písmene S: Perfect Epic prsten, dva Laser Bat v Perfect Epic a Epic knihu.', kde: 'Equipment → kus → Refine → Advance', cena: '4 obyčejné kusy', zisk: 'základ kusu +1 až +4 %' },
      { id: 'vyb-svitky', o: 'i_talisman', co: 'Refine za svitky: Locket, Ring 2 a 2× Armor', jak: 'Po dvou krocích u zbroje ti musí zůstat aspoň 400 svitků zbroje na Equipment Altar.', kde: 'Equipment → kus → Refine', cena: '300 svitků locketu, 200 prstenu a 400 zbroje, asi 114 000 zlata', zisk: 'o kousek víc Attack a HP' },
      { id: 'vyb-evolve', o: 'i_bone', co: 'Glyfy: Evolve', jak: 'Začni dvěma nasazenými: Spirit Glyph VI u Bone Warriora a Spellbook Glyph II. Jen ty přidají staty hned. Dalších dvanáct s tečkou leží v batohu.', kde: 'Equipment → kus → Refine → Glyph → Evolve', cena: 'materiál ukáže okno' },
      { id: 'vyb-ref-bracelet', o: 'i_bracer', co: 'Refine: Bracelet', jak: 'Lišta je plná a chce jeden obyčejný Perfect Epic náramek. Žádný teď nemáš, S kus tam nedávej.', kde: 'Equipment → Bracelet → Refine', az: 'až padne obyčejný Perfect Epic náramek' },
      { id: 'vyb-ref-weapon', o: 'i_might', co: 'Refine: Weapon', jak: 'Lišta je plná, hra ale nabízí jen S zbraně z Tridentu. Ty tam nedávej.', kde: 'Equipment → Weapon → Refine', az: 'až po Tridentu, až budeš mít obyčejnou Perfect Epic zbraň navíc' },
      { id: 'vyb-trident', o: 'k_spearS', co: 'Divine Insight: Trident', jak: 'Chybí jediná S zbraň (Expedition Fist nebo Celestial Might, druhou dá krabice) a 10 obyčejných Epic zbraní: 4 libovolné a dvě trojice stejného názvu. V den kování sniž kladivo na Mythic (Quality Down) a rozeber přebytky na rudu.', kde: 'Equipment → Blacksmith → Divine Arms Smithing', cena: '2 500 Soulsmith Essence (máš 1 714) a 500 až 1 000 gemů', az: 'až budou zbraně, odhadem leden až únor', otazka: 'trident' },
      { id: 'vyb-trident1', o: 'x_void_fragment', co: 'Trident na Mythic +1', jak: 'Největší skok po výrobě: víc poškození nad 50 % HP, pod 50 % léčení 20 % HP a slabší další rána. Chce to ještě jednu S zbraň na Ancient Legendary. Máš Demon King Spearshield na Legendary, chybí 2 další na Epic (?).', cena: '300 Void Fragment (máš 36)', az: 'po výrobě Tridentu', otazka: 'trident' },
      { id: 'vyb-warplate1', o: 'k_warplate11', co: 'SS zbroj na Mythic +1', jak: 'Flawless Divinite máš, Armor Fuse Material taky (jestli ho recept vezme, není jisté). Chybí tři stejné S zbroje na Epic, buď Expedition Plate, nebo Demon King Warplate, a k nim 6 obyčejných Epic zbrojí. Obyčejné Perfect Epic zbroje stačí dvě, máš čtyři.', cena: 'S zbroj v Ancient Legendary', az: 'až po Tridentu a s hotovou S zbrojí', otazka: 'sszbroj' },
      { id: 'vyb-warsignet', o: 'k_ringpS', co: 'Třetí SS kus: prsten Warsignet', jak: 'S Tridentem i se zbrojí se doplňuje, proto má přednost před náramkem. Nejdřív se podívej, jestli ho kovárna už nabízí.', kde: 'Equipment → Blacksmith → Divine Arms Smithing', cena: '2 500 Soulsmith Essence', az: 'po Tridentu' },
      { id: 'vyb-warbracer', o: 'i_bracer', co: 'Čtvrtý SS kus: náramek Warbracer', jak: 'Je hlavně útočný a přijdeš o Collision Damage Resistance 20 %, proto až čtvrtý.', kde: 'Equipment → Blacksmith → Divine Arms Smithing', cena: '2 500 Soulsmith Essence a 500 gemů', az: 'po Warsignetu' },
      { id: 'vyb-kniha', o: 'i_book', co: 'Enlightenment na Mythic +2', jak: 'Chce obyčejnou knihu v Ancient Legendary. Celestial Codex je S kus, ten kvůli tomu neobětuj.', az: 'až budou dvě obyčejné Legendary knihy navíc' }
    ],
    nedelat: ['Zbraně nerozebírej, ani nízké kvality. Neobětuj je na oltáři a nedávej do Refine.', 'S kusy nikam nedávej. Fuse All nepoužívej.', 'Kovárna → Exchange na zbraně ne: ze dvou udělá jednu a stojí gemy.', 'Quality Down na kladivu až v den, kdy budeš kovat Trident.', 'Dragon\'s Ring, Laser Bat a Bone Warrior dál nezvedej, Void Fragment patří Tridentu.'] },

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
      { id: 'hrd-dg3', o: 'h_dragongirl', co: 'Dragon Girl na ★3', jak: 'Máš 40 ze 40 úlomků. Bez třetí hvězdy ji Hero Assist nepustí nad Lv.19.', kde: 'Hero → Dragon Girl → Evolution', cena: '40 úlomků a 50 000 zlata' },
      { id: 'hrd-wukong30', o: 'h_wukong', co: 'Wukong v Hero Assist na Lv.30', jak: 'Máš 32 z 60 úlomků a 38 z 50 fialových Trialstone. Z každé krabice s úlomky S hrdiny ber Wukonga. Fialové Trialstone nedávej nikomu jinému.', kde: 'Hero → Wukong → Hero Assist', cena: '60 úlomků Wukonga, 50 fialových Trialstone a 60 000 zlata', zisk: 'Attack +85, HP +340, po zásahu Attack +20 % a Dodge +10 % na 3,5 s', az: 'až bude 60 úlomků, odhadem leden až únor' },
      { id: 'hrd-dg20', o: 'h_dragongirl', co: 'Dragon Girl v Hero Assist na Lv.20', jak: 'Po ★3 chce dalších 40 úlomků. Dají je Luxury krabice, 2 oranžové a běžný přísun.', kde: 'Hero → Hero Assist', cena: '40 úlomků, 20 fialových Trialstone a 20 000 zlata', zisk: 'všem Attack +260', az: 'po Wukongovi na Lv.30' },
      { id: 'hrd-aquea20', o: 'h_aquea', co: 'Aquea v Hero Assist na Lv.20', jak: 'Chybí jí 17 úlomků. Krabice na ni nedávej, patří Dragon Girl.', kde: 'Hero → Hero Assist', zisk: 'všem Attack +200 (?)', az: 'až úlomky přijdou samy' },
      { id: 'hrd-shari', o: 'h_shari', co: 'Shari v Hero Assist na Lv.40', jak: 'Má 105 ze 120 úlomků a 33 ze 100 zelených Trialstone. Tři fialové krabice dají asi 12 úlomků, zbytek přijde běžně.', kde: 'Hero → Hero Assist', cena: '120 úlomků, 100 zelených Trialstone a 120 000 zlata', zisk: 'všem Damage to normal enemies +5 %', az: 'až bude 100 zelených Trialstone' },
      { id: 'hrd-onir', o: 'x_h_onir', co: 'Onir na ★7', jak: 'Soulstones teď patří fialovým Trialstone pro Wukonga, Onir přijde na řadu potom.', kde: 'World → Cargo Ship → Soulstone Shop', zisk: 'všem Projectile Resistance +10 %', az: 'po Wukongovi a Shari', otazka: 'onir' },
      { id: 'hrd-wukong', o: 'h_wukong', co: 'Wukong na ★5', jak: 'Bere stejné úlomky jako Hero Assist, proto až po něm. Potom porovnáme ★5 (120 úlomků) a Hero Assist Lv.40 (90 úlomků). Nech si na něj Evolution Chip a 300 000 zlata.', kde: 'Hero → Wukong', zisk: 'skilly 72 Forms a Monkey Mirage', az: 'až po Hero Assist Lv.30' }
    ],
    nedelat: ['Fialové Trialstone nedávej Taize ani Elaine, i když u nich svítí šipka. Na Lv.10 pomůžou jen samy sobě.', 'Krabice s úlomky zatím neotvírej. Dragon Girl ve fialových není, ty jsou pro Shari.', '45 mil. zlata nech ležet na level 111.'] },

  { id: 'truhly', nazev: 'Klíče a truhly', o: 'x_key_prisma', otazka: 'klice',
    uvod: 'Prismastone klíče rozhodnou o Tridentu. Neotvírej je dřív než 25. 12. po 17:00. Pet truhly najdeš u mazlíčků.',
    ukoly: [
      { id: 'tr-wish', o: 'x_g54', co: 'Wish nastavit na zbraně', jak: 'Vyber co nejvíc obyčejných zbraní. Wish zvedá šanci v truhlách i v kapitolách a s Value Sub je silnější.', kde: 'Shop → Chests → Wishes', cena: 'zdarma', zisk: 'víc zbraní na Trident', otazka: 'trident' },
      { id: 'tr-prisma-okno', o: 'x_key_prisma', co: 'Podívat se, která sada je v Prismastone zvýšená', jak: 'Otevři okno se šancemi a vyfoť ho. Čekáme na Expedition (Expedition Fist). Když přijde jiná sada, klíče nech zavřené a podívej se zase při další změně.', kde: 'Shop → Chests → Prismastone Chest', az: 'v pátek 25. 12. po 17:00', od: '2026-12-25T16:00Z', otazka: 'trident' },
      { id: 'tr-prisma-exp', o: 'x_key_prisma', co: 'Otevírat Prismastone po deseti do první zbraně', jak: 'Jakmile padne Expedition Fist nebo Celestial Might, přestaň a zbytek klíčů nech na Prismastone Chest Rebate. Vyjde to na 22× po deseti a 5 jednotlivě. Když nepadne ani potom, žádné další klíče nekupuj.', kde: 'Shop → Chests', cena: 'z 225 klíčů průměrně 130 až 149', zisk: 'šance na zbraň 61 až 74 %', az: 'jen když je zvýšená Expedition', otazka: 'trident' },
      { id: 'tr-krabice-zbran', o: 'x_krabice_zbran', co: 'Otevřít krabici S zbraně', jak: 'Padne Expedition Fist → vyber Celestial Might. Padne Celestial Might → vyber Expedition Fist. Když padne jen Demon King Spearshield nebo nic, krabici nech zavřenou.', kde: 'Equipment → Gift Pouch', az: 'až padne Expedition Fist nebo Celestial Might', otazka: 'trident' },
      { id: 'tr-manor15', o: 'c_estate', co: 'Manor klíče: zaručený Epic dělník', jak: 'Do garance chybí 15 otevření a máš 9 klíčů. Tři dá Clan Shop a dva Estate Shop, to je 14. Patnácté otevření je zdarma kolem 29. 12.', kde: 'World → Estate', az: 'až bude 14 klíčů a jedno otevření zdarma' }
    ],
    nedelat: ['Demon King Spearshield z krabice nevybírej.', '34 Relic klíčů nech na jejich vlastní akci.', 'Klíče za gemy nekupuj.'] },

  { id: 'den', nazev: 'Každý den', o: 's_daily', otazka: 'rutina',
    uvod: 'Tyhle úkoly se samy odškrtnou zpátky vždycky v 17:00, kdy začíná nový herní den.',
    ukoly: [
      { id: 'den-klan', o: 'x_g25', co: 'Clan otevřít jako první', jak: 'Teprve potom se počítají Clan Quests. Rovnou zrychli všem vejce a odehraj Monster Treasure (2 energie).', kde: 'World → Clan', opak: 'den' },
      { id: 'den-karty', o: 'x_g11', co: 'Denní gemy z karet', jak: 'Supply Pack zdarma, 50 gemů a úlomek z Permanent Privilege Card, VIP Sub a Value Sub.', kde: 'Shop', opak: 'den' },
      { id: 'den-pray', o: 'x_talent', co: 'Modlitba a hned potom Hero Patrol', jak: 'Modlitba zdarma zvedne na pár hodin šanci na kořist, proto Patrol vybírej až po ní.', kde: 'Talent → Altar → Pray', opak: 'den' },
      { id: 'den-maze', o: 'ev_maze', co: 'Ancient Maze, oba vstupy', jak: 'Druhý vstup kup vždycky. Je to skoro jediný zdroj Soulstones a ty teď chceš na fialové Trialstone.', kde: 'World → Events', cena: '20 energie a 100 gemů', opak: 'den', dny: [1, 3, 5, 0], otazka: 'denni' },
      { id: 'den-duo', o: 'ev_duo', co: 'Hero Duo, 3 hry zdarma', jak: 'Vezmi Iris, Blazo nebo Melindu. Odměna je jen za první tři hry.', kde: 'World → Events', zisk: 'až 30 gemů za hru', opak: 'den', dny: [2, 4, 6, 0], otazka: 'denni' },
      { id: 'den-expedice', o: 'ev_expedition', co: 'Expedition 5 až 10 pater', jak: 'Hlavně Normal od patra 1 426. Do patra 1 520 tam leží pět kusů Perfect Epic a pět kusů Epic výbavy, může z nich být zbraň na Trident.', kde: 'vpravo od Play', opak: 'den', otazka: 'posun' },
      { id: 'den-raid', o: 'x_g58', co: 'Quick Raid: Hero 60 a Hero 56', jak: 'Oba dávají zbraně, a ty teď brzdí Trident. Hero 27 jen kvůli vejcím Flame Ghost.', opak: 'den', otazka: 'farmeni' },
      { id: 'den-estate', o: 'c_estate', co: 'Estate: Collect All a 3 objednávky', jak: 'V Exchange ber jen nabídky ×3.', kde: 'World → Estate', opak: 'den' },
      { id: 'den-farma', o: 'x_vejce', co: 'Pet Park: vejce, cizí farmy, aréna', jak: 'Dvakrát zrychli vejce reklamou, navštiv 5 cizích farem a odehraj 3 zápasy v Monster Arena zdarma.', kde: 'World → Estate → Hatchery / Pet Park', opak: 'den', otazka: 'petpark' },
      { id: 'den-stage7', o: 'x_g29', co: 'Vybrat 7 Stage Rewards', jak: 'Neber všechny naráz. Je v nich energie a nad 40 se přestane sama doplňovat.', kde: 'World → truhla pod kapitolou', zisk: 'gemy, energie a klíče' },
      { id: 'den-questy', o: 's_week', co: 'Daily Quests: vybrat truhly', jak: 'Stačí 150 Activity. Úkol s nákupem vynech.', kde: 'Quests', opak: 'den' }
    ],
    nedelat: ['Fialové desky (Special Alchemist Stone, máš 56) v Estate šetři na Exchange ★2.'] },

  { id: 'kapitoly', nazev: 'Kapitoly', o: 'x_g58', otazka: 'posun',
    uvod: 'Nejdřív si vezmi sílu z draků, relikvií a totemů. Golden Bell do 2. 1. ubírá příšerám v Normal 17 % útoku i HP.',
    ukoly: [
      { id: 'kap-n95', o: 'st_tL', co: 'Normal 95', jak: 'Všech 40 vln je v jedné místnosti a chybí ti jen poslední. Před pokusem hru restartuj. Geogonův štít střídej s nesmrtelností Frothy Capy. Ber Ricochet, Attack Speed, Multishot a nezranitelnost.', do: '2027-01-02' },
      { id: 'kap-n100', o: 'st_tL', co: 'Normal 96 a dál k N100', jak: 'N96 má jen 20 vln. Po N100-40 se otevře pátý totem.', az: 'po Normal 95' },
      { id: 'kap-h63-po', o: 'st_k', co: 'Hero 63', jak: 'Naposledy 5/10 (21. 12.). Bonus z Golden Bell tu neplatí.', az: 'po 2. 1.', od: '2027-01-02T16:00Z' },
      { id: 'kap-i12-po', o: 'st_pisek', co: 'Dohrát Inferno 12', jak: 'Zbývá 10 místností. Místo Dragon\'s Ring zkus Bull Ring z batohu a u ďábla ber Through the Wall. Hru během Inferna nevypínej.', zisk: '5 úlomků Judgment Wings', az: 'po 2. 1.', od: '2027-01-02T16:00Z' }
    ],
    nedelat: ['Oživovat za gemy se vyplatí jen těsně před koncem kapitoly.', 'Sestavu na odolnost proti střelám teď nestav, příšery kolem N93 ji zčásti ignorují.'] },

  { id: 'obchody', nazev: 'Obchody každý týden', o: 's_clan_shop', otazka: 'obchody',
    uvod: 'Samy se odškrtnou zpátky, když se obchod obnoví.',
    ukoly: [
      { id: 'ob-clan', o: 'x_kupon_dazzling', co: 'Clan Shop', jak: 'Tenhle týden Dazzling Coupon (3 000) a 3× Manor Key (6 000). Nabídku jsem naposledy viděl 21. 12., koukni, co zbývá. Po neděli začni úlomkem Empyria za 5 000.', kde: 'World → Clan → Clan Shop', cena: '9 000 z 14 883 bodů', opak: 'tyden', den: 0 },
      { id: 'ob-estate', o: 'c_estate', co: 'Estate Shop: 2× Manor Key', jak: 'Zbytek mincí nech ležet.', kde: 'World → Estate → Estate Shop', cena: '800 z 6 168 mincí', opak: 'tyden', den: 0 },
      { id: 'ob-soul-fialove', o: 'm_trial', co: 'Soulstone Shop: 15 fialových Eternal Trialstone', jak: 'Patří Wukongovi. Máš jen 8 Soulstones, takže nejdřív Ancient Maze. Kup je i po částech, 5 stojí 160.', kde: 'World → Cargo Ship → Soulstone Shop', cena: '480 Soulstones', az: 'až po pondělní obnově 28. 12.', od: '2026-12-28T16:00Z' },
      { id: 'ob-honor', o: 'ev_duel', co: 'Honor Shop', jak: 'Vajíčko zdarma. Honor Stones máš 798, šetři je na Shade – Crimson Blade, potom Void Fragment ×10 za 2 500.', opak: 'tyden', den: 0 },
      { id: 'ob-weekly', o: 'x_void_fragment', co: 'Weekly Quests: vybrat', jak: 'Je v nich 5 Void Fragment, klíče a kupony.', kde: 'Quests', opak: 'tyden', den: 0 }
    ],
    nedelat: ['Mysterious Mage: karty do 150 gemů ano, za 300 a víc ne.', 'Materiály ani Void Fragment v Soulstone Shopu nekupuj, Soulstones patří hrdinům.'] },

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
      { id: 'pvp-sestava', o: 'h_zeus', co: 'Vyzkoušet sestavu zdarma', jak: 'Zeus místo Wukonga, druhý Dragon\'s Ring z batohu místo Celestial Band a Expedition Locket místo Celestial Talisman. Kladivo a zbytek nech. Levely nepřesouvej a po zápasech všechno vrať.', kde: 'World → Events → Hero Duel' },
      { id: 'pvp-porovnat', o: 'h_wukong', co: 'Porovnat Zeuse a Wukonga', jak: 'S každým 10 zápasů za 10 gemů. Nech si toho, kdo vyhrává víc. Wukong má víc hvězd, Zeus lépe sedí ke kladivu.', cena: '10 gemů za zápas, výhra vrátí 18' },
      { id: 'pvp-denne', o: 'ev_duel', co: 'Do 10 zápasů denně za 10 gemů', jak: 'Hraj, dokud vyhráváš aspoň 6 z 10, potom jsi na gemech v plusu. I prohra dá 20 Honor Stones.', opak: 'den' },
      { id: 'pvp-shade', o: 'h_shade', co: 'Shade – Crimson Blade', jak: 'Outfit je na 7 dní, ale Attack pro všechny hrdiny zůstane podle wiki natrvalo. Kupuje se jen jednou.', kde: 'Honor Shop', cena: '3 000 Honor Stones', zisk: 'Attack +120 všem hrdinům', az: 'až budeš mít 3 000 Honor Stones', otazka: 'obchody' }
    ],
    nedelat: ['Zápasy za 30 a 60 gemů nehraj, soupeři tam mají mnohem dražší účty.', 'Kvůli PvP netoč runy, nekupuj hrdiny a nestav druhé kladivo.', 'Trident kvůli PvP neodkládej. V kapitolách ti dá víc, i když v PvP bude do M+1 slabší než kladivo.'] },

  { id: 'foto', nazev: 'Vyfotit pro mě', o: 's_gemy', otazka: 'nazvy',
    uvod: 'Tohle ve videu z 24. 12. chybělo. Stačí natočit další video nebo poslat snímky do chatu.',
    ukoly: [
      { id: 'foto-petsance', o: 'c_pet', co: 'Který mazlíček má zvýšenou šanci v Pet Chest', jak: 'Nespěchá, mění se zhruba po třech dnech.', kde: 'Shop → Chests → Pet Chest' },
      { id: 'foto-sszbroj', o: 'i_warplate', co: 'Detail SS zbroje', jak: 'Název, kvalita a okno Upgrade.', kde: 'Equipment → Armor' },
      { id: 'foto-hero', o: 'st_k', co: 'Kde stojíš v Hero kapitolách', jak: 'Naposledy jsem viděl H63 5/10.', kde: 'World → Hero' },
      { id: 'foto-batoh', o: 'k_kolaz_batoh', co: 'Batoh zbraní dva dny po sobě', jak: 'Uvidím, kolik zbraní denně padá, a spočítám ti datum Tridentu.', kde: 'Equipment → My Collection' },
      { id: 'foto-zvonky', o: 'x_sleigh', co: 'Kolik máš zvonků v Golden Bell Shopu', jak: 'Podle toho řeknu, co všechno ještě vyjde.', kde: 'World → Events → Golden Bell → Shop' },
      { id: 'foto-fond', o: 's_fund699', co: 'Cena Growth Fundu 112 až 122', jak: 'Objeví se až po levelu 111.', kde: 'World → Packs → Growth Fund', az: 'po levelu 111' }
    ],
    nedelat: [] }
];
