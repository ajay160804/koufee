import Navbar from './components/Navbar'
import HeroBanner from './components/HeroBanner'
import Hero from './components/Hero'
import Menu from './components/Menu'
import FloatingAction from './components/FloatingAction'
import { Strip, Ulasan, Kunjungi, Footer } from './components/Sections'
import { useScrollMotion } from './hooks/useScrollMotion'
import { useLandingData } from './hooks/useLandingData'

export default function App() {
  const landing = useLandingData()
  useScrollMotion(landing.revision)

  return (
    <>
      <Navbar waLink={landing.waLink} />
      <div className="top">
        <HeroBanner slides={landing.slides} />
        <Hero
          hero={landing.hero}
          openingHours={landing.openingHours}
          priceRange={landing.priceRange}
          addressShort={landing.addressShort}
          waLink={landing.waLink}
        />
      </div>
      <main>
        <Strip socialProof={landing.socialProof} />
        <Menu
          categories={landing.menuCategories}
          section={landing.menuSection}
          mapsLink={landing.mapsLink}
        />
        <Ulasan
          reviewLink={landing.reviewLink}
          outletName={landing.outletName}
          addressShort={landing.addressShort}
        />
        <Kunjungi
          section={landing.reservationSection}
          waLink={landing.waLink}
          mapsLink={landing.mapsLink}
          addressFull={landing.addressFull}
          openingHours={landing.openingHours}
          phoneDisplay={landing.phoneDisplay}
          phoneTel={landing.phoneTel}
          igHandle={landing.igHandle}
          igUrl={landing.igUrl}
        />
      </main>
      <Footer tagline={landing.footerTagline} />
      <FloatingAction waLink={landing.waLink} />
    </>
  )
}
