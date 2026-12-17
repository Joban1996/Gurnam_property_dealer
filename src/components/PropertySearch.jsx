import './PropertySearch.css'
import { useState } from 'react'

function PropertySearch() {
    const [listingType, setListingType] = useState('Buy')
  return (
    <section className="property-search">
      <h1>Find Your Perfect Property</h1>
      <p>Explore properties available for buying and renting.</p>
      <div className="listing-tabs">
  <button onClick={() => setListingType('Buy')}>
    Buy
  </button>

  <button onClick={() => setListingType('Rent')}>
    Rent
  </button>
</div>

<p>Selected: {listingType}</p>
    </section>
  )
}

export default PropertySearch