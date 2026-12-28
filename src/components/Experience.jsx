import { experience } from '../content.js'

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title" tabIndex={-1}>
      <div className="shell split">
        <div>
          <p className="eyebrow">Career timeline</p>
          <h2 id="experience-title">Experience</h2>
          <p className="section-intro">From test automation and Java services to React architecture, full-stack delivery, and AI integration.</p>
        </div>
        <ol className="timeline">
          {experience.map(({ company, role, dates, description }) => (
            <li key={company}>
              <p className="date">{dates}</p>
              <h3>{role}</h3>
              <p className="company">{company}</p>
              <p className="timeline-description">{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
