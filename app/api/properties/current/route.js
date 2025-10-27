import { NextResponse } from 'next/server';

const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY; // Add to .env.local

const IMAGES = {
  'flat': 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1',
  'house': 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1',
  'detached': 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1',
  'semi-detached': 'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1',
  'terraced': 'https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1'
};

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const location = searchParams.get('location');

    console.log('🏘️ Fetching CURRENT listings for:', location);

    if (!location) {
      return NextResponse.json({ success: false, error: 'Location required' }, { status: 400 });
    }

    // Try RapidAPI first (current listings)
    if (RAPIDAPI_KEY) {
      try {
        console.log('🔑 Using RapidAPI for current listings...');
        
        const response = await fetch(
          `https://uk-real-estate.p.rapidapi.com/properties/list?location=${encodeURIComponent(location)}&limit=50`,
          {
            method: 'GET',
            headers: {
              'X-RapidAPI-Key': RAPIDAPI_KEY,
              'X-RapidAPI-Host': 'uk-real-estate.p.rapidapi.com'
            }
          }
        );

        if (response.ok) {
          const data = await response.json();
          
          if (data.properties && data.properties.length > 0) {
            const properties = data.properties.map((item, i) => ({
              id: item.id || `rapid-${i}`,
              address: item.address || item.displayAddress,
              postcode: item.postcode,
              price: item.price?.amount || item.price,
              propertyType: item.propertyType?.toLowerCase() || 'house',
              bedrooms: item.bedrooms || 2,
              bathrooms: item.bathrooms || 1,
              listedDate: item.addedOn || new Date().toISOString().split('T')[0],
              image: item.images?.[0] || IMAGES[item.propertyType?.toLowerCase()] || IMAGES['house'],
              description: item.description || `${item.bedrooms} bed ${item.propertyType}`,
              agentName: item.agent?.name || 'Estate Agent',
              agentPhone: item.agent?.phone,
              dataSource: 'RapidAPI - Current Listings',
              isRealData: true,
              isLiveData: true
            }));

            console.log(`✅ RapidAPI: Found ${properties.length} LIVE listings`);

            return NextResponse.json({
              success: true,
              location,
              count: properties.length,
              properties,
              dataSource: 'RapidAPI - LIVE Current Listings',
              timestamp: new Date().toISOString()
            });
          }
        }
      } catch (rapidError) {
        console.log('⚠️ RapidAPI failed, falling back to Land Registry:', rapidError.message);
      }
    }

    // Fallback to Land Registry (sold data)
    console.log('🏛️ Falling back to Land Registry (sold data)...');
    
    const lrResponse = await fetch(
      `https://landregistry.data.gov.uk/data/ppi/transaction-record.json?propertyAddress.town=${encodeURIComponent(location)}&_limit=50`,
      { headers: { 'Accept': 'application/json' }, cache: 'no-store' }
    );

    if (lrResponse.ok) {
      const lrData = await lrResponse.json();
      
      if (lrData.result?.items?.length) {
        const typeMap = { 'D': 'detached', 'S': 'semi-detached', 'T': 'terraced', 'F': 'flat', 'O': 'house' };
        
        const properties = lrData.result.items.map((item, i) => {
          const paon = item.propertyAddress?.paon || '';
          const street = item.propertyAddress?.street || '';
          const town = item.propertyAddress?.town || '';
          const postcode = item.propertyAddress?.postcode || '';
          
          const typeCode = item.propertyType || 'O';
          const propertyType = typeMap[typeCode] || 'house';
          const soldPrice = item.pricePaid || 0;
          
          const bedrooms = soldPrice < 200000 ? 2 : soldPrice < 350000 ? 3 : 4;

          return {
            id: `lr-${i}`,
            address: `${paon} ${street}, ${town}`,
            postcode,
            price: soldPrice,
            propertyType,
            bedrooms,
            bathrooms: bedrooms > 3 ? 2 : 1,
            soldDate: item.transactionDate,
            listedDate: new Date().toISOString().split('T')[0],
            image: IMAGES[propertyType] || IMAGES['house'],
            description: `${bedrooms} bed ${propertyType}. Sold for £${soldPrice.toLocaleString()}.`,
            dataSource: 'HM Land Registry - Sold Data',
            isRealData: true,
            isLiveData: false
          };
        });

        console.log(`✅ Land Registry: Found ${properties.length} sold properties`);

        return NextResponse.json({
          success: true,
          location,
          count: properties.length,
          properties,
          dataSource: 'HM Land Registry - Recent Sold Prices (No live listings available)',
          timestamp: new Date().toISOString()
        });
      }
    }

    return NextResponse.json({
      success: false,
      error: `No data available for ${location}`
    }, { status: 404 });

  } catch (error) {
    console.error('❌ API Error:', error);
    return NextResponse.json({ 
      success: false, 
      error: error.message 
    }, { status: 500 });
  }
}
