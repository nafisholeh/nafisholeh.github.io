// Lanyard ID badge hanging from a wall hook: Verlet rope + rigid card, soft studio light and a cast shadow.
// Drag to pull it, release to let it swing, tap to flip.
import * as THREE from 'three';
import { track } from './track';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface BadgeData {
  name: string[];
  role: string;
  line: string;
  monogram: string;
  qr: string[];
  qrLabel: string;
  ribbon: string;
  photo?: string;
}

const W = 0.86;
const H = 1.36;
// The strap hangs from a pivot above the top of the page, so the strap and its shadow both run off
// the top edge with no end in view, wherever the card is dragged.
const PIVOT_UP = 0.6;
const RING_UP = 0.124; // card's top edge to the ring it hangs from
const SEGMENTS = 20;
// Physics runs on its own clock, not once per drawn frame: otherwise the badge needs 5.7 s to come to rest
// on a 60 Hz screen and 3.2 s on a 120 Hz one.
const STEP = 1 / 240;
const TEX_W = 1024;
const TEX_H = Math.round((TEX_W * H) / W);
const ACCENT = '#a8452a';
const DEPTH = 0.024;

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

// Printed card face: off-white PVC with rounded corners (outside stays transparent).
function face(paint: (ctx: CanvasRenderingContext2D) => void) {
  const c = document.createElement('canvas');
  c.width = TEX_W;
  c.height = TEX_H;
  const ctx = c.getContext('2d')!;
  rr(ctx, 0, 0, TEX_W, TEX_H, 56);
  ctx.save();
  ctx.clip();
  ctx.fillStyle = '#faf7f0';
  ctx.fillRect(0, 0, TEX_W, TEX_H);
  paint(ctx);
  ctx.restore();

  return c;
}

// Front: large photo with a small mark, name, role pill, corner wave. The card hangs small on the page, so it carries
// only what can be read at that size; everything else stands next to it as text.
const SLATE = '#2e5b5f';
function slot(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = '#ddd6c9';
  rr(ctx, TEX_W / 2 - 90, 26, 180, 30, 15);
  ctx.fill();
}
function cornerWave(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = SLATE;
  ctx.beginPath();
  ctx.moveTo(468, TEX_H);
  ctx.bezierCurveTo(520, 1560, 600, 1548, 760, 1548);
  ctx.bezierCurveTo(880, 1548, 900, 1472, TEX_W, 1472);
  ctx.lineTo(TEX_W, TEX_H);
  ctx.closePath();
  ctx.fill();
}
function fitFont(ctx: CanvasRenderingContext2D, text: string, weight: string, size: number, family: string, maxW: number) {
  let px = size;
  ctx.font = `${weight} ${px}px ${family}`;
  while (ctx.measureText(text).width > maxW && px > 20) {
    px -= 2;
    ctx.font = `${weight} ${px}px ${family}`;
  }
}

