// Archero – úkoly k zaškrtávání (Michal 21. 12. 2026: „abych zaklikával, co jsem již udělal, co dělat nebudu … přehled na všech
// frontách“). Píše Claude po každém videu; zobrazení, stavy a ukládání js/archero_ukoly.js. Podklad: SKILLY/osobni-archero/zdroje/plan_….md.
//   fronta { id, nazev, o (obrázek), uvod, otazka (karta Poradny), ukoly, nedelat }
//   úkol   { id, o, co, jak, kde?, zisk?, cena?, do? ('RRRR-MM-DD' = konec herního dne, 17:00), az? (na co čeká = „Až potom“),
//            opak? 'den' | 'tyden' (+ den = den v týdnu, kdy se v 17:00 obnoví: 0 neděle, 1 pondělí), dny? (herní dny 0–6), otazka? }
// id se nikdy nemění ani nepoužije znovu na jinou věc – visí na něm Michalovo zaškrtnutí.

export const KDY = '21. 12. 2026';

export const FRONTY = [
  { id: 'nakup', nazev: 'Velký nákup gemů', o: 'x_g29', otazka: 'gemy',
    uvod: 'Growth Fund už máš a Celestial Warplate v krabici vybrat jde, takže nákup platí. Kupuj v tomhle pořadí. Na konci zbude asi 2 900 gemů a k tomu, co do té doby vyhraješ. Začátkem ledna přijde asi 16 000 dalších.',
    ukoly: [
      { id: 'nakup-zkouska', o: 'c_obsidian', co: 'Zkouška: řádek 1', jak: 'Číslo ve Spend Gifts musí skočit z 1 360 na 1 660. Když neskočí, dál nekupuj a napiš mi.', kde: 'World → Events → Discount Gem Pack', cena: '300 gemů', zisk: '3 Obsidian klíče', do: '2026-12-29' },
      { id: 'nakup-zbroj', o: 'k_warplate11', co: 'Řádek 6: krabice S zbroje', jak: 'Vyber z ní Celestial Warplate. Kup ji hned po zkoušce, ať zbroj stihneš vyrobit o svátcích.', kde: 'World → Events → Discount Gem Pack', cena: '12 000 gemů', zisk: 'poslední kus na SS zbroj a 150 Oracle Chapter', do: '2026-12-29', otazka: 'sszbroj' },
      { id: 'nakup-inferno5', o: 'c_relic', co: 'Chapter 5 Value Explorer Pack (Inferno)', jak: 'Doplní gemy na Quality Down zbroje a na denní věci. Kup jen tenhle jeden, zbylých 3 850 Stellarite nech na příští Growth Fund.', kde: 'World → Packs → Chapter Packs → Inferno', cena: '3 000 z 6 850 Stellarite', zisk: '6 000 gemů, celá náhodná Holy relikvie, 60 Relic klíčů, 6 mil. zlata', az: 'když ti po obou krabicích docházejí gemy' },
      { id: 'nakup-koruny', o: 'x_g11', co: 'Jen když chceš zaplatit: Chapter 11 Value Explorer Pack', jak: 'Nejdřív klepni na krabici v balíčku. Když je v ní Expedition Fist nebo Celestial Might, kup ho: s krabicí z řádku 9 pak máš obě zbraně na Trident. Když zbraně nemá, kup místo něj Chest of Gems s bonusem +100 % (5 000 Stellarite, Stellarite na Habby Store asi za 1 160 Kč).', kde: 'World → Packs → Chapter Packs', cena: '1 990 Kč', zisk: '14 000 gemů, S Epic výbava na výběr, Lv.9 Dragonblood Stone, 60 Prismastone klíčů', az: 'jen když se rozhodneš dát peníze', otazka: 'gemy' },
      { id: 'nakup-prah70', o: 'x_g29', co: 'Jen s dokoupenými gemy: Spend Gifts 70 000', jak: 'Discount Gem Pack řádek 5 (10 000) a řádek 3 (3 500). Když potom ve Spend Gifts chybí do 70 000 víc, než do 2. 1. utratíš za energii, přidej řádek 2 (2 000). Odměnu vyber ručně do 2. 1. 17:00.', kde: 'World → Events → Discount Gem Pack', cena: '13 500 až 15 500 gemů', zisk: '2 celé náhodné Holy relikvie, 10 Aegis Shield Shard, 15 Prismastone, 20 Dragon a 10 Sigil klíčů, 5 Dazzling Coupon', do: '2026-12-29', az: 'až po nákupu balíčku a Inferno 5' },
      { id: 'nakup-zbran', o: 'x_krabice_zbran', co: 'Řádek 9: krabice S zbraně', jak: 'Kup ji, ale nech ji zavřenou. Otevřeš ji, až z truhel padne druhá S zbraň, a vybereš tu, která bude chybět.', kde: 'World → Events → Discount Gem Pack', cena: '40 000 gemů', zisk: 'jedna ze dvou zbraní, které chybí na Trident, a 60 Sigil klíčů', do: '2026-12-29', az: '28. 12., nejpozději 29. 12. před 17:00', otazka: 'trident' },
      { id: 'nakup-prah50', o: 'k_lionkey', co: 'Práh 50 000: vyber Lionhead Key', jak: 'Zlatý klíč se lví hlavou a modrým kamenem. Vezmi ho dřív, než začneš otevírat Prismastone klíče. Druhá volba je War God\'s Axe.', kde: 'World → Events → Spend Gifts', zisk: 'Holy relikvie a 600 Winged Breath', do: '2027-01-02' },
      { id: 'nakup-lv111', o: 'x_g11', co: 'Level 111: vyzvedni zbytek Growth Fundu', jak: 'Doplní ti rezervu po vánočním nákupu.', kde: 'World → Packs → Growth Fund', zisk: '8 000 gemů z většího a 2 500 z menšího fondu', az: 'na levelu 111, odhadem kolem 1. ledna' },
      { id: 'nakup-dalsifond', o: 'x_g11', co: 'Příští Growth Fund (level 112 až 122)', jak: 'Nejlevnější gemy ve hře. Kup ho klidně až na vyšším levelu, odměny za dosažené levely přijdou naráz.', kde: 'World → Packs → Growth Fund', cena: 'asi 3 500 Stellarite za oba (?)', az: 'až se objeví, po levelu 111' }
    ],
    nedelat: ['Koruny nejsou nutné, plán vyjde i bez nich. Balíčky za 2 790 Kč ani práh 100 000 nehoň.', 'Discount Gem Pack: bez dokoupených gemů jen řádky 1, 6 a 9. Řádky 4, 7, 8 a 10 až 12 vůbec.', 'Žádné truhly ani míčky (Lucky Ball) přímo za gemy.', 'Inferno 10 ani samotné gemy za Stellarite, který už máš, nekupuj. Dají jen 2 až 2,6 gemu za kus, Growth Fund skoro 8.'] },

  { id: 'eventy', nazev: 'Akce, které končí', o: 'x_g55', otazka: 'plan',
    uvod: 'Konce jsou vždycky v 17:00. Co nevybereš ručně, propadne.',
    ukoly: [
      { id: 'ev-summit', o: 'ev_arena', co: 'Summit Clash: 5 her denně', jak: 'Cíl je 35 her celkem. Jeden vstup klidně dokup, dokud stojí 50 gemů.', kde: 'World → Events', opak: 'den', do: '2026-12-23' },
      { id: 'ev-energie', o: 'x_g55', co: 'Utratit 160 energie', jak: 'Dokup energii dvakrát (60 + 80 gemů). Počítá se do čtyř akcí naráz. Pozor, úkol v Champions\' Christmas se nuluje až o půlnoci.', cena: '140 gemů denně', opak: 'den', do: '2027-01-02', otazka: 'farmeni' },
      { id: 'ev-defense', o: 'x_g54', co: 'Hero Defense 2×', jak: 'Tým Gugu, Iris a Shingen, od obtížnosti 7 Taiga.', kde: 'World → Events', cena: '2× 5 energie', opak: 'den', do: '2027-01-02', otazka: 'eventy' },
      { id: 'ev-lucky', o: 'x_g55', co: 'Lucky Ball: dodělat úkoly a hodit všechny míčky', jak: 'Ve videu jsi měl 34 míčků a 30 hodů vybere všechny tři truhly. Další míčky dají úkoly po 3 kusech: 2× Quick Raid, 2 Dragon truhly, 2 000 monster, 5× denní režim, přihlášení 2 dny. Míčky za gemy nekupuj. Rukavice a soby utrať v obchodě akce.', kde: 'World → Events → Lucky Ball', zisk: 'až 100 Void Fragment, 3 úlomky Demon King Trove, Oracle Chapter', do: '2026-12-29', otazka: 'eventy' },
      { id: 'ev-christmas', o: 'x_g21', co: 'Champions\' Christmas: 900 XP', jak: 'Plň denní úkoly a každou novou kartu zapni tlačítkem Activate.', kde: 'World → Events', do: '2026-12-28', otazka: 'eventy' },
      { id: 'ev-sleigh', o: 'x_sleigh', co: 'Golden Bell: koupit X\'mas Sleigh', jak: 'Zvonky šetři, dokud jich nemáš 20. Za nic jiného je nedávej.', kde: 'World → Events → Golden Bell', cena: '20 zvonků', zisk: 'Attack +2 % a HP +800', do: '2027-01-02', otazka: 'systemy' },
      { id: 'ev-vybrat', o: 'x_g29', co: 'Vybrat všechny odměny', jak: 'Spend Gifts, Golden Bell, Hero Defense, Sigil Carnival a Celestite Carnival. Zbylou měnu utrať v jejich obchodech.', kde: 'World → Events', do: '2027-01-02', az: 'až 1. nebo 2. 1.' },
      { id: 'ev-passy', o: 'x_g46', co: 'Passy sezony 191: dohrát a Receive All', jak: 'Odměny z passů ti přidají asi 5 700 gemů.', do: '2027-01-04', az: 'až 3. nebo 4. 1.' }
    ],
    nedelat: ['Oživení a balíčky v akcích nekupuj.', 'Dokupy v Up-close Dangers, Flying Bullets a Mystery Mine vynech.'] },

  { id: 'den', nazev: 'Každý den', o: 's_daily', otazka: 'rutina',
    uvod: 'Tyhle úkoly se samy odškrtnou zpátky vždycky v 17:00, kdy začíná nový herní den.',
    ukoly: [
      { id: 'den-klan', o: 'x_g25', co: 'Clan otevřít jako první', jak: 'Teprve potom se počítají Clan Quests. Rovnou zrychli všem vejce a odehraj Monster Treasure (2 energie).', kde: 'World → Clan', opak: 'den' },
      { id: 'den-karty', o: 'x_g11', co: 'Denní gemy z karet', jak: 'Supply Pack zdarma, 50 gemů a úlomek z Permanent Privilege Card, Login Gifts.', kde: 'Shop', opak: 'den' },
      { id: 'den-pray', o: 'x_talent', co: 'Modlitba a hned potom Hero Patrol', jak: 'Modlitba zdarma zvedne na pár hodin šanci na kořist, proto Patrol vybírej až po ní.', kde: 'Talent → Altar → Pray', opak: 'den' },
      { id: 'den-maze', o: 'ev_maze', co: 'Ancient Maze, oba vstupy', jak: 'Druhý vstup kup vždycky. Je to skoro jediný zdroj Soulstones.', kde: 'World → Events', cena: '20 energie a 100 gemů', opak: 'den', dny: [1, 3, 5, 0], otazka: 'denni' },
      { id: 'den-duo', o: 'ev_duo', co: 'Hero Duo, 3 hry zdarma', jak: 'Vezmi Iris, Blazo nebo Melindu. Odměna je jen za první tři hry.', kde: 'World → Events', zisk: 'až 30 gemů za hru', opak: 'den', dny: [2, 4, 6, 0], otazka: 'denni' },
      { id: 'den-expedice', o: 'ev_expedition', co: 'Expedition 5 až 10 pater', jak: 'V Normal i Hero. Nestojí energii, jen čas. Na patrech, která máš otevřená, leží 10 Dragon klíčů a 110 úlomků hrdinů.', kde: 'vpravo od Play', opak: 'den', otazka: 'posun' },
      { id: 'den-raid', o: 'x_g58', co: 'Quick Raid: Hero 60 a Hero 61', jak: 'Hero 60 dá zbraně a Defense Magestone, Hero 61 zbroje a Attack Magestone. Hero 27 jen kvůli vejcím Flame Ghost.', opak: 'den', otazka: 'farmeni' },
      { id: 'den-estate', o: 'c_estate', co: 'Estate: Collect All a 3 objednávky', jak: 'V Exchange ber jen nabídky ×3. Objednávky stojí dohromady 39 mincí.', kde: 'World → Estate', opak: 'den' },
      { id: 'den-farma', o: 'x_vejce', co: 'Pet Park: vejce, cizí farmy, aréna', jak: 'Dvakrát zrychli vejce reklamou, navštiv 5 cizích farem a odehraj 3 zápasy v Monster Arena zdarma.', kde: 'World → Estate → Hatchery / Pet Park', opak: 'den', otazka: 'petpark' },
      { id: 'den-runa', o: 'm_rune', co: 'Jeden Forge na runách', jak: 'Splní denní úkol a zároveň tě posune k odměně za počet pokusů.', kde: 'Talent → Rune', cena: '5 Runes', opak: 'den', otazka: 'runy' },
      { id: 'den-stage', o: 'x_g29', co: 'Vybrat 13 Stage Rewards', jak: 'Otvírej je jen ve dnech, kdy ti do 160 energie chybí. Je v nich asi 45 energie.', kde: 'hlavní obrazovka → truhla pod kapitolou', zisk: 'asi 290 gemů, 2 Obsidian a 2 Golden Chest klíče' },
      { id: 'den-questy', o: 's_week', co: 'Daily Quests: vybrat truhly', jak: 'Stačí 150 Activity. Úkol s nákupem vynech.', kde: 'Quests', opak: 'den' }
    ],
    nedelat: ['Fialové desky (Advanced Alchemist Stone) v Estate šetři na Exchange ★2.'] },

  { id: 'vybava', nazev: 'Výbava: další kroky', o: 'i_warplate', otazka: 'vybava',
    uvod: 'Pořadí na příští měsíce: Refine → SS zbroj Warplate → Trident → Trident M+1 → SS prsten Warsignet → SS náramek Warbracer.',
    ukoly: [
      { id: 'vyb-medaile', o: 'k_bluebookS', co: 'Medaile za 7 nasazených S kusů', jak: 'Když Refined Equipment 5 a 6 ještě nejsou splněné, nasaď na chvíli druhý Celestial Band a knihu Celestial Codex. Medaile vyber a vrať zpátky Dragon\'s Ring a Enlightenment. Levely nepřesouvej.', kde: 'World → Medal → Equipment', zisk: 'natrvalo Max HP +1 % a +250 HP (?)' },
      { id: 'vyb-ref-locket', o: 'i_talisman', co: 'Refine: Locket', jak: 'Otevři nasazený kus, klepni na Refine a na Advance. Obětuj jen obyčejné Perfect Epic lockety bez písmene S.', kde: 'Equipment → Locket → Refine', cena: '8 locketů a 6 000 svitků', zisk: '+2 106 HP v základu' },
      { id: 'vyb-ref-ring', o: 'i_band', co: 'Refine: Ring 1', jak: 'Dva obyčejné Perfect Epic prsteny si nech na budoucí Warsignet.', kde: 'Equipment → Ring 1 → Refine', cena: '6 prstenů a 5 000 svitků', zisk: '+287 Attack v základu' },
      { id: 'vyb-ref-bracelet', o: 'i_bracer', co: 'Refine: Bracelet', jak: 'Máš 6 obyčejných Perfect Epic náramků. Jeden nech na budoucí Warbracer.', kde: 'Equipment → Bracelet → Refine', cena: '5 náramků a 4 000 svitků', zisk: '+309 Attack v základu' },
      { id: 'vyb-ref-weapon', o: 'i_might', co: 'Refine: Weapon, jen jednou', jak: 'Další dvě obyčejné Perfect Epic zbraně patří Tridentu.', kde: 'Equipment → Weapon → Refine', cena: '1 zbraň', zisk: '+80 Attack v základu' },
      { id: 'vyb-levely', o: 'i_might', co: 'Weapon na Lv.102 a Armor na Lv.99', jak: 'Až po Refine. Nech si 400 svitků zbraně a 400 svitků zbroje na Equipment Altar.', kde: 'Equipment → kus → Upgrade', cena: '3 000 svitků zbraně, 2 400 svitků zbroje a asi 4,2 mil. zlata', zisk: '+62 Attack a +242 HP v základu' },
      { id: 'vyb-glyf', o: 'i_warplate', co: 'Fialový glyf do zbroje', jak: 'Jestli je ve zbroji pořád modrý, vyměň ho za fialový z batohu.', kde: 'Equipment → Armor → Refine → Glyph', zisk: 'aspoň +80 HP' },
      { id: 'vyb-core', o: 'i_dring', co: 'Zkontrolovat Core glyfy', jak: 'Podívej se na oba duchy a na Ring 2. Když je Core slot otevřený a prázdný, dej do Ring 2 uložený Sync - Agility.', kde: 'Equipment → kus → Refine → Glyph', zisk: 'Attack +245 a Dodge až +9 % (?)' },
      { id: 'vyb-bone', o: 'i_bone', co: 'Bone Warrior na Titan Tales', jak: 'Dva Ancient Legendary z batohu slouč na Mythic a ten vlož do nasazeného. Potom už do něj nic nedávej.', kde: 'Equipment → Blacksmith', cena: '10 Void Fragment', zisk: 'útok ducha 1 970 → 2 258' },
      { id: 'vyb-zamek', o: 'k_kolaz_batoh', co: 'Odložit stranou materiál na SS výbavu', jak: 'Než cokoli rozebereš, nech si: všechny S kusy; zbraně 4 Epic, 2 Perfect Epic, 1 Legendary; náramky 4 Epic, 1 Perfect Epic, 1 Legendary; prsteny všechny Epic, 2 Perfect Epic, 1 Legendary; knihy Giant\'s Contract a Arcanum of Time.', kde: 'Equipment → My Collection' },
      { id: 'vyb-warplate', o: 'k_warplate11', co: 'SS zbroj Divine Insight: Warplate', jak: 'Osm kroků za sebou je v Poradně. Na rudu rozeber 137 obyčejných kusů Common až Rare bez zbraní, 8 Epic locketů a 2 Epic náramky, všechno bez písmene S.', kde: 'Equipment → Blacksmith → Divine Arms Smithing', cena: '2 500 Soulsmith Essence a 500 gemů', zisk: 'Max HP +30 % místo +12 %, silné zásahy o 20 % slabší', az: 'hned po koupi řádku 6', otazka: 'sszbroj' },
      { id: 'vyb-trident', o: 'k_spearS', co: 'Divine Insight: Trident', jak: 'Otevři Prismastone klíče, dokud nepadne Expedition Fist nebo Celestial Might. Z krabice pak vyber tu druhou. V den kování sniž kladivo na Mythic (Quality Down).', kde: 'Equipment → Blacksmith → Divine Arms Smithing', cena: 'dalších 2 500 Soulsmith Essence a 500 gemů', az: 'až přijde Prismastone Chest Rebate, nejspíš v únoru', otazka: 'trident' },
      { id: 'vyb-trident1', o: 'x_void_fragment', co: 'Trident na Mythic +1', jak: 'Největší skok po výrobě: víc poškození nad 50 % HP, pod 50 % léčení 20 % HP a slabší další rána. Chce to ještě jednu S zbraň na Ancient Legendary. Máš Demon King Spearshield na Legendary, chybí 2 další na Epic (?).', cena: '300 Void Fragment', az: 'po výrobě Tridentu', otazka: 'trident' },
      { id: 'vyb-warplate1', o: 'x_void_fragment', co: 'SS zbroj na Mythic +1', jak: 'Chybí na ni 3 stejné S zbroje na Epic, buď Expedition Plate, nebo Demon King Warplate.', cena: 'dalších 300 Void Fragment', az: 'po Tridentu +1', otazka: 'sszbroj' },
      { id: 'vyb-warsignet', o: 'k_ringpS', co: 'Třetí SS kus: prsten Warsignet', jak: 'S Tridentem i se zbrojí se doplňuje, proto má přednost před náramkem. Chybí ti 2× Demon King Ring na Epic. Nejdřív se podívej, jestli ho kovárna už nabízí.', kde: 'Equipment → Blacksmith → Divine Arms Smithing', cena: '2 500 Soulsmith Essence', az: 'po Tridentu, asi za čtvrt roku' },
      { id: 'vyb-warbracer', o: 'i_bracer', co: 'Čtvrtý SS kus: náramek Warbracer', jak: 'Všechny S kusy na něj už máš. Je hlavně útočný a přijdeš o Collision Damage Resistance 20 %, proto až čtvrtý.', kde: 'Equipment → Blacksmith → Divine Arms Smithing', cena: '2 500 Soulsmith Essence a 500 gemů', az: 'po Warsignetu' },
      { id: 'vyb-kniha', o: 'i_book', co: 'Enlightenment na Mythic +2', jak: 'Počkej na dvě obyčejné Legendary knihy. Giant\'s Contract, Arcanum of Time ani Celestial Codex kvůli tomu neobětuj.', az: 'až padnou dvě Legendary knihy' }
    ],
    nedelat: ['Quality Down na červeném kladivu teď ne. Až v den, kdy budeš kovat Trident.', 'Warplate M+1 → M+2 ne, sežralo by to S zbroj na SS.', 'Dragon\'s Ring a Laser Bat dál nezvedej, Void Fragment patří Tridentu.', 'Levely až po Refine. Weapon a Armor co nejvýš, prsteny a duchy už nelevelovat.', 'Nech si 400 svitků zbraně, 400 zbroje, 800 prstenů a 400 duchů na Equipment Altar.', 'Fuse All nepoužívej.'] },

  { id: 'jewely', nazev: 'Drahokamy', o: 'x_g47', otazka: 'drahokamy',
    uvod: 'Přeskládáním zvedneš Ring 1 i Bracelet na stupeň 28 zadarmo. Sloučení ale nejde vrátit.',
    ukoly: [
      { id: 'jew-foto', o: 's_jewel_levely', co: 'Vyfotit všech devět kusů', jak: 'Než cokoli sundáš. Podle fotek to jde vždycky složit zpátky.', kde: 'Equipment → kus → Jewel' },
      { id: 'jew-ring', o: 'i_band', co: 'Ring 1 na stupeň 28', jak: 'Cíl: 2× Topaz 7, Amber 7, Amethyst 7. Druhý Topaz 7 slož ze dvou Topaz 6 z Ring 2, Amber 7 z Amber 6 v Ring 1 a Ring 2, Amethyst 7 ze tří Amethyst 5 a jednoho Amethyst 6.', zisk: 'Attack Speed +20 % při plném HP' },
      { id: 'jew-bracelet', o: 'i_bracer', co: 'Bracelet na stupeň 28', jak: 'Cíl: Calaite 7, Lapis 7, 2× Emerald 7. Calaite a Lapis slož ze Spirit 2 a Braceletu, Emerald 7 vezmi ze Spirit 2 a z Armoru. Do Armoru přijde Emerald 6.', zisk: 'víc útoku po kritickém zásahu (?)' },
      { id: 'jew-tourmaline', o: 'x_g47', co: 'Tourmaline 7 do zbraně', jak: 'Dva Tourmaline přijdou z prahů 3 000 a 6 000 ve Spend Gifts. Slouč je s tím, co máš.', az: 'po prahu 6 000 ve Spend Gifts', do: '2027-01-02' }
    ],
    nedelat: ['Random Lv.7 Jewel za 45 000 klanových bodů nekupuj, druh je náhodný.', 'Tlačítko „Opravit“ v nastavení umí sundat všech 36 kamenů naráz.'] },

  { id: 'runy', nazev: 'Runy', o: 'm_rune', otazka: 'runy',
    uvod: 'Nasazené sady neměň, jsou dobré. Toč dál kvůli pevným odměnám za počet pokusů. Pokus stojí 5 Runes a 5 000 zlata. Ze 7 219 Runes nech ležet 2 000, takže máš asi 1 040 pokusů.',
    ukoly: [
      { id: 'runy-zahodit', o: 'r_saviour', co: 'Zahodit tři čekající sady', jak: 'Saviour, Courage a Luck zavři křížkem, ne tlačítkem Swap. Dnešní sady mají silnější procenta.', kde: 'Talent → Rune' },
      { id: 'runy-pocty', o: 'm_rune', co: 'Vyfotit počet pokusů u všech pěti run', jak: 'Je to jediné číslo, které mi chybí. Podle něj ti řeknu přesně, kolik kam dát.', kde: 'Talent → Rune → Forge' },
      { id: 'runy-power650', o: 'r_power', co: 'Power: 2 pokusy na 650', jak: 'Sedmého prosince měla 648 pokusů.', cena: '10 Runes', zisk: '+30 Attack' },
      { id: 'runy-400', o: 'r_courage', co: 'Všechny runy pod 400 dotáhnout na 400', jak: 'Začni Courage, ta dává útok. Každých 20 pokusů je +20 Attack (Power, Courage) nebo +60 HP (Saviour, Recovery, Luck).', zisk: 'celá cesta na 400 je +400 Attack nebo +1 200 HP' },
      { id: 'runy-recovery', o: 'r_recovery', co: 'Recovery: hledat lepší sadu', jak: 'Má nejslabší sadu ze všech. Swap jen když přijde Ricochet nebo Multishot spolu s rychlejším líhnutím nebo víc srdci. Nejvýš 100 pokusů, počítají se i do odměn.', cena: 'nejvýš 500 Runes' },
      { id: 'runy-saviour', o: 'r_saviour', co: 'Saviour: hledat lepší sadu', jak: 'Swap jen když má Projectile Resistance kolem 8,5 % a k tomu Damage Resistance nebo Dodge v procentech. Padne to asi jednou z 55 pokusů. Nejvýš 100 pokusů.', cena: 'nejvýš 500 Runes' },
      { id: 'runy-power1000', o: 'r_power', co: 'Power dál do 1 000', jak: 'Co zbude nad 2 000 Runes, dej sem. Od 650 je to 350 pokusů.', cena: '1 750 Runes', zisk: '+210 Attack' },
      { id: 'runy-lv15', o: 'm_rune', co: 'Hledat dokonalé sady', jak: 'Na Lv.15 můžou padnout vyšší procenta než na dnešním Lv.13. Proto si necháváš 2 000 Runes.', az: 'až bude Rune Powerup Lv.15' }
    ],
    nedelat: ['Power, Courage a Luck sadu neměň, jen dotáčej pokusy.', 'Runes za gemy nekupuj.', 'Žádná akce teď Forge neodměňuje, takže na nic nečekej.', 'Vysoké pevné číslo na prvním řádku klame, rozhodují procenta.'] },

  { id: 'pvp', nazev: 'PvP (Hero Duel)', o: 'ev_duel', otazka: 'pvp',
    uvod: 'Samostatný PvP build nestavěj, stál by gemy, runy i materiál z výbavy. Stačí před zápasem zdarma přehodit pár kusů z batohu.',
    ukoly: [
      { id: 'pvp-sestava', o: 'h_zeus', co: 'Vyzkoušet sestavu zdarma', jak: 'Zeus místo Wukonga, druhý Dragon\'s Ring z batohu místo Celestial Band a Expedition Locket místo Celestial Talisman. Kladivo a zbytek nech. Levely nepřesouvej a po zápasech všechno vrať.', kde: 'World → Events → Hero Duel' },
      { id: 'pvp-porovnat', o: 'h_wukong', co: 'Porovnat Zeuse a Wukonga', jak: 'S každým 10 zápasů za 10 gemů. Nech si toho, kdo vyhrává víc. Wukong má víc hvězd, Zeus lépe sedí ke kladivu.', cena: '10 gemů za zápas, výhra vrátí 18' },
      { id: 'pvp-spend', o: 'x_g29', co: 'Počítá se vstup do Spend Gifts?', jak: 'Stačí jeden zápas. Podívej se na číslo ve Spend Gifts před ním a po něm. Podle wiki se má připsat celých 10 gemů.', do: '2027-01-02' },
      { id: 'pvp-denne', o: 'ev_duel', co: 'Do 10 zápasů denně za 10 gemů', jak: 'Hraj, dokud vyhráváš aspoň 6 z 10, potom jsi na gemech v plusu. I prohra dá 20 Honor Stones.', opak: 'den' },
      { id: 'pvp-shade', o: 'h_shade', co: 'Shade – Crimson Blade', jak: 'Outfit je na 7 dní, ale Attack pro všechny hrdiny zůstane podle wiki natrvalo. Kupuje se jen jednou.', kde: 'Honor Shop', cena: '3 000 Honor Stones', zisk: 'Attack +120 všem hrdinům', az: 'až budeš mít 3 000 Honor Stones', otazka: 'obchody' }
    ],
    nedelat: ['Zápasy za 30 a 60 gemů nehraj, soupeři tam mají mnohem dražší účty.', 'Kvůli PvP netoč runy, nekupuj hrdiny a nestav druhé kladivo.', 'Trident kvůli PvP neodkládej. V kapitolách ti dá víc, i když v PvP bude do M+1 slabší než kladivo.'] },

  { id: 'totemy', nazev: 'Totemy, sigily, oltář', o: 'tt_hero', otazka: 'totemy',
    uvod: 'Popela i Oracle Chapter máš dost na to nejdůležitější.',
    ukoly: [
      { id: 'tot-griffin', o: 'tt_jewel', co: 'Žlutý Griffin\'s Heart místo fialového', jak: 'Nasaď ho a pokus „Free“ dej rovnou na něj.', kde: 'Talent → Totem', zisk: 'Attack +3 %, na +4 už +6 %' },
      { id: 'tot-plus4', o: 'tt_equip', co: 'Všechny čtyři nasazené totemy na +4', jak: 'Equipment, Hero, Relic a Jewel. Nasazené potom zamkni.', kde: 'Talent → Totem', cena: '660 z 2 412 popela, asi 2 mil. zlata', zisk: 'z výbavy asi +391 Attack a +1 324 HP' },
      { id: 'sig-frost', o: 'sk_strike', co: 'Průlom sigilů Frost Strike a Toxic Star', jak: 'Každý chce 30 Oracle Chapter, máš 73. Potom je oba vytáhni přes Book of Visions.', kde: 'Equipment → Sigil', cena: '60 Oracle Chapter', otazka: 'systemy' },
      { id: 'sig-bolt', o: 'sk_agility', co: 'Bolt Strike a Agility', jak: 'Po 20 Oracle Chapter. Celkem to má dát asi +310 Faith.', kde: 'Equipment → Sigil', cena: '40 Oracle Chapter', az: 'po krabici z řádku 6', otazka: 'systemy' },
      { id: 'olt-56', o: 'o_equip', co: 'Equipment Altar na 56', jak: 'Chybí 62 Bloodthirst Stone, přijdou samy asi za dva dny. Na level 60 to bude ještě 4 až 5 týdnů.', kde: 'Talent → Altar', cena: '350 kamenů a 400 svitků', zisk: '+21 Attack a +107 HP za level', az: 'až bude 350 kamenů', otazka: 'oltare' }
    ],
    nedelat: ['Bloodthirst Stone nekupuj za gemy ani za klanové body.', 'Hero Altar nech na 60.', 'Oracle Chapter nedávej do Rare sigilů jen proto, že u nich svítí tečka.'] },

  { id: 'hrdinove', nazev: 'Hrdinové a Hero Assist', o: 'h_stella', otazka: 'hrdinove',
    uvod: 'Hlavní cíl do konce března je Wukong na Bravery Lv.30. Bonusy „všem hrdinům“ platí i pro něj, i když za ty ostatní nehraješ.',
    ukoly: [
      { id: 'hrd-stella', o: 'h_stella', co: 'Stella: odemknout a rovnou na Lv.60', jak: 'Ze starší Hero Shard Legend Luxury Giftbox (bez Raidary) vyber Stellu ×10. Budeš mít 52 z 50.', kde: 'Equipment → Backpack Favorite → Gift Pouch, potom Hero', cena: '1 krabice a 1,6 mil. zlata', zisk: 'všem Attack +125 a Attack +6 %' },
      { id: 'hrd-tri', o: 'h_atreus', co: 'Atreus, Shingen a Ophelia na ★3', jak: 'Budeš mít 20 hrdinů na ★3. Zkontroluj medaili a kdyby nenaskočila, přidej Iris.', kde: 'Hero → hrdina → Evolution', cena: '40 úlomků a 50 000 zlata za každého', zisk: 'medaile Hero base stats +5 %' },
      { id: 'hrd-raidara', o: 'h_raidara', co: 'Hero Assist: Raidara místo Shade', jak: 'Je to zdarma.', kde: 'Hero → Hero Assist', zisk: '+85 Attack a +344 HP' },
      { id: 'hrd-aquea', o: 'h_aquea', co: 'Aquea na Bravery Lv.20', jak: 'Než krabice otevřeš, podívej se u Aquey v Hero Assist, že další krok chce 40 úlomků a 20 fialových Eternal Trialstone (máš 21). Potom novější Luxury krabice (×12) a všech 5 oranžových (×5) = 40 ze 40.', kde: 'Hero → Hero Assist', zisk: 'všem Attack +200 (?)' },
      { id: 'hrd-bonnie', o: 'h_bonnie', co: 'Bonnie na Bravery Lv.20', jak: 'Úlomky na to máš.', kde: 'Hero → Hero Assist', cena: '60 úlomků', zisk: 'všem Attack +150 (?)' },
      { id: 'hrd-shari', o: 'h_shari', co: 'Shari na Bravery Lv.40', jak: 'V Soulstone Shopu ber každý týden 6× zelený Trialstone, potřebuješ 100 a máš 28. Úlomky nekupuj, chybí 19 a přibývají samy. Kdyby na konci chyběly, dorovnej je dvěma fialovými krabicemi (×4).', kde: 'Hero → Hero Assist', cena: '120 úlomků a 100 zelených Trialstone', zisk: 'všem Damage to normal enemies +5 %', az: 'nejdřív 4. 1.' },
      { id: 'hrd-onir', o: 'x_h_onir', co: 'Onir na ★7', jak: 'Máš 258 ze 400 úlomků. Až bude Shari hotová, dej na něj každý týden 300 Soulstones, to je 15 úlomků. Vyjde to asi na osm až deset týdnů.', kde: 'World → Cargo Ship → Soulstone Shop', zisk: 'všem Projectile Resistance +10 %', az: 'po Shari', otazka: 'onir' },
      { id: 'hrd-wukong30', o: 'h_wukong', co: 'Wukong na Bravery Lv.30, potom levely do 39', jak: 'Tohle je hlavní cíl. Máš 30 z 60 úlomků. Z každé S Grade Hero Shard Choice Chest ber Wukonga. Fialové Eternal Trialstone po Aquee nedávej nikomu jinému. Když jich 1. března bude míň než 50, dokup je v Soulstone Shopu (5 za 160).', kde: 'Hero → Wukong → Hero Assist', cena: '60 úlomků Wukonga, 50 fialových Trialstone a 60 000 zlata', zisk: 'asi +350 Attack a +1 400 HP (?), po zásahu Attack +20 % a Dodge +10 % na 3,5 s', az: 'až bude 60 úlomků, odhadem v půlce března' },
      { id: 'hrd-bobo', o: 'h_bobo', co: 'Bobo na ★4 a potom na Bravery Lv.40', jak: 'Patří mu všechny další krabice: Luxury dá 20 úlomků, oranžová i fialová 2. Nech je zavřené, dokud nedají dohromady 80 na ★4 (třeba 4 Luxury). Potom sbírej 120 na Bravery.', kde: 'Hero → Bobo, potom Hero Assist', cena: '200 úlomků a 100 zelených Trialstone', zisk: 'všem Attack +3 % a silnější pomocník Wukonga', az: 'až budou krabice na 80 úlomků' },
      { id: 'hrd-blazo', o: 'h_blazo', co: 'Blazo na ★2', jak: 'Chybí 4 úlomky a přijdou samy, za minulých 8 dní jich přibylo 10. Krabice na něj nedávej.', kde: 'Hero → Blazo → Evolution', zisk: 'všem Damage to Ground Units +80', az: 'až bude 20 úlomků' },
      { id: 'hrd-dragongirl', o: 'h_dragongirl', co: 'Dragon Girl na ★3 a potom na Bravery Lv.20', jak: 'Počká, dokud nebude hotový Bobo a Wukong na Bravery Lv.30. Brala by mu fialové Trialstone.', kde: 'Hero → Dragon Girl, potom Hero Assist', cena: '51 úlomků a 20 fialových Trialstone (?)', zisk: 'všem Attack +260', az: 'nejdřív v dubnu' },
      { id: 'hrd-wukong', o: 'h_wukong', co: 'Wukong na ★5', jak: 'Bere stejné úlomky jako Bravery, proto až po Bravery Lv.30. Potom porovnáme ★5 (120 úlomků) a Bravery Lv.40 (90 úlomků, všem Damage to Bosses +15 %). Nech si na něj 9 000 Evolution Chip a 300 000 zlata.', kde: 'Hero → Wukong', zisk: 'skilly 72 Forms a Monkey Mirage', az: 'až po Bravery Lv.30' }
    ],
    nedelat: ['45 mil. zlata nech ležet na talenty na levelu 111.', 'Další hrdiny teď nevyvíjej, ★5 ostatním nic nedá.', 'Úlomky Ayany, Meowgika, Helixe a Urasila si nech.', 'Krabici s úlomky neotvírej, dokud s ní něco nedokončíš. Zavřená počká, žádný S hrdina v ní není.', 'Úlomky Wukonga nedávej na ★5, dokud nemá Bravery Lv.30.'] },

  { id: 'skiny', nazev: 'Skiny a outfity', o: 's_outfit', otazka: 'kupony',
    uvod: 'Kvůli skinům žádný balíček nekupuj. Na to, co se vyplatí, už kupony máš.',
    ukoly: [
      { id: 'skin-urasil', o: 'h_urasil', co: 'Koupit Urasil – Royal Knight', jak: 'Jediný fialový outfit, který teď dává smysl.', kde: 'Hero → Outfits', cena: '55 z 87 fialových', zisk: 'HP +150 všem' },
      { id: 'skin-zbrane', o: 'x_modstone', co: 'Skiny zbraní za Weapon Modstone', jak: 'Čtyři skiny s Attack dají bonus, i když tu zbraň nenosíš. Když hra ukáže cenu v gemech, nekupuj.', kde: 'Equipment → zbraň → tričko', cena: '2 850 z 2 960 Weapon Modstone', zisk: 'dohromady Attack +660 (?)' },
      { id: 'skin-rolla', o: 'h_rolla', co: 'Šetřit zlaté kupony na Rolla – Ice Empress', jak: 'Máš 32, chybí 38. Pirate Captain pro Bonnie už máš, ten znovu nekupuj.', kde: 'Hero → Outfits', cena: '70 zlatých', zisk: 'Attack +100 všem', az: 'až bude 70 zlatých kuponů' },
      { id: 'skin-golden', o: 'x_kupon_dazzling', co: 'Golden Eyes na Lv.30', jak: 'Všechny červené kupony (Dazzling) jdou sem. Máš 8 a Clan Shop prodává 1 týdně.', kde: 'Hero → Outfits', cena: '16 Dazzling', zisk: 'Wukong Attack +3 %', az: 'až bude 16 Dazzling' },
      { id: 'skin-melinda', o: 'h_melinda', co: 'Vánoční outfit pro Melindu', jak: 'Přijde sám s prahem 20 000 ve Spend Gifts. Jen ho vyzvedni a odemkni.', kde: 'World → Events → Spend Gifts', cena: 'zdarma', az: 'po prahu 20 000', do: '2027-01-02' }
    ],
    nedelat: ['Vedlejší outfity nelevluj na 10 a 15. Všem hrdinům dávají něco jen levely 5, 20, 40, 60 a 80.', 'Zlaté kupony dávej za nový outfit, ne do levelů.', 'Skin zbraně za 50 000 gemů (řádek 10) nekupuj, zbraň v něm není.'] },

  { id: 'draci', nazev: 'Draci', o: 'x_dr_thunderfrost', otazka: 'draci',
    uvod: 'Největší jednorázový zisk ze všech front: nový SS drak místo Shadexe.',
    ukoly: [
      { id: 'dr-truhly', o: 'x_key_dragon', co: 'Dragon truhly: otevřít jen 2', jak: 'Kvůli úkolu v Lucky Ball (3 míčky). Potom se v Lucky Ball podívej, jestli nenaskočil další úkol na Dragon truhly. Když ano, otevři jen tolik, kolik chce. Zbytek nech na zvýšenou šanci na Magmara nebo Voideona. Počítadlo garance se přenáší, otevřené truhly nepropadnou.', kde: 'Shop → Chests', cena: '2 ze 157 klíčů', do: '2026-12-29', otazka: 'klice' },
      { id: 'dr-nasadit', o: 'x_dr_mistarion', co: 'Mistarion místo Shadexe na Lv.48', jak: 'Shadexe sundej, nasaď Auspicious Mistarion a dej mu Lv.48. Jeho magii nepouštěj. Shadex zůstane v batohu na Lv.60. Potom zahraj N93 s Mistarionem i se Shadexem.', kde: 'Equipment → Dragon Magic', cena: '7 900 Balanced Magestone a 8,6 mil. zlata', zisk: '+2 231 Attack a +4 143 HP' },
      { id: 'dr-magmar', o: 'x_dr_magmar', co: 'Magmar na Lv.49', jak: 'Kameny už máš, jde to hned.', kde: 'Equipment → Dragon Magic', cena: '400 z 614 Attack Magestone' },
      { id: 'dr-magmar-pe', o: 'x_dr_magmar', co: 'Magmar na Perfect Epic', jak: 'Až dostaneš SS draka ze SS Grade Dragon Sourcestone (60/60): nasazený Magmar + druhý Magmar + ten nový. Když padne Voideon, neobětuj ho a napiš mi. Mistarion zůstane nasazený.', kde: 'Equipment → Dragon Magic → Promote', zisk: 'asi +280 Attack a +800 HP, později oheň −30 %', az: 'až bude Sourcestone 60/60 (do 4. 1.)' },
      { id: 'dr-geogon', o: 'x_dr_geogon', co: 'Defense Magestone do Geogona', jak: 'Z Lv.56 na 57. Shadex půjde do batohu, tak kameny dej Geogonovi.', kde: 'Equipment → Dragon Magic', cena: '480 z 671 Defense Magestone a 750 000 zlata' }
    ],
    nedelat: ['Auspicious Mistariona neobětuj, dokud nevíš, co padne z truhel.', 'Shadexe nerozebírej. Na N93 zkus nového draka i jeho.', 'Zlaté A sochy neslučuj.', 'Magii nového draka nepouštěj, manu potřebuje Magmar a štít Geogona.'] },

  { id: 'mazlicci', nazev: 'Mazlíčci a Pet Park', o: 'p_penguin', otazka: 'mazlicci',
    uvod: 'Pet truhly mají zvýšenou šanci jen do úterý 22. 12. v 17:00.',
    ukoly: [
      { id: 'pet-truhly', o: 'c_pet', co: 'Otevřít Pet truhly', jak: 'Nejdřív udělej zkoušku za 300 gemů a ve Spend Gifts si vezmi 3 Pet klíče. S 12 klíči ti do garance chybí jediný.', kde: 'Shop → Chests', cena: '9 + 3 Pet klíče', do: '2026-12-22', otazka: 'klice' },
      { id: 'pet-penguin', o: 'p_penguin', co: 'Polar Penguin King na Lv.80', jak: 'První v pořadí, chybí mu jediný level.', kde: 'Equipment → Pet', cena: '600 Pet Snack a 500 000 zlata', zisk: 'Damage to Mobs +5 %' },
      { id: 'pet-cat', o: 'p_cat', co: 'Nightstar Cat na Lv.40 a hvězda', jak: 'Bude to třetí fialový mazlíček, za to je medaile.', kde: 'Equipment → Pet', cena: 'asi 300 Snack a 4 Core', zisk: 'Attack +60 a medaile Attack +100 (?)' },
      { id: 'pet-worm', o: 'p_worm', co: 'Thunderworm na Lv.40 a hvězda', jak: 'Core na hvězdu nechce.', kde: 'Equipment → Pet', cena: 'asi 2 640 Snack', zisk: 'HP +400' },
      { id: 'pet-turtle', o: 'p_turtle', co: 'Amethyne Turtle na Lv.40', jak: 'Poslední v pořadí, potom ti zbude asi 480 Pet Snack.', kde: 'Equipment → Pet', cena: 'zbytek Pet Snack', zisk: 'HP +400' },
      { id: 'pet-vejce', o: 'x_m_flameghost', co: 'Líhnout 4× Flame Ghost', jak: 'Vejce padají v Hero 27 a Hero 31. Do všech čtyř míst dej stejné vejce, každé zabití se pak počítá všem.', kde: 'World → Estate → Hatchery', zisk: 'Crit Damage', az: 'až se vylíhnou 4× Thorny Snake', otazka: 'petpark' },
      { id: 'pet-penguin-hvezda', o: 'x_g35', co: 'Polar Penguin King: modrá hvězda', jak: 'Chybí 5 úlomků. 11 Pet Awakening Core šetři jen na něj, potřebuje 10.', kde: 'Equipment → Pet', cena: '10 Core', zisk: 'medaile Max HP +300 a nový skill', az: 'až bude 30 úlomků' },
      { id: 'pet-unicorn', o: 'p_unicorn', co: 'Empyrean Unicorn: další hvězda', jak: 'Máš 45 z 50 úlomků. Přednost má v obchodě Gourmet Feast, až se vrátí.', kde: 'Equipment → Pet', zisk: 'Attack +149 a HP +746', az: 'až bude 50 úlomků' }
    ],
    nedelat: ['Odpočívající mazlíčky přes Lv.40 nelevluj.', 'V Pet Parku neplať Lucky Machine, Mystery Chest ani volná vejce.'] },

  { id: 'systemy', nazev: 'Empyrium, křídla, relikvie', o: 'e_scepter', otazka: 'systemy',
    uvod: 'Empyrium má oba sloty prázdné a jedno z nich můžeš zaplnit hned.',
    ukoly: [
      { id: 'emp-scepter', o: 'e_scepter', co: 'Stardust Scepter odemknout a nasadit', jak: 'Máš 30 z 30.', kde: 'Equipment → Empyrium', cena: '2 000 Glittersand a 2,65 mil. zlata', zisk: 'Attack +280, HP +2 240 a déšť hvězd každých 6 s', otazka: 'empyrium' },
      { id: 'rel-starlight', o: 'c_relic', co: 'Vylepšit relikvie, kterým svítí Enhance', jak: 'Starlight Stone na to máš 2 069.', kde: 'Talent → Relic' },
      { id: 'emp-die', o: 'e_die', co: 'Die of Destiny do druhého slotu', jak: 'Máš 42 z 60 úlomků. Ber je v klanu (Random SS ne, S úlomky ano) a v akcích.', kde: 'Equipment → Empyrium', cena: '5 000 Glittersand a 6,6 mil. zlata', az: 'až bude 60 úlomků', otazka: 'empyrium' },
      { id: 'kr-nocturne', o: 'w_nocturne', co: 'Nocturne Wings na Lv.90', jak: 'Všechno Winged Breath dávej sem. Je to asi 8 týdnů, práh 50 000 to zkrátí.', kde: 'Equipment → Wings', zisk: 'Attack +300', az: 'průběžně, teď Lv.67' }
    ],
    nedelat: ['Winter Wings nelevluj.', 'Evernight Lamp (řádek 7) a Radiant Globe nekupuj.', 'Goldwish Cudgel dál nežeň, další stupeň chce Wukonga ★7.'] },

  { id: 'truhly', nazev: 'Klíče a truhly', o: 'x_key_prisma', otazka: 'klice',
    uvod: 'Pet truhly najdeš u mazlíčků a Dragon truhly u draků.',
    ukoly: [
      { id: 'tr-sigil', o: 'c_sigil', co: 'Sigil truhly', jak: 'Máš 15 klíčů, krabice zbraně přidá 60. Akce část klíčů vrací, skonči na 90 otevřeních.', kde: 'Shop → Chests', do: '2027-01-02' },
      { id: 'tr-celestite', o: 'c_celestite', co: 'Celestite truhly', jak: 'Máš 13 klíčů, s klíči zdarma dojdi na 15 a dál podle toho, co se vrátí.', kde: 'Shop → Chests', do: '2027-01-02' },
      { id: 'tr-manor', o: 'c_estate', co: '16 Manor klíčů: zaručený Epic dělník', jak: 'Máš 7 a z klanu bereš 3 týdně.', kde: 'World → Estate', az: 'kolem 3. 1.' },
      { id: 'tr-prisma', o: 'x_key_prisma', co: 'Prismastone klíče otevřít naráz', jak: 'Máš 199 a ještě přibudou. Hledáš Expedition Fist nebo Celestial Might. Nejlepší je, když zároveň běží zvýšená šance na Celestial.', kde: 'Shop → Chests', az: 'až přijde Prismastone Chest Rebate, nejspíš v únoru', otazka: 'trident' }
    ],
    nedelat: ['199 Prismastone klíčů teď neotvírej, nikde se nepočítají.', 'Krabici S zbraně nech zavřenou.', '25 Relic klíčů nech na jejich vlastní akci.'] },

  { id: 'kapitoly', nazev: 'Kapitoly', o: 'x_g58', otazka: 'posun',
    uvod: 'Nejdřív si vezmi sílu, která ti leží na účtu (Stella, totemy, Refine, drak). Se SS zbrojí to půjde ještě snáz.',
    ukoly: [
      { id: 'kap-i12', o: 'st_pisek', co: 'Dohrát Inferno 12', jak: 'Zbývá 10 místností. Místo Dragon\'s Ring zkus Bull Ring z batohu a u ďábla ber Through the Wall. Hru během Inferna nevypínej.', zisk: '5 úlomků Judgment Wings' },
      { id: 'kap-n93', o: 'st_tL', co: 'Normal 93', jak: 'Zkus to s novým drakem i se Shadexem. Geogonův štít střídej s nesmrtelností Frothy Capy, ať nejdou naráz.' },
      { id: 'kap-h63', o: 'st_k', co: 'Hero 63', jak: 'Stejná sestava jako na Normal 93.', az: 'po Normal 93' }
    ],
    nedelat: ['Za gemy se oživuj jen v místnosti 9 nebo 10.', 'Sestavu na odolnost proti střelám teď nestav, příšery kolem N93 ji zčásti ignorují.'] },

  { id: 'obchody', nazev: 'Obchody každý týden', o: 's_clan_shop', otazka: 'obchody',
    uvod: 'Samy se odškrtnou zpátky, když se obchod obnoví.',
    ukoly: [
      { id: 'ob-clan', o: 'x_kupon_dazzling', co: 'Clan Shop', jak: 'Tenhle týden Dazzling Coupon (3 000) a 3× Manor Key (6 000), úlomek Empyria už máš. Příště začni úlomkem Empyria za 5 000.', kde: 'World → Clan → Clan Shop', cena: '9 000 z 11 383 bodů', opak: 'tyden', den: 0 },
      { id: 'ob-pet', o: 'p_frog', co: 'Pet Shop: 3× Fiery Frog a 4× Verdafrost Bear', jak: 'Zbytek mincí šetři do neděle na Pet Awakening Core, vychází to těsně.', kde: 'World → Estate → Pet Shop', cena: '205 ze 483 mincí', zisk: 'dvě hvězdy mazlíčků', do: '2026-12-27' },
      { id: 'ob-soul', o: 'm_trial', co: 'Soulstone Shop', jak: 'Úlomek zdarma a 6× zelený Trialstone pro Shari. Až bude hotová, přejdi na Onira ×15.', opak: 'tyden', den: 1 },
      { id: 'ob-honor', o: 'ev_duel', co: 'Honor Shop', jak: 'Vajíčko zdarma. Honor Stones nejdřív na Shade – Crimson Blade, potom Void Fragment ×10 za 2 500 a kupony.', opak: 'tyden', den: 0 },
      { id: 'ob-weekly', o: 'x_void_fragment', co: 'Weekly Quests: vybrat', jak: 'Je v nich 5 Void Fragment, klíče a kupony.', kde: 'Quests', opak: 'tyden', den: 0 }
    ],
    nedelat: ['Mysterious Mage: karty do 150 gemů ano, za 300 a víc ne.', 'Materiály ani Void Fragment v Soulstone Shopu nekupuj, Soulstones patří hrdinům.'] },

  { id: 'foto', nazev: 'Vyfotit pro mě', o: 's_gemy', otazka: 'nazvy',
    uvod: 'Z videa to nejde přečíst. Stačí natočit další video nebo poslat snímky do chatu.',
    ukoly: [
      { id: 'foto-medaile', o: 'k_bluebookS', co: 'Medaile za výbavu', jak: 'Celý seznam, ať vidím, co je splněné.', kde: 'World → Medal → Equipment' },
      { id: 'foto-gemy', o: 'x_g11', co: 'Kolik máš teď gemů a Stellarite', jak: 'Ve videu to bylo 52 872 a 6 850. Když máš gemů o hodně víc, nákup přepočítám.', kde: 'horní lišta' },
      { id: 'foto-refine', o: 'i_talisman', co: 'Refine a glyfy u všech devíti kusů', jak: 'Kvůli dalšímu pořadí a volným Core slotům.', kde: 'Equipment → kus → Refine' },
      { id: 'foto-kovarna', o: 's_trident', co: 'Seznam v Divine Arms Smithing', jak: 'Zajímá mě, jestli tam je Warsignet a co přesně chce.', kde: 'Equipment → Blacksmith → Divine Arms Smithing' },
      { id: 'foto-skiny', o: 'x_modstone', co: 'Skiny zbraní s cenami', jak: 'Klepni na tričko u zbraně.', kde: 'Equipment → zbraň → tričko' },
      { id: 'foto-assist', o: 's_assist', co: 'Assist List až dolů', jak: 'Uvidím, komu ještě chybí pár úlomků.', kde: 'Hero → Hero Assist' },
      { id: 'foto-ostatni', o: 'ev_expedition', co: 'Estate Shop, patro Expedition, slunce u Play v N93', jak: 'Tři drobnosti na jedno natočení.' }
    ],
    nedelat: [] }
];
