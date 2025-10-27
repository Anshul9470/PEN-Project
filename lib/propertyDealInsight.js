// lib/propertyDealInsight.js - COMPLETE FIXED VERSION

export async function getLandRegistryRealData(location) {
  try {
    console.log(`🔍 Fetching REAL Land Registry data for: ${location}`);
    
    const query = `
      PREFIX lrppi: <http://landregistry.data.gov.uk/def/ppi/>
      
      SELECT ?price ?date ?street ?town ?postcode ?propertyType
      WHERE {
        ?transaction lrppi:pricePaid ?price ;
                    lrppi:transactionDate ?date ;
                    lrppi:propertyType ?propertyType ;
                    lrppi:propertyAddress ?addr .
        ?addr lrppi:town ?town ;
              lrppi:postcode ?postcode .
        OPTIONAL { ?addr lrppi:street ?street }
        
        FILTER (
          regex(str(?town), "${location}", "i") || 
          regex(str(?postcode), "${location}", "i")
        )
      }
      ORDER BY DESC(?date)
      LIMIT 100
    `;
    
    const response = await fetch('https://landregistry.data.gov.uk/landregistry/query', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/sparql-query',
        'Accept': 'application/json'
      },
      body: query
    });
    
    if (!response.ok) {
      throw new Error(`Land Registry API failed: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (!data.results?.bindings || data.results.bindings.length === 0) {
      console.log(`⚠️ No Land Registry data for ${location}`);
      return [];
    }
    
    const properties = data.results.bindings.map(item => ({
      price: parseInt(item.price.value),
      priceFormatted: `£${parseInt(item.price.value).toLocaleString()}`,
      date: item.date.value,
      address: `${item.street?.value || ''}, ${item.town.value}`.trim(),
      postcode: item.postcode.value,
      propertyType: item.propertyType.value.split('#')[1] || 'Unknown',
      source: 'Land Registry (Official Gov Data)'
    }));
    
    console.log(`✅ Extracted ${properties.length} REAL sales`);
    return properties;
    
  } catch (error) {
    console.error('Land Registry error:', error.message);
    return [];
  }
}

export async function getCurrentListingsRealData(location) {
  try {
    console.log(`🏠 Fetching REAL current listings for: ${location}`);
    
    const url = `https://api.nestoria.co.uk/api?action=search_listings&encoding=json&listing_type=buy&place_name=${encodeURIComponent(location)}&number_of_results=50`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Nestoria API failed: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (!data.response?.listings || data.response.listings.length === 0) {
      console.log(`⚠️ No current listings for ${location}`);
      return [];
    }
    
    const listings = data.response.listings.map(item => ({
      askingPrice: parseInt(item.price) || 0,
      askingPriceFormatted: item.price_formatted || 'POA',
      address: item.summary || item.title,
      bedrooms: item.bedroom_number || 0,
      bathrooms: item.bathroom_number || 0,
      propertyType: item.property_type || 'Unknown',
      imageUrl: item.img_url || item.thumb_url,
      listingUrl: item.lister_url,
      agentName: item.lister_name,
      source: 'Nestoria (Rightmove/Zoopla aggregator)'
    })).filter(p => p.askingPrice > 0);
    
    console.log(`✅ Extracted ${listings.length} REAL listings`);
    return listings;
    
  } catch (error) {
    console.error('Nestoria error:', error.message);
    return [];
  }
}

export function calculatePropertyDealInsights(soldProperties, currentListings) {
  if (soldProperties.length === 0 || currentListings.length === 0) {
    return null;
  }
  
  const soldPrices = soldProperties.map(p => p.price).sort((a, b) => a - b);
  const avgSoldPrice = Math.round(soldPrices.reduce((a, b) => a + b, 0) / soldPrices.length);
  const medianSoldPrice = soldPrices[Math.floor(soldPrices.length / 2)];
  
  const askingPrices = currentListings.map(p => p.askingPrice).sort((a, b) => a - b);
  const avgAskingPrice = Math.round(askingPrices.reduce((a, b) => a + b, 0) / askingPrices.length);
  
  const marketGap = avgAskingPrice - avgSoldPrice;
  const marketGapPercent = ((marketGap / avgSoldPrice) * 100).toFixed(1);
  
  const propertyTypes = {};
  soldProperties.forEach(p => {
    propertyTypes[p.propertyType] = (propertyTypes[p.propertyType] || 0) + 1;
  });
  
  const halfPoint = Math.floor(soldProperties.length / 2);
  const recentSales = soldProperties.slice(0, halfPoint);
  const olderSales = soldProperties.slice(halfPoint);
  
  const recentAvg = recentSales.reduce((sum, p) => sum + p.price, 0) / recentSales.length;
  const olderAvg = olderSales.reduce((sum, p) => sum + p.price, 0) / olderSales.length;
  const growth = ((recentAvg - olderAvg) / olderAvg * 100).toFixed(1);
  
  return {
    avgSoldPrice: `£${avgSoldPrice.toLocaleString()}`,
    avgSoldPriceValue: avgSoldPrice,
    medianSoldPrice: `£${medianSoldPrice.toLocaleString()}`,
    avgAskingPrice: `£${avgAskingPrice.toLocaleString()}`,
    avgAskingPriceValue: avgAskingPrice,
    marketGap: `£${Math.abs(marketGap).toLocaleString()}`,
    marketGapPercent: `${marketGapPercent >= 0 ? '+' : ''}${marketGapPercent}%`,
    priceGrowth: `${growth >= 0 ? '+' : ''}${growth}%`,
    soldCount: soldProperties.length,
    activeListingsCount: currentListings.length,
    propertyTypes: propertyTypes
  };
}

export function findPotentialDeals(soldProperties, currentListings) {
  if (soldProperties.length === 0 || currentListings.length === 0) {
    return [];
  }
  
  const avgSoldPrice = soldProperties.reduce((sum, p) => sum + p.price, 0) / soldProperties.length;
  const threshold = avgSoldPrice * 0.95;
  
  const deals = currentListings.filter(listing => {
    return listing.askingPrice < threshold && listing.askingPrice > 0;
  }).map(deal => {
    const discount = avgSoldPrice - deal.askingPrice;
    const discountPercent = ((discount / avgSoldPrice) * 100).toFixed(1);
    
    return {
      ...deal,
      marketAverage: `£${Math.round(avgSoldPrice).toLocaleString()}`,
      discount: `£${Math.round(discount).toLocaleString()}`,
      discountPercent: `${discountPercent}%`,
      dealScore: parseFloat(discountPercent)
    };
  }).sort((a, b) => b.dealScore - a.dealScore);
  
  return deals;
}
