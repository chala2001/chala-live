import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { projects } from '../data/profile.js'
import { ArrowIcon } from './Icons.jsx'

// Large projects first: they fill the top row of the bento grid.
const ordered = [...projects].sort((a, b) => (b.size === 'lg') - (a.size === 'lg'))

const track = (e) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export default function Projects() {
  return (
    <Section id="projects" index="04" title="Selected projects">
      <div className="bento">
        {ordered.map((p, i) => (
          <Reveal key={p.name} className={`bento__cell ${p.size === 'lg' ? 'is-lg' : ''}`} delay={(i % 4) * 0.06}>
            <a className="project" href={p.repo} target="_blank" rel="noreferrer" onPointerMove={track}>
              <span className="project__kind">{p.kind}</span>
              <h3 className="project__name">{p.name}</h3>
              <p className="project__desc">{p.description}</p>
              <span className="project__foot">
                <span className="project__tags">{p.tags.join(' · ')}</span>
                <span className="project__arrow">
                  <ArrowIcon />
                </span>
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
