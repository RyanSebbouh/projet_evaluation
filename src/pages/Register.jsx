import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user"); // "user" ou "admin"
  const [adminKey, setAdminKey] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // Clé secrète pour créer un compte admin (à changer en production)
  const ADMIN_SECRET_KEY = "ADMIN2026SECRET";

  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleRegister = (e) => {
    e.preventDefault();

    // Validation des champs
    if (!username.trim() || !email.trim() || !password.trim()) {
      setMessage("Veuillez remplir tous les champs.");
      return;
    }

    if (!isValidEmail(email)) {
      setMessage("Veuillez entrer une adresse email valide.");
      return;
    }

    if (password.length < 6) {
      setMessage("Le mot de passe doit contenir au moins 6 caractères.");
      return;
    }

    // Vérification de la clé admin si le rôle admin est sélectionné
    if (role === "admin") {
      if (!adminKey.trim()) {
        setMessage("Veuillez entrer la clé administrateur.");
        return;
      }
      if (adminKey !== ADMIN_SECRET_KEY) {
        setMessage("Clé administrateur incorrecte.");
        return;
      }
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const exists = users.find(
      (u) => u.username === username || u.email === email
    );

    if (exists) {
      setMessage("Un compte avec ce nom ou cet email existe déjà.");
      return;
    }

    const newUser = {
      username,
      email,
      password,
      role: role, // "user" ou "admin"
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    setMessage(`Compte ${role === "admin" ? "administrateur" : "utilisateur"} créé avec succès !`);
    setTimeout(() => navigate("/login"), 1500);
  };

  return (
    <div className="auth-container">
      <h2>Créer un compte</h2>
      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Nom d'utilisateur"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Adresse email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Mot de passe (min. 6 caractères)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {/* Sélection du rôle */}
        <div className="role-selection">
          <label>
            <input
              type="radio"
              name="role"
              value="user"
              checked={role === "user"}
              onChange={(e) => setRole(e.target.value)}
            />
            Utilisateur
          </label>
          <label>
            <input
              type="radio"
              name="role"
              value="admin"
              checked={role === "admin"}
              onChange={(e) => setRole(e.target.value)}
            />
            Administrateur
          </label>
        </div>

        {/* Champ clé admin (affiché uniquement si admin est sélectionné) */}
        {role === "admin" && (
          <input
            type="password"
            placeholder="Clé administrateur"
            value={adminKey}
            onChange={(e) => setAdminKey(e.target.value)}
            required
          />
        )}

        <button type="submit">S'inscrire</button>
      </form>
      {message && <p className="feedback">{message}</p>}
    </div>
  );
}