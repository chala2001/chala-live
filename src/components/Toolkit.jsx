import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { toolkit, certifications, profile } from '../data/profile.js'
import { ArrowIcon } from './Icons.jsx'

const all = toolkit.flatMap((t) => t.items)
const half = Math.ceil(all.length / 2)
const rows = [all.slice(0, half), all.slice(half)]

function Marquee({ items, reverse }) {
  // Two copies side by side; the track slides by exactly one copy and loops.
  return (
    <div className={`marquee ${reverse ? 'marquee--rev' : ''}`}>
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <span className="marquee__set" key={copy} aria-hidden={copy === 1}>
            {items.map((t) => (
              <span key={t} className="marquee__item">
                {t}
                <span className="marquee__sep">✦</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Toolkit() {
  return (
    <Section id="toolkit" index="05" title="Toolkit">
      <Reveal className="marquees">
        <Marquee items={rows[0]} />
        <Marquee items={rows[1]} reverse />
      </Reveal>

      <Reveal className="certs" delay={0.08}>
        <p className="certs__label">Certified in</p>
        <ul className="certs__list">
          {certifications.map((c) => (
            <li key={c.name} className="cert">
              <span className="cert__name">{c.name}</span>
              <span className="cert__issuer">{c.issuer}</span>
            </li>
          ))}
        </ul>
        <a href={profile.certificationsUrl} target="_blank" rel="noreferrer" className="link-text">
          All certifications <ArrowIcon />
        </a>
      </Reveal>
    </Section>
  )
}
