import React, { useState, useEffect } from "react";
import GateauButton from "../components/GateauButton";
import Stats from "../components/Stats";
import UpgradesList from "../components/UpgradesList";
import "../App.css";

const INITIAL_UPGRADES = [
  { id: 1, name: "Grand-mère", baseCost: 50, count: 0, bonus: 1 },
  { id: 2, name: "Ferme", baseCost: 200, count: 0, bonus: 5 },
  { id: 3, name: "Usine", baseCost: 1000, count: 0, bonus: 20 },
];

const MULTIPLIER_BASE_COST = 100;
const SAVE_KEY_PREFIX = "cookie-clicker-";
const SAVES_LIST_KEY = "cookie-clicker-saves-";

export default function Game({ username, userRole }) {
  const [cookies, setCookies] = useState(0);
  const [productionAuto, setProductionAuto] = useState(0);
  const [multiplicateur, setMultiplicateur] = useState(1);
  const [multiplierLevel, setMultiplierLevel] = useState(0);
  const [ameliorations, setAmeliorations] = useState(INITIAL_UPGRADES);
  const [message, setMessage] = useState("");
  const [lastSaveTime, setLastSaveTime] = useState(null);
  const [currentSaveName, setCurrentSaveName] = useState("auto");
  const [savedGames, setSavedGames] = useState([]);
  const [showSaveMenu, setShowSaveMenu] = useState(false);

  const isAdmin = userRole === "admin";
  const autoSaveKey = `${SAVE_KEY_PREFIX}${username}`;
  const savesListKey = `${SAVES_LIST_KEY}${username}`;

  /* ============================
     📋 Charger la liste des sauvegardes
  ============================ */
  const loadSavesList = () => {
    try {
      const saved = localStorage.getItem(savesListKey);
      if (saved) {
        setSavedGames(JSON.parse(saved));
      }
    } catch (error) {
      console.error("Erreur chargement liste sauvegardes:", error);
    }
  };

  /* ============================
     🔄 Chargement des données au démarrage
  ============================ */
  useEffect(() => {
    if (!username) return;

    loadSavesList();

    try {
      const saved = localStorage.getItem(autoSaveKey);
      
      if (saved) {
        const parsed = JSON.parse(saved);
        
        if (parsed && typeof parsed === 'object') {
          setCookies(parsed.cookies ?? 0);
          setProductionAuto(parsed.productionAuto ?? 0);
          setMultiplicateur(parsed.multiplicateur ?? 1);
          setMultiplierLevel(parsed.multiplierLevel ?? 0);
          setAmeliorations(parsed.ameliorations ?? INITIAL_UPGRADES);
          setLastSaveTime(parsed.lastSaveTime || null);
          
          // Production hors-ligne
          if (parsed.lastSaveTime && parsed.productionAuto > 0) {
            const now = Date.now();
            const timeAway = (now - parsed.lastSaveTime) / 1000;
            const offlineProduction = Math.floor(timeAway * parsed.productionAuto);
            
            if (offlineProduction > 0) {
              setCookies(prev => prev + offlineProduction);
              setMessage(`Vous avez gagné ${offlineProduction} gateaux pendant votre absence !`);
              setTimeout(() => setMessage(""), 5000);
            }
          }
          
          console.log("✅ Sauvegarde auto chargée");
        }
      }
    } catch (error) {
      console.error("❌ Erreur lors du chargement:", error);
      setMessage("Erreur lors du chargement de la sauvegarde.");
    }
  }, [username, autoSaveKey, savesListKey]);

  /* ============================
     💾 Sauvegarde automatique (optimisée)
  ============================ */
  useEffect(() => {
    if (!username) return;

    const saveTimeout = setTimeout(() => {
      try {
        const state = {
          cookies,
          productionAuto,
          multiplicateur,
          multiplierLevel,
          ameliorations,
          lastSaveTime: Date.now(),
          version: "1.0",
        };

        localStorage.setItem(autoSaveKey, JSON.stringify(state));
        setLastSaveTime(Date.now());
        console.log("💾 Sauvegarde auto effectuée");
      } catch (error) {
        console.error("❌ Erreur sauvegarde auto:", error);
      }
    }, 500);

    return () => clearTimeout(saveTimeout);
  }, [cookies, productionAuto, multiplicateur, multiplierLevel, ameliorations, username, autoSaveKey]);

  /* ============================
     ⚙️ Production automatique
  ============================ */
  useEffect(() => {
    if (productionAuto <= 0) return;

    const interval = setInterval(() => {
      setCookies((prev) => prev + productionAuto);
    }, 1000);

    return () => clearInterval(interval);
  }, [productionAuto]);

  /* ============================
     🍪 Clic manuel
  ============================ */
  const handleClick = () => {
    setCookies((prev) => prev + multiplicateur);
  };

  /* ============================
     🛠️ Améliorations
  ============================ */
  const getUpgradeCost = (upgrade) =>
    Math.floor(upgrade.baseCost * Math.pow(1.15, upgrade.count));

  const buyUpgrade = (id) => {
    const upgrade = ameliorations.find((u) => u.id === id);
    const cost = getUpgradeCost(upgrade);

    if (cookies < cost) {
      setMessage("Pas assez de gateaux pour cette amélioration.");
      setTimeout(() => setMessage(""), 3000);
      return;
    }

    setCookies((c) => c - cost);
    setProductionAuto((p) => p + upgrade.bonus);

    setAmeliorations((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, count: u.count + 1 } : u
      )
    );

    setMessage(`Vous avez acheté ${upgrade.name} !`);
    setTimeout(() => setMessage(""), 3000);
  };

  /* ============================
     🔥 Multiplicateur
  ============================ */
  const getMultiplierCost = () =>
    Math.floor(MULTIPLIER_BASE_COST * Math.pow(2, multiplierLevel));

  const buyMultiplier = () => {
    const cost = getMultiplierCost();

    if (cookies < cost) {
      setMessage("Pas assez de gateaux pour le multiplicateur.");
      setTimeout(() => setMessage(""), 3000);
      return;
    }

    setCookies((c) => c - cost);
    setMultiplierLevel((lvl) => lvl + 1);
    setMultiplicateur((m) => m + 0.5);

    setMessage("Multiplicateur amélioré !");
    setTimeout(() => setMessage(""), 3000);
  };

  /* ============================
     💾 Gestion des sauvegardes personnalisées
  ============================ */
  const createSave = () => {
    const saveName = prompt("Nom de la sauvegarde :");
    if (!saveName || !saveName.trim()) {
      setMessage("Nom de sauvegarde invalide.");
      setTimeout(() => setMessage(""), 3000);
      return;
    }

    try {
      const state = {
        cookies,
        productionAuto,
        multiplicateur,
        multiplierLevel,
        ameliorations,
        lastSaveTime: Date.now(),
        version: "1.0",
      };

      const saveKey = `${SAVE_KEY_PREFIX}${username}-${saveName.trim()}`;
      localStorage.setItem(saveKey, JSON.stringify(state));

      // Ajouter à la liste
      const newSave = {
        name: saveName.trim(),
        date: Date.now(),
        cookies: cookies,
        key: saveKey,
      };

      const updatedSaves = [...savedGames, newSave];
      setSavedGames(updatedSaves);
      localStorage.setItem(savesListKey, JSON.stringify(updatedSaves));

      setMessage(`✅ Sauvegarde "${saveName.trim()}" créée !`);
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      console.error("Erreur création sauvegarde:", error);
      setMessage("Erreur lors de la création.");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const loadSave = (save) => {
    try {
      const saved = localStorage.getItem(save.key);
      if (!saved) {
        setMessage("Sauvegarde introuvable.");
        setTimeout(() => setMessage(""), 3000);
        return;
      }

      const parsed = JSON.parse(saved);
      setCookies(parsed.cookies ?? 0);
      setProductionAuto(parsed.productionAuto ?? 0);
      setMultiplicateur(parsed.multiplicateur ?? 1);
      setMultiplierLevel(parsed.multiplierLevel ?? 0);
      setAmeliorations(parsed.ameliorations ?? INITIAL_UPGRADES);
      setCurrentSaveName(save.name);

      setMessage(`✅ Sauvegarde "${save.name}" chargée !`);
      setTimeout(() => setMessage(""), 3000);
      setShowSaveMenu(false);
    } catch (error) {
      console.error("Erreur chargement sauvegarde:", error);
      setMessage("Erreur lors du chargement.");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const deleteSave = (save) => {
    if (!window.confirm(`Supprimer la sauvegarde "${save.name}" ?`)) {
      return;
    }

    try {
      localStorage.removeItem(save.key);
      
      const updatedSaves = savedGames.filter(s => s.key !== save.key);
      setSavedGames(updatedSaves);
      localStorage.setItem(savesListKey, JSON.stringify(updatedSaves));

      setMessage(`❌ Sauvegarde "${save.name}" supprimée !`);
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      console.error("Erreur suppression sauvegarde:", error);
      setMessage("Erreur lors de la suppression.");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  /* ============================
     🔄 Autres fonctions
  ============================ */
  const resetGame = () => {
    setCookies(0);
    setProductionAuto(0);
    setMultiplicateur(1);
    setMultiplierLevel(0);
    setAmeliorations(INITIAL_UPGRADES);
    setCurrentSaveName("auto");
    setMessage("Partie réinitialisée !");
    setTimeout(() => setMessage(""), 3000);
  };

  const deleteAutoSave = () => {
    if (!window.confirm("Supprimer la sauvegarde automatique ?")) {
      return;
    }

    try {
      localStorage.removeItem(autoSaveKey);
      resetGame();
      setMessage("Sauvegarde automatique supprimée !");
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      console.error("Erreur suppression:", error);
      setMessage("Erreur lors de la suppression.");
    }
  };

  const manualSave = () => {
    try {
      const state = {
        cookies,
        productionAuto,
        multiplicateur,
        multiplierLevel,
        ameliorations,
        lastSaveTime: Date.now(),
        version: "1.0",
      };

      localStorage.setItem(autoSaveKey, JSON.stringify(state));
      setLastSaveTime(Date.now());
      setMessage("✅ Progression sauvegardée !");
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      console.error("❌ Erreur lors de la sauvegarde:", error);
      setMessage("Erreur lors de la sauvegarde.");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const cookiesPerSecond = productionAuto * multiplicateur;
  const cookiesPerMinute = cookiesPerSecond * 60;

  return (
    <div className="app">
      <h1>White Cake</h1>
      <p>
        Bienvenue, {username}{" "}
        {isAdmin && (
          <span style={{ color: "#e74c3c", fontWeight: "bold" }}>
            (Admin)
          </span>
        )}
      </p>

      {/* Panneau Admin */}
      {isAdmin && (
        <div className="admin-panel">
          <h2>🛡️ Panneau Admin</h2>

          <button onClick={() => setCookies(cookies + 1000)}>
            💰 Ajouter 1000 gateaux
          </button>

          <button onClick={() => setCookies(0)}>
            🗑️ Réinitialiser les gateaux
          </button>

          <button onClick={resetGame}>
            🔄 Réinitialiser la partie
          </button>

          <button
            onClick={() => {
              const bonus = Number(prompt("Combien de production ajouter ?"));
              if (!isNaN(bonus)) {
                setProductionAuto((p) => p + bonus);
                setMessage(`Production automatique +${bonus}`);
                setTimeout(() => setMessage(""), 3000);
              }
            }}
          >
            ⚙️ Modifier la production auto
          </button>

          <button onClick={deleteAutoSave}>
            ❌ Supprimer la sauvegarde auto
          </button>

          <button onClick={manualSave}>
            💾 Sauvegarder maintenant
          </button>
        </div>
      )}

      {/* Menu de gestion des sauvegardes - Pour tous les joueurs */}
      <div className="save-manager">
        <h3>💾 Gestion des sauvegardes</h3>
        
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '15px', flexWrap: 'wrap' }}>
          <button onClick={createSave}>
            ➕ Créer une sauvegarde
          </button>
          <button onClick={() => setShowSaveMenu(!showSaveMenu)}>
            📂 {showSaveMenu ? 'Masquer' : 'Voir'} mes sauvegardes ({savedGames.length})
          </button>
          <button onClick={manualSave}>
            💾 Sauvegarder
          </button>
        </div>

        {/* Liste des sauvegardes */}
        {showSaveMenu && (
          <div className="saves-list">
            {savedGames.length === 0 ? (
              <p style={{ color: 'var(--brown-light)', fontStyle: 'italic' }}>
                Aucune sauvegarde personnalisée
              </p>
            ) : (
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {savedGames.map((save, index) => (
                  <li key={index} className="save-item">
                    <div className="save-info">
                      <strong>{save.name}</strong>
                      <span style={{ fontSize: '0.85rem', color: 'var(--brown-light)' }}>
                        {new Date(save.date).toLocaleString()} - {save.cookies} 🍪
                      </span>
                    </div>
                    <div className="save-actions">
                      <button 
                        onClick={() => loadSave(save)}
                        style={{ background: 'var(--brown-light)', padding: '5px 10px', fontSize: '0.85rem' }}
                      >
                        📥 Charger
                      </button>
                      <button 
                        onClick={() => deleteSave(save)}
                        style={{ background: '#d84747', padding: '5px 10px', fontSize: '0.85rem' }}
                      >
                        🗑️ Supprimer
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <GateauButton onClick={handleClick} />

      <Stats
        cookies={cookies}
        cps={cookiesPerSecond}
        cpm={cookiesPerMinute}
        multiplicateur={multiplicateur}
        productionAuto={productionAuto}
      />

      <UpgradesList
        ameliorations={ameliorations}
        getUpgradeCost={getUpgradeCost}
        onBuyUpgrade={buyUpgrade}
        multiplierCost={getMultiplierCost()}
        onBuyMultiplier={buyMultiplier}
        multiplierLevel={multiplierLevel}
      />

      {message && <p className="feedback">{message}</p>}
      
      {lastSaveTime && (
        <p style={{ 
          fontSize: "0.8rem", 
          color: "var(--brown-light)", 
          marginTop: "20px" 
        }}>
          Dernière sauvegarde auto : {new Date(lastSaveTime).toLocaleTimeString()}
        </p>
      )}
    </div>
  );
}