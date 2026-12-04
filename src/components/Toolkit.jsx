import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { toolkit, certifications, profile } from '../data/profile.js'
import { ArrowIcon } from './Icons.jsx'

export default function Toolkit() {
  return (
    <Section id="toolkit" index="05" title="Toolkit">
      <div className="toolkit">
        <Reveal className="toolkit__stack">
          {toolkit.map((t) => (
            <div key={t.group} className="toolkit__line">
              <span className="toolkit__group">{t.group}</span>
              <span className="toolkit__items">{t.items.join('  ·  ')}</span>
            </div>
          ))}
        </Reveal>
        <Reveal className="toolkit__certs" delay={0.08}>
          <p className="toolkit__label">Certifications</p>
          <ul>
            {certifications.map((c) => (
              <li key={c.name}>
                {c.name}
                <span>{c.issuer}</span>
              </li>
            ))}
          </ul>
          <a href={profile.certificationsUrl} target="_blank" rel="noreferrer" className="link-text">
            All certifications <ArrowIcon />
          </a>
        </Reveal>
      </div>
    </Section>
  )
}
