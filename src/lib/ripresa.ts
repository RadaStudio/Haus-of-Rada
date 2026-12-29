// La camminata disegnata sulla scheda grafica: tra un fotogramma e il successivo l'immagine si sposta seguendo
// il movimento reale della camera (calcolato prima e salvato in moto_*.webp), quindi non ci sono scatti.
const VS = '#version 300 es\nin vec2 p;out vec2 q;void main(){q=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
const FS = `#version 300 es
precision highp float;in vec2 q;out vec4 o;uniform sampler2D a,b,m,f;uniform vec2 cv,cf,dim,cel,gr,ta;uniform float t,al,mx;uniform bool mv;
vec2 cop(vec2 s){return (q-.5)*s+.5;}
void main(){vec2 u=cop(cv);vec3 c;
if(mv&&t>0.){vec2 g=(ta+clamp(u*cel,vec2(.5),cel-.5)/cel)/gr;vec2 d=(texture(m,g).rg*255.-128.)/127.*mx/dim;
vec3 x=texture(a,u-t*d).rgb,y=texture(b,u+(1.-t)*d).rgb;float k=clamp(length(x-y)*2.5,0.,1.);c=mix(x,y,mix(t,smoothstep(.25,.75,t),k));}
else c=texture(a,u).rgb;
if(al>0.)c=mix(c,texture(f,cop(cf)).rgb,al);o=vec4(c,1.);}`;

export type Moto = { colonne: number; righe: number; cella: [number, number]; dim: [number, number]; max: number[] };

export function creaRipresa(cv: HTMLCanvasElement) {
  const gl = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' }); if (!gl) return null;
  const sh = (t: number, s: string) => { const h = gl.createShader(t)!; gl.shaderSource(h, s); gl.compileShader(h); return h; };
  const pr = gl.createProgram()!; gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null; gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const lp = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
  const U = Object.fromEntries(['a', 'b', 'm', 'f', 'cv', 'cf', 'dim', 'cel', 'gr', 'ta', 't', 'al', 'mx', 'mv'].map((k) => [k, gl.getUniformLocation(pr, k)]));
  ['a', 'b', 'm', 'f'].forEach((k, i) => gl.uniform1i(U[k], i));
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  type T = { t: WebGLTexture; w: number; h: number };
  const libere: T[] = [];   // le texture dei fotogrammi si riusano: niente memoria nuova mentre si scorre
  const nuova = (): T => { const t = gl.createTexture()!; gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, k, v); return { t, w: 0, h: 0 }; };
  const metti = (im: ImageBitmap | VideoFrame, x: T) => { const w = 'displayWidth' in im ? im.displayWidth : im.width, h = 'displayHeight' in im ? im.displayHeight : im.height; gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, x.t); if (x.w === w && x.h === h) gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, im); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); x.w = w; x.h = h; im.close(); return x; };
  const vuota = nuova(); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([28, 24, 18, 255])); vuota.w = vuota.h = 1;
  let moto: (Moto & { x: T }) | null = null;
  const lega = (i: number, x: T) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x.t); };
  const cop = (x: T): [number, number] => { const W = cv.width, H = cv.height, r = Math.max(W / x.w, H / x.h); return [W / (x.w * r), H / (x.h * r)]; };
  return {
    fotogramma: (im: ImageBitmap | VideoFrame) => metti(im, libere.pop() ?? nuova()), lascia: (x: T) => { libere.push(x); },
    piena: (im: ImageBitmap) => metti(im, nuova()),
    moto(im: ImageBitmap | null, d?: Moto) { if (moto) gl.deleteTexture(moto.x.t); moto = im && d ? { ...d, x: metti(im, nuova()) } : null; },
    // a = fotogramma i, b = il successivo (se c'è), t = quanto manca al successivo, f = immagine piena della tappa
    disegna(a: T, b: T | null, i: number, t: number, f: T | null, al: number) {
      gl.viewport(0, 0, cv.width, cv.height); lega(0, a); lega(1, b ?? a); lega(2, moto?.x ?? vuota); lega(3, f ?? vuota);
      const mv = !!(b && moto); gl.uniform1i(U.mv, mv ? 1 : 0); gl.uniform1f(U.t, t); gl.uniform1f(U.al, f ? al : 0); gl.uniform2fv(U.cv, cop(a)); if (f) gl.uniform2fv(U.cf, cop(f));
      if (mv) { const m = moto!; gl.uniform2fv(U.dim, m.dim); gl.uniform2fv(U.cel, m.cella); gl.uniform2f(U.gr, m.colonne, m.righe); gl.uniform2f(U.ta, i % m.colonne, Math.floor(i / m.colonne)); gl.uniform1f(U.mx, m.max[i]); }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
export type Ripresa = NonNullable<ReturnType<typeof creaRipresa>>;
