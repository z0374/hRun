export function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve({ ok: true, img, src });
    img.onerror = () => resolve({ ok: false, img: null, src });
    img.src = src;
  });
}

export async function preloadImages(sources) {
  const entries = await Promise.all(
    sources.map(async (src) => [src, await loadImage(src)])
  );
  return Object.fromEntries(entries);
}
