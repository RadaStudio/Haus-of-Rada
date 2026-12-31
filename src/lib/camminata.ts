// La camminata: la pagina scorre e la camera entra in casa. Ogni tappa si ferma su una stanza e apre la vista a 360°.
// kf = fotogramma chiave della ripresa; yaw = direzione iniziale nel 360° (gradi, 0 = nord, positivo verso est)
import indice from './camminata-indice.json';

export type Foto = { f: string; t: string };
export type Punto = { f: string; yaw: number; alt: number };              // dettaglio visibile nel 360°, apre la foto
export type Passo = { a: string; x: number; y: number };                  // porta verso un'altra stanza (coordinate in metri)
export type StanzaCasa = { n: string; yaw: number; fov: number; gira?: boolean; pos: [number, number]; giorno: string; sera?: string; passi: Passo[]; punti: Punto[]; foto: string[] };
export type Tappa = { kf: number; n: string; p: string; stanza?: string };

const C = '/img/progetti/green-life/casa/';
const d = (k: string) => `${C}d_${k}.webp`, f = (k: string) => `${C}f${k}.webp`;
export const mini = (u: string) => u.replace('/casa/', '/casa/m_');

// Un progetto da visitare: sempre stanze a 360° e vista dall'alto; la camminata e il video solo dove ci sono.
export type Apertura = { foto: string; fuoco: [number, number]; stanza: string; giri: [number, number][]; da?: { fov: number; alt: number }; continua?: { h: number; larga: number; alta: number }; testi: { da: number; a: number; t: string }[] };
export type Casa = {
  base: string; fatti: string[]; stanze: Record<string, StanzaCasa>; alto: [string, number, number][]; pianta: { w: number; h: number; x: number; y: number; k: number; r: number } | null;
  didascalie: Record<string, string>; pagina: [string, number][]; apertura?: Apertura; film?: string; dettagli?: string; dettagliV?: string; invito?: string;
};
export type Camminata = typeof GREEN_LIFE;
export const GREEN_LIFE = {
  base: C, fatti: ['Monza', 'trilocale di 78 m² con 34 m² di terrazzo coperto', 'in costruzione'], pianta: { w: 920, h: 536, x: 456, y: 151.6, k: 56.8, r: 17 }, cam: '/video/green-life/cam/', film: '/video/green-life/camminata.mp4', dettagli: '/video/green-life/dettagli.mp4', dettagliV: '/video/green-life/dettagli-verticale.mp4',
  indice,
  tappe: [
    { kf: 3, n: 'Green Life', p: '' },
    { kf: 7, n: 'Il soggiorno', p: 'Il divano panna guarda la madia verde oliva, un sistema USM Haller. La boiserie è disegnata sulla sua larghezza, 227\u00a0cm.', stanza: 'living' },
    { kf: 9, n: 'Cucina e pranzo', p: 'Noce scuro e Calacatta. La sospensione arancio, modello PH 5 di Louis Poulsen, tiene insieme il tavolo tondo e tutta la stanza.', stanza: 'cucina' },
    { kf: 14, n: 'La camera', p: 'Una parete in noce dietro il letto, un nodo rosso, la panca in velluto dello stesso colore.', stanza: 'camera' },
    { kf: 20, n: 'La cabina armadio', p: 'Ante in vetro fumé e luce dentro gli armadi, tra due finestre sul verde.', stanza: 'cabina' },
    { kf: 25, n: 'Il bagno in marmo', p: 'Un marmo solo, dalle pareti al lavabo. La portafinestra dà sul terrazzo.', stanza: 'marmo' },
    { kf: 30, n: 'Il terrazzo', p: '34 m² coperti, sospesi sui tetti di Monza: il tavolo da sei, il salottino in fondo.', stanza: 'terrazzo' },
  ] as Tappa[],
  stanze: {
    living: { n: 'Il soggiorno', yaw: -52, fov: 74, pos: [3, -1.45], giorno: 'living_g', sera: 'living_s',
      passi: [{ a: 'cucina', x: .6, y: .7 }, { a: 'terrazzo', x: 1.6, y: -2.4 }, { a: 'camera', x: -2.05, y: -1.1 }],
      punti: [{ f: d('b'), yaw: 32, alt: -14 }, { f: d('d'), yaw: -70, alt: -30 }, { f: d('m'), yaw: 158, alt: -38 }], foto: [d('b'), d('d'), d('m'), d('l')] },
    cucina: { n: 'Cucina e pranzo', yaw: -40, fov: 84, pos: [.95, .95], giorno: 'cucina_g', sera: 'cucina_s',
      passi: [{ a: 'living', x: 2.9, y: -.9 }, { a: 'terrazzo', x: 1.5, y: -2.4 }, { a: 'camera', x: -2.05, y: -1.1 }, { a: 'pietra', x: -2.05, y: -.55 }],
      punti: [{ f: d('c'), yaw: -65, alt: -10 }, { f: d('a'), yaw: -145, alt: 4 }], foto: [d('a'), d('c'), d('l')] },
    camera: { n: 'La camera', yaw: -62, fov: 80, pos: [-4.72, -.72], giorno: 'camera_g', sera: 'camera_s',
      passi: [{ a: 'living', x: -3.77, y: -1.15 }, { a: 'pietra', x: -3.77, y: -.7 }, { a: 'cabina', x: -4.45, y: -1.73 }],
      punti: [{ f: d('e'), yaw: -83, alt: -18 }, { f: d('f'), yaw: 25, alt: -17 }], foto: [f('02'), f('01'), d('e'), d('f'), f('03')] },
    cabina: { n: 'La cabina armadio', yaw: 180, fov: 88, pos: [-4, -3.05], giorno: 'cabina_g',
      passi: [{ a: 'camera', x: -4.45, y: -1.73 }, { a: 'marmo', x: -2.7, y: -2.8 }], punti: [], foto: [f('09'), f('10')] },
    marmo: { n: 'Il bagno in marmo', yaw: 25, fov: 88, pos: [-1.75, -3.05], giorno: 'marmo_g', sera: 'marmo_s',
      passi: [{ a: 'cabina', x: -2.7, y: -2.8 }, { a: 'terrazzo', x: -.73, y: -3.4 }], punti: [{ f: d('h'), yaw: 28, alt: -28 }], foto: [d('h'), f('05'), f('04'), f('06')] },
    pietra: { n: 'Il bagno in pietra', yaw: -74, fov: 92, pos: [-2.86, .62], giorno: 'pietra_g', sera: 'pietra_s',
      passi: [{ a: 'camera', x: -3.1, y: -.1 }, { a: 'living', x: -2.75, y: -.1 }], punti: [{ f: d('i'), yaw: -74, alt: -28 }], foto: [d('i'), f('07'), f('08')] },
    terrazzo: { n: 'Il terrazzo', yaw: 285, fov: 80, pos: [4.75, -4.55], giorno: 'terrazzo_g', sera: 'terrazzo_s',
      passi: [{ a: 'living', x: 2.6, y: -2.4 }, { a: 'cucina', x: 1, y: -2.4 }, { a: 'marmo', x: -.73, y: -3.4 }],
      punti: [{ f: d('j'), yaw: -69, alt: -24 }], foto: [d('k'), d('j')] },
  } as Record<string, StanzaCasa>,
  // punti sulle viste dall'alto (in % dell'immagine)
  alto: [['camera', 19, 26], ['pietra', 33.5, 19], ['cucina', 48, 35], ['living', 64, 38], ['cabina', 25, 60], ['marmo', 39, 62], ['terrazzo', 65, 78]] as [string, number, number][],
  didascalie: {
    [d('l')]: 'Dal corridoio verso il giorno', [d('a')]: 'Il tavolo tondo sotto la sospensione PH 5 di Louis Poulsen', [d('c')]: 'Calacatta e noce', [d('b')]: 'La lampada Atollo di Oluce sulla madia di USM Haller',
    [d('d')]: 'Il divano verso il terrazzo', [d('m')]: 'La poltrona Wassily di Knoll accanto alla vetrata', [d('j')]: 'La lampada rossa sul tavolo del terrazzo, modello KD27 di Joe Colombo per Kartell', [d('k')]: 'Il pranzo all’aperto, dal salottino',
    [d('e')]: 'Il comodino tondo e il noce', [d('f')]: 'Scrivania sospesa e specchio', [d('h')]: 'Il lavabo scavato nel marmo', [d('i')]: 'Il bagno in pietra chiara',
    [f('01')]: 'La camera, dalla finestra', [f('02')]: 'Il letto e il nodo rosso', [f('03')]: 'La scrivania davanti al letto', [f('04')]: 'Marmo e luce sotto lo specchio', [f('05')]: 'Dal bagno al terrazzo',
    [f('06')]: 'La doccia a tutta parete', [f('07')]: 'Tutto in un solo tono', [f('08')]: 'Il lavabo a colonna', [f('09')]: 'La finestra in fondo alla cabina', [f('10')]: 'Dalla cabina al bagno',
  } as Record<string, string>,
  // impaginato delle foto: larghezza in colonne su 12
  pagina: [[d('d'), 8], [d('b'), 4], [d('a'), 5], [d('c'), 7], [f('02'), 6], [d('f'), 6], [d('h'), 7], [f('05'), 5], [d('m'), 4], [d('j'), 8]] as [string, number][],
};

