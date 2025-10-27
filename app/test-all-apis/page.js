'use client';

import { useState } from 'react';

export default function TestAllAPIs() {
  const [results, setResults] = useState({});
  const [loading, setLoading] = useState({});

  const testAPI = async (apiName, url) => {
    setLoading(prev => ({ ...prev, [apiName]: true }));
    try {
      console.log(`Testing ${apiName}:`, url);
      const res = await fetch(url);
      const data = await res.json();
      console.log(`${apiName} Response:`, data);
      setResults(prev => ({ ...prev, [apiName]: data }));
    } catch (error) {
      console.error(`${apiName} Error:`, error);
      setResults(prev => ({ ...prev, [apiName]: { error: error.message } }));
    } finally {
      setLoading(prev => ({ ...prev, [apiName]: false }));
    }
  };

  return (
    <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto', background: '#f8f9fa', minHeight: '100vh' }}>
      <h1 style={{ marginBottom: '30px', color: '#1e293b' }}>🧪 Test All UK Property APIs</h1>
      
      <div style={{ display: 'grid', gap: '20px' }}>
        
        {/* Land Registry Test */}
        <div style={cardStyle}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            🏛️ HM Land Registry
            <span style={{ fontSize: '14px', fontWeight: 'normal', color: '#64748b' }}>
              (FREE - No API Key)
            </span>
          </h2>
          <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '15px' }}>
            Sold property prices from UK Government
          </p>
          <button 
            onClick={() => testAPI('landRegistry', '/api/properties/search?location=London')} 
            style={buttonStyle}
            disabled={loading.landRegistry}
          >
            {loading.landRegistry ? 'Testing...' : 'Test Land Registry API'}
          </button>
          {results.landRegistry && (
            <div style={{ marginTop: '15px' }}>
              <div style={{ ...badgeStyle, background: results.landRegistry.success ? '#dcfce7' : '#fee2e2' }}>
                {results.landRegistry.success ? '✅ Success' : '❌ Failed'}
              </div>
              <pre style={preStyle}>{JSON.stringify(results.landRegistry, null, 2)}</pre>
            </div>
          )}
        </div>

        {/* Direct Land Registry API Test */}
        <div style={cardStyle}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            📊 UK House Price Index
            <span style={{ fontSize: '14px', fontWeight: 'normal', color: '#64748b' }}>
              (FREE - No API Key)
            </span>
          </h2>
          <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '15px' }}>
            Market trends and statistics
          </p>
          <button 
            onClick={() => testAPI('hpi', 'https://landregistry.data.gov.uk/data/ukhpi/region/england.json?_limit=3')} 
            style={buttonStyle}
            disabled={loading.hpi}
          >
            {loading.hpi ? 'Testing...' : 'Test UK HPI API'}
          </button>
          {results.hpi && (
            <div style={{ marginTop: '15px' }}>
              <div style={{ ...badgeStyle, background: results.hpi.result ? '#dcfce7' : '#fee2e2' }}>
                {results.hpi.result ? '✅ Success' : '❌ Failed'}
              </div>
              <pre style={preStyle}>{JSON.stringify(results.hpi, null, 2)}</pre>
            </div>
          )}
        </div>

        {/* Your Property API Test */}
        <div style={cardStyle}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            🏠 Your Property API
            <span style={{ fontSize: '14px', fontWeight: 'normal', color: '#64748b' }}>
              (Your Integration)
            </span>
          </h2>
          <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '15px' }}>
            Test your custom property search endpoint
          </p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button 
              onClick={() => testAPI('myAPI-london', '/api/properties/search?location=London')} 
              style={{ ...buttonStyle, flex: '1 1 200px' }}
              disabled={loading['myAPI-london']}
            >
              {loading['myAPI-london'] ? 'Testing...' : 'Test London'}
            </button>
            <button 
              onClick={() => testAPI('myAPI-birmingham', '/api/properties/search?location=Birmingham')} 
              style={{ ...buttonStyle, flex: '1 1 200px' }}
              disabled={loading['myAPI-birmingham']}
            >
              {loading['myAPI-birmingham'] ? 'Testing...' : 'Test Birmingham'}
            </button>
            <button 
              onClick={() => testAPI('myAPI-manchester', '/api/properties/search?location=Manchester')} 
              style={{ ...buttonStyle, flex: '1 1 200px' }}
              disabled={loading['myAPI-manchester']}
            >
              {loading['myAPI-manchester'] ? 'Testing...' : 'Test Manchester'}
            </button>
          </div>
          {Object.keys(results).filter(k => k.startsWith('myAPI')).map(key => (
            results[key] && (
              <div key={key} style={{ marginTop: '15px' }}>
                <h4 style={{ fontSize: '14px', color: '#475569', marginBottom: '8px' }}>
                  Result: {key.replace('myAPI-', '')}
                </h4>
                <div style={{ ...badgeStyle, background: results[key].success ? '#dcfce7' : '#fee2e2' }}>
                  {results[key].success ? `✅ Found ${results[key].count || 0} properties` : '❌ Failed'}
                </div>
                <pre style={preStyle}>{JSON.stringify(results[key], null, 2)}</pre>
              </div>
            )
          ))}
        </div>

        {/* Instructions */}
        <div style={{ ...cardStyle, background: '#e0f2fe', border: '2px solid #0ea5e9' }}>
          <h3 style={{ color: '#0c4a6e', marginBottom: '15px' }}>📝 Instructions</h3>
          <ol style={{ color: '#0c4a6e', lineHeight: '1.8', paddingLeft: '20px' }}>
            <li>Click each "Test" button to check if API is working</li>
            <li>Green badge = API working correctly ✅</li>
            <li>Red badge = API has issues ❌</li>
            <li>Check console (F12) for detailed logs</li>
            <li>If Land Registry works but your API doesn't, check route file</li>
          </ol>
        </div>

      </div>
    </div>
  );
}

const cardStyle = {
  background: 'white',
  padding: '24px',
  borderRadius: '12px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  border: '1px solid #e2e8f0'
};

const buttonStyle = {
  padding: '12px 24px',
  background: '#3b82f6',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: '600',
  transition: 'background 0.2s',
};

const badgeStyle = {
  display: 'inline-block',
  padding: '6px 12px',
  borderRadius: '6px',
  fontSize: '12px',
  fontWeight: '600',
  marginBottom: '10px'
};

const preStyle = {
  background: '#f1f5f9',
  padding: '15px',
  borderRadius: '8px',
  overflow: 'auto',
  maxHeight: '300px',
  fontSize: '12px',
  fontFamily: 'monospace',
  border: '1px solid #e2e8f0'
};
