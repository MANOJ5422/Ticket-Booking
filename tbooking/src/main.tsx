import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'
import { AuthProvider } from './contexts/AuthContext'
import { ShowsProvider } from './contexts/ShowsContext'


createRoot(document.getElementById('root')!).render(
<React.StrictMode>
<BrowserRouter>
<AuthProvider>
<ShowsProvider>
<App />
</ShowsProvider>
</AuthProvider>
</BrowserRouter>
</React.StrictMode>
)