// ✅ FREE - Requires Email Registration (1 minute signup)
// Data: Energy ratings, property details, 30M+ certificates

const EPC_API_KEY = process.env.EPC_API_KEY; // Get from registration email
const EPC_EMAIL = process.env.EPC_EMAIL;

// Base64 encode credentials
function getEPCAuth() {
  const credentials = `${EPC_EMAIL}:${EPC_API_KEY}`;
  return Buffer.from(credentials).toString('base64');
}

// Search EPC by postcode
export async function fetchEPCByPostcode(postcode) {
  try {
    const auth = getEPCAuth();
    
    const response = await fetch(
      `https://epc.opendatacommunities.org/api/v1/domestic/search?postcode=${postcode}`,
      {
        headers: {
          'Accept': 'application/json',
          'Authorization': `Basic ${auth}`
        }
      }
    );

    if (!response.ok) throw new Error('EPC API failed');
    
    const data = await response.json();
    return data.rows || [];
    
  } catch (error) {
    console.error('EPC API Error:', error);
    return [];
  }
}

// Get single EPC certificate details
export async function fetchEPCCertificate(lmkKey) {
  try {
    const auth = getEPCAuth();
    
    const response = await fetch(
      `https://epc.opendatacommunities.org/api/v1/domestic/certificate/${lmkKey}`,
      {
        headers: {
          'Accept': 'application/json',
          'Authorization': `Basic ${auth}`
        }
      }
    );

    if (!response.ok) throw new Error('EPC Certificate API failed');
    
    return await response.json();
    
  } catch (error) {
    console.error('EPC Certificate Error:', error);
    return null;
  }
}
