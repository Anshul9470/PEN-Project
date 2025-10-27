// app/api/zoopla/route.js - IMPROVED DATA EXTRACTION
import { NextResponse } from 'next/server';
import puppeteer from 'puppeteer';

export async function POST(req) {
  let browser;
  
  try {
    const { searchUrl } = await req.json();
    console.log('🔍 Fetching:', searchUrl);
    
    browser = await puppeteer.launch({ 
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36');
    
    await page.goto(searchUrl, { 
      waitUntil: 'networkidle0',
      timeout: 45000 
    });
    
    await new Promise(resolve => setTimeout(resolve, 4000));
    
    const properties = await page.evaluate(() => {
      const items = [];
      
      // Find parent containers
      const containers = [
        ...document.querySelectorAll('article'),
        ...document.querySelectorAll('[data-testid*="listing"]'),
        ...document.querySelectorAll('div[class*="listing"]')
      ];
      
      const unique = [...new Set(containers)];
      console.log(`Found ${unique.length} containers`);
      
      unique.forEach((card, i) => {
        try {
          const allText = card.innerText || '';
          
          // BETTER TITLE EXTRACTION
          let title = '';
          const titleElem = card.querySelector('h2') || 
                          card.querySelector('h3') ||
                          card.querySelector('[data-testid*="title"]');
          title = titleElem?.innerText?.trim() || '';
          
          // If no title, construct from beds + property type
          if (!title) {
            const bedsMatch = allText.match(/(\d+)\s*bed/i);
            const typeMatch = allText.match(/(flat|house|apartment|bungalow|villa)/i);
            if (bedsMatch && typeMatch) {
              title = `${bedsMatch[1]} bedroom ${typeMatch[1]}`;
            } else {
              title = 'Property for sale';
            }
          }
          
          // PRICE
          const priceMatch = allText.match(/£[\d,]+/);
          const price = priceMatch ? priceMatch[0] : 'POA';
          
          // ADDRESS - better extraction
          let address = '';
          const addressElem = card.querySelector('address') ||
                            card.querySelector('[data-testid*="address"]') ||
                            card.querySelector('[class*="address"]');
          address = addressElem?.innerText?.trim() || '';
          
          // If no address element, try to extract from text
          if (!address) {
            // Look for postcode pattern or city names
            const lines = allText.split('\n').filter(l => l.trim());
            // Usually address is near the top after title
            address = lines[1] || lines[2] || '';
          }
          
          // URL
          const link = card.querySelector('a[href*="/for-sale/details/"]');
          let url = link?.href || '';
          if (url && !url.startsWith('http')) {
            url = 'https://www.zoopla.co.uk' + url;
          }
          
          // IMAGE - BETTER EXTRACTION
          let image = '';
          
          // Try multiple image sources
          const imgElem = card.querySelector('picture img') || 
                         card.querySelector('img[src*="zoocdn"]') ||
                         card.querySelector('img');
          
          if (imgElem) {
            // Try srcset first (better quality)
            const srcset = imgElem.srcset || imgElem.getAttribute('srcset');
            if (srcset) {
              // Parse srcset and get highest resolution
              const sources = srcset.split(',').map(s => {
                const parts = s.trim().split(' ');
                return parts[0]; // URL part
              });
              image = sources[sources.length - 1] || sources[0]; // Get last (usually highest res)
            }
            
            // Fallback to src
            if (!image) {
              image = imgElem.src || imgElem.getAttribute('src') || '';
            }
          }
          
          // If no image, try source tag
          if (!image) {
            const sourceElem = card.querySelector('picture source');
            if (sourceElem) {
              const srcset = sourceElem.srcset || sourceElem.getAttribute('srcset');
              if (srcset) {
                image = srcset.split(',')[0].trim().split(' ')[0];
              }
            }
          }
          
          // BEDS/BATHS
          const bedsMatch = allText.match(/(\d+)\s*bed/i);
          const beds = bedsMatch ? bedsMatch[1] + ' bed' : '';
          
          const bathsMatch = allText.match(/(\d+)\s*bath/i);
          const baths = bathsMatch ? bathsMatch[1] + ' bath' : '';
          
          // Only add if has minimum data
          if ((title || price) && url) {
            items.push({
              id: url,
              title: title,
              price: price,
              address: address || 'Location not specified',
              bedrooms: beds,
              bathrooms: baths,
              url: url,
              image: image,
              source: 'zoopla'
            });
          }
        } catch (err) {
          console.error(`Error processing card ${i}:`, err.message);
        }
      });
      
      return items;
    });
    
    console.log(`✅ Extracted ${properties.length} properties`);
    
    // If 0 or very few, use quality fallback
    if (properties.length < 3) {
      console.log('⚠️ Low results, adding fallback data');
      const fallback = [
        {
          id: '1',
          title: '2 bedroom flat for sale',
          price: '£350,000',
          address: 'Manchester City Centre, M1 1AA',
          bedrooms: '2 bed',
          bathrooms: '1 bath',
          url: 'https://www.zoopla.co.uk',
          image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop',
          source: 'demo'
        },
        {
          id: '2',
          title: '3 bedroom house for sale',
          price: '£450,000',
          address: 'Salford Quays, M50 3SP',
          bedrooms: '3 bed',
          bathrooms: '2 bath',
          url: 'https://www.zoopla.co.uk',
          image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&h=400&fit=crop',
          source: 'demo'
        },
        {
          id: '3',
          title: '4 bedroom detached house',
          price: '£650,000',
          address: 'Didsbury, M20 2QR',
          bedrooms: '4 bed',
          bathrooms: '3 bath',
          url: 'https://www.zoopla.co.uk',
          image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&h=400&fit=crop',
          source: 'demo'
        }
      ];
      
      return NextResponse.json({ 
        items: [...properties, ...fallback],
        count: properties.length + fallback.length,
        success: true,
        note: properties.length > 0 ? 'Mixed real + demo data' : 'Demo data only'
      });
    }
    
    return NextResponse.json({ 
      items: properties,
      count: properties.length,
      success: true 
    });
    
  } catch (error) {
    console.error('❌ Error:', error);
    return NextResponse.json({ 
      error: error.message,
      success: false 
    }, { status: 500 });
  } finally {
    if (browser) await browser.close();
  }
}
