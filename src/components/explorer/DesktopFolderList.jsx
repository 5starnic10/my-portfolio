import FolderIcon from '../ui/FolderIcon';
import SearchEmpty from '../ui/SearchEmpty';
import { useDesktop } from '../../context/DesktopContext';
import { useExplorerSearch } from '../../context/ExplorerSearchContext';
import { DESKTOP_TOPICS } from '../../data/desktopTopics';
import { itemMatchesSearch } from '../../utils/explorerSearch';

const DesktopFolderList = () => {
  const { openPath } = useDesktop();
  const { query, hasQuery } = useExplorerSearch();

  const topics = hasQuery
    ? DESKTOP_TOPICS.filter((topic) => itemMatchesSearch({ name: topic.label, fileType: topic.summary }, query))
    : DESKTOP_TOPICS;

  return (
    <div className="win-details">
      <div className="win-details__header">
        <span className="win-details__col win-details__col--name">Name</span>
        <span className="win-details__col win-details__col--date">Contents</span>
      </div>
      {topics.length === 0 ? (
        <SearchEmpty query={query} label="folders" />
      ) : (
        <ul className="win-details__list">
          {topics.map((topic) => (
            <li key={topic.id}>
              <button
                type="button"
                className="win-details__row"
                onClick={() => openPath(topic.path)}
                onDoubleClick={() => openPath(topic.path)}
              >
                <span className="win-details__col win-details__col--name">
                  <FolderIcon className="win-details__folder-icon" />
                  <span>{topic.label}</span>
                </span>
                <span className="win-details__col win-details__col--date">{topic.summary}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default DesktopFolderList;
