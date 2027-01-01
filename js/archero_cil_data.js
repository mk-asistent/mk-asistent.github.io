// Archero – postava teď a kam míří, systémy účtu, na co šetřit klíče a krabice, dlouhodobý plán.
// Píše Claude po každém videu; zobrazení js/archero_cil.js. Podklad SKILLY/osobni-archero/zdroje/plan_….md a ucet.md.
//   slot    { o, n, ted, cil: { o, n } | null, krok, chybi?, nech?, detail?: [], odkaz?: [[id karty, text]], foto?, y? (id systému – klepnutí otevře jeho kartu) }
//   systém  { id, o, n, ted, krok, chybi?, nech?, krmivo?, z: 'ted' | 'cekat' | 'ok', karta? (id karty), detail?, odkaz?, foto? }
//   setri   { o, n, mam, az, proc, pojistka?, dnes? (text = ukáže se i v záložce Dnes) }

export const CIL = {
  uvod: 'Athena se čtyřmi SS kusy: Trident a Warplate už má, další je prsten Warsignet a po něm náramek Warbracer. Brzdí to hlavně ruda (Soulsmith Essence) a S prsteny, proto se nic z toho neutrácí bokem.',
  postava: {
    stred: 'postava_athena', popis: 'Athena ★2, Lv.110',
    sloty: {
      zbran: { o: 'x_ss_trident', n: 'Trident', ted: 'Mythic Lv.105', cil: { o: 'x_ss_trident', n: 'Mythic +1' }, krok: 'sbírat zbraně na Mythic +1, rudu to nestojí',
        chybi: '2× Demon King Spearshield Epic a 6 obyčejných Epic zbraní, z toho 3 stejné', nech: 'Demon King Spearshield, Flawless Divinite, oba Weapon Fuse Material a všechny slabé zbraně',
        detail: ['Mythic +1: nad 50 % HP výrazně vyšší poškození, když klesneš pod 50 %, vrátí 20 % Max HP a další zásah ti vezme nejvýš 10 %. Jednou za 15 s.', 'Level 106 čeká na 659 svitků zbraně.', 'Slabé zbraně nerozebírej, slučuj je po třech na Epic.'], odkaz: [['trident', 'SS výbava a Warbracer'], ['athena_hra', 'Jak s ním hrát']], foto: 's_trident' },
      ring1: { o: 'i_band', n: 'Celestial Band', ted: 'Mythic +2 Lv.105', cil: { o: 'x_ss_warsignet', n: 'Warsignet' }, krok: 'asi 120 Prismastone truhel od 6. 1., kvůli prstenu i rudě',
        chybi: 'Expedition Ring v Epic (nebo Demon King Ring a jeden obyčejný Epic prsten) a 2 322 rudy, po rozebrání přebytků asi 685', nech: 'všechny S prsteny, oba Bull Ring, Dragon\'s Ring z batohu a všechny obyčejné Epic prsteny',
        detail: ['Je to další SS kus v pořadí. Přidá útok a z obrany nic nezmizí.', 'Spolkne tenhle Celestial Band i ten v batohu.'], odkaz: [['trident', 'SS výbava a Warbracer']], foto: 's_warsignet' },
      spirit1: { o: 'i_bat', n: 'Laser Bat', ted: 'TT+1 Lv.105', cil: null, krok: 'nic, hotovo', odkaz: [['drahokamy', 'Drahokamy']] },
      naramek: { o: 'i_bracer', n: 'Celestial Bracer', ted: 'Mythic +2 Lv.100', cil: { o: 'x_ss_warbracer', n: 'Warbracer' }, krok: 'přeskládat drahokamy, potom levely na 105',
        chybi: 'na Warbracer 5 obyčejných Epic náramků (3 stejné), 2 500 rudy a záloha Celestial Bracer v Legendary', nech: 'všechny Celestial Bracer a Demon King Bracelet',
        detail: ['Warbracer přijde na řadu až po Warsignetu. Je to čistý útok a vezme ti Collision Resistance, léčení a Divine Descent.', 'Přeskládané drahokamy dají stupeň 27: po crit zásahu se na chvíli zvedne útok. Nestojí to nic.'], odkaz: [['trident', 'SS výbava a Warbracer'], ['drahokamy', 'Drahokamy']], foto: 's_warbracer' },
      zbroj: { o: 'i_warplate', n: 'Warplate', ted: 'Mythic Lv.100', cil: { o: 'i_warplate', n: 'Mythic +1' }, krok: 'počká na druhý Flawless Divinite',
        chybi: '3 stejné S Epic zbroje a 159 Void Fragment', nech: 'Demon King Warplate, Expedition Plate, Armor Fuse Material a oba Phantom Cloak Mythic',
        detail: ['Na Mythic +2 dá s Tridentem dvojitý crit.', 'Dvě Shadow Robe můžou padnout na rudu, Phantom Cloak ne.'], odkaz: [['trident', 'SS výbava a Warbracer']] },
      ring2: { o: 'i_dring', n: 'Dragon\'s Ring', ted: 'Mythic +2 Lv.98', cil: null, krok: 'nic, hotovo', detail: ['Chrání proti střelám. Jednou ho může vystřídat druhý Warsignet.'] },
      spirit2: { o: 'i_bone', n: 'Bone Warrior', ted: 'Titan Tales Lv.105', cil: null, krok: 'nic, hotovo', odkaz: [['drahokamy', 'Drahokamy']] },
      medailon: { o: 'i_talisman', n: 'Celestial Talisman', ted: 'Mythic +2 Lv.105', cil: null, krok: 'Refine Advance počká', chybi: 'jeden obyčejný Legendary medailon', nech: 'oba Bulletproof Lockety, Celestial Talisman Ancient Legendary a S medailony', detail: ['SS medailon ve hře zatím není.', 'Bulletproof Lockety jsou na build proti střelám.'], odkaz: [['resistance', 'Resistance build']] },
      kniha: { o: 'i_book', n: 'Enlightenment', ted: 'Mythic +1 Lv.110', cil: null, krok: 'nic, hotovo', nech: 'dvě obyčejné Epic knihy na Refine Advance', detail: ['Druhý stupeň dělat nechceš. Perfect Epic knihy proto půjdou na rudu, až se bude kovat Warsignet.'] }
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
    { id: 'hrdina', o: 'h_athena', n: 'Hrdinové', karta: 'hrdinove', z: 'ted', ted: 'Athena ★2, Assist Raidara 29, Helix 39, Wukong 29', krok: 'Aquea a Dragon Girl na Assist 20', chybi: 'nic: oranžové a Luxury krabice, 40 fialových Trialstone a 40 000 zlata',
      nech: '5 červených S krabic pro Wukonga' },
    { id: 'draci', o: 'x_dr_shadex', n: 'Draci', karta: 'draci', z: 'ted', ted: 'Magmar Lv.51, Shadex Lv.77, Necrogon Lv.57', krok: 'Dragon truhly do 2. 1. 17:00 a Shadow Avatar na 8', chybi: 'na Swordiana Legendary 2 S sochy v Epic, jedna je v Mystariu za 1 800 Silver',
      nech: 'každého Shadexe, Swordiana, Mistariona a Viridaxe' },
    { id: 'drahokamy', o: 'j_calaite', n: 'Drahokamy', karta: 'drahokamy', z: 'ted', ted: 'součet 240', krok: 'přeskládat Bracelet z 23 na 27', chybi: 'nic, je to zdarma a dá se to vrátit' },
    { id: 'totemy', o: 'tt_dragon', n: 'Totemy', karta: 'totemy', z: 'ted', ted: 'čtyři na +4, Dragon +3', krok: 'Dragonfury Quadrant na +4', chybi: 'nic: 120 Soulfire Embers a 360 000 zlata', nech: 'šestá pozice se otevře za N120, místnost 20' },
    { id: 'empyrium', o: 'e_die', n: 'Empyrium a křídla', karta: 'empyrium', z: 'cekat', ted: 'Scepter 27 z 30, Die 25 z 30', krok: 'Scepter ★1 z Clan Shopu', chybi: '3 úlomky Scepteru, 5 úlomků Die of Destiny' },
    { id: 'sigily', o: 'sk_a_cryo', n: 'Sigily', karta: 'systemy', z: 'ted', ted: 'Master Summoner a Spinning Rim, slot 1 prázdný', krok: 'Cryocharge ×10 v Mystariu za 250 Gold do slotu 1', chybi: 'nic: máš 569 Realm Gold', nech: 'Oracle Chapter a první Vision Stone na Blazing Strike. Cíl je Destruction Aura, Swift Counter a Arrow Shower' },
    { id: 'relikvie', o: 'm_holy_src', n: 'Relikvie', karta: 'systemy', z: 'ted', ted: 'Holy 15 ze 43, Radiant 40 z 51', krok: '6× Holy Relic Sourcestone za zvonky', chybi: 'na další Holy 15 Sourcestone, z toho 6 v Golden Bell Shopu' },
    { id: 'runy', o: 'm_rune', n: 'Runy a oltáře', karta: 'runy', z: 'ted', ted: 'Power 1 000 hotovo, oltář výbavy 57', krok: 'oltář výbavy na 58', chybi: '15 Bloodthirst Stone, 20 jich stojí 300 mincí v Estate Shopu', nech: 'nasazené runy neměň' },
    { id: 'mazlicci', o: 'p_capy', n: 'Mazlíčci', karta: 'mazlicci', z: 'ted', ted: 'Capy, Unicorn a Penguin', krok: 'Thunderworm na Lv.80 za 9 000 Pet Snack', chybi: 'na modrou hvězdu Penguina 5 úlomků a 1 Pet Awakening Core', nech: '26 Pet klíčů na Pet Chest Carnival, 9 Pet Awakening Core a 600 Pet Snack na Penguina' },
    { id: 'outfity', o: 'm_kupon_cerveny', n: 'Outfity', karta: 'kupony', z: 'ted', ted: 'kolekce 16 ze 131, Athena má základní', krok: 'Urasil – Royal Knight za 55 fialových', chybi: 'nic, fialových kuponů máš 112. Outfity Atheny za kupony koupit nejdou', nech: 'zlaté kupony na Rolla – Ice Empress, červené na Golden Eyes' }
  ],
  setri: [ // `dnes` = ukáže se v záložce Dnes pod „Zatím nech být“
    { o: 'k_spearS', n: 'Zbraně, prsteny a náramky', mam: 'v batohu', az: 'krmivo na SS výbavu', dnes: 'Slabé kusy slučuj po třech na Epic. Nic z toho nerozebírej, dokud se nebude kovat Warsignet.', proc: 'Trident Mythic +1 chce 6 obyčejných Epic zbraní, Warbracer 5 Epic náramků a Warsignet obyčejné Epic prsteny.' },
    { o: 'x_key_dragon', n: 'Dragon klíče', mam: '261', az: 'otevírat hned, do soboty 2. 1. 17:00', proc: 'SS drak je jistý nejpozději při 178. otevření, po deseti tedy nejvýš 180 klíčů. Potom přestaň, zbytek si nech.'},
    { o: 'c_celestite', n: 'Celestite', mam: '0', az: 'otevřít 5 do 2. 1. 17:00', proc: 'Dvě krabice Chest Key Choice vyměň za 8 klíčů. Chybí ti pět truhel do stupně 30 a Carnival 8 klíčů vrátí.' },
    { o: 'x_key_prisma', n: 'Prismastone klíče', mam: '290', az: 'otevřít od 6. do 9. 1., v okně Demon King', dnes: 'Nech je do 6. 1. v 17:00. Potom poběží zvýšená šance na Demon King Ring, který ti chybí na Warsignet.',
      proc: 'Otevři jich asi 120. Na rudu vychází v průměru 93 truhel, zbytek je rezerva. Polovina hráčů má prsten už do 81 truhel. Když nepadne, je do 7. 1. 17:00 v krabici v Mystariu. Zbytek patří do Rebate (odhad 20. 1. až 8. 3.), které vrací asi pětinu klíčů.' },
    { o: 'm_realm_silver', n: 'Realm Silver', mam: '3 047', az: 'po Dragon truhlách, nejpozději 7. 1. 17:00', dnes: 'Kup jen gemy za 1. Zbytek rozhodnou Dragon truhly: S socha draka stojí 1 800.', proc: 'S sochu kup, jen když chybí poslední. S prsten za 2 400 jen tehdy, když nepadne a nestačí Gold. Potom Wukong ×15 za 2 500. Void Fragment a Oracle až ze zbytku.' },
    { o: 'x_box_klice', n: 'Chest Key Choice', mam: '60 krabic', az: 'dvě na Celestite, 58 zavřených', dnes: 'Dvě vyměň za Celestite klíče, zbylých 58 nech zavřených na dorovnání Prismastone.', proc: 'Vybereš z nich klíče podle toho, co bude zrovna chybět. Nejspíš Prismastone na dorovnání 100 nebo 300 otevření v Rebate.' },
    { o: 'c_sigil', n: 'Sigil klíče', mam: '16', az: 'až jich bude 19, nejpozději 2. 1. 17:00', proc: 'Do stupně 120 chybí 19 truhel. Tři klíče dá Magic Tile ve třetím sloupci. Když nepadnou, nech všechno na další Carnival.' },
    { o: 'c_pet', n: 'Pet klíče', mam: '26', az: 'Pet Chest Carnival, odhad únor až březen', proc: 'Vrátí pár klíčů. Zvýšená šance je u Pet truhly pořád, čekáním nic neztratíš.', pojistka: 'Nejpozději konec května.' },
    { o: 'k_lion', n: 'Bulletproof Locket', mam: '2 Legendary', az: 'až k nim budou další dva Legendary medailony', proc: 'Je to základ buildu na 100 % proti střelám. Nedávej je do Refine Advance. Ve Fuse z nich dělej jen vlastní Mythic.' },
    { o: 'b_s_hrdina', n: 'S krabice hrdinů', mam: '5', az: 'až bude mít Wukong 55 z 60 úlomků, teď 37', dnes: 'Počkají na Wukonga, dokončí mu Assist 30.', proc: 'Na Assist 30 potřebuje i 50 fialových Trialstone. Dokupuj je každý týden v Soulstone Shopu. Athena v krabici není.' },
    { o: 'x_void_fragment', n: 'Void Fragment', mam: '141', az: '300 na druhý Flawless Divinite', proc: 'Patří na Warplate Mythic +1. První Divinite máš a je pro Trident.' },
    { o: 'm_stellarite', n: 'Stellarite', mam: '1 650', az: 'příští Growth Fund po levelu 111', proc: 'Stojí asi 3 500 (?) a jsou to nejlevnější gemy ve hře. Do balíčků v akcích nic nedávej.' },
    { o: 'x_g11', n: 'Gemy', mam: '4 571', az: 'rezerva', proc: '500 až 1 000 si nech na Quality Down v den kování Warsignetu. Jinak jen energie a druhý vstup do Ancient Maze.' }
  ],
  etapy: [
    { o: 'm_zvonek', kdy: 'do 2. 1. 17:00', n: 'Vytěžit akce', t: 'Dragon truhly, Golden Bell, Celestite Carnival a Normal co nejdál, dokud jsou příšery slabší. Potom možná rovnou Swordian na Legendary.' },
    { o: 'c_prisma', kdy: '6. až 9. 1.', n: 'Prsten z Prismastone', t: 'Otevři asi 120 truhel hned 6. 1. po 17:00. Když prsten nepadne, je do 7. 1. 17:00 v Mystariu. Potom ukovat Warsignet.' },
    { o: 'x_ss_trident', kdy: 'leden až březen', n: 'Trident Mythic +1', t: 'Krmivo padá v Quick Raidu N101. Souběžně Wukong Assist 30 a hvězdy pro Scepter a Die of Destiny.' },
    { o: 'x_ss_warbracer', kdy: 'potom', n: 'Warbracer', t: 'S náramky máš. Chybí druhých 2 500 rudy, 5 Epic náramků a záloha Celestial Bracer Legendary.' },
    { o: 'i_warplate', kdy: 'do konce roku 2027', n: 'Warplate +2, Athena ★4', t: 'Judgment Wings a šestý totem jdou cestou.' }
  ],
  pravidla: [
    'Je to v receptu na Trident, Warsignet, Warbracer nebo Warplate? Potom na to nesahej, i když hra svítí zeleně.',
    'Dokončí se tím hned celý krok? Když ne, kus počká v batohu. Nic v něm nepropadá.',
    'Vrátí za to něco akce? Potom počkej na ni.',
    'Dá se to vzít zpátky? Levely ano. Spotřebovaný S kus nebo socha ne.'
  ]
};
