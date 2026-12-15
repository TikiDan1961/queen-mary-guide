// Deck plans for map.html (every deck except the Promenade, which is written in map.html itself).
// Our own simplified drawing, traced from page 2 of Concepts\QM26_GuideMap_Jan.pdf.
// Points are [u, v]: u runs bow (49) to stern (1788), v runs across the ship; "c" is the centre line.
// rooms: {r:[u1,v1,u2,v2]} or {d:[path commands]}, k = kind (food / event / hall), p = tappable place
// labels: [u, v, [lines], sideways]   small: [u, v, words, width]   pins: [number, u, v]
var DECK_PINS = {   // number: [category, name, text]
  1: ['exp', 'Wheelhouse'], 2: ['exp', "Captain's Quarters"], 3: ['exp', 'Wireless Radio Room'],
  12: ['exp', 'Travel Bureau'], 13: ['exp', 'Firehouse'], 14: ['exp', 'The Cunard Story'], 15: ['exp', 'B340'],
  16: ['exp', 'First-Class Pool Viewing Area'],
  17: ['exp', 'Printing Press', 'At the Visitor Center.'], 18: ['exp', 'LEGO Ship Model', 'At the Visitor Center.'],
  19: ['exp', 'Sisters of the Sea', 'At the Visitor Center.'], 20: ['exp', 'Churchill Exhibit', 'At the Visitor Center.'],
  21: ['exp', 'Aft Steering', 'At the Visitor Center.'], 22: ['exp', 'Propeller Box', 'At the Visitor Center.'],
  23: ['exp', 'Engine Room', 'At the Visitor Center.'],
  25: ['photo', 'Elizabeth Taylor', 'Photo from 1947.'], 26: ['photo', 'Audrey Hepburn', 'Photo from 1967.'],
  27: ['photo', 'Lou Costello', 'Photo from 1950.'], 28: ['photo', 'Duke and Duchess of Windsor', 'Photo from 1947.'],
  29: ['photo', 'Mr. and Mrs. Spencer Tracy', 'Photo from 1939.'],
  30: ['photo', 'Robert Montgomery and friends', 'Robert Montgomery, Loretta Young, Bob Hope, Alexis Smith and Craig Stevens, 1947.'],
  31: ['photo', 'Francis Sullivan', 'Photo from 1950.'], 32: ['photo', 'Charlton Heston', 'Photo from 1961.'],
  33: ['photo', 'Liberace', 'Photo from 1956.'], 34: ['photo', 'Troop Ship', 'Photo from 1943.'],
  42: ['photo', 'Travel Bureau', 'Pre-war photo.'], 43: ['photo', 'A Deck Lobby', 'Pre-war photo.'], 44: ['photo', 'Control Panel', 'Pre-war photo.'],
  55: ['art', 'Travel Bureau Etched Glass'], 56: ['art', 'First-Class Staircase Etched Glass', 'On the mid staircase.'],
  58: ['fun', 'Putting Green'], 59: ['fun', 'Pickleball'],
  68: ['shop', 'Stacks', 'Souvenirs, apparel, snacks and drinks.'],
  69: ['shop', "Queen's Landing", 'Souvenirs, apparel, snacks and drinks.'],
  70: ['shop', "Jackie's Spirit Shoppe", 'A paranormal boutique.']
};

