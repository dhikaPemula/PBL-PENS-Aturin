/* firebase-messaging-sw.js */

importScripts("https://www.gstatic.com/firebasejs/9.17.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.17.2/firebase-messaging-compat.js");

// ✅ Init Firebase (harus sama dengan config di frontend)
firebase.initializeApp({
  apiKey: "AIzaSyDAkZbk1-2MXjo3NOvUMpSUomYYoPdQnZs",
  authDomain: "aturin-app.firebaseapp.com",
  projectId: "aturin-app",
  storageBucket: "aturin-app.firebasestorage.app",
  messagingSenderId: "63603832683",
  appId: "1:63603832683:web:5597926ae24769cf41be2e",
  measurementId: "G-74BQLBG750"
});

// ✅ Ambil instance messaging
firebase.messaging();

// // 🎨 Fungsi untuk membuat notifikasi yang menyerupai tampilan Windows
// function createEnhancedNotification(title, body, data = {}) {
//   const currentTime = new Date();
//   const timeString = currentTime.toLocaleTimeString('id-ID', { 
//     hour: '2-digit', 
//     minute: '2-digit' 
//   });
  
//   const notificationOptions = {
//     body: body,
//     icon: "/144.png", // Icon aplikasi Aturin (ganti dengan path yang sesuai)
//     badge: "/icons/aturin-badge.png", // Badge icon untuk Android
//     image: data.image || null, // Gambar besar jika ada
//     tag: "aturin-notification", // Mengelompokkan notifikasi
//     renotify: true, // Selalu tampilkan meski tag sama
//     requireInteraction: false, // Tidak perlu interaksi untuk dismiss
//     silent: false, // Dengan suara
//     timestamp: currentTime.getTime(),
    
//     // 🎯 Data tambahan untuk styling dan aksi
//     data: {
//       ...data,
//       url: data.url || "/",
//       timestamp: timeString,
//       appName: "Aturin"
//     },
    
//     // 🔔 Opsi Visual Enhancement
//     vibrate: [200, 100, 200], // Pattern vibrasi
    
//     // 📱 Actions (tombol aksi di notifikasi)
//     actions: [
//       {
//         action: "open",
//         title: "Buka Aplikasi",
//         icon: "/icons/open-icon.png"
//       },
//       {
//         action: "dismiss",
//         title: "Tutup",
//         icon: "/icons/close-icon.png"
//       }
//     ]
//   };

//   return notificationOptions;
// }

// // 🔔 Handler untuk pesan dari FCM (background)
// messaging.onBackgroundMessage((payload) => {

//   // Ekstrak data dari payload
//   const title = payload?.notification?.title || "Aturin";
//   const body = payload?.notification?.body || "Anda menerima pesan baru.";
//   const data = payload?.data || {};
  
//   // Buat notifikasi dengan style enhanced
//   const notificationOptions = createEnhancedNotification(title, body, data);
  
//   self.registration.showNotification("Aturin", notificationOptions);
// });

// 🔧 Enhanced push event listener
// self.addEventListener("push", (event) => {

//   let data = {};
//   let title = "Aturin";
//   let body = "Pesan baru dari aplikasi Aturin";

//   if (event.data) {
//     try {
//       const pushData = event.data.json();
//       data = pushData.data || {};
//       title = pushData.notification?.title || pushData.title || title;
//       body = pushData.notification?.body || pushData.body || body;
//     } catch (e) {
//       console.warn("⚠️ Push data bukan JSON:", event.data.text());
//       body = event.data.text() || body;
//     }
//   }

//   const notificationOptions = createEnhancedNotification(title, body, data);
  
//   event.waitUntil(
//     self.registration.showNotification("Aturin", notificationOptions)
//   );
// });

// 🖱️ Enhanced notification click handler
// self.addEventListener("notificationclick", (event) => {
  
//   event.notification.close();

//   const action = event.action;
//   const notificationData = event.notification.data || {};
//   const targetUrl = notificationData.url || "/";

//   // Handle berbagai aksi
//   if (action === "dismiss") {
//     // Hanya tutup notifikasi
//     return;
//   }

//   // Default action atau "open" action
//   event.waitUntil(
//     clients.matchAll({ 
//       type: "window", 
//       includeUncontrolled: true 
//     }).then((clientList) => {
//       // Cek apakah sudah ada tab yang terbuka
//       for (const client of clientList) {
//         if (client.url.includes(self.location.origin) && "focus" in client) {
//           // Fokuskan tab yang sudah ada dan navigasi ke URL target jika berbeda
//           if (targetUrl !== "/" && !client.url.includes(targetUrl)) {
//             client.navigate(targetUrl);
//           }
//           return client.focus();
//         }
//       }
      
//       // Buka tab baru jika tidak ada yang terbuka
//       if (clients.openWindow) {
//         return clients.openWindow(targetUrl);
//       }
//     })
//   );
// });

// // 📱 Handler untuk notifikasi yang ditutup
// self.addEventListener("notificationclose", (event) => {
  
//   // Anda bisa menambahkan analytics atau logging di sini
//   // Misalnya tracking berapa lama notifikasi ditampilkan
// });

// // 🎯 Fungsi utilitas untuk mengirim test notification
// self.addEventListener("message", (event) => {
//   if (event.data && event.data.type === "TEST_NOTIFICATION") {
//     const { title, body, data } = event.data;
//     const notificationOptions = createEnhancedNotification(
//       title || "Test Notification", 
//       body || "Ini adalah test notification dari Aturin",
//       data || {}
//     );
    
//     self.registration.showNotification("Aturin", notificationOptions);
//   }
// });