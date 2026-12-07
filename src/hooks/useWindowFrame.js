import { useCallback, useEffect, useRef, useState } from 'react';

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const BOUNDS_READY_WIDTH = 520;
const BOUNDS_READY_HEIGHT = 380;
/** Below this stage width windows become full-screen sheets (phones / small tablets). */
export const COMPACT_WIDTH = 720;

const RESIZE_CURSORS = {
  n: 'ns-resize',
  s: 'ns-resize',
  e: 'ew-resize',
  w: 'ew-resize',
  ne: 'nesw-resize',
  nw: 'nwse-resize',
  se: 'nwse-resize',
  sw: 'nesw-resize',
};

export const useWindowFrame = ({
  boundsRef,
  minimized,
  maximized,
  minWidth,
  minHeight,
  loadGeometry,
  saveGeometry,
}) => {
  const [geometry, setGeometry] = useState(null);
  const [compact, setCompact] = useState(() => window.innerWidth < COMPACT_WIDTH);
  const restoreRef = useRef(null);
  const interactionRef = useRef(null);

  const readBounds = useCallback(() => {
    const el = boundsRef.current;
    if (!el) {
      return { width: window.innerWidth, height: window.innerHeight };
    }
    return { width: el.clientWidth, height: el.clientHeight };
  }, [boundsRef]);

  const clampGeometry = useCallback(
    (next, bounds = readBounds()) => {
      const width = clamp(next.width, minWidth, bounds.width);
      const height = clamp(next.height, minHeight, bounds.height);
      const x = clamp(next.x, 0, Math.max(0, bounds.width - width));
      const y = clamp(next.y, 0, Math.max(0, bounds.height - height));
      return { x, y, width, height };
    },
    [minWidth, minHeight, readBounds],
  );

  const clearInteraction = useCallback(() => {
    interactionRef.current = null;
    document.body.style.removeProperty('cursor');
    document.body.style.removeProperty('user-select');
  }, []);

  useEffect(() => {
    const el = boundsRef.current;
    if (!el) return undefined;

    const sync = () => {
      if (interactionRef.current) return;

      const bounds = readBounds();
      setCompact(bounds.width < COMPACT_WIDTH);
      const boundsReady = bounds.width >= BOUNDS_READY_WIDTH && bounds.height >= BOUNDS_READY_HEIGHT;

      setGeometry((prev) => {
        if (!prev) {
          if (!boundsReady) return null;
          return clampGeometry(loadGeometry(bounds), bounds);
        }
        return clampGeometry(prev, bounds);
      });
    };

    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    return () => observer.disconnect();
  }, [boundsRef, clampGeometry, loadGeometry, readBounds]);

  useEffect(() => {
    if (!geometry || maximized || minimized) return;
    if (interactionRef.current) return;
    if (geometry.width <= minWidth + 40 && geometry.height <= minHeight + 40) return;
    saveGeometry(geometry);
  }, [geometry, maximized, minimized, minHeight, minWidth, saveGeometry]);

  useEffect(() => {
    if (minimized || maximized || !geometry || interactionRef.current) return;
    if (geometry.width > minWidth + 40 && geometry.height > minHeight + 40) return;
    const bounds = readBounds();
    if (bounds.width < BOUNDS_READY_WIDTH) return;
    setGeometry(clampGeometry(loadGeometry(bounds), bounds));
  }, [minimized, maximized, geometry, clampGeometry, loadGeometry, minHeight, minWidth, readBounds]);

  const displayGeometry = compact
    ? (() => {
        const bounds = readBounds();
        return { x: 0, y: 0, width: bounds.width, height: bounds.height };
      })()
    : maximized
    ? (() => {
        const bounds = readBounds();
        const margin = 10;
        return clampGeometry(
          {
            x: margin,
            y: margin,
            width: bounds.width - margin * 2,
            height: bounds.height - margin * 2,
          },
          bounds,
        );
      })()
    : geometry;

  const onPointerMove = useCallback(
    (e) => {
      const session = interactionRef.current;
      if (!session) return;

      const bounds = readBounds();
      const dx = e.clientX - session.startX;
      const dy = e.clientY - session.startY;

      if (session.type === 'move') {
        setGeometry(
          clampGeometry(
            {
              x: session.origin.x + dx,
              y: session.origin.y + dy,
              width: session.origin.width,
              height: session.origin.height,
            },
            bounds,
          ),
        );
        return;
      }

      const { origin, direction } = session;
      let { x, y, width, height } = origin;

      if (direction.includes('e')) width = origin.width + dx;
      if (direction.includes('s')) height = origin.height + dy;
      if (direction.includes('w')) {
        width = origin.width - dx;
        x = origin.x + dx;
      }
      if (direction.includes('n')) {
        height = origin.height - dy;
        y = origin.y + dy;
      }

      setGeometry(clampGeometry({ x, y, width, height }, bounds));
    },
    [clampGeometry, readBounds],
  );

  useEffect(() => {
    const handleMove = (e) => onPointerMove(e);
    const handleUp = () => clearInteraction();

    window.addEventListener('pointermove', handleMove, { capture: true });
    window.addEventListener('pointerup', handleUp, { capture: true });
    window.addEventListener('pointercancel', handleUp, { capture: true });

    return () => {
      window.removeEventListener('pointermove', handleMove, { capture: true });
      window.removeEventListener('pointerup', handleUp, { capture: true });
      window.removeEventListener('pointercancel', handleUp, { capture: true });
      clearInteraction();
    };
  }, [clearInteraction, onPointerMove]);

  const startMove = useCallback(
    (e) => {
      if (compact || maximized || minimized || !geometry || e.button !== 0) return;
      if (e.target.closest('button')) return;
      e.preventDefault();
      e.stopPropagation();
      document.body.style.userSelect = 'none';
      document.body.style.cursor = 'grabbing';
      interactionRef.current = {
        type: 'move',
        startX: e.clientX,
        startY: e.clientY,
        origin: { ...geometry },
      };
    },
    [compact, geometry, maximized, minimized],
  );

  const startResize = useCallback(
    (direction, e) => {
      if (compact || maximized || minimized || !geometry || e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      document.body.style.userSelect = 'none';
      document.body.style.cursor = RESIZE_CURSORS[direction] ?? 'nwse-resize';
      interactionRef.current = {
        type: 'resize',
        direction,
        startX: e.clientX,
        startY: e.clientY,
        origin: { ...geometry },
      };
    },
    [compact, geometry, maximized, minimized],
  );

  const toggleMaximize = useCallback(() => {
    if (maximized) {
      const bounds = readBounds();
      const restore =
        restoreRef.current &&
        restoreRef.current.width > minWidth + 40 &&
        restoreRef.current.height > minHeight + 40
          ? restoreRef.current
          : loadGeometry(bounds);
      setGeometry(clampGeometry(restore, bounds));
      return { maximized: false };
    }
    if (geometry) restoreRef.current = { ...geometry };
    return { maximized: true };
  }, [clampGeometry, geometry, loadGeometry, maximized, minHeight, minWidth, readBounds]);

  const bringToFront = useCallback(() => {
    /* z-index bump could be added later */
  }, []);

  return {
    geometry: displayGeometry,
    ready: Boolean(displayGeometry),
    compact,
    setGeometry,
    readBounds,
    clampGeometry,
    startMove,
    startResize,
    toggleMaximize,
    bringToFront,
  };
};
