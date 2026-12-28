export const profile = {
  name: 'Bharath Kumar Guttha',
  email: 'bharathkumar.guttha@gmail.com',
  linkedin: 'https://www.linkedin.com/in/bharath-kumar-guttha-38961b107/',
  github: 'https://github.com/bharathkumarguttha',
}

export const projects = [
  {
    id: 'optimization',
    category: 'Energy & analytics',
    title: 'Biogas portfolio optimization',
    summary: 'A web interface for evaluating supply, demand, and deal scenarios previously modeled in Excel.',
    contribution: 'I built reusable React and TypeScript components for the scenario workflow, integrated gRPC services, and handled application state, validation, and errors so users could evaluate portfolio options in the browser.',
    stack: ['React', 'TypeScript', 'Redux', 'gRPC'],
  },
  {
    id: 'conversational-ai',
    category: 'Applied AI',
    title: 'Enterprise conversational AI',
    summary: 'A chatbot that answers natural-language questions using context retrieved from enterprise data.',
    contribution: 'I built the React chatbot and FastAPI endpoints, integrated Azure AI Foundry and Azure AI Agents, and used Azure AI Search to retrieve context for the model. I streamed responses to the UI with Server-Sent Events and implemented state, retries, and error handling.',
    stack: ['React', 'FastAPI', 'Azure AI', 'RAG', 'SSE'],
  },
  {
    id: 'modernization',
    category: 'Application modernization',
    title: 'Enterprise web modernization',
    summary: 'Reusable React interfaces and Python services for modernizing legacy application workflows.',
    contribution: 'I built features across the UI and API, connecting reusable React and Redux components with Python REST services. I implemented data validation, handled errors, and added unit tests to support maintainable workflows.',
    stack: ['React', 'Redux', 'Python', 'REST APIs'],
  },
]

export const experience = [
  {
    company: 'Zeus Solutions Inc',
    role: 'Front-End Developer',
    dates: 'Started Aug 2024',
    description: 'Built React and TypeScript workflows for an energy portfolio optimization application. Developed React and FastAPI features for an enterprise chatbot with contextual retrieval and streamed responses.',
  },
  {
    company: 'Invesco India Pvt Ltd',
    role: 'Front-End Developer',
    dates: 'Jun 2023 – Sep 2023',
    description: 'Built responsive React and Tailwind CSS components for a financial advice platform and integrated REST APIs for onboarding and planning workflows.',
  },
  {
    company: 'IBM India Pvt Ltd',
    role: 'Full Stack Developer',
    dates: 'Aug 2021 – Mar 2023',
    description: 'Modernized legacy workflows with reusable React and Redux components and Python REST services, including validation, error handling, and unit tests.',
  },
  {
    company: 'Cognizant Technology Solutions India Pvt Ltd',
    role: 'Front-End Developer',
    dates: 'Nov 2018 – Aug 2021',
    description: 'Translated designs into modular React components for healthcare case management and tested component behavior with Jest and Enzyme.',
  },
  {
    company: 'Aricent Technologies (Holdings) Ltd',
    role: 'Application Developer',
    dates: 'Jan 2018 – Nov 2018',
    description: 'Implemented Java and Spring REST services for an upgraded network equipment configuration application and tested backend functionality with JUnit.',
  },
  {
    company: 'Accenture Solutions Pvt Ltd',
    role: 'Application Development Analyst',
    dates: 'Apr 2015 – Jan 2018',
    description: 'Tested web and mobile workflows and built a JavaFX tool for running test suites and automatically reporting defects through Jira and HP ALM APIs.',
  },
]

export const skills = [
  {
    title: 'Front-end engineering',
    items: ['React', 'TypeScript', 'JavaScript', 'Redux', 'HTML & CSS', 'Tailwind CSS', 'KendoReact'],
  },
  {
    title: 'Backend & integration',
    items: ['Python', 'FastAPI', 'Java', 'Spring REST', 'REST APIs', 'gRPC', 'Server-Sent Events'],
  },
  {
    title: 'Applied AI & search',
    items: ['Azure AI Foundry', 'Azure AI Agents', 'Azure AI Search', 'LLM integration', 'RAG'],
    projectLink: { id: 'conversational-ai', label: 'See the conversational AI project' },
  },
  {
    title: 'Testing & delivery',
    items: ['Jest', 'Enzyme', 'JUnit', 'QA automation', 'Git', 'Agile / Scrum'],
  },
]
