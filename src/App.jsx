import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Game from "./pages/Game";
export default function App() {
  const [username, setUsername] = useState("");
  const [userRole, setUserRole] = useState("player");
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Vérifier si l'utilisateur est déjà connecté au chargement
  useEffect(() => {
    const savedSession = localStorage.getItem('current-session');
    if (savedSession) {
      const session = JSON.parse(savedSession);
      setUsername(session.username);
      setUserRole(session.role || "player");
      setIsAuthenticated(true);
    }
  }, []);

  // Fonction de connexion
  const handleLogin = (username, role = "player") => {
    setUsername(username);
    setUserRole(role);
    setIsAuthenticated(true);
    // Sauvegarder la session
    localStorage.setItem('current-session', JSON.stringify({ 
      username,
      role,
      loginTime: Date.now() 
    }));
  };

  // Fonction de déconnexion
  const handleLogout = () => {
    setUsername("");
    setUserRole("player");
    setIsAuthenticated(false);
    localStorage.removeItem('current-session');
  };

  return (
    <BrowserRouter>
      <Navbar isAuthenticated={isAuthenticated} username={username} userRole={userRole} onLogout={handleLogout} />
      <Routes>
        <Route 
          path="/login" 
          element={
            isAuthenticated ? 
            <Navigate to="/game" replace /> : 
            <Login setUsername={handleLogin} />
          } 
        />
        <Route 
          path="/register" 
          element={
            isAuthenticated ? 
            <Navigate to="/game" replace /> : 
            <Register />
          } 
        />
        <Route 
          path="/game" 
          element={
            isAuthenticated ? 
            <Game username={username} userRole={userRole} /> : 
            <Navigate to="/login" replace />
          } 
        />
        <Route 
          path="/" 
          element={<Navigate to={isAuthenticated ? "/game" : "/login"} replace />} 
        />
      </Routes>
    </BrowserRouter>
  );
}