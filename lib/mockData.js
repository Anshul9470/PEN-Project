// lib/mockData.js

export function getMockProperties(filters = {}) {
  const allProperties = [
    // LONDON PROPERTIES - Under £500k with Garden & Parking
    {
      id: 'rightmove-london-1',
      source: 'Rightmove',
      listingId: 'london-001',
      title: '2 Bedroom Flat with Garden & Parking',
      price: 425000,
      priceFormatted: '£425,000',
      priceReduction: 18.5,
      bedrooms: 2,
      bathrooms: 1,
      propertyType: 'Flat',
      address: 'Clapham Common, London, SW4 9DE',
      description: 'Beautiful 2 bedroom flat with private garden and secure parking. Modern kitchen, double glazing, central heating. Close to tube station.',
      shortDescription: 'Beautiful 2 bedroom flat with private garden and secure parking...',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
      images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80'],
      link: 'https://www.rightmove.co.uk/properties/london-001',
      addedOn: 'Added today',
      features: ['🌳 Garden', '🚗 Parking', '🪟 Double Glazing', '🔥 Fireplace']
    },
    {
      id: 'rightmove-london-2',
      source: 'Rightmove',
      listingId: 'london-002',
      title: '3 Bedroom House with Garden',
      price: 650000,
      priceFormatted: '£650,000',
      priceReduction: 15.0,
      bedrooms: 3,
      bathrooms: 2,
      propertyType: 'Terraced House',
      address: 'Brixton, London, SW2 1JF',
      description: 'Charming 3 bedroom terraced house with large garden and driveway parking. Recently renovated kitchen and bathroom. Garden perfect for families.',
      shortDescription: 'Charming 3 bedroom terraced house with large garden and driveway parking...',
      image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80',
      images: ['https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80'],
      link: 'https://www.rightmove.co.uk/properties/london-002',
      addedOn: 'Added yesterday',
      features: ['🌳 Garden', '🚙 Driveway', '🚿 En-suite', '🍳 Fitted Kitchen']
    },
    {
      id: 'rightmove-london-3',
      source: 'Rightmove',
      listingId: 'london-003',
      title: '1 Bedroom Flat with Parking',
      price: 385000,
      priceFormatted: '£385,000',
      priceReduction: 12.0,
      bedrooms: 1,
      bathrooms: 1,
      propertyType: 'Flat',
      address: 'Bethnal Green, London, E2 6GG',
      description: 'Modern 1 bedroom apartment with allocated parking space. Open plan living, modern bathroom, excellent transport links.',
      shortDescription: 'Modern 1 bedroom apartment with allocated parking space...',
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
      images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80'],
      link: 'https://www.rightmove.co.uk/properties/london-003',
      addedOn: 'Added 2 days ago',
      features: ['🚗 Parking', '🏢 Balcony', '🪟 Double Glazing']
    },
    {
      id: 'rightmove-london-4',
      source: 'Rightmove',
      listingId: 'london-004',
      title: '4 Bedroom Semi-Detached with Garden & Garage',
      price: 875000,
      priceFormatted: '£875,000',
      priceReduction: 20.0,
      bedrooms: 4,
      bathrooms: 3,
      propertyType: 'Semi-Detached House',
      address: 'Wimbledon, London, SW19 5AE',
      description: 'Spacious 4 bedroom semi-detached house with large garden, garage, and driveway parking. Perfect family home in excellent location.',
      shortDescription: 'Spacious 4 bedroom semi-detached house with large garden, garage...',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80'],
      link: 'https://www.rightmove.co.uk/properties/london-004',
      addedOn: 'Added today',
      features: ['🌳 Garden', '🚘 Garage', '🚙 Driveway', '🚿 En-suite', '🔥 Fireplace']
    },
    {
      id: 'rightmove-london-5',
      source: 'Rightmove',
      listingId: 'london-005',
      title: '2 Bedroom Flat with Balcony & Parking',
      price: 495000,
      priceFormatted: '£495,000',
      priceReduction: 10.5,
      bedrooms: 2,
      bathrooms: 2,
      propertyType: 'Flat',
      address: 'Canary Wharf, London, E14 5AB',
      description: 'Luxury 2 bedroom apartment with balcony and underground parking. Gym, concierge, river views. Modern kitchen with appliances.',
      shortDescription: 'Luxury 2 bedroom apartment with balcony and underground parking...',
      image: 'https://images.unsplash.com/photo-1502672260066-6bc35f0a1e59?w=800&q=80',
      images: ['https://images.unsplash.com/photo-1502672260066-6bc35f0a1e59?w=800&q=80'],
      link: 'https://www.rightmove.co.uk/properties/london-005',
      addedOn: 'Added 3 days ago',
      features: ['🏢 Balcony', '🚗 Parking', '🍳 Fitted Kitchen', '🪟 Double Glazing']
    },

    // ORIGINAL PROPERTIES (Other Cities)
    {
      id: 'rightmove-123456789',
      source: 'Rightmove',
      listingId: '123456789',
      title: '3 Bedroom Terraced House',
      price: 450000,
      priceFormatted: '£450,000',
      priceReduction: 15.5,
      bedrooms: 3,
      bathrooms: 2,
      propertyType: 'Terraced House',
      address: '123 High Street, Manchester, M1 2AB',
      description: 'Beautiful 3 bedroom terraced house with garden and parking. Recently refurbished with modern kitchen and bathroom. Located in a quiet residential area close to schools and transport links.',
      shortDescription: 'Beautiful 3 bedroom terraced house with garden and parking...',
      image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80',
      images: ['https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80'],
      link: 'https://www.rightmove.co.uk/properties/123456789',
      addedOn: 'Added yesterday',
      features: ['🌳 Garden', '🚗 Parking', '🚿 En-suite', '🪟 Double Glazing']
    },
    {
      id: 'rightmove-987654321',
      source: 'Rightmove',
      listingId: '987654321',
      title: '2 Bedroom Apartment',
      price: 325000,
      priceFormatted: '£325,000',
      priceReduction: 8.2,
      bedrooms: 2,
      bathrooms: 1,
      propertyType: 'Flat',
      address: '45 Park Avenue, Manchester, M1 2AB',
      description: 'Modern 2 bedroom apartment in city center with balcony and secure parking. Perfect for first time buyers or investors.',
      shortDescription: 'Modern 2 bedroom apartment in city center with balcony...',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
      images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80'],
      link: 'https://www.rightmove.co.uk/properties/987654321',
      addedOn: 'Added 3 days ago',
      features: ['🏢 Balcony', '🚗 Parking', '🪟 Double Glazing']
    },
    {
      id: 'rightmove-456789123',
      source: 'Rightmove',
      listingId: '456789123',
      title: '4 Bedroom Detached House',
      price: 675000,
      priceFormatted: '£675,000',
      priceReduction: 12.0,
      bedrooms: 4,
      bathrooms: 3,
      propertyType: 'Detached House',
      address: '78 Oak Road, Birmingham, B15 3CD',
      description: 'Spacious 4 bedroom detached house with large garden, garage, and driveway. Located in quiet residential area.',
      shortDescription: 'Spacious 4 bedroom detached house with large garden, garage...',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80'],
      link: 'https://www.rightmove.co.uk/properties/456789123',
      addedOn: 'Added last week',
      features: ['🌳 Garden', '🚘 Garage', '🚙 Driveway', '🚿 En-suite']
    },
    {
      id: 'rightmove-789123456',
      source: 'Rightmove',
      listingId: '789123456',
      title: '1 Bedroom Studio',
      price: 185000,
      priceFormatted: '£185,000',
      priceReduction: 5.5,
      bedrooms: 1,
      bathrooms: 1,
      propertyType: 'Studio',
      address: '12 City View, Leeds, LS1 4EF',
      description: 'Compact studio apartment perfect for young professionals. Close to train station and city amenities.',
      shortDescription: 'Compact studio apartment perfect for young professionals...',
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
      images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80'],
      link: 'https://www.rightmove.co.uk/properties/789123456',
      addedOn: 'Added 2 days ago',
      features: ['🏢 Balcony', '🪟 Double Glazing']
    },
    {
      id: 'rightmove-321654987',
      source: 'Rightmove',
      listingId: '321654987',
      title: '5 Bedroom Semi-Detached',
      price: 825000,
      priceFormatted: '£825,000',
      priceReduction: 20.0,
      bedrooms: 5,
      bathrooms: 3,
      propertyType: 'Semi-Detached House',
      address: '99 Green Lane, Bristol, BS8 2GH',
      description: 'Large family home with 5 bedrooms, 3 bathrooms, garden, garage, and parking. Recently renovated.',
      shortDescription: 'Large family home with 5 bedrooms, 3 bathrooms, garden...',
      image: 'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=800&q=80',
      images: ['https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=800&q=80'],
      link: 'https://www.rightmove.co.uk/properties/321654987',
      addedOn: 'Added today',
      features: ['🌳 Garden', '🚘 Garage', '🚗 Parking', '🚿 En-suite', '🔥 Fireplace']
    },
    {
      id: 'rightmove-654987321',
      source: 'Rightmove',
      listingId: '654987321',
      title: '2 Bedroom Bungalow',
      price: 295000,
      priceFormatted: '£295,000',
      priceReduction: 10.5,
      bedrooms: 2,
      bathrooms: 1,
      propertyType: 'Bungalow',
      address: '56 Meadow Close, Edinburgh, EH3 5JK',
      description: 'Charming 2 bedroom bungalow with garden and conservatory. Ideal for retirees or downsizers.',
      shortDescription: 'Charming 2 bedroom bungalow with garden and conservatory...',
      image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80',
      images: ['https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80'],
      link: 'https://www.rightmove.co.uk/properties/654987321',
      addedOn: 'Added 5 days ago',
      features: ['🌳 Garden', '🪟 Conservatory', '🚗 Parking']
    },
    {
      id: 'rightmove-111222333',
      source: 'Rightmove',
      listingId: '111222333',
      title: '3 Bedroom Semi-Detached',
      price: 380000,
      priceFormatted: '£380,000',
      priceReduction: 7.8,
      bedrooms: 3,
      bathrooms: 2,
      propertyType: 'Semi-Detached House',
      address: '27 Elm Street, Liverpool, L8 5TG',
      description: 'Well presented 3 bedroom semi-detached house with driveway and rear garden. Ideal family home.',
      shortDescription: 'Well presented 3 bedroom semi-detached house with driveway...',
      image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80',
      images: ['https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80'],
      link: 'https://www.rightmove.co.uk/properties/111222333',
      addedOn: 'Added 1 week ago',
      features: ['🌳 Garden', '🚙 Driveway', '🪟 Double Glazing']
    },
    {
      id: 'rightmove-444555666',
      source: 'Rightmove',
      listingId: '444555666',
      title: '1 Bedroom Flat',
      price: 215000,
      priceFormatted: '£215,000',
      priceReduction: 6.0,
      bedrooms: 1,
      bathrooms: 1,
      propertyType: 'Flat',
      address: '88 Riverside Apartments, Glasgow, G2 4JY',
      description: 'Modern 1 bedroom apartment with river views. Open plan living/kitchen area, double bedroom.',
      shortDescription: 'Modern 1 bedroom apartment with river views...',
      image: 'https://images.unsplash.com/photo-1502672260066-6bc35f0a1e59?w=800&q=80',
      images: ['https://images.unsplash.com/photo-1502672260066-6bc35f0a1e59?w=800&q=80'],
      link: 'https://www.rightmove.co.uk/properties/444555666',
      addedOn: 'Added 4 days ago',
      features: ['🏢 Balcony', '🚗 Parking', '🪟 Double Glazing']
    },
    {
      id: 'rightmove-777888999',
      source: 'Rightmove',
      listingId: '777888999',
      title: '4 Bedroom Townhouse',
      price: 525000,
      priceFormatted: '£525,000',
      priceReduction: 18.0,
      bedrooms: 4,
      bathrooms: 3,
      propertyType: 'Terraced House',
      address: '34 Victoria Terrace, Bath, BA1 6JH',
      description: 'Stunning 4 bedroom townhouse over 4 floors in prime location. Modern kitchen with terrace.',
      shortDescription: 'Stunning 4 bedroom townhouse over 4 floors in prime location...',
      image: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&q=80',
      images: ['https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&q=80'],
      link: 'https://www.rightmove.co.uk/properties/777888999',
      addedOn: 'Added yesterday',
      features: ['🌅 Terrace', '🏢 Balcony', '🚿 En-suite', '🍳 Fitted Kitchen']
    },
    {
      id: 'rightmove-101010101',
      source: 'Rightmove',
      listingId: '101010101',
      title: '2 Bedroom Cottage',
      price: 265000,
      priceFormatted: '£265,000',
      priceReduction: 9.5,
      bedrooms: 2,
      bathrooms: 1,
      propertyType: 'Terraced House',
      address: '15 Church Lane, Cambridge, CB2 3RT',
      description: 'Charming 2 bedroom period cottage with character features. Original wooden beams, fireplace.',
      shortDescription: 'Charming 2 bedroom period cottage with character features...',
      image: 'https://images.unsplash.com/photo-1598228723793-52759bba239c?w=800&q=80',
      images: ['https://images.unsplash.com/photo-1598228723793-52759bba239c?w=800&q=80'],
      link: 'https://www.rightmove.co.uk/properties/101010101',
      addedOn: 'Added 6 days ago',
      features: ['🌳 Garden', '🔥 Fireplace', '🚗 Parking']
    },
    {
      id: 'rightmove-202020202',
      source: 'Rightmove',
      listingId: '202020202',
      title: '3 Bedroom Detached Bungalow',
      price: 425000,
      priceFormatted: '£425,000',
      priceReduction: 14.2,
      bedrooms: 3,
      bathrooms: 2,
      propertyType: 'Bungalow',
      address: '42 Garden Way, York, YO1 7HG',
      description: 'Spacious 3 bedroom detached bungalow with garage and large garden. Mature gardens front and rear.',
      shortDescription: 'Spacious 3 bedroom detached bungalow with garage and large garden...',
      image: 'https://images.unsplash.com/photo-1628744404863-28c1da5f85f1?w=800&q=80',
      images: ['https://images.unsplash.com/photo-1628744404863-28c1da5f85f1?w=800&q=80'],
      link: 'https://www.rightmove.co.uk/properties/202020202',
      addedOn: 'Added 2 weeks ago',
      features: ['🌳 Garden', '🚘 Garage', '🚿 En-suite', '🚙 Driveway']
    },
    {
      id: 'rightmove-303030303',
      source: 'Rightmove',
      listingId: '303030303',
      title: '2 Bedroom Maisonette',
      price: 245000,
      priceFormatted: '£245,000',
      priceReduction: 11.0,
      bedrooms: 2,
      bathrooms: 1,
      propertyType: 'Flat',
      address: '67 Station Road, Brighton, BN1 4DE',
      description: 'Two bedroom maisonette close to station and seafront. Private entrance, shared rear garden.',
      shortDescription: 'Two bedroom maisonette close to station and seafront...',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      images: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80'],
      link: 'https://www.rightmove.co.uk/properties/303030303',
      addedOn: 'Added 3 days ago',
      features: ['🌳 Garden', '🪟 Double Glazing']
    }
  ];

  // Apply filters
  let filtered = [...allProperties];

  // Filter by price
  if (filters.minPrice) {
    filtered = filtered.filter(p => p.price >= parseInt(filters.minPrice));
  }
  if (filters.maxPrice) {
    filtered = filtered.filter(p => p.price <= parseInt(filters.maxPrice));
  }

  // Filter by bedrooms
  if (filters.bedrooms) {
    filtered = filtered.filter(p => p.bedrooms >= parseInt(filters.bedrooms));
  }

  // Filter by property type
  if (filters.propertyType && filters.propertyType !== 'all') {
    const typeMap = {
      'houses': ['Terraced House', 'Semi-Detached House', 'Detached House'],
      'flats': ['Flat', 'Studio'],
      'bungalows': ['Bungalow']
    };
    
    if (typeMap[filters.propertyType]) {
      filtered = filtered.filter(p => 
        typeMap[filters.propertyType].includes(p.propertyType)
      );
    }
  }

  // Filter by keywords (improved logic)
  if (filters.keywords) {
    const keywords = filters.keywords.toLowerCase().split(' ');
    filtered = filtered.filter(p => {
      const searchText = `${p.description} ${p.features.join(' ')} ${p.address}`.toLowerCase();
      
      // Check if ANY keyword matches (not ALL)
      return keywords.some(keyword => searchText.includes(keyword));
    });
  }

  // Sort
  if (filters.sortBy === 'most-reduced') {
    filtered = filtered
      .filter(p => p.priceReduction && p.priceReduction > 0)
      .sort((a, b) => b.priceReduction - a.priceReduction);
  } else if (filters.sortBy === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (filters.sortBy === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price);
  }

  return filtered;
}

// Export default
export default getMockProperties;
