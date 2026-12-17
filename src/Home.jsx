import Header from './components/Header'
import Hero from './components/Hero'
import PropertyTypes from './components/propertyTypes'
import WhyChooseUs from './components/WhyChooseUs'
import LatestProperties from './components/LatestProperties'
import Services from './components/services'
import Testimonials from './components/testimonials'
import Footer from './components/Footer'

function Home() {
  return (
    <>
      <Header />
      <Hero />
      <PropertyTypes />
      <WhyChooseUs />
      <LatestProperties />
      <Services />
      <Testimonials />
      <Footer />
    </>
  )
}

export default Home