function drawFront(d: BadgeData, photo?: HTMLImageElement) {
  return face((ctx) => {
    slot(ctx);

    // Photo area.
    const px = 70;
    const py = 84;
    const pw = TEX_W - 140;
    const ph = 850;
    ctx.save();
    rr(ctx, px, py, pw, ph, 56);
    ctx.clip();
    if (photo) {
      const scale = Math.max(pw / photo.width, ph / photo.height);
      const w = photo.width * scale;
      const h = photo.height * scale;
      ctx.drawImage(photo, px + (pw - w) / 2, py + (ph - h) * 0.6, w, h);
    } else {
      ctx.fillStyle = '#b9c6c2';
      ctx.fillRect(px, py, pw, ph);
      ctx.fillStyle = SLATE;
      ctx.textAlign = 'center';
      ctx.font = '700 300px "Schibsted Grotesk", sans-serif';
      ctx.fillText(d.monogram, TEX_W / 2, py + 530);
    }
    ctx.restore();

    // Mark on the photo's lower left corner, with a paper-coloured rim.
    ctx.beginPath();
    ctx.arc(168, py + ph - 26, 86, 0, Math.PI * 2);
    ctx.fillStyle = '#faf7f0';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(168, py + ph - 26, 70, 0, Math.PI * 2);
    ctx.fillStyle = SLATE;
    ctx.fill();
    ctx.fillStyle = '#faf7f0';
    ctx.textAlign = 'center';
    ctx.font = '700 84px "Schibsted Grotesk", sans-serif';
    ctx.fillText('N', 168, py + ph + 4);

    // Name and role.
    ctx.fillStyle = SLATE;
    d.name.forEach((part, i) => {
      fitFont(ctx, part, '700', 142, '"Schibsted Grotesk", sans-serif', TEX_W - 140);
      ctx.fillText(part, TEX_W / 2, 1106 + i * 134);
    });
    ctx.font = '700 62px "Schibsted Grotesk", sans-serif';
    const rw = ctx.measureText(d.role).width + 84;
    ctx.fillStyle = ACCENT;
    rr(ctx, TEX_W / 2 - rw / 2, 1302, rw, 104, 26);
    ctx.fill();
    ctx.fillStyle = '#faf7f0';
    ctx.fillText(d.role, TEX_W / 2, 1375);
    cornerWave(ctx);
    ctx.fillStyle = SLATE;
    ctx.font = '600 58px "Schibsted Grotesk", sans-serif';
    ctx.fillText(d.line, TEX_W / 2, 1478);
  });
}

function drawBack(d: BadgeData) {
  return face((ctx) => {
    ctx.fillStyle = '#faf7f0';
    ctx.fillRect(0, 0, TEX_W, TEX_H);
    slot(ctx);
    ctx.textAlign = 'center';
    ctx.fillStyle = SLATE;
    ctx.font = '700 68px "Schibsted Grotesk", sans-serif';
    ctx.fillText('Scan to connect', TEX_W / 2, 210);
    ctx.fillStyle = '#5d625b';
    ctx.font = '500 40px "Schibsted Grotesk", sans-serif';
    ctx.fillText('Point your phone camera here', TEX_W / 2, 275);

    // QR code with a white quiet zone, dark slate modules.
    const n = d.qr.length;
    const size = 660;
    const cell = Math.floor(size / (n + 8));
    const qs = cell * (n + 8);
    const qx = (TEX_W - qs) / 2;
    const qy = 340;
    ctx.fillStyle = '#faf7f0';
    rr(ctx, qx, qy, qs, qs, 28);
    ctx.fill();
    ctx.strokeStyle = '#dcd5c7';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = '#1f2320';
    d.qr.forEach((row, r) => {
      for (let c = 0; c < n; c++) {
        if (row[c] === '1') {
          ctx.fillRect(qx + (c + 4) * cell, qy + (r + 4) * cell, cell, cell);
        }
      }
    });

    ctx.fillStyle = SLATE;
    ctx.font = '600 40px "Schibsted Grotesk", sans-serif';
    ctx.fillText('LinkedIn', TEX_W / 2, qy + qs + 80);
    ctx.fillStyle = '#5d625b';
    ctx.font = '500 34px "Schibsted Grotesk", sans-serif';
    ctx.fillText(d.qrLabel, TEX_W / 2, qy + qs + 132);
    cornerWave(ctx);
  });
}

