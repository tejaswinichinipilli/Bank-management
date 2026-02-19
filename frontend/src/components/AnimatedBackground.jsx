// src/components/AnimatedBackground.jsx
import "./animated-bg.css";

export default function AnimatedBackground() {
  return (
    <div className="animated-bg">

      {/* Neon Rings */}
      <div className="ring ring1"></div>
      <div className="ring ring2"></div>
      <div className="ring ring3"></div>

      {/* Glow Dots */}
      <div className="glow-dot dot1"></div>
      <div className="glow-dot dot2"></div>
      <div className="glow-dot dot3"></div>

      {/* Pulsing Orb */}
      <div className="orb"></div>

    </div>
  );
}
