import { useMemo, useState } from 'react';
import { FaArrowLeft, FaChevronRight, FaFileAlt } from 'react-icons/fa';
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

  const folder = useMemo(() => folderAt(tree, path), [tree, path]);
  const items = folder.children ?? [];
  const selected = useMemo(() => (selectedId ? findNodeById(tree, selectedId) : null), [tree, selectedId]);

  const searchResults = useMemo(() => (hasQuery ? searchFileTree(tree, query) : []), [tree, query, hasQuery]);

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
    if (item.type === 'folder') {
      setPath(folderPathFor(item, parentPath));
      setSelectedId(null);
    } else {
      setPath(parentPath);
      setSelectedId(item.id);
    }
  };

  const activateItem = (item, parentPath = path) => {
    if (item.type === 'folder') {
      selectItem(item, parentPath);
      return;
    }
    selectItem(item, parentPath);
    onOpenFile?.(item);
  };

  const openSearchResult = ({ item, pathIds }) => {
    selectItem(item, pathIds);
  };

  const visibleSidebarFolders = useMemo(() => {
    const folders = tree.children?.filter((c) => c.type === 'folder') ?? [];
    if (!hasQuery) return folders;
    return folders.filter((sub) => searchFileTree(sub, query).length > 0 || sub.name.toLowerCase().includes(query.trim().toLowerCase()));
  }, [tree, query, hasQuery]);

  const nestedSidebarFolders = useMemo(() => {
    if (path.length === 0) return [];
    const parent = folderAt(tree, path.slice(0, -1));
    const currentId = path[path.length - 1];
    const current = parent.children?.find((c) => c.id === currentId);
    if (current?.type !== 'folder') return [];
    return current.children?.filter((c) => c.type === 'folder') ?? [];
  }, [tree, path]);

  const sidebarNestedFolders = useMemo(() => {
    if (path.length === 1) {
      const parentFolder = findNodeById(tree, path[0]);
      return parentFolder?.children?.filter((c) => c.type === 'folder') ?? [];
    }
    if (path.length >= 2) return nestedSidebarFolders;
    return [];
  }, [tree, path, nestedSidebarFolders]);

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
          <p className="file-explorer__sidebar-title">Folders</p>
          <button type="button" className="file-explorer__tree-item" onClick={() => { setPath([]); setSelectedId(null); }}>
            <FolderIcon className="file-explorer__folder-icon" />
            <span className="file-explorer__tree-label">{rootLabel}</span>
          </button>
          {visibleSidebarFolders.map((sub) => (
            <button
              key={sub.id}
              type="button"
              className={`file-explorer__tree-item file-explorer__tree-item--nested ${path[0] === sub.id ? 'file-explorer__tree-item--active' : ''}`}
              onClick={() => selectItem(sub, [])}
            >
              <FolderIcon className="file-explorer__folder-icon" />
              <span className="file-explorer__tree-label">{sub.name}</span>
            </button>
          ))}
          {sidebarNestedFolders.map((sub) => (
            <button
              key={sub.id}
              type="button"
              className={`file-explorer__tree-item file-explorer__tree-item--nested file-explorer__tree-item--deep ${path[1] === sub.id ? 'file-explorer__tree-item--active' : ''}`}
              onClick={() => selectItem(sub, [path[0]])}
            >
              <FolderIcon className="file-explorer__folder-icon" />
              <span className="file-explorer__tree-label">{sub.name}</span>
            </button>
          ))}
        </aside>

        <div className="file-explorer__main">
          <div className="file-explorer__list-header">
            <span>Name</span>
            <span className="file-explorer__col--type">Type</span>
            <span className={`file-explorer__col--date ${hasQuery ? '' : 'hidden sm:inline'}`}>
              {hasQuery ? 'Location' : 'Date'}
            </span>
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
                      className={`file-explorer__row ${selectedId === item.id ? 'file-explorer__row--selected' : ''}`}
                      onClick={() => openSearchResult({ item, pathIds })}
                      onDoubleClick={() => activateItem(item, pathIds)}
                    >
                      <span className="file-explorer__row-name">
                        {item.type === 'folder' ? <FolderIcon className="file-explorer__folder-icon" /> : <FaFileAlt className="h-4 w-4 shrink-0 text-game-blue" />}
                        {item.name}
                      </span>
                      <span className="file-explorer__col--type">
                        {item.type === 'folder' ? 'Folder' : item.fileType ?? 'File'}
                      </span>
                      <span className="file-explorer__col--date hidden sm:inline text-game-ink/60">
                        {getPathLabel(tree, pathIds)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )
          ) : (
            <ul className="file-explorer__list">
              {items.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`file-explorer__row ${selectedId === item.id ? 'file-explorer__row--selected' : ''}`}
                    onClick={() => selectItem(item)}
                    onDoubleClick={() => activateItem(item)}
                  >
                    <span className="file-explorer__row-name">
                      {item.type === 'folder' ? <FolderIcon className="file-explorer__folder-icon" /> : <FaFileAlt className="h-4 w-4 shrink-0 text-game-blue" />}
                      {item.name}
                    </span>
                    <span className="file-explorer__col--type">
                      {item.type === 'folder' ? 'Folder' : item.fileType ?? 'File'}
                    </span>
                    <span className="file-explorer__col--date hidden sm:inline">{item.date ?? '-'}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="file-explorer__preview">
          <p className="file-explorer__preview-label">Preview</p>
          <div className="file-explorer__preview-content">
            {selected?.type === 'file' && selected.data ? (
              renderPreview(selected.data)
            ) : (
              <p className="file-explorer__preview-empty">
                {hasQuery ? 'Select a search result to preview.' : 'Select a file to preview.'}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FileExplorer;
