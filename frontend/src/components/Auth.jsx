// src/components/Auth.jsx
import { useState, useEffect } from "react";
import "./Auth.css";

export default function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  // FORM FIELDS
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");

  const [typedText, setTypedText] = useState("");
  const [loginError, setLoginError] = useState("");
  const [showRegisterMsg, setShowRegisterMsg] = useState(false);

  const [strength, setStrength] = useState(""); // Password Strength

  const titleText = "Bank Management System";

  // TYPEWRITER EFFECT
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTypedText(titleText.slice(0, index));
      index++;
      if (index > titleText.length) clearInterval(interval);
    }, 70);
    return () => clearInterval(interval);
  }, []);

  // PASSWORD STRENGTH CHECKER
  const checkStrength = (pwd) => {
    if (pwd.length < 4) return "weak";
    if (pwd.match(/[A-Z]/) && pwd.match(/[0-9]/) && pwd.length >= 6) return "strong";
    return "medium";
  };

  // Retrieve users
  const getStoredUsers = () => {
    const users = localStorage.getItem("users");
    return users ? JSON.parse(users) : [];
  };

  // Save user
  const saveUser = (user) => {
    const users = getStoredUsers();
    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));
  };

  // Generate avatar initials
  const getInitials = (name) => {
    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  };

  // LOGIN OR REGISTER
  const handleSubmit = () => {
    if (isLogin) {
      // LOGIN MODE
      const users = getStoredUsers();
      const found = users.find(
        (u) =>
          u.username.toLowerCase() === username.trim().toLowerCase() &&
          u.password === password.trim()
      );

      if (found) {
        setLoginError("");
        onLogin({ username: found.username, avatar: found.avatar });
      } else {
        setLoginError("❌ Incorrect username or password!");
      }
    }

    else {
      // REGISTER MODE VALIDATIONS
      if (!username || !password || !confirmPassword || !email || !fullName) {
        setLoginError("❌ Please fill all fields!");
        return;
      }

      if (password !== confirmPassword) {
        setLoginError("❌ Passwords do not match!");
        return;
      }

      const users = getStoredUsers();
      const exists = users.find(
        (u) => u.username.toLowerCase() === username.toLowerCase()
      );

      if (exists) {
        setLoginError("❌ Username already exists!");
        return;
      }

      const avatar = getInitials(fullName);

      saveUser({
        username: username.trim(),
        password: password.trim(),
        email,
        fullName,
        avatar,
      });

      setLoginError("");
      setShowRegisterMsg(true);

      // CLEAR FIELDS
      setUsername("");
      setPassword("");
      setConfirmPassword("");
      setEmail("");
      setFullName("");

      setTimeout(() => setShowRegisterMsg(false), 1500);
    }
  };

  return (
    <div className="auth-container">

      {/* Waves */}
      <div className="wave" />
      <div className="wave" />
      <div className="wave" />

      {/* Glow Orbs */}
      <div className="glow-orb" />
      <div className="glow-orb" />

      {/* Particles */}
      <div className="auth-particles">
        {Array.from({ length: 25 }).map((_, i) => (
          <span key={i} className="particle"></span>
        ))}
      </div>

      {/* Login Box */}
      <div className="login-box slide-up fade-logo">

        <div className="logo-fade">🏦</div>

        <h1 className="auth-title">
          <span className="typed">{typedText}</span>
          <span className="cursor">|</span>
        </h1>

        {/* Tabs */}
        <div className="auth-tabs">
          <button
            className={`tab-btn ${isLogin ? "active" : ""}`}
            onClick={() => {
              setIsLogin(true);
              setLoginError("");
            }}
          >
            Login
          </button>

          <button
            className={`tab-btn ${!isLogin ? "active" : ""}`}
            onClick={() => {
              setIsLogin(false);
              setLoginError("");
            }}
          >
            Register
          </button>
        </div>

        <div className="auth-form">

          {/* Username */}
          <input
            type="text"
            placeholder="Username"
            className="auth-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          {/* REGISTER FIELDS */}
          {!isLogin && (
            <div className="register-extra animated-fields">
              <input
                type="text"
                placeholder="Full Name"
                className="auth-input"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />

              <input
                type="email"
                placeholder="Email"
                className="auth-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <input
                type="password"
                placeholder="Set Password"
                className="auth-input"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setStrength(checkStrength(e.target.value));
                }}
              />

              {/* Strength Meter */}
              {password && (
                <div className={`strength-meter ${strength}`}>
                  {strength === "weak" && "Weak"}
                  {strength === "medium" && "Medium"}
                  {strength === "strong" && "Strong"}
                </div>
              )}

              <input
                type="password"
                placeholder="Confirm Password"
                className="auth-input"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          )}

          {/* PASSWORD FIELD (Login Mode) */}
          {isLogin && (
            <div className="password-box">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="auth-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <span
                className="eye-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "🙈" : "👁️"}
              </span>
            </div>
          )}

          <button className="login-btn glow-hover" onClick={handleSubmit}>
            {isLogin ? "Login" : "Register"}
          </button>

          {loginError && <p className="error-msg">{loginError}</p>}
        </div>
      </div>

      {/* Success Toast */}
      {showRegisterMsg && (
        <div className="register-toast">
          <div className="register-popup">🎉 Registered Successfully!</div>
        </div>
      )}
    </div>
  );
}
