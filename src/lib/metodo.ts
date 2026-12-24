// Atlante dei pezzi per "Il metodo" (public/img/studio/metodo/pezzi.webp).
// Per ogni pezzo: p = il ritaglio, o = la sua ombra → [x, y, larghezza, altezza nella stanza 1600×1200, x, y, larghezza, altezza nell'atlante]
export type Riquadro = [number, number, number, number, number, number, number, number];
export const ATLANTE = { w: 2048, h: 1576 };
/** dal più lontano al più vicino: è l'ordine in cui si disegnano */
export const PROFONDITA = ['tendaL', 'tendaR', 'usm1', 'usm2', 'usm3', 'tv', 'atollo', 'tavolino', 'libri', 'wassily', 'tappeto', 'divanoA', 'divanoB', 'sediaB', 'sediaA', 'tavolo', 'vaso', 'sediaD', 'sediaF', 'ph5', 'cucina', 'pensili'];
export const RITAGLI: Record<string, { p?: Riquadro; o?: Riquadro }> = {
  tendaR: { p: [1446, 111, 154, 815, 0, 0, 154, 815] },
  cucina: { p: [0, 468, 94, 732, 158, 0, 94, 732] },
  pensili: { p: [0, 0, 80, 474, 256, 0, 80, 474] },
  ph5: { p: [990, 0, 377, 444, 340, 0, 377, 444] },
  tendaL: { p: [799, 322, 77, 396, 721, 0, 77, 396] },
  sediaA: { p: [735, 713, 181, 381, 802, 0, 181, 381], o: [738, 723, 172, 372, 614, 1381, 43, 93] },
  tavolo: { p: [813, 751, 787, 352, 987, 0, 787, 352], o: [815, 747, 785, 355, 796, 1381, 196, 89] },
  sediaF: { p: [779, 905, 539, 295, 0, 819, 539, 295], o: [793, 906, 511, 294, 1338, 1381, 128, 74] },
  divanoB: { p: [229, 721, 486, 294, 543, 819, 486, 294], o: [248, 729, 468, 288, 1470, 1381, 117, 72] },
  divanoA: { p: [709, 674, 365, 276, 1033, 819, 365, 276], o: [710, 688, 358, 264, 1591, 1381, 90, 66] },
  tappeto: { p: [495, 941, 1105, 259, 0, 1118, 1105, 259], o: [494, 939, 1106, 261, 1685, 1381, 276, 65] },
  wassily: { p: [79, 646, 223, 202, 1109, 1118, 223, 202], o: [90, 671, 211, 175, 112, 1521, 53, 44] },
  sediaB: { p: [1323, 699, 215, 190, 1336, 1118, 215, 190], o: [1324, 714, 212, 175, 169, 1521, 53, 44] },
  sediaD: { p: [1387, 1027, 213, 173, 1555, 1118, 213, 173], o: [1386, 1023, 214, 177, 226, 1521, 54, 44] },
  vaso: { p: [1098, 733, 144, 144, 1772, 1118, 144, 144], o: [1104, 756, 143, 250, 1965, 1381, 36, 62] },
  tv: { p: [412, 488, 195, 136, 0, 1381, 195, 136], o: [409, 490, 198, 133, 284, 1521, 50, 33] },
  atollo: { p: [317, 549, 86, 105, 199, 1381, 86, 105], o: [314, 550, 88, 104, 338, 1521, 22, 26] },
  usm3: { p: [289, 635, 171, 101, 289, 1381, 171, 101], o: [287, 639, 172, 96, 364, 1521, 43, 24] },
  usm2: { p: [454, 627, 146, 100, 464, 1381, 146, 100], o: [455, 634, 144, 93, 411, 1521, 36, 23] },
  usm1: { p: [594, 627, 131, 90, 661, 1381, 131, 90], o: [595, 640, 115, 60, 537, 1521, 29, 15] },
  tavolino: { p: [356, 679, 338, 78, 996, 1381, 338, 78], o: [357, 679, 326, 71, 451, 1521, 82, 18] },
  libri: { p: [471, 694, 108, 52, 0, 1521, 108, 52] },
};

