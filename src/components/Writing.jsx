import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { writing, profile } from '../data/profile.js'
import { ArrowIcon } from './Icons.jsx'

export default function Writing() {
  return (
    <Section
      id="writing"
      index="03"
      title="Writing"
      aside={
        <a href={profile.socials.medium} target="_blank" rel="noreferrer" className="link-text">
          All on Medium <ArrowIcon />
        </a>
      }
    >
      <ul className="posts">
        {writing.map((p, i) => (
          <Reveal as="li" key={p.url} delay={i * 0.05}>
            <a className="post" href={p.url} target="_blank" rel="noreferrer">
              <span className="post__num">{String(i + 1).padStart(2, '0')}</span>
              <span className="post__title">{p.title}</span>
              <span className="post__date">{p.date}</span>
              <span className="post__go" aria-hidden>
                <ArrowIcon />
              </span>
            </a>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
