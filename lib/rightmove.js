// lib/rightmove.js - COMPLETE FIXED VERSION

import axios from 'axios';
import * as cheerio from 'cheerio';
import { getMockProperties } from './mockData';  // ← YEH ADD KARO (IMPORTANT!)

export async function searchRightmoveProperties(filters) {
  try {
    // Build Rightmove URL
    const location = filters.location || 'London';
    const locationIdentifier = await getLocationIdentifier(location);
    
    let url = `https://www.rightmove.co.uk/property-for-sale/find.html?`;
    const params = new URLSearchParams({
      searchType: 'SALE',
      locationIdentifier: locationIdentifier,
      index: '0',
      propertyTypes: '',
      includeSSTC: 'false',
      mustHave: '',
      dontShow: '',
      furnishTypes: '',
      keywords: filters.keywords || ''
    });

    // Add filters
    if (filters.minPrice) params.append('minPrice', filters.minPrice);
    if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
    if (filters.bedrooms) params.append('minBedrooms', filters.bedrooms);

    // Sorting
    if (filters.sortBy === 'most-reduced') {
      params.append('sortType', '10');
    } else if (filters.sortBy === 'price-asc') {
      params.append('sortType', '1');
    } else if (filters.sortBy === 'price-desc') {
      params.append('sortType', '2');
    } else {
      params.append('sortType', '6');
    }

    url += params.toString();

    // Fetch with timeout
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-GB,en;q=0.5',
      },
      timeout: 10000
    });

    const html = response.data;
    const properties = parseRightmoveHTML(html, filters);

    // If scraping worked but no properties, fall back to mock
    if (properties.length === 0) {
      console.log('No properties from scraping, using mock data');
      return {
        success: true,
        properties: getMockProperties(filters),
        totalResults: getMockProperties(filters).length,
        note: 'Using demo data'
      };
    }

    return {
      success: true,
      properties: properties,
      totalResults: properties.length
    };

  } catch (error) {
    console.error('Rightmove Scraper Error:', error.message);
    
    // Return mock data from external file
    const mockProperties = getMockProperties(filters);
    
    return {
      success: true,
      properties: mockProperties,
      totalResults: mockProperties.length,
      note: 'Using demo data (scraping failed)'
    };
  }
}

function parseRightmoveHTML(html, filters) {
  const $ = cheerio.load(html);
  const properties = [];

  $('.propertyCard').each((index, element) => {
    try {
      const $card = $(element);
      
      const propertyId = $card.attr('id')?.replace('property-', '') || `rm-${index}`;
      const priceText = $card.find('.propertyCard-priceValue').text().trim();
      const price = parseInt(priceText.replace(/[£,]/g, '')) || 0;
      const address = $card.find('.propertyCard-address').text().trim();
      const title = $card.find('.propertyCard-title').text().trim() || address;
      const bedroomsText = $card.find('.propertyCard-details span').first().text();
      const bedrooms = parseInt(bedroomsText) || 0;
      const propertyType = $card.find('.propertyCard-details .property-information span').first().text().trim() || 'Unknown';
      const image = $card.find('.propertyCard-img img').attr('src') || 
                   $card.find('.propertyCard-img img').attr('data-lazy-src') ||
                   'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800';
      const link = 'https://www.rightmove.co.uk' + $card.find('a.propertyCard-link').attr('href');
      const priceQualifier = $card.find('.propertyCard-priceQualifier').text().trim();
      const priceReduction = extractPriceReduction(priceQualifier);
      const addedOn = $card.find('.propertyCard-branchSummary-addedOrReduced').text().trim();
      const description = $card.find('.propertyCard-description').text().trim();

      const property = {
        id: `rightmove-${propertyId}`,
        source: 'Rightmove',
        listingId: propertyId,
        title: title,
        price: price,
        priceFormatted: `£${price.toLocaleString()}`,
        priceReduction: priceReduction,
        bedrooms: bedrooms,
        bathrooms: 1,
        propertyType: propertyType,
        address: address,
        description: description,
        shortDescription: description.substring(0, 150) + '...',
        image: image,
        images: [image],
        link: link,
        addedOn: addedOn,
        features: extractFeatures(description)
      };

      properties.push(property);
      
    } catch (err) {
      console.error('Error parsing property card:', err);
    }
  });

  return properties;
}

function extractPriceReduction(text) {
  if (!text) return null;
  
  const match = text.match(/(\d+)%/);
  if (match) {
    return parseFloat(match[1]);
  }
  
  const reductionMatch = text.toLowerCase().match(/reduced|price reduction/);
  if (reductionMatch) {
    return 5;
  }
  
  return null;
}

function extractFeatures(description) {
  if (!description) return [];
  
  const features = [];
  const keywords = {
    'garden': '🌳 Garden',
    'parking': '🚗 Parking',
    'garage': '🚘 Garage',
    'balcony': '🏢 Balcony',
    'terrace': '🌅 Terrace',
    'driveway': '🚙 Driveway',
    'conservatory': '🪟 Conservatory',
    'ensuite': '🚿 En-suite',
    'fireplace': '🔥 Fireplace',
    'fitted kitchen': '🍳 Fitted Kitchen',
    'double glazing': '🪟 Double Glazing'
  };
  
  Object.entries(keywords).forEach(([keyword, display]) => {
    if (description.toLowerCase().includes(keyword)) {
      features.push(display);
    }
  });
  
  return features;
}

async function getLocationIdentifier(location) {
  const locationMap = {
    'london': 'REGION^87490',
    'manchester': 'REGION^61218',
    'birmingham': 'REGION^60932',
    'leeds': 'REGION^61326',
    'bristol': 'REGION^61019',
    'edinburgh': 'REGION^70213',
    'liverpool': 'REGION^61364',
    'glasgow': 'REGION^70272'
  };
  
  const lowercaseLocation = location.toLowerCase();
  
  if (locationMap[lowercaseLocation]) {
    return locationMap[lowercaseLocation];
  }
  
  if (/^[A-Z]{1,2}\d{1,2}[A-Z]?\s?\d[A-Z]{2}$/i.test(location)) {
    return `POSTCODE^${location.replace(/\s/g, '')}`;
  }
  
  return `OUTCODE^${location}`;
}
