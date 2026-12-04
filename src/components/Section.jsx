import Reveal from './Reveal.jsx'

// Every section shares one header: a number, a title and an optional aside.
export default function Section({ id, index, title, aside, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <Reveal className="section__head">
          <span className="section__index">{index}</span>
          <h2 className="section__title">{title}</h2>
          {aside && <span className="section__aside">{aside}</span>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}
