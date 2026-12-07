export const INTRO_WINDOW_KEY = 'portfolio-intro-window-geometry-v3';

export const INTRO_MIN_WIDTH = 360;
export const INTRO_MIN_HEIGHT = 320;

export const INTRO_STANDARD_WIDTH = 860;
export const INTRO_STANDARD_HEIGHT = 460;

/** Space reserved on the left for the desktop icon column. */
const ICON_GUTTER = 128;
/** Space reserved at the top for the "Nicole's Desktop" title. */
const TITLE_GUTTER = 72;

export const defaultIntroGeometry = (bounds) => {
  const margin = 16;
  const width = Math.min(INTRO_STANDARD_WIDTH, Math.max(INTRO_MIN_WIDTH, bounds.width - ICON_GUTTER - margin * 2));
  const height = Math.min(INTRO_STANDARD_HEIGHT, Math.max(INTRO_MIN_HEIGHT, bounds.height - TITLE_GUTTER - margin));
  const centeredX = (bounds.width - width) / 2;
  const x = centeredX < ICON_GUTTER ? Math.max(margin, bounds.width - width - margin) : centeredX;
  const y = Math.max(TITLE_GUTTER, (bounds.height - height) / 2);
  return { x, y: Math.min(y, Math.max(margin, bounds.height - height - margin)), width, height };
};

export const loadIntroGeometry = (bounds) => defaultIntroGeometry(bounds);

// Geometry is intentionally not persisted: every visit starts with a clean, centered layout.
export const saveIntroGeometry = () => {};
