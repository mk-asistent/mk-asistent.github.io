// Archero – postava teď a kam míří, systémy účtu, na co šetřit klíče a krabice, dlouhodobý plán.
// Píše Claude po každém videu; zobrazení js/archero_cil.js. Podklad SKILLY/osobni-archero/zdroje/plan_….md a ucet.md.
//   slot    { o, n, ted, cil: { o, n } | null, krok, chybi?, nech?, detail?: [], odkaz?: [[id karty, text]], foto?, y? (id systému – klepnutí otevře jeho kartu) }
//   systém  { id, o, n, ted, krok, chybi?, nech?, krmivo?, z: 'ted' | 'cekat' | 'ok', karta? (id karty), detail?, odkaz?, foto? }
//   setri   { o, n, mam, az, proc, pojistka?, dnes? (text = ukáže se i v záložce Dnes) }

export const CIL = {
  uvod: 'Athena se čtyřmi SS kusy: Trident a Warplate už má, další je náramek Warbracer. Brzdí ho 5 obyčejných Epic náramků a ruda (Soulsmith Essence). Prsten Warsignet přijde až dost později.',
  postava: {
    stred: 'postava_athena', popis: 'Athena ★2, Lv.110',
    sloty: {
      zbran: { o: 'x_ss_trident', n: 'Trident', ted: 'Mythic Lv.105', cil: { o: 'x_ss_trident', n: 'Mythic +1' }, krok: 'sbírat zbraně na Mythic +1, rudu to nestojí',
        chybi: '2× Demon King Spearshield Epic a 6 obyčejných Epic zbraní, z toho 3 stejné', nech: 'Demon King Spearshield, Flawless Divinite, oba Weapon Fuse Material a zbraně, dokud z nich nebude 6 Epic',
        detail: ['Mythic +1: nad 50 % HP výrazně vyšší poškození, když klesneš pod 50 %, vrátí 20 % Max HP a další zásah ti vezme nejvýš 10 %. Jednou za 15 s.', 'Level 106 čeká na 659 svitků zbraně.', 'Slabé zbraně nerozebírej, slučuj je po třech na Epic.'], odkaz: [['trident', 'SS výbava a Warbracer'], ['athena_hra', 'Jak s ním hrát']], foto: 's_trident' },
      ring1: { o: 'i_band', n: 'Celestial Band', ted: 'Mythic +2 Lv.105', cil: { o: 'x_ss_warsignet', n: 'Warsignet' }, krok: 'zatím nic, na řadu přijde až dlouho po Warbraceru',
        chybi: 'Expedition Ring v Epic (nebo Demon King Ring a jeden obyčejný Epic prsten) a vlastních 2 500 rudy', nech: 'všechny S prsteny, oba Bull Ring, Dragon\'s Ring z batohu a všechny obyčejné Epic prsteny',
        detail: ['Ruda jde nejdřív na Warbracer. Kvůli prstenu teď nic neotvírej ani nekupuj.', 'Spolkne tenhle Celestial Band i ten v batohu.'], odkaz: [['trident', 'SS výbava a Warbracer']], foto: 's_warsignet' },
      spirit1: { o: 'i_bat', n: 'Laser Bat', ted: 'TT+1 Lv.105', cil: null, krok: 'nic, hotovo', odkaz: [['drahokamy', 'Drahokamy']] },
      naramek: { o: 'i_bracer', n: 'Celestial Bracer', ted: 'Mythic +2 Lv.100', cil: { o: 'x_ss_warbracer', n: 'Warbracer' }, krok: 'Split Bracelet do Wish a každý den raidy kvůli náramkům',
        chybi: '5 obyčejných Epic náramků, z toho 3 stejné, a 2 322 rudy, po rozebrání přebytků nejméně 685', nech: 'všechny Celestial Bracer a Demon King Bracelet, Frozen a Split Bracelet v Legendary a 500 gemů na Quality Down',
        detail: ['S náramky máš všechny. Ty obyčejné dají raidy, s Wish odhadem za jeden až dva týdny.', 'Warbracer je čistý útok. Vezme ti Collision Resistance, srdíčka ze zabitých příšer a Divine Descent.', 'Přeskládané drahokamy dají stupeň 27: po crit zásahu se na chvíli zvedne útok. Nestojí to nic.', 'Levely 101 až 105 nezvedej, svitky si nech na Warbracer.'], odkaz: [['trident', 'SS výbava a Warbracer'], ['drahokamy', 'Drahokamy']], foto: 's_warbracer' },
      zbroj: { o: 'i_warplate', n: 'Warplate', ted: 'Mythic Lv.100', cil: { o: 'i_warplate', n: 'Mythic +1' }, krok: 'počká na druhý Flawless Divinite',
        chybi: '3 stejné S Epic zbroje a 159 Void Fragment', nech: 'Demon King Warplate, Expedition Plate, Armor Fuse Material a oba Phantom Cloak Mythic',
        detail: ['Na Mythic +2 dá s Tridentem Double Crit Rate +6 % a Double Crit Damage +12 %.', 'Dvě Shadow Robe můžou padnout na rudu, Phantom Cloak ne.'], odkaz: [['trident', 'SS výbava a Warbracer']] },
      ring2: { o: 'i_dring', n: 'Dragon\'s Ring', ted: 'Mythic +2 Lv.98', cil: null, krok: 'nic, hotovo', detail: ['Chrání proti střelám. Jednou ho může vystřídat druhý Warsignet.'] },
      spirit2: { o: 'i_bone', n: 'Bone Warrior', ted: 'Titan Tales Lv.105', cil: null, krok: 'nic, hotovo', odkaz: [['drahokamy', 'Drahokamy']] },
      medailon: { o: 'i_talisman', n: 'Celestial Talisman', ted: 'Mythic +2 Lv.105', cil: null, krok: 'Refine Advance počká', chybi: 'jeden obyčejný Legendary medailon', nech: 'oba Bulletproof Lockety, Celestial Talisman Ancient Legendary a S medailony', detail: ['SS medailon ve hře zatím není.', 'Bulletproof Lockety jsou na build proti střelám.'], odkaz: [['resistance', 'Resistance build']] },
      kniha: { o: 'i_book', n: 'Enlightenment', ted: 'Mythic +1 Lv.110', cil: null, krok: 'nic, hotovo', nech: 'dvě obyčejné Epic knihy na Refine Advance', detail: ['Druhý stupeň dělat nechceš. Perfect Epic knihy proto půjdou na rudu, až se bude kovat Warbracer.'] }
    },
    pod: [
      { id: 'wings', j: 'Wings', o: 'w_nocturne', n: 'Nocturne Wings', ted: 'Lv.77', cil: { o: 'x_g15', n: 'Judgment Wings' }, y: 'empyrium' },
      { id: 'emp1', j: 'Empyrium 1', o: 'e_scepter', n: 'Stardust Scepter', ted: '★0, 27 z 30', cil: { o: 'e_scepter', n: '★1' }, y: 'empyrium' },
      { id: 'emp2', j: 'Empyrium 2', o: 'e_die', n: 'Die of Destiny', ted: '★0, 25 z 30', cil: { o: 'e_die', n: '★1' }, y: 'empyrium' },
      { id: 'dr1', j: 'Dragon 1', o: 'x_dr_magmar', n: 'Magmar', ted: 'Perfect Epic Lv.51', cil: null, y: 'draci' },
      { id: 'dr2', j: 'Dragon 2', o: 'x_dr_shadex', n: 'Shadex', ted: 'Ancient Legendary Lv.77', cil: null, y: 'draci' },
      { id: 'dr3', j: 'Dragon 3', o: 'x_dr_necrogon', n: 'Necrogon', ted: 'Perfect Epic Lv.57', cil: { o: 'x_dr_swordian', n: 'Swordian' }, y: 'draci' }
    ]
  },
  systemy: [
    { id: 'hrdina', o: 'h_athena', n: 'Hrdinové', karta: 'hrdinove', z: 'cekat', ted: 'Athena ★2, Assist Raidara 29, Helix 39, Wukong 29', krok: 'Wukong na Assist 30: Crit Chance +7 %', chybi: '23 úlomků (37 z 60), Trialstone už máš', nech: 'všech 53 fialových Trialstone, 5 červených S krabic a zavřené oranžové krabice' },
    { id: 'draci', o: 'x_dr_shadex', n: 'Draci', karta: 'draci', z: 'ted', ted: 'Magmar Lv.51, Shadex Lv.77, Necrogon Lv.57', krok: 'Shadow Avatar na 8 za 160 Exquisite Dragonite', chybi: 'na Swordiana Legendary 2 S sochy v Epic: dají je Dragon truhly a 60 Sourcestone (máš 58)', nech: 'každého Shadexe, Mistariona a Viridaxe, oba Swordiany na jeho povýšení, Glinting Dragonite a Attack Magestone' },
    { id: 'drahokamy', o: 'j_calaite', n: 'Drahokamy', karta: 'drahokamy', z: 'ted', ted: 'součet 240', krok: 'přeskládat Bracelet z 23 na 27', chybi: 'nic, je to zdarma a dá se to vrátit' },
    { id: 'totemy', o: 'tt_dragon', n: 'Totemy', karta: 'totemy', z: 'ted', ted: 'čtyři na +4, Dragon +3', krok: 'Dragonfury Quadrant na +4', chybi: 'nic: 120 Soulfire Embers a 360 000 zlata', nech: 'šestá pozice se otevře za N120, místnost 20' },
    { id: 'empyrium', o: 'e_die', n: 'Empyrium a křídla', karta: 'empyrium', z: 'cekat', ted: 'Scepter 27 z 30, Die 25 z 30', krok: 'Scepter ★1 z Clan Shopu', chybi: '3 úlomky Scepteru, 5 úlomků Die of Destiny' },
    { id: 'sigily', o: 'sk_a_shower', n: 'Sigily', karta: 'systemy', z: 'cekat', ted: 'Master Summoner a Spinning Rim, slot 1 prázdný', krok: 'šetřit na Arrow Shower, prázdný slot nevadí', chybi: '28 úlomků Arrow Shower, jsou v krabicích na výběr', nech: 'Oracle Chapter a první Vision Stone na Blazing Strike. Cíl je Destruction Aura, Swift Counter a Arrow Shower' },
    { id: 'relikvie', o: 'm_holy_src', n: 'Relikvie', karta: 'systemy', z: 'cekat', ted: 'Holy 15 ze 43, Radiant 40 z 51', krok: 'nasbírat 60 Holy Relic Sourcestone', chybi: '9, když sis vzal 6 za zvonky, jinak 15', nech: 'Starlight Stone na levely relikvií' },
    { id: 'runy', o: 'm_rune', n: 'Runy a oltáře', karta: 'runy', z: 'cekat', ted: 'Power 1 000 hotovo, Rune Lv.13, oltář výbavy 57', krok: 'nic, šetřit Runes na Rune Lv.15', chybi: 'na oltář 58 ještě 15 Bloodthirst Stone, nespěchá', nech: '860 Runes a nasazené runy' },
    { id: 'mazlicci', o: 'p_penguin', n: 'Mazlíčci', karta: 'mazlicci', z: 'cekat', ted: 'Capy, Unicorn a Penguin', krok: 'modrá hvězda Penguina a hned Lv.80', chybi: '1 Pet Awakening Core za 500 Pet Coin (máš 352)', nech: '9 Core, 334 Pet Magic Essence, Pet Snack a 26 Pet klíčů na Pet Chest Carnival' },
    { id: 'outfity', o: 'm_modstone', n: 'Outfity a skiny', karta: 'kupony', z: 'ted', ted: 'Athena má základní outfit, Auristone 27 z 30', krok: 'tři skiny zbraní, potom barva Cerulean na Trident', chybi: 'nic: 1 850 z 3 090 Weapon Modstone', nech: 'zlaté kupony na Taiga – Asura, fialové na Phoren – Brawler, červené na Golden Eyes' },
  ],
  setri: [ // `dnes` = ukáže se v záložce Dnes pod „Zatím nech být“
    { o: 'k_spearS', n: 'Zbraně, prsteny a náramky', mam: 'v batohu', az: 'krmivo na SS výbavu', dnes: 'Slabé kusy slučuj po třech na Epic. Přebytky rozeber až v den, kdy budeš kovat Warbracer.', proc: 'Warbracer chce 5 obyčejných Epic náramků a Trident Mythic +1 šest Epic zbraní. Prsteny počkají na Warsignet.' },
    { o: 'x_key_dragon', n: 'Dragon klíče', mam: '261', az: 'jen v akci se zvýšenou šancí na SS draka, a jen do prvního', proc: 'Počítadlo k jistému SS drakovi se přenáší, nic ti neuteče. Akce do 2. 1. 17:00 je poslední na dlouho, další čekej asi na jaře (odhad). Mimo ni klíče nech ležet.' },
    { o: 'x_key_prisma', n: 'Prismastone klíče', mam: '290', az: 'Prismastone Rebate, odhad 20. 1. až 8. 3.', dnes: 'Neotvírej je ani v okně Demon King od 6. 1. Ruda ti bez náramků k ničemu není.',
      proc: 'Rebate vrací asi pětinu klíčů a za 100 a 300 otevření bývá S kus navíc. Slabé kusy z truhel dorovnají rudu na Warbracer.', pojistka: 'Když bude chybět už jen ruda a Rebate nezačne do konce ledna, otevři jen tolik, kolik je potřeba, v dalším okně Demon King. Vychází na 2. až 5. 2. (odhad).' },
    { o: 'm_realm_silver', n: 'Realm Silver a Gold', mam: '3 047 a 249', az: '6. 1. po posledním tahu, nejpozději 7. 1. 17:00', dnes: 'Kup jen gemy za 1 Silver a podívej se, co se dá vybrat v krabicích S výbavy.', proc: 'Je v krabici Demon King Spearshield? Vezmi ho za 2 400 Silver na Trident Mythic +1. Není? Kup Wukonga ×15 za 2 500. Gold dej za Radiant relikvii a zlaté kupony. Po 7. 1. 17:00 mince propadnou.' },
    { o: 'x_box_klice', n: 'Chest Key Choice', mam: '60 krabic', az: 'na dorovnání Prismastone Rebate', dnes: 'Nech je zavřené. Výjimka jsou dvě na Celestite do soboty 17:00, ty se ti vrátí.', pak: { od: '2027-01-02', dnes: '' }, proc: 'Vybereš z nich klíče podle toho, co bude zrovna chybět. Nejspíš Prismastone na dorovnání 100 nebo 300 otevření.' },
    { o: 'c_sigil', n: 'Sigil klíče', mam: '16', az: 'další Sigil Chest Carnival', proc: 'Do stupně 120 ti chybí 19 truhel. Bez tří klíčů z Magic Tile to nevyjde a klíče nepropadají.' },
    { o: 'c_pet', n: 'Pet klíče', mam: '26', az: 'Pet Chest Carnival, odhad únor až březen', proc: 'Vrátí pár klíčů. Zvýšená šance je u Pet truhly pořád, čekáním nic neztratíš.', pojistka: 'Nejpozději konec května.' },
    { o: 'k_lion', n: 'Bulletproof Locket', mam: '2 Legendary', az: 'až k nim budou další dva Legendary medailony', proc: 'Je to základ buildu na 100 % proti střelám. Nedávej je do Refine Advance. Ve Fuse z nich dělej jen vlastní Mythic.' },
    { o: 'b_s_hrdina', n: 'S krabice hrdinů', mam: '5', az: 'až bude mít Wukong 55 z 60 úlomků, teď 37', dnes: 'Počkají na Wukonga, dokončí mu Assist 30.', proc: 'Crit Chance +7 % pro Athenu je nejvíc, co z úlomků teď dostaneš. Athena v krabici není.' },
    { o: 'm_trial', n: 'Fialový Eternal Trialstone', mam: '53', az: '50 na Wukonga, Assist 30', dnes: 'Nedávej ho Aquee ani Dragon Girl.', proc: 'Aquea a Dragon Girl by za 40 kusů daly Attack +460, to je zlomek procenta tvého útoku. Wukong by pak čekal o několik týdnů déle.' },
    { o: 'x_void_fragment', n: 'Void Fragment', mam: '141', az: '300 na druhý Flawless Divinite', proc: 'Patří na Warplate Mythic +1. První Divinite máš a je pro Trident.' },
    { o: 'm_stellarite', n: 'Stellarite', mam: '1 650', az: 'příští Growth Fund po levelu 111', proc: 'Stojí asi 3 500 (?) a jsou to nejlevnější gemy ve hře. Do balíčků v akcích nic nedávej.' },
    { o: 'x_g11', n: 'Gemy', mam: '4 571', az: 'rezerva, 11 000 z levelu 111 k ní', proc: '500 si nech na Quality Down v den kování Warbraceru. Denně jen energie za 60 a druhý vstup do Ancient Maze za 100. Zbytek čeká na akci, kde se dá koupit chybějící S kus.' },
    { o: 'x_zlato', n: 'Zlato', mam: '152,5 mil.', az: 'talenty na levelu 111 a SS výbava', proc: 'Dva talenty stojí asi 39 mil. Zbytek půjde do levelů Tridentu a Warbraceru, ne do hrdinů, které nenosíš.' },
    { o: 'x_snack', n: 'Pet Snack', mam: '14 253', az: 'Penguin na Lv.80, až bude modrý', proc: 'Penguin na to chce jen 600 a dá všem Damage to Mobs +5 %. Levely mazlíčků se nedají vrátit a všichni berou ze stejné zásoby, proto Thunderworm počká.' },
    { o: 'x_g35', n: 'Pet Awakening Core', mam: '9', az: '10 na modrou hvězdu Penguina', proc: 'Desátý stojí 500 Pet Coin v Pet Shopu, máš 352. Nikomu jinému Core nedávej.' },
    { o: 'm_rune', n: 'Runes', mam: '860', az: 'Rune Lv.15, teď 13', proc: 'Na vyšším levelu padají lepší hodnoty a hotové runy se zpětně nezlepší. Padesát pokusů na Courage by dalo jen Attack +30.' },
    { o: 'm_kupon_zlaty', n: 'Zlaté a fialové kupony', mam: '21 a 112', az: '200 zlatých na Taiga – Asura, asi 360 fialových na Phoren – Brawler', proc: 'Oba dají procenta všem hrdinům: Attack +1 % a Max HP +1 %. Outfity s pevným číslem jsou proti tomu zanedbatelné.' },
    { o: 'm_estate_mince', n: 'Mince v Estate', mam: '7 466', az: '2× Manor Key při každé obnově, zbytek na Prismastone nebo Tourmaline klíče', proc: 'Nepropadají a nabídka se střídá po dvou týdnech. Do 10. 1. v ní je Dragonite, na plánované kroky ho ale máš dost. S kus výbavy za 16 000 je náhodný, ber ho až z přebytku.' }
  ],
  etapy: [
    { o: 'x_tri_drak', kdy: 'teď', n: 'Jen to, co nic nebere cíli', t: 'Přeskládat drahokamy, tři skiny a barva Cerulean na Trident, Shadow Avatar 8, Dragonfury Quadrant +4. Všechno ostatní šetřit.' },
    { o: 'k_split', kdy: 'leden', n: 'Náramky na Warbracer', t: '5 obyčejných Epic, z toho 3 stejné. Split Bracelet do Wish hned, od 2. 1. 17:00 každý den Quick Raid Normal 101, a když nejde, Normal 94 nebo 87.' },
    { o: 'x_ss_warbracer', kdy: 'konec ledna až únor (odhad)', n: 'Ukovat Warbracer', t: 'Chybějící rudu dají přebytky z raidů a Prismastone truhly v Rebate. Potom Quality Down Celestial Braceru na Mythic a kovat.' },
    { o: 'x_ss_trident', kdy: 'souběžně', n: 'Trident Mythic +1', t: 'Zbraně padají ve stejných raidech. Chybí 2 Demon King Spearshield, jeden může být v Mystariu (?). K tomu Wukong Assist 30 a hvězdy pro Scepter a Die of Destiny.' },
    { o: 'i_warplate', kdy: 'do konce roku 2027', n: 'Warplate +2, Warsignet, Athena ★4', t: 'Prsten až z dalších 2 500 rudy. Judgment Wings a šestý totem jdou cestou.' }
  ],
  pravidla: [
    'K čemu to je v cíli? Warbracer, Trident, Warplate nebo Athena. Když to neumíš říct, nech to ležet.',
    'Hodí se stejná surovina na něco lepšího? Potom patří tam, i když to potrvá měsíc.',
    'Co se stane, když počkáš? Skoro nic ve hře nepropadá. Spěchat se má jen s tím, co končí.',
    'Dá se to vzít zpátky? Levely výbavy, hrdinů a draků ano. Pet Snack, Trialstone, S kus ani socha ne.',
    'Zelená tečka znamená jen to, že na to máš. Ne že se to vyplatí.'
  ]
};
