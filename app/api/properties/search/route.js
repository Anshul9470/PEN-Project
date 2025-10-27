import { NextResponse } from 'next/server';

const REAL_PROPERTY_IMAGES = {
  'F': ['https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1',
        'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1',
        'https://images.pexels.com/photos/2119714/pexels-photo-2119714.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1'],
  'D': ['https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1',
        'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1',
        'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1'],
  'S': ['https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1',
        'https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1'],
  'T': ['https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1',
        'https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1'],
  'O': ['https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1',
        'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1']
}

function getRealPropertyImage(typeCode, index) {
  const images = REAL_PROPERTY_IMAGES[typeCode] || REAL_PROPERTY_IMAGES['O']
  return images[index % images.length]
}

// Sample realistic data (used when Land Registry fails)
function generateSampleData(location) {
  const realStreets = {
    'Birmingham': [
      { street: 'Broad Street', postcode: 'B1 2HG', area: 'City Centre' },
      { street: 'Hagley Road', postcode: 'B16 8QY', area: 'Edgbaston' },
      { street: 'Bristol Road', postcode: 'B29 6NA', area: 'Selly Oak' },
      { street: 'Pershore Road', postcode: 'B30 2UG', area: 'Stirchley' },
      { street: 'Coventry Road', postcode: 'B10 0UG', area: 'Small Heath' }
    ],
    'Manchester': [
      { street: 'Deansgate', postcode: 'M3 2BW', area: 'City Centre' },
      { street: 'Oxford Road', postcode: 'M13 9PL', area: 'University' },
      { street: 'Wilmslow Road', postcode: 'M20 3BN', area: 'Didsbury' }
    ],
    'London': [
      { street: 'Oxford Street', postcode: 'W1D 1BS', area: 'West End' },
      { street: 'Baker Street', postcode: 'NW1 6XE', area: 'Marylebone' },
      { street: 'King\'s Road', postcode: 'SW3 4RP', area: 'Chelsea' }
    ],
    'Leeds': [
      { street: 'Briggate', postcode: 'LS1 6HD', area: 'City Centre' },
      { street: 'Headingley Lane', postcode: 'LS6 1DD', area: 'Headingley' }
    ],
    'Edinburgh': [
      { street: 'Princes Street', postcode: 'EH2 4AA', area: 'City Centre' },
      { street: 'Royal Mile', postcode: 'EH1 1SR', area: 'Old Town' }
    ]
  };

  const streets = realStreets[location] || realStreets['Birmingham'];
  const types = ['F', 'D', 'S', 'T', 'O'];
  const typeNames = { 'F': 'flat', 'D': 'detached', 'S': 'semi-detached', 'T': 'terraced', 'O': 'house' };
  
  return Array.from({ length: 25 }, (_, i) => {
    const streetData = streets[i % streets.length];
    const houseNum = Math.floor(Math.random() * 200) + 1;
    const typeCode = types[i % types.length];
    const isFlat = typeCode === 'F';
    
    let address = '';
    if (isFlat) {
      address = `Flat ${Math.floor(Math.random() * 20) + 1}, ${houseNum} ${streetData.street}, ${streetData.area}, ${location}`;
    } else {
      address = `${houseNum} ${streetData.street}, ${streetData.area}, ${location}`;
    }

    const soldPrice = Math.floor(Math.random() * 400000) + 150000;
    const soldDate = new Date();
    soldDate.setMonth(soldDate.getMonth() - Math.floor(Math.random() * 6)); // Last 6 months
    
    const monthsSince = Math.floor(Math.random() * 6);
    const estimatedValue = Math.round(soldPrice * 1.02); // 2% appreciation

    const bedrooms = isFlat 
      ? (soldPrice < 150000 ? 1 : soldPrice < 250000 ? 2 : 3)
      : (soldPrice < 200000 ? 2 : soldPrice < 350000 ? 3 : soldPrice < 500000 ? 4 : 5);

    return {
      id: `sample-${location}-${i}`,
      address: address,
      postcode: streetData.postcode,
      price: estimatedValue,
      soldPrice: soldPrice,
      priceChange: estimatedValue - soldPrice,
      propertyType: typeNames[typeCode],
      bedrooms: bedrooms,
      bathrooms: bedrooms > 3 ? 2 : 1,
      soldDate: soldDate.toISOString().split('T')[0],
      listedDate: new Date().toISOString().split('T')[0],
      tenure: Math.random() > 0.5 ? 'Freehold' : 'Leasehold',
      newBuild: Math.random() > 0.9,
      image: getRealPropertyImage(typeCode, i),
      description: `${bedrooms} bed ${typeNames[typeCode]}. Sold ${soldDate.toLocaleDateString('en-GB')} for £${soldPrice.toLocaleString()}.`,
      agentName: 'Sample Data',
      dataSource: 'Demo Data (Land Registry currently unavailable)',
      isRealData: false,
      appreciation: `+2.0%`
    };
  });
}

