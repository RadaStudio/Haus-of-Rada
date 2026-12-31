// Copie leggere per il telefono (gl/telefono.py): se esiste, il browser sceglie da solo la più piccola.
import T from './telefono.json';
type V = [number, string, number]; const M = T as unknown as Record<string, V>;
export const tel = (u?: string | null, scrivania = '60vw') => { const t = u ? M[u] : undefined; return t ? { src: u!, srcset: `${t[1]} ${t[2]}w, ${u} ${t[0]}w`, sizes: `(max-width: 860px) 82vw, ${scrivania}` } : { src: u ?? undefined }; };
export const piccola = (u: string) => M[u]?.[1] ?? u;
// immagini a tutto schermo: sul telefono in verticale si usa il ritaglio verticale
export const VERTICALE = '(max-width: 860px) and (max-aspect-ratio: 62/100)';
