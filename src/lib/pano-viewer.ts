// Visore 360° leggero: sfera texturizzata, trascina per guardarsi intorno, rotella/pizzico per lo zoom,
// punti per passare alle stanze vicine (yaw/pitch in gradi; yaw 0 = nord, positivo verso est).
import * as THREE from 'three';

export type Link = { label: string; yaw: number; pitch: number; go: () => void };

export function createViewer(host: HTMLElement, opts: { onView?: (yaw: number) => void; spin?: number } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);
  renderer.domElement.className = 'pv-canvas';
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, 1, 1, 1100);
  const geo = new THREE.SphereGeometry(500, 96, 48); geo.scale(-1, 1, 1);
  const mats = [0, 1].map(() => new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
  const meshes = mats.map((m) => { const s = new THREE.Mesh(geo, m); scene.add(s); return s; });
  let front = 0, yaw = 0, pitch = 0, fov = 75, idle = 0, fade = 1, alive = true;
  const markers = document.createElement('div'); markers.className = 'pv-marks'; host.appendChild(markers);
  let links: { el: HTMLElement; v: THREE.Vector3 }[] = [];
  const loader = new THREE.TextureLoader();

  const dir = (yw: number, pt: number) => {
    const y = THREE.MathUtils.degToRad(yw), p = THREE.MathUtils.degToRad(pt);
    // con la sfera specchiata il centro dell'immagine (nord) cade su -X, l'est su -Z
    return new THREE.Vector3(-Math.cos(y) * Math.cos(p), Math.sin(p), -Math.sin(y) * Math.cos(p));
  };
  const size = () => {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  new ResizeObserver(size).observe(host); size();

  // trascinamento
  let drag: { x: number; y: number; yaw: number; pitch: number } | null = null;
  const el = renderer.domElement;
  el.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY, yaw, pitch }; el.setPointerCapture(e.pointerId); idle = -1e9; });
  el.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const k = fov / host.clientHeight;
    yaw = drag.yaw - (e.clientX - drag.x) * k; pitch = Math.max(-80, Math.min(80, drag.pitch + (e.clientY - drag.y) * k));
  });
  const up = () => { drag = null; idle = 0; };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('wheel', (e) => { e.preventDefault(); fov = Math.max(40, Math.min(90, fov + e.deltaY * 0.04)); }, { passive: false });
  let pinch = 0;
  el.addEventListener('touchmove', (e) => {
    if (e.touches.length !== 2) return;
    const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
    if (pinch) fov = Math.max(40, Math.min(90, fov * (pinch / d))); pinch = d;
  }, { passive: true });
  el.addEventListener('touchend', () => (pinch = 0));

  let last = performance.now();
  const tick = (now: number) => {
    if (!alive) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    idle += dt; if (idle > 4) yaw += dt * (opts.spin ?? 2.2);  // dopo qualche secondo ruota piano da sola
    if (opts.onView) opts.onView(((yaw % 360) + 360) % 360);
    if (fade < 1) { fade = Math.min(1, fade + dt / 0.9); mats[front].opacity = fade; mats[1 - front].opacity = 1 - fade; }
    camera.fov += (fov - camera.fov) * 0.15; camera.updateProjectionMatrix();
    camera.lookAt(dir(yaw, pitch));
    renderer.render(scene, camera);
    const w = host.clientWidth, h = host.clientHeight;
    for (const l of links) {
      const p = l.v.clone().project(camera);
      const vis = p.z < 1 && Math.abs(p.x) < 1.1 && Math.abs(p.y) < 1.1;
      l.el.style.opacity = vis ? '1' : '0'; l.el.style.pointerEvents = vis ? 'auto' : 'none';
      l.el.style.transform = `translate(${(p.x * 0.5 + 0.5) * w}px, ${(-p.y * 0.5 + 0.5) * h}px) translate(-50%, -50%)`;
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  return {
    load(url: string, startYaw: number, nextLinks: Link[]) {
      return new Promise<void>((res) => {
        loader.load(url, (t) => {
          t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy();
          front = 1 - front; mats[front].map?.dispose(); mats[front].map = t; mats[front].needsUpdate = true;
          meshes[front].renderOrder = 1; meshes[1 - front].renderOrder = 0;
          fade = 0; yaw = startYaw; pitch = 0; idle = 0;
          markers.innerHTML = '';
          links = nextLinks.map((l) => {
            const b = document.createElement('button'); b.type = 'button'; b.className = 'pv-link';
            b.innerHTML = `<i></i><span>${l.label}</span>`; b.addEventListener('click', l.go); markers.appendChild(b);
            return { el: b, v: dir(l.yaw, l.pitch).multiplyScalar(400) };
          });
          res();
        });
      });
    },
    swap(url: string) {
      return new Promise<void>((res) => {
        loader.load(url, (t) => {
          t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy();
          front = 1 - front; mats[front].map?.dispose(); mats[front].map = t; mats[front].needsUpdate = true;
          meshes[front].renderOrder = 1; meshes[1 - front].renderOrder = 0; fade = 0; res();
        });
      });
    },
    dispose() { alive = false; renderer.dispose(); geo.dispose(); mats.forEach((m) => { m.map?.dispose(); m.dispose(); }); host.innerHTML = ''; },
  };
}
