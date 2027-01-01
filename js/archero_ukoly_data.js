// Archero – úkoly k zaškrtávání (Michal 21. 12. 2026: „abych zaklikával, co jsem již udělal, co dělat nebudu … přehled na všech
// frontách“). Píše Claude po každém videu; zobrazení, stavy a ukládání js/archero_ukoly.js. Podklad: SKILLY/osobni-archero/zdroje/plan_….md.
//   fronta { id, nazev, o (obrázek), uvod?, otazka (karta), ukoly, nedelat }
//   úkol   { id, o, co, jak, kratce? (jedna věta ke kroku v „Teď udělej“), kde?, zisk?, cena?, priorita? (4 nejdřív, protože dává energii na ostatní, 3 zásadní, 2 důležité, 1 běžné, 0 nikdy mezi kroky), po? [id úkolů, na které čeká],
//            do? ('RRRR-MM-DD' = konec herního dne, 17:00; jiná hodina = utc: hodina v UTC), az? (na co čeká = „Až potom“), od? (ISO čas, kdy se z „Až potom“ sám přesune mezi dnešní),
//            opak? 'den' | 'tyden' (+ den = den v týdnu, kdy se v 17:00 obnoví: 0 neděle, 1 pondělí), dny? (herní dny 0–6), otazka? }
// id se nikdy nemění ani nepoužije znovu na jinou věc – visí na něm Michalovo zaškrtnutí.

export const KDY = '31. 12. 2026 ve 14:00';

