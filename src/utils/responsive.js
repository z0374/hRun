export function isPortraitViewport() {
  return window.innerHeight > window.innerWidth;
}

export function applyOrientation(shellEl, forceRotate) {
  const portrait = isPortraitViewport();
  const shouldRotate = Boolean(forceRotate) || portrait;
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
    if (screen.orientation?.lock) {
      await screen.orientation.lock('landscape');
    }
  } catch {
    // Fallback manual permanece ativo
  }
}
