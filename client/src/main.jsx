import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import App from './App'
import { ErrorBoundary } from './ErrorBoundary'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <App />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            fontFamily: "'Inter', sans-serif",
            fontSize: '14px',
            background: '#1A1208',
            color: '#F5F0E8',
            border: '1px solid #3D3328',
            borderRadius: '8px',
          },
          success: {
            iconTheme: { primary: '#22c55e', secondary: '#F5F0E8' },
            duration: 3000,
          },
          error: {
            iconTheme: { primary: '#ef4444', secondary: '#F5F0E8' },
            duration: 5000,
          },
        }}
      />
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>
)
