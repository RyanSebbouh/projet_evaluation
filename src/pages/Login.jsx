import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ setUsername }) {
  const [identifier, setIdentifier] = useState(""); // username ou email
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!identifier.trim() || !password.trim()) {
      setMessage("Veuillez remplir tous les champs.");
      return;
    }

    // Récupérer tous les utilisateurs
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    // Chercher par username OU email
    const user = users.find(
      (u) => u.username === identifier || u.email === identifier
    );

    if (!user) {
      setMessage("Utilisateur introuvable.");
      return;
    }

    if (user.password !== password) {
      setMessage("Mot de passe incorrect.");
      return;
    }

    // Connexion OK → transmettre username + rôle
    setUsername(user.username, user.role || "user");

    // Afficher un message de bienvenue selon le rôle
    const welcomeMessage = user.role === "admin" 
      ? "Connexion réussie en tant qu'administrateur !" 
      : "Connexion réussie !";
    
    setMessage(welcomeMessage);

    // Redirection après un court délai
    setTimeout(() => {
      if (user.role === "admin") {
        navigate("/admin"); // Page admin si disponible
      } else {
        navigate("/game");
      }
    }, 1000);
  };

  return (
    <div className="page">
      <h1>Connexion</h1>
      <input
        type="text"
        placeholder="Nom d'utilisateur ou Email"
        value={identifier}
        onChange={(e) => setIdentifier(e.target.value)}
      />
      <input
        type="password"
        placeholder="Mot de passe"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>Se connecter</button>
      {message && <p className="feedback">{message}</p>}
      
      <p style={{ marginTop: "20px", fontSize: "14px", color: "#666" }}>
        Pas encore de compte ? <a href="/register">S'inscrire</a>
      </p>
    </div>
  );
}