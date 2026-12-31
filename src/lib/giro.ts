// Visore a 360° senza librerie: uno shader a tutto schermo che guarda dentro il panorama.
// Miscela giorno e sera, passa da una stanza all'altra e posiziona i pulsanti sulle porte e sugli oggetti.
const VS = '#version 300 es\nin vec2 p;out vec2 q;void main(){q=p;gl_Position=vec4(p,0.,1.);}';
const FS = `#version 300 es
precision highp float;in vec2 q;out vec4 o;uniform sampler2D a,b,c;uniform float n,m,t,r,y,x,z,h;
vec2 dove(float t){vec3 d=normalize(vec3(q.x*t*r,q.y*t+h,1.));float s=sin(x),k=cos(x);d=vec3(d.x,d.y*k+d.z*s,d.z*k-d.y*s);
float s2=sin(y),k2=cos(y);d=vec3(d.x*k2+d.z*s2,d.y,d.z*k2-d.x*s2);
return vec2(.5+atan(d.x,d.z)/6.2831853,.5-asin(clamp(d.y,-1.,1.))/3.1415927);}
void main(){vec2 u=dove(t);
vec3 g=texture(a,u).rgb;if(n>0.)g=mix(g,texture(b,u).rgb,n);if(m<1.)g=mix(texture(c,dove(z)).rgb,g,m);o=vec4(g,1.);}`;
const R = Math.PI / 180, GIU = -.07;  // inquadratura un poco più bassa senza inclinare la camera: le verticali restano dritte
export type Segno = { el: HTMLElement; yaw: number; alt: number; ok?: boolean };