/**
 * Il montaggio, nell'ordine in cui si arreda una casa.
 * da/a = quando (0–1 dello scroll) · dx/dy = da dove arriva, in pixel della stanza · alza = quanto sollevato viene portato
 * modo: porta (trasportato e appoggiato) · tira (tenda sul binario, dal lato indicato) · srotola · cala (dall'alto)
 */
export type Montaggio = { id: string; nome: string; da: number; a: number; modo: 'porta' | 'tira' | 'srotola' | 'cala'; dx?: number; dy?: number; alza?: number; perno?: number };
const passi: [string, string, number, Omit<Montaggio, 'id' | 'nome' | 'da' | 'a'>][] = [
  // [pezzo, nome mostrato, durata relativa, movimento]
  ['usm1', 'USM Haller · primo modulo', 1, { modo: 'porta', dx: -740, dy: 28, alza: 12 }],
  ['usm2', 'USM Haller · secondo modulo', 0.9, { modo: 'porta', dx: -610, dy: 23, alza: 12 }],
  ['usm3', 'USM Haller · terzo modulo', 0.8, { modo: 'porta', dx: -470, dy: 18, alza: 12 }],
  ['tv', 'Il televisore', 0.9, { modo: 'porta', dx: -620, dy: 0, alza: 52 }],
  ['atollo', 'Atollo', 0.8, { modo: 'porta', dx: -410, dy: 0, alza: 44 }],
  ['wassily', 'Poltrona Wassily', 0.8, { modo: 'porta', dx: -310, dy: 10, alza: 26 }],
  ['divanoA', 'Divano · primo modulo', 1.2, { modo: 'porta', dx: -1090, dy: 150, alza: 12 }],
  ['divanoB', 'Divano · secondo modulo', 1.1, { modo: 'porta', dx: -730, dy: 100, alza: 12 }],
  ['tavolino', 'Tavolino in cristallo', 0.9, { modo: 'porta', dx: -700, dy: 0, alza: 70 }],
  ['libri', 'I libri', 0.6, { modo: 'porta', dx: -590, dy: 0, alza: 80 }],
  ['tappeto', 'Il tappeto', 1.4, { modo: 'srotola' }],
  ['tavolo', 'Il tavolo tondo', 1.3, { modo: 'porta', dx: 810, dy: 0, alza: 60 }],
  ['sediaB', 'Sedie Tucroma', 0.8, { modo: 'porta', dx: 300, dy: 0, alza: 8 }],
  ['sediaA', 'Sedie Tucroma', 1, { modo: 'porta', dx: -930, dy: 60, alza: 16 }],
  ['sediaD', 'Sedie Tucroma', 0.8, { modo: 'porta', dx: 230, dy: 110, alza: 0 }],
  ['sediaF', 'Sedie Tucroma', 0.9, { modo: 'porta', dx: 60, dy: 310, alza: 0 }],
  ['ph5', 'PH5', 1.1, { modo: 'cala', dy: -460 }],
  ['vaso', 'Il vaso', 0.8, { modo: 'porta', dx: 520, dy: 0, alza: 90 }],
];
const INIZIO = 0.455, FINE = 0.855;
const totale = passi.reduce((s, p) => s + p[2], 0);
let t = 0;
export const MONTAGGIO: Montaggio[] = [
  { id: 'cucina', nome: 'La cucina', da: 0.375, a: 0.405, modo: 'porta', dx: -130, alza: 0 },
  { id: 'pensili', nome: 'I pensili', da: 0.395, a: 0.422, modo: 'porta', dx: -110, dy: 60, alza: 0 },
  { id: 'tendaL', nome: 'Le tende in lino', da: 0.41, a: 0.44, modo: 'tira', perno: 802 },
  { id: 'tendaR', nome: 'Le tende in lino', da: 0.415, a: 0.45, modo: 'tira', perno: 1600 },
  ...passi.map(([id, nome, d, mov]) => {
    const da = INIZIO + ((FINE - INIZIO) * t) / totale;
    t += d;
    return { id, nome, da, a: INIZIO + ((FINE - INIZIO) * (t + 0.12)) / totale, ...mov };
  }),
];
