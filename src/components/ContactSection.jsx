import { useForm, ValidationError } from '@formspree/react';
import { contactEmail } from '../data/projects.js';
import { DirectLinks } from './SiteHeader.jsx';

export default function ContactSection() {
  const [state, handleSubmit] = useForm('mkgzwaqz');

  return (
    <section id="contact" className="page-section contact-section">
      <div>
        <h2>Contact</h2>
        <p>Use the form or email me directly at <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>
        <nav className="contact-links" aria-label="Contact and profiles"><DirectLinks /></nav>
      </div>
      {state.succeeded ? (
        <p className="form-success" role="status">Thanks for reaching out. I’ll follow up soon.</p>
      ) : (
        <form onSubmit={handleSubmit} action="https://formspree.io/f/mkgzwaqz" method="post" className="contact-form">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" autoComplete="name" required />
          <ValidationError prefix="Name" field="name" errors={state.errors} />
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
          <ValidationError prefix="Email" field="email" errors={state.errors} />
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="5" required />
          <ValidationError prefix="Message" field="message" errors={state.errors} />
          <input type="hidden" name="_gotcha" />
          <button className="button primary" type="submit" disabled={state.submitting}>{state.submitting ? 'Sending…' : 'Send message'}</button>
          <div role="status"><ValidationError errors={state.errors} /></div>
        </form>
      )}
    </section>
  );
}
