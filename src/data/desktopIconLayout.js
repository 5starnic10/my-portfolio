import { DESKTOP_TOPICS } from './desktopTopics';

export const ICON_POSITIONS_KEY = 'portfolio-desktop-icon-positions-v4';

const ICON_W = 88;
const ICON_H = 100;

/** Classic desktop L: column on the left, last icon steps right along the bottom. */
export const defaultIconPositions = (bounds) => {
  const xLeft = 16;
  const yStart = 20;
  const gap = 112;
  const y4 = yStart + gap * 3;

  return {
    about: { x: xLeft, y: yStart },
    projects: { x: xLeft, y: yStart + gap },
    experience: { x: xLeft, y: yStart + gap * 2 },
    hobbies: { x: xLeft, y: y4 },
    contact: { x: xLeft + gap, y: y4 },
  };
};

export const clampIconPosition = (pos, bounds) => {
  const edge = 4;
  const maxX = Math.max(0, bounds.width - ICON_W - edge);
  const maxY = Math.max(0, bounds.height - ICON_H - edge);
  return {
    x: Math.min(Math.max(edge, pos.x), maxX),
    y: Math.min(Math.max(edge, pos.y), maxY),
  };
};

export const loadIconPositions = (bounds) => {
  const fallback = defaultIconPositions(bounds);
  try {
    const raw = localStorage.getItem(ICON_POSITIONS_KEY);
    if (!raw) return fallback;
    const saved = JSON.parse(raw);
    const merged = { ...fallback };
    DESKTOP_TOPICS.forEach(({ id }) => {
      if (saved[id]?.x != null && saved[id]?.y != null) {
        merged[id] = clampIconPosition(saved[id], bounds);
      }
    });
    return merged;
  } catch {
    return fallback;
  }
};

export const saveIconPositions = (positions) => {
  try {
    localStorage.setItem(ICON_POSITIONS_KEY, JSON.stringify(positions));
  } catch {
    /* ignore quota errors */
  }
};
