import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from "../src/components/dashboard/ThemeProvider";
import { NotificationProvider } from "./context/NotificationProvider";

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <ThemeProvider>
      <NotificationProvider>
        <App />
      </NotificationProvider>
    </ThemeProvider>
  </StrictMode>,
)
