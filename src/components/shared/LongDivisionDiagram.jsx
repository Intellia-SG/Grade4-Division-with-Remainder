import React from 'react';

/**
 * Reusable SVG Long Division Scaffold.
 * Displays dividend, divisor, quotient, subtraction steps, and remainder badge.
 * @param {number} dividend - the starting number
 * @param {number} divisor - number to divide by
 * @param {number} quotient - the result quotient
 * @param {number} remainder - the leftover amount
 * @param {number} revealStep - progress indicator (0: show only divisor/dividend, 1: show quotient, 2: show product/subtraction/remainder)
 * @param {boolean} highlightError - triggers shake class
 */
export default function LongDivisionDiagram({
  dividend,
  divisor,
  quotient,
  remainder,
  revealStep = 2,
  highlightError = false
}) {
  const product = divisor * quotient;

  return (
    <svg 
      viewBox="0 0 280 180" 
      xmlns="http://www.w3.org/2000/svg"
      className={highlightError ? 'shake' : ''}
      style={{ overflow: 'visible' }}
    >
      {/* Divisor */}
      <text x="15" y="75" fontSize="24" fontWeight="700" fill="#ffb703" textAnchor="end">
        {divisor}
      </text>

      {/* Division bracket */}
      <path 
        d="M 25 35 L 25 90 L 170 90" 
        stroke="#6a42b0" 
        strokeWidth="3" 
        fill="none" 
      />
      <line 
        x1="25" 
        y1="35" 
        x2="40" 
        y2="25" 
        stroke="#6a42b0" 
        strokeWidth="3" 
      />

      {/* Dividend */}
      <text x="40" y="75" fontSize="26" fontWeight="700" fill="#ffffff">
        {dividend}
      </text>

      {/* Quotient (above the bracket) */}
      <text 
        x="40" 
        y="20" 
        fontSize="24" 
        fontWeight="700" 
        fill="#ffb703"
        style={{ transition: 'opacity 0.3s ease' }}
      >
        {revealStep >= 1 ? quotient : '?'}
      </text>

      {/* Subtract Product (revealStep >= 2) */}
      {revealStep >= 2 && (
        <>
          {/* Subtraction line */}
          <line 
            x1="30" 
            y1="120" 
            x2="100" 
            y2="120" 
            stroke="#ffffff" 
            strokeWidth="2" 
            opacity="0.8" 
          />
          {/* Subtraction sign */}
          <text x="15" y="112" fontSize="20" fontWeight="600" fill="#ff7043">
            −
          </text>
          {/* Product value */}
          <text x="40" y="112" fontSize="24" fontWeight="600" fill="#ff7043">
            {product}
          </text>

          {/* Result Remainder under the subtraction line */}
          <text x="40" y="150" fontSize="24" fontWeight="700" fill="#2ec4b6">
            {remainder}
          </text>
        </>
      )}

      {/* Remainder badge in the top-right */}
      {revealStep >= 2 && (
        <g transform="translate(190, 45)" className="bounceIn">
          <circle 
            cx="0" 
            cy="0" 
            r="28" 
            fill={remainder > 0 ? 'rgba(255, 183, 3, 0.15)' : 'rgba(46, 196, 182, 0.15)'} 
            stroke={remainder > 0 ? '#ffb703' : '#2ec4b6'} 
            strokeWidth="2" 
          />
          <text 
            x="0" 
            y="6" 
            textAnchor="middle" 
            fontSize="16" 
            fontWeight="700" 
            fill={remainder > 0 ? '#ffdc5e' : '#cbf3f0'}
          >
            r{remainder}
          </text>
        </g>
      )}
    </svg>
  );
}
