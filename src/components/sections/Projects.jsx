import FileExplorer from '../ui/FileExplorer';
import { useDesktop } from '../../context/DesktopContext';
import { projectsExplorerTree } from '../../data/projectsData';
import ProjectFilePreview from '../explorer/ProjectFilePreview';

const Projects = () => {
  const { goToDesktop } = useDesktop();

  return (
    <FileExplorer
      rootLabel="Projects"
      tree={projectsExplorerTree}
      onGoToDesktop={goToDesktop}
      renderPreview={(p) => <ProjectFilePreview project={p} />}
    />
  );
};

export default Projects;
