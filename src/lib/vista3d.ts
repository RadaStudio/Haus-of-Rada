// Vista 3D: lo spaccato dell'appartamento visto dall'alto, con le stanze cliccabili.
// x, y = posizione del punto sullo spaccato (in % dell'immagine); film = capitolo del film da cui ripartire
export type Stanza = { n: string; p: string; x: number; y: number; img: string; film?: number };
export type Vista3D = { giorno: string; sera: string; stanze: Stanza[] };

const GL = '/img/progetti/green-life/';
export const VISTA3D: Record<string, Vista3D> = {
  'green-life': {
    giorno: GL + 'vista3d/spaccato-giorno.webp',
    sera: GL + 'vista3d/spaccato-sera.webp',
    stanze: [
      { n: 'Il terrazzo', p: '34 m² coperti rivolti a sud, il tavolo da sei e la vista su Milano.', x: 57, y: 74, img: GL + 'vista3d/terrazzo.jpg', film: 1 },
      { n: 'Il soggiorno', p: 'Il divano Lennon, la boiserie in asse con lo USM Haller, il rovere a spina.', x: 61, y: 48, img: GL + 'esplora/c_giorno.jpg', film: 2 },
      { n: 'Cucina e pranzo', p: 'Noce e Calacatta, il tavolo tondo sotto la PH5 arancio.', x: 54, y: 36, img: GL + 'vista3d/pranzo.jpg', film: 3 },
      { n: 'La camera', p: 'Testata in noce, la panca in velluto bordeaux, luce morbida da ovest.', x: 27, y: 22, img: GL + 'green-life-06.jpg' },
      { n: 'Il bagno', p: 'Calacatta a tutta altezza, mobile in noce, doccia a filo.', x: 37, y: 46, img: GL + 'green-life-07.jpg' },
    ],
  },
};
