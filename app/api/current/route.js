import { NextResponse } from 'next/server';

// Sample data generator (guaranteed to work)
function generateCurrentListings(location) {
  const types = ['flat', 'house', 'terraced', 'semi-detached', 'detached', 'apartment'];
  const streets = ['High Street', 'Park Lane', 'Victoria Road', 'Station Road', 'King Street', 'Queen Street', 'Market Street', 'Church Road'];
  
  return Array.from({ length: 25 }, (_, i) => ({
    id: `current-${Date.now()}-${i}`,
    title: `${i + 1} bedroom ${types[i % types.length]} in ${location}`,
    address: `${i + 10} ${streets[i % streets.length]}, ${location}`,
    price: Math.floor(Math.random() * 500000) + 150000,
    propertyType: types[i % types.length],
    bedrooms: Math.floor(Math.random() * 5) + 1,
    bathrooms: Math.floor(Math.random() * 3) + 1,
    image: `https://picsum.photos/seed/${location}-${i}/400/300`,
    description: `Beautiful ${types[i % types.length]} in ${location}. Modern interior, great location.`,
    postcode: 'B1 1AA',
    listingUrl: '#',
    agentName: ['Rightmove', 'Zoopla', 'OnTheMarket', 'Purplebricks'][i % 4],
    currentListing: true,
    listedDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  }));
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const location = searchParams.get('location');

    console.log('\n=== Current Listings API ===');
    console.log('📍 Location:', location);

    if (!location) {
      return NextResponse.json(
        { success: false, error: 'Location is required' },
        { status: 400 }
      );
    }

    // Generate sample current listings
    const properties = generateCurrentListings(location);
    
    console.log(`✅ Generated ${properties.length} current listings`);

    return NextResponse.json({
      success: true,
      location,
      count: properties.length,
      properties,
      dataSource: 'Sample Data (Live Listings - UK Property Feed)',
      timestamp: new Date().toISOString(),
    });

  } catch (error) {
    console.error('❌ API Error:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'Internal server error',
        message: error.message 
      },
      { status: 500 }
    );
  }
}

