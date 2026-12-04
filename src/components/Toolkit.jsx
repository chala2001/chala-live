import { motion } from 'framer-motion'
import { toolkit, certifications, profile } from '../data/profile.js'
import { ease } from '../lib/motion.js'
import Chapter from './Chapter.jsx'

const col = { hide: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } } }

export default function Toolkit() {
  return (
    <Chapter id="toolkit" num="05" label="Toolkit" title={['The tools', 'I reach for.']}>
      <motion.div
        className="tools"
        initial="hide"
        whileInView="show"
        viewport={{ once: true, margin: '-80px 0px' }}
        transition={{ staggerChildren: 0.1 }}
      >
        {toolkit.map((g) => (
          <motion.div key={g.group} variants={col}>
            <h3 className="tools__group">{g.group}</h3>
            <ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </motion.div>
        ))}
      </motion.div>
      <motion.div className="certs" variants={col} initial="hide" whileInView="show" viewport={{ once: true, margin: '-80px 0px' }}>
        <h3 className="tools__group">Certifications</h3>
        <ul>
          {certifications.map((c) => (
            <li key={c.name}><span>{c.name}</span><em>{c.issuer}</em></li>
          ))}
        </ul>
        <a className="link" href={profile.certificationsUrl} target="_blank" rel="noopener noreferrer">All certifications <span aria-hidden>↗</span></a>
      </motion.div>
    </Chapter>
  )
}
