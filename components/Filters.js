// components/Filters.js
'use client'
import { useState, useMemo } from 'react'
import { SlidersHorizontal, X, TrendingDown } from 'lucide-react'
import '@/styles/filters.css'

export default function Filters({ onFilterChange, initialFilters = {} }) {
  const [filters, setFilters] = useState({
    minPrice: initialFilters.minPrice || '',
    maxPrice: initialFilters.maxPrice || '',
    bedrooms: initialFilters.bedrooms || '',
    propertyType: initialFilters.propertyType || 'all',
    keywords: initialFilters.keywords || '',
    sortBy: initialFilters.sortBy || 'newest',
    radius: initialFilters.radius || '5'
  })
  const [showMobile, setShowMobile] = useState(false)

  const handleChange = (key, value) => {
    const next = { ...filters, [key]: value }
    setFilters(next)
    onFilterChange?.(next)
  }

  const clearFilters = () => {
    const cleared = {
      minPrice: '',
      maxPrice: '',
      bedrooms: '',
      propertyType: 'all',
      keywords: '',
      sortBy: 'newest',
      radius: '5'
    }
    setFilters(cleared)
    onFilterChange?.(cleared)
  }

  const quickRanges = useMemo(() => ([
    { label: 'Under £250k', min: '0', max: '250000' },
    { label: '£250k - £500k', min: '250000', max: '500000' },
    { label: '£500k - £1M', min: '500000', max: '1000000' },
    { label: 'Over £1M', min: '1000000', max: '' }
  ]), [])

  return (
    <div className="filters">
      {/* Mobile toggle */}
      <button
        type="button"
        className="filters-toggle"
        onClick={() => setShowMobile(v => !v)}
      >
        <span style={{ display:'flex', alignItems:'center', gap:8 }}>
          <SlidersHorizontal size={20} />
          Filters
        </span>
        <span className="hint">{showMobile ? 'Hide' : 'Show'}</span>
      </button>

      <div className={`filters-body ${showMobile ? 'open' : ''}`}>
        {/* Title bar */}
        <div className="filters-titlebar">
          <h3 className="filters-title">
            <SlidersHorizontal size={20} color="#2563eb" />
            Filters
          </h3>
          <button type="button" className="filters-clear" onClick={clearFilters}>
            <X size={16} />
            Clear All
          </button>
        </div>

        {/* Sort By - Most Reduced */}
        <div className="filters-section filters-section--reduced">
          <label className="label">
            <TrendingDown size={20} color="#ef4444" />
            Sort By
          </label>
          <select
            className="filters-select"
            value={filters.sortBy}
            onChange={(e) => handleChange('sortBy', e.target.value)}
          >
            <option value="most-reduced">🔥 Most Reduced</option>
            <option value="newest">🆕 Newest First</option>
            <option value="price-asc">💰 Price: Low to High</option>
            <option value="price-desc">💎 Price: High to Low</option>
          </select>
        </div>

        {/* Price range */}
        <div className="filters-section">
          <label>Price Range</label>
          <div className="filters-grid-2">
            <input
              type="number"
              placeholder="Min £"
              className="filters-input"
              value={filters.minPrice}
              onChange={(e) => handleChange('minPrice', e.target.value)}
            />
            <input
              type="number"
              placeholder="Max £"
              className="filters-input"
              value={filters.maxPrice}
              onChange={(e) => handleChange('maxPrice', e.target.value)}
            />
          </div>

          <div className="filters-quick">
            {quickRanges.map(r => (
              <button
                key={r.label}
                type="button"
                className="filters-chip"
                onClick={() => {
                  handleChange('minPrice', r.min)
                  handleChange('maxPrice', r.max)
                }}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {/* Bedrooms */}
        <div className="filters-section">
          <label>Bedrooms</label>
          <select
            className="filters-select"
            value={filters.bedrooms}
            onChange={(e) => handleChange('bedrooms', e.target.value)}
          >
            <option value="">Any</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
            <option value="5">5+</option>
          </select>
        </div>

        {/* Property Type */}
        <div className="filters-section">
          <label>Property Type</label>
          <select
            className="filters-select"
            value={filters.propertyType}
            onChange={(e) => handleChange('propertyType', e.target.value)}
          >
            <option value="all">All Types</option>
            <option value="houses">Houses</option>
            <option value="flats">Flats</option>
            <option value="bungalows">Bungalows</option>
          </select>
        </div>

        {/* Keywords */}
        <div className="filters-section" style={{
          background:'#fffbeb', border:'2px solid var(--yellow-200)', padding:16, borderRadius:10
        }}>
          <label style={{ fontWeight:800, marginBottom:12, display:'block' }}>🔍 Keyword Search</label>
          <input
            type="text"
            placeholder="e.g., garden, parking, garage"
            className="filters-input"
            value={filters.keywords}
            onChange={(e) => handleChange('keywords', e.target.value)}
          />
          <p className="filters-note">Popular: garden, parking, garage, balcony, ensuite</p>
        </div>

        {/* Radius */}
        <div className="filters-section">
          <label>
            Search Radius: {filters.radius} mile{filters.radius !== '1' ? 's' : ''}
          </label>
          <input
            type="range"
            min="1"
            max="40"
            step="1"
            className="filters-range"
            value={filters.radius}
            onChange={(e) => handleChange('radius', e.target.value)}
          />
          <div className="filters-scale">
            <span>1mi</span>
            <span>40mi</span>
          </div>
        </div>
      </div>
    </div>
  )
}

