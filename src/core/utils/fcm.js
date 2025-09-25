// fcm.js - Enhanced dengan debug logging
import { getMessaging, getToken, onMessage } from "firebase/messaging";
import { initializeApp } from "firebase/app";
import { app, messaging } from "../services/api/firebase";


const VAPID_KEY = "BMMVvpCcLkY74Yp4GmQnQNCGs6tKrhnL58AhBG3Y8K81C6F96Voxbi7katZvK39_I1FU87CHnL90dxmtXrzLSTw"; // Pastikan ini benar

export async function requestPermissionAndToken() {
  console.log("🔄 Memulai proses FCM registration...");
  
  // 1. Cek apakah browser mendukung
  if (!("Notification" in window)) {
    console.error("❌ Browser tidak mendukung notifikasi");
    return null;
  }

  if (!("serviceWorker" in navigator)) {
    console.error("❌ Browser tidak mendukung service worker");
    return null;
  }

  // 2. Cek permission saat ini
  console.log("📋 Permission saat ini:", Notification.permission);

  // 3. Request permission
  const permission = await Notification.requestPermission();
  console.log("📋 Permission setelah request:", permission);
  
  if (permission !== "granted") {
    console.warn("🔒 Notifikasi tidak diizinkan oleh user");
    return null;
  }

  try {
    console.log("🔄 Mencoba mendapatkan token FCM...");
    console.log("🔑 VAPID Key:", VAPID_KEY);
    
    const token = await getToken(messaging, {
      vapidKey: VAPID_KEY,
    });

    if (token) {
      console.log("✅ FCM Token berhasil didapat:", token);
      
      // Kirim ke backend
      try {
        console.log("🔄 Mengirim token ke backend...");
        const response = await fetch("https://aturin-app.com/api/v1/devices/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
          body: JSON.stringify({
            device_token: token,
            device_type: "web",
            device_name: navigator.userAgent,
          }),
        });

        if (response.ok) {
          console.log("✅ Token berhasil dikirim ke backend");
        } else {
          console.error("❌ Gagal kirim token ke backend:", response.status);
        }
      } catch (backendError) {
        console.error("❌ Error kirim ke backend:", backendError);
      }

      return token;
    } else {
      console.warn("⚠️ Tidak ada token FCM (mungkin user blokir notifikasi)");
      return null;
    }
  } catch (error) {
    console.error("❌ Gagal ambil token:", error);
    console.error("❌ Error details:", error.message);
    return null;
  }
}

export function listenForForegroundMessages(callback) {
  console.log("👂 Mulai listen untuk foreground messages...");
  
  onMessage(messaging, (payload) => {
    console.log("📩 Pesan masuk (foreground):", payload);
    callback(payload);
  });
}

// Function untuk cek status FCM
export function debugFCMStatus() {
  console.log("🔍 FCM Debug Status:");
  console.log("- Notification support:", "Notification" in window);
  console.log("- Service Worker support:", "serviceWorker" in navigator);
  console.log("- Current permission:", Notification.permission);
  console.log("- User agent:", navigator.userAgent);
  console.log("- Is secure context:", window.isSecureContext);
}