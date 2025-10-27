import { NextResponse } from 'next/server';
import { fetchLandRegistryData, fetchUKHPI } from '@/lib/datafeed/landRegistry';
import { fetchEPCByPostcode } from '@/lib/datafeed/epcApi';
import { searchCompanies } from '@/lib/datafeed/companiesHouse';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const postcode = searchParams.get('postcode');
    const location = searchParams.get('location');

    if (!postcode && !location) {
      return NextResponse.json(
        { error: 'Postcode or location required' },
        { status: 400 }
      );
    }

    console.log('Fetching comprehensive data for:', postcode || location);

    // Fetch from all FREE sources in parallel
    const [landRegistryData, epcData, hpiData] = await Promise.all([
      postcode ? fetchLandRegistryData(postcode) : Promise.resolve([]),
      postcode ? fetchEPCByPostcode(postcode) : Promise.resolve([]),
      location ? fetchUKHPI(location.toLowerCase()) : Promise.resolve([])
    ]);

    // Transform and combine data
    const properties = landRegistryData.map((item, index) => {
      // Find matching EPC data
      const matchingEPC = epcData.find(epc => 
        epc.postcode === item.propertyAddress?.postcode &&
        epc['address1']?.toLowerCase().includes(item.propertyAddress?.paon?.toLowerCase())
      );

      return {
        id: item.transactionId || `prop-${index}`,
        address: formatAddress(item.propertyAddress),
        price: item.pricePaid,
        date: item.transactionDate,
        propertyType: item.propertyType,
        tenure: item.estateType === 'F' ? 'Freehold' : 'Leasehold',
        newBuild: item.newBuild === 'Y',
        postcode: item.propertyAddress?.postcode,
        
        // EPC Data
        epcRating: matchingEPC?.['current-energy-rating'] || null,
        epcScore: matchingEPC?.['current-energy-efficiency'] || null,
        potentialRating: matchingEPC?.['potential-energy-rating'] || null,
        co2Emissions: matchingEPC?.['co2-emissions-current'] || null,
        floorArea: matchingEPC?.['total-floor-area'] || null,
        
        // Data sources
        sources: {
          landRegistry: true,
          epc: !!matchingEPC,
        }
      };
    });

    return NextResponse.json({
      success: true,
      postcode: postcode || location,
      count: properties.length,
      properties,
      marketData: hpiData[0] || null,
      dataSources: {
        'HM Land Registry': landRegistryData.length,
        'EPC Register': epcData.length,
        'UK HPI': hpiData.length
      },
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Comprehensive API Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch data', message: error.message },
      { status: 500 }
    );
  }
}

function formatAddress(address) {
  if (!address) return 'Address not available';
  const parts = [
    address.paon,
    address.street,
    address.locality,
    address.town,
    address.postcode
  ].filter(Boolean);
  return parts.join(', ');
}
