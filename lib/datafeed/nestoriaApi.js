// ✅ FREE Nestoria API - No registration needed
const NESTORIA_BASE_URL = 'https://api.nestoria.co.uk/api'

export async function fetchNestoriaListings(location, listingType = 'buy') {
  try {
    console.log('📡 Calling Nestoria API for:', location)
    
    const params = new URLSearchParams({
      country: 'uk',
      pretty: '1',
      action: 'search_listings',
      encoding: 'json',
      listing_type: listingType, // 'buy' or 'rent'
      place_name: location,
      number_of_results: '20'
    })

    const url = `${NESTORIA_BASE_URL}?${params}`
    console.log('🔗 API URL:', url)

    const response = await fetch(url, {
      headers: {
        'Accept': 'application/json',
      },
      cache: 'no-store'
    })

    console.log('📊 Response status:', response.status)
    
    if (!response.ok) {
      throw new Error(`Nestoria API returned status ${response.status}`)
    }
    
    const data = await response.json()
    console.log('✅ Nestoria response:', data)
    
    if (data.response && data.response.listings) {
      const listings = data.response.listings.map(listing => ({
        id: listing.lister_url || `listing-${Math.random()}`,
        title: listing.title,
        address: listing.title || `${listing.bedroom_number} bed in ${listing.town}`,
        price: listing.price || 0,
        propertyType: listing.property_type || 'property',
        bedrooms: listing.bedroom_number || 0,
        bathrooms: listing.bathroom_number || 1,
        image: listing.img_url || listing.thumb_url || null,
        description: listing.summary || '',
        postcode: listing.post_town || location,
        listingUrl: listing.lister_url,
        latitude: listing.latitude,
        longitude: listing.longitude,
        agentName: listing.datasource_name || 'Estate Agent',
        currentListing: true,
        listedDate: new Date().toISOString().split('T')[0]
      }))
      
      console.log(`✅ Mapped ${listings.length} listings`)
      return listings
    }
    
    console.log('⚠️ No listings in response')
    return []
    
  } catch (error) {
    console.error('❌ Nestoria Error:', error)
    throw error
  }
}

