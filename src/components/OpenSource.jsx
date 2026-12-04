import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { openSource } from '../data/profile.js'

export default function OpenSource() {
  return (
    <Section id="opensource" index="02" title="Open source" aside="Upstream contributions">
      <div className="ledger">
        {openSource.map((c, i) => {
          const [org, name] = c.repo.split('/')
          return (
            <Reveal key={c.repo} className="ledger__row" delay={i * 0.05}>
              <div className="ledger__repo">
                <a href={`https://github.com/${c.repo}`} target="_blank" rel="noreferrer">
                  <span className="ledger__org">{org}/</span>
                  {name}
                </a>
                <span className="ledger__stars">★ {c.stars}</span>
              </div>
              <p className="ledger__note">{c.note}</p>
              <div className="ledger__prs">
                {c.prs.map((n) => (
                  <a
                    key={n}
                    className={`pr ${c.status === 'review' ? 'pr--review' : ''}`}
                    href={`https://github.com/${c.repo}/pull/${n}`}
                    target="_blank"
                    rel="noreferrer"
                    title={c.status === 'review' ? 'In review' : 'Merged'}
                  >
                    #{n}
                  </a>
                ))}
                {c.status === 'review' && <span className="ledger__state">in review</span>}
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
