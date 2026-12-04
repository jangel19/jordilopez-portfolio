import { experiences } from '../data/projects.js';

export default function ExperienceSection() {
  return (
    <section id="experience" className="page-section">
      <h2>Experience</h2>
      <ol className="timeline">
        {experiences.map((item) => (
          <li className="timeline-entry" key={item.organization}>
            <div className="timeline-heading">
              <h3>
                {item.organizationUrl ? <a href={item.organizationUrl}>{item.organization}</a> : item.organization}
              </h3>
              <p>{item.role}</p>
              <p className="meta">{item.detail}</p>
            </div>
            {(item.summary || item.points || item.link) && (
              <div className="timeline-description">
                {item.summary && <p>{item.summary}</p>}
                {item.points && <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>}
                {item.link && <a href={item.link[0]}>{item.link[1]}</a>}
              </div>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
