import { DESKTOP_TOPICS } from './desktopTopics';

export const ICON_POSITIONS_KEY = 'portfolio-desktop-icon-positions-v5';

const ICON_W = 88;
const ICON_H = 100;

/** One tidy column down the left edge; wraps into a second column on short screens. */
export const defaultIconPositions = (bounds) => {
  const xLeft = 16;
  const yStart = 16;
  const gap = Math.min(108, Math.max(96, ((bounds?.height ?? 600) - yStart) / DESKTOP_TOPICS.length));
  const perColumn = Math.max(1, Math.floor(((bounds?.height ?? 600) - yStart) / gap));

  return Object.fromEntries(
    DESKTOP_TOPICS.map(({ id }, i) => [
      id,
      { x: xLeft + Math.floor(i / perColumn) * 104, y: yStart + (i % perColumn) * gap },
    ]),
  );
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
