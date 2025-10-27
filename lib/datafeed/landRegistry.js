// UK Government Land Registry - FREE API
export async function getLandRegistryDataWithFallback(postcode) {
  try {
    // Clean postcode
    const cleanPostcode = postcode.replace(/\s/g, '').toUpperCase();
    
    // Land Registry API call
    const response = await fetch(
      `https://landregistry.data.gov.uk/data/ppi/transaction-record.json?postcode=${cleanPostcode}&_limit=50`,
      {
        headers: {
          'Accept': 'application/json',
        },
      }
    );

    if (!response.ok) {
      throw new Error('Land Registry API failed');
    }

    const data = await response.json();
    
    // Transform data to our format
    const properties = data.result?.items || [];
    
    return properties.map(item => ({
      id: item.transactionId || Math.random().toString(36),
      address: item.propertyAddress?.saon || item.propertyAddress?.paon || 'N/A',
      fullAddress: formatAddress(item.propertyAddress),
      price: item.pricePaid || 0,
      date: item.transactionDate || '',
      propertyType: item.propertyType || 'Unknown',
      newBuild: item.newBuild === 'Y',
      tenure: item.estateType === 'F' ? 'Freehold' : 'Leasehold',
      postcode: item.propertyAddress?.postcode || postcode,
    }));
    
  } catch (error) {
    console.error('Land Registry Error:', error);
    
    // Fallback: Return mock data for development
    return generateMockProperties(postcode);
  }
}

// Helper function to format address
function formatAddress(address) {
  if (!address) return 'Address not available';
  
  const parts = [
    address.saon,
    address.paon,
    address.street,
    address.locality,
    address.town,
    address.postcode
  ].filter(Boolean);
  
  return parts.join(', ');
}

// Mock data generator for development/testing
function generateMockProperties(postcode) {
  const types = ['terraced', 'semi-detached', 'detached', 'flat'];
  const streets = ['Victoria Street', 'Park Lane', 'High Street', 'Church Road'];
  
  return Array.from({ length: 10 }, (_, i) => ({
    id: `mock-${i + 1}`,
    address: `${i + 1} ${streets[i % streets.length]}`,
    fullAddress: `${i + 1} ${streets[i % streets.length]}, ${postcode}`,
    price: Math.floor(Math.random() * 500000) + 200000,
    date: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    propertyType: types[i % types.length],
    newBuild: Math.random() > 0.8,
    tenure: Math.random() > 0.5 ? 'Freehold' : 'Leasehold',
    postcode: postcode,
  }));
}

// Function to calculate area insights from properties
export function calculateInsights(properties) {
  if (!properties || properties.length === 0) {
    return {
      averagePrice: 0,
      medianPrice: 0,
      totalSales: 0,
      priceRange: { min: 0, max: 0 },
      propertyTypes: {},
    };
  }

  const prices = properties.map(p => p.price).sort((a, b) => a - b);
  const average = prices.reduce((sum, p) => sum + p, 0) / prices.length;
  const median = prices[Math.floor(prices.length / 2)];
  
  const typeCount = properties.reduce((acc, p) => {
    acc[p.propertyType] = (acc[p.propertyType] || 0) + 1;
    return acc;
  }, {});

  return {
    averagePrice: Math.round(average),
    medianPrice: median,
    totalSales: properties.length,
    priceRange: {
      min: prices[0],
      max: prices[prices.length - 1],
    },
    propertyTypes: typeCount,
  };
}
