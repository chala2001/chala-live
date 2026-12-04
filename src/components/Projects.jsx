import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { projects } from '../data/profile.js'
import { ArrowIcon } from './Icons.jsx'

export default function Projects() {
  return (
    <Section id="projects" index="04" title="Selected projects">
      <div className="projects">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={(i % 3) * 0.06}>
            <a className="project" href={p.repo} target="_blank" rel="noreferrer">
              <span className="project__kind">{p.kind}</span>
              <h3 className="project__name">
                {p.name} <ArrowIcon className="project__arrow" />
              </h3>
              <p className="project__desc">{p.description}</p>
              <span className="project__tags">{p.tags.join(' · ')}</span>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
