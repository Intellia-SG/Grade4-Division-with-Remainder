import React, { useState, useEffect } from 'react';

/**
 * Ambient background component rendering drifting math symbols.
 */
export default function FloatingNumbers() {
  const [particles, setParticles] = useState([]);
  const symbols = ['2,314', '=', '45', '1,23', '234', '56', '🚀', '÷', 'r', '142', '24', '78', 'r = 3'];

  useEffect(() => {
    const list = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      char: symbols[i % symbols.length],
      x: Math.random() * 94 + 3,
      delay: Math.random() * -20,
      duration: 18 + Math.random() * 16,
      size: 1.4 + Math.random() * 2.2,
      opacity: 0.05 + Math.random() * 0.08,
    }));
    setParticles(list);
  }, []);

  return (
    <div className="floating-numbers">
      {particles.map((p) => (
        <span
          key={p.id}
          className="floating-number"
          style={{
            left: `${p.x}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            fontSize: `${p.size}rem`,
            opacity: p.opacity,
          }}
        >
          {p.char}
        </span>
      ))}
    </div>
  );
}
