// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import HackathonPage from "./pages/hackathonPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main Hackathon Teams page */}
        <Route path="/hackathon" element={<HackathonPage />} />

        {/* Default route */}
        <Route path="/" element={<Navigate to="/hackathon" replace />} />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/hackathon" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
