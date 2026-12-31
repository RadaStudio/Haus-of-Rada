// Una sequenza di fotogrammi salvata in pochi pacchetti (gl/pacchi.py): meno richieste, si vede qualcosa già dal primo.
export type Pacchi = { n: number; p: [number, number][][] };   // per ogni pacchetto: [numero del fotogramma, byte]
export function sequenza(base: string, I: Pacchi, pronto: (k: number) => void): HTMLImageElement[] {
  const im: HTMLImageElement[] = [];
  (async () => { for (let c = 0; c < I.p.length; c++) { try { const r = await fetch(`${base}${c}.bin`); if (!r.ok) continue; const b = await r.arrayBuffer(); let o = 8;   // salta l'intestazione
    
    for (const [k, l] of I.p[c]) { const i = new Image(); i.decoding = 'async'; i.src = URL.createObjectURL(new Blob([new Uint8Array(b, o, l)], { type: 'image/webp' })); o += l; i.onload = () => i.decode().catch(() => {}).then(() => pronto(k)); im[k] = i; } } catch { /* restano i fotogrammi già arrivati */ } } })();
  return im;
}
// il fotogramma pronto più vicino a quello chiesto
export const vicina = (im: HTMLImageElement[], k: number, n: number) => { for (let s = 0; s < n; s++) for (const j of [k - s, k + s]) if (im[j]?.complete && im[j].naturalWidth) return im[j]; return null; };