export function creaGiro(cv: HTMLCanvasElement, onVista: (yaw: number) => void) {
  const gl = cv.getContext('webgl2', { antialias: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const sh = (t: number, s: string) => { const h = gl.createShader(t)!; gl.shaderSource(h, s); gl.compileShader(h); return h; };
  const pr = gl.createProgram()!; gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const lp = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
  const U = Object.fromEntries('abcnmtryxzh'.split('').map((k) => [k, gl.getUniformLocation(pr, k)]));
  gl.uniform1i(U.a, 0); gl.uniform1i(U.b, 1); gl.uniform1i(U.c, 2);
  const MAX = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number;
  const vuota = gl.createTexture()!; gl.bindTexture(gl.TEXTURE_2D, vuota); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([28, 24, 18]));
  let A = vuota, B = vuota, C = vuota, notte = 0, misto = 1, yaw = 0, alt = 0, fov = 78, fovC = 78, vy = 0, va = 0, mira = 0, miraA = 0, attivo = false, sporco = true, dritto: null | { t: number; h: number } = null;
  let segni: Segno[] = [], anim: null | { t0: number; d: number; f: (e: number) => void; fine?: () => void } = null;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // se la scheda grafica non tiene il passo la definizione scende un po' durante il movimento e torna piena da fermi
  const max = Math.min(devicePixelRatio || 1, 2); let qual = 1, lenti = 0, somma = 0, tent = 0, basta = false, prima = 0, L = 0, H = 0;
  const misura = () => { L = cv.clientWidth; H = cv.clientHeight; sporco = true; }; new ResizeObserver(misura).observe(cv); misura();
  const respiro = () => new Promise<void>((ok) => { const f = setTimeout(ok, 60); requestAnimationFrame(() => { clearTimeout(f); ok(); }); });
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);

  async function carica(url: string) {
    const r = await fetch(url); if (!r.ok) throw new Error(url);
    const O: ImageBitmapOptions = { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }; let im = await createImageBitmap(await r.blob(), O);
    if (im.width > MAX) { const p = im; im = await createImageBitmap(p, { ...O, resizeWidth: MAX, resizeHeight: MAX / 2 }); p.close(); }
    // il panorama passa alla scheda grafica a strisce, una per fotogramma: caricarlo intero fermava l'immagine
    const N = 12, W = im.width, A0 = im.height, t = gl!.createTexture()!; gl!.activeTexture(gl!.TEXTURE3); gl!.bindTexture(gl!.TEXTURE_2D, t); gl!.texStorage2D(gl!.TEXTURE_2D, 1, gl!.RGBA8, W, A0);
    for (let k = 0; k < N; k++) { const y0 = Math.floor(A0 * k / N), y1 = Math.floor(A0 * (k + 1) / N), p = await createImageBitmap(im, 0, y0, W, y1 - y0, O); if (attivo) await respiro();
      gl!.activeTexture(gl!.TEXTURE3); gl!.bindTexture(gl!.TEXTURE_2D, t); gl!.texSubImage2D(gl!.TEXTURE_2D, 0, 0, y0, gl!.RGBA, gl!.UNSIGNED_BYTE, p); p.close(); }
    im.close(); gl!.activeTexture(gl!.TEXTURE3); gl!.bindTexture(gl!.TEXTURE_2D, t);
    for (const [k, v] of [[gl!.TEXTURE_MIN_FILTER, gl!.LINEAR], [gl!.TEXTURE_MAG_FILTER, gl!.LINEAR], [gl!.TEXTURE_WRAP_S, gl!.REPEAT], [gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE]] as const) gl!.texParameteri(gl!.TEXTURE_2D, k, v);
    return t;
  }
  const via = (t: WebGLTexture) => { if (t !== vuota) gl.deleteTexture(t); };
  const dolce = (w: number) => w * w * (3 - 2 * w), arrivo = (w: number) => 1 - Math.pow(1 - w, 3);
  const giro = (da: number, a: number) => da + ((((a - da) % 360) + 540) % 360) - 180;
  const anima = (d: number, f: (e: number) => void) => new Promise<void>((ok) => { anim = { t0: performance.now(), d: calm ? 1 : d, f, fine: ok }; });
  const vfov = (fov: number) => { const r = L / Math.max(1, H); return r < 1 ? Math.min(100, 2 * Math.atan(Math.tan(fov * R / 2) / Math.max(r, .62) * .74) / R) : 2 * Math.atan(Math.tan(fov * R / 2) * .72) / R; };

  function disegna(now: number) {
    if (!attivo) return;
    requestAnimationFrame(disegna); const dt = Math.min(.05, (now - prima) / 1000 || .016), salto = now - prima; prima = now;
    if (anim) { const w = Math.min(1, (now - anim.t0) / anim.d); anim.f(w); sporco = true; if (w >= 1) { const x = anim; anim = null; x.fine?.(); } }
    if (presa) { // il dito dà la mira, la vista la raggiunge in modo continuo
      const e = 1 - Math.exp(-dt * 26), dy = (mira - yaw) * e, da = (miraA - alt) * e; if (Math.abs(dy) + Math.abs(da) > .002) { yaw += dy; alt += da; sporco = true; } vy = vy * .6 + dy / dt * .4; va = va * .6 + da / dt * .4;
    } else if (Math.abs(vy) > .4 || Math.abs(va) > .4) { yaw += vy * dt; alt = Math.max(-75, Math.min(75, alt + va * dt)); vy *= Math.exp(-dt * 4.2); va *= Math.exp(-dt * 5.5); sporco = true; } else vy = va = 0;
    if (fovM !== fov && !anim) { fov += (fovM - fov) * (1 - Math.exp(-dt * 14)); if (Math.abs(fovM - fov) < .02) fov = fovM; sporco = true; }
    if (sporco) { fermo = 0; if (salto < 200) { somma += salto; if (++lenti === 40) { // si abbassa la definizione solo se serve davvero: se non migliora si torna alla piena e non ci si riprova
        const m = somma / 40; lenti = somma = 0; if (tent) { if (m > tent * .85) { qual = Math.min(1, qual / .75); basta = true; } tent = 0; } else if (!basta && m > 27 && qual > .8) { tent = m; qual *= .75; } } } } else if (qual < 1 && ++fermo === 20) sporco = true;
    const f = fermo >= 20 ? 1 : qual, w = Math.round(L * max * f), h = Math.round(H * max * f);
    if (w && (cv.width !== w || cv.height !== h)) { cv.width = w; cv.height = h; sporco = true; }
    if (!sporco || !w) return; sporco = false;
    gl!.viewport(0, 0, w, h);
    [A, B, C].forEach((t, i) => { gl!.activeTexture(gl!.TEXTURE0 + i); gl!.bindTexture(gl!.TEXTURE_2D, t); });
    const sposta = dritto ? dritto.h : GIU, t = dritto ? dritto.t : Math.tan(vfov(fov) * R / 2), r = w / h; gl!.uniform1f(U.h, sposta); gl!.uniform1f(U.z, misto < 1 ? Math.tan(vfov(fovC) * R / 2) : t);
    gl!.uniform1f(U.n, B === vuota ? 0 : notte); gl!.uniform1f(U.m, misto); gl!.uniform1f(U.t, t); gl!.uniform1f(U.r, r); gl!.uniform1f(U.y, yaw * R); gl!.uniform1f(U.x, alt * R);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
    for (const s of segni) {
      const a = (s.yaw - yaw) * R, e = s.alt * R, X = Math.sin(a) * Math.cos(e), Y0 = Math.sin(e), Z0 = Math.cos(a) * Math.cos(e), p = alt * R;
      const Z = Z0 * Math.cos(p) + Y0 * Math.sin(p), Y = Y0 * Math.cos(p) - Z0 * Math.sin(p), px = X / Z / t / r, py = (Y / Z - sposta) / t, ok = Z > .05 && Math.abs(px) < 1.05 && Math.abs(py) < 1.05;
      if (s.ok !== ok) { s.ok = ok; s.el.classList.toggle('fuori', !ok); } if (ok) s.el.style.transform = `translate3d(${((px * .5 + .5) * L).toFixed(2)}px,${((.5 - py * .5) * H).toFixed(2)}px,0) translate(-50%,-50%)`;
    }
    onVista(yaw);
  }
  // trascinamento, pizzico, rotella, frecce
  let fermo = 0, fovM = 78; let presa: null | { x: number; y: number } = null; const dita = new Map<number, [number, number]>(); let pizz = 0;
  cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); dita.set(e.pointerId, [e.clientX, e.clientY]); presa = { x: e.clientX, y: e.clientY }; vy = va = 0; mira = yaw; miraA = alt; pizz = 0; });
  cv.addEventListener('pointermove', (e) => {
    if (!dita.has(e.pointerId)) return; dita.set(e.pointerId, [e.clientX, e.clientY]); sporco = true;
    if (dita.size === 2) { const [a, b] = [...dita.values()], q = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pizz) fovM = Math.max(38, Math.min(100, fovM * pizz / q)); pizz = q; return; }
    if (!presa) return; const k = vfov(fov) / Math.max(1, H); mira -= (e.clientX - presa.x) * k; miraA = Math.max(-75, Math.min(75, miraA + (e.clientY - presa.y) * k)); presa = { x: e.clientX, y: e.clientY };
  });
  const su = (e: PointerEvent) => { dita.delete(e.pointerId); pizz = 0; const r = [...dita.values()][0]; presa = r ? { x: r[0], y: r[1] } : null; mira = yaw; miraA = alt; if (calm) vy = va = 0; };
  cv.addEventListener('pointerup', su); cv.addEventListener('pointercancel', su);
  cv.addEventListener('wheel', (e) => { e.preventDefault(); fovM = Math.max(38, Math.min(100, fovM + e.deltaY * .04)); sporco = true; }, { passive: false });
  cv.addEventListener('keydown', (e) => { const m = ({ ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, 8], ArrowDown: [0, -8] } as Record<string, number[]>)[e.key]; if (!m) return; e.preventDefault(); const y0 = yaw, a0 = alt; anima(280, (x) => { const w = dolce(x); yaw = y0 + m[0] * w; alt = Math.max(-75, Math.min(75, a0 + m[1] * w)); }); });

  return {
    carica, via,
    avvia() { if (!attivo) { attivo = true; sporco = true; prima = performance.now(); misura(); requestAnimationFrame(disegna); } }, ferma() { attivo = false; },
    // entra direttamente in una stanza
    entra(t: WebGLTexture, tb: WebGLTexture | null, y: number, f: number, s: Segno[]) { via(A); via(B); A = t; B = tb ?? vuota; misto = 1; yaw = y; alt = 0; fov = fovM = f; segni = s; vy = va = 0; sporco = true; const f0 = f + 14; return anima(1100, (e) => { fov = f0 + (f - f0) * arrivo(e); }); },
    // cammina: gira verso la porta e avanza; se la stanza dopo non è ancora pronta continua ad avvicinarsi piano
    versoPorta(y: number) { const y0 = yaw, y1 = giro(yaw, y), a0 = alt, f0 = fov, D = 760; segni = []; vy = va = 0; let ok!: () => void; const p = new Promise<void>((q) => (ok = q));
      anim = { t0: performance.now(), d: calm ? 1 : D * 12, f: (w) => { const u = w * 12, e = calm ? 1 : Math.min(1, u); const z = dolce(e); yaw = y0 + (y1 - y0) * z; alt = a0 * (1 - z); fov = f0 * (1 - .34 * e * e - (u > 1 ? .16 * (1 - Math.exp(-(u - 1) * .9)) : 0)); if (u >= 1 || calm) ok(); } }; return p; },
    // arriva: la stanza di prima continua a venire incontro mentre sfuma, quella nuova si apre nello stesso verso
    arriva(t: WebGLTexture, tb: WebGLTexture | null, y: number, f: number, s: Segno[]) {
      via(C); C = B !== vuota && notte > .5 ? B : A; if (C === B) via(A); else via(B); A = t; B = tb ?? vuota; misto = 0; fovC = fov; fovM = f; const y0 = yaw, y1 = giro(yaw, y), f0 = fov, f1 = Math.min(104, f + 18); fov = f1;
      return anima(1150, (w) => { misto = dolce(Math.min(1, w / .62)); fovC = f0 * (1 - .3 * Math.min(1, w / .62)); yaw = y0 + (y1 - y0) * dolce(w); fov = f1 + (f - f1) * arrivo(w); }).then(() => { via(C); C = vuota; misto = 1; segni = s; sporco = true; });
    },
    sera(t: WebGLTexture | null) { via(B); B = t ?? vuota; sporco = true; }, haSera: () => B !== vuota,
    // sguardo guidato da fuori (apertura che segue lo scorrimento)
    guarda(y: number, a: number, f: number) { yaw = y; alt = a + 4; fov = fovM = f; vy = va = 0; anim = null; sporco = true; },
    // come sopra, ma con la camera in piano e l'inquadratura decentrata: le verticali restano dritte. t = mezza altezza, h = spostamento
    inquadra(y: number, t: number, h: number) { yaw = y; alt = 0; dritto = { t, h }; vy = va = 0; anim = null; sporco = true; },
    mezza: (f: number) => Math.tan(vfov(f) * R / 2),
    notte(v: number) { notte = v; sporco = true; },
    ridisegna() { sporco = true; },
  };
}
