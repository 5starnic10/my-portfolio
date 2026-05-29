export const FILE_WINDOW_KEY = 'portfolio-file-window-geometry-v1';

export const FILE_MIN_WIDTH = 320;
export const FILE_MIN_HEIGHT = 240;

const WINDOW_CHROME = 56;
const BODY_PADDING = 44;
const CENTER_MARGIN = 16;

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const estimateLines = (text, charsPerLine) =>
  text ? Math.max(1, Math.ceil(text.length / charsPerLine)) : 0;

const centerGeometry = (bounds, width, height) => ({
  x: Math.max(CENTER_MARGIN, (bounds.width - width) / 2),
  y: Math.max(CENTER_MARGIN, (bounds.height - height) / 2),
  width,
  height,
});

/** Estimate window size from file payload before paint. */
export const geometryForFilePayload = (bounds, payload) => {
  const maxW = bounds.width - CENTER_MARGIN * 2;
  const maxH = bounds.height - CENTER_MARGIN * 2;

  if (!payload?.data) {
    return centerGeometry(bounds, FILE_MIN_WIDTH, FILE_MIN_HEIGHT);
  }

  let contentW = 380;
  let contentH = 140;

  if (payload.kind === 'project') {
    const p = payload.data;
    contentW = 480;
    contentH = 48;
    if (p.image) contentH += 200;
    contentH += 40;
    contentH += estimateLines(p.description, 56) * 22;
    contentH += Math.ceil((p.technologies?.length ?? 0) / 3) * 34;
    if (p.github || p.figma) contentH += 52;
  } else if (payload.kind === 'hobby') {
    const h = payload.data;
    contentW = 360;
    contentH = 56;
    if (h.summary) contentH += estimateLines(h.summary, 52) * 20;
    (h.highlights ?? []).forEach((line) => {
      contentH += 22 + estimateLines(line, 58) * 18;
    });
  } else if (payload.kind === 'travel-photo') {
    const p = payload.data;
    contentW = 440;
    contentH = 56;
    if (p.image) contentH += 380;
    contentH += 40;
    if (p.blurb) contentH += estimateLines(p.blurb, 48) * 22;
  } else {
    const d = payload.data;
    const bullets = d.bullets ?? [];
    contentW = 340;
    contentH = 72;
    if (d.org) contentH += 20;
    if (d.date || d.location) contentH += 18;
    if (d.summary) contentH += estimateLines(d.summary, 52) * 20;
    bullets.forEach((bullet) => {
      contentH += 22 + estimateLines(bullet, 58) * 18;
    });
    const skillCount = d.skills?.length ?? 0;
    if (skillCount > 0) contentH += Math.ceil(skillCount / 3) * 30 + 8;
    if (bullets.length <= 2 && !d.summary) contentW = 360;
  }

  const width = clamp(contentW + BODY_PADDING, FILE_MIN_WIDTH, Math.min(maxW, 480));
  const height = clamp(
    contentH + WINDOW_CHROME + BODY_PADDING,
    FILE_MIN_HEIGHT,
    Math.min(maxH, Math.max(FILE_MIN_HEIGHT, contentH + WINDOW_CHROME + BODY_PADDING + 8)),
  );

  return centerGeometry(bounds, width, height);
};

/** Fine-tune size from measured DOM (after render). */
export const geometryFromMeasuredContent = (bounds, contentWidth, contentHeight) => {
  const maxW = bounds.width - CENTER_MARGIN * 2;
  const maxH = bounds.height - CENTER_MARGIN * 2;

  const width = clamp(
    Math.ceil(contentWidth) + BODY_PADDING,
    FILE_MIN_WIDTH,
    Math.min(maxW, 500),
  );
  const height = clamp(
    Math.ceil(contentHeight) + WINDOW_CHROME + BODY_PADDING,
    FILE_MIN_HEIGHT,
    Math.min(maxH, Math.ceil(contentHeight) + WINDOW_CHROME + BODY_PADDING + 12),
  );

  return centerGeometry(bounds, width, height);
};

export const loadFileWindowGeometry = (bounds, payload) => {
  try {
    const raw = localStorage.getItem(FILE_WINDOW_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      if (saved?.width >= FILE_MIN_WIDTH && saved?.height >= FILE_MIN_HEIGHT) {
        return saved;
      }
    }
  } catch {
    /* ignore */
  }
  return geometryForFilePayload(bounds, payload);
};

export const saveFileWindowGeometry = (geometry) => {
  try {
    localStorage.setItem(FILE_WINDOW_KEY, JSON.stringify(geometry));
  } catch {
    /* ignore */
  }
};
