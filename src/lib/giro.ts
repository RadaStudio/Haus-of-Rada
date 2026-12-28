// Visore a 360° senza librerie: uno shader a tutto schermo che guarda dentro il panorama.
// Miscela giorno e sera, passa da una stanza all'altra e posiziona i pulsanti sulle porte e sugli oggetti.
const VS = '#version 300 es\nin vec2 p;out vec2 q;void main(){q=p;gl_Position=vec4(p,0.,1.);}';
const FS = `#version 300 es
precision highp float;in vec2 q;out vec4 o;uniform sampler2D a,b,c;uniform float n,m,t,r,y,x;
void main(){vec3 d=normalize(vec3(q.x*t*r,q.y*t,1.));float s=sin(x),k=cos(x);d=vec3(d.x,d.y*k+d.z*s,d.z*k-d.y*s);
float s2=sin(y),k2=cos(y);d=vec3(d.x*k2+d.z*s2,d.y,d.z*k2-d.x*s2);
vec2 u=vec2(.5+atan(d.x,d.z)/6.2831853,.5-asin(clamp(d.y,-1.,1.))/3.1415927);
vec3 g=texture(a,u).rgb;if(n>0.)g=mix(g,texture(b,u).rgb,n);if(m<1.)g=mix(texture(c,u).rgb,g,m);o=vec4(g,1.);}`;
const R = Math.PI / 180;
export type Segno = { el: HTMLElement; yaw: number; alt: number };

