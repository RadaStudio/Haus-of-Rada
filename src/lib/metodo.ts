// Atlante dei pezzi per "Il metodo" (public/img/studio/metodo/pezzi.webp).
// Per ogni pezzo: p = il ritaglio, o = la sua ombra → [x, y, larghezza, altezza nella stanza 1600×1200, x, y, larghezza, altezza nell'atlante]
export type Riquadro = [number, number, number, number, number, number, number, number];
export const ATLANTE = { w: 2048, h: 1620 };
/** dal più lontano al più vicino: è l'ordine in cui si disegnano */
export const PROFONDITA = ['tendaL', 'tendaR', 'usm', 'tv', 'atollo', 'tavolino', 'libri', 'wassily', 'tappeto', 'divano', 'sediaB', 'sediaA', 'tavolo', 'vaso', 'sediaD', 'sediaF', 'ph5', 'cucina', 'pensili'];
export const RITAGLI: Record<string, { p?: Riquadro; o?: Riquadro }> = {
  tendaR: { p: [1446, 111, 154, 815, 0, 0, 154, 815] },
  cucina: { p: [0, 468, 94, 732, 158, 0, 94, 732] },
  tavolo: { p: [813, 751, 787, 599, 256, 0, 787, 599], o: [815, 747, 785, 364, 1116, 1427, 196, 91] },
  pensili: { p: [0, 0, 80, 474, 1047, 0, 80, 474] },
  ph5: { p: [990, 0, 377, 444, 1131, 0, 377, 444] },
  tendaL: { p: [799, 322, 77, 396, 1512, 0, 77, 396] },
  sediaA: { p: [735, 713, 181, 381, 1593, 0, 181, 381], o: [738, 723, 172, 372, 1069, 1427, 43, 93] },
  divano: { p: [261, 674, 813, 341, 0, 819, 813, 341], o: [272, 688, 796, 329, 1316, 1427, 199, 82] },
  sediaF: { p: [779, 905, 539, 295, 817, 819, 539, 295], o: [793, 906, 511, 294, 1519, 1427, 128, 74] },
  tappeto: { p: [495, 941, 1105, 259, 0, 1164, 1105, 259], o: [494, 939, 1106, 261, 1651, 1427, 276, 65] },
  sediaB: { p: [1323, 699, 215, 227, 1109, 1164, 215, 227], o: [1325, 714, 212, 212, 1971, 1427, 53, 53] },
  wassily: { p: [79, 646, 223, 202, 1328, 1164, 223, 202], o: [90, 671, 216, 175, 112, 1567, 54, 44] },
  sediaD: { p: [1387, 1027, 213, 173, 1555, 1164, 213, 173], o: [1386, 1023, 214, 177, 170, 1567, 54, 44] },
  vaso: { p: [1098, 733, 144, 144, 1772, 1164, 144, 144], o: [1104, 756, 143, 250, 1931, 1427, 36, 62] },
  tv: { p: [412, 488, 195, 136, 0, 1427, 195, 136], o: [409, 490, 198, 133, 228, 1567, 50, 33] },
  usm: { p: [291, 627, 434, 113, 199, 1427, 434, 113], o: [287, 634, 427, 102, 282, 1567, 107, 26] },
  atollo: { p: [317, 549, 86, 105, 637, 1427, 86, 105], o: [314, 550, 88, 104, 393, 1567, 22, 26] },
  tavolino: { p: [356, 679, 338, 103, 727, 1427, 338, 103], o: [352, 679, 345, 76, 419, 1567, 86, 19] },
  libri: { p: [471, 694, 108, 52, 0, 1567, 108, 52] },
};

/**
 * Il montaggio, nell'ordine in cui si arreda una casa.
 * da/a = quando (0–1 del racconto, vedi TEMPO in Metodo.astro) · dx/dy = da dove arriva, in pixel della stanza · alza = quanto sollevato viene portato
 * vista = dove guarda la camera sugli schermi stretti (0 sinistra, 1 destra)
 * modo: porta (trasportato e appoggiato) · tira (tenda sul binario, dal lato indicato) · srotola · cala (dall'alto)
 */
export type Montaggio = { id: string; da: number; a: number; modo: 'porta' | 'tira' | 'srotola' | 'cala'; dx?: number; dy?: number; alza?: number; perno?: number; vista?: number };
const passi: [string, number, number, Omit<Montaggio, 'id' | 'da' | 'a' | 'vista'>][] = [
  // [pezzo, durata relativa, inquadratura, movimento]
  ['usm', 1.5, 0.12, { modo: 'porta', dx: -740, dy: 34, alza: 12 }],
  ['tv', 1, 0.1, { modo: 'porta', dx: -620, dy: 0, alza: 52 }],
  ['atollo', 0.9, 0.06, { modo: 'porta', dx: -410, dy: 0, alza: 44 }],
  ['wassily', 0.9, 0.06, { modo: 'porta', dx: -310, dy: 10, alza: 26 }],
  ['divano', 1.6, 0.26, { modo: 'porta', dx: -1100, dy: 150, alza: 12 }],
  ['tavolino', 1, 0.22, { modo: 'porta', dx: -700, dy: 0, alza: 24 }],
  ['libri', 0.7, 0.25, { modo: 'porta', dx: -590, dy: 0, alza: 80 }],
  ['tappeto', 1.5, 0.5, { modo: 'srotola' }],
  ['tavolo', 1.5, 0.8, { modo: 'porta', dx: 810, dy: 0, alza: 60 }],
  // le sedie davanti arrivano da davanti; quelle in fondo passano dietro al tavolo,
  // che copre le parti che nel render non si vedono
  ['sediaF', 1, 0.7, { modo: 'porta', dx: 60, dy: 330, alza: 0 }],
  ['sediaD', 0.9, 0.85, { modo: 'porta', dx: 230, dy: 130, alza: 0 }],
  ['sediaA', 1.4, 0.72, { modo: 'porta', dx: 880, dy: 0, alza: 0 }],
  ['sediaB', 0.9, 0.85, { modo: 'porta', dx: 300, dy: 0, alza: 0 }],
  ['ph5', 1.2, 0.74, { modo: 'cala', dy: -460 }],
  ['vaso', 0.9, 0.72, { modo: 'porta', dx: 520, dy: 0, alza: 90 }],
];
const INIZIO = 0.455, FINE = 0.855;
// ogni pezzo parte quando il precedente si sta ancora appoggiando
const CODA = 0.6;
const totale = passi.reduce((s, p) => s + p[1], CODA);
let t = 0;
export const MONTAGGIO: Montaggio[] = [
  { id: 'cucina', da: 0.375, a: 0.405, modo: 'porta', dx: -130, alza: 0 },
  { id: 'pensili', da: 0.395, a: 0.422, modo: 'porta', dx: -110, dy: 60, alza: 0 },
  { id: 'tendaL', da: 0.41, a: 0.44, modo: 'tira', perno: 802 },
  { id: 'tendaR', da: 0.415, a: 0.45, modo: 'tira', perno: 1600 },
  ...passi.map(([id, d, vista, mov]) => {
    const da = INIZIO + ((FINE - INIZIO) * t) / totale;
    t += d;
    return { id, vista, da, a: INIZIO + ((FINE - INIZIO) * (t + CODA)) / totale, ...mov };
  }),
];
