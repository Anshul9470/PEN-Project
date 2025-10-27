// ===== FREE UK GOVERNMENT DATA SOURCES =====

// 1. HM Land Registry API - Sold Prices (100% FREE)
export async function fetchLandRegistrySoldPrices(postcode) {
  try {
    const cleanPostcode = postcode.replace(/\s/g, '');
    const response = await fetch(
      `https://landregistry.data.gov.uk/data/ppi/transaction-record.json?propertyAddress.postcode=${cleanPostcode}&_limit=50`,
      {
        headers: { 'Accept': 'application/json' }
      }
    );

    if (!response.ok) throw new Error('Land Registry API failed');
    
    const data = await response.json();
    const items = data.result?.items || [];

    return items.map(item => ({
      id: item.transactionId,
      address: formatLandRegistryAddress(item.propertyAddress),
      price: item.pricePaid,
      date: item.transactionDate,
      propertyType: item.propertyType,
      newBuild: item.newBuild === 'Y',
      tenure: item.estateType === 'F' ? 'Freehold' : 'Leasehold',
      postcode: item.propertyAddress?.postcode,
    }));
  } catch (error) {
    console.error('Land Registry Error:', error);
    return [];
  }
}

// 2. UK House Price Index API (FREE)
export async function fetchUKHPI(region = 'england') {
  try {
    const response = await fetch(
      `https://landregistry.data.gov.uk/data/ukhpi/region/${region}.json?_limit=12`,
      {
        headers: { 'Accept': 'application/json' }
      }
    );

    if (!response.ok) throw new Error('UKHPI API failed');
    
    const data = await response.json();
    return data.result?.items || [];
  } catch (error) {
    console.error('UKHPI Error:', error);
    return [];
  }
}

// 3. EPC (Energy Performance Certificate) Data - FREE
export async function fetchEPCData(postcode) {
  try {
    // Note: Real EPC API requires registration at https://epc.opendatacommunities.org/
    // Using mock data for demonstration
    return generateMockEPCData(postcode);
  } catch (error) {
    console.error('EPC Error:', error);
    return [];
  }
}

// Helper Functions
function formatLandRegistryAddress(address) {
  if (!address) return 'Address not available';
  const parts = [
    address.paon,
    address.saon,
    address.street,
    address.locality,
    address.town,
    address.district,
    address.postcode
  ].filter(Boolean);
  return parts.join(', ');
}

function generateMockEPCData(postcode) {
  const ratings = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
  return Array.from({ length: 5 }, (_, i) => ({
    address: `Property ${i + 1}, ${postcode}`,
    epcRating: ratings[Math.floor(Math.random() * ratings.length)],
    energyConsumption: Math.floor(Math.random() * 300) + 50,
    potentialRating: ratings[Math.floor(Math.random() * 3)],
  }));
}

// Comprehensive Property Search Function
export async function searchUKProperties(searchParams) {
  const { location, postcode, minPrice, maxPrice } = searchParams;
  
  try {
    // Fetch from multiple FREE sources
    const [soldPrices, hpiData, epcData] = await Promise.all([
      postcode ? fetchLandRegistrySoldPrices(postcode) : Promise.resolve([]),
      fetchUKHPI(location?.toLowerCase()),
      postcode ? fetchEPCData(postcode) : Promise.resolve([]),
    ]);

    // Combine and filter data
    let properties = soldPrices;

    // Apply price filters
    if (minPrice) {
      properties = properties.filter(p => p.price >= minPrice);
    }
    if (maxPrice) {
      properties = properties.filter(p => p.price <= maxPrice);
    }

    return {
      properties,
      marketData: hpiData[0] || null,
      epcData,
      metadata: {
        totalFound: properties.length,
        searchParams,
        timestamp: new Date().toISOString(),
        sources: ['HM Land Registry', 'UK HPI', 'EPC Register']
      }
    };
  } catch (error) {
    console.error('Search error:', error);
    throw error;
  }
}
