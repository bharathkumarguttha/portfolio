import { profile } from '../content.js'

export default function Footer() {
  return (
    <footer className="shell site-footer">
      <span>{profile.name}</span>
      <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
    </footer>
  )
}
