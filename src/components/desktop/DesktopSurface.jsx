import { useCallback, useEffect, useState } from 'react';
import { useDesktop } from '../../context/DesktopContext';
import { DESKTOP_TOPICS } from '../../data/desktopTopics';
import { clampIconPosition, loadIconPositions, saveIconPositions } from '../../data/desktopIconLayout';
import DraggableDesktopIcon from './DraggableDesktopIcon';

const DesktopSurface = ({ boundsRef }) => {
  const { openPath, pathname } = useDesktop();
  const [positions, setPositions] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [bounds, setBounds] = useState({ width: 800, height: 600 });

  useEffect(() => {
    const el = boundsRef?.current;
    if (!el) return undefined;

    const sync = () => {
      const next = { width: el.clientWidth, height: el.clientHeight };
      setBounds(next);
      setPositions((prev) => {
        if (!prev) return loadIconPositions(next);
        const clamped = {};
        DESKTOP_TOPICS.forEach(({ id }) => {
          clamped[id] = clampIconPosition(prev[id] ?? loadIconPositions(next)[id], next);
        });
        return clamped;
      });
    };

    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    return () => observer.disconnect();
  }, [boundsRef]);

  useEffect(() => {
    if (positions) saveIconPositions(positions);
  }, [positions]);

  const moveIcon = useCallback((id, pos) => {
    setPositions((prev) => ({
      ...prev,
      [id]: clampIconPosition(pos, bounds),
    }));
  }, [bounds]);

  const openFolder = useCallback(
    (path) => {
      openPath(path);
    },
    [openPath],
  );

  const handleSurfaceClick = (e) => {
    if (e.target === e.currentTarget) {
      setSelectedId(null);
    }
  };

  if (!positions) return null;

  return (
    <div
      className="desktop-surface"
      onClick={handleSurfaceClick}
      onKeyDown={() => {}}
      role="presentation"
    >
      {DESKTOP_TOPICS.map((topic) => (
        <DraggableDesktopIcon
          key={topic.id}
          label={topic.label}
          position={positions[topic.id]}
          selected={selectedId === topic.id || pathname === topic.path}
          onSelect={() => setSelectedId(topic.id)}
          onMove={(pos) => moveIcon(topic.id, pos)}
          onOpen={() => openFolder(topic.path)}
          bounds={bounds}
        />
      ))}
    </div>
  );
};

export default DesktopSurface;
