import FileExplorer from '../ui/FileExplorer';
import { useDesktop } from '../../context/DesktopContext';
import { hobbiesExplorerTree } from '../../data/hobbiesData';
import HobbyFilePreview from '../explorer/HobbyFilePreview';

const Hobbies = () => {
  const { goToDesktop, openFileWindow } = useDesktop();

  return (
    <FileExplorer
      rootLabel="Hobbies"
      tree={hobbiesExplorerTree}
      onGoToDesktop={goToDesktop}
      onOpenFile={openFileWindow}
      renderPreview={(d) => <HobbyFilePreview data={d} />}
    />
  );
};

export default Hobbies;
