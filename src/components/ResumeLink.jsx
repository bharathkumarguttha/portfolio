const resumeUrl = import.meta.env.BASE_URL + 'Bharath-Kumar-Guttha-Resume.pdf'

export default function ResumeLink({ className }) {
  return (
    <a className={className} href={resumeUrl} download>
      Resume <span aria-hidden="true">↓</span>
    </a>
  )
}
