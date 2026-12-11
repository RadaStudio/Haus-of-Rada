// Viste "Esplora la casa": stessa inquadratura in luci diverse + punto di ripresa sulla pianta (x, y in %, a = direzione in gradi)
export type Vista = { n: string; x: number; y: number; a: number; luci: [string, string][] };
export type Esplora = { pianta: string; viste: Vista[] };

const GL = '/img/progetti/green-life/esplora/';
export const ESPLORA: Record<string, Esplora> = {
  'green-life': {
    pianta: GL + 'pianta.png',
    viste: [
      { n: 'Il living dal terrazzo', x: 59.8, y: 78, a: -90, luci: [['Giorno', GL + 'a_giorno.jpg'], ['Luce tenue', GL + 'a_tenue.jpg'], ['Sera', GL + 'a_sera.jpg']] },
      { n: 'Verso la parete TV', x: 41, y: 26, a: 12, luci: [['Giorno', GL + 'b_giorno.jpg'], ['Luce tenue', GL + 'b_tenue.jpg'], ['Tramonto', GL + 'b_tramonto.jpg']] },
      { n: 'Divano e cucina in noce', x: 71.5, y: 50, a: -150, luci: [['Giorno', GL + 'c_giorno.jpg'], ['Sera', GL + 'c_sera.jpg']] },
    ],
  },
};
