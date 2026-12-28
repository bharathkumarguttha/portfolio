import { skills } from '../content.js'

export default function Skills() {
  return (
    <section id="skills" className="section section-work" aria-labelledby="skills-title" tabIndex={-1}>
      <div className="shell">
        <h2 id="skills-title">Technical skills</h2>
        <div className="skills-grid">
          {skills.map(({ title, items, projectLink }) => (
            <article key={title} className="skill-card">
              <h3>{title}</h3>
              <ul className="tags">
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
              {projectLink && (
                <a className="skill-link" href={`#${projectLink.id}`}>{projectLink.label} <span aria-hidden="true">↗</span></a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
