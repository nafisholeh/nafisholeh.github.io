// The map both demo maps draw: 100,000 invented areas. Same data, same drawing code for "before" and "after";
// the only difference is which shapes a redraw goes through (see `paint`).
export const COLS = 400;
export const ROWS = 250;
export const SHAPES = COLS * ROWS;
const SX = 5.4; // half an area wide, in CSS pixels
const SY = 9.4; // one row high
export const WORLD_W = COLS * 2 * SX;
export const WORLD_H = ROWS * SY;

export interface View {
  x: number;
  y: number;
  /** The area under the finger, so the eye can see whether the map keeps up with the hand. */
  pick: number;
}
export interface Size {
  w: number;
  h: number;
  dpr: number;
}
type Ctx = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;

const PAPER = '#f6f2e9';
const FILLS = ['#dfe8e2', '#c9d9d2', '#afc8c2', '#90b1ad', '#6d9695', '#4c7b7d', '#f0dac9', '#e2b295', '#cd8262'];
const WATER = 255;

// Stable noise: the map looks the same on every device and in both workers.
const hash = (x: number, y: number) => {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177);

  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
};
const smooth = (x: number, y: number) => {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const u = (x - x0) ** 2 * (3 - 2 * (x - x0));
  const v = (y - y0) ** 2 * (3 - 2 * (y - y0));
  const top = hash(x0, y0) * (1 - u) + hash(x0 + 1, y0) * u;

  return top * (1 - v) + (hash(x0, y0 + 1) * (1 - u) + hash(x0 + 1, y0 + 1) * u) * v;
};

const LAT = COLS * 2 + 2; // corners per row of corners

/** Corners are shared between neighbours, so the areas tile without gaps. */
export function buildMap() {
  const px = new Float32Array(LAT * (ROWS + 1));
  const py = new Float32Array(LAT * (ROWS + 1));
  const fill = new Uint8Array(SHAPES);
  for (let j = 0; j <= ROWS; j++) {
    for (let i = 0; i < LAT; i++) {
      const k = j * LAT + i;
      px[k] = i * SX + (hash(i, j) - 0.5) * SX * 0.95;
      py[k] = j * SY + ((i + j) & 1 ? -1 : 1) * SY * 0.17 + (hash(i + 7919, j) - 0.5) * SY * 0.4;
    }
  }
  for (let r = 0; r < ROWS; r++) {
    // A river and one side arm, left unprinted like water on a paper map.
    const bend = COLS / 2 + Math.sin(r / 13) * 11 + Math.sin(r / 5.3) * 3.4 + 7;
    const arm = 118 + Math.sin(r / 9 + 2) * 5;
    for (let c = 0; c < COLS; c++) {
      const wide = 1.1 + smooth(r / 8, 3) * 1.3;
      const river = Math.abs(c - bend) < wide || (c > bend && Math.abs(r - arm - (c - bend) * 0.42) < 0.9);
      const n = smooth(c / 15, r / 12) * 0.62 + smooth(c / 5 + 40, r / 4.4) * 0.26 + hash(c, r + 5000) * 0.12;
      fill[r * COLS + c] = river ? WATER : Math.min(FILLS.length - 1, Math.max(0, Math.floor((n - 0.17) * 13.2)));
    }
  }

  return { px, py, fill };
}
export type MapData = ReturnType<typeof buildMap>;

/** The area at a point of the world. Corners are jittered, so it can be off by a neighbour: fine for a highlight. */
export const areaAt = (x: number, y: number) => {
  const r = Math.min(ROWS - 1, Math.max(0, Math.floor(y / SY)));
  const c = Math.min(COLS - 1, Math.max(0, Math.floor((x / SX - (r & 1)) / 2)));

  return r * COLS + c;
};

// What a re-render costs per area in an app that describes its map: work out the outline as SVG path text for the
// current view, read that text back, draw it. Both maps pay the same price per area.
function outline(m: MapData, r: number, c: number, v: View) {
  const a = r * LAT + c * 2 + (r & 1);
  const b = a + LAT;
  const at = (k: number) => `${(m.px[k] - v.x).toFixed(1)} ${(m.py[k] - v.y).toFixed(1)}`;

  return `${at(a)}L${at(a + 1)}L${at(a + 2)}L${at(b + 2)}L${at(b + 1)}L${at(b)}`;
}
function trace(ctx: Ctx, path: string) {
  ctx.beginPath();
  for (const corner of path.split('L')) {
    const gap = corner.indexOf(' ');
    ctx.lineTo(+corner.slice(0, gap), +corner.slice(gap + 1));
  }
  ctx.closePath();
}

/**
 * Draws one picture. `all` is the old way: every move goes through all 100,000 shapes, also the ones nobody can see.
 * That is the only difference between the two maps.
 * Yields between rows, so a browser without canvas workers can spread the slow map over many frames.
 */
export function* paint(ctx: Ctx, m: MapData, v: View, s: Size, all: boolean) {
  ctx.setTransform(s.dpr, 0, 0, s.dpr, 0, 0);
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, s.w, s.h);
  ctx.strokeStyle = PAPER;
  ctx.lineWidth = 1;
  ctx.lineJoin = 'round';
  const r0 = all ? 0 : Math.max(0, Math.floor(v.y / SY) - 1);
  const r1 = all ? ROWS : Math.min(ROWS, Math.ceil((v.y + s.h) / SY) + 1);
  const c0 = all ? 0 : Math.max(0, Math.floor(v.x / SX / 2) - 1);
  const c1 = all ? COLS : Math.min(COLS, Math.ceil((v.x + s.w) / SX / 2) + 1);
  for (let r = r0; r < r1; r++) {
    for (let c = c0; c < c1; c++) {
      const f = m.fill[r * COLS + c];
      if (f !== WATER) {
        trace(ctx, outline(m, r, c, v));
        ctx.fillStyle = FILLS[f];
        ctx.fill();
        ctx.stroke();
      }
    }
    yield;
  }
  if (v.pick >= 0) {
    trace(ctx, outline(m, Math.floor(v.pick / COLS), v.pick % COLS, v));
    ctx.fillStyle = '#a8452a';
    ctx.strokeStyle = '#1f2320';
    ctx.lineWidth = 2;
    ctx.fill();
    ctx.stroke();
  }
  // Reading one pixel back makes the browser finish the drawing now, so both maps are timed fairly.
  ctx.getImageData(0, 0, 1, 1);
}
