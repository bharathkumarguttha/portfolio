export default function ProjectCard({ project }) {
  return (
    <article className="project-card" id={project.id} tabIndex={-1}>
      <div className={`project-visual project-visual-${project.id}`} aria-hidden="true">
        <div className="project-graphic"><i /><i /><i /><i /><i /></div>
      </div>
      <div className="project-content">
        <p className="eyebrow">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="project-summary">{project.summary}</p>
        <ul className="tags" aria-label="Technologies">
          {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <details>
          <summary aria-label={`My contribution to ${project.title}`}>My contribution <span aria-hidden="true" /></summary>
          <p>{project.contribution}</p>
        </details>
      </div>
    </article>
  )
}