// ---------- Leucum: si entra dalla vetrata, poi ci si guarda intorno mentre scende la sera ----------
const L = '/img/progetti/leucum/casa/', l = (k: string) => `${L}${k}.webp`;
const m = (x: number, y: number): [number, number] => [(x - 1376) / 116.8, -(y - 660) / 116.8];   // punti letti sulla pianta
const porta = (a: string, x: number, y: number): Passo => ({ a, x: m(x, y)[0], y: m(x, y)[1] });
const LEUCUM: Casa = {
  base: L, fatti: ['Rione Acquate, Lecco', 'trilocale di circa 73\u00a0m² con un lungo terrazzo coperto', 'in completamento'], pianta: { w: 889, h: 750, x: 688, y: 330, k: 58.4, r: 18 },
  apertura: { foto: '/img/progetti/leucum/leucum-01.jpg', fuoco: [50, 50.3], stanza: 'living',
    giri: [[0, 15], [.26, 15], [.44, 62], [.6, 172], [.78, 238], [.92, 246], [1, 262]],
    testi: [{ da: .33, a: .5, t: 'Noce, velluto ocra, vetro ambra.' }, { da: .55, a: .69, t: 'Fuori, il terrazzo verso le montagne.' }, { da: .76, a: .95, t: 'La sera si accende la lampada arancio.' }] },
  stanze: {
    living: { n: 'Il soggiorno', yaw: -18, fov: 86, pos: m(1330, 800), giorno: 'living_g', sera: 'living_s', passi: [porta('terrazzo', 1370, 1075), porta('disimpegno', 1165, 531)],
      punti: [{ f: l('f01'), yaw: -103, alt: -20 }, { f: l('r2'), yaw: 21, alt: -9 }, { f: l('f02'), yaw: 78, alt: -13 }], foto: [l('r1'), l('r2'), l('f01'), l('f02'), l('r5')] },
    camera: { n: 'La camera', yaw: -100, fov: 86, pos: m(500, 760), giorno: 'camera_g', sera: 'camera_s', passi: [porta('disimpegno', 595, 621), porta('terrazzo', 395, 1075)],
      punti: [{ f: l('f04'), yaw: 104, alt: 22 }], foto: [l('f03'), l('f04'), l('f07')] },
    disimpegno: { n: 'Il disimpegno', yaw: 26, fov: 104, pos: m(700, 560), giorno: 'disimpegno_g', sera: 'disimpegno_s', passi: [porta('living', 811, 466), porta('camera', 595, 621)],
      punti: [], foto: [l('f09')] },
    terrazzo: { n: 'Il terrazzo', yaw: 84, fov: 84, pos: m(900, 1190), giorno: 'terrazzo_g', sera: 'terrazzo_s', passi: [porta('living', 1288, 1075), porta('camera', 449, 1075)],
      punti: [{ f: l('r3'), yaw: 84, alt: -9 }, { f: l('f06'), yaw: -158, alt: -14 }], foto: [l('r3'), l('f05'), l('f06'), l('f08')] },
  },
  alto: [['camera', 28, 49], ['disimpegno', 41, 29], ['living', 62, 47], ['terrazzo', 48, 74]],
  didascalie: {
    [l('r1')]: 'Il soggiorno dal terrazzo', [l('r2')]: 'Pranzo e cucina', [l('r3')]: 'Il terrazzo coperto verso le montagne', [l('r4')]: 'Il bagno cieco con pavimento a scacchiera verde', [l('r5')]: 'Il soggiorno la sera',
    [l('f01')]: 'La parete blu petrolio e lo specchio bombato', [l('f02')]: 'Bouclé e velluto ocra', [l('f03')]: 'La testiera in noce', [l('f04')]: 'Ocra e bordeaux, i colori del tappeto', [l('f05')]: 'La tavola da sei e il frangisole in noce',
    [l('f06')]: 'Le fioriere davanti alle montagne', [l('f07')]: 'La camera la sera', [l('f08')]: 'La tavola la sera', [l('f09')]: 'La lavanderia nascosta dietro quattro ante bianche',
  },
  pagina: [[l('r2'), 7], [l('f01'), 5], [l('f03'), 5], [l('r4'), 7], [l('f06'), 8], [l('f02'), 4], [l('f04'), 5], [l('f05'), 7], [l('r5'), 12]],
};
// ---------- La Stalla: dal pranzo verso il camino, poi la cucina, il tavolo, e la sera davanti al fuoco ----------
const T = '/img/progetti/la-stalla/casa/', t = (k: string) => `${T}${k}.webp`;
const ms = (x: number, y: number): [number, number] => [(x - 560) / 125, -(y - 450) / 125];
const portaS = (a: string, x: number, y: number): Passo => ({ a, x: ms(x, y)[0], y: ms(x, y)[1] });
const STALLA: Casa = {
  base: T, fatti: ['Madesimo', 'casa di montagna di circa 90\u00a0m²', 'concept'], pianta: { w: 1000, h: 449, x: 280, y: 225, k: 62.5, r: 15 },
  apertura: { foto: '/img/progetti/la-stalla/la-stalla-01.jpg', fuoco: [62.5, 52.7], stanza: 'pranzo', da: { fov: 55, alt: -3 },
    giri: [[0, -102], [.26, -102], [.42, -28], [.6, 170], [.8, 252], [1, 262]],
    testi: [{ da: .34, a: .49, t: 'La cucina triangolare, tutta in acciaio.' }, { da: .55, a: .68, t: 'Il pranzo, in noce massello.' }, { da: .77, a: .95, t: 'La sera resta il fuoco.' }] },
  stanze: {
    living: { n: 'Il soggiorno', yaw: -92, fov: 90, pos: ms(445, 405), giorno: 'living_g', sera: 'living_s', passi: [portaS('pranzo', 720, 450)], punti: [], foto: [t('r2'), t('f01'), t('f02'), t('r5')] },
    pranzo: { n: 'Il pranzo', yaw: -118, fov: 92, pos: ms(900, 470), giorno: 'pranzo_g', sera: 'pranzo_s', passi: [portaS('living', 640, 425), portaS('camera', 1250, 483)], punti: [], foto: [t('r1'), t('r3'), t('f03')] },
    camera: { n: 'La camera', yaw: 2, fov: 96, pos: ms(1605, 368), giorno: 'camera_g', sera: 'camera_s', passi: [portaS('pranzo', 1356, 420)], punti: [], foto: [t('r4'), t('f04')] },
  },
  alto: [['living', 27, 51], ['pranzo', 44, 63], ['camera', 74, 37]],
  didascalie: {
    [t('r1')]: 'Il pranzo verso il camino', [t('r2')]: 'Il soggiorno', [t('r3')]: 'La cucina in acciaio sul bosco innevato', [t('r4')]: 'La camera in larice antico', [t('r5')]: 'Il soggiorno la sera',
    [t('f01')]: 'La parete del camino', [t('f02')]: 'Le poltrone in velluto verde e la madia antica', [t('f03')]: 'La tavola sotto il lampadario di corna', [t('f04')]: 'Il letto sotto i cassettoni in larice',
  },
  pagina: [[t('r2'), 7], [t('f01'), 5], [t('f03'), 5], [t('r3'), 7], [t('r4'), 7], [t('f02'), 5], [t('r5'), 12]],
};
// ---------- La Caletta: dal tramonto in terrazzo al mare di mattina, la tavola da otto, e di nuovo la sera ----------
const K = '/img/progetti/la-caletta/casa/', c = (k: string) => `${K}${k}.webp`;
const mc = (x: number, y: number): [number, number] => [(x - 1000) / 102.8, -(y - 360) / 102.8];
const portaC = (a: string, x: number, y: number): Passo => ({ a, x: mc(x, y)[0], y: mc(x, y)[1] });
const CALETTA: Casa = {
  base: K, fatti: ['La Caletta, Sardegna', 'casa al mare con soppalco e terrazzo coperto', 'in esecuzione'], pianta: { w: 1000, h: 433, x: 521.7, y: 196.1, k: 49.2, r: 15 },
  apertura: { foto: '/img/progetti/la-caletta/la-caletta-01.jpg', fuoco: [31, 50], stanza: 'terrazzo', da: { fov: 68, alt: -2 },
    giri: [[0, 183], [.26, 183], [.42, 106], [.6, -16], [.8, 96], [1, 112]],
    testi: [{ da: .34, a: .49, t: 'La mattina, il mare.' }, { da: .55, a: .68, t: 'Una tavola da otto, all’ombra.' }, { da: .77, a: .95, t: 'La sera si resta fuori.' }] },
  stanze: {
    terrazzo: { n: 'Il terrazzo', yaw: 100, fov: 88, pos: mc(1690, 560), giorno: 'terrazzo_g', sera: 'terrazzo_s', passi: [portaC('living', 1433, 316)], punti: [], foto: [c('r1'), c('f01'), c('f02'), c('f06')] },
    living: { n: 'Il soggiorno', yaw: 34, fov: 92, pos: mc(1120, 395), giorno: 'living_g', sera: 'living_s', passi: [portaC('terrazzo', 1433, 316), portaC('cucina', 965, 445)], punti: [], foto: [c('r2'), c('r4'), c('f03'), c('f04')] },
    cucina: { n: 'La cucina', yaw: 4, fov: 96, pos: mc(850, 420), giorno: 'cucina_g', sera: 'cucina_s', passi: [portaC('living', 1005, 440)], punti: [], foto: [c('r3'), c('f05')] },
  },
  alto: [['cucina', 44, 49], ['living', 62, 47], ['terrazzo', 86, 59]],
  didascalie: {
    [c('r1')]: 'Il terrazzo al tramonto', [c('r2')]: 'Il soggiorno verso il terrazzo', [c('r3')]: 'La cucina azzurro polvere', [c('r4')]: 'Il mobile sottoscala in rovere e paglia di Vienna',
    [c('f01')]: 'La mattina in terrazzo', [c('f02')]: 'L’angolo dei divani in corda', [c('f03')]: 'Paglia, lino e travertino', [c('f04')]: 'Il soppalco in rovere sopra la cucina', [c('f05')]: 'Il cannettato e l’alzatina in travertino', [c('f06')]: 'La tavola la sera',
  },
  pagina: [[c('f01'), 12], [c('r2'), 5], [c('f04'), 7], [c('f05'), 7], [c('r3'), 5], [c('r4'), 7], [c('f03'), 5], [c('f02'), 5], [c('f06'), 7]],
};
export const CAMMINATA: Record<string, Camminata> = { 'green-life': GREEN_LIFE };
const PA = '/img/progetti/casa-pascolo/casa/', pa = (k: string) => `${PA}${k}.webp`;
const mp = (x: number, y: number): [number, number] => [(x - 690) / 110, -(y - 750) / 110];
const portaP = (a: string, x: number, y: number): Passo => ({ a, x: mp(x, y)[0], y: mp(x, y)[1] });
const PASCOLO: Casa = {
  base: PA, fatti: ['Pascolo, Calolziocorte (LC)', 'una casa per una famiglia con due bambine', 'concept'], pianta: { w: 1000, h: 1057, x: 494.3, y: 539, k: 71.9, r: 18 },
  apertura: { foto: '/img/progetti/casa-pascolo/casa-pascolo-01.jpg', fuoco: [70, 45], stanza: 'living', da: { fov: 60, alt: -4 },
    giri: [[0, -135], [.26, -135], [.42, -112], [.6, -10], [.74, -10], [.88, -114], [1, -120]],
    testi: [{ da: .34, a: .49, t: 'Sei sedie terracotta, una sola lampada verde.' }, { da: .55, a: .68, t: 'Il camino al centro della parete scura.' }, { da: .82, a: .96, t: 'La sera si torna a tavola.' }] },
  stanze: {
    living: { n: 'Il soggiorno', yaw: -12, fov: 92, gira: true, pos: mp(470, 590), giorno: 'living_g', sera: 'living_s', passi: [portaP('cucina', 777, 623), portaP('camera', 650, 680)], punti: [], foto: [pa('r1'), pa('r2'), pa('f01'), pa('f02'), pa('f03'), pa('r4')] },
    cucina: { n: 'La cucina', yaw: -48, fov: 96, gira: true, pos: mp(1098, 605), giorno: 'cucina_g', sera: 'cucina_s', passi: [portaP('living', 777, 623)], punti: [], foto: [pa('f04'), pa('f05')] },
    camera: { n: 'La camera', yaw: 6, fov: 92, gira: true, pos: mp(985, 1045), giorno: 'camera_g', sera: 'camera_s', passi: [portaP('cameretta', 789, 1043)], punti: [], foto: [pa('f06'), pa('f07'), pa('f08')] },
    cameretta: { n: 'La cameretta', yaw: -78, fov: 98, gira: true, pos: mp(455, 1105), giorno: 'cameretta_g', sera: 'cameretta_s', passi: [portaP('living', 586, 1040)], punti: [], foto: [pa('f09'), pa('f10')] },
  },
  alto: [['living', 38.5, 27], ['cucina', 61.5, 32], ['camera', 62, 56], ['cameretta', 37, 72]],
  didascalie: {
    [pa('r1')]: 'Il pranzo e l’armadio a muro in rovere', [pa('r2')]: 'Il soggiorno con la parete camino', [pa('r4')]: 'Il soggiorno la sera',
    [pa('f01')]: 'Lino, noce e travertino', [pa('f02')]: 'La lampada verde sopra il tavolo', [pa('f03')]: 'Il camino la sera', [pa('f04')]: 'La cucina, con il pranzo oltre la porta', [pa('f05')]: 'La cucina la sera',
    [pa('f06')]: 'La camera, grigio blu e terracotta', [pa('f07')]: 'La luce attraverso il lino', [pa('f08')]: 'Le applique accese', [pa('f09')]: 'La cameretta per due, con le cornici alle pareti', [pa('f10')]: 'La cameretta la sera',
  },
  pagina: [[pa('r1'), 12], [pa('f01'), 7], [pa('f02'), 5], [pa('f04'), 7], [pa('r2'), 5], [pa('f06'), 12], [pa('f07'), 5], [pa('f09'), 7], [pa('f08'), 7], [pa('f03'), 5]],
};
const CR = '/img/progetti/casa-carenno/casa/', cr = (k: string) => `${CR}${k}.webp`;
const CARENNO: Casa = {
  base: CR, fatti: ['Carenno, Calolziocorte (LC)', 'un appartamento riordinato con poche opere murarie', 'concept'], pianta: { w: 1000, h: 1107, x: 500, y: 570.9, k: 67.1, r: 18 },
  apertura: { foto: '/img/progetti/casa-carenno/casa-carenno-01.jpg', fuoco: [58, 45], stanza: 'living', da: { fov: 62, alt: -4 },
    giri: [[0, -106], [.26, -106], [.42, -78], [.6, 24], [.74, 30], [.88, -74], [1, -78]],
    testi: [{ da: .34, a: .49, t: 'Una vetrata nera tra il corridoio e il pranzo.' }, { da: .55, a: .68, t: 'Il bordeaux, solo sul divano.' }, { da: .82, a: .96, t: 'La sera si accende la tavola.' }] },
  stanze: {
    living: { n: 'Soggiorno e pranzo', yaw: -62, fov: 92, pos: [2.315, -4.398], giorno: 'living_g', sera: 'living_s', passi: [], punti: [], foto: [cr('r1'), cr('r2'), cr('f01'), cr('f02'), cr('f03'), cr('f05'), cr('r3')] },
  },
  alto: [['living', 61, 66.5]],
  didascalie: {
    [cr('r1')]: 'Il soggiorno con la boiserie in noce', [cr('r2')]: 'Pranzo e vetrata a telaio nero', [cr('r3')]: 'Il soggiorno la sera',
    [cr('f01')]: 'Bouclé, pietra chiara e ortensie', [cr('f02')]: 'Il divano bordeaux', [cr('f03')]: 'La finestra sui boschi', [cr('f04')]: 'Dalla TV al pranzo', [cr('f05')]: 'Il pranzo la sera', [cr('f06')]: 'La lampada accanto al divano',
  },
  pagina: [[cr('r1'), 12], [cr('f01'), 7], [cr('f03'), 5], [cr('r2'), 12], [cr('f02'), 5], [cr('f05'), 7], [cr('f06'), 5], [cr('r3'), 7]],
};
const LR = '/img/progetti/ca-del-lario/casa/', lr = (k: string) => `${LR}${k}.webp`;
const ml = (x: number, y: number): [number, number] => [(x - 454) / 101.6, -(y - 700) / 101.6];
const portaL = (a: string, x: number, y: number): Passo => ({ a, x: ml(x, y)[0], y: ml(x, y)[1] });
const LARIO: Casa = {
  base: LR, fatti: ['Lecco', 'trilocale con zona giorno aperta sul terrazzo', 'concept'], pianta: { w: 1000, h: 1447, x: 500, y: 709.3, k: 90.46, r: 24 },
  apertura: { foto: lr('r1'), fuoco: [50, 45], stanza: 'living', da: { fov: 64, alt: -4 },
    giri: [[0, 4], [.26, 4], [.42, -48], [.6, 42], [.74, 46], [.88, -2], [1, 4]],
    testi: [{ da: .34, a: .49, t: 'Un tondo bordeaux disegna il pranzo.' }, { da: .55, a: .68, t: 'Lana chiara, lino e specchio per il living.' }, { da: .82, a: .96, t: 'La sera, le luci di Lecco.' }] },
  stanze: {
    living: { n: 'La zona giorno', yaw: 10, fov: 92, pos: ml(420, 725), giorno: 'living_g', sera: 'living_s', passi: [portaL('terrazzo', 470, 262)], punti: [], foto: [lr('r1'), lr('f01'), lr('f02'), lr('f06'), lr('f08')] },
    terrazzo: { n: 'Il terrazzo', yaw: 6, fov: 92, pos: ml(505, 150), giorno: 'terrazzo_g', sera: 'terrazzo_s', passi: [portaL('living', 470, 262)], punti: [], foto: [lr('f03'), lr('f04'), lr('f05'), lr('f07')] },
  },
  alto: [['living', 49.7, 41], ['terrazzo', 52.5, 16.4]],
  didascalie: {
    [lr('r1')]: 'Living, pranzo e cucina verso il terrazzo', [lr('f01')]: 'Il living aperto sul terrazzo', [lr('f02')]: 'Il pranzo sul tappeto bordeaux', [lr('f03')]: 'Lecco, il lago e il Resegone', [lr('f04')]: 'Il salottino all’aperto',
    [lr('f05')]: 'La tavola la sera', [lr('f06')]: 'Il living la sera', [lr('f07')]: 'Le luci della città', [lr('f08')]: 'Cucina e pranzo la sera',
  },
  pagina: [[lr('r1'), 12], [lr('f02'), 7], [lr('f04'), 5], [lr('f03'), 12], [lr('f08'), 5], [lr('f06'), 7], [lr('f05'), 7], [lr('f07'), 5]],
};
const MN = '/img/progetti/attico-manara-59/casa/', mn = (k: string) => `${MN}${k}.webp`;
const MANARA: Casa = {
  base: MN, fatti: ['Monza', 'attico mansardato con terrazzo a pozzo', 'render e visualizzazione'], pianta: { w: 1000, h: 1291, x: 458.4, y: 830, k: 126.8, r: 24 },
  apertura: { foto: '/img/progetti/attico-manara-59/copertina.jpg', fuoco: [55, 50], stanza: 'living', continua: { h: -.19, larga: 1, alta: .75 },
    giri: [[0, 6], [.24, 62], [.32, 66], [.6, -114], [.7, -122], [.94, 2], [1, 6]],
    testi: [{ da: .17, a: .37, t: 'Blu scuro e acciaio sotto la falda.' }, { da: .53, a: .71, t: 'Carta da zucchero, juta e rovere.' }, { da: .84, a: .98, t: 'La sera, il terrazzo dentro il tetto.' }] },
  stanze: {
    living: { n: 'Soggiorno e cucina', yaw: 8, fov: 92, pos: [0, 0], giorno: 'living_g', sera: 'living_s', passi: [], punti: [], foto: [mn('f01'), mn('f02'), mn('f03'), mn('f04'), mn('f05'), mn('f06'), mn('f07')] },
  },
  alto: [['living', 44.9, 62.7]],
  didascalie: {
    [mn('f01')]: 'Il pranzo e la vetrata ad angolo', [mn('f02')]: 'La cucina in rovere', [mn('f03')]: 'Il divano ad angolo e la libreria sottile', [mn('f04')]: 'La vetrata sul terrazzo a pozzo', [mn('f05')]: 'Il pranzo la sera', [mn('f06')]: 'Il divano la sera', [mn('f07')]: 'La madia blu di USM Haller sotto la falda',
    [mn('r2')]: 'La camera con la boiserie', [mn('r3')]: 'Il bagno verso il terrazzino', [mn('r5')]: 'La lampada Parentesi di Flos, tesa tra pavimento e soffitto',
  },
  pagina: [[mn('f04'), 12], [mn('f02'), 7], [mn('f03'), 5], [mn('r5'), 6], [mn('f07'), 6], [mn('f05'), 12], [mn('r2'), 6], [mn('r3'), 6]],
};
// Villa Arconati: solo le viste a 360°, la pagina è Teatro.astro
const AR = '/img/progetti/borgo-villa-arconati/casa/';
export const ARCONATI: Casa = { base: AR, fatti: [], pianta: null, alto: [], didascalie: {}, pagina: [], stanze: {
  teatro: { n: 'Il ristorante-teatro', yaw: 0, fov: 90, pos: [0, 0], giorno: 'teatro_g', sera: 'teatro_s', passi: [], punti: [], foto: ['/img/progetti/borgo-villa-arconati/teatro/02.webp', '/img/progetti/borgo-villa-arconati/teatro/05.webp'] },
  lounge: { n: 'Il lounge bar', yaw: 0, fov: 88, pos: [0, 0], giorno: 'lounge_g', sera: 'lounge_s', passi: [], punti: [], foto: ['/img/progetti/borgo-villa-arconati/teatro/01.webp', '/img/progetti/borgo-villa-arconati/teatro/04.webp'] },
} };
export const CASE: Record<string, Casa> = { 'green-life': GREEN_LIFE, leucum: LEUCUM, 'la-stalla': STALLA, 'la-caletta': CALETTA, 'casa-pascolo': PASCOLO, 'casa-carenno': CARENNO, 'ca-del-lario': LARIO, 'attico-manara-59': MANARA };
