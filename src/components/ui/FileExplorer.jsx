import { useCallback, useMemo, useState } from 'react';
import { FaArrowLeft, FaChevronDown, FaChevronRight, FaFileAlt } from 'react-icons/fa';
import FolderIcon from './FolderIcon';
import { useExplorerSearch } from '../../context/ExplorerSearchContext';
import { getPathLabel, searchFileTree } from '../../utils/explorerSearch';
import SearchEmpty from './SearchEmpty';

const findNodeById = (node, id) => {
  if (!node) return null;
  if (node.id === id) return node;
  for (const child of node.children ?? []) {
    const found = findNodeById(child, id);
    if (found) return found;
  }
  return null;
};

const folderAt = (root, pathIds) => {
  let cur = root;
  for (const id of pathIds) {
    const next = cur.children?.find((c) => c.id === id);
    if (!next || next.type !== 'folder') return cur;
    cur = next;
  }
  return cur;
};

const FileExplorer = ({ rootLabel, tree, renderPreview, onGoToDesktop, onOpenFile }) => {
  const { query, hasQuery } = useExplorerSearch();
  const [path, setPath] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [expandedGroups, setExpandedGroups] = useState(() => new Set());

  const folder = useMemo(() => folderAt(tree, path), [tree, path]);
  const items = folder.children ?? [];
  const selected = useMemo(() => (selectedId ? findNodeById(tree, selectedId) : null), [tree, selectedId]);

  const searchResults = useMemo(() => (hasQuery ? searchFileTree(tree, query) : []), [tree, query, hasQuery]);

  const toggleGroup = useCallback((groupId) => {
    setExpandedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(groupId)) next.delete(groupId);
      else next.add(groupId);
      return next;
    });
  }, []);

  const crumbs = useMemo(() => {
    const list = [{ label: rootLabel, index: 0 }];
    let f = tree;
    path.forEach((id, i) => {
      const n = f.children?.find((c) => c.id === id);
      if (n) {
        list.push({ label: n.name, index: i + 1 });
        f = n;
      }
    });
    return list;
  }, [tree, path, rootLabel]);

  const listRows = useMemo(() => {
    const rows = [];
    for (const item of items) {
      rows.push({ item, depth: 0, parentPath: path });
      if (item.collapsible && item.children?.length && expandedGroups.has(item.id)) {
        const groupPath = [...path, item.id];
        for (const child of item.children) {
          rows.push({ item: child, depth: 1, parentPath: groupPath });
        }
      }
    }
    return rows;
  }, [items, expandedGroups, path]);

  const sidebarEntries = useMemo(() => {
    if (hasQuery) return [];
    if (path.length > 0) {
      return (folder.children ?? []).map((item) => ({ item, depth: 0, parentPath: path }));
    }
    return listRows;
  }, [hasQuery, path, folder, listRows]);

  const goBack = () => {
    if (path.length === 0) {
      onGoToDesktop?.();
      return;
    }
    setPath((p) => p.slice(0, -1));
    setSelectedId(null);
  };

  const folderPathFor = (item, parentPath) => {
    if (parentPath.length > 0 && parentPath[parentPath.length - 1] === item.id) {
      return parentPath;
    }
    return [...parentPath, item.id];
  };

  const selectItem = (item, parentPath = path) => {
    if (item.collapsible && item.type === 'folder') {
      toggleGroup(item.id);
      setPath(parentPath);
      setSelectedId(item.id);
      return;
    }
    if (item.type === 'folder' && item.preview) {
      setPath(parentPath);
      setSelectedId(item.id);
      return;
    }
    if (item.type === 'folder') {
      setPath(folderPathFor(item, parentPath));
      setSelectedId(null);
      return;
    }
    setPath(parentPath);
    setSelectedId(item.id);
  };

  const activateItem = (item, parentPath = path) => {
    if (item.collapsible && item.type === 'folder') {
      setExpandedGroups((prev) => new Set(prev).add(item.id));
      setPath(parentPath);
      setSelectedId(item.id);
      return;
    }
    if (item.type === 'folder') {
      setPath(folderPathFor(item, parentPath));
      setSelectedId(null);
      return;
    }
    selectItem(item, parentPath);
    onOpenFile?.(item);
  };

  const openSearchResult = ({ item, pathIds }) => {
    if (pathIds.includes('travel')) {
      setExpandedGroups((prev) => new Set(prev).add('travel'));
    }
    selectItem(item, pathIds);
  };

  const isRowSelected = (item) =>
    selectedId === item.id || (item.type === 'folder' && !item.preview && !item.collapsible && path[path.length - 1] === item.id);

  const renderSidebarItem = (item, depth = 0, rowPath = path) => {
    const isCollapsible = item.collapsible && item.type === 'folder';
    const isExpanded = isCollapsible && expandedGroups.has(item.id);
    const depthClass =
      depth >= 2
        ? 'file-explorer__tree-item--nested file-explorer__tree-item--deep file-explorer__tree-item--deeper'
        : depth === 1
          ? 'file-explorer__tree-item--nested file-explorer__tree-item--deep'
          : 'file-explorer__tree-item--nested';

    return (
      <button
        key={item.id}
        type="button"
        className={`file-explorer__tree-item ${depthClass} ${isRowSelected(item) ? 'file-explorer__tree-item--active' : ''}`}
        onClick={() => selectItem(item, rowPath)}
        onDoubleClick={() => activateItem(item, rowPath)}
      >
        {isCollapsible ? (
          <span className="file-explorer__tree-chevron" aria-hidden>
            {isExpanded ? <FaChevronDown /> : <FaChevronRight />}
          </span>
        ) : (
          <span className="file-explorer__tree-chevron file-explorer__tree-chevron--spacer" aria-hidden />
        )}
        {item.type === 'folder' ? (
          <FolderIcon className="file-explorer__folder-icon" />
        ) : (
          <FaFileAlt className="file-explorer__tree-file-icon" />
        )}
        <span className="file-explorer__tree-label" title={item.name}>
          {item.name.replace(/\.(hobby|photo)$/i, '')}
        </span>
      </button>
    );
  };

  const renderListRow = (item, depth = 0, rowPath = path) => {
    const isCollapsible = item.collapsible && item.type === 'folder';
    const isExpanded = isCollapsible && expandedGroups.has(item.id);

    return (
      <li key={item.id}>
        <button
          type="button"
          className={`file-explorer__row ${depth > 0 ? 'file-explorer__row--nested' : ''} ${isRowSelected(item) ? 'file-explorer__row--selected' : ''}`}
          onClick={() => selectItem(item, rowPath)}
          onDoubleClick={() => activateItem(item, rowPath)}
        >
          <span className="file-explorer__row-name">
            {isCollapsible ? (
              <span className="file-explorer__expand" aria-hidden>
                {isExpanded ? <FaChevronDown /> : <FaChevronRight />}
              </span>
            ) : (
              <span className="file-explorer__expand file-explorer__expand--spacer" aria-hidden />
            )}
            {item.type === 'folder' ? (
              <FolderIcon className="file-explorer__folder-icon" />
            ) : (
              <FaFileAlt className="h-4 w-4 shrink-0 text-game-blue" />
            )}
            <span className="file-explorer__file-label">{item.name}</span>
          </span>
          <span className="file-explorer__col--type">{item.type === 'folder' ? 'Folder' : item.fileType ?? 'File'}</span>
          <span className="file-explorer__col--date">{item.date ?? '-'}</span>
        </button>
      </li>
    );
  };

  return (
    <div className="file-explorer">
      <div className="file-explorer__toolbar">
        <button type="button" className="file-explorer__back" onClick={goBack} aria-label="Back">
          <FaArrowLeft />
        </button>
        {onGoToDesktop && (
          <button type="button" className="file-explorer__desktop-btn" onClick={onGoToDesktop}>
            Desktop
          </button>
        )}
        <nav className="file-explorer__breadcrumb">
          {onGoToDesktop && (
            <>
              <button type="button" className="file-explorer__crumb" onClick={onGoToDesktop}>
                Desktop
              </button>
              <FaChevronRight className="file-explorer__crumb-sep" aria-hidden />
            </>
          )}
          {crumbs.map((c, i) => (
            <span key={c.label} className="inline-flex items-center gap-1">
              {i > 0 && <FaChevronRight className="file-explorer__crumb-sep" aria-hidden />}
              <button
                type="button"
                className={`file-explorer__crumb ${i === crumbs.length - 1 && !hasQuery ? 'file-explorer__crumb--current' : ''}`}
                onClick={() => {
                  setPath(path.slice(0, c.index));
                  setSelectedId(null);
                }}
              >
                {c.label}
              </button>
            </span>
          ))}
          {hasQuery && (
            <>
              <FaChevronRight className="file-explorer__crumb-sep" aria-hidden />
              <span className="file-explorer__crumb file-explorer__crumb--current">Search results</span>
            </>
          )}
        </nav>
      </div>

      <div className="file-explorer__body">
        <aside className="file-explorer__sidebar">
          <p className="file-explorer__sidebar-title">Browse</p>
          <button
            type="button"
            className={`file-explorer__tree-item ${path.length === 0 && !selectedId ? 'file-explorer__tree-item--active' : ''}`}
            onClick={() => {
              setPath([]);
              setSelectedId(null);
            }}
          >
            <span className="file-explorer__tree-chevron file-explorer__tree-chevron--spacer" aria-hidden />
            <FolderIcon className="file-explorer__folder-icon" />
            <span className="file-explorer__tree-label">{rootLabel}</span>
          </button>
          {sidebarEntries.map(({ item, depth, parentPath }) => renderSidebarItem(item, depth, parentPath))}
        </aside>

        <div className="file-explorer__main">
          <div className="file-explorer__list-header">
            <span className="file-explorer__col--name">Name</span>
            <span className="file-explorer__col--type">Type</span>
            <span className="file-explorer__col--date">{hasQuery ? 'Location' : 'Date'}</span>
          </div>
          {hasQuery ? (
            searchResults.length === 0 ? (
              <SearchEmpty query={query} label="files" />
            ) : (
              <ul className="file-explorer__list">
                {searchResults.map(({ item, pathIds }) => (
                  <li key={`${item.id}-${pathIds.join('/')}`}>
                    <button
                      type="button"
                      className={`file-explorer__row ${isRowSelected(item) ? 'file-explorer__row--selected' : ''}`}
                      onClick={() => openSearchResult({ item, pathIds })}
                      onDoubleClick={() => activateItem(item, pathIds)}
                    >
                      <span className="file-explorer__row-name">
                        <span className="file-explorer__expand file-explorer__expand--spacer" aria-hidden />
                        {item.type === 'folder' ? (
                          <FolderIcon className="file-explorer__folder-icon" />
                        ) : (
                          <FaFileAlt className="h-4 w-4 shrink-0 text-game-blue" />
                        )}
                        <span className="file-explorer__file-label">{item.name}</span>
                      </span>
                      <span className="file-explorer__col--type">
                        {item.type === 'folder' ? 'Folder' : item.fileType ?? 'File'}
                      </span>
                      <span className="file-explorer__col--date text-game-ink/60">{getPathLabel(tree, pathIds)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )
          ) : (
            <ul className="file-explorer__list">
              {listRows.map(({ item, depth, parentPath }) => renderListRow(item, depth, parentPath))}
            </ul>
          )}
        </div>

        <div className="file-explorer__preview">
          <p className="file-explorer__preview-label">Preview</p>
          <div className="file-explorer__preview-content">
            {selected?.preview ? (
              renderPreview(selected.preview)
            ) : selected?.type === 'file' && selected.data ? (
              renderPreview(selected.data)
            ) : (
              <p className="file-explorer__preview-empty">
                {hasQuery ? 'Select a search result to preview.' : 'Select a file or folder to preview.'}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FileExplorer;
