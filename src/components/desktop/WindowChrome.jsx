import FolderIcon from '../ui/FolderIcon';

const WindowChrome = ({ title, onTitlePointerDown, onMinimize, onMaximize, onClose, maximized }) => (
  <>
    <div
      className="os-window__titlebar"
      onPointerDown={onTitlePointerDown}
      onDoubleClick={onMaximize}
    >
      <div className="os-window__title-group">
        <FolderIcon className="w-7 h-7" />
        <span className="os-window__title">{title}</span>
      </div>
      <div className="os-window__controls">
        <button type="button" className="os-window__control" onClick={onMinimize} aria-label="Minimize">
          −
        </button>
        <button type="button" className="os-window__control" onClick={onMaximize} aria-label="Maximize">
          {maximized ? '❐' : '□'}
        </button>
        <button type="button" className="os-window__control os-window__control--close" onClick={onClose} aria-label="Close">
          ×
        </button>
      </div>
    </div>
  </>
);

export default WindowChrome;