export const FRONTY = [
  { id: 'eventy', nazev: 'Akce, které končí', o: 'm_zvonek', otazka: 'eventy',
    ukoly: [
      { id: 'ev-xmas-karty', o: 'u_karty', co: 'Champions\' Christmas: vybrat karty za energii', kratce: 'Za 120, 160, 200 a 250 energie denně jsou vždy 2 karty.', jak: 'Počítá se to do půlnoci, ne do 17:00. Energii kvůli tomu nedokupuj. Do 4. 1. 17:00 dožeň 900 XP, je za ně krabice s kartou na výběr.', kde: 'World → Champions\' Christmas → Quest', cena: 'zdarma', zisk: 'karty Memoir', opak: 'den', do: '2027-01-18', priorita: 2, otazka: 'eventy' },
      { id: 'ev-spend-gifts', o: 'u_packs', co: 'Spend Gifts: vybrat, co tam leží', kratce: 'Nic nekupuj, jen se podívej na modrý dárek.', kde: 'World → modrý dárek', cena: 'zdarma', do: '2027-01-02', priorita: 2 },
      { id: 'ev-myst-zdarma', o: 'm_myst_krystal', co: 'Mystarium: balíček zdarma', kratce: 'Je v něm krystal na další tah.', jak: 'Vyber ho dřív, než koupíš krystal za 5 Gold.', kde: 'Mystarium Treasure Hunt → Packs', cena: 'zdarma', az: '1. 1. od 17:00', od: '2027-01-01T16:00Z', do: '2027-01-06', priorita: 2 },
      { id: 'ev-hd30', o: 'ev_defense', co: 'Hero Defense: poslední 3 hry', kratce: 'Zdarma jsou dvě denně: dvě do pátku 1. 1. 17:00, třetí po něm.', jak: 'V úkolu Golden Bell máš 27 z 30, za splnění je 10 ponožek. Třetí pokus za gemy nekupuj, stihneš to i bez něj.', kde: 'World → Events → Hero Defense', cena: '15 energie', zisk: '10 ponožek, zlato a XP', do: '2027-01-02', priorita: 3, otazka: 'defense' },
      { id: 'ev-stromek', o: 'm_zvonek', co: 'Golden Bell: dotočit celý stromek', kratce: 'Tři zbylé úkoly dají 40 ponožek, přesně na poslední 4 losy.', jak: 'Půjde to po třetí hře Hero Defense. Vyber ponožky za přihlášení, za Hero Defense a za 75 000 gemů. Do gemů chybí 1 089, dají je Stage Rewards a první dohrání nových kapitol.', az: 'po třetí hře Hero Defense, 1. 1. po 17:00', od: '2027-01-01T16:00Z', kde: 'World → Golden Bell Blessing', cena: 'zdarma', zisk: '5 zvonků, Soulfire Embers, plánky a krystal', do: '2027-01-02', priorita: 3, po: ['ev-hd30'] },
      { id: 'ev-zvonky15', o: 'm_holy_src', co: 'Golden Bell Shop: 6× Holy Relic Sourcestone a 20× Oracle Chapter', kratce: 'Sourcestone za 10 zvonků, Oracle za 5. Víc už nepotřebuješ.', jak: 'Sourcestone budeš mít 51 z 60. Oracle Chapter jsou na sigily.', kde: 'Golden Bell Blessing → Shop', cena: '15 zvonků (máš 10, dalších 5 je na stromku)', az: 'až dotočíš stromek', od: '2027-01-01T16:00Z', do: '2027-01-02', priorita: 2, po: ['ev-stromek'] },
      { id: 'ev-voyages-prihlaska', o: 'k_mightS', co: 'Age of Voyages: podívat se, jestli jsi přihlášený', kratce: 'Akce běží od 31. 12., asi 28 dní.', jak: 'Když tě pustí dovnitř, vyfoť celý obchod, obě měny odshora dolů. Hledáme v něm Demon King Ring a Demon King Spearshield. S nákupem počkej na konec akce.', kde: 'World → Events → Age of Voyages', do: '2027-01-02', az: '31. 12. od 17:00', od: '2026-12-31T16:00Z', priorita: 2 },
      { id: 'ev-voyages-den', o: 'k_fistS', co: 'Age of Voyages', jak: 'Utrať akční body: denně 50 a dvakrát 5 za reklamu, do dalšího dne se přenese jen 20. Jestli přihlášený nejsi, dej Nebudu.', kde: 'World → Events → Age of Voyages', opak: 'den', az: '31. 12. od 17:00', od: '2026-12-31T16:00Z', do: '2027-01-28' },
      { id: 'ev-tile-konec31', o: 'x_tile', co: 'Magic Tile: utratit lístky', jak: 'Nejvíc se hodí třetí sloupec, dá 3 Sigil klíče, a druhá řádka s 5 úlomky Scepteru. Lístky za gemy nekupuj.', kde: 'World → Magic Tile', do: '2027-01-02', priorita: 1 },
      { id: 'ev-sigil19', o: 'c_sigil', co: 'Sigil Carnival: 19 truhel, jen když máš 19 klíčů', jak: 'Máš 16. Tři dá Magic Tile. Bez nich Sigil truhly neotvírej a klíče nech na další Carnival.', kde: 'Shop → Chests → Sigil Chest', zisk: '3 klíče zpátky', do: '2027-01-02', priorita: 1 },
      { id: 'ev-myst-silver', o: 'm_realm_silver', co: 'Mystarium: utratit Silver', kratce: 'Void Fragment ×10 za 300 a dvakrát Oracle ×50 po 300.', jak: 'Nejdřív Void Fragment, potom Oracle Chapter. Náhodnou S výbavu za 1 000 neber, většina výsledků ti nic nedokončí.', kde: 'Mystarium Treasure Hunt → Shop → Realm Silver Coin', cena: '900 Silver (máš 858, na desce leží ještě 300)', do: '2027-01-07', priorita: 2 },
      { id: 'ev-myst-gold', o: 'm_realm_gold', co: 'Mystarium: krabice S výbavy za 400 Gold', kratce: 'Vyber z ní Demon King Spearshield. Když tam není, Demon King Ring.', jak: 'Máš 244 Gold a na desce leží dalších 120. Když do 6. 1. na 400 nedojdeš, vezmi Cryocharge ×10 za 250 a zbytek dej do Premium Coupon.', kde: 'Mystarium Treasure Hunt → Shop → Realm Gold Coin', cena: '400 Gold', zisk: 'krmivo na Trident Mythic +1, nebo chybějící prsten', az: 'až budeš mít 400 Gold, nejpozději 7. 1.', do: '2027-01-07', priorita: 2 },
      { id: 'ev-myst-tah', o: 'm_myst_krystal', co: 'Mystarium: poslední tahy', jak: 'Vyber krystaly za přihlášení, za 10 000 příšer a za 15 000 gemů. Další je v balíčku zdarma. Tah stojí 6 krystalů. Denní krystal za 5 Gold kup, jen když ti tah dorovná.', kde: 'Mystarium Treasure Hunt → Quest', do: '2027-01-06', priorita: 2 },
      { id: 'ev-memoir', o: 'b_memoir', co: 'Memoir: dokončit knihu 10', kratce: 'Chybí v ní jediná karta a krabice s výběrem ti leží v batohu.', jak: 'Než krabici otevřeš, podívej se v knize 10 na odměnu. Kniha 11 dává 5× S Grade Dragon Sourcestone (fialový krystal s drakem). Když je dává i kniha 10, budeš mít 63 z 60 a z nich S draka. Zapamatuj si obrázek chybějící karty, krabice jména nepíše. Když je odměna jiná nebo karta v nabídce není, krabici nech zavřenou a vyfoť mi to.', kde: 'Equipment → Backpack Favorite → Gift Pouch', cena: 'zdarma', zisk: 'nejspíš S socha draka v Epic (?)', do: '2027-01-18', priorita: 3, otazka: 'kupony' },
      { id: 'ev-passy', o: 'u_pass', co: 'Passy sezony 191: naposledy Receive All', jak: 'Těsně před koncem sezony projdi všechny passy ještě jednou.', do: '2027-01-04', az: 'až 3. nebo 4. 1.', od: '2027-01-03T00:00Z', priorita: 2 }
    ],
    nedelat: ['Balíčky v Mystariu nekupuj, ani za Stellarite. Ty patří na Growth Fund.', 'Oživení a dokupy pokusů v akcích vynech.'] },

  { id: 'truhly', nazev: 'Klíče a truhly', o: 'x_key_prisma', otazka: 'trident',
    ukoly: [
      { id: 'dr-truhly261', o: 'x_key_dragon', co: 'Otevřít Dragon truhly do prvního SS draka', kratce: 'Máš 261 klíčů a drak je jistý nejpozději za 178 otevření.', jak: 'Otevírej po deseti, utratíš tím nejvýš 9 klíčů navíc. Zvýšenou šanci mají Thunderfrost Wings a Viridax. Jakmile jeden padne, přestaň, počítadlo začne znovu od nuly.', kde: 'Shop → Chests → Dragon Chest', cena: 'nejvýš 180 klíčů', zisk: 'SS drak v Epic, možná i S sochy pro Swordiana', do: '2027-01-02', priorita: 3, otazka: 'draci' },
      { id: 'tr-celestite5', o: 'c_celestite', co: 'Otevřít 5 Celestite truhel', kratce: 'Dvě krabice Chest Key Choice vyměň za 8 klíčů. Carnival ti 8 klíčů vrátí.', jak: 'V Carnivalu máš 25 z 30. Otevři pět truhel a zbylé klíče nech ležet.', kde: 'Equipment → Gift Pouch → Chest Key Choice Giftbox', cena: '2 krabice z 60', zisk: '8 Celestite klíčů zpátky', do: '2027-01-02', priorita: 3, otazka: 'eventy' },
      { id: 'tr-golden-obsidian', o: 'c_obsidian', co: 'Otevřít 2 Golden a 1 Obsidian', jak: 'Nic na ně nečeká.', kde: 'Shop → Chests', priorita: 1 },
      { id: 'tr-prisma-dk', o: 'x_key_prisma', co: 'Prismastone: otevírat do prvního S prstenu', kratce: 'Okno Demon King běží od 6. do 9. 1. Jakmile padne S prsten, přestaň.', jak: 'Hledáš Demon King Ring nebo Expedition Ring. Otevírej po deseti. Podle výpočtu má polovina hráčů prsten do 81 truhel a tři čtvrtiny do 155. Zbytek klíčů patří do Prismastone Chest Rebate.', kde: 'Shop → Chests → Prismastone Chest', cena: 'nejvýš 290 klíčů', zisk: 'poslední prsten na Warsignet', az: 'od 6. 1. 17:00', od: '2027-01-06T16:00Z', do: '2027-01-09', priorita: 3 },
      { id: 'tr-prisma-rebate', o: 'c_prisma', co: 'Zbytek Prismastone klíčů do Rebate', jak: 'Rebate vrací asi pětinu klíčů a za 100 a 300 otevření bývá S kus navíc. Když ti do 100 nebo 300 bude pár klíčů chybět, doplň je z krabic Chest Key Choice.', kde: 'Shop → Chests → Prismastone Chest', az: 'odhad 20. 1. až 8. 3.', priorita: 2, otazka: 'eventy' },
      { id: 'pet-carnival', o: 'c_pet', co: 'Pet klíče otevřít až v Pet Chest Carnival', jak: 'Máš jich 26. Zvýšená šance je u Pet truhly pořád a klíče nepropadají.', kde: 'Shop → Chests → Pet Chest', zisk: 'pár klíčů zpátky', az: 'odhad únor až březen, nejpozději konec května', priorita: 1, otazka: 'mazlicci' }
    ],
    nedelat: ['Relic, Manor ani Prismastone za gemy nekupuj.', 'Zbylých 58 krabic Chest Key Choice nech zavřených.'] },

  { id: 'kapitoly', nazev: 'Kapitoly', o: 's_kapitola', otazka: 'stage',
    ukoly: [
      { id: 'kap-stage5', o: 'u_stage', co: 'Vybrat 5 Stage Rewards', kratce: 'Leží u ostrova. Do 2. 1. se gemy z nich počítají do Golden Bell, nejspíš i do Mystaria.', jak: 'Je v nich i energie, proto je ber, když máš málo. Nad 40 se přestane sama doplňovat.', kde: 'World → truhla pod kapitolou', zisk: 'gemy, energie a klíče', do: '2027-01-02', priorita: 4 },
      { id: 'kap-n101x2', o: 'm_energie', co: 'Normal 101 dohrát dvakrát', kratce: 'Teprve po druhém dohrání v ní jde Quick Raid a padá tam zbraň i náramek.', jak: 'Jsi v místnosti 3 z 10. Příšery jsou slabší než v Normal 100 a do 2. 1. mají díky Golden Bell o 37 % méně útoku i HP.', cena: '5 energie za pokus', zisk: '300 gemů a 25 energie za první dohrání', priorita: 3, otazka: 'stage' },
      { id: 'kap-n102-110', o: 'm_energie', co: 'Pokračovat Normal 102 až 110', kratce: 'Do 2. 1. mají příšery díky Golden Bell o 37 % méně útoku i HP.', jak: 'Kapitoly 101 až 110 mají podle tabulky wiki slabší příšery než stovka. Normal 108 dohraj dvakrát, padá v ní zbraň i náramek.', zisk: '200 až 300 gemů za každou', po: ['kap-n101x2'], priorita: 2 },
      { id: 'kap-lv111', o: 'x_g11', co: 'Level 111: vyzvednout 11 000 gemů', kratce: 'Leží v Growth Fundu, vychází to kolem 2. 1.', jak: 'Vyzvedni je do 6. 1., ať se počítají i do úkolu v Mystariu. Zároveň se odemkne další talent.', kde: 'World → Packs → Growth Fund', zisk: '11 000 gemů', az: 'na levelu 111, odhad 2. 1.', do: '2027-01-06', priorita: 3, otazka: 'nakupy' },
      { id: 'kap-h72', o: 'h_athena', co: 'Hero 72 dohrát', jak: 'Jsi v místnosti 19 z 30. Zkus ji, až se zasekneš v Normal.', az: 'až se zasekneš v Normal', priorita: 1 },
      { id: 'kap-i12-po', o: 'st_pisek', co: 'Dohrát Inferno 12', jak: 'Zbývá 10 místností. Pozor na ledové pasti a hru během Inferna nevypínej.', zisk: '5 úlomků Judgment Wings', az: 'až se zasekneš v Normal', priorita: 1 }
    ],
    nedelat: ['Oživovat za gemy se vyplatí jen těsně před koncem kapitoly.', 'Hero ani Inferno kvůli vejcím nefarmi.'] },

  { id: 'vybava', nazev: 'Výbava a SS kusy', o: 'x_ss_warsignet', otazka: 'trident',
    ukoly: [
      { id: 'vyb-adv-locket', o: 'i_talisman', co: 'Locket: Refine Advance', kratce: 'Chce jeden obyčejný Legendary medailon.', jak: 'V nabídce máš jen dva Bulletproof Lockety a S medailon Expedition Locket. Ani jeden tam nedávej, Bulletproof jsou na Resistance build.', kde: 'Equipment → Locket → Refine', cena: '1 obyčejný Legendary medailon', az: 'až padne jiný obyčejný Legendary medailon', priorita: 1, otazka: 'resistance' },
      { id: 'jew-prestavba', o: 'j_calaite', co: 'Přeskládat drahokamy: Bracelet na stupeň 27', kratce: 'Po crit zásahu se na chvíli zvedne útok. Nic se nespotřebuje.', jak: 'Calaite 8 z Armor dej do Bracelet a Calaite 6 z Bracelet do Armor. Emerald 7 ze Spirit 2 dej do Bracelet místo Amethyst 5 a do Spirit 2 dej Emerald 5 ze zásoby. Předtím všechno vyfoť.', kde: 'Equipment → Jewels', cena: 'zdarma', zisk: 'Armor 27, Bracelet 27, Spirit 2 23', priorita: 3, otazka: 'drahokamy' },
      { id: 'vyb-bracelet105', o: 'i_bracer', co: 'Celestial Bracer na Lv.105', jak: 'Svitků máš 8 607, stačí na všech pět levelů. Zlato máš taky. Levely se dají vrátit, takže až bude Warbracer, o nic nepřijdeš.', kde: 'Equipment → Bracelet → Upgrade', cena: 'asi 1 500 svitků a 1,1 mil. zlata za level', zisk: 'Attack +47 za level', priorita: 2 },
      { id: 'vyb-warsignet', o: 'x_ss_warsignet', co: 'Ukovat Warsignet', kratce: 'Další SS kus. Přidá útok a z obrany nic nezmizí.', jak: 'Teprve v den kování rozeber přebytky. Dají asi 1 815 rudy, zbytek přinesou slabé kusy z Prismastone truhel. V rezervě jsou Giant\'s Contract a Arcanum of Time v Legendary. Celestial Band dej přes Quality Down z Mythic +2 na Mythic.', kde: 'Equipment → Blacksmith → Divine Arms Smithing', cena: '2 500 rudy a 500 až 1 000 gemů', az: 'až padne S prsten', priorita: 3 },
      { id: 'vyb-trident1', o: 'x_ss_trident', co: 'Trident na Mythic +1', kratce: 'Nad 50 % HP výrazně vyšší poškození, pod 50 % tě vyléčí.', jak: 'Chybí 2 Demon King Spearshield v Epic a 6 obyčejných Epic zbraní, z toho 3 stejné. Flawless Divinite už máš. Rudu to nestojí, takže sbírej souběžně s Warsignetem.', kde: 'Equipment → Blacksmith', az: 'až budou zbraně, odhad leden až březen', priorita: 3 },
      { id: 'vyb-warbracer', o: 'x_ss_warbracer', co: 'Ukovat Warbracer', jak: 'Náramky třídy S máš všechny. Chybí 5 obyčejných Epic náramků, z toho 3 stejné, druhých 2 500 rudy a záložní Celestial Bracer aspoň v Legendary. Je to čistý útok, přijdeš o Collision Resistance, léčení a Divine Descent.', kde: 'Equipment → Blacksmith → Divine Arms Smithing', cena: '2 500 rudy', az: 'po Warsignetu', priorita: 2 },
      { id: 'vyb-warplate1', o: 'i_warplate', co: 'Warplate na Mythic +1', jak: 'Chybí tři stejné S zbroje v Epic a druhý Flawless Divinite. Na něj máš 141 z 300 Void Fragment.', az: 'až bude druhý Flawless Divinite', priorita: 1 },
      { id: 'vyb-weapon106', o: 'x_ss_trident', co: 'Trident na Lv.106', jak: 'Máš 1 341 z 2 000 svitků zbraně.', kde: 'Equipment → Weapon → Upgrade', az: 'až bude 2 000 svitků zbraně', priorita: 1 }
    ],
    nedelat: ['Zbraně pod Legendary, Epic prsteny, Epic zbroje a Epic knihy nerozebírej. Slabé zbraně slučuj po třech na Epic.', 'S kusy nikam nedávej a Fuse All nepoužívej.', 'Enlightenment na Mythic +2 nech být.', 'Ring 1 chce na Refine Perfect Epic prsten. Nedávej mu ho.'] },

  { id: 'hrdinove', nazev: 'Hrdinové', o: 'h_athena', otazka: 'hrdinove',
    ukoly: [
      { id: 'hrd-taranis5', o: 'h_taranis', co: 'Taranis na ★5', jak: 'Máš 152 ze 150 úlomků. Posílí jen jeho, bonus pro všechny hrdiny má až na ★7.', kde: 'Hero → Taranis', cena: '150 úlomků a 200 000 zlata', priorita: 1 },
      { id: 'hrd-wukong30', o: 'h_wukong', co: 'Wukong v Hero Assist na Lv.30', jak: 'Máš 37 z 60 úlomků. Na 55 úlomcích mu otevři pět červených S krabic. Po Aqueě a Dragon Girl ti zbude 13 fialových Trialstone, další kupuj každý týden v Soulstone Shopu jen pro něj.', kde: 'Hero → Hero Assist', cena: '60 úlomků, 50 fialových Trialstone a 60 000 zlata', zisk: 'Athena dostane Crit Chance +7 %', az: 'až bude 55 úlomků, odhad začátek března', priorita: 2 },
      { id: 'hrd-aquea-assist20', o: 'h_aquea', co: 'Aquea v Hero Assist na Lv.20', kratce: 'Všem hrdinům Attack +200, platí i bez nasazení.', jak: 'Otevři jeden Luxury Giftbox a vezmi Aqueu ×12. Jeden úlomek přidej z oranžové krabice, pak jich má 40.', kde: 'Equipment → Backpack Favorite → Gift Pouch, potom Hero → Hero Assist', cena: '20 fialových Trialstone a 20 000 zlata', zisk: 'Attack +200 všem hrdinům', priorita: 3 },
      { id: 'hrd-dg-assist20', o: 'h_dragongirl', co: 'Dragon Girl v Hero Assist na Lv.20', kratce: 'Všem hrdinům Attack +260, platí i bez nasazení.', jak: 'Otevři druhý Luxury Giftbox a vezmi Dragon Girl ×10. K tomu 28 úlomků z oranžových krabic, pak jich má 40.', kde: 'Equipment → Backpack Favorite → Gift Pouch, potom Hero → Hero Assist', cena: '20 fialových Trialstone a 20 000 zlata', zisk: 'Attack +260 všem hrdinům', priorita: 3 },
      { id: 'hrd-onir-krabice', o: 'x_h_onir', co: 'Tři fialové krabice: Onir', kratce: 'Blíž k ★7, která dá všem Projectile Resistance +10 %.', jak: 'Je to jeden Elite a dva Choice Giftboxy. Nejdřív se podívej do nabídky: když je v ní Athena, vezmi ji.', kde: 'Equipment → Backpack Favorite → Gift Pouch', cena: 'zdarma', priorita: 2 },
      { id: 'hrd-blazo2', o: 'h_blazo', co: 'Blazo na ★2', jak: 'Má 18 z 20 úlomků, dva vezmi z oranžových krabic. Poslední dvě oranžové si nech.', kde: 'Hero → Blazo', cena: '2 oranžové krabice a 30 000 zlata', zisk: 'Damage to Ground Units +80 všem hrdinům', priorita: 2 }
    ],
    nedelat: ['Červené S krabice zatím neotvírej, jsou pro Wukonga.', 'Asisty Atheny neměň, Meowgik by byl slabší.', 'Athenu za 400 Gold v Mystariu nekupuj, deset úlomků ti nic nedokončí.'] },

  { id: 'draci', nazev: 'Draci a mazlíčci', o: 'x_dr_shadex', otazka: 'draci',
    ukoly: [
      { id: 'dr-shadow8', o: 'x_dr_shadex', co: 'Shadex: Shadow Avatar na 8', kratce: 'Déle vydrží Shadow Form, tedy obrana i vyšší crit.', jak: 'Máš 214 Exquisite Dragonite, stojí 160.', kde: 'Equipment → Dragon Magic → Shadex', cena: '160 Exquisite Dragonite', priorita: 3 },
      { id: 'dr-magma6', o: 'x_dr_magmar', co: 'Magmar: Magma Might na 6', jak: 'Splendid Dragonite máš 87, naposledy to stálo 60. Počkej, co padne z Dragon truhel. Jestli to bude SS drak do sestavy, patří jemu.', kde: 'Equipment → Dragon Magic → Magmar', cena: '60 Splendid Dragonite', az: 'po Dragon truhlách, když nepadne lepší SS drak', priorita: 1 },
      { id: 'dr-necro58', o: 'x_dr_necrogon', co: 'Necrogon Lv.57 → 58', jak: 'Chybí 32 Balanced Magestone, padají v Infernu a bývají v obchodech.', kde: 'Equipment → Dragon Magic → Necrogon', cena: '480 Balanced Magestone a 780 000 zlata', az: 'až bude 480 Balanced Magestone', priorita: 1 },
      { id: 'pet-penguin', o: 'p_penguin', co: 'Polar Penguin King na Lv.80', kratce: 'Jediný level a všichni hrdinové dostanou Damage to Mobs +5 %.', jak: 'Pet Snack máš 14 253. Naposledy byl na Lv.79, jestli je hotový, jen to odškrtni.', kde: 'Equipment → Pet → Upgrade', cena: '600 Pet Snack a 500 000 zlata', zisk: 'Damage to Mobs +5 % všem', priorita: 3, otazka: 'mazlicci' },
      { id: 'pet-unicorn90', o: 'p_unicorn', co: 'Empyrean Unicorn na Lv.90', jak: 'Pet Snack máš 14 253, stačí i na další mazlíčky. Mazlíčci v posledním videu nebyli, takže jestli je hotový, jen to odškrtni.', kde: 'Equipment → Pet → Upgrade', cena: '700 Pet Snack a 1 mil. zlata', zisk: 'Attack +60, HP +297', priorita: 2, otazka: 'mazlicci' },
      { id: 'pet-obrana', o: 'xm_wolf', co: 'Monster Arena: upravit obranu', jak: 'Fire Lizarda vyměň za Wolfhounda a dej ho dopředu, Skeleton Archera přesuň dozadu. Rock Puppet, One-eyed Bat a Skeleton Soldier zůstanou. Stačí jednou.', kde: 'World → Estate → Pet Park → Arena → Defense Settings', cena: 'zdarma', priorita: 1, otazka: 'mazlicci' },
      { id: 'dr-swordian-le', o: 'x_dr_swordian', co: 'Swordian na Legendary a do sestavy místo Necrogona', jak: 'Nejdřív ho zvedni na Perfect Epic, k tomu chybí dvě jiné S sochy v Epic.', kde: 'Equipment → Dragon Magic → Promote', az: 'po Dragon truhlách znovu spočítám, co chybí', priorita: 1 }
    ],
    nedelat: ['Shadexe, Mistariona, Viridaxe ani Swordiana v Epic nedávej jako materiál.', 'Pět zlatých A soch hra nabízí povýšit. Dokud je nenasadíš, nemá to užitek.', 'Odpočívající mazlíčky přes Lv.40 nelevluj.'] },

  { id: 'systemy', nazev: 'Totemy, runy, relikvie a sigily', o: 'tt_dragon', otazka: 'totemy',
    ukoly: [
      { id: 'tot-dragon4', o: 'tt_dragon', co: 'Dragonfury Quadrant na +4', kratce: 'Poslední z pěti totemů, který ještě není na stropu.', jak: 'Materiál i zlato máš.', kde: 'Talent → Totem', cena: '120 Soulfire Embers a 360 000 zlata', priorita: 3 },
      { id: 'olt-58', o: 'o_equip', po: ['est-nakup31'], co: 'Equipment Altar na 58', kratce: 'Chybí 15 Bloodthirst Stone, 20 jich je v Estate Shopu za 300 mincí.', jak: 'Jako oběť dej svitky náramku nebo spiritu, těch máš nejvíc.', kde: 'Talent → Altar', cena: '350 Bloodthirst Stone a 400 svitků', zisk: 'Attack +21, HP +107', priorita: 2, otazka: 'runy' },
      { id: 'runy-courage800', o: 'r_courage', co: 'Courage: 50 pokusů na 800', jak: 'Potom přestaň. Zbylých 610 Runes počká, až bude Rune na Lv.15. Swap potvrď, jen když má nová sada lepší procenta.', kde: 'Talent → Rune → Forge', cena: '250 Runes a 250 000 zlata', zisk: 'Attack +30', priorita: 2, otazka: 'runy' },
      { id: 'emp-scepter1', o: 'e_scepter', co: 'Stardust Scepter na ★1', kratce: 'Chybí 3 úlomky, v Clan Shopu jich je pět.', jak: 'Honor Shop je po obnově nabídne taky, Clan Shop je ale výhodnější.', kde: 'Equipment → Empyrium', cena: '30 úlomků', zisk: 'Attack +2 % a silnější Scepter', az: 'po nedělní obnově Clan Shopu 3. 1. v 17:00', od: '2027-01-03T16:00Z', priorita: 3, otazka: 'empyrium' },
      { id: 'emp-die1', o: 'e_die', co: 'Die of Destiny na ★1', jak: 'Chybí 5 úlomků. Dva jsou v rohu Magic Tile, jeden na desce Mystaria, zbytek z náhodných S úlomků.', kde: 'Equipment → Empyrium', zisk: 'Attack +3 % a oslabení po každém zásahu kostky', az: 'až bude 30 úlomků', priorita: 2, otazka: 'empyrium' },
      { id: 'kr-nocturne', o: 'w_nocturne', co: 'Nocturne Wings: další levely', jak: 'Všechno Winged Breath dávej sem.', kde: 'Equipment → Wings', az: 'průběžně, teď Lv.77', priorita: 0, otazka: 'empyrium' },
      { id: 'sig-cryo', o: 'sk_a_cryo', co: 'Cryocharge do prázdného slotu', jak: 'Máš 23 z 30 úlomků. Deset jich je v Mystariu za 250 Gold. Rozhodni se 6. 1.: kup je, jen když nevyjde krabice S výbavy za 400 Gold. Prázdný slot počká, Felflare Descent do něj nedávej.', kde: 'Equipment → Sigil', az: 'až bude 30 úlomků', priorita: 1, otazka: 'systemy' },
      { id: 'sig-frost2', o: 'x_oracle', co: 'Frost Strike: Evolve', jak: 'Máš 37 Oracle Chapter, krok stojí nejspíš 30.', kde: 'Equipment → Sigil', cena: '30 Oracle Chapter', priorita: 1, otazka: 'systemy' }
    ],
    nedelat: ['Vision Stone nedávej do Rare sigilů jen proto, že u nich svítí tečka.', 'Runes za gemy nekupuj.', 'Winter ani Christmas Wings nelevluj.'] },

  { id: 'estate', nazev: 'Estate', o: 'c_estate', otazka: 'estate',
    ukoly: [
      { id: 'est-nakup31', o: 'm_manor_key', co: 'Estate Shop: 2× Manor Key a 1× Bloodthirst Stone', kratce: 'Kameny dokončí další level oltáře výbavy.', jak: 'Máš 7 466 mincí. Zbytek šetři.', kde: 'World → Estate → Estate Shop', cena: '1 100 mincí', do: '2027-01-10', priorita: 2 },
      { id: 'est-richard', o: 'ew_richard', co: 'Richard do Desert Ruins', jak: 'Je to jeho budova, takže přidá i výrobu. Jestli tam už je, jen to odškrtni.', kde: 'World → Estate → Desert Ruins', zisk: 'Max HP +1 130', priorita: 1 },
      { id: 'est-jewel2', o: 'es_jewel', co: 'Jewel Tower: Promote na ★★', jak: 'Na nové místo dej Johna, je to jeho budova.', kde: 'World → Estate → Jewel Tower', cena: '80 fialových Alchemist Stone', zisk: 'další místo na dělníka, Jewel Base Stats na 2,5 %', az: 'až bude 80 fialových kamenů', priorita: 1 }
    ],
    nedelat: ['Exchange dál nelevluj.', 'Manor klíče neotvírej, počkají na Estate Hiring Rebate.'] },

  { id: 'den', nazev: 'Každý den', o: 'u_quest', otazka: 'denni',
    ukoly: [
      { id: 'den-klan', o: 'u_clan', co: 'Clan jako první', jak: 'Teprve potom se počítají Clan Quests. Odehraj Monster Treasure za 2 energie a zrychli ostatním vejce.', opak: 'den' },
      { id: 'den-karty', o: 'x_g11', co: 'Gemy z karet', jak: 'Supply Pack zdarma, Permanent Privilege Card, VIP Sub a Value Sub v Shopu.', opak: 'den' },
      { id: 'den-pray', o: 'u_patrol', co: 'Modlitba a Hero Patrol', jak: 'Nejdřív modlitba v Talent → Altar, zvedne na pár hodin kořist. Teprve potom vyber Patrol.', opak: 'den' },
      { id: 'den-upclose', o: 'ev_upclose', co: 'Up-close Dangers', jak: 'Dá za energii víc XP než raid. Dokupy pokusů vynech.', opak: 'den', dny: [1, 3, 5, 0] },
      { id: 'den-bullets', o: 'ev_bullets', co: 'Flying Bullets', jak: 'Dá za energii víc XP než raid.', opak: 'den', dny: [2, 4, 6, 0] },
      { id: 'den-maze', o: 'ev_maze', co: 'Ancient Maze, oba vstupy', jak: 'Druhý vstup kup vždycky, je to skoro jediný zdroj Soulstone.', cena: '40 energie a 100 gemů', opak: 'den', dny: [1, 3, 5, 0] },
      { id: 'den-dungeon', o: 'ev_dungeon', co: 'Evil Dungeon', jak: 'Runes, Sapphire a Bloodthirst Stone.', opak: 'den', dny: [1, 3, 5, 0] },
      { id: 'den-duo', o: 'ev_duo', co: 'Hero Duo, 3 hry zdarma', jak: 'Odměna je jen za první tři hry.', opak: 'den', dny: [2, 4, 6, 0] },
      { id: 'den-duel', o: 'ev_duel', co: 'Hero Duel za 10 gemů', jak: 'Hraj, dokud vyhráváš aspoň 6 z 10. Kvůli duelu nic nekupuj ani nevylepšuj.', opak: 'den', otazka: 'pvp' },
      { id: 'den-raid101', o: 'm_energie', co: 'Quick Raid: Normal 101', jak: 'Padá v ní zbraň i náramek, krmivo na Trident a Warbracer. Dokud ji nemáš dohranou dvakrát, jezdi Normal 94, a když nejde ani ta, Normal 87.', opak: 'den', az: 'od 2. 1. 17:00, do té doby energie na Normal', od: '2027-01-02T16:00Z', otazka: 'farmeni' },
      { id: 'den-estate', o: 'es_exchange', co: 'Estate a objednávky ×3', jak: 'Collect All a v Exchange jen nabídky ×3, nejvýš pět denně. Hledej je i u ostatních přes Visit.', opak: 'den', otazka: 'estate' },
      { id: 'den-farma', o: 'x_vejce', co: 'Pet Park', jak: 'Dvakrát zrychli vejce reklamou, navštiv 5 cizích farem a odehraj 3 zápasy v Monster Arena.', opak: 'den', otazka: 'mazlicci' },
      { id: 'den-questy', o: 'u_quest', co: 'Daily Quests', jak: 'Stačí 150 Activity. Úkol s nákupem vynech.', opak: 'den' }
    ],
    nedelat: [] },

  { id: 'obchody', nazev: 'Obchody každý týden', o: 'u_clan', otazka: 'nakupy',
    ukoly: [
      { id: 'ob-clan', o: 'x_kupon_dazzling', co: 'Clan Shop: 5 úlomků Stardust Scepter a Dazzling Coupon', kratce: 'Pět úlomků dokončí Scepteru první hvězdu.', jak: 'Bodů máš 15 834. Náhodný úlomek Empyria za 5 000 ber až z přebytku.', kde: 'World → Clan → Clan Shop', cena: 'asi 8 000 bodů', opak: 'tyden', den: 0, priorita: 2 },
      { id: 'ob-honor', o: 'ev_duel', co: 'Honor Shop: vejce zdarma, zbytek šetřit', jak: 'Honor Stones máš 732. Šetři je na Shade – Crimson Blade za 3 000, po něm na Void Fragment.', opak: 'tyden', den: 0, az: 'po obnově v neděli 3. 1. v 17:00', od: '2027-01-03T16:00Z', priorita: 1 },
      { id: 'ob-soulstone', o: 'm_trial', co: 'Soulstone Shop: 15 fialových Eternal Trialstone', jak: 'Tenhle týden je máš koupené, obnova je v pondělí 4. 1. v 17:00. Kupuj je, dokud nebudeš mít pro Wukonga 50 fialových Trialstone. Potom kupuj Onira.', kde: 'World → Cargo Ship → Soulstone Shop', opak: 'tyden', den: 1, az: 'po obnově v pondělí 4. 1. v 17:00', od: '2027-01-04T16:00Z', priorita: 2 },
      { id: 'ob-weekly', o: 'u_quest', co: 'Weekly Quests: vybrat', jak: 'Je v nich 5 Void Fragment, klíče a kupony.', kde: 'Quests', opak: 'tyden', den: 0, priorita: 2 },
      { id: 'pvp-shade', o: 'h_shade', co: 'Koupit Shade – Crimson Blade', jak: 'Outfit je na 7 dní, útok pro všechny hrdiny ale podle wiki zůstane natrvalo.', kde: 'Honor Shop', cena: '3 000 Honor Stones', zisk: 'Attack +120 všem hrdinům', az: 'až bude 3 000 Honor Stones', priorita: 1 },
      { id: 'nakup-dalsifond', o: 'm_stellarite', co: 'Příští Growth Fund', jak: 'Nech si na něj Stellarite, máš 1 650 a stojí asi 3 500 (?). Až se ukáže, vyfoť cenu.', kde: 'World → Packs → Growth Fund', az: 'objeví se po levelu 111', priorita: 2 }
    ],
    nedelat: ['Klíče a Runes za gemy nekupuj.', 'Void Fragment v Soulstone Shopu nech být, Soulstone patří Trialstone.'] },

  { id: 'skiny', nazev: 'Outfity', o: 'm_kupon_fialovy', otazka: 'kupony',
    ukoly: [
      { id: 'skin-urasil', o: 'h_urasil', co: 'Koupit Urasil – Royal Knight', jak: 'Fialových kuponů máš 112. Jestli ho už máš, jen to odškrtni.', kde: 'Hero → Outfits', cena: '55 fialových kuponů', zisk: 'HP +150 všem', priorita: 1 },
      { id: 'skin-zbrane', o: 'm_modstone', co: 'Čtyři skiny zbraní za Weapon Modstone', kratce: 'Attack platí, i když tu zbraň nenosíš.', jak: 'Arcane a Nightmare Lance na Saw Blade, Deathbloom na Tornado, Wraithian na Demon Blade – Rain. Když hra ukáže cenu v gemech nebo skin už máš, přeskoč ho.', kde: 'Equipment → zbraň → tričko', cena: '2 850 z 3 090 Weapon Modstone', zisk: 'dohromady Attack +660 (?)', priorita: 3, otazka: 'kupony' },
      { id: 'skin-golden40', o: 'x_kupon_dazzling', co: 'Golden Eyes na Lv.40', jak: 'Všechny červené kupony jdou sem, jiný užitek pro Athenu nemají.', kde: 'Hero → Outfits', cena: '22 Dazzling Coupon (máš 5) a 380 000 zlata', zisk: 'Front Damage Resistance +2 % všem hrdinům', az: 'až bude 22 Dazzling Coupon', priorita: 0 },
      { id: 'skin-rolla', o: 'h_rolla', co: 'Šetřit zlaté kupony na Rolla – Ice Empress', jak: 'Máš 21 ze 70.', kde: 'Hero → Outfits', cena: '70 zlatých kuponů', zisk: 'Attack +100 všem', az: 'až bude 70 zlatých kuponů', priorita: 0 }
    ],
    nedelat: ['Vedlejší outfity nelevluj na 10 a 15. Všem hrdinům dávají něco jen levely 5, 20, 40, 60 a 80.'] },

  { id: 'foto', nazev: 'Vyfotit pro mě', o: 's_eventy', otazka: 'nazvy',
    uvod: 'Snímky pošli do složky ARCHERO na Disku, zbytek udělám.',
    ukoly: [
      { id: 'foto-mazlicci31', o: 'p_penguin', co: 'Mazlíčci a Pet Park', jak: 'V posledním videu nebyli, stav znám jen z 25. 12. Stačí jednou projet seznam mazlíčků a sbírku příšer.', kde: 'Equipment → Pet, World → Estate → Pet Park', priorita: 1, otazka: 'mazlicci' },
      { id: 'foto-myst-krabice', o: 'b_s_vybava', co: 'Obsah krabice S výbavy v Mystariu', kratce: 'Podle něj rozhodneme, jestli je za 400 Gold prsten, nebo kopí.', jak: 'Klepni na krabici za 400 Gold a vyfoť seznam, ze kterého se vybírá.', kde: 'Mystarium Treasure Hunt → Shop', do: '2027-01-07', priorita: 2, otazka: 'eventy' },
      { id: 'foto-warsignet', o: 's_warsignet', co: 'Okno Details u Warsignetu', jak: 'Chybí mi přesný text jeho bonusů na Mythic a cena Quality Down u Celestial Band.', kde: 'Equipment → Blacksmith → Divine Arms Smithing', priorita: 1, otazka: 'trident' },
      { id: 'foto-dragon-konec', o: 'x_key_dragon', co: 'Batoh soch po Dragon truhlách', jak: 'Spočítám podle něj Swordiana.', kde: 'Equipment → Dragon Magic → Promote', po: ['dr-truhly261'], priorita: 1, otazka: 'draci' }
    ],
    nedelat: [] }
];
