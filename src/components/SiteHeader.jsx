import { directLinks } from '../data/projects.js';

export function DirectLinks() {
  return <>{directLinks.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</>;
}

const sections = [
  ['Featured', 'featured'],
  ['Skills', 'skills'],
  ['Experience', 'experience'],
  ['Selected work', 'projects'],
  ['About', 'about'],
  ['Contact', 'contact'],
];

export default function SiteHeader({ home }) {
  return (
    <header className="site-header shell">
      <a className="site-name" href={home ? '#home' : '/'}>Jordi Lopez <span aria-hidden="true">/</span></a>
      <nav className="section-nav" aria-label="Main navigation">
        {sections.map(([label, id]) => <a key={id} href={`${home ? '' : '/'}#${id}`}>{label}</a>)}
        <a className="button secondary nav-resume" href={directLinks[0][1]}>Resume</a>
      </nav>
    </header>
  );
}
