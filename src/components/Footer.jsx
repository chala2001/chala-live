import { profile } from '../data/profile.js'
import { isMac } from './Effects.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>© {new Date().getFullYear()} {profile.name} · {profile.location}</span>
        <span className="footer__kbd">
          <kbd>{isMac() ? '⌘' : 'Ctrl'}</kbd>
          <kbd>K</kbd> anywhere
        </span>
        <nav aria-label="Elsewhere">
          <a href={profile.socials.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.socials.medium} target="_blank" rel="noreferrer">Medium</a>
        </nav>
      </div>
    </footer>
  )
}
