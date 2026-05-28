import { useRef } from 'react';
import FolderIcon from '../ui/FolderIcon';

const DRAG_THRESHOLD = 4;

const DraggableDesktopIcon = ({
  label,
  position,
  selected,
  onSelect,
  onMove,
  onOpen,
  bounds,
}) => {
  const drag = useRef(null);
  const suppressClick = useRef(false);

  const clamp = (x, y) => {
    const edge = 4;
    const maxX = Math.max(0, bounds.width - 96 - edge);
    const maxY = Math.max(0, bounds.height - 100 - edge);
    return {
      x: Math.min(Math.max(edge, x), maxX),
      y: Math.min(Math.max(edge, y), maxY),
    };
  };

  const handlePointerDown = (e) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    onSelect();
    drag.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: position.x,
      originY: position.y,
      moved: false,
    };
  };

  const handlePointerMove = (e) => {
    if (!drag.current || drag.current.pointerId !== e.pointerId) return;
    const dx = e.clientX - drag.current.startX;
    const dy = e.clientY - drag.current.startY;
    if (Math.abs(dx) > DRAG_THRESHOLD || Math.abs(dy) > DRAG_THRESHOLD) {
      drag.current.moved = true;
    }
    if (drag.current.moved) {
      const next = clamp(drag.current.originX + dx, drag.current.originY + dy);
      onMove(next);
    }
  };

  const handlePointerUp = (e) => {
    if (!drag.current || drag.current.pointerId !== e.pointerId) return;
    if (drag.current.moved) suppressClick.current = true;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    drag.current = null;
  };

  const handleClick = (e) => {
    if (suppressClick.current) {
      e.preventDefault();
      suppressClick.current = false;
    }
  };

  const handleDoubleClick = (e) => {
    e.preventDefault();
    onOpen();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') onOpen();
  };

  return (
    <button
      type="button"
      className={`desktop-icon ${selected ? 'desktop-icon--selected' : ''}`}
      style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      onKeyDown={handleKeyDown}
      aria-label={`${label} folder`}
      aria-pressed={selected}
    >
      <span className="desktop-icon__graphic">
        <FolderIcon className="desktop-icon__folder" />
      </span>
      <span className="desktop-icon__label">{label}</span>
    </button>
  );
};

export default DraggableDesktopIcon;
