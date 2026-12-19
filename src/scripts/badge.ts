// Hanging lanyard badge: Verlet rope + rigid card, drag to pull, click a link area, click elsewhere to flip.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface BadgeData {
  name: string[];
  role: string;
  line: string;
  monogram: string;
  links: { label: string; href: string }[];
  metrics: { value: string; label: string }[];
  ribbon: string;
}

const W = 0.86;
const H = 1.36;
const ROPE_LEN = 1.45;
const SEGMENTS = 14;
const SEG = ROPE_LEN / SEGMENTS;
const GRAVITY = new THREE.Vector3(0, -9.8, 0);
const TEX_W = 1024;
const TEX_H = Math.round((TEX_W * H) / W);
const INK = '#0b1020';
const SOFT = '#475569';
const ACCENT = '#3442a0';

type Region = { x: number; y: number; w: number; h: number; href: string };

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function cardCanvas(paint: (ctx: CanvasRenderingContext2D) => void) {
  const c = document.createElement('canvas');
  c.width = TEX_W;
  c.height = TEX_H;
  const ctx = c.getContext('2d')!;
  roundRect(ctx, 0, 0, TEX_W, TEX_H, 56);
  ctx.save();
  ctx.clip();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, TEX_W, TEX_H);
  paint(ctx);
  ctx.restore();
  // Edge so a white card still reads against a white page.
  ctx.strokeStyle = '#c3c9db';
  ctx.lineWidth = 8;
  roundRect(ctx, 4, 4, TEX_W - 8, TEX_H - 8, 54);
  ctx.stroke();

  return c;
}

function header(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = ACCENT;
  ctx.fillRect(0, 0, TEX_W, 210);
  ctx.fillStyle = '#1f2766';
  roundRect(ctx, TEX_W / 2 - 110, 54, 220, 40, 20);
  ctx.fill();
}

function drawFront(d: BadgeData, regions: Region[]) {
  return cardCanvas((ctx) => {
    header(ctx);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#c7cdf5';
    ctx.font = '500 34px Inter, sans-serif';
    ctx.fillText('ENGINEERING', 72, 168);
    ctx.textAlign = 'right';
    ctx.fillText('PORTFOLIO', TEX_W - 72, 168);

    ctx.fillStyle = '#eef0fb';
    ctx.beginPath();
    ctx.arc(TEX_W / 2, 390, 130, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = ACCENT;
    ctx.textAlign = 'center';
    ctx.font = '700 120px "Space Grotesk", sans-serif';
    ctx.fillText(d.monogram, TEX_W / 2, 432);

    ctx.fillStyle = INK;
    ctx.font = '700 96px "Space Grotesk", sans-serif';
    d.name.forEach((n, i) => ctx.fillText(n, TEX_W / 2, 640 + i * 100));
    ctx.fillStyle = SOFT;
    ctx.font = '600 50px Inter, sans-serif';
    ctx.fillText(d.role, TEX_W / 2, 640 + d.name.length * 100 + 10);
    ctx.font = '500 42px Inter, sans-serif';
    ctx.fillText(d.line, TEX_W / 2, 640 + d.name.length * 100 + 70);

    const top = TEX_H - 110 - d.links.length * 124;
    d.links.forEach((l, i) => {
      const y = top + i * 124;
      const r = { x: 96, y, w: TEX_W - 192, h: 100, href: l.href };
      regions.push(r);
      ctx.fillStyle = i === 0 ? ACCENT : '#ffffff';
      ctx.strokeStyle = '#c9d0ef';
      ctx.lineWidth = 3;
      roundRect(ctx, r.x, r.y, r.w, r.h, 22);
      ctx.fill();
      if (i !== 0) {
        ctx.stroke();
      }
      ctx.fillStyle = i === 0 ? '#ffffff' : ACCENT;
      ctx.font = '700 46px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(l.label, r.x + 40, r.y + 66);
      // Arrow drawn as a path: a font glyph may be missing.
      const ax = r.x + r.w - 60;
      const ay = r.y + 50;
      ctx.strokeStyle = ctx.fillStyle;
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(ax - 14, ay + 14);
      ctx.lineTo(ax + 14, ay - 14);
      ctx.moveTo(ax - 6, ay - 14);
      ctx.lineTo(ax + 14, ay - 14);
      ctx.lineTo(ax + 14, ay + 6);
      ctx.stroke();
    });
  });
}

function drawBack(d: BadgeData) {
  return cardCanvas((ctx) => {
    header(ctx);
    ctx.textAlign = 'center';
    ctx.fillStyle = INK;
    ctx.font = '600 70px "Space Grotesk", sans-serif';
    ctx.fillText('Top results', TEX_W / 2, 330);
    d.metrics.forEach((m, i) => {
      const y = 400 + i * 300;
      const warm = i % 2 === 0;
      ctx.fillStyle = warm ? '#fff4e5' : '#eef0fb';
      roundRect(ctx, 96, y, TEX_W - 192, 260, 28);
      ctx.fill();
      ctx.fillStyle = warm ? '#8a4b00' : '#26307a';
      ctx.font = '600 96px "Space Grotesk", sans-serif';
      ctx.fillText(m.value, TEX_W / 2, y + 125);
      ctx.fillStyle = warm ? '#5b4630' : '#3b4370';
      ctx.font = '500 40px Inter, sans-serif';
      ctx.fillText(m.label, TEX_W / 2, y + 200);
    });
    ctx.fillStyle = SOFT;
    ctx.font = '500 38px Inter, sans-serif';
    ctx.fillText('Tap to turn back · case studies below', TEX_W / 2, TEX_H - 90);
  });
}

function ribbonTexture(text: string) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 96;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#1f2766';
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.fillStyle = '#c7cdf5';
  ctx.font = '600 44px "Space Grotesk", sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 24, 50);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;

  return t;
}

