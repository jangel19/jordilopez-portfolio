import { directLinks, faultResearch, headline, projectPath, subline } from '../data/projects.js';
import Topography from './Topography.jsx';

export default function LandingSection() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <Topography />
      <div className="hero-copy">
        <p className="hero-kicker">Firmware · Wearables · Edge AI</p>
        <h1 id="hero-title">{headline}</h1>
        <p className="hero-intro">{subline}</p>
        <div className="hero-actions">
          <a className="button primary" href={projectPath(faultResearch)}>Fault-injection research</a>
          <a className="button secondary" href={directLinks[0][1]}>Resume</a>
        </div>
      </div>
    </section>
  );
}
