export const EXPLORER_WINDOW_KEY = 'portfolio-explorer-window-geometry-v2';

export const EXPLORER_MIN_WIDTH = 360;
export const EXPLORER_MIN_HEIGHT = 280;

/** Normal restored window size (not the resize minimum). */
export const EXPLORER_STANDARD_WIDTH = 1080;
export const EXPLORER_STANDARD_HEIGHT = 700;

const isUndersized = (geometry) =>
  geometry.width < EXPLORER_MIN_WIDTH + 40 || geometry.height < EXPLORER_MIN_HEIGHT + 40;

export const defaultExplorerGeometry = (bounds) => {
  const margin = 16;
  const iconGutter = 128;
  const width = Math.min(EXPLORER_STANDARD_WIDTH, Math.max(EXPLORER_MIN_WIDTH, bounds.width - iconGutter - margin * 2));
  const height = Math.min(EXPLORER_STANDARD_HEIGHT, Math.max(EXPLORER_MIN_HEIGHT, bounds.height - margin * 2));
  const centeredX = iconGutter + (bounds.width - iconGutter - width) / 2;

  return {
    x: Math.max(margin, Math.min(centeredX, bounds.width - width - margin)),
    y: Math.max(margin, (bounds.height - height) / 2),
    width,
    height,
  };
};

export const loadExplorerGeometry = (bounds) => defaultExplorerGeometry(bounds);

// Geometry is intentionally not persisted: every visit starts with a clean, centered layout.
export const saveExplorerGeometry = () => {};