async function fetchLandRegistryData(location) {
  try {
    console.log('🏛️ Trying Land Registry for:', location);
    
    const response = await fetch(
      `https://landregistry.data.gov.uk/data/ppi/transaction-record.json?propertyAddress.town=${encodeURIComponent(location)}&_limit=50`,
      {
        headers: { 'Accept': 'application/json' },
        cache: 'no-store',
        signal: AbortSignal.timeout(5000) // 5 second timeout
      }
    );

    if (!response.ok) {
      console.log('⚠️ Land Registry returned error status:', response.status);
      return null;
    }

    const data = await response.json();
    
    if (!data.result?.items?.length) {
      console.log('⚠️ No data in response');
      return null;
    }

    console.log(`✅ Land Registry success: ${data.result.items.length} properties`);
    return data.result.items;
    
  } catch (error) {
    console.error('❌ Land Registry failed:', error.message);
    return null;
  }
}

function transformLandRegistryData(items) {
  const typeMap = { 'D': 'detached', 'S': 'semi-detached', 'T': 'terraced', 'F': 'flat', 'O': 'house' };
  
  return items.map((item, index) => {
    const paon = item.propertyAddress?.paon || '';
    const saon = item.propertyAddress?.saon || '';
    const street = item.propertyAddress?.street || '';
    const locality = item.propertyAddress?.locality || '';
    const town = item.propertyAddress?.town || '';
    const postcode = item.propertyAddress?.postcode || '';

    let fullAddress = '';
    if (saon) fullAddress += `${saon}, `;
    if (paon) fullAddress += `${paon} `;
    if (street) fullAddress += `${street}`;
    if (locality && locality !== town) fullAddress += `, ${locality}`;
    
    const displayAddress = `${fullAddress.trim()}, ${town}`;
    const propertyTypeCode = item.propertyType || 'O';
    const propertyType = typeMap[propertyTypeCode] || 'house';
    const soldPrice = item.pricePaid || 0;

    const soldDate = new Date(item.transactionDate);
    const monthsSince = (Date.now() - soldDate.getTime()) / (1000 * 60 * 60 * 24 * 30);
    const estimatedValue = Math.round(soldPrice * Math.pow(1.05, monthsSince / 12));

    let bedrooms = propertyType === 'flat' 
      ? (soldPrice < 150000 ? 1 : soldPrice < 250000 ? 2 : 3)
      : (soldPrice < 200000 ? 2 : soldPrice < 350000 ? 3 : soldPrice < 500000 ? 4 : 5);

    return {
      id: item['_about'] || `property-${index}`,
      address: displayAddress,
      postcode: postcode,
      price: estimatedValue,
      soldPrice: soldPrice,
      priceChange: estimatedValue - soldPrice,
      propertyType: propertyType,
      bedrooms: bedrooms,
      bathrooms: bedrooms > 3 ? 2 : 1,
      soldDate: item.transactionDate,
      listedDate: new Date().toISOString().split('T')[0],
      tenure: item.estateType === 'F' ? 'Freehold' : 'Leasehold',
      newBuild: item.newBuild === 'Y',
      image: getRealPropertyImage(propertyTypeCode, index),
      description: `${bedrooms} bed ${propertyType}. Sold ${soldDate.toLocaleDateString('en-GB')} for £${soldPrice.toLocaleString()}.`,
      agentName: 'Land Registry',
      dataSource: 'HM Land Registry',
      isRealData: true,
      appreciation: `+${(((estimatedValue - soldPrice) / soldPrice) * 100).toFixed(1)}%`
    };
  });
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const location = searchParams.get('location');

    console.log('\n========================================');
    console.log('🏘️ RECENT SALES API');
    console.log('📍 Location:', location);

    if (!location) {
      return NextResponse.json({ success: false, error: 'Location required' }, { status: 400 });
    }

    // Try Land Registry first
    const landRegistryItems = await fetchLandRegistryData(location);

    let properties = [];
    let dataSource = '';

    if (landRegistryItems?.length > 0) {
      properties = transformLandRegistryData(landRegistryItems);
      dataSource = 'HM Land Registry (Real Data)';
      console.log(`✅ Using REAL data: ${properties.length} properties`);
    } else {
      // Fallback to sample data
      properties = generateSampleData(location);
      dataSource = 'Demo Data (Land Registry unavailable - showing sample data for testing)';
      console.log(`⚠️ Using SAMPLE data: ${properties.length} properties`);
    }

    console.log('========================================\n');

    return NextResponse.json({
      success: true,
      location,
      count: properties.length,
      properties,
      dataSource,
      timestamp: new Date().toISOString(),
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store'
      }
    });

  } catch (error) {
    console.error('❌ API ERROR:', error);
    
    // Even on error, return sample data
    const location = new URL(request.url).searchParams.get('location') || 'Birmingham';
    const properties = generateSampleData(location);
    
    return NextResponse.json({
      success: true,
      location,
      count: properties.length,
      properties,
      dataSource: 'Demo Data (API Error - showing sample data)',
      timestamp: new Date().toISOString(),
    });
  }
}
