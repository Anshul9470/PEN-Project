'use client';

import { useState } from 'react';

export default function PropertySearchAdvanced() {
  const [searchParams, setSearchParams] = useState({
    location: 'London',
    postcode: '',
    minPrice: '',
    maxPrice: '',
  });
  
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async () => {
    setLoading(true);
    setError(null);

    try {
      const queryParams = new URLSearchParams();
      if (searchParams.location) queryParams.append('location', searchParams.location);
      if (searchParams.postcode) queryParams.append('postcode', searchParams.postcode);
      if (searchParams.minPrice) queryParams.append('minPrice', searchParams.minPrice);
      if (searchParams.maxPrice) queryParams.append('maxPrice', searchParams.maxPrice);

      const response = await fetch(`/api/properties/search?${queryParams}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.success) {
        setResults(data);
      } else {
        throw new Error(data.error || 'Search failed');
      }
      
    } catch (err) {
      console.error('Search error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Search Form */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-2xl font-bold mb-4">UK Property Search</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium mb-2">Location</label>
            <input
              type="text"
              value={searchParams.location}
              onChange={(e) => setSearchParams({...searchParams, location: e.target.value})}
              className="w-full border rounded px-3 py-2"
              placeholder="e.g., London, Manchester"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Postcode</label>
            <input
              type="text"
              value={searchParams.postcode}
              onChange={(e) => setSearchParams({...searchParams, postcode: e.target.value.toUpperCase()})}
              className="w-full border rounded px-3 py-2"
              placeholder="e.g., SW1A 1AA"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Min Price (£)</label>
            <input
              type="number"
              value={searchParams.minPrice}
              onChange={(e) => setSearchParams({...searchParams, minPrice: e.target.value})}
              className="w-full border rounded px-3 py-2"
              placeholder="100000"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Max Price (£)</label>
            <input
              type="number"
              value={searchParams.maxPrice}
              onChange={(e) => setSearchParams({...searchParams, maxPrice: e.target.value})}
              className="w-full border rounded px-3 py-2"
              placeholder="500000"
            />
          </div>
        </div>

        <button
          onClick={handleSearch}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 font-semibold"
        >
          {loading ? 'Searching...' : 'Search Properties'}
        </button>
      </div>

      {/* Error Display */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <p className="text-red-800"><strong>Error:</strong> {error}</p>
        </div>
      )}

      {/* Results */}
      {results && (
        <div>
          <div className="mb-6">
            <h3 className="text-xl font-bold">Found {results.metadata.totalFound} properties</h3>
            <p className="text-gray-600">Data sources: {results.metadata.sources.join(', ')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.properties.map((property) => (
              <div key={property.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
                <div className="h-40 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white">
                  <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
                  </svg>
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-gray-800 mb-2">{property.address}</h4>
                  <p className="text-2xl font-bold text-green-600 mb-3">
                    £{property.price.toLocaleString()}
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-center">
                      {property.propertyType}
                    </span>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-center">
                      {property.tenure}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Sold: {new Date(property.date).toLocaleDateString('en-GB')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
