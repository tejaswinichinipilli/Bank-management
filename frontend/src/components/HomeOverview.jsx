// src/components/HomeOverview.jsx

import "./home.css";

export default function HomeOverview({ onNavigate }) {
  return (
    <div className="home-screen">

      {/* Pulsing glow behind title */}
      <div className="title-glow"></div>

      {/* Moving neon lines */}
      <div className="neon-line line1"></div>
      <div className="neon-line line2"></div>
      <div className="neon-line line3"></div>

      {/* Parallax gradient clouds */}
      <div className="cloud cloud1"></div>
      <div className="cloud cloud2"></div>

      {/* Spotlight following cursor */}
      <div className="spotlight"></div>

      <h1 className="home-title">🏦 Welcome to Your Bank</h1>

      <p className="home-subtitle">
        Upgrade your banking experience with a clean, fast and modern dashboard.
      </p>

      <button className="home-btn" onClick={onNavigate}>
        Go to Dashboard →
      </button>
    </div>
  );
}
