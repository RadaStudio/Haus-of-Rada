// La camminata: la pagina scorre e la camera entra in casa. Ogni tappa si ferma su una stanza e apre la vista a 360°.
// kf = fotogramma chiave della ripresa; yaw = direzione iniziale nel 360° (gradi, 0 = nord, positivo verso est)
import indice from './camminata-indice.json';

export type Foto = { f: string; t: string };
export type Punto = { f: string; yaw: number; alt: number };              // dettaglio visibile nel 360°, apre la foto
export type Passo = { a: string; x: number; y: number };                  // porta verso un'altra stanza (coordinate in metri)
export type StanzaCasa = { n: string; yaw: number; fov: number; pos: [number, number]; giorno: string; sera?: string; passi: Passo[]; punti: Punto[]; foto: string[] };
export type Tappa = { kf: number; n: string; p: string; stanza?: string };

const C = '/img/progetti/green-life/casa/';
const d = (k: string) => `${C}d_${k}.webp`, f = (k: string) => `${C}f${k}.webp`;
export const mini = (u: string) => u.replace('/casa/', '/casa/m_');

export type Camminata = typeof GREEN_LIFE;
export const GREEN_LIFE = {
  base: C, cam: '/video/green-life/cam/', film: '/video/green-life/camminata.mp4', dettagli: '/video/green-life/dettagli.mp4', dettagliV: '/video/green-life/dettagli-verticale.mp4',
  indice,
  tappe: [
    { kf: 0, n: 'Green Life', p: '' },
    { kf: 2, n: 'Quarto piano, a sud', p: 'Una palazzina di terrazze curve a San Fruttuoso, Monza. L’appartamento è quello dietro il verde, al centro.' },
    { kf: 7, n: 'Il soggiorno', p: 'Il divano panna guarda lo USM verde oliva. La boiserie è disegnata sulla sua larghezza, 227\u00a0cm.', stanza: 'living' },
    { kf: 9, n: 'Cucina e pranzo', p: 'Noce scuro e Calacatta. La PH 5 arancio tiene insieme il tavolo tondo e tutta la stanza.', stanza: 'cucina' },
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
    [d('l')]: 'Dal corridoio verso il giorno', [d('a')]: 'Il tavolo tondo sotto la PH 5', [d('c')]: 'Calacatta e noce', [d('b')]: 'L’Atollo nera sullo USM verde oliva',
    [d('d')]: 'Il divano verso il terrazzo', [d('m')]: 'La Wassily accanto alla vetrata', [d('j')]: 'La KD27 rossa sul tavolo del terrazzo', [d('k')]: 'Il pranzo all’aperto, dal salottino',
    [d('e')]: 'Il comodino tondo e il noce', [d('f')]: 'Scrivania sospesa e specchio', [d('h')]: 'Il lavabo scavato nel marmo', [d('i')]: 'Il bagno in pietra chiara',
    [f('01')]: 'La camera, dalla finestra', [f('02')]: 'Il letto e il nodo rosso', [f('03')]: 'La scrivania davanti al letto', [f('04')]: 'Marmo e luce sotto lo specchio', [f('05')]: 'Dal bagno al terrazzo',
    [f('06')]: 'La doccia a tutta parete', [f('07')]: 'Tutto in un solo tono', [f('08')]: 'Il lavabo a colonna', [f('09')]: 'La finestra in fondo alla cabina', [f('10')]: 'Dalla cabina al bagno',
  } as Record<string, string>,
  // impaginato delle foto: larghezza in colonne su 12
  pagina: [[d('d'), 8], [d('b'), 4], [d('a'), 5], [d('c'), 7], [f('02'), 6], [d('f'), 6], [d('h'), 7], [f('05'), 5], [d('m'), 4], [d('j'), 8]] as [string, number][],
};
export const CAMMINATA: Record<string, Camminata> = { 'green-life': GREEN_LIFE };