var DECK_MAPS = {
  sports: { name: 'Sports Deck', c: 236.5,
    places: {
      wheelhouse: { name: 'Wheelhouse', pin: 1, img: '24604467' },
      bridge: { name: 'Bridge' },
      radio: { name: 'Wireless Radio Room', pin: 3 }
    },
    lines: [
      ['M',484,130,'C',462,165,439,205,438,236,'C',440,268,462,298,478,318,'L',479,345,'L',488,345,'L',488,298,'L',769,300],
      ['M',498,183,'L',769,183]
    ],
    rooms: [
      { d: ['M',454,201,'L',616,201,'L',616,279,'L',457,279,'C',444,258,444,224,454,201,'Z'], p: 'bridge' },
      { r: [538,279,561,294] },
      { r: [769,183,995,224] }, { r: [715,224,769,267], p: 'radio' }, { r: [769,224,995,267] }, { r: [769,267,995,300] }, { r: [1062,224,1232,267] }
    ],
    labels: [[535,240,['BRIDGE']], [590,322,["CAPTAIN'S QUARTERS"],true], [742,245.5,['WIRELESS','RADIO','ROOM'],false,5.2]],
    small: [],
    pins: [[1,496,161],[2,594,206],[59,669,194],[3,742,200],[25,806,156],[58,882,156],[26,958,156]]
  },

  sun: { name: 'Sun Deck', c: 175.5,
    places: {
      tea: { name: 'Tea Room', img: '24670204', event: true },
      verandah: { name: 'Verandah Grill', img: '24669845', event: true }
    },
    lines: [
      ['M',428,87,'L',428,104,'C',401,112,383,140,383,175,'C',383,210,401,238,427,244,'L',427,261],
      ['M',1409,90,'L',1431,90,'L',1431,115,'L',1409,115,'L',1409,141],
      ['M',1409,212,'L',1409,267,'L',1430,267,'L',1430,243,'L',1409,243],
      ['M',1209,117,'L',1209,155,'L',1276,155,'L',1276,200,'L',1207,200,'L',1207,236]
    ],
    rooms: [
      { d: ['M',470,118,'C',430,118,401,142,401,177,'C',401,212,430,236,470,236,'Z'], k: 'food', p: 'tea' },
      { r: [470,117,802,236] }, { r: [811,117,950,236] }, { r: [961,117,1144,236] },
      { r: [1144,117,1311,236], k: 'food', p: 'verandah' },
      { r: [1409,141,1511,212] }
    ],
    labels: [[440,177,['TEA','ROOM']], [1227,177,['VERANDAH','GRILL']], [1465,177,['LONG BEACH','VISTA DECK']]],
    small: [[587,219,'WC',13], [697,219,'LIFT',17], [621,252,'LIFT',17]],
    pins: [[27,1257,89],[28,1324,89],[29,1391,89],[30,1390,156],[31,1343,192],[32,1343,247],[33,1393,281],[34,1625,180]]
  },

  m: { name: 'M Deck', c: 197.5,
    places: {
      mauretania: { name: 'Mauretania Room', img: '24670254', event: true },
      fitness: { name: 'Fitness Center' },
      britannia: { name: 'Britannia Salon', img: '26362498', event: true }
    },
    lines: [
      ['M',345,121,'C',312,140,299,162,295,189], ['M',295,205,'C',300,235,314,254,345,270],
      ['M',1366,108,'L',1366,291], ['M',1645,132,'L',1645,268]
    ],
    rooms: [
      { r: [229,143,295,189] }, { r: [229,205,295,250] },
      { d: ['M',357,166,'L',381,166,'C',386,141,410,127,436,125,'L',436,268,'C',405,262,382,245,381,219,'L',357,219,'C',345,205,345,180,357,166,'Z'], k: 'event', p: 'mauretania' },
      { r: [445,108,732,159] }, { r: [733,104,1307,160] }, { r: [443,230,692,300] }, { r: [731,230,1307,298] },
      { r: [473,169,683,218] }, { r: [746,171,834,220], p: 'fitness' }, { r: [843,171,961,220] }, { r: [969,171,1030,220] },
      { r: [1040,171,1199,221] }, { r: [1207,171,1327,221] },
      { r: [1366,112,1529,288], k: 'event', p: 'britannia' }
    ],
    labels: [
      [262,166,['SHUFFLE','BOARD']], [262,228,['WWII','GUN']], [400,197,['MAURETANIA','ROOM']],
      [588,133,['STATEROOMS M001–M037'],true], [567,265,['STATEROOMS M002–M038'],true],
      [1020,132,['STATEROOMS M101–M161'],true], [1020,264,['STATEROOMS M102–M162'],true], [1120,196,['M202–M220'],true],
      [578,193.5,['TRAVEL BUREAU'],true], [790,196,['FITNESS','CENTER']], [1267,196,['EXHIBITS'],true],
      [1447.5,200,['BRITANNIA','SALON']], [1588,196,['BRITANNIA','DECK']]
    ],
    small: [[675,247,'LIFT',17]],
    pins: [[12,650,192],[42,710,160],[55,728,224]]
  },

  a: { name: 'A Deck', c: 228.5,
    places: {
      lobby: { name: 'Hotel Lobby', img: '24603378' },
      market: { name: 'Lobby Marketplace' },
      capstan: { name: 'Capstan Lounge' },
      stacks: { name: 'Stacks', pin: 68, img: '24601884' }
    },
    lines: [
      ['M',204,181,'L',256,181,'L',256,239,'L',204,239],
      ['M',305,155,'L',371,155,'L',371,191,'L',381,205,'L',381,230,'L',371,242,'L',276,242],
      ['M',305,155,'C',275,165,256,195,256,230,'C',258,258,270,275,288,290]
    ],
    rooms: [
      { r: [371,133,653,191] }, { r: [380,265,670,310] }, { r: [735,125,1440,194] }, { r: [752,266,1443,325] },
      { r: [418,205,470,254] }, { r: [470,205,660,254], k: 'hall', p: 'lobby' },
      { r: [653,123,734,196], p: 'market' },
      { r: [735,206,820,257] }, { r: [827,214,1085,254] }, { r: [1095,214,1163,254] }, { r: [1173,214,1331,254] }, { r: [1356,214,1443,254] },
      { d: ['M',1470,150,'L',1611,160,'L',1611,298,'L',1470,308,'L',1470,280,'L',1546,271,'L',1546,197,'L',1470,188,'Z'], k: 'event', p: 'capstan' }
    ],
    labels: [
      [230,210,['WELL DECK'],true], [565,229.5,['HOTEL','LOBBY']], [694,160,['LOBBY','MARKETPLACE']],
      [512,162,['STATEROOMS A001–A035'],true], [525,287.5,['STATEROOMS A002–A036'],true],
      [1087.5,159.5,['STATEROOMS A101–A185'],true], [1097.5,295.5,['STATEROOMS A102–A184'],true],
      [1252,234,['A201–A205'],true], [1400,234,['A204 · A207'],true], [1578,230,['CAPSTAN','LOUNGE'],true]
    ],
    small: [[434,228,'WC',13], [823,179,'WC',13], [823,283,'WC',13], [1455,163,'WC',13], [1455,300,'WC',13],
      [722,182,'ATM',17], [652,282,'LIFT',17], [712,300,'TICKETS',34], [688,330,'EXIT',24], [1320,330,'EXIT',24]],
    pins: [[14,284,191],[13,335,264],[43,684,209],[56,754,209],[68,735,282]]
  },

  b: { name: 'B Deck', c: 197.5,
    places: {
      jackie: { name: "Jackie's Spirit Shoppe", pin: 70, img: '27247161' }
    },
    lines: [
      ['M',276,134,'L',276,159,'L',312,159,'L',320,163,'L',354,163,'L',358,158,'L',368,158], ['M',274,224,'L',274,258],
      ['M',846,158,'L',846,133,'L',968,133,'L',968,159],
      ['M',846,231,'L',846,257,'L',962,257,'L',962,245,'L',970,245,'L',970,233],
      ['M',1527,121,'L',1527,281]
    ],
    rooms: [
      { r: [366,118,846,158] }, { r: [365,231,846,290] }, { r: [968,118,1527,159] }, { r: [970,233,1527,290] },
      { r: [860,145,951,243] }, { r: [276,159,372,224] },
      { r: [377,175,458,213] }, { r: [469,175,699,213] }, { r: [700,169,800,220] }, { r: [808,169,853,220] },
      { r: [962,179,1352,215] }, { r: [1376,181,1527,217] }
    ],
    labels: [
      [606,138,['STATEROOMS B301–B341'],true], [605.5,260.5,['STATEROOMS B302–B342'],true],
      [1247.5,138.5,['STATEROOMS B401–B495'],true], [1248.5,261.5,['STATEROOMS B402–B496'],true],
      [1157,197,['501–509 · 502/504'],true], [1451,199,['511–517 · 506/508'],true]
    ],
    small: [[690,247,'LIFT',17]],
    pins: [[70,303,196],[15,374,261]]
  },

  r: { name: 'R Deck', c: 221.5,
    places: {
      pool: { name: 'First-Class Pool Viewing Area', pin: 16 },
      grand: { name: 'Grand Salon', img: '24669303', event: true },
      windsor: { name: 'Windsor Salon', img: '24669878', event: true },
      engine: { name: 'Engine Room', pin: 23 }
    },
    lines: [
      ['M',521,124,'L',521,143], ['M',643,175,'L',643,324], ['M',712,316,'L',712,330],
      ['M',1433,139,'L',1433,311], ['M',1597,153,'L',1597,298], ['M',1390,345,'L',1420,345,'L',1420,310]
    ],
    rooms: [
      { r: [521,143,655,175] },
      { r: [440,190,640,268], k: 'hall', p: 'pool' },
      { r: [749,117,970,325], k: 'event', p: 'grand' },
      { r: [722,160,811,296], k: 'event', p: 'windsor' },
      { r: [1150,140,1425,300], k: 'hall', p: 'engine' },
      { r: [1433,142,1597,308] },
      { r: [757,333,1390,358] }
    ],
    labels: [
      [540,228,['FIRST-CLASS','POOL VIEWING','AREA']], [570,292,['EXHIBITS']], [767,228,['WINDSOR','SALON']], [895,222,['GRAND','SALON']],
      [1287.5,220,['ENGINE','ROOM']], [1515,225,['VISITOR','CENTER']], [1690,192,['AFT STEERING &','PROPELLER BOX'],true],
      [1073.5,345.5,['WALKWAY TO THE ENGINE ROOM'],true]
    ],
    small: [[585,159,'WC',13], [1580,185,'WC',13], [626,285,'LIFT',17], [720,340,'EXIT',24]],
    pins: [[16,671,221],[44,1350,226],[23,1420,231],[19,1463,167],[17,1529,167],[18,1562,205],[20,1565,262],[21,1663,229],[22,1729,229]]
  },

  ground: { name: 'Ground Floor', c: 221,
    places: {
      landing: { name: "Queen's Landing", pin: 69, img: '25181912' },
      security: { name: 'Security Office' }
    },
    lines: [
      ['M',1093,122,'L',1093,266,'L',1078,266,'L',1078,323], ['M',1378,133,'L',1378,318], ['M',1414,135,'L',1414,313],
      ['M',1582,150,'L',1582,301], ['M',1582,153,'C',1668,155,1696,190,1658,212,'C',1640,224,1610,230,1582,231]
    ],
    rooms: [
      { r: [692,312,752,362], k: 'hall' },
      { r: [150,322,420,366], p: 'landing' },
      { r: [1300,332,1470,362], p: 'security' }
    ],
    labels: [
      [285,344,["QUEEN'S LANDING",'TICKETS & SHOP'],true], [722,338,['START HERE'],true],
      [1385,347,['SECURITY','LOST & FOUND'],true], [600,221,['WHARF ENTRANCE'],true]
    ],
    small: [[1268,345,'WC',13], [792,345,'LIFT',17]],
    pins: [[69,455,344]]
  }
};
