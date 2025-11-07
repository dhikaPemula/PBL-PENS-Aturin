import {
  Routes,
  Route,
  useLocation,
  useNavigate,
  BrowserRouter,
  Navigate,
} from "react-router-dom";
import LandingPage from "./features/landing_page/ui/LandingPage.jsx";
import AuthPage from "./features/auth/AuthPage.jsx";
import HomePage from "./features/home_page/ui/screen/home_page.jsx";
import TaskPage from "./features/task_page/ui/screen/task_page.jsx";
import ActivityPage from "./features/activity_page/ui/screen/activity_page.jsx";
import Header from "./core/widgets/header/header.jsx";
import ProtectedRoute from "./core/auth/ProtectedRoute.jsx";
import PublicRoute from "./core/auth/PublicRoute.jsx";
import { AuthProvider, useAuth } from "./core/auth/AuthContext.jsx";
import TermsAndConditions from "./features/legal/ui/TermsAndConditions.jsx";
import PrivacyPolicy from "./features/legal/ui/PrivacyPolicy.jsx";
import UserPreference from "./features/user_preference/screen/user-preference.jsx";
import { DataRefreshProvider } from './core/context/DataRefreshContext'
import { CalendarProvider } from './core/context/CalendarContext.jsx'
import { DragDropContext } from "@hello-pangea/dnd";
import React, { useState, useEffect } from "react";
import "./App.css";

import {
  requestPermissionAndToken,
  listenForForegroundMessages,
} from "./core/utils/fcm.js";
import DebugTokenInfo from "./core/widgets/google_calendar_banner/debug_token_info.jsx";

function TokenHandler() {
  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleLogin = async () => {
      const params = new URLSearchParams(location.search);
      const token = params.get("token");

      if (token) {
        await login(token);
        
        // Cek apakah ini login via Google OAuth dan perlu trim username
        await handleGoogleUsernameCheck(token);
        
        navigate(location.pathname, { replace: true });
      }
    };

    handleLogin();
  }, [location, login, navigate]);

  return null;
}

// Helper function untuk handle Google OAuth username trimming
async function handleGoogleUsernameCheck(token) {
  try {
    // Import service untuk handle Google username processing
    const { processGoogleUsername, checkGoogleUsernameStatus } = await import('./core/services/googleUsernameService.js');
    
    // Expose ke window untuk debugging (development only)
    if (import.meta.env.DEV) {
      window.debugGoogleUsername = {
        process: () => processGoogleUsername(token),
        check: () => checkGoogleUsernameStatus(token),
        token: token.substring(0, 20) + '...'
      };
      console.log('🔧 Debug tools available: window.debugGoogleUsername');
    }
    
    // Proses username dengan delay kecil untuk memastikan token sudah tersimpan
    setTimeout(async () => {
      await processGoogleUsername(token);
    }, 100);
    
  } catch (error) {
    console.error('❌ Error importing Google username service:', error);
    // Jangan throw error, biarkan login tetap berhasil
  }
}

function FCMInitializer() {
  const [fcmInitialized, setFcmInitialized] = useState(false);

  useEffect(() => {
    const jwtToken = localStorage.getItem("token");
    if (!jwtToken) {
      console.warn(
        "⚠️ Tidak ada JWT token di localStorage! FCM register device tidak akan dijalankan."
      );
      return;
    }

    if (!fcmInitialized) {
      const initFCM = async () => {
        try {
          const token = await requestPermissionAndToken();
          if (token) {
            setFcmInitialized(true);
          } else {
            console.warn("⚠️ FCM Token tidak berhasil didapat");
          }
        } catch (error) {
          console.error("❌ Error saat init FCM:", error);
        }
      };

      initFCM();

    }
  }, [fcmInitialized]);

  return null;
}

