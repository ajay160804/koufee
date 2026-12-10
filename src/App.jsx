import Navbar from './components/Navbar'
import HeroBanner from './components/HeroBanner'
import Hero from './components/Hero'
import Menu from './components/Menu'
import FloatingAction from './components/FloatingAction'
import { Strip, Ulasan, Kunjungi, Footer } from './components/Sections'
import { useScrollMotion } from './hooks/useScrollMotion'

export default function App() {
  useScrollMotion()

  return (
    <>
      <Navbar />
      <div className="top">
        <HeroBanner />
        <Hero />
      </div>
      <main>
        <Strip />
        <Menu />
        <Ulasan />
        <Kunjungi />
      </main>
      <Footer />
      <FloatingAction />
    </>
  )
}
