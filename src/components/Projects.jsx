import { motion } from 'framer-motion'
import { projects } from '../data/profile.js'
import { ease } from '../lib/motion.js'
import Chapter from './Chapter.jsx'

const SPANS = [7, 5, 5, 7, 6, 6]
const HUES = [196, 168, 232, 210, 262, 184]

const onMove = (e) => {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  const px = (e.clientX - r.left) / r.width
  const py = (e.clientY - r.top) / r.height
  el.style.setProperty('--mx', (px - 0.5).toFixed(3))
  el.style.setProperty('--my', (py - 0.5).toFixed(3))
  el.style.setProperty('--px', `${(px * 100).toFixed(1)}%`)
  el.style.setProperty('--py', `${(py * 100).toFixed(1)}%`)
}
const onLeave = (e) => {
  e.currentTarget.style.setProperty('--mx', 0)
  e.currentTarget.style.setProperty('--my', 0)
}

export default function Projects() {
  return (
    <Chapter id="projects" num="04" label="Projects" title={['Things I', 'have shipped.']}>
      <ul className="projects">
        {projects.map((p, i) => (
          <motion.li
            key={p.name}
            className="project"
            style={{ '--span': SPANS[i], '--hue': HUES[i] }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px 0px' }}
            transition={{ duration: 1, ease, delay: (i % 2) * 0.1 }}
          >
            <a href={p.repo} target="_blank" rel="noopener noreferrer" onMouseMove={onMove} onMouseLeave={onLeave}>
              <span className="project__art" aria-hidden />
              <span className="project__lines" aria-hidden>
                <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
                  {Array.from({ length: 9 }).map((_, k) => (
                    <path key={k} d={`M-20,${40 + k * 30} C100,${10 + k * 34} 220,${90 + k * 28} 420,${30 + k * 32}`} />
                  ))}
                </svg>
              </span>
              <span className="project__sheen" aria-hidden />
              <span className="project__body">
                <span className="project__kind">{p.kind}</span>
                <span className="project__name">{p.name}</span>
                <span className="project__desc">{p.description}</span>
                <span className="project__tags">{p.tags.join('  ·  ')}</span>
              </span>
              <span className="project__go" aria-hidden>↗</span>
            </a>
          </motion.li>
        ))}
      </ul>
    </Chapter>
  )
}
