import Navbar from './components/Navbar'
import HeroBanner from './components/HeroBanner'
import Hero from './components/Hero'
import Menu from './components/Menu'
import { Strip, Marquee, Ulasan, Kunjungi, Footer } from './components/Sections'
import { useScrollMotion } from './hooks/useScrollMotion'

export default function App() {
  useScrollMotion()

  return (
    <>
      <div className="scroll-bar" aria-hidden="true" />
      <Navbar />
      <HeroBanner />
      <Hero />
      <main>
        <Strip />
        <Marquee />
        <Menu />
        <Ulasan />
        <Kunjungi />
      </main>
      <Footer />
    </>
  )
}
