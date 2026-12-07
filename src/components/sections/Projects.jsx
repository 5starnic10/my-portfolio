import FileExplorer from '../ui/FileExplorer';
import { useDesktop } from '../../context/DesktopContext';
import { projectsExplorerTree } from '../../data/projectsData';
import ProjectFilePreview from '../explorer/ProjectFilePreview';

const Projects = () => {
  const { openFileWindow } = useDesktop();

  return (
    <FileExplorer
      rootLabel="Projects"
      view="tiles"
      tree={projectsExplorerTree}
      onOpenFile={openFileWindow}
      renderPreview={(p) => <ProjectFilePreview project={p} />}
    />
  );
};

export default Projects;
