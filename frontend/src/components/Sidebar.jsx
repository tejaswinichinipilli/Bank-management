// src/components/Sidebar.jsx
import { useState } from "react";

export default function Sidebar({ active = "home", onNavigate, onLogout }) {
  const [open, setOpen] = useState(true);
  const toggle = () => setOpen((s) => !s);

  return (
    <aside className={`sidebar ${open ? "open" : "closed"}`}>
      <div className="sidebar-header">
        <button className="sidebar-toggle" onClick={toggle} aria-label="Toggle menu">
          <span className="toggle-icon">{open ? "🔐" : "🏦"}</span>
        </button>
        <div className="brand">
          <span className="bank-emoji">🏛️</span>
          <strong>Bank</strong>
        </div>
      </div>

      <nav className="sidebar-nav">
        <button
          className={`nav-btn ${active === "home" ? "active" : ""}`}
          onClick={() => onNavigate("home")}
        >
          <span>🏠</span> Home
        </button>

        <button
          className={`nav-btn ${active === "add" ? "active" : ""}`}
          onClick={() => onNavigate("add")}
        >
          <span>➕</span> Add Account
        </button>

        <button
          className={`nav-btn ${active === "accounts" ? "active" : ""}`}
          onClick={() => onNavigate("accounts")}
        >
          <span>🧾</span> Accounts
        </button>

        <div style={{ flex: 1 }} />

        <button className="logout-btn" onClick={onLogout}>
          <span>📤</span> Logout
        </button>
      </nav>
    </aside>
  );
}
