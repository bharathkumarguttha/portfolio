import { profile } from '../content.js'
import ResumeLink from './ResumeLink.jsx'

const heroUrl = import.meta.env.BASE_URL + 'hero-sculpture.webp'

export default function Hero() {
  return (
    <section className="shell hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-name"><span aria-hidden="true" />{profile.name}</p>
        <h1 id="hero-title">Full-stack engineer<span className="hero-accent">Front-end focus.</span></h1>
        <p className="hero-description">
          I build React and TypeScript applications for complex business workflows, with experience across Python APIs, enterprise modernization, and applied AI.
        </p>
        <div className="actions">
          <a className="button button-primary" href="#projects">
            View projects <span aria-hidden="true">↗</span>
          </a>
          <ResumeLink className="button button-outline" />
        </div>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <img src={heroUrl} alt="" width="1254" height="1254" fetchPriority="high" />
      </div>
    </section>
  )
}
