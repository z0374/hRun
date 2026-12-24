export function isPortraitViewport() {
  return window.innerHeight > window.innerWidth;
}

export function applyOrientation(shellEl, forceRotate) {
  if (!shellEl) return;
  shellEl.classList.remove('force-rotate');
  shellEl.dataset.orientation = isPortraitViewport() ? 'portrait' : 'landscape';
}

export async function tryLandscapeLockAndFullscreen(targetEl) {
  try {
    if (screen.orientation && typeof screen.orientation.lock === 'function') {
      await screen.orientation.lock('landscape');
    }
  } catch {
    // Bloqueio nativo indisponível no navegador
  }
}
