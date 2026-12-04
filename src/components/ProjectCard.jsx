import { projectPath } from '../data/projects.js';
import { FaultMetrics, OwellArchitecture } from './InstrumentVisuals.jsx';

export default function ProjectCard({ project }) {
  return (
    <article className={`project-card project-${project.id}`}>
      {project.id === 'owell' && <div className="card-diagram"><OwellArchitecture /></div>}
      {project.image && (
        <figure className="watch-preview">
          <img
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            loading="lazy"
            decoding="async"
          />
          <figcaption>Garmin Connect IQ simulator capture from my code.</figcaption>
        </figure>
      )}
      <div className="card-copy">
        {project.status && <p className="status" data-tone={project.statusTone}>{project.status}</p>}
        <h3><a href={projectPath(project)}>{project.title}</a></h3>
        <p>{project.summary}</p>
      </div>
      {project.id === 'fault-injection' && <div className="card-visual"><FaultMetrics /></div>}
    </article>
  );
}
