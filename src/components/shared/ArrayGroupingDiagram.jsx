import React from 'react';

/**
 * Array Grouping Diagram.
 * Renders boxes representing equal groups, with a separate highlighted area for leftovers.
 * @param {number} groups - number of divisor groups (e.g., 4)
 * @param {number} perGroup - quotient (items per group, e.g., 5)
 * @param {number} leftover - remainder (e.g., 3)
 * @param {string} emoji - emoji representing items (default: '⭐')
 */
export default function ArrayGroupingDiagram({ groups, perGroup, leftover, emoji = '⭐' }) {
  // Scale down height and spacing for compact viewport
  const width = 392;
  const height = groups > 4 ? 164 : 96;
  
  // Calculate layout coordinates
  const boxes = [];
  const spacingX = 74;
  const spacingY = 74;
  const startX = 18;
  const startY = 18;

  for (let i = 0; i < groups; i++) {
    const col = i % 4;
    const row = Math.floor(i / 4);
    boxes.push({
      id: i,
      x: startX + col * spacingX,
      y: startY + row * spacingY,
    });
  }

  // Draw leftovers
  const leftoverBoxX = startX + Math.min(groups, 4) * spacingX;
  const leftoverBoxY = startY;

  return (
    <div className="group-diagram-container" style={{ width: '100%', display: 'flex', justifyContent: 'center', overflowX: 'auto' }}>
      <svg 
        width={width} 
        height={height} 
        viewBox={`0 0 ${width} ${height}`} 
        xmlns="http://www.w3.org/2000/svg"
        style={{ 
          background: 'rgba(255,255,255,0.02)', 
          borderRadius: '12px', 
          border: '1px solid rgba(255,255,255,0.06)', 
          padding: '6px',
          maxWidth: '100%',
          height: 'auto'
        }}
      >
        {/* Draw Equal Groups */}
        {boxes.map((box, bIdx) => (
          <g key={box.id}>
            {/* Dashed group container */}
            <rect 
              x={box.x} 
              y={box.y} 
              width="62" 
              height="62" 
              rx="10" 
              fill="rgba(255, 255, 255, 0.03)" 
              stroke="#6a42b0" 
              strokeWidth="2" 
              strokeDasharray="3 2" 
            />
            {/* Group Label */}
            <text 
              x={box.x + 31} 
              y={box.y + 11} 
              fontSize="9" 
              fill="rgba(255,255,255,0.6)" 
              textAnchor="middle" 
              fontWeight="600"
            >
              Group {bIdx + 1}
            </text>

            {/* Draw items inside this group */}
            {Array.from({ length: perGroup }).map((_, itemIdx) => {
              const itemCol = itemIdx % 3;
              const itemRow = Math.floor(itemIdx / 3);
              const ix = box.x + 12 + itemCol * 18;
              const iy = box.y + 28 + itemRow * 16;
              return (
                <text key={itemIdx} x={ix} y={iy} fontSize="13" textAnchor="middle">
                  {emoji}
                </text>
              );
            })}
          </g>
        ))}

        {/* Draw Leftovers Box */}
        {leftover > 0 && (
          <g>
            <rect 
              x={leftoverBoxX} 
              y={leftoverBoxY} 
              width="72" 
              height="62" 
              rx="10" 
              fill="rgba(231, 29, 54, 0.08)" 
              stroke="#e71d36" 
              strokeWidth="2" 
            />
            <text 
              x={leftoverBoxX + 36} 
              y={leftoverBoxY + 11} 
              fontSize="9" 
              fill="#ff9f1c" 
              textAnchor="middle" 
              fontWeight="700"
            >
              Leftovers
            </text>
            <text 
              x={leftoverBoxX + 36} 
              y={leftoverBoxY + 55} 
              fontSize="8" 
              fill="#e71d36" 
              textAnchor="middle" 
              fontWeight="700"
            >
              REMAINDER
            </text>

            {/* Leftover items */}
            {Array.from({ length: leftover }).map((_, itemIdx) => {
              const itemCol = itemIdx % 3;
              const itemRow = Math.floor(itemIdx / 3);
              const ix = leftoverBoxX + 13 + itemCol * 20;
              const iy = leftoverBoxY + 28 + itemRow * 16;
              return (
                <text key={itemIdx} x={ix} y={iy} fontSize="14" textAnchor="middle" className="bounceIn">
                  {emoji}
                </text>
              );
            })}
          </g>
        )}
      </svg>
    </div>
  );
}
