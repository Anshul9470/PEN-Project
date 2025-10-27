// ✅ FREE - Requires API Key (instant approval)
// Data: Company details, directors, ownership

const CH_API_KEY = process.env.COMPANIES_HOUSE_API_KEY;

// Search for companies (property developers/landlords)
export async function searchCompanies(companyName) {
  try {
    const auth = Buffer.from(`${CH_API_KEY}:`).toString('base64');
    
    const response = await fetch(
      `https://api.companieshouse.gov.uk/search/companies?q=${encodeURIComponent(companyName)}`,
      {
        headers: {
          'Authorization': `Basic ${auth}`
        }
      }
    );

    if (!response.ok) throw new Error('Companies House API failed');
    
    const data = await response.json();
    return data.items || [];
    
  } catch (error) {
    console.error('Companies House Error:', error);
    return [];
  }
}

// Get company details
export async function getCompanyDetails(companyNumber) {
  try {
    const auth = Buffer.from(`${CH_API_KEY}:`).toString('base64');
    
    const response = await fetch(
      `https://api.companieshouse.gov.uk/company/${companyNumber}`,
      {
        headers: {
          'Authorization': `Basic ${auth}`
        }
      }
    );

    if (!response.ok) throw new Error('Company details API failed');
    
    return await response.json();
    
  } catch (error) {
    console.error('Company Details Error:', error);
    return null;
  }
}

// Get company officers (directors)
export async function getCompanyOfficers(companyNumber) {
  try {
    const auth = Buffer.from(`${CH_API_KEY}:`).toString('base64');
    
    const response = await fetch(
      `https://api.companieshouse.gov.uk/company/${companyNumber}/officers`,
      {
        headers: {
          'Authorization': `Basic ${auth}`
        }
      }
    );

    if (!response.ok) throw new Error('Officers API failed');
    
    const data = await response.json();
    return data.items || [];
    
  } catch (error) {
    console.error('Officers Error:', error);
    return [];
  }
}
