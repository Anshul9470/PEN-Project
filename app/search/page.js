'use client'

import { useState, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import SearchBar from '@/components/SearchBar'
import Filters from '@/components/Filters'
import PropertyCard from '@/components/PropertyCard'
import Header from '@/components/Header'
import { AlertCircle, Info, Download } from 'lucide-react'
import '@/styles/search-page.css'

export default function SearchPage() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const [properties, setProperties] = useState([])
  const [insights, setInsights] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [totalResults, setTotalResults] = useState(0)
  const [note, setNote] = useState(null)
  const [dataType, setDataType] = useState('current')

  const location = searchParams.get('location') || ''

  const handleSearch = async (newLocation, additionalFilters = {}) => {
    const params = new URLSearchParams(searchParams)
    params.set('location', newLocation)
    Object.entries(additionalFilters).forEach(([k, v]) => {
      if (v) params.set(k, v)
      else params.delete(k)
    })
    router.push(`/search?${params.toString()}`)
  }

  const handleFilterChange = (filters) => {
    handleSearch(location, filters)
  }

  const exportToCSV = () => {
    if (properties.length === 0) {
      alert('No properties to export')
      return
    }
    
    const headers = ['Address', 'Price', 'Type', 'Bedrooms', 'Bathrooms', 'Date']
    const rows = properties.map(p => [
      `"${p.address}"`,
      p.price || 'N/A',
      p.propertyType || 'N/A',
      p.bedrooms || 'N/A',
      p.bathrooms || 'N/A',
      p.soldDate || p.date || 'N/A'
    ])
    
    const csvContent = [headers.join(','), ...rows.map(row => row.join(','))].join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `properties-${location}-${dataType}-${new Date().toISOString().split('T')[0]}.csv`
    link.click()
  }

  // ✅ FETCH PROPERTIES
  useEffect(() => {
    const fetchProperties = async () => {
      if (!location) return
      
      setLoading(true)
      setError(null)
      setNote(null)
      
      try {
        console.log(`🔍 Fetching ${dataType} data for:`, location)
        
        const endpoint = dataType === 'current' 
          ? `/api/properties/current?location=${encodeURIComponent(location)}`
          : `/api/properties/search?location=${encodeURIComponent(location)}`
        
        console.log('📡 API Endpoint:', endpoint)
        
        const res = await fetch(endpoint, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          cache: 'no-store'
        })
        
        console.log('📊 Response status:', res.status)
        
        const contentType = res.headers.get('content-type')
        
        if (!contentType || !contentType.includes('application/json')) {
          throw new Error(`API returned non-JSON response`)
        }
        
        const data = await res.json()
        console.log('✅ Data received:', data)
        
        if (data.success && data.properties && data.properties.length > 0) {
          setProperties(data.properties)
          setTotalResults(data.count || data.properties.length)
          setNote(`✅ Found ${data.properties.length} properties - ${data.dataSource}`)
          setError(null)
        } else {
          throw new Error(data.error || `No properties found`)
        }
      } catch (e) {
        console.error('❌ Fetch error:', e)
        setError(e.message)
        setProperties([])
        setTotalResults(0)
      } finally {
        setLoading(false)
      }
    }
    
    if (location) {
      fetchProperties()
    }
  }, [location, dataType])

  // ✅ CALCULATE INSIGHTS
  useEffect(() => {
    if (properties.length > 0) {
      const prices = properties.map(p => p.price).filter(p => p > 0)
      
      if (prices.length > 0) {
        const avgPrice = Math.round(prices.reduce((a, b) => a + b, 0) / prices.length)
        const sortedPrices = [...prices].sort((a, b) => a - b)
        const medianPrice = sortedPrices[Math.floor(sortedPrices.length / 2)]
        
        const propertyTypes = properties.reduce((acc, p) => {
          const type = p.propertyType || 'Unknown'
          acc[type] = (acc[type] || 0) + 1
          return acc
        }, {})

        setInsights({
          success: true,
          location,
          insights: {
            averagePrice: `£${avgPrice.toLocaleString()}`,
            medianPrice: `£${medianPrice.toLocaleString()}`,
            minPrice: `£${sortedPrices[0].toLocaleString()}`,
            maxPrice: `£${sortedPrices[sortedPrices.length - 1].toLocaleString()}`,
            totalProperties: properties.length,
            propertyTypes
          }
        })
      }
    } else {
      setInsights(null)
    }
  }, [properties, location])

  return (
    <div className="page">
      <Header />

      <div className="container">
        <div className="section">
          <SearchBar onSearch={(loc) => handleSearch(loc, {})} initialLocation={location} />
        </div>

        {/* Toggle Buttons */}
        <div style={{ 
          display: 'flex', 
          gap: '12px', 
          marginBottom: '24px',
          padding: '0 20px',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <button
            onClick={() => setDataType('current')}
            disabled={loading}
            style={{
              padding: '14px 28px',
              background: dataType === 'current' ? '#3b82f6' : 'white',
              color: dataType === 'current' ? 'white' : '#64748b',
              border: `2px solid ${dataType === 'current' ? '#3b82f6' : '#e2e8f0'}`,
              borderRadius: '10px',
              fontWeight: '700',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontSize: '1rem',
              transition: 'all 0.2s',
              boxShadow: dataType === 'current' ? '0 4px 6px rgba(59, 130, 246, 0.2)' : 'none'
            }}
          >
            📊 Recent Sales
          </button>
          
          <button
            onClick={() => setDataType('sold')}
            disabled={loading}
            style={{
              padding: '14px 28px',
              background: dataType === 'sold' ? '#3b82f6' : 'white',
              color: dataType === 'sold' ? 'white' : '#64748b',
              border: `2px solid ${dataType === 'sold' ? '#3b82f6' : '#e2e8f0'}`,
              borderRadius: '10px',
              fontWeight: '700',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontSize: '1rem',
              transition: 'all 0.2s',
              boxShadow: dataType === 'sold' ? '0 4px 6px rgba(59, 130, 246, 0.2)' : 'none'
            }}
          >
            📈 All-Time Sales
          </button>
        </div>

        {/* Data Disclaimer */}
        {!loading && properties.length > 0 && (
          <div style={{
            background: '#fff7ed',
            border: '2px solid #fb923c',
            borderRadius: '12px',
            padding: '16px 20px',
            marginBottom: '24px',
            display: 'flex',
            gap: '14px',
            alignItems: 'start'
          }}>
            <Info size={22} color="#ea580c" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong style={{ color: '#9a3412', fontSize: '0.95rem', display: 'block', marginBottom: '6px' }}>
                📊 About This Data
              </strong>
              <p style={{ margin: 0, color: '#7c2d12', fontSize: '0.9rem', lineHeight: '1.5' }}>
                This shows SOLD properties from HM Land Registry. These are NOT current listings for sale.
              </p>
            </div>
          </div>
        )}

        {/* Market Insights */}
        {insights && insights.success && !loading && (
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '24px',
            marginBottom: '24px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            border: '1px solid #e2e8f0'
          }}>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              marginBottom: '20px',
              flexWrap: 'wrap',
              gap: '12px'
            }}>
              <div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1e293b', margin: 0, marginBottom: '6px' }}>
                  {dataType === 'current' ? '📊 Recent Sales Data' : '📈 Historical Sales Data'} - {insights.location}
                </h2>
                <p style={{ fontSize: '0.875rem', color: '#64748b', margin: 0 }}>
                  Based on actual property sales from HM Land Registry
                </p>
              </div>
              <button onClick={exportToCSV} style={{
                display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 18px',
                background: '#10b981', color: 'white', border: 'none', borderRadius: '8px',
                cursor: 'pointer', fontSize: '14px', fontWeight: '600'
              }}>
                <Download size={18} /> Export CSV
              </button>
            </div>
            
            {/* Stats Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '16px',
              marginBottom: '20px'
            }}>
              <div style={{ background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)', padding: '18px', borderRadius: '10px' }}>
                <div style={{ fontSize: '0.75rem', color: '#1e40af', marginBottom: '8px', fontWeight: '600' }}>AVG SOLD PRICE</div>
                <div style={{ fontSize: '1.6rem', fontWeight: 'bold', color: '#1e3a8a' }}>{insights.insights.averagePrice}</div>
              </div>
              
              <div style={{ background: 'linear-gradient(135deg, #e9d5ff 0%, #d8b4fe 100%)', padding: '18px', borderRadius: '10px' }}>
                <div style={{ fontSize: '0.75rem', color: '#7c3aed', marginBottom: '8px', fontWeight: '600' }}>MEDIAN PRICE</div>
                <div style={{ fontSize: '1.6rem', fontWeight: 'bold', color: '#6b21a8' }}>{insights.insights.medianPrice}</div>
              </div>
              
              <div style={{ background: 'linear-gradient(135deg, #fed7aa 0%, #fdba74 100%)', padding: '18px', borderRadius: '10px' }}>
                <div style={{ fontSize: '0.75rem', color: '#c2410c', marginBottom: '8px', fontWeight: '600' }}>PROPERTIES SOLD</div>
                <div style={{ fontSize: '1.6rem', fontWeight: 'bold', color: '#9a3412' }}>{insights.insights.totalProperties}</div>
              </div>

              <div style={{ background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)', padding: '18px', borderRadius: '10px' }}>
                <div style={{ fontSize: '0.75rem', color: '#047857', marginBottom: '8px', fontWeight: '600' }}>PRICE RANGE</div>
                <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#065f46', lineHeight: '1.3' }}>
                  {insights.insights.minPrice}<br/><span style={{ fontSize: '0.7rem' }}>to</span><br/>{insights.insights.maxPrice}
                </div>
              </div>
            </div>

            {/* Property Types */}
            {Object.keys(insights.insights.propertyTypes).length > 0 && (
              <div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: '600', marginBottom: '14px', color: '#475569' }}>
                  Property Types (Sold)
                </h3>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  {Object.entries(insights.insights.propertyTypes).map(([type, count]) => (
                    <span key={type} style={{
                      background: '#f1f5f9',
                      padding: '8px 16px',
                      borderRadius: '20px',
                      fontSize: '0.875rem',
                      color: '#475569',
                      border: '1px solid #e2e8f0',
                      fontWeight: '500'
                    }}>
                      {type}: <strong>{count}</strong>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Note Banner */}
        {note && !loading && (
          <div style={{ background: '#e0f2fe', border: '1px solid #0ea5e9', borderRadius: '8px', padding: '14px 18px', marginBottom: '18px', display: 'flex', gap: '12px', alignItems: 'start' }}>
            <Info size={20} color="#0284c7" style={{ flexShrink: 0, marginTop: 2 }} />
            <p style={{ margin: 0, color: '#075985', fontSize: '0.925rem', fontWeight: '500' }}>{note}</p>
          </div>
        )}

        <div className="layout">
          <aside className="aside">
            <Filters onFilterChange={handleFilterChange} initialFilters={Object.fromEntries(searchParams)} />
          </aside>

          <main className="main">
            {!loading && !error && properties.length > 0 && (
              <div style={{ marginBottom: '24px' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1e293b', marginBottom: '8px' }}>
                  {totalResults.toLocaleString()} Properties Sold in {location}
                </h2>
                <p style={{ color: '#64748b', fontSize: '0.95rem', margin: 0 }}>
                  {dataType === 'current' ? 'Recent sales from last 12 months' : 'All historical property sales'}
                </p>
              </div>
            )}

            {loading && (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '80px 20px' }}>
                <div style={{
                  border: '4px solid #f3f4f6',
                  borderTop: '4px solid #3b82f6',
                  borderRadius: '50%',
                  width: '56px',
                  height: '56px',
                  animation: 'spin 1s linear infinite',
                  marginBottom: '20px'
                }} />
                <p style={{ color: '#64748b', fontSize: '1.05rem', fontWeight: '500' }}>
                  Loading property data...
                </p>
              </div>
            )}

            {error && !loading && (
              <div style={{ background: '#fee2e2', border: '2px solid #ef4444', borderRadius: '10px', padding: '20px' }}>
                <div style={{ display: 'flex', gap: '14px', alignItems: 'start', marginBottom: '16px' }}>
                  <AlertCircle size={24} color="#ef4444" style={{ flexShrink: 0 }} />
                  <div>
                    <h3 style={{ fontWeight: 'bold', color: '#7f1d1d', marginBottom: 6, fontSize: '1.1rem' }}>Error Loading Data</h3>
                    <p style={{ color: '#b91c1c', margin: 0, marginBottom: '12px', fontSize: '0.95rem' }}>{error}</p>
                  </div>
                </div>
                <button
                  onClick={() => window.location.reload()}
                  style={{ padding: '10px 20px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' }}
                >
                  Reload Page
                </button>
              </div>
            )}

            {!loading && !error && properties.length > 0 && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
                {properties.map((p) => <PropertyCard key={p.id} property={p} />)}
              </div>
            )}

            {!loading && !error && properties.length === 0 && location && (
              <div style={{ textAlign: 'center', padding: '80px 20px', background: '#f8fafc', borderRadius: '12px', border: '2px dashed #e2e8f0' }}>
                <div style={{ fontSize: '5rem', marginBottom: '20px' }}>📊</div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#475569', marginBottom: '10px' }}>
                  No sales data found
                </h3>
                <p style={{ color: '#64748b', fontSize: '1rem' }}>
                  Try searching in a different location
                </p>
              </div>
            )}
          </main>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}


