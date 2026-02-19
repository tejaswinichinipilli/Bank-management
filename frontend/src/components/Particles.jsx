// src/components/Particles.jsx

export default function Particles({ showCoins }) {
  return (
    <div className="particles-container">
      {showCoins &&
        [...Array(18)].map((_, i) => (
          <span key={i} className="rupee-coin">
            ₹
          </span>
        ))}
    </div>
  );
}
