// Vista 3D: lo spaccato dell'appartamento visto dall'alto, con le stanze cliccabili.
// x, y = posizione del punto sullo spaccato (in % dell'immagine); film = capitolo del film da cui ripartire
// pano = panorama 360° della stanza; pos = punto di ripresa sulla pianta di progetto (px), yaw0 = direzione iniziale (0 = nord)
export type Stanza = {
  n: string; p: string; x: number; y: number; img: string; film?: number;
  pano?: string; pos?: [number, number]; yaw0?: number; vicine?: number[];
  // stati della stanza: chiave = lettere degli interruttori accesi (L = luci, T = tende chiuse, P = porte chiuse), es. 'LT'
  stati?: Record<string, string>; inPianta?: boolean;
  h?: [number, number];  // punto sulla pianta 3D (in % dell'immagine)
};
export type Vista3D = {
  giorno: string; sera: string; stanze: Stanza[];
  // esperienza fotorealistica: esterno con l'unità evidenziata (poligono in px dell'immagine), volo d'ingresso, pianta
  esterno?: { img: string; w: number; h: number; unita: [number, number][]; nome: string; sotto: string; fuoco: number };
  volo?: { src: string; fine: number; stanza: number };
  pianta?: { img: string; ox: number; oy: number; k: number; w: number; h: number };
  ordine?: number[];
  // pianta 3D fotorealistica senza soffitti, di giorno e di sera (stesse inquadrature)
  casa?: { giorno: string; sera: string; w: number; h: number; pagina?: string };  // pagina: versione scontornata per la pagina
};

const GL = '/img/progetti/green-life/';
const P = GL + 'vista3d/360/';
export const VISTA3D: Record<string, Vista3D> = {
  'green-life': {
    giorno: GL + 'vista3d/spaccato-giorno.webp',
    sera: GL + 'vista3d/spaccato-sera.webp',
    esterno: { img: GL + 'vista3d/esterno.jpg', w: 1280, h: 720, fuoco: 0.69,
      unita: [[688, 252], [760, 246], [900, 244], [1084, 246], [1090, 300], [1086, 346], [900, 340], [760, 338], [688, 340]],
      nome: 'C-4-A · Green Life', sotto: '4° piano · tre locali · terrazzo di 34 m² a sud' },
    volo: { src: '/video/green-life/film.mp4', fine: 5.6, stanza: 0 },
    pianta: { img: GL + 'green-life-pianta.webp', ox: 105, oy: 250, k: 0.896, w: 2000, h: 1091 },
    ordine: [0, 1, 2, 3, 6, 4, 7, 5],
    casa: { giorno: GL + 'vista3d/casa-giorno.jpg', sera: GL + 'vista3d/casa-sera.jpg', w: 2816, h: 1408, pagina: GL + 'vista3d/casa-giorno-cut.webp' },
    stanze: [
      { n: 'Il terrazzo', p: '34 m² coperti rivolti a sud, il tavolo da sei e la vista su Milano.', x: 57, y: 74, img: GL + 'vista3d/terrazzo.jpg', film: 1,
        h: [68.5, 74.8], pano: P + 'terrazzo.jpg', stati: { L: P + 'terrazzo_L.jpg' }, pos: [1330, 1180], yaw0: 160, vicine: [1, 2] },
      { n: 'Il soggiorno', p: 'Il divano modello Lennon di Westwing, la boiserie in asse con la madia di USM Haller, il rovere a spina.', x: 61, y: 48, img: GL + 'esplora/c_giorno.jpg', film: 2,
        h: [61.4, 35.6], pano: P + 'soggiorno.jpg', stati: { L: P + 'soggiorno_L.jpg', T: P + 'soggiorno_T.jpg', LT: P + 'soggiorno_LT.jpg' }, pos: [1560, 640], yaw0: -75, vicine: [2, 0] },
      { n: 'Cucina e pranzo', p: 'Noce e Calacatta, il tavolo tondo sotto la lampada a sospensione PH 5 di Louis Poulsen, arancio.', x: 54, y: 36, img: GL + 'vista3d/pranzo.jpg', film: 3,
        h: [49.7, 22.0], pano: P + 'pranzo.jpg', stati: { L: P + 'pranzo_L.jpg', T: P + 'pranzo_T.jpg', P: P + 'pranzo_P.jpg', LT: P + 'pranzo_LT.jpg', LP: P + 'pranzo_LP.jpg', TP: P + 'pranzo_TP.jpg', LTP: P + 'pranzo_LTP.jpg' }, pos: [1330, 470], yaw0: 110, vicine: [1, 0, 5] },
      { n: 'La camera', p: 'Testata in noce, la panca in velluto bordeaux, luce morbida da ovest.', x: 27, y: 22, img: GL + 'green-life-06.jpg',
        h: [18.2, 28.0], pano: P + 'camera.jpg', stati: { L: P + 'camera_L.jpg', T: P + 'camera_T.jpg', LT: P + 'camera_LT.jpg', P: P + 'camera_P.jpg', LP: P + 'camera_LP.jpg', TP: P + 'camera_TP.jpg', LTP: P + 'camera_LTP.jpg' }, pos: [520, 500], yaw0: -90, vicine: [5, 7] },
      { n: 'Il bagno finestrato', p: 'Il mobile lavabo in Calacatta, la doccia a filo e la portafinestra sul terrazzo.', x: 37, y: 46, img: GL + 'green-life-07.jpg',
        h: [38.1, 64.3], pano: P + 'bagno.jpg', stati: { L: P + 'bagno_L.jpg', P: P + 'bagno_P.jpg', LP: P + 'bagno_LP.jpg' }, pos: [960, 1010], yaw0: 0, vicine: [7, 0] },
      { n: 'Il corridoio', p: 'Il disimpegno della zona notte: la porta verso il giorno, la camera e il bagno principale.', x: 33, y: 33, img: GL + 'vista3d/terrazzo.jpg', inPianta: false,
        h: [32.5, 41.4], pano: P + 'corridoio.jpg', pos: [740, 700], yaw0: -90, vicine: [2, 3, 6] },
      { n: 'Il bagno principale', p: 'Lavabo sospeso in noce, sanitari sospesi e la colonna in noce che nasconde la lavanderia.', x: 42, y: 25, img: GL + 'vista3d/bagnop_foto.jpg',
        h: [33.2, 23.8], pano: P + 'bagnop.jpg', stati: { P: P + 'bagnop_P.jpg' }, pos: [800, 450], yaw0: 0, vicine: [5] },
      { n: 'La cabina armadio', p: 'Armadi a giorno illuminati, ante in vetro fumé, il pouf e la luce delle due finestre.', x: 24, y: 37, img: GL + 'vista3d/cabina_foto.jpg',
        h: [25.1, 64.3], pano: P + 'cabina.jpg', stati: { L: P + 'cabina_L.jpg' }, pos: [630, 1060], yaw0: 0, vicine: [3, 4] },
    ],
  },
};
