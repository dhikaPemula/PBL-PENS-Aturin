import React from 'react';
import useGoogleCalendarBanner from '../../hooks/useGoogleCalendarBanner';

/**
 * Debug component untuk menampilkan informasi token
 * Hanya untuk development - hapus di production
 */
function DebugTokenInfo() {
  const { debug } = useGoogleCalendarBanner();
  const token = localStorage.getItem('token');

  // Jangan tampilkan di production
  if (process.env.NODE_ENV === 'production') {
    return null;
  }

  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      background: 'rgba(0,0,0,0.8)',
      color: 'white',
      padding: '10px',
      borderRadius: '8px',
      fontSize: '12px',
      fontFamily: 'monospace',
      zIndex: 9999,
      maxWidth: '300px'
    }}>
      <div><strong>🔍 Token Debug Info:</strong></div>
      <div>Type: <span style={{color: '#4CAF50'}}>{debug.tokenType}</span></div>
      <div>Is Google OAuth: <span style={{color: debug.isGoogleOAuth ? '#4CAF50' : '#f44336'}}>{debug.isGoogleOAuth ? 'Yes' : 'No'}</span></div>
      <div>Is JWT: <span style={{color: debug.isJWT ? '#4CAF50' : '#f44336'}}>{debug.isJWT ? 'Yes' : 'No'}</span></div>
      <div>Token Preview: <span style={{color: '#FFC107'}}>{token ? token.substring(0, 30) + '...' : 'None'}</span></div>
      
      <div style={{marginTop: '8px', fontSize: '10px', opacity: 0.7}}>
        Banner logic: Show if JWT + Not connected to GCal
      </div>
    </div>
  );
}

export default DebugTokenInfo;