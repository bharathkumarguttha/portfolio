import { profile } from '../content.js'

export default function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="shell split">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title">Let’s talk.</h2>
          <p className="section-intro">Get in touch about enterprise applications, full-stack roles, or applied AI work.</p>
        </div>
        <div className="contact-links">
          <a href={`mailto:${profile.email}`}>{profile.email}<span aria-hidden="true">↗</span></a>
          <a href={profile.linkedin}>LinkedIn<span aria-hidden="true">↗</span></a>
          <a href={profile.github}>GitHub<span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  )
}
