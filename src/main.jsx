import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { DataRefreshProvider } from './core/context/DataRefreshContext'
import { registerSW } from 'virtual:pwa-register'

// Register Service Worker
const updateSW = registerSW({
  onNeedRefresh() {
  },
  onOfflineReady() {
  },
})

createRoot(document.getElementById("root")).render(
  // <StrictMode>
  //   <BrowserRouter>
  //     <DataRefreshProvider>
  //       <App />
  //     </DataRefreshProvider>
  //   </BrowserRouter>
  // </StrictMode>,

  <App />
)