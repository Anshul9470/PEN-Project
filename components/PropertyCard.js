// components/PropertyCard.js
'use client'
import { Bed, Bath, Home, MapPin, ExternalLink, Heart } from 'lucide-react'
import PriceReductionBadge from './PriceReductionBadge'
import { useEffect, useState } from 'react'
import { isSaved, toggleProperty } from '@/lib/savedStore'
import '@/styles/property-card.css'

export default function PropertyCard({ property }) {
  const [saved, setSaved] = useState(false)
  const [imageError, setImageError] = useState(false)

  useEffect(() => {
    setSaved(isSaved(property.id))
    const sync = () => setSaved(isSaved(property.id))
    window.addEventListener('saved:changed', sync)
    return () => window.removeEventListener('saved:changed', sync)
  }, [property.id])

  return (
    <div className="pcard">
      {/* Image */}
      <div className="pcard-media">
        <img
          src={imageError ? '/placeholder.jpg' : property.image}
          alt={property.title}
          className="pcard-img"
          onError={() => setImageError(true)}
        />

        {/* Price Reduction Badge */}
        {property.priceReduction && <PriceReductionBadge reduction={property.priceReduction} />}

        {/* Source */}
        <div className="pcard-source">{property.source}</div>

        {/* Save */}
        <button
          onClick={() => { toggleProperty(property); setSaved(isSaved(property.id)) }}
          className={`pcard-save ${saved ? 'active' : ''}`}
          aria-pressed={saved}
          aria-label={saved ? 'Saved' : 'Save'}
          title={saved ? 'Remove from saved' : 'Save property'}
        >
          <Heart className="heart" size={20} />
        </button>
      </div>

      {/* Body */}
      <div className="pcard-body">
        {/* Price */}
        <div style={{ marginBottom: 16 }}>
          <h3 className="pcard-price">{property.priceFormatted}</h3>
          {property.originalPrice && property.priceReduction && (
            <p className="pcard-price-was">Was £{property.originalPrice.toLocaleString()}</p>
          )}
        </div>

        {/* Address */}
        <p className="pcard-address">
          <MapPin size={16} color="#2563eb" style={{ marginTop: 2, flexShrink: 0 }} />
          <span className="text">{property.address}</span>
        </p>

        {/* Facts */}
        <div className="pcard-facts">
          <span className="pcard-fact">
            <Bed size={20} color="#2563eb" /> <b>{property.bedrooms}</b> beds
          </span>
          <span className="pcard-fact">
            <Bath size={20} color="#2563eb" /> <b>{property.bathrooms}</b> baths
          </span>
          <span className="pcard-fact">
            <Home size={20} color="#2563eb" /> <span style={{ fontSize: 12, color:'#0f172a' }}>{property.propertyType}</span>
          </span>
        </div>

        {/* Features */}
        {property.features?.length > 0 && (
          <div className="pcard-feats">
            {property.features.slice(0, 3).map((f, i) => (
              <span key={i} className="pcard-chip">{f}</span>
            ))}
          </div>
        )}

        {/* Description */}
        <p className="pcard-desc">
          {property.shortDescription || property.description}
        </p>

        {/* CTA */}
        <a
          href={property.link}
          target="_blank"
          rel="noopener noreferrer"
          className="pcard-cta"
        >
          View on Rightmove <ExternalLink size={16} />
        </a>
      </div>
    </div>
  )
}
