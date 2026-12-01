import { useState } from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import Visual from '../3D/Visual.jsx';
import { Reveal, Socials } from '../components/Elements.jsx';
import { profile } from '../data/data.js';

export default function Contact() {
  const [draftReady, setDraftReady] = useState(false);

  function compose(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio enquiry from ${data.get('name').trim()}`);
    const body = encodeURIComponent(`${data.get('message').trim()}\n\n${data.get('name').trim()}\n${data.get('email').trim()}`);
    setDraftReady(true);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return <div className="contact-grid">
    <Reveal>
      <form className="contact-form detail-card" onSubmit={compose}>
        <h2>Send a message</h2>
        <label htmlFor="full-name">Name</label>
        <input id="full-name" name="name" autoComplete="name" placeholder="Your name" required pattern=".*\S.*" />
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={6} placeholder="What would you like to talk about?" required />
        <button className="action action-filled" type="submit">Open email draft<ArrowUpRight size={16} aria-hidden="true" /></button>
        <p className="form-feedback" role="status">{draftReady ? 'If your email app opened, review and send your draft there. You can also use the email link.' : 'The form opens a draft in your email app.'}</p>
      </form>
    </Reveal>
    <div className="contact-aside">
      <Visual kind="contact" className="contact-visual" />
      <Socials />
      <a className="action resume" href={profile.resume} download>Download Resume<Download size={16} aria-hidden="true" /></a>
    </div>
  </div>;
}
