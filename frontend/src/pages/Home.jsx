import Header from '../components/Header/Header.jsx'
import About from '../sections/About/About.jsx'
import ConsultationIncludes from '../sections/ConsultationIncludes/ConsultationIncludes.jsx'
import ConsultationTypes from '../sections/ConsultationTypes/ConsultationTypes.jsx'
import FAQ from '../sections/FAQ/FAQ.jsx'
import FinalCTA from '../sections/FinalCTA/FinalCTA.jsx'
import Footer from '../sections/Footer/Footer.jsx'
import Hero from '../sections/Hero/Hero.jsx'
import Philosophy from '../sections/Philosophy/Philosophy.jsx'
import Process from '../sections/Process/Process.jsx'
import Reviews from '../sections/Reviews/Reviews.jsx'
import Services from '../sections/Services/Services.jsx'
import TrustStrip from '../sections/TrustStrip/TrustStrip.jsx'
import { useScrollReveal } from '../hooks/useScrollReveal.js'
import WhatsAppButton from '../components/WhatsAppButton/WhatsAppButton.jsx'

function Home() {
  useScrollReveal()

  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <About />
        <Services />
        <Philosophy />
        <Process />
        <ConsultationIncludes />
        <Reviews />
        <ConsultationTypes />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default Home
