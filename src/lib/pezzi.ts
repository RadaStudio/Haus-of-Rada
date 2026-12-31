// Pezzi protagonisti e materiali di un progetto (come nella pagina di dettaglio del portfolio)
export type Pezzo = { n: string; t: string; marca: string; img: string; oggetto?: string };
// selezione: slug degli oggetti (src/lib/oggetti.ts) mostrati nel pannello espandibile "Dettagli e prezzi"
export type Pezzi = { pezzi: Pezzo[]; moodboard?: string; palette?: [string, string][]; selezione?: string[] };

const P = '/img/progetti/green-life/pezzi/';
export const PEZZI: Record<string, Pezzi> = {
  'green-life': {
    pezzi: [
      { n: 'Divano Lennon', t: 'Modulare in tessuto panna, due grandi sedute e braccioli a blocco: guarda la parete TV.', marca: 'Westwing', img: P + 'lennon.webp' },
      { n: 'Sedie Tucroma', t: 'Guido Faleschini, anni ’70. Tubolare cromato e pelle nera trapuntata, attorno al tavolo tondo.', marca: 'i4 Mariani', img: P + 'tucroma.webp', oggetto: 'tucroma' },
      { n: 'Sospensione PH 5, arancio', t: 'Poul Henningsen. Il punto arancio sopra il tavolo, in dialogo con il verde del tappeto.', marca: 'Louis Poulsen', img: P + 'ph5.webp', oggetto: 'ph-5' },
      { n: 'Madia USM Haller, verde oliva', t: 'Fritz Haller e Paul Schärer. Tre moduli, 227 cm, con la lampada Atollo all’estremità.', marca: 'USM', img: P + 'usm.webp', oggetto: 'usm-haller' },
      { n: 'Lampada Atollo, nero lucido', t: 'Vico Magistretti, 1977. Sull’estremità della madia, accanto alla TV: la sera è una delle tre isole di luce.', marca: 'Oluce', img: '/img/oggetti/3d/atollo/var/nero-hero.webp', oggetto: 'atollo' },
      { n: 'Poltrona Wassily', t: 'Marcel Breuer, 1925. Tubo d’acciaio e pelle nera, nell’angolo del soggiorno, accanto alla madia.', marca: 'Knoll', img: '/img/oggetti/foto/wassily/scontornata.webp', oggetto: 'wassily' },
      { n: 'Sedie outdoor', t: 'Acciaio antracite e corda intrecciata, attorno al tavolo del terrazzo.', marca: 'Pedrali', img: P + 'pedrali.webp' },
    ],
    selezione: ['ph-5', 'usm-haller', 'tucroma', 'wassily', 'atollo'],
    moodboard: P + 'moodboard.webp',
    palette: [['Panna', '#F1EDE4'], ['Rovere', '#C9A06A'], ['Noce scuro', '#3B271C'], ['Avorio', '#E8E1D3'], ['Verde oliva', '#4E5E3A'], ['Rosso ciliegia', '#8E1B22'], ['Nero', '#1E1D1B']],
  },
};
