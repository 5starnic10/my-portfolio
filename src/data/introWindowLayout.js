export const INTRO_WINDOW_KEY = 'portfolio-intro-window-geometry-v3';

export const INTRO_MIN_WIDTH = 360;
export const INTRO_MIN_HEIGHT = 320;

export const INTRO_STANDARD_WIDTH = 900;
export const INTRO_STANDARD_HEIGHT = 680;

export const defaultIntroGeometry = (bounds) => {
  const margin = 16;
  const width = Math.min(INTRO_STANDARD_WIDTH, Math.max(INTRO_MIN_WIDTH, bounds.width - margin * 2));
  const height = Math.min(INTRO_STANDARD_HEIGHT, Math.max(INTRO_MIN_HEIGHT, bounds.height - margin * 2));
  return {
    x: Math.max(margin, (bounds.width - width) / 2),
    y: Math.max(margin, (bounds.height - height) / 2),
    width,
    height,
  };
};

export const loadIntroGeometry = (bounds) => {
  try {
    const raw = localStorage.getItem(INTRO_WINDOW_KEY);
    if (!raw) return defaultIntroGeometry(bounds);
    const saved = JSON.parse(raw);
    if (saved?.width >= INTRO_MIN_WIDTH && saved?.height >= INTRO_MIN_HEIGHT) {
      return saved;
    }
  } catch {
    /* ignore */
  }
  return defaultIntroGeometry(bounds);
};

export const saveIntroGeometry = (geometry) => {
  try {
    localStorage.setItem(INTRO_WINDOW_KEY, JSON.stringify(geometry));
  } catch {
    /* ignore */
  }
};
