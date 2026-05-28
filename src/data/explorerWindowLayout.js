export const EXPLORER_WINDOW_KEY = 'portfolio-explorer-window-geometry-v2';

export const EXPLORER_MIN_WIDTH = 400;
export const EXPLORER_MIN_HEIGHT = 300;

/** Normal restored window size (not the resize minimum). */
export const EXPLORER_STANDARD_WIDTH = 920;
export const EXPLORER_STANDARD_HEIGHT = 620;

const isUndersized = (geometry) =>
  geometry.width < EXPLORER_MIN_WIDTH + 40 || geometry.height < EXPLORER_MIN_HEIGHT + 40;

export const defaultExplorerGeometry = (bounds) => {
  const margin = 12;
  const width = Math.min(EXPLORER_STANDARD_WIDTH, Math.max(EXPLORER_MIN_WIDTH, bounds.width - margin * 2));
  const height = Math.min(EXPLORER_STANDARD_HEIGHT, Math.max(EXPLORER_MIN_HEIGHT, bounds.height - margin * 2));

  return {
    x: Math.max(margin, bounds.width - width - margin),
    y: margin,
    width,
    height,
  };
};

export const loadExplorerGeometry = (bounds) => {
  try {
    const raw = localStorage.getItem(EXPLORER_WINDOW_KEY);
    if (!raw) return defaultExplorerGeometry(bounds);
    const saved = JSON.parse(raw);
    if (
      saved?.width >= EXPLORER_MIN_WIDTH &&
      saved?.height >= EXPLORER_MIN_HEIGHT &&
      !isUndersized(saved)
    ) {
      return saved;
    }
  } catch {
    /* ignore */
  }
  return defaultExplorerGeometry(bounds);
};

export const saveExplorerGeometry = (geometry) => {
  try {
    localStorage.setItem(EXPLORER_WINDOW_KEY, JSON.stringify(geometry));
  } catch {
    /* ignore */
  }
};
