/* firebase-messaging-sw.js */
importScripts("https://www.gstatic.com/firebasejs/9.17.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.17.2/firebase-messaging-compat.js");

firebase.initializeApp({
apiKey: "AIzaSyDAkZbk1-2MXjo3NOvUMpSUomYYoPdQnZs",
  authDomain: "aturin-app.firebaseapp.com",
  projectId: "aturin-app",
  storageBucket: "aturin-app.firebasestorage.app",
  messagingSenderId: "63603832683",
  appId: "1:63603832683:web:5597926ae24769cf41be2e",
  measurementId: "G-74BQLBG750"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log("[firebase-messaging-sw.js] Received background message ", payload);
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
