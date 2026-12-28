export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="shell split">
        <h2 id="about-title">About me</h2>
        <div className="about-copy">
          <p>I’m a full-stack engineer with a front-end focus. I build React and TypeScript applications for complex enterprise workflows, pairing reusable interfaces and predictable state management with Python APIs and service integrations.</p>
          <p>My recent work includes conversational AI with Azure AI Foundry, Azure AI Agents, and Azure AI Search. I use retrieval-augmented generation (RAG) to bring relevant enterprise data into model responses and stream those responses to React. I also build in error handling and retries so users can recover when a request fails.</p>
          <div className="education">
            <p className="eyebrow">Education</p>
            <h3>Bachelor of Technology in Computer Science</h3>
            <p>Mahaveer Institute of Science and Technology · June 2014</p>
          </div>
        </div>
      </div>
    </section>
  )
}
