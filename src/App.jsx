import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Experience from './components/Experience.jsx'
import OpenSource from './components/OpenSource.jsx'
import Writing from './components/Writing.jsx'
import Projects from './components/Projects.jsx'
import Toolkit from './components/Toolkit.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import './App.css'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <OpenSource />
        <Writing />
        <Projects />
        <Toolkit />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
