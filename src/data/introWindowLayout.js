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

/** Welcome window always opens centered; position is not persisted. */
export const loadIntroGeometry = (bounds) => defaultIntroGeometry(bounds);

export const saveIntroGeometry = () => {
  /* intro position stays centered on each open */
};
