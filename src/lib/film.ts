// Il film del progetto: una ripresa continua che si ferma sugli spazi.
// fermate = secondi in cui il film si ferma a ogni "click"; cam = posizione sulla pianta (t, x%, y%, direzione in gradi, 0 = est, 90 = sud)
export type Capitolo = { t: number; n: string; p: string };
export type Film = {
  src: string; poster: string; pianta: string;
  fermate: number[]; capitoli: Capitolo[]; cam: [number, number, number, number][];
};

const V = '/video/green-life/';
export const FILM: Record<string, Film> = {
  'green-life': {
    src: V + 'film.mp4',
    poster: V + 'poster.jpg',
    pianta: '/img/progetti/green-life/esplora/pianta.png',
    fermate: [0, 5.9, 13.5, 17.8, 23.1, 31.0],
    capitoli: [
      { t: 0, n: 'Green Life', p: 'San Fruttuoso, Monza. Terrazze bianche che ondeggiano, piante che scendono dai parapetti.' },
      { t: 4.6, n: 'Il terrazzo', p: '34 m² coperti rivolti a sud: il tavolo da sei, l’ulivo, le poltrone in fondo.' },
      { t: 12.2, n: 'Il soggiorno', p: 'Rovere a spina, boiserie, il divano Lennon e la luce da sud che entra dalle vetrate.' },
      { t: 17.0, n: 'Cucina e pranzo', p: 'Noce e Calacatta, il tavolo tondo sotto la PH5 arancio, le sedie Tucroma nere.' },
      { t: 22.0, n: 'Vista su Milano', p: 'Oltre i giardini e i tetti di San Fruttuoso, a quindici chilometri, lo skyline di Milano.' },
      { t: 23.9, n: 'La sera', p: 'Il sole scende a ovest, la città si accende all’orizzonte, il terrazzo si illumina.' },
    ],
    cam: [
      [0, 58, 125, -90], [3.5, 56, 106, -90], [5, 52, 96, -90], [8.9, 52, 80, -90], [10.5, 52, 60, -95], [13.7, 71.5, 50, -150],
      [15.5, 56, 38, -40], [18.1, 41, 28, 20], [20.5, 50, 58, 85], [23.1, 50, 66, 100], [31.1, 50, 66, 100],
    ],
  },
};
