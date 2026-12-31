// Two copies of one map that follow the same finger. "Before" redraws all 100,000 shapes for every move, "after" only
// the ones in view. Nothing is staged: the slow map is slow because of the work, and the numbers are measured here.
import { areaAt, buildMap, paint, WORLD_H, WORLD_W, type MapData, type Size, type View } from './map-draw';
import { track } from './track';

interface Panel {
  frame: HTMLElement;
  ring: HTMLElement;
  rate: HTMLElement;
  busy: boolean;
  last: string; // the view it drew last, or is drawing now
  ms: number[]; // how long the latest pictures took
  size: (s: Size) => void;
  draw: (v: View) => void;
}

const START = [0.50877, 0.45028]; // where the maps open: a bend of the river, a well-shaped area in the middle
const WARM_UP = 3; // pictures drawn at once, so the speeds are there before anybody touches a map
const SHOW_MS = 5000; // the maps move once by themselves, then wait for the visitor
let shared: MapData | undefined;

function makePanel(figure: Element, all: boolean, wake: () => void): Panel {
  const p: Panel = {
    frame: figure.querySelector<HTMLElement>('.map-frame')!,
    ring: figure.querySelector<HTMLElement>('.map-finger')!,
    rate: figure.querySelector<HTMLElement>('.map-rate')!,
    busy: false,
    last: '',
    ms: [],
    size: () => undefined,
    draw: () => undefined,
  };
  const drawn = (ms: number) => {
    p.busy = false;
    p.ms.push(ms);
    p.ms.splice(0, p.ms.length - 9);
    if (p.ms.length < WARM_UP) {
      p.last = '';
    }
    wake();
  };
  const canvas = figure.querySelector('canvas')!;
  let worker: Worker | undefined;
  if (typeof canvas.transferControlToOffscreen === 'function') {
    try {
      worker = new Worker(new URL('./map-worker.ts', import.meta.url), { type: 'module' });
    } catch {
      // not allowed here: draw on the page instead
    }
  }
  if (!worker) {
    drawOnPage(p, canvas, all, drawn);

    return p;
  }

  let size: Size | undefined;
  const w = worker;
  const off = canvas.transferControlToOffscreen();
  w.postMessage({ canvas: off, all }, [off]);
  w.onmessage = (ev: MessageEvent<number>) => drawn(ev.data);
  // The worker did not load: take a fresh canvas, the old one belongs to the worker for good.
  w.onerror = () => {
    w.terminate();
    const fresh = document.createElement('canvas');
    canvas.replaceWith(fresh);
    drawOnPage(p, fresh, all, drawn);
    if (size) {
      p.size(size);
    }
    p.busy = false;
    p.last = '';
    wake();
  };
  p.size = (s) => {
    size = s;
    w.postMessage({ size: s });
  };
  p.draw = (view) => w.postMessage({ view });

  return p;
}

// Without a worker: the same work on the page itself, in slices of a few milliseconds, so the page stays usable.
function drawOnPage(p: Panel, canvas: HTMLCanvasElement, all: boolean, drawn: (ms: number) => void) {
  const map = (shared ??= buildMap());
  const front = canvas.getContext('2d')!;
  const back = document.createElement('canvas');
  const ctx = back.getContext('2d', { alpha: false, willReadFrequently: true })!;
  let size: Size = { w: 1, h: 1, dpr: 1 };
  p.size = (s) => {
    size = s;
    for (const c of [canvas, back]) {
      c.width = Math.round(s.w * s.dpr);
      c.height = Math.round(s.h * s.dpr);
    }
  };
  p.draw = (view) => {
    const job = paint(ctx, map, view, size, all);
    let spent = 0;
    const slice = () => {
      const start = performance.now();
      let done = false;
      while (!done && performance.now() - start < 7) {
        done = !!job.next().done;
      }
      spent += performance.now() - start;
      if (done) {
        front.drawImage(back, 0, 0);
        drawn(spent);
      } else {
        setTimeout(slice); // not the next frame: a busy page would starve the map
      }
    };
    slice();
  };
}

const panelSize = (figure: Element) => {
  const f = figure.querySelector<HTMLElement>('.map-frame')!;

  return { w: f.clientWidth, h: f.clientHeight };
};
const median = (xs: number[]) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];
const clamp = (v: number, max: number) => Math.min(max, Math.max(0, v));

