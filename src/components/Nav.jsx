import { navLinks, profile } from '../data/profile.js'
import { scrollToId } from '../lib/motion.js'
import { openPalette } from './CommandPalette.jsx'

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)

export default function Nav() {
  return (
    <header className="nav">
      <a className="nav__brand" href="#top" onClick={(e) => { e.preventDefault(); window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
        {profile.name}
      </a>
      <nav className="nav__links" aria-label="Sections">
        {navLinks.map((l) => (
          <a key={l.id} href={`#${l.id}`} onClick={(e) => { e.preventDefault(); scrollToId(l.id) }}>
            {l.label}
          </a>
        ))}
      </nav>
      <button className="nav__cmd" onClick={openPalette} aria-label="Open command palette">
        <span>Search</span>
        <kbd>{isMac ? '⌘ K' : 'Ctrl K'}</kbd>
      </button>
    </header>
  )
}
