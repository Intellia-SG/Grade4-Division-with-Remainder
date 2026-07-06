import React, { useState, useEffect } from 'react';

/**
 * Ambient background component rendering drifting math symbols.
 */
export default function FloatingNumbers() {
  const [particles, setParticles] = useState([]);
  const symbols = ['÷', 'r', '19', '5', '3', '26', '3', '8', '23', '5', '4', '÷', '87', '43', '14', 'r'];

  useEffect(() => {
    const list = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      char: symbols[i % symbols.length],
      x: Math.random() * 100,
      y: 100 + Math.random() * 10, // start below screen
      delay: Math.random() * -15, // staggered start times
      duration: 15 + Math.random() * 15,
      size: 1.5 + Math.random() * 2,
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
          }}
        >
          {p.char}
        </span>
      ))}
    </div>
  );
}