export function mountMaps(root: HTMLElement) {
  const figures = root.querySelectorAll('figure');
  const view: View = { x: START[0] * WORLD_W - panelSize(figures[0]).w / 2, y: START[1] * WORLD_H - panelSize(figures[0]).h / 2, pick: -1 };
  const from = { x: 0, y: 0, px: 0, py: 0 };
  let mode: 'rest' | 'show' | 'drag' = 'rest';
  let raf = 0;
  let screenMs = 1000 / 60; // time between two pictures on this screen
  let lastTick = 0;
  let lastRates = 0;

  const loop = (now: number) => {
    raf = 0;
    const gap = now - lastTick;
    lastTick = now;
    if (gap > 4 && gap < 20) {
      screenMs += (gap - screenMs) * 0.1;
    }
    const want = `${view.x.toFixed(1)} ${view.y.toFixed(1)} ${view.pick}`;
    for (const p of panels) {
      if (!p.busy && p.last !== want) {
        p.busy = true;
        p.last = want;
        p.draw({ ...view });
      }
    }
    if (mode === 'rest' || now - lastRates > 400) {
      lastRates = now;
      showRates();
    }
    if (mode !== 'rest' || panels.some((p) => p.last !== want)) {
      wake();
    }
  };
  const wake = () => {
    raf ||= requestAnimationFrame(loop);
  };
  const panels = [makePanel(figures[0], true, wake), makePanel(figures[1], false, wake)];

  // No map can show more pictures than the screen does.
  const showRates = () => {
    const screen = 1000 / screenMs;
    const top = [60, 90, 120, 144].find((hz) => Math.abs(screen - hz) < hz * 0.06) ?? screen;
    for (const p of panels) {
      if (p.ms.length >= WARM_UP) {
        const perSecond = Math.round(Math.min(top, 1000 / median(p.ms)));
        p.rate.textContent = perSecond < 1 ? 'less than 1 picture a second' : `${perSecond} picture${perSecond === 1 ? '' : 's'} a second`;
      }
    }
  };
  const begin = (px: number, py: number) => {
    Object.assign(from, { x: view.x, y: view.y, px, py });
    view.pick = areaAt(view.x + px, view.y + py);
    root.classList.add('is-held');
    move(px, py);
  };
  const move = (px: number, py: number) => {
    const { clientWidth: w, clientHeight: h } = panels[0].frame;
    view.x = clamp(from.x + from.px - px, WORLD_W - w);
    view.y = clamp(from.y + from.py - py, WORLD_H - h);
    for (const p of panels) {
      p.ring.style.transform = `translate(${px}px, ${py}px)`;
    }
    wake();
  };
  const end = () => {
    mode = 'rest';
    root.classList.remove('is-held');
    showRates();
    wake();
  };

  // The maps move once by themselves: a hand that drags to and fro. Five seconds, then never again.
  const show = () => {
    if (mode !== 'rest' || view.pick >= 0) {
      return;
    }
    mode = 'show';
    const { clientWidth: w, clientHeight: h } = panels[0].frame;
    const t0 = performance.now();
    begin(w / 2, h / 2);
    const step = () => {
      if (mode !== 'show') {
        return;
      }
      const t = (performance.now() - t0) / SHOW_MS;
      if (t >= 1) {
        end();

        return;
      }
      const e = Math.min(1, t * 5, (1 - t) * 5);
      const ease = e * e * (3 - 2 * e);
      move(w / 2 + Math.min(w * 0.3, 118) * ease * Math.sin(t * Math.PI * 4), h / 2 + Math.min(h * 0.2, 54) * ease * Math.sin(t * Math.PI * 8));
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  for (const p of panels) {
    const at = (ev: PointerEvent) => {
      const r = p.frame.getBoundingClientRect();

      return [ev.clientX - r.left, ev.clientY - r.top] as const;
    };
    p.frame.addEventListener('pointerdown', (ev) => {
      if (ev.button !== 0) {
        return;
      }
      if (mode === 'show') {
        end();
      }
      p.frame.setPointerCapture(ev.pointerId);
      mode = 'drag';
      begin(...at(ev));
    });
    p.frame.addEventListener('pointermove', (ev) => mode === 'drag' && p.frame.hasPointerCapture(ev.pointerId) && move(...at(ev)));
    const up = () => {
      if (mode === 'drag') {
        end();
        track('map_demo_drag', { side: p === panels[0] ? 'before' : 'after', before: panels[0].rate.textContent ?? '', after: panels[1].rate.textContent ?? '' });
      }
    };
    p.frame.addEventListener('pointerup', up);
    p.frame.addEventListener('pointercancel', up);
  }
  const KEYS: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  root.addEventListener('keydown', (ev) => {
    const k = KEYS[ev.key];
    if (k) {
      ev.preventDefault();
      if (mode === 'show') {
        end();
      }
      const { clientWidth: w, clientHeight: h } = panels[0].frame;
      view.x = clamp(view.x + k[0] * 24, WORLD_W - w);
      view.y = clamp(view.y + k[1] * 24, WORLD_H - h);
      wake();
      showRates();
    }
  });

  new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = panels[0].frame;
    const size = { w, h, dpr: Math.min(window.devicePixelRatio, 2) };
    for (const p of panels) {
      p.size(size);
      p.last = '';
    }
    wake();
  }).observe(panels[0].frame);

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const seen = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio >= 0.25) {
          seen.disconnect();
          setTimeout(show, 700);
        }
      },
      { threshold: [0.25] },
    );
    seen.observe(panels[0].frame);
  }
}
