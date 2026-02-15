# 🍪 Gateau Clicker - Projet d'Évaluation

## 📝 Description

Un jeu de type gateau Clicker développé en React avec système d'authentification et gestion d'utilisateurs. Cliquez sur le gateau géant pour gagner des points et débloquer des améliorations !

## ✨ Fonctionnalités

### 🎮 Jeu
- Clic sur le gateau pour gagner des points
- Système d'améliorations (multiplicateurs, auto-clickers)
- Progression sauvegardée localement
- Statistiques en temps réel

### 🔐 Authentification
- **Inscription** avec validation email
- **Connexion** par username ou email
- Deux rôles : **User** et **Admin**
- Clé secrète pour créer un compte admin : `ADMIN2026`

### 👑 Panel Administrateur
- Tableau de bord avec statistiques
- Gestion des utilisateurs (modification/suppression)
- Changement de rôles
- Accès restreint aux admins uniquement

## 🚀 Installation

```bash
npm install
npm start
```

Le projet démarre sur `http://localhost:3000`

## 📂 Structure

```
src/
├── components/
│   ├── GateauButton.jsx    # Bouton cookie principal
│   ├── Navbar.jsx           # Navigation
│   ├── Stats.jsx            # Affichage des stats
│   └── UpgradesList.jsx     # Liste des améliorations
├── pages/
│   ├── Game.jsx             # Page de jeu
│   ├── Login.jsx            # Connexion
│   ├── Register.jsx         # Inscription
│   └── AdminDashboard.jsx   # Panel admin
├── App.jsx                  # Router principal
└── index.css                # Styles (thème marron/beige)
```


## 🔑 Comptes de test

**Utilisateur standard :**
- Créer un compte normalement via `/register`

**Administrateur :**
- Sélectionner "Administrateur" lors de l'inscription
- Entrer la clé : `ADMIN2024SECRET`

## 🛠️ Technologies

- React 18
- React Router v6
- LocalStorage pour persistance
- CSS Variables pour le thème

## 📱 Responsive

Interface adaptée pour desktop et mobile.

---