// Woven strap: fine threads plus printed text, repeats along the length.
function strapTexture(text: string) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 96;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#2a4a4d';
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.globalAlpha = 0.12;
  ctx.fillStyle = '#faf7f0';
  for (let y = 0; y < c.height; y += 4) {
    ctx.fillRect(0, y, c.width, 1);
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#1e3739';
  ctx.fillRect(0, 0, c.width, 6);
  ctx.fillRect(0, c.height - 6, c.width, 6);
  ctx.fillStyle = '#e9e1d2';
  ctx.font = '600 38px "Schibsted Grotesk", sans-serif';
  ctx.textBaseline = 'middle';
  // Short and repeated, so the little strap that shows always carries a whole name.
  for (let i = 0; i < 5; i++) {
    ctx.fillText(text, 24 + (i * c.width) / 5, 50);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;

  return t;
}

function roundedCard() {
  const s = new THREE.Shape();
  const r = 0.06;
  s.moveTo(-W / 2 + r, -H / 2);
  s.lineTo(W / 2 - r, -H / 2);
  s.quadraticCurveTo(W / 2, -H / 2, W / 2, -H / 2 + r);
  s.lineTo(W / 2, H / 2 - r);
  s.quadraticCurveTo(W / 2, H / 2, W / 2 - r, H / 2);
  s.lineTo(-W / 2 + r, H / 2);
  s.quadraticCurveTo(-W / 2, H / 2, -W / 2, H / 2 - r);
  s.lineTo(-W / 2, -H / 2 + r);
  s.quadraticCurveTo(-W / 2, -H / 2, -W / 2 + r, -H / 2);
  const g = new THREE.ExtrudeGeometry(s, { depth: DEPTH, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 2, curveSegments: 8 });
  g.translate(0, 0, -DEPTH / 2);

  return g;
}

export async function mountBadge(host: HTMLElement, d: BadgeData) {
  await Promise.all([
    document.fonts.load('700 88px "Schibsted Grotesk"'),
    document.fonts.load('600 46px "Schibsted Grotesk"'),
    document.fonts.load('500 40px "Schibsted Grotesk"'),
    document.fonts.load('400 44px "Schibsted Grotesk"'),
  ]).catch(() => undefined);

  // Phones and touch devices get a light path: no real-time shadow map, simpler materials,
  // a canvas that scrolls with the page instead of re-rendering on every scroll.
  const lite = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 960;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, lite ? 2 : 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = !lite;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const canvas = renderer.domElement;
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', `ID badge: ${d.name.join(' ')}, ${d.role}. Drag it, or tap it to flip.`);
  // Lies over the page and scrolls away with it; it never takes clicks itself (window listeners do).
  canvas.className = 'badge-overlay';

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.5;
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);

  // Soft key light from upper left casts the shadow onto the wall behind.
  const key = new THREE.DirectionalLight('#ffffff', 1.15);
  key.position.set(-1.6, 2.6, 4);
  key.castShadow = !lite;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.bias = -0.0004;
  const sc = key.shadow.camera;
  sc.left = -2;
  sc.right = 2;
  sc.top = 2;
  sc.bottom = -2;
  sc.near = 1;
  sc.far = 10;
  scene.add(key, key.target);
  // No depth write, so a card flipping edge-on is never hidden behind the wall.
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.16, depthWrite: false }));
  wall.position.z = -0.45;
  wall.receiveShadow = true;
  scene.add(wall);

  // Card.
  const pvc = lite
    ? new THREE.MeshStandardMaterial({ color: '#f6f2e9', roughness: 0.42 })
    : new THREE.MeshPhysicalMaterial({ color: '#f6f2e9', roughness: 0.42, clearcoat: 0.25 });
  const body = new THREE.Mesh(roundedCard(), pvc);
  const faceMat = (c: HTMLCanvasElement) => {
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;

    // Low specular: at this size the room's reflection would only wash the print out.
    return new THREE.MeshPhysicalMaterial({
      map: t,
      transparent: true,
      alphaTest: 0.5,
      roughness: 0.6,
      specularIntensity: 0.3,
      clearcoat: lite ? 0 : 0.08,
      clearcoatRoughness: 0.4,
    });
  };
  const photo = d.photo
    ? await new Promise<HTMLImageElement | undefined>((ok) => {
        const img = new Image();
        img.onload = () => ok(img);
        img.onerror = () => ok(undefined);
        img.src = d.photo!;
      })
    : undefined;
  const front = new THREE.Mesh(new THREE.PlaneGeometry(W, H), faceMat(drawFront(d, photo)));
  front.position.z = DEPTH / 2 + 0.0055;
  const back = new THREE.Mesh(new THREE.PlaneGeometry(W, H), faceMat(drawBack(d)));
  back.position.z = -DEPTH / 2 - 0.0055;
  back.rotation.y = Math.PI;
  const steel = new THREE.MeshStandardMaterial({ color: '#b9bec8', metalness: 1, roughness: 0.28 });
  // Hardware chain, top of card upwards: holder clip, metal tab with a hole, split ring threaded
  // through that hole, strap loop threaded through the ring, crimp that closes the strap end.
  const clip = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.09, 0.032), steel);
  clip.position.y = H / 2 - 0.015;
  const rivet = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.04, 16), steel);
  rivet.rotation.x = Math.PI / 2;
  rivet.position.y = H / 2 - 0.015;
  const tabShape = new THREE.Shape();
  tabShape.moveTo(-0.032, 0);
  tabShape.lineTo(0.032, 0);
  tabShape.lineTo(0.032, 0.07);
  tabShape.absarc(0, 0.07, 0.032, 0, Math.PI, false);
  tabShape.lineTo(-0.032, 0);
  const hole = new THREE.Path();
  hole.absarc(0, 0.07, 0.014, 0, Math.PI * 2, true);
  tabShape.holes.push(hole);
  const tabGeo = new THREE.ExtrudeGeometry(tabShape, { depth: 0.008, bevelEnabled: false, curveSegments: 16 });
  tabGeo.translate(0, 0, -0.004);
  const tab = new THREE.Mesh(tabGeo, steel);
  tab.position.y = H / 2 + 0.02;
  const HOLE_Y = H / 2 + 0.09;
  const R = 0.034;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(R, 0.0075, 12, 40), steel);
  ring.position.y = HOLE_Y + R; // its lowest point passes through the tab's hole
  ring.rotation.y = 1.15;
  const strapColor = new THREE.MeshStandardMaterial({ color: '#2a4a4d', roughness: 0.9 });
  // Strap-end hardware lives with the strap, not the card: it points wherever the strap points.
  // The split ring is the free pivot between the two, as on a real lanyard.
  const loop = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.009, 10, 28), strapColor);
  loop.position.y = R + 0.004; // wraps the ring where the strap pulls
  loop.rotation.y = Math.PI / 2;
  loop.scale.set(1, 1.25, 0.55);
  const crimp = new THREE.Mesh(new THREE.BoxGeometry(0.096, 0.05, 0.026), steel);
  crimp.position.y = R + 0.045;
  const CRIMP_TOP = R + 0.07;
  const strapEnd = new THREE.Group();
  strapEnd.add(loop, crimp);
  strapEnd.traverse((o) => {
    o.castShadow = !lite;
  });
  const inner = new THREE.Group();
  inner.add(body, front, back, clip, rivet, tab, ring);
  // The rope's last particle is the ring's centre: the pivot.
  inner.position.y = -ring.position.y;
  inner.traverse((o) => {
    o.castShadow = true;
  });
  const card = new THREE.Group();
  card.add(inner);
  scene.add(card, strapEnd);

  // Wall hook the strap hangs from.
  const hook = new THREE.Group();
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.02, 32), steel);
  plate.rotation.x = Math.PI / 2;
  plate.position.z = -0.44;
  const peg = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.46, 16), steel);
  peg.rotation.x = Math.PI / 2;
  peg.position.z = -0.22;
  hook.add(plate, peg);
  hook.traverse((o) => {
    o.castShadow = true;
  });
  hook.visible = false;
  scene.add(hook);

  // Strap: a flat ribbon rebuilt along the rope each frame.
  const STRIP = lite ? 64 : 112;
  const strapGeo = new THREE.BufferGeometry();
  const sPos = new Float32Array((STRIP + 1) * 2 * 3);
  const sUv = new Float32Array((STRIP + 1) * 2 * 2);
  const idx: number[] = [];
  for (let i = 0; i < STRIP; i++) {
    const a = i * 2;
    idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  strapGeo.setIndex(idx);
  strapGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
  strapGeo.setAttribute('uv', new THREE.BufferAttribute(sUv, 2));
  const strap = new THREE.Mesh(
    strapGeo,
    new THREE.MeshStandardMaterial({ map: strapTexture(d.ribbon), side: THREE.DoubleSide, roughness: 0.92 }),
  );
  strap.castShadow = true;
  scene.add(strap);

  // Physics: rope particles (last one is the ring) plus a card-bottom particle.
  // The strap behaves like a retractable badge reel: it pays out while pulled and winds back on release.
  // Strap length and gravity follow from where the card hangs on the page, see `resize`.
  let seg = 0.05;
  let gravity = -10;
  const anchor = new THREE.Vector3(0, 1.1, 0);
  const pts = Array.from({ length: SEGMENTS + 1 }, (_, i) => new THREE.Vector3(0, anchor.y - seg * i, 0));
  const prev = pts.map((p) => p.clone());
  const DROP = -inner.position.y; // pivot to card centre
  const CARD_LEN = DROP + H / 2; // pivot to card bottom
  const RING = SEGMENTS;
  const bottom = new THREE.Vector3(0, pts[RING].y - CARD_LEN, 0);
  const bottomPrev = bottom.clone();
  let segLen = seg;
  let twist = 0;
  let twistVel = 0;
  let flipped = false;
  let grabbed = false;
  const grabTarget = new THREE.Vector3();
  const grabOffset = new THREE.Vector3();
  const tmp = new THREE.Vector3();

  const integrate = (p: THREE.Vector3, q: THREE.Vector3, dt: number) => {
    // A little extra air drag only while the reel is still winding in after a long pull.
    const damp = !grabbed && segLen > seg * 1.2 ? 0.972 : 0.988;
    const vx = (p.x - q.x) * damp;
    const vy = (p.y - q.y) * damp;
    const vz = (p.z - q.z) * 0.95;
    q.copy(p);
    p.x += vx;
    p.y += vy + gravity * dt * dt;
    p.z += vz - p.z * 0.03;
  };
  const constrain = (a: THREE.Vector3, b: THREE.Vector3, len: number, wa: number, wb: number) => {
    tmp.subVectors(b, a);
    const dist = tmp.length() || 1e-6;
    const diff = (dist - len) / dist;
    a.addScaledVector(tmp, diff * wa);
    b.addScaledVector(tmp, -diff * wb);
  };

  function step(dt: number) {
    // Reel: pays out only past the strap's natural reach, winds back gently (no yank).
    if (grabbed) {
      const want = Math.max(seg, (anchor.distanceTo(grabTarget) / SEGMENTS) * 1.02);
      segLen += (want - segLen) * 0.5;
    } else if (segLen > seg) {
      segLen = Math.max(seg, segLen - (segLen - seg) * 0.02 - 0.0004);
    }
    for (let i = 1; i <= SEGMENTS; i++) {
      if (!(grabbed && i === RING)) {
        integrate(pts[i], prev[i], dt);
      }
    }
    integrate(bottom, bottomPrev, dt);
    if (grabbed) {
      prev[RING].copy(pts[RING]);
      pts[RING].lerp(grabTarget, 0.45);
    }
    for (let k = 0; k < 24; k++) {
      pts[0].copy(anchor);
      for (let i = 0; i < SEGMENTS; i++) {
        const wa = i === 0 ? 0 : 0.5;
        const wb = grabbed && i + 1 === RING ? 0 : i === 0 ? 1 : 0.5;
        constrain(pts[i], pts[i + 1], segLen, wa, wb);
      }
      constrain(pts[RING], bottom, CARD_LEN, grabbed ? 0 : 0.5, grabbed ? 1 : 0.5);
    }
    const target = flipped ? Math.PI : 0;
    twistVel += (-(twist - target) * 14 - twistVel * 3.6) * dt;
    twist += twistVel * dt;
  }

  const up = new THREE.Vector3();
  const right = new THREE.Vector3();
  const fwd = new THREE.Vector3();
  const zAxis = new THREE.Vector3(0, 0, 1);
  const yAxis = new THREE.Vector3(0, 1, 0);
  const basis = new THREE.Matrix4();
  const twistQ = new THREE.Quaternion();
  const side = new THREE.Vector3();
  const crimpTop = new THREE.Vector3();
  const strapDir = new THREE.Vector3();
  const strapPts = [...pts.slice(0, RING - 1), crimpTop];
  const curve = new THREE.CatmullRomCurve3(strapPts);
  const sp = new THREE.Vector3();
  const st = new THREE.Vector3();
  // Lite path: a pre-blurred shadow card that follows the badge, instead of a shadow map.
  const fake = (() => {
    if (!lite) {
      return undefined;
    }
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 360;
    const x = c.getContext('2d')!;
    x.filter = 'blur(18px)';
    x.fillStyle = 'rgba(15,23,42,1)';
    x.beginPath();
    x.roundRect(40, 40, 176, 280, 16);
    x.fill();
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(W * 1.45, H * 1.4),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, opacity: 0.2, depthWrite: false }),
    );
    m.position.z = -0.45;
    scene.add(m);

    return m;
  })();
  // Shadow box fitted every frame around the whole badge, from the pivot to the card bottom,
  // so no part of the strap's shadow is ever cut off, wherever the card is dragged.
  const LIGHT = new THREE.Vector3(-1.6, 2.6, 4);
  const lightDir = LIGHT.clone().normalize();
  const box = new THREE.Box3();
  const v = new THREE.Vector3();
  function fitShadow() {
    box.makeEmpty().expandByPoint(bottom);
    pts.forEach((q) => box.expandByPoint(q));
    box.getCenter(key.target.position);
    key.position.copy(key.target.position).add(LIGHT);
    let r = 0;
    for (const q of [bottom, ...pts]) {
      v.subVectors(q, key.target.position);
      r = Math.max(r, v.addScaledVector(lightDir, -v.dot(lightDir)).length());
    }
    r += 0.6; // card half-width plus soft edge
    const sc = key.shadow.camera;
    if (Math.abs(sc.right - r) > 0.02) {
      sc.left = -r;
      sc.right = r;
      sc.top = r;
      sc.bottom = -r;
      sc.near = Math.max(0.1, LIGHT.length() - r - 1);
      sc.far = LIGHT.length() + r + 1;
      sc.updateProjectionMatrix();
    }
  }
  function place() {
    const ring0 = pts[RING];
    up.subVectors(ring0, bottom).normalize();
    right.crossVectors(up, zAxis).normalize();
    fwd.crossVectors(right, up).normalize();
    basis.makeBasis(right, up, fwd);
    card.quaternion.setFromRotationMatrix(basis);
    twistQ.setFromAxisAngle(yAxis, twist);
    card.quaternion.multiply(twistQ);
    card.position.copy(ring0);
    if (fake) {
      fake.position.set(ring0.x - up.x * DROP + 0.16, ring0.y - up.y * DROP - 0.2, -0.45);
      fake.rotation.z = Math.atan2(-up.x, up.y);
      fake.scale.x = Math.max(0.15, Math.abs(Math.cos(twist)));
    }

    // The strap's last stretch bends into the crimp along the card's own axis, so at any angle
    // the fabric runs into the metal instead of ending beside it. Reused vectors: no allocation.
    fitShadow();
    // Strap end: aligned with the strap's own last stretch, pivoting freely at the ring.
    strapDir.subVectors(pts[RING - 2], ring0).normalize();
    crimpTop.copy(ring0).addScaledVector(strapDir, CRIMP_TOP);
    strapEnd.position.copy(ring0);
    strapEnd.quaternion.setFromUnitVectors(yAxis, strapDir);
    curve.points = strapPts;
    const len = segLen * SEGMENTS;
    for (let i = 0; i <= STRIP; i++) {
      const t = i / STRIP;
      const p = curve.getPoint(t, sp);
      const tan = curve.getTangent(t, st);
      side.crossVectors(tan, zAxis).normalize().multiplyScalar(0.04);
      sPos.set([p.x - side.x, p.y - side.y, p.z - side.z, p.x + side.x, p.y + side.y, p.z + side.z], i * 6);
      const u = (t * len) / 0.8;
      sUv.set([u, 0, u, 1], i * 4);
    }
    strapGeo.attributes.position.needsUpdate = true;
    strapGeo.attributes.uv.needsUpdate = true;
    strapGeo.computeVertexNormals();
    strapGeo.computeBoundingSphere();
  }

  // Pointer, on the window: only touches that land on the card are ours; everything else reaches the page.
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const plane = new THREE.Plane(zAxis.clone(), 0);
  let down: { x: number; y: number; t: number } | null = null;
  let lastX = 0;
  let swallowClick = false;
  const root = document.documentElement;
  const pick = (ev: { clientX: number; clientY: number }) => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
  };
  const hitCard = (ev: { clientX: number; clientY: number }) => {
    pick(ev);

    return ray.intersectObjects([front, back, body], false)[0];
  };

  let pull = 0;
  let leftWindow = false;
  window.addEventListener(
    'pointerdown',
    (ev) => {
      if (ev.button !== 0) {
        return;
      }
      const h = hitCard(ev);
      if (!h) {
        return;
      }
      ev.preventDefault();
      canvas.style.pointerEvents = 'auto';
      try {
        canvas.setPointerCapture(ev.pointerId);
      } catch {
        // capture is best effort
      }
      down = { x: ev.clientX, y: ev.clientY, t: performance.now() };
      pull = 0;
      leftWindow = false;
      lastX = ev.clientX;
      grabbed = true;
      grabOffset.subVectors(pts[RING], h.point);
      grabTarget.copy(pts[RING]);
      root.classList.add('badge-dragging');
      wake();
    },
    { capture: true },
  );
  window.addEventListener('pointermove', (ev) => {
    if (!grabbed) {
      if (ev.pointerType === 'mouse') {
        root.classList.toggle('badge-hover', !!hitCard(ev));
      }

      return;
    }
    pick(ev);
    plane.constant = -(pts[RING].z - grabOffset.z);
    if (ray.ray.intersectPlane(plane, tmp)) {
      grabTarget.copy(tmp).add(grabOffset);
      // No screen bounds: the card follows the pointer anywhere, even past the edge of the window.
      // A loose sanity limit only keeps the physics stable if the pointer flies far away.
      tmp.subVectors(grabTarget, anchor);
      if (tmp.length() > 14) {
        grabTarget.copy(anchor).addScaledVector(tmp.normalize(), 14);
      }
    }
    if (down) {
      pull = Math.max(pull, Math.hypot(ev.clientX - down.x, ev.clientY - down.y));
    }
    leftWindow ||= ev.clientX < 0 || ev.clientY < 0 || ev.clientX > innerWidth || ev.clientY > innerHeight;
    twistVel = THREE.MathUtils.clamp(twistVel + (ev.clientX - lastX) * 0.01, -4, 4);
    lastX = ev.clientX;
    wake();
  });
  const release = (ev: PointerEvent) => {
    if (!grabbed) {
      return;
    }
    grabbed = false;
    swallowClick = true;
    root.classList.remove('badge-dragging');
    canvas.style.pointerEvents = '';
    if (canvas.hasPointerCapture?.(ev.pointerId)) {
      canvas.releasePointerCapture(ev.pointerId);
    }
    if (down && Math.hypot(ev.clientX - down.x, ev.clientY - down.y) < 6 && performance.now() - down.t < 350) {
      flipped = !flipped;
      twistVel += flipped ? 3 : -3;
      track('badge_flip', { side: flipped ? 'back_qr' : 'front', pointer: ev.pointerType || 'unknown' });
    } else if (down) {
      track('badge_drag', { ms: Math.round(performance.now() - down.t), pull_px: Math.round(pull), left_window: leftWindow, pointer: ev.pointerType || 'unknown' });
    }
    down = null;
    wake();
  };
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);
  canvas.addEventListener('lostpointercapture', (ev) => release(ev));
  // Window lost focus mid-drag (alt-tab, release outside without capture): let go.
  window.addEventListener('blur', () => release(new PointerEvent('pointerup')));
  // The click that ends a drag or tap on the card must not reach the link underneath.
  window.addEventListener(
    'click',
    (ev) => {
      if (swallowClick) {
        swallowClick = false;
        ev.preventDefault();
        ev.stopPropagation();
      }
    },
    { capture: true },
  );
  // Block page scroll only when a finger lands on the card.
  window.addEventListener(
    'touchstart',
    (ev) => {
      const t = ev.touches[0];
      if (t && hitCard(t)) {
        ev.preventDefault();
      }
    },
    { passive: false },
  );

  // Render while moving; sleep when at rest.
  let raf = 0;
  let idle = 0;
  let last = performance.now();
  let owed = 0; // seconds of physics not yet played
  const before = new THREE.Vector3();
  function frame() {
    raf = 0;
    // Own clock: a rAF timestamp can predate the last wake() and give a negative step.
    const now = performance.now();
    owed = Math.min(owed + (now - last) / 1000, 1 / 20); // after a stall, drop time instead of rushing to catch up
    last = now;
    before.copy(pts[RING]);
    for (; owed >= STEP; owed -= STEP) {
      step(STEP);
    }
    place();
    renderer.render(scene, camera);
    const moving = grabbed || before.distanceTo(pts[RING]) > 1e-5 || Math.abs(twistVel) > 1e-3 || segLen - seg > 1e-4;
    idle = moving ? 0 : idle + 1;
    if (idle < 30) {
      raf = requestAnimationFrame(frame);
    }
  }
  function wake() {
    idle = 0;
    if (!raf) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  }

  // Layout: the card at rest fills the badge box on the page. Its size gives the scale, its top edge the strap's length.
  let lastWidth = 0;
  const resize = () => {
    const width = root.clientWidth;
    // Phones fire resize when the address bar shows or hides: ignore height-only changes there.
    if (lite && width === lastWidth) {
      return;
    }
    lastWidth = width;
    // The canvas reaches below the first screen, so the card can be pulled past the bottom edge.
    const height = Math.round(window.innerHeight * (lite ? 1.6 : 1.3));
    renderer.setSize(width, height, false);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    camera.aspect = width / Math.max(height, 1);
    const stage = host.getBoundingClientRect();
    const px = stage.width / W; // pixels per world unit
    const top = height / px / 2;
    camera.position.set(0, 0, top / Math.tan(THREE.MathUtils.degToRad(15)));
    camera.updateProjectionMatrix();
    const rope = Math.max(0.2, (stage.top + window.scrollY) / px - RING_UP) + PIVOT_UP;
    seg = rope / SEGMENTS;
    gravity = (-9.8 * rope) / 0.92; // scaled with the strap, so the swing keeps its timing
    anchor.x = (stage.left + stage.width / 2 - width / 2) / px;
    // The pivot sits out of view above the top edge.
    anchor.y = top + PIVOT_UP;
    hook.position.copy(anchor);
    // Hang straight under the pivot, so nothing moves until it is touched, also after the phone is turned.
    if (!grabbed) {
      segLen = seg;
      pts.forEach((p, i) => {
        p.set(anchor.x, anchor.y - seg * i, 0);
        prev[i].copy(p);
      });
      bottom.set(anchor.x, pts[RING].y - CARD_LEN, 0);
      bottomPrev.copy(bottom);
    }
    wake();
  };
  window.addEventListener('resize', resize);
  resize();
  // Only now that it has its size: an unsized canvas is wider than a phone and makes the page zoom out for a moment.
  document.body.appendChild(canvas);
}
