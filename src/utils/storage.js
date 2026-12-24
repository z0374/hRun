const KEY = 'fuga_do_flagra_v1';

const DEFAULT_DATA = {
  record: 0,
  unlockedPhase: 1,
  settings: {
    startPhase: 1,
    durationSec: 65,
    speedMultiplier: 1,
    audioEnabled: true,
  },
};

export function loadStorage() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return structuredClone(DEFAULT_DATA);
    const parsed = JSON.parse(raw);
    return {
      record: Number(parsed.record) || 0,
      unlockedPhase: clampInt(parsed.unlockedPhase, 1, 30, 1),
      settings: {
        ...DEFAULT_DATA.settings,
        ...(parsed.settings || {}),
      },
    };
  } catch {
    return structuredClone(DEFAULT_DATA);
  }
}

export function saveStorage(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // Ignora falhas de quota/privacidade
  }
}

function clampInt(v, min, max, fallback) {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.round(n)));
}
