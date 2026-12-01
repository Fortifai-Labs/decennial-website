import Contact from './sections/Contact'
import Footer from './sections/Footer'
import Hero from './sections/Hero'
import Journey from './sections/Journey'
import Nav from './sections/Nav'
import Platform from './sections/Platform'
import Process from './sections/Process'
import Proof from './sections/Proof'
import Reach from './sections/Reach'
import Team from './sections/Team'

export default function App() {
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Proof />
        <Platform />
        <Process />
        <Journey />
        <Reach />
        <Team />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
