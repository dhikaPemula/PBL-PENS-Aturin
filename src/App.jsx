// App.js - FCM berjalan terlepas dari authentication
import {
  Routes,
  Route,
  useLocation,
  useNavigate,
  BrowserRouter,
} from "react-router-dom";
import LandingPage from "./features/landing_page/ui/LandingPage.jsx";
import AuthPage from "./features/auth/AuthPage.jsx";
import HomePage from "./features/home_page/ui/screen/home_page.jsx";
import TaskPage from "./features/task_page/ui/screen/task_page.jsx";
import ActivityPage from "./features/activity/ui/screen/activity_page.jsx";
import Header from "./core/widgets/header/header.jsx";
import ProtectedRoute from "./core/auth/ProtectedRoute.jsx";
import { AuthProvider, useAuth } from "./core/auth/AuthContext.jsx";
import { DataRefreshProvider } from './core/context/DataRefreshContext'
import { DragDropContext } from "@hello-pangea/dnd";
import React, { useState, useEffect } from "react";
import "./App.css";

import {
  requestPermissionAndToken,
  listenForForegroundMessages,
  debugFCMStatus,
} from "./core/utils/fcm.js";

function TokenHandler() {
  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get("token");

    if (token) {
      console.log("🔑 Token ditemukan di URL, melakukan login...");
      login(token);
      navigate(location.pathname, { replace: true });
    }
  }, [location, login, navigate]);

  return null;
}

// ✅ COMPONENT TERPISAH UNTUK FCM
function FCMInitializer() {
  const [fcmInitialized, setFcmInitialized] = useState(false);

  useEffect(() => {
    console.log("🚀 FCM Initializer started (tanpa auth check)");
    
    if (!fcmInitialized) {
      // Debug FCM status
      debugFCMStatus();
      
      const initFCM = async () => {
        try {
          console.log("🔄 Starting FCM initialization...");
          const token = await requestPermissionAndToken();
          
          if (token) {
            console.log("✅ FCM Token berhasil diregister:", token);
            setFcmInitialized(true);
          } else {
            console.warn("⚠️ FCM Token tidak berhasil didapat");
          }
        } catch (error) {
          console.error("❌ Error saat init FCM:", error);
        }
      };

      initFCM();

      // Setup message listener
      try {
        listenForForegroundMessages((payload) => {
          console.log("📩 Pesan masuk (foreground):", payload);
          if (payload?.notification?.title) {
            alert(
              `🔔 ${payload.notification.title}\n${payload.notification.body}`
            );
          }
        });
        console.log("👂 FCM message listener berhasil di-setup");
      } catch (error) {
        console.error("❌ Error setup message listener:", error);
      }
    }
  }, [fcmInitialized]);

  return null; // Component ini tidak render apa-apa
}

function AppContent() {
  const location = useLocation();
  const { isAuthenticated, loading } = useAuth();
  const [currentIndex, setCurrentIndex] = useState(0);

  const routeToIndex = {
    "/home": 0,
    "/task": 1,
    "/activity": 2,
  };

  useEffect(() => {
    const newIndex = routeToIndex[location.pathname] ?? 0;
    setCurrentIndex(newIndex);
  }, [location.pathname]);

  const isAuthPage =
    location.pathname.startsWith("/auth") || location.pathname === "/";

  // Debug info
  console.log("🔍 AppContent render:");
  console.log("- Current path:", location.pathname);
  console.log("- isAuthenticated:", isAuthenticated);
  console.log("- loading:", loading);
  console.log("- isAuthPage:", isAuthPage);

  return (
    <>
      {/* Debug info di development */}

      {isAuthPage ? (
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
            path="/password-reset/𝗨𝗦𝗘𝗥-𝗧𝗢𝗞𝗘𝗡?email=𝗨𝗦𝗘𝗥-𝗠𝗔𝗜𝗟"
            element={<AuthPage initialView="reset-password" />}
          />
        </Routes>
      ) : (
        <ProtectedRoute>
          <DragDropContext>
            <Header
              currentIndex={currentIndex}
              setCurrentIndex={setCurrentIndex}
            />
            <div className="h-[16vh] md:h-[20vh]" />
            <div
              className="overflow-hidden w-full"
              style={{ margin: 0, padding: 0 }}
            >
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
                    <Route path="/home" element={<HomePage />} />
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
          </DragDropContext>
        </ProtectedRoute>
      )}
    </>
  );
}

function App() {
  return (
     <BrowserRouter>
      <AuthProvider>
        <DataRefreshProvider> {/* ✅ Tambahkan wrapper di sini */}
          <FCMInitializer />
          <TokenHandler />
          <AppContent />
        </DataRefreshProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;