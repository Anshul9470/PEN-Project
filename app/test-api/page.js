'use client';

import { useState } from 'react';

export default function TestAPI() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const testAPI = async (city) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/properties/search?location=${city}`);
      const data = await res.json();
      setResult(data);
    } catch (error) {
      setResult({ error: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>API Test Page</h1>
      
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <button onClick={() => testAPI('London')} style={buttonStyle}>
          Test London
        </button>
        <button onClick={() => testAPI('Birmingham')} style={buttonStyle}>
          Test Birmingham
        </button>
        <button onClick={() => testAPI('Manchester')} style={buttonStyle}>
          Test Manchester
        </button>
      </div>

      {loading && <p>Loading...</p>}

      {result && (
        <div style={{ background: '#f5f5f5', padding: '20px', borderRadius: '8px' }}>
          <h3>Result:</h3>
          <pre style={{ overflow: 'auto', maxHeight: '400px' }}>
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}

const buttonStyle = {
  padding: '10px 20px',
  background: '#3b82f6',
  color: 'white',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer',
  fontSize: '14px'
};

