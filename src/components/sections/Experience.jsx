import FileExplorer from '../ui/FileExplorer';
import { useDesktop } from '../../context/DesktopContext';
import { experienceExplorerTree } from '../../data/experienceData';
import ExperienceFilePreview from '../explorer/ExperienceFilePreview';

const Experience = () => {
  const { goToDesktop, openFileWindow } = useDesktop();

  return (
    <FileExplorer
      rootLabel="Experience"
      tree={experienceExplorerTree}
      onGoToDesktop={goToDesktop}
      onOpenFile={openFileWindow}
      renderPreview={(d) => <ExperienceFilePreview data={d} />}
    />
  );
};

export default Experience;
