import { imuProject, selectedProjects } from '../data/projects.js';
import { FaultMetrics, FaultPropagation, OwellArchitecture, RecoveryMath } from './InstrumentVisuals.jsx';

const imuPoster = '/imu%20research.jpeg';

export default function ProjectDetail({ project }) {
  const isImu = project.id === imuProject.id;
  const isFault = project.id === 'fault-injection';
  const isOwell = project.id === 'owell';
  const isRecovery = project.id === 'physiorecovery';
  const isSelected = selectedProjects.includes(project);
  const backHref = isImu ? '/#imu-testbed-card' : isSelected ? '/#projects' : '/#featured';
  const roleSection = ['My role', project.role];
  const sections = [
    ...(isSelected ? [roleSection] : []),
    ['Problem', project.problem],
    ['Approach', project.approach],
    ...(!isSelected ? [roleSection] : []),
    ['Results', project.result],
    ['What this means for edge deployment', project.takeaway],
    ...(project.details ?? []),
  ];

  return (
    <article className="detail shell">
      <a className="back-link" href={backHref}>{isSelected ? 'Back to selected work' : 'Back to featured work'}</a>
      <header className={isImu ? 'detail-heading research-detail-heading' : 'detail-heading'}>
        <h1>{project.title}</h1>
      </header>
      {isFault && <p className="study-limit">{project.limitations}</p>}
      <div className="detail-content">
        <aside className="detail-meta" aria-label="Project information">
          {project.status && (
            <section className="detail-block">
              <h2>Status</h2>
              <p className="status" data-tone={project.statusTone}>{project.status}</p>
            </section>
          )}
          {project.type && (
            <section className="detail-block">
              <h2>Type</h2>
              <p>{project.type}</p>
            </section>
          )}
          {isImu && (
            <section className="detail-block">
              <h2>Program</h2>
              <p>{project.program}</p>
            </section>
          )}
          <section className="detail-block">
            <h2>Role</h2>
            <p>{project.roleLabel ?? project.role}</p>
          </section>
          {project.dates && (
            <section className="detail-block">
              <h2>Dates</h2>
              <p>{project.dates}</p>
            </section>
          )}
          <section className="detail-block">
            <h2>Technologies</h2>
            <ul className="tech-list">{project.tech.map((tag) => <li key={tag}>{tag}</li>)}</ul>
          </section>
          {!isSelected && project.github && (
            <section className="detail-block">
              <h2>Links</h2>
              <ul className="detail-links">
                <li><a href={project.github}>Repository on GitHub</a></li>
                {project.references?.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}
              </ul>
            </section>
          )}
        </aside>
        <div className="detail-reading">
          {isFault && (
            <section className="detail-feature">
              <h2>Effect of sign-bit flips</h2>
              <p>For each depth group, the rate is the share of initially correct predictions that turn wrong after a sign-bit flip. Each trial is evaluated against the same 32 clean-correct images. A zero means no flips in that bucket changed a correct prediction to wrong on these images.</p>
              <FaultMetrics detail />
            </section>
          )}
          {isOwell && (
            <section className="detail-feature owell-architecture">
              <h2>System architecture</h2>
              <OwellArchitecture descriptions={project.architecture} />
            </section>
          )}
          {isRecovery && <RecoveryMath />}
          <div className="detail-narrative">
            {sections.filter(([, value]) => value).map(([title, value]) => (
              <section className="detail-block" key={title}>
                <h2>{title}</h2>
                <p>{value}</p>
              </section>
            ))}
          </div>
          {isFault && <FaultPropagation />}
          {isImu && (
            <section className="detail-feature detail-poster" id="poster">
              <div className="poster-credit">
                <h2>Research poster</h2>
                <p><cite>Design of a Robotic Testbed for Measurement and Analysis of Yaw, Pitch and Roll</cite></p>
                <p>Destinee Jeanty, Hanika Purohit, and Jordi Lopez. Faculty mentors were Charles Thompson, Kavitha Chandra, and Caitlin Morris.</p>
                <p>Center for Advanced Computation and Telecommunications (CACT) and Research, Academics, and Mentoring Pathways (RAMP), UMass Lowell.</p>
                <p><a href={imuPoster}>Open full-size poster</a></p>
              </div>
              <figure className="research-poster">
                <div className="poster-crop">
                  <img src={imuPoster} alt="Three calibration plots comparing phone and BNO055 measurements for yaw, roll, and pitch." width="1440" height="1920" loading="lazy" />
                </div>
              </figure>
            </section>
          )}
          {isSelected && project.github && (
            <div className="detail-source">
              <a className="button secondary" href={project.github}>
                {isImu ? 'Integration guide on GitHub' : 'View repository on GitHub'}
              </a>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