export function creaGiro(cv: HTMLCanvasElement, onVista: (yaw: number) => void) {
  const gl = cv.getContext('webgl2', { antialias: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const sh = (t: number, s: string) => { const h = gl.createShader(t)!; gl.shaderSource(h, s); gl.compileShader(h); return h; };
  const pr = gl.createProgram()!; gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const lp = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
  const U = Object.fromEntries('abcnmtryx'.split('').map((k) => [k, gl.getUniformLocation(pr, k)]));
  gl.uniform1i(U.a, 0); gl.uniform1i(U.b, 1); gl.uniform1i(U.c, 2);
  const MAX = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number;
  const vuota = gl.createTexture()!; gl.bindTexture(gl.TEXTURE_2D, vuota); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([28, 24, 18]));
  let A = vuota, B = vuota, C = vuota, notte = 0, misto = 1, yaw = 0, alt = 0, fov = 78, vy = 0, va = 0, attivo = false, sporco = true;
  let segni: Segno[] = [], anim: null | { t0: number; d: number; f: (e: number) => void; fine?: () => void } = null;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const max = Math.min(devicePixelRatio || 1, 2);

  async function carica(url: string) {
    const r = await fetch(url); if (!r.ok) throw new Error(url);
    let im = await createImageBitmap(await r.blob());
    if (im.width > MAX) { const p = im; im = await createImageBitmap(p, { resizeWidth: MAX, resizeHeight: MAX / 2 }); p.close(); }
    const t = gl!.createTexture()!; gl!.activeTexture(gl!.TEXTURE3); gl!.bindTexture(gl!.TEXTURE_2D, t);
    gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGB, gl!.RGB, gl!.UNSIGNED_BYTE, im); im.close();
    for (const [k, v] of [[gl!.TEXTURE_MIN_FILTER, gl!.LINEAR], [gl!.TEXTURE_MAG_FILTER, gl!.LINEAR], [gl!.TEXTURE_WRAP_S, gl!.REPEAT], [gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE]] as const) gl!.texParameteri(gl!.TEXTURE_2D, k, v);
    return t;
  }
  const via = (t: WebGLTexture) => { if (t !== vuota) gl.deleteTexture(t); };
  const giro = (da: number, a: number) => da + ((((a - da) % 360) + 540) % 360) - 180;
  const anima = (d: number, f: (e: number) => void) => new Promise<void>((ok) => { anim = { t0: performance.now(), d: calm ? 1 : d, f, fine: ok }; });
  const vfov = () => { const r = cv.clientWidth / Math.max(1, cv.clientHeight); return r < 1 ? Math.min(100, 2 * Math.atan(Math.tan(fov * R / 2) / Math.max(r, .62) * .74) / R) : 2 * Math.atan(Math.tan(fov * R / 2) * .72) / R; };

  function disegna(now: number) {
    if (!attivo) return;
    requestAnimationFrame(disegna);
    if (anim) { const w = Math.min(1, (now - anim.t0) / anim.d); anim.f(1 - Math.pow(1 - w, 3)); sporco = true; if (w >= 1) { const x = anim; anim = null; x.fine?.(); } }
    if (!presa && (Math.abs(vy) > .01 || Math.abs(va) > .01)) { yaw += vy; alt = Math.max(-75, Math.min(75, alt + va)); vy *= .93; va *= .9; sporco = true; }
    const w = Math.round(cv.clientWidth * max), h = Math.round(cv.clientHeight * max);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; sporco = true; }
    if (!sporco || !w) return; sporco = false;
    gl!.viewport(0, 0, w, h);
    [A, B, C].forEach((t, i) => { gl!.activeTexture(gl!.TEXTURE0 + i); gl!.bindTexture(gl!.TEXTURE_2D, t); });
    const t = Math.tan(vfov() * R / 2), r = w / h;
    gl!.uniform1f(U.n, B === vuota ? 0 : notte); gl!.uniform1f(U.m, misto); gl!.uniform1f(U.t, t); gl!.uniform1f(U.r, r); gl!.uniform1f(U.y, yaw * R); gl!.uniform1f(U.x, alt * R);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
    for (const s of segni) {
      const a = (s.yaw - yaw) * R, e = s.alt * R, X = Math.sin(a) * Math.cos(e), Y0 = Math.sin(e), Z0 = Math.cos(a) * Math.cos(e), p = alt * R;
      const Z = Z0 * Math.cos(p) + Y0 * Math.sin(p), Y = Y0 * Math.cos(p) - Z0 * Math.sin(p), px = X / Z / t / r, py = Y / Z / t, ok = Z > .05 && Math.abs(px) < 1.05 && Math.abs(py) < 1.05;
      s.el.classList.toggle('fuori', !ok); if (ok) s.el.style.transform = `translate(${(px * .5 + .5) * cv.clientWidth}px,${(.5 - py * .5) * cv.clientHeight}px) translate(-50%,-50%)`;
    }
    onVista(yaw);
  }
  // trascinamento, pizzico, rotella, frecce
  let presa: null | { x: number; y: number } = null; const dita = new Map<number, [number, number]>(); let pizz = 0;
  cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); dita.set(e.pointerId, [e.clientX, e.clientY]); presa = { x: e.clientX, y: e.clientY }; vy = va = 0; pizz = 0; });
  cv.addEventListener('pointermove', (e) => {
    if (!dita.has(e.pointerId)) return; dita.set(e.pointerId, [e.clientX, e.clientY]); sporco = true;
    if (dita.size === 2) { const [a, b] = [...dita.values()], q = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pizz) fov = Math.max(38, Math.min(100, fov * pizz / q)); pizz = q; return; }
    if (!presa) return; const k = vfov() / cv.clientHeight; vy = -(e.clientX - presa.x) * k; va = (e.clientY - presa.y) * k; yaw += vy; alt = Math.max(-75, Math.min(75, alt + va)); presa = { x: e.clientX, y: e.clientY };
  });
  const su = (e: PointerEvent) => { dita.delete(e.pointerId); pizz = 0; const r = [...dita.values()][0]; presa = r ? { x: r[0], y: r[1] } : null; if (calm) vy = va = 0; };
  cv.addEventListener('pointerup', su); cv.addEventListener('pointercancel', su);
  cv.addEventListener('wheel', (e) => { e.preventDefault(); fov = Math.max(38, Math.min(100, fov + e.deltaY * .04)); sporco = true; }, { passive: false });
  cv.addEventListener('keydown', (e) => { const m = ({ ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, 8], ArrowDown: [0, -8] } as Record<string, number[]>)[e.key]; if (!m) return; e.preventDefault(); const y0 = yaw, a0 = alt; anima(250, (w) => { yaw = y0 + m[0] * w; alt = Math.max(-75, Math.min(75, a0 + m[1] * w)); }); });

  return {
    carica, via,
    avvia() { if (!attivo) { attivo = true; sporco = true; requestAnimationFrame(disegna); } }, ferma() { attivo = false; },
    // entra direttamente in una stanza
    entra(t: WebGLTexture, tb: WebGLTexture | null, y: number, f: number, s: Segno[]) { via(A); via(B); A = t; B = tb ?? vuota; misto = 1; yaw = y; alt = -4; fov = f; segni = s; vy = va = 0; sporco = true; const f0 = f + 14; return anima(900, (e) => { fov = f0 + (f - f0) * e; }); },
    // cammina: gira verso la porta, avanza, e nella dissolvenza arriva nella stanza dopo
    versoPorta(y: number) { const y0 = yaw, y1 = giro(yaw, y), a0 = alt, f0 = fov; segni = []; vy = va = 0; return anima(650, (e) => { yaw = y0 + (y1 - y0) * e; alt = a0 * (1 - e) - 4 * e; fov = f0 * (1 - .36 * e); }); },
    arriva(t: WebGLTexture, tb: WebGLTexture | null, y: number, f: number, s: Segno[]) {
      via(C); C = B !== vuota && notte > .5 ? B : A; if (C === B) via(A); else via(B); A = t; B = tb ?? vuota; misto = 0; const y0 = yaw, y1 = giro(yaw, y), f0 = fov;
      return anima(800, (e) => { misto = e; yaw = y0 + (y1 - y0) * e; fov = f0 + (f - f0) * e; }).then(() => { via(C); C = vuota; misto = 1; segni = s; sporco = true; });
    },
    sera(t: WebGLTexture | null) { via(B); B = t ?? vuota; sporco = true; }, haSera: () => B !== vuota,
    // sguardo guidato da fuori (apertura che segue lo scorrimento)
    guarda(y: number, a: number, f: number) { yaw = y; alt = a; fov = f; vy = va = 0; anim = null; sporco = true; },
    notte(v: number) { notte = v; sporco = true; },
    ridisegna() { sporco = true; },
  };
}
