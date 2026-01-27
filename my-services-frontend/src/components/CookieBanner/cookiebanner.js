import React, { useState, useEffect } from 'react';
import Cookies from 'js-cookie';

function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // Prüfen, ob Cookie schon gesetzt ist
    const consent = Cookies.get('cookie-consent');
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const acceptCookies = () => {
    Cookies.set('cookie-consent', 'true', { expires: 365 });
    setShowBanner(false);
  };

  if (!showBanner) return null; 

  return (
    <div style={{
      position: 'fixed',
      bottom: 0,
      width: '100%',
      background: '#333',
      color: '#fff',
      padding: '1em',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      zIndex: 9999,
      boxSizing: 'border-box',
    }}>
      <span>Diese Seite verwendet Cookies, um die Benutzererfahrung zu verbessern.</span>
      <button
        onClick={acceptCookies}
        style={{
          background: '#4CAF50',
          color: 'white',
          border: 'none',
          padding: '0.5em 1em',
          cursor: 'pointer',
          borderRadius: '4px'
        }}
      >
        Akzeptieren
      </button>
    </div>
  );
}

export default CookieBanner;
