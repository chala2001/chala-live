import Reveal from './Reveal.jsx'
import { profile } from '../data/profile.js'
import { ArrowIcon } from './Icons.jsx'

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal>
          <span className="section__index">06</span>
          <h2 className="contact__title">
            Say <em>hello.</em>
          </h2>
          <p className="contact__text">For infrastructure, open source, or something I wrote.</p>
          <a className="contact__mail" href={`mailto:${profile.email}`}>
            {profile.email} <ArrowIcon />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
