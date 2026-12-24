export function isPortraitViewport() {
  return window.innerHeight > window.innerWidth;
}

export function applyOrientation(shellEl, forceRotate) {
  if (!shellEl) return;
  const shouldRotate = Boolean(forceRotate) || isPortraitViewport();
  shellEl.classList.toggle('force-rotate', shouldRotate);
  shellEl.dataset.orientation = shouldRotate ? 'landscape-rotated' : 'landscape';
}

export async function tryLandscapeLockAndFullscreen(targetEl) {
  try {
    if (document.fullscreenElement == null && targetEl?.requestFullscreen) {
      await targetEl.requestFullscreen();
    }
  } catch {
    // Opcional em navegadores restritos
  }
  try {
    if (screen.orientation && typeof screen.orientation.lock === 'function') {
      await screen.orientation.lock('landscape');
    }
  } catch {
    // Fallback CSS permanece ativo
  }
}
