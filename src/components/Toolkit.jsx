import { motion } from 'framer-motion'
import { toolkit } from '../data/profile.js'
import { ease } from '../lib/motion.js'
import Chapter from './Chapter.jsx'

const col = { hide: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } }

export default function Toolkit() {
  return (
    <Chapter id="toolkit" num="05" label="Toolkit" title={['The tools', 'I reach for.']}>
      <motion.div
        className="tools"
        initial="hide"
        whileInView="show"
        viewport={{ once: true, margin: '-80px 0px' }}
        transition={{ staggerChildren: 0.08 }}
      >
        {toolkit.map((g) => (
          <motion.div key={g.group} variants={col}>
            <h3 className="tools__group">{g.group}</h3>
            <ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </motion.div>
        ))}
      </motion.div>
    </Chapter>
  )
}
