// components/SearchBar.js
'use client'
import { useState } from 'react'
import { Search, MapPin } from 'lucide-react'
import '@/styles/searchbar.css'

export default function SearchBar({ onSearch, initialLocation = '' }) {
  const [location, setLocation] = useState(initialLocation)
  const [isSearching, setIsSearching] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!location.trim()) return
    setIsSearching(true)
    await onSearch?.(location)
    setIsSearching(false)
  }

  const quickSearch = async (city) => {
    setLocation(city)
    setIsSearching(true)
    await onSearch?.(city)
    setIsSearching(false)
  }

  return (
    <div className="searchwrap">
      <form onSubmit={handleSubmit} className="searchform">
        <div className="searchbar">
          <div className="searchbar-icon">
            <MapPin size={24} />
          </div>

          <input
            type="text"
            placeholder="Enter location: postcode, city or area (e.g., SW1A 1AA, London, Manchester)"
            className="search-input"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            disabled={isSearching}
          />

          <button
            type="submit"
            disabled={isSearching || !location.trim()}
            className="search-btn"
          >
            {isSearching ? (
              <>
                <div className="spinner" />
                Searching...
              </>
            ) : (
              <>
                <Search size={20} />
                Search
              </>
            )}
          </button>
        </div>

        <div className="quickrow">
          <span className="quicklabel">Quick search:</span>
          {['London', 'Manchester', 'Birmingham', 'Leeds', 'Bristol', 'Edinburgh'].map((city) => (
            <button
              key={city}
              type="button"
              className="quickchip"
              onClick={() => quickSearch(city)}
              disabled={isSearching}
            >
              {city}
            </button>
          ))}
        </div>
      </form>
    </div>
  )
}
