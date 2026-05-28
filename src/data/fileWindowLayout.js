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
  } else {
    const d = payload.data;
    contentW = 420;
    contentH = 88;
    if (d.summary) contentH += estimateLines(d.summary, 60) * 22;
    (d.bullets ?? []).forEach((bullet) => {
      contentH += 24 + estimateLines(bullet, 66) * 20;
    });
    const skillCount = d.skills?.length ?? 0;
    if (skillCount > 0) contentH += Math.ceil(skillCount / 4) * 32 + 12;
  }

  const width = clamp(contentW + BODY_PADDING, FILE_MIN_WIDTH, Math.min(maxW, 560));
  const height = clamp(
    contentH + WINDOW_CHROME + BODY_PADDING,
    FILE_MIN_HEIGHT,
    Math.min(maxH, Math.floor(bounds.height * 0.88)),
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
    Math.min(maxW, 580),
  );
  const height = clamp(
    Math.ceil(contentHeight) + WINDOW_CHROME + BODY_PADDING,
    FILE_MIN_HEIGHT,
    Math.min(maxH, Math.floor(bounds.height * 0.88)),
  );

  return centerGeometry(bounds, width, height);
};
