import WindowChrome from './WindowChrome';

const RESIZE_HANDLES = ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'];

const DesktopWindow = ({
  title,
  geometry,
  maximized,
  zIndex = 1,
  active = false,
  onFocus,
  onTitlePointerDown,
  onResizeStart,
  onMinimize,
  onMaximize,
  onClose,
  className = '',
  children,
}) => {
  if (!geometry) return null;

  const style = {
    left: geometry.x,
    top: geometry.y,
    width: geometry.width,
    height: geometry.height,
    zIndex,
  };

  const handleTitlePointerDown = (e) => {
    onFocus?.();
    onTitlePointerDown?.(e);
  };

  return (
    <div
      className={`desktop-window ${maximized ? 'desktop-window--maximized' : ''} ${active ? 'desktop-window--active' : ''} ${className}`.trim()}
      style={style}
      role="dialog"
      aria-label={title}
      onPointerDown={(e) => {
        if (!e.target.closest('.desktop-window__resize')) onFocus?.();
      }}
    >
      <WindowChrome
        title={title}
        onTitlePointerDown={handleTitlePointerDown}
        onMinimize={onMinimize}
        onMaximize={onMaximize}
        onClose={onClose}
        maximized={maximized}
      />
      <div className="desktop-window__body">{children}</div>
      {!maximized &&
        RESIZE_HANDLES.map((dir) => (
          <div
            key={dir}
            className={`desktop-window__resize desktop-window__resize--${dir}`}
            onPointerDown={(e) => {
              if (e.button !== 0) return;
              onFocus?.();
              e.currentTarget.setPointerCapture(e.pointerId);
              onResizeStart(dir, e);
            }}
            aria-hidden="true"
          />
        ))}
    </div>
  );
};

export default DesktopWindow;
