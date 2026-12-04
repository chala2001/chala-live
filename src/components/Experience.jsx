import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { experience, education } from '../data/profile.js'

export default function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })

  const rows = [
    ...experience,
    { role: education.degree, company: education.school, period: education.period, note: education.detail, edu: true },
  ]

  return (
    <Section id="work" index="01" title="Work">
      <ol className="timeline" ref={ref}>
        <span className="timeline__rail" aria-hidden />
        <motion.span className="timeline__fill" style={{ scaleY }} aria-hidden />
        {rows.map((job, i) => (
          <Reveal as="li" key={job.company + job.role} className={`tl ${job.current ? 'tl--current' : ''}`} delay={i * 0.05}>
            <span className="tl__dot" aria-hidden />
            <span className="tl__period">{job.period}</span>
            <h3 className="tl__title">
              {job.role}
              {job.current && <span className="tag tag--live">Current</span>}
            </h3>
            <p className="tl__company">
              {job.company}
              {job.formerly && <span> · formerly {job.formerly}</span>}
              {job.note && <span> · {job.note}</span>}
            </p>
            {job.points && (
              <ul className="tl__points">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
