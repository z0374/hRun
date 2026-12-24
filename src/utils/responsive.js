export function isPortraitViewport() {
  return window.innerHeight > window.innerWidth;
}

export function applyOrientation(shellEl, forceRotate) {
  if (!shellEl) return;
  const shouldRotate = Boolean(forceRotate);
  shellEl.classList.toggle('force-rotate', shouldRotate);
  shellEl.dataset.orientation = shouldRotate ? 'landscape-rotated' : 'landscape';
}

export async function tryLandscapeLockAndFullscreen(targetEl) {
  try {
    if (screen.orientation?.lock) {
      await screen.orientation.lock('landscape');
    }
  } catch {
    // Fallback manual permanece ativo
  }
}
