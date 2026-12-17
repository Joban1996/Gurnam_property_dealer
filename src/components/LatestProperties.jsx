import PropertyCard from "./PropertyCard"
import { Link } from 'react-router-dom'

function LatestProperties() {
    const properties = [
  {
    id: 1,
    name: "Modern Family House",
    price: "₹85 Lakh",
    bedrooms: 3,
    bathrooms: 2,
    kitchen: 1,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9"
  },
  {
    id: 2,
    name: "Luxury Villa",
    price: "₹1.2 Crore",
    bedrooms: 4,
    bathrooms: 3,
    kitchen: 1,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"
  },
  {
    id: 3,
    name: "Residential Apartment",
    price: "₹55 Lakh",
    bedrooms: 2,
    bathrooms: 2,
    kitchen: 1,
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea"
  },
  {
    id: 4,
    name: "Premium House",
    price: "₹95 Lakh",
    bedrooms: 3,
    bathrooms: 2,
    kitchen: 1,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
  },
];
  return (
    <section id="properties" className="latest-properties">

      <div className="latest-properties-header">
        <div>
          <h2>Explore Our Latest Properties</h2>
          <p>
            Discover properties that match your lifestyle and budget.
          </p>
        </div>
        <Link to="/properties">See All Properties</Link>
      </div>
      <div className="latest-properties-grid">
        {
            properties.map((property)=>(
                <PropertyCard
                key={property.id}
                property={property}
                />
            ))
        }
</div>

    </section>
  )
}

export default LatestProperties
