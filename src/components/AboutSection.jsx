import { about } from '../data/projects.js';

export default function AboutSection() {
  return (
    <section id="about" className="page-section about-section">
      <div>
        <h2>About</h2>
        <p>{about}</p>
      </div>
      <img src="/newphoto.jpeg" alt="Jordi Lopez" width="1039" height="1013" loading="lazy" decoding="async" />
    </section>
  );
}
