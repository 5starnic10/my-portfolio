import { useCallback, useMemo, useState } from 'react';
import { FaArrowLeft, FaChevronDown, FaChevronRight, FaExpandAlt, FaFileAlt } from 'react-icons/fa';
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

const defaultExpandedIds = (tree) => (tree.children ?? []).filter((c) => c.collapsible && c.defaultExpanded).map((c) => c.id);

const firstFileId = (tree) => {
  for (const child of tree.children ?? []) {
    if (child.type === 'file') return child.id;
    if (child.collapsible && child.defaultExpanded) {
      const nested = child.children?.find((c) => c.type === 'file');
      if (nested) return nested.id;
    }
  }
  return null;
};

const FileExplorer = ({ rootLabel, tree, renderPreview, onOpenFile, view = 'list' }) => {
  const { query, hasQuery } = useExplorerSearch();
  const [path, setPath] = useState([]);
  // Pre-select the first file so the preview pane is never empty on open.
  const [selectedId, setSelectedId] = useState(() => firstFileId(tree));
  const [expandedGroups, setExpandedGroups] = useState(() => new Set(defaultExpandedIds(tree)));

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

  const goBack = () => {
    if (path.length === 0) return;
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
    if (item.type === 'file' && item.data && window.matchMedia('(max-width: 1023px)').matches) {
      onOpenFile?.(item);
    }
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
              <FaFileAlt className="file-explorer__file-icon" />
            )}
            <span className="file-explorer__file-label" title={item.name}>
              {item.name.replace(/\.(exp|role|hobby|photo|project)$/i, '')}
            </span>
          </span>
          <span className="file-explorer__col--type">{item.type === 'folder' ? 'Folder' : item.fileType ?? 'File'}</span>
          {item.date && <span className="file-explorer__col--date">{item.date}</span>}
        </button>
      </li>
    );
  };

  const renderTile = (item, rowPath = path) => {
    const d = item.data ?? {};
    return (
      <li key={item.id}>
        <button
          type="button"
          className={`file-tile ${isRowSelected(item) ? 'file-tile--selected' : ''}`}
          onClick={() => selectItem(item, rowPath)}
          onDoubleClick={() => activateItem(item, rowPath)}
        >
          {d.image ? (
            <img src={d.image} alt="" className="file-tile__thumb" loading="lazy" />
          ) : (
            <span className="file-tile__cover" aria-hidden>
              <span className="file-tile__cover-title">{d.title}</span>
              <span className="file-tile__cover-stack">{d.technologies?.join(' · ')}</span>
            </span>
          )}
          <span className="file-tile__meta">
            <span className="file-tile__title">{d.image ? d.title ?? item.name : d.context?.split(' · ')[0] ?? item.name}</span>
            {item.date && <span className="file-tile__date">{item.date}</span>}
          </span>
        </button>
      </li>
    );
  };

  const hasDates = listRows.some(({ item }) => item.date);

  const previewItem = selected?.preview ? selected.preview : selected?.type === 'file' && selected.data ? selected.data : null;
  const showToolbar = path.length > 0 || hasQuery;

  return (
    <div className="file-explorer">
      {showToolbar && (
        <div className="file-explorer__toolbar">
          <button type="button" className="file-explorer__back" onClick={goBack} aria-label="Up one folder" disabled={path.length === 0}>
            <FaArrowLeft />
          </button>
          <nav className="file-explorer__breadcrumb">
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
      )}

      <div className="file-explorer__body">
        <div className="file-explorer__main">
          {hasQuery ? (
            searchResults.length === 0 ? (
              <SearchEmpty query={query} label="files" />
            ) : (
              <>
                <div className="file-explorer__list-header">
                  <span className="file-explorer__col--name">Name</span>
                  <span className="file-explorer__col--type">Type</span>
                  <span className="file-explorer__col--date">Location</span>
                </div>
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
                            <FaFileAlt className="file-explorer__file-icon" />
                          )}
                          <span className="file-explorer__file-label">{item.name}</span>
                        </span>
                        <span className="file-explorer__col--type">
                          {item.type === 'folder' ? 'Folder' : item.fileType ?? 'File'}
                        </span>
                        <span className="file-explorer__col--date">{getPathLabel(tree, pathIds)}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )
          ) : view === 'tiles' ? (
            <ul className="file-explorer__tiles">{items.map((item) => renderTile(item))}</ul>
          ) : (
            <>
              <div className={`file-explorer__list-header ${hasDates ? '' : 'file-explorer--nodates'}`}>
                <span className="file-explorer__col--name">Name</span>
                <span className="file-explorer__col--type">Type</span>
                {hasDates && <span className="file-explorer__col--date">Date</span>}
              </div>
              <ul className={`file-explorer__list ${hasDates ? '' : 'file-explorer--nodates'}`}>
                {listRows.map(({ item, depth, parentPath }) => renderListRow(item, depth, parentPath))}
              </ul>
            </>
          )}
        </div>

        <div className="file-explorer__preview">
          <div className="file-explorer__preview-label">
            <span />
            {selected?.type === 'file' && selected.data && onOpenFile && (
              <button type="button" className="file-explorer__open-btn" onClick={() => onOpenFile(selected)}>
                <FaExpandAlt aria-hidden /> Open
              </button>
            )}
          </div>
          <div className="file-explorer__preview-content">
            {previewItem ? (
              renderPreview(previewItem)
            ) : (
              <p className="file-explorer__preview-empty">
                {hasQuery ? 'Select a search result to preview.' : 'Select a file to preview it here.'}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FileExplorer;
