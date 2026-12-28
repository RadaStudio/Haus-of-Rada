// Una molla senza rimbalzo: segue un valore partendo e fermandosi con dolcezza, allo stesso modo a 60 e a 120 Hz.
export function molla(forza = 12) {
  let x = 0, v = 0;
  return {
    get x() { return x; }, get ferma() { return v === 0; },
    porta(a: number) { x = a; v = 0; },
    passo(meta: number, dt: number, soglia: number) {
      // soluzione esatta della molla critica: stabile anche se salta un fotogramma
      const d = x - meta, e = Math.exp(-forza * dt), t = (v + forza * d) * dt;
      x = meta + (d + t) * e; v = (v - forza * t) * e;
      if (Math.abs(x - meta) < soglia && Math.abs(v) < soglia * 8) { x = meta; v = 0; }
      return x;
    },
  };
}
