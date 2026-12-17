"use client";

/**
 * Fotorealistische beeldreeks (scroll-gestuurde productrotatie).
 * Frames worden pas geladen als het hoofdstuk in de buurt komt en daarna gecachet.
 */
const cache = new Map<string, HTMLImageElement[]>();

export function frameUrl(pattern: string, i: number) {
  return pattern.replace("{i}", String(i + 1).padStart(3, "0"));
}

export function loadSequence(pattern: string, frames: number) {
  if (cache.has(pattern)) return cache.get(pattern)!;
  const imgs = Array.from({ length: frames }, (_, i) => {
    const img = new Image();
    img.decoding = "async";
    img.src = frameUrl(pattern, i);
    return img;
  });
  cache.set(pattern, imgs);
  return imgs;
}

/** Tekent frame `i` (of het dichtstbijzijnde al geladen frame) object-fit: contain. */
export function drawFrame(canvas: HTMLCanvasElement, imgs: HTMLImageElement[], i: number) {
  const ctx = canvas.getContext("2d");
  if (!ctx || !imgs.length) return;
  let k = Math.max(0, Math.min(imgs.length - 1, Math.round(i)));
  for (let d = 0; d < imgs.length && !(imgs[k].complete && imgs[k].naturalWidth); d++) k = (k + imgs.length - 1) % imgs.length;
  const img = imgs[k];
  if (!img.complete || !img.naturalWidth) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth * dpr, h = canvas.clientHeight * dpr;
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  const s = Math.min(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
  ctx.clearRect(0, 0, w, h);
  ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
}