export async function mountBadge(host: HTMLElement, d: BadgeData) {
  await Promise.all([
    document.fonts.load('600 92px "Space Grotesk"'),
    document.fonts.load('500 44px Inter'),
    document.fonts.load('600 44px Inter'),
  ]).catch(() => undefined);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  const canvas = renderer.domElement;
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', `ID badge: ${d.name.join(' ')}, ${d.role}`);
  canvas.className = 'badge-canvas';
  host.appendChild(canvas);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.35;
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0, 6.2);
  const key = new THREE.DirectionalLight('#ffffff', 0.9);
  key.position.set(2, 3, 4);
  scene.add(key, new THREE.HemisphereLight('#ffffff', '#c7cdf5', 0.35));

  // Card: thin rounded body plus printed front and back.
  const shape = new THREE.Shape();
  shape.moveTo(-W / 2 + 0.06, -H / 2);
  const r = 0.06;
  shape.lineTo(W / 2 - r, -H / 2);
  shape.quadraticCurveTo(W / 2, -H / 2, W / 2, -H / 2 + r);
  shape.lineTo(W / 2, H / 2 - r);
  shape.quadraticCurveTo(W / 2, H / 2, W / 2 - r, H / 2);
  shape.lineTo(-W / 2 + r, H / 2);
  shape.quadraticCurveTo(-W / 2, H / 2, -W / 2, H / 2 - r);
  shape.lineTo(-W / 2, -H / 2 + r);
  shape.quadraticCurveTo(-W / 2, -H / 2, -W / 2 + r, -H / 2);
  const DEPTH = 0.018;
  const bodyGeo = new THREE.ExtrudeGeometry(shape, { depth: DEPTH, bevelEnabled: false, curveSegments: 6 });
  bodyGeo.translate(0, 0, -DEPTH / 2);
  const body = new THREE.Mesh(
    bodyGeo,
    new THREE.MeshPhysicalMaterial({ color: '#f4f5fb', roughness: 0.45, clearcoat: 0.6 }),
  );
  const regions: Region[] = [];
  const faceMat = (c: HTMLCanvasElement) => {
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;

    // Emissive copy of the print keeps it crisp under any light; clearcoat gives the plastic sheen.
    return new THREE.MeshPhysicalMaterial({
      map: t,
      emissive: '#ffffff',
      emissiveMap: t,
      emissiveIntensity: 0.3,
      transparent: true,
      alphaTest: 0.5,
      roughness: 0.4,
      clearcoat: 0.5,
      clearcoatRoughness: 0.2,
    });
  };
  const front = new THREE.Mesh(new THREE.PlaneGeometry(W, H), faceMat(drawFront(d, regions)));
  front.position.z = DEPTH / 2 + 0.0015;
  const back = new THREE.Mesh(new THREE.PlaneGeometry(W, H), faceMat(drawBack(d)));
  back.position.z = -DEPTH / 2 - 0.0015;
  back.rotation.y = Math.PI;
  const metal = new THREE.MeshStandardMaterial({ color: '#8b93a7', metalness: 0.85, roughness: 0.3 });
  const clip = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 0.05), metal);
  clip.position.y = H / 2 + 0.02;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.012, 12, 32), metal);
  ring.position.y = H / 2 + 0.1;
  const inner = new THREE.Group();
  inner.add(body, front, back, clip, ring);
  inner.position.y = -H / 2 - 0.13; // hang the card below the ring
  const card = new THREE.Group();
  card.add(inner);
  scene.add(card);

  // Ribbon strip rebuilt along the rope every frame.
  const STRIP = 80;
  const ribbonGeo = new THREE.BufferGeometry();
  const rPos = new Float32Array((STRIP + 1) * 2 * 3);
  const rUv = new Float32Array((STRIP + 1) * 2 * 2);
  const idx: number[] = [];
  for (let i = 0; i < STRIP; i++) {
    const a = i * 2;
    idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  ribbonGeo.setIndex(idx);
  ribbonGeo.setAttribute('position', new THREE.BufferAttribute(rPos, 3));
  ribbonGeo.setAttribute('uv', new THREE.BufferAttribute(rUv, 2));
  const ribbon = new THREE.Mesh(
    ribbonGeo,
    new THREE.MeshStandardMaterial({ map: ribbonTexture(d.ribbon), side: THREE.DoubleSide, roughness: 0.8 }),
  );
  scene.add(ribbon);

  // Physics state: rope particles, last one is the ring; plus a card-bottom particle.
  const anchor = new THREE.Vector3(0, 2.25, 0);
  const pts = Array.from({ length: SEGMENTS + 1 }, (_, i) => anchor.clone().add(new THREE.Vector3(0.02 * i, -SEG * i, 0)));
  const prev = pts.map((p) => p.clone());
  const bottom = pts[SEGMENTS].clone().add(new THREE.Vector3(0, -(H + 0.13), 0));
  const bottomPrev = bottom.clone();
  let twist = 0;
  let twistVel = 0;
  let flipped = false;
  let grabbed = false;
  const grabTarget = new THREE.Vector3();
  const grabOffset = new THREE.Vector3();

  const integrate = (p: THREE.Vector3, q: THREE.Vector3, dt: number) => {
    const vx = (p.x - q.x) * 0.985;
    const vy = (p.y - q.y) * 0.985;
    const vz = (p.z - q.z) * 0.96;
    q.copy(p);
    p.x += vx + GRAVITY.x * dt * dt;
    p.y += vy + GRAVITY.y * dt * dt;
    p.z += vz - p.z * 0.02;
  };
  const tmp = new THREE.Vector3();
  const constrain = (a: THREE.Vector3, b: THREE.Vector3, len: number, wa: number, wb: number) => {
    tmp.subVectors(b, a);
    const dist = tmp.length() || 1e-6;
    const diff = (dist - len) / dist;
    a.addScaledVector(tmp, diff * wa);
    b.addScaledVector(tmp, -diff * wb);
  };
  const ringIndex = SEGMENTS;
  const CARD_LEN = H + 0.13;

  function step(dt: number) {
    for (let i = 1; i <= SEGMENTS; i++) {
      if (!(grabbed && i === ringIndex)) {
        integrate(pts[i], prev[i], dt);
      }
    }
    integrate(bottom, bottomPrev, dt);
    if (grabbed) {
      const ring0 = pts[ringIndex];
      prev[ringIndex].copy(ring0);
      ring0.lerp(grabTarget, 0.5);
    }
    for (let k = 0; k < 18; k++) {
      pts[0].copy(anchor);
      for (let i = 0; i < SEGMENTS; i++) {
        const wa = i === 0 ? 0 : 0.5;
        const wb = grabbed && i + 1 === ringIndex ? 0 : i === 0 ? 1 : 0.5;
        constrain(pts[i], pts[i + 1], SEG, wa, wb);
      }
      constrain(pts[ringIndex], bottom, CARD_LEN, grabbed ? 0 : 0.5, grabbed ? 1 : 0.5);
    }
    // Twist: spring towards the shown side, damped.
    const target = flipped ? Math.PI : 0;
    twistVel += (-(twist - target) * 18 - twistVel * 3.2) * dt;
    twist += twistVel * dt;
  }

  const up = new THREE.Vector3();
  const right = new THREE.Vector3();
  const fwd = new THREE.Vector3();
  const basis = new THREE.Matrix4();
  const twistQ = new THREE.Quaternion();
  function place() {
    const ring0 = pts[ringIndex];
    up.subVectors(ring0, bottom).normalize();
    right.crossVectors(up, new THREE.Vector3(0, 0, 1)).normalize();
    fwd.crossVectors(right, up).normalize();
    basis.makeBasis(right, up, fwd);
    card.quaternion.setFromRotationMatrix(basis);
    twistQ.setFromAxisAngle(new THREE.Vector3(0, 1, 0), twist);
    card.quaternion.multiply(twistQ);
    card.position.copy(ring0);

    const curve = new THREE.CatmullRomCurve3([...pts.slice(0, ringIndex), ring0.clone().addScaledVector(up, -0.02)]);
    const lenTotal = ROPE_LEN;
    const camPos = camera.position;
    for (let i = 0; i <= STRIP; i++) {
      const t = i / STRIP;
      const p = curve.getPoint(t);
      const tan = curve.getTangent(t);
      const view = tmp.subVectors(camPos, p).normalize();
      const side = new THREE.Vector3().crossVectors(tan, view).normalize().multiplyScalar(0.045);
      rPos.set([p.x - side.x, p.y - side.y, p.z - side.z, p.x + side.x, p.y + side.y, p.z + side.z], i * 6);
      const u = (t * lenTotal) / 0.9;
      rUv.set([u, 0, u, 1], i * 4);
    }
    ribbonGeo.attributes.position.needsUpdate = true;
    ribbonGeo.attributes.uv.needsUpdate = true;
    ribbonGeo.computeVertexNormals();
    ribbonGeo.computeBoundingSphere();
  }

  // Pointer handling.
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  let down: { x: number; y: number; t: number } | null = null;
  let lastX = 0;

  function hit(ev: { clientX: number; clientY: number }) {
    const rect = canvas.getBoundingClientRect();
    ndc.set(((ev.clientX - rect.left) / rect.width) * 2 - 1, -((ev.clientY - rect.top) / rect.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hits = ray.intersectObjects([front, back, body], false);

    return hits[0];
  }
  function linkAt(h: THREE.Intersection | undefined) {
    if (!h || h.object !== front || !h.uv) {
      return undefined;
    }
    const x = h.uv.x * TEX_W;
    const y = (1 - h.uv.y) * TEX_H;

    return regions.find((rg) => x >= rg.x && x <= rg.x + rg.w && y >= rg.y && y <= rg.y + rg.h);
  }
  function worldAt(ev: { clientX: number; clientY: number }, z: number, out: THREE.Vector3) {
    const rect = canvas.getBoundingClientRect();
    ndc.set(((ev.clientX - rect.left) / rect.width) * 2 - 1, -((ev.clientY - rect.top) / rect.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    plane.constant = -z;
    ray.ray.intersectPlane(plane, out);
  }

  canvas.addEventListener('pointerdown', (ev) => {
    const h = hit(ev);
    if (!h) {
      return;
    }
    canvas.setPointerCapture(ev.pointerId);
    down = { x: ev.clientX, y: ev.clientY, t: performance.now() };
    lastX = ev.clientX;
    grabbed = true;
    grabOffset.subVectors(pts[ringIndex], h.point);
    grabTarget.copy(h.point).add(grabOffset);
    canvas.style.cursor = 'grabbing';
    wake();
  });
  canvas.addEventListener('pointermove', (ev) => {
    if (grabbed) {
      const p = new THREE.Vector3();
      worldAt(ev, pts[ringIndex].z - grabOffset.z, p);
      grabTarget.copy(p).add(grabOffset);
      twistVel = THREE.MathUtils.clamp(twistVel + (ev.clientX - lastX) * 0.012, -5, 5);
      lastX = ev.clientX;
      wake();

      return;
    }
    const h = hit(ev);
    canvas.style.cursor = linkAt(h) ? 'pointer' : h ? 'grab' : 'default';
  });
  const release = (ev: PointerEvent) => {
    if (!grabbed) {
      return;
    }
    grabbed = false;
    canvas.style.cursor = 'grab';
    if (down && Math.hypot(ev.clientX - down.x, ev.clientY - down.y) < 6 && performance.now() - down.t < 350) {
      const link = flipped ? undefined : linkAt(hit(ev));
      if (link) {
        const a = document.createElement('a');
        a.href = link.href;
        a.target = '_blank';
        a.rel = 'noopener';
        a.click();
      } else {
        flipped = !flipped;
        twistVel += flipped ? 4 : -4;
      }
    }
    down = null;
    wake();
  };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);
  // Block page scroll only when a finger lands on the card.
  canvas.addEventListener(
    'touchstart',
    (ev) => {
      const t = ev.touches[0];
      if (t && hit(t)) {
        ev.preventDefault();
      }
    },
    { passive: false },
  );

  // Render loop: runs while visible and not at rest.
  let raf = 0;
  let visible = true;
  let idleFrames = 0;
  let last = performance.now();
  function frame(now: number) {
    raf = 0;
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    const before = pts[ringIndex].clone();
    step(dt / 2);
    step(dt / 2);
    place();
    renderer.render(scene, camera);
    const moving = before.distanceTo(pts[ringIndex]) > 1e-5 || Math.abs(twistVel) > 1e-3 || grabbed;
    idleFrames = moving ? 0 : idleFrames + 1;
    if (visible && idleFrames < 30) {
      raf = requestAnimationFrame(frame);
    }
  }
  function wake() {
    idleFrames = 0;
    if (!raf && visible) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  }
  const resize = () => {
    const { width, height } = host.getBoundingClientRect();
    renderer.setSize(width, height, false);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    camera.aspect = width / Math.max(height, 1);
    camera.position.z = width < 520 ? 5.2 : 4.4;
    camera.updateProjectionMatrix();
    wake();
  };
  new ResizeObserver(resize).observe(host);
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    wake();
  }).observe(host);
  resize();
  // A small push so the badge swings in on load.
  prev[ringIndex].x -= 0.018;
  twistVel = 1.6;
  wake();
}