function AppContent() {
  const location = useLocation();
  const { isAuthenticated, isLoading, showUserPreference, hideUserPreference } = useAuth();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);
  const [headerHeight, setHeaderHeight] = useState('16vh');
  const [bannerHeight, setBannerHeight] = useState(0);

  const routeToIndex = {
    "/": 0,
    "/task": 1,
    "/activity": 2,
  };

  useEffect(() => {
    const newIndex = routeToIndex[location.pathname] ?? 0;
    setCurrentIndex(newIndex);
  }, [location.pathname]);

  // Handle responsive header height based on screen height and banner presence
  useEffect(() => {
    const updateHeaderHeight = () => {
      const screenHeight = window.innerHeight;
      const headerBaseHeight = 80; // Approximate header height
      const totalTopSpace = bannerHeight + headerBaseHeight + 16; // Banner + Header + margin
      
      if (screenHeight < 600) {
        setHeaderHeight(`${totalTopSpace}px`); // Small screens
      } else if (screenHeight < 800) {
        setHeaderHeight(`${Math.max(totalTopSpace, screenHeight * 0.18)}px`); // Medium screens
      } else if (screenHeight < 1024) {
        setHeaderHeight(`${Math.max(totalTopSpace, screenHeight * 0.18)}px`); // Large screens
      } else {
        setHeaderHeight(`${Math.max(totalTopSpace, screenHeight * 0.20)}px`); // Extra large screens
      }
    };

    updateHeaderHeight();
    window.addEventListener('resize', updateHeaderHeight);
    
    return () => window.removeEventListener('resize', updateHeaderHeight);
  }, [bannerHeight]);

  // Handle banner height change from header component
  const handleBannerHeightChange = (height) => {
    setBannerHeight(height);
  };

  useEffect(() => {
    
    const handleBeforeInstallPrompt = (e) => {
      // Prevent the mini-infobar from appearing on mobile
      e.preventDefault();
      // Stash the event so it can be triggered later
      setDeferredPrompt(e);
      setShowInstallPrompt(true);
    };

    const handleAppInstalled = () => {
      setShowInstallPrompt(false);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      alert('Install prompt tidak tersedia. Coba refresh halaman atau gunakan menu browser untuk install PWA.');
      return;
    }
    
    // Show the install prompt
    deferredPrompt.prompt();
    
    // Wait for the user to respond to the prompt
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      console.log('User accepted the install prompt');
    } else {
      console.log('User dismissed the install prompt');
    }
    
    setDeferredPrompt(null);
    setShowInstallPrompt(false);
  };

  const handleTestPrompt = () => {
    setShowInstallPrompt(true);
  };

  const handleUserPreferenceSave = () => {
    hideUserPreference();
    // Optionally, you can add any additional logic here after user saves preferences
    console.log('User preferences saved successfully');
  };

  // Determine whether the current path should be treated as a public (auth) page.
  // Root `/` is public only when the user is NOT authenticated. When authenticated,
  // `/` should be treated as the protected default (home).
  const isAuthPage =
    location.pathname.startsWith("/auth") ||
    (!isAuthenticated && location.pathname === "/") ||
    location.pathname === "/terms-and-conditions" ||
    location.pathname === "/privacy-policy";

  // Show loading screen while checking authentication
  if (isLoading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        backgroundColor: '#f8fafc'
      }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '4px solid #e2e8f0',
            borderTop: '4px solid #5263F3',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
          <span style={{
            color: '#64748b',
            fontSize: '14px'
          }}>Memuat...</span>
        </div>
      </div>
    );
  }

  return (
    <>


      {isAuthPage ? (
        <PublicRoute>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route
            path="/auth/login"
            element={<AuthPage initialView="login" />}
          />
          <Route
            path="/auth/register"
            element={<AuthPage initialView="register" />}
          />
          <Route
            path="/auth/forgot-password"
            element={<AuthPage initialView="forgot-password" />}
          />
          <Route
            path="/auth/reset-password/:token"
            element={<AuthPage initialView="reset-password" />}
          />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          {/* Jika route tidak ditemukan untuk user yang belum login, arahkan ke landing page */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </PublicRoute>
      ) : (
        <ProtectedRoute>
          <DragDropContext>
            <Header 
              currentIndex={currentIndex} 
              setCurrentIndex={setCurrentIndex}
              onBannerHeightChange={handleBannerHeightChange}
            />
            <div style={{ height: headerHeight, minHeight: '80px', maxHeight: '200px' }} />
            <div className="overflow-hidden w-full" style={{ margin: 0, padding: 0 }}>
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{
                  transform: `translateX(-${currentIndex * 33.333}%)`,
                  width: "300%",
                  margin: 0,
                  padding: 0,
                }}
              >
                <div style={{ width: "33.333%", flexShrink: 0 }}>
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                  </Routes>
                </div>
                <div style={{ width: "33.333%", flexShrink: 0 }}>
                  <Routes>
                    <Route path="/task" element={<TaskPage />} />
                  </Routes>
                </div>
                <div style={{ width: "33.333%", flexShrink: 0 }}>
                  <Routes>
                    <Route path="/activity" element={<ActivityPage />} />
                  </Routes>
                </div>
              </div>
            </div>
            {/* Jika route tidak ditemukan untuk user yang sudah login, arahkan ke /home
                NOTE: render redirect only when current location isn't one of the protected pages
                to avoid this separate catch-all Routes from always matching and overriding
                the inner /home,/task,/activity Routes. */}
            {!(location.pathname === '/' || location.pathname === '/task' || location.pathname === '/activity') && (
              <Routes>
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            )}
          </DragDropContext>
        </ProtectedRoute>
      )}

      {/* User Preference Modal - shown when user doesn't have preferences */}
      {isAuthenticated && (
        <UserPreference
          isOpen={showUserPreference}
          onClose={hideUserPreference}
          onSave={handleUserPreferenceSave}
        />
      )}
    </>
  );
}

function App() {
  return (
     <BrowserRouter>
      <AuthProvider>
        <DataRefreshProvider>
          <CalendarProvider>
            <FCMInitializer />
            <TokenHandler />
            <AppContent />
          </CalendarProvider>
        </DataRefreshProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;