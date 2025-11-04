import { useState, useEffect } from 'react';
import googleCalendarService from '../services/google_calendar_service';

/**
 * Helper function untuk mendeteksi apakah token adalah JWT
 */
function isJWTToken(token) {
  if (!token) return false;
  
  try {
    // JWT memiliki 3 bagian yang dipisahkan oleh titik
    const parts = token.split('.');
    if (parts.length !== 3) return false;
    
    // Decode payload untuk memastikan format JWT
    const payload = JSON.parse(atob(parts[1]));
    
    // JWT biasanya memiliki field 'iat' (issued at) atau 'exp' (expires)
    return payload.hasOwnProperty('iat') || payload.hasOwnProperty('exp');
  } catch (error) {
    return false;
  }
}

/**
 * Helper function untuk mengecek apakah user login via Google OAuth
 */
function isGoogleOAuthToken(token) {
  if (!token) return false;
  
  try {
    // OAuth token Google biasanya dimulai dengan ya29. atau 1//
    if (token.startsWith('ya29.') || token.startsWith('1//')) {
      return true;
    }
    
    // Atau cek dari JWT payload jika backend menyimpan info provider
    if (isJWTToken(token)) {
      const payload = JSON.parse(atob(token.split('.')[1]));
      // Cek apakah ada info bahwa login via Google
      return payload.provider === 'google' || 
             payload.auth_provider === 'google' ||
             payload.sub?.includes('google') ||
             payload.iss?.includes('google');
    }
    
    return false;
  } catch (error) {
    return false;
  }
}

/**
 * Hook untuk mengelola visibility banner Google Calendar
 * Banner akan muncul jika user login dengan JWT token biasa (bukan Google OAuth)
 */
export function useGoogleCalendarBanner() {
  const [showBanner, setShowBanner] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkBannerVisibility();
    
    // Listen untuk custom event dari AuthContext
    const handleUserLoggedIn = () => {
      resetBannerForNewSession();
    };

    const handleUserLoggedOut = () => {
      setShowBanner(false);
    };

    // Listen untuk perubahan token (login/logout)
    const handleStorageChange = (e) => {
      if (e.key === 'token') {
        if (e.newValue) {
          // Token baru ada (login baru)
          resetBannerForNewSession();
        } else {
          // Token dihapus (logout)
          setShowBanner(false);
        }
      }
    };

    window.addEventListener('userLoggedIn', handleUserLoggedIn);
    window.addEventListener('userLoggedOut', handleUserLoggedOut);
    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('userLoggedIn', handleUserLoggedIn);
      window.removeEventListener('userLoggedOut', handleUserLoggedOut);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const checkBannerVisibility = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setShowBanner(false);
        setIsLoading(false);
        return;
      }

      // **LOGIKA UTAMA: Tampilkan banner hanya jika login dengan JWT biasa (bukan Google OAuth)**
      const isGoogleLogin = isGoogleOAuthToken(token);
      const isJWT = isJWTToken(token);
      
      console.log('🔍 Token analysis:', { 
        isGoogleLogin, 
        isJWT, 
        tokenPrefix: token.substring(0, 20) + '...',
        tokenType: isGoogleLogin ? 'Google OAuth' : isJWT ? 'JWT' : 'Unknown'
      });
      
      // Jika login via Google OAuth, jangan tampilkan banner
      // Karena user sudah punya akses ke Google Calendar
      if (isGoogleLogin) {
        console.log('✅ Google OAuth detected - Banner hidden');
        setShowBanner(false);
        setIsLoading(false);
        return;
      }
      
      // Jika bukan JWT yang valid, jangan tampilkan banner
      if (!isJWT) {
        console.log('❌ Invalid token type - Banner hidden');
        setShowBanner(false);
        setIsLoading(false);
        return;
      }

      // User menggunakan JWT biasa (bukan Google OAuth)
      console.log('🎯 JWT token detected - Checking banner dismissal');

      // Cek apakah banner sudah di-dismiss untuk session ini
      const sessionKey = `google_calendar_banner_dismissed_${token.slice(-8)}`;
      const dismissed = localStorage.getItem(sessionKey);
      
      if (dismissed === 'true') {
        console.log('🚫 Banner dismissed for this session');
        setShowBanner(false);
        setIsLoading(false);
        return;
      }

      // **Cek juga status Google Calendar connection sebagai double-check**
      try {
        if (!googleCalendarService.isInitialized) {
          await googleCalendarService.initialize();
        }
        
        const status = googleCalendarService.getSignInStatus();
        
        if (status.isSignedIn) {
          console.log('✅ Already connected to Google Calendar - Banner hidden');
          setShowBanner(false);
        } else {
          console.log('📅 Not connected to Google Calendar - Show banner');
          // Tampilkan banner karena:
          // 1. Login dengan JWT biasa (bukan Google OAuth)
          // 2. Belum terhubung ke Google Calendar
          // 3. Banner belum di-dismiss
          setShowBanner(true);
        }
      } catch (error) {
        console.error('Error checking Google Calendar status:', error);
        // Jika error checking calendar, tampilkan banner (asumsi belum terhubung)
        console.log('⚠️ Error checking calendar - Show banner as fallback');
        setShowBanner(true);
      }
    } catch (error) {
      console.error('Error in checkBannerVisibility:', error);
      setShowBanner(false);
    } finally {
      setIsLoading(false);
    }
  };

  const resetBannerForNewSession = () => {
    // Hapus semua flag dismissal dari session sebelumnya
    const keysToRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('google_calendar_banner_dismissed_')) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach(key => localStorage.removeItem(key));
    
    // Cek ulang visibility
    setTimeout(() => {
      checkBannerVisibility();
    }, 100);
  };

  const hideBanner = () => {
    const token = localStorage.getItem('token');
    if (token) {
      const sessionKey = `google_calendar_banner_dismissed_${token.slice(-8)}`;
      localStorage.setItem(sessionKey, 'true');
    }
    setShowBanner(false);
  };

  const onConnect = () => {
    // Banner akan hilang otomatis ketika status koneksi berubah
    setShowBanner(false);
  };

  // Function untuk force reset banner (bisa dipanggil dari login function)
  const resetBanner = () => {
    resetBannerForNewSession();
  };

  return {
    showBanner: showBanner && !isLoading,
    isLoading,
    hideBanner,
    onConnect,
    refresh: checkBannerVisibility,
    resetBanner,
    // Debug info untuk development
    debug: {
      tokenType: (() => {
        const token = localStorage.getItem('token');
        if (!token) return 'none';
        if (isGoogleOAuthToken(token)) return 'google-oauth';
        if (isJWTToken(token)) return 'jwt';
        return 'unknown';
      })(),
      isGoogleOAuth: isGoogleOAuthToken(localStorage.getItem('token')),
      isJWT: isJWTToken(localStorage.getItem('token'))
    }
  };
}

// Export helper functions untuk digunakan komponen lain
export { isGoogleOAuthToken, isJWTToken };

export default useGoogleCalendarBanner;