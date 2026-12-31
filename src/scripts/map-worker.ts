// One map per worker, so the slow one can be as slow as it really is without freezing the page around it.
import { buildMap, paint, type Size, type View } from './map-draw';

type Msg = { canvas: OffscreenCanvas; all: boolean } | { size: Size } | { view: View };

const map = buildMap();
let canvas: OffscreenCanvas;
let ctx: OffscreenCanvasRenderingContext2D;
let all = false;
let size: Size = { w: 1, h: 1, dpr: 1 };

self.onmessage = ({ data }: MessageEvent<Msg>) => {
  if ('canvas' in data) {
    ({ canvas, all } = data);
    ctx = canvas.getContext('2d', { alpha: false, willReadFrequently: true })!;
  } else if ('size' in data) {
    size = data.size;
    canvas.width = Math.round(size.w * size.dpr);
    canvas.height = Math.round(size.h * size.dpr);
  } else {
    const start = performance.now();
    for (const _ of paint(ctx, map, data.view, size, all));
    self.postMessage(performance.now() - start);
  }
};
