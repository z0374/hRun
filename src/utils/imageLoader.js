function buildCandidates(src) {
  const list = [src];
  const encoded = encodeURI(src);
  if (encoded !== src) list.push(encoded);

  if (src.endsWith('.webp')) {
    const base = src.slice(0, -5);
    list.push(`${base}.png`, `${base}.jpg`, `${base}.jpeg`);
  }
  return [...new Set(list)];
}

function tryLoadSingle(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve({ ok: true, img, src: url });
    img.onerror = () => resolve({ ok: false, img: null, src: url });
    img.src = url;
  });
}

export async function loadImage(src) {
  const candidates = buildCandidates(src);
  for (const url of candidates) {
    const res = await tryLoadSingle(url);
    if (res.ok) return { ok: true, img: res.img, src };
  }
  return { ok: false, img: null, src };
}

export async function preloadImages(sources) {
  const entries = await Promise.all(
    sources.map(async (src) => [src, await loadImage(src)])
  );
  return Object.fromEntries(entries);
}
