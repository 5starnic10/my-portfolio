import { FaGithub, FaFigma } from 'react-icons/fa';

const ProjectFilePreview = ({ project }) => (
  <div className="explorer-preview-card">
    <img src={project.image} alt={project.title} className="explorer-preview-card__image" />
    <h3 className="explorer-preview-card__title">{project.title}</h3>
    <p className="explorer-preview-card__text">{project.description}</p>
    <div className="flex flex-wrap gap-2 mb-3">
      {project.technologies.map((t) => (
        <span key={t} className="skill-badge skill-mix">
          {t}
        </span>
      ))}
    </div>
    <div className="flex gap-2">
      {project.github && (
        <a href={project.github} target="_blank" rel="noopener noreferrer" className="game-btn text-sm py-2 px-4">
          <FaGithub className="mr-1" /> GitHub
        </a>
      )}
      {project.figma && (
        <a href={project.figma} target="_blank" rel="noopener noreferrer" className="game-btn text-sm py-2 px-4">
          <FaFigma className="mr-1" /> Figma
        </a>
      )}
    </div>
  </div>
);

export default ProjectFilePreview;
