import FolderIcon from '../ui/FolderIcon';

const WindowChrome = ({ title, onTitlePointerDown, onMinimize, onMaximize, onClose, maximized }) => (
  <>
    <div
      className="os-window__titlebar"
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        if (e.target.closest('button')) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        onTitlePointerDown?.(e);
      }}
      onDoubleClick={onMaximize}
    >
      <div className="os-window__title-group">
        <FolderIcon className="w-7 h-7" />
        <span className="os-window__title">{title}</span>
      </div>
      <div className="os-window__controls">
        <button
          type="button"
          className="os-window__control"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={onMinimize}
          aria-label="Minimize"
        >
          −
        </button>
        <button
          type="button"
          className="os-window__control"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={onMaximize}
          aria-label="Maximize"
        >
          {maximized ? '❐' : '□'}
        </button>
        <button
          type="button"
          className="os-window__control os-window__control--close"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>
      </div>
    </div>
  </>
);

export default WindowChrome;
