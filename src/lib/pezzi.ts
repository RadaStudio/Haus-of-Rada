// Pezzi protagonisti e materiali di un progetto (come nella pagina di dettaglio del portfolio)
export type Pezzo = { n: string; t: string; marca: string; img: string };
export type Pezzi = { pezzi: Pezzo[]; moodboard?: string; palette?: [string, string][] };

const P = '/img/progetti/green-life/pezzi/';
export const PEZZI: Record<string, Pezzi> = {
  'green-life': {
    pezzi: [
      { n: 'Divano Lennon', t: 'Modulare in tessuto panna, due grandi sedute e braccioli a blocco: guarda la parete TV.', marca: 'Westwing', img: P + 'lennon.webp' },
      { n: 'Sedie Tucroma', t: 'Guido Faleschini, anni ’70. Tubolare cromato e pelle nera trapuntata, attorno al tavolo tondo.', marca: 'i4 Mariani', img: P + 'tucroma.webp' },
      { n: 'PH 5, Hues of Orange', t: 'Poul Henningsen. Il punto arancio sopra il tavolo, in dialogo con il verde del tappeto.', marca: 'Louis Poulsen', img: P + 'ph5.webp' },
      { n: 'USM Haller, verde oliva', t: 'Fritz Haller e Paul Schärer. Tre moduli, 227 cm, con l’Atollo nera di Oluce all’estremità.', marca: 'USM', img: P + 'usm.webp' },
      { n: 'Sedie outdoor', t: 'Acciaio antracite e corda intrecciata, attorno al tavolo del terrazzo.', marca: 'Pedrali', img: P + 'pedrali.webp' },
    ],
    moodboard: P + 'moodboard.webp',
    palette: [['Panna', '#F1EDE4'], ['Rovere', '#C9A06A'], ['Noce scuro', '#3B271C'], ['Avorio', '#E8E1D3'], ['Verde USM', '#4E5E3A'], ['Rosso ciliegia', '#8E1B22'], ['Nero', '#1E1D1B']],
  },
};
