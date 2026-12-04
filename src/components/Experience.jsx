import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { experience, education } from '../data/profile.js'

export default function Experience() {
  return (
    <Section id="work" index="01" title="Work">
      <ol className="rows">
        {experience.map((job, i) => (
          <Reveal as="li" key={job.company} className="row" delay={i * 0.05}>
            <span className="row__meta">{job.period}</span>
            <div className="row__body">
              <h3 className="row__title">
                {job.role}
                <span className="row__at"> · {job.company}</span>
                {job.current && <span className="tag tag--live">Current</span>}
              </h3>
              {job.formerly && <p className="row__note">Formerly {job.formerly}</p>}
              {job.points && (
                <ul className="row__points">
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        ))}
        <Reveal as="li" className="row">
          <span className="row__meta">{education.period}</span>
          <div className="row__body">
            <h3 className="row__title">
              {education.degree}
              <span className="row__at"> · {education.school}</span>
            </h3>
            <p className="row__note">{education.detail}</p>
          </div>
        </Reveal>
      </ol>
    </Section>
  )
}
