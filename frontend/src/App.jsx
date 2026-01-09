import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Workshops from './pages/Workshop'
import CtfPage from './pages/CtfPage'
import { AuthProvider } from './utils/AuthContext'
import { CtfProvider } from './utils/CtfContext'

function App() {
  return (
    <BrowserRouter>
      {/* Global Background */}
      <div className="fixed inset-0 w-full h-full bg-black -z-50">
        <div className="absolute inset-0 stars-bg opacity-40"></div>
      </div>

      <AuthProvider>
        <CtfProvider>
          <Routes>
            {/* Main CTF Entry Point - Handles all /ctf/* subroutes */}
            <Route path="/ctf/*" element={<CtfPage />} />

            {/* Temporary Workshop Route */}
            <Route path="/workshops" element={<Workshops />} />

            {/* Fallbacks */}
            <Route path="/login" element={<div className="text-white">External Login Page Placeholder</div>} />

            {/* Catch all redirect to ctf root */}
            <Route path="*" element={<Navigate to="/ctf" replace />} />
          </Routes>
        </CtfProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
