import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ isAuthenticated, username, userRole, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>
        <Link to="/" style={styles.link}>🍰 White Cake</Link>
      </div>
      
      <div style={styles.menu}>
        {!isAuthenticated ? (
          <>
            <Link to="/login" style={styles.link}>Connexion</Link>
            <Link to="/register" style={styles.link}>Inscription</Link>
          </>
        ) : (
          <>
            <Link to="/game" style={styles.link}>Jeu</Link>
            <span style={styles.username}>
              {username} {userRole === "admin" && <span style={styles.adminBadge}>(Admin)</span>}
            </span>
            <button onClick={handleLogout} style={styles.logoutBtn}>
              Déconnexion
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    backgroundColor: "#2c3e50",
    color: "white",
  },
  logo: {
    fontSize: "1.5rem",
    fontWeight: "bold",
  },
  menu: {
    display: "flex",
    gap: "1.5rem",
    alignItems: "center",
  },
  link: {
    color: "white",
    textDecoration: "none",
    padding: "0.5rem 1rem",
    borderRadius: "4px",
    transition: "background-color 0.3s",
  },
  username: {
    color: "#ecf0f1",
    fontWeight: "500",
  },
  adminBadge: {
    color: "#e74c3c",
    fontWeight: "bold",
    marginLeft: "0.5rem",
  },
  logoutBtn: {
    backgroundColor: "#e74c3c",
    color: "white",
    border: "none",
    padding: "0.5rem 1rem",
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "500",
  },
};