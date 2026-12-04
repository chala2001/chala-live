import { motion } from 'framer-motion'
import { experience, education } from '../data/profile.js'
import { ease } from '../lib/motion.js'
import Chapter from './Chapter.jsx'

const row = {
  hide: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease } },
}
const rule = { hide: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.4, ease } } }

function Row({ period, children, current }) {
  return (
    <motion.li className="work__row" initial="hide" whileInView="show" viewport={{ once: true, margin: '-80px 0px' }} transition={{ staggerChildren: 0.1 }}>
      <motion.span className="work__rule" variants={rule} aria-hidden />
      <motion.p className="work__period" variants={row}>
        {current && <span className="live" aria-hidden />}
        {period}
      </motion.p>
      <motion.div className="work__main" variants={row}>{children}</motion.div>
    </motion.li>
  )
}

export default function Work() {
  return (
    <Chapter id="work" num="01" label="Work" title={['Where the', 'systems live.']}>
      <ol className="work">
        {experience.map((e) => (
          <Row key={e.role + e.company} period={e.period} current={e.current}>
            <h3 className="work__role">{e.role}</h3>
            <p className="work__co">
              {e.company}
              {e.formerly && <span> (formerly {e.formerly})</span>}
              <i>·</i>
              {e.location}
            </p>
            {e.points && (
              <ul className="work__points">
                {e.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            )}
          </Row>
        ))}
        <Row period={education.period}>
          <h3 className="work__role">{education.degree}</h3>
          <p className="work__co">{education.school}<i>·</i>{education.detail}</p>
        </Row>
      </ol>
    </Chapter>
  )
}
