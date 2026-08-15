import React, { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';

function App() {
  const [connectionStatus, setConnectionStatus] = useState('Testing connection...');

  useEffect(() => {
    async function testConnection() {
      const { data, error } = await supabase
        .from('representatives')
        .select('*')
        .limit(1);
      
      if (error) {
        setConnectionStatus('Connection failed: ' + error.message);
      } else {
        setConnectionStatus('Connected to Supabase successfully!');
      }
    }
    
    testConnection();
  }, []);

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>Untitled Civic App</h1>
      <p>{connectionStatus}</p>
    </div>
  );
}

export default App;