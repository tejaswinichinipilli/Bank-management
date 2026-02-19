// src/App.jsx

import { useState, useEffect } from "react";
import Auth from "./components/Auth";
import AccountList from "./components/AccountList";
import HomeOverview from "./components/HomeOverview";
import Background from "./components/Background";
import Particles from "./components/Particles";

import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("home");
  const [theme, setTheme] = useState("dark");
  const [showLogoutPopup, setShowLogoutPopup] = useState(false);

  /* THEME TOGGLE */
  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.body.className = newTheme;   // IMPORTANT -> sets body class
  };

  // Ensure theme applied on first load
  useEffect(() => {
    document.body.className = theme;
  }, []);

  return (
    <div className={`app-container ${theme}`}>

      {/* FULLSCREEN BACKGROUND */}
      <Background theme={theme} />   {/* Pass theme */}
      <Particles showCoins={page === "home"} theme={theme} />

      {/* LOGOUT BUTTON */}
      {user && (
        <>
          <button
            className="logout-top-btn"
            onClick={() => setShowLogoutPopup(true)}
          >
            📕 Logout
          </button>

          <button className="theme-toggle-btn" onClick={toggleTheme}>
            {theme === "dark" ? "🌞" : "🌙"}
          </button>
        </>
      )}

      {/* LOGOUT POPUP */}
      {showLogoutPopup && (
        <div className="logout-popup">
          <div className="logout-box">
            <h3>Do you really want to logout?</h3>

            <div className="popup-actions">
              <button
                className="yes-btn"
                onClick={() => {
                  setUser(null);
                  setPage("home");
                  setShowLogoutPopup(false);
                }}
              >
                Yes
              </button>

              <button
                className="no-btn"
                onClick={() => setShowLogoutPopup(false)}
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}

      {/* LOGIN / DASHBOARD */}
      {!user ? (
        <Auth onLogin={(u) => setUser(u)} />
      ) : (
        <>
          {page === "home" && (
            <HomeOverview onNavigate={() => setPage("dashboard")} theme={theme} />
          )}

          {page === "dashboard" && <AccountList theme={theme} />}
        </>
      )}
    </div>
  );
}


export default App;
