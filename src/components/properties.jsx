import Header from './Header'
import Footer from './Footer'
import PropertySearch from './PropertySearch'

function Properties() {
  return (
    <>
      <Header/>
      <PropertySearch/>
      <section className="properties-page">
        <h1>Explore All Properties</h1>
        <p>Find a property that matches your needs.</p>
      </section>

      <Footer />
    </>
  )
}

export default Properties