import { useEffect } from 'react';
import AboutSection from './components/AboutSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import ExperienceSection from './components/ExperienceSection.jsx';
import LandingSection from './components/LandingSection.jsx';
import ProjectCard from './components/ProjectCard.jsx';
import ProjectDetail from './components/ProjectDetail.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import { featuredProjects, pages, projectPath, selectedProjects, skills } from './data/projects.js';

const legacyAnchors = {
  builds: 'projects', work: 'projects', wearables: 'projects', AboutSection: 'about',
  research: 'imu-testbed-card', cact: 'imu-testbed-card', coop: 'experience', aim: 'experience', 'fault-sensitivity': 'experience',
};

function followFragment() {
  const hash = window.location.hash.slice(1);
  const page = pages.find(({ project }) => project && (project.id === hash || `/${project.id}` === hash));
  if (page) {
    window.location.replace(page.path);
    return;
  }
  const target = legacyAnchors[hash];
  if (target) {
    window.history.replaceState(null, '', `#${target}`);
    document.getElementById(target)?.scrollIntoView();
  }
}

function Home() {
  useEffect(() => {
    followFragment();
    window.addEventListener('hashchange', followFragment);
    return () => window.removeEventListener('hashchange', followFragment);
  }, []);

  return (
    <>
      <LandingSection />
      <div className="shell">
        <section id="featured" className="page-section">
          <h2 className="visually-hidden">Featured work</h2>
          <div className="featured-grid">
            {featuredProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
          </div>
        </section>
        <section id="skills" className="page-section">
          <h2>Skills</h2>
          <div className="skills-grid">
            {skills.map(([title, ...items]) => (
              <div key={title}>
                <h3>{title}</h3>
                <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>
        <ExperienceSection />
        <section id="projects" className="page-section">
          <h2>Selected work</h2>
          <ul className="selected-list">
            {selectedProjects.map((project) => (
              <li id={project.id === 'imu-testbed' ? 'imu-testbed-card' : project.id} key={project.id}>
                <h3><a href={projectPath(project)}>{project.title}</a></h3>
                <p>{project.summary}</p>
              </li>
            ))}
          </ul>
        </section>
        <AboutSection />
        <ContactSection />
      </div>
    </>
  );
}

export default function App({ path = '/' }) {
  const normalizedPath = path.endsWith('/') || path === '/404.html' ? path : `${path}/`;
  const page = pages.find((item) => item.path === normalizedPath);
  const home = path === '/';

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <SiteHeader home={home} />
      <main id="main-content" tabIndex={-1}>
        {home ? <Home /> : page?.project ? <ProjectDetail project={page.project} /> : (
          <div className="detail shell">
            <h1>Page not found</h1>
            <a href="/">Return to the portfolio</a>
          </div>
        )}
      </main>
      <footer className="shell site-footer">© 2026 Jordi Lopez</footer>
    </>
  );
}
