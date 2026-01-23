import './Roulette.css';

/**
 * Roulette Component
 * Displays a spinning roulette disc with 4 wedge-shaped segments
 * @param {Array} slots - Array of 4 slot text values
 * @param {Boolean} isSpinning - Whether the roulette is currently spinning
 * @param {Number} selectedSlot - Index of the selected slot (0-3)
 * @param {String} rouletteId - Unique identifier for this roulette
 */
function Roulette({ slots, isSpinning, selectedSlot, rouletteId }) {
  // Calculate rotation angle for final position
  // Rotate the wheel so the selected slot is at the top (under the arrow)
  // Each slot is 90° apart, and we need a -45° offset to center the slot
  const finalRotation = selectedSlot !== null ? -(selectedSlot * 90) - 45 : -45;
  
  // Colors for alternating segments
  const segmentColors = [
    'var(--parchment)',
    'rgba(234, 215, 183, 0.7)',
    'var(--parchment)',
    'rgba(234, 215, 183, 0.7)'
  ];
  
  return (
    <div className="roulette-wrapper">
      {/* Arrow pointer at the top */}
      <div className="arrow-pointer"></div>
      
      <div className="roulette-container">
        {/* Circular disc with wedge segments */}
        <div className="roulette-disc-wrapper">
          <div 
            className={`roulette-disc ${isSpinning ? 'spinning' : ''}`}
            style={{ transform: `rotate(${finalRotation}deg)` }}
          >
            <svg className="wheel-svg" viewBox="0 0 300 300">
              <defs>
                {/* Define radial gradient for wood texture */}
                <radialGradient id="woodGradient">
                  <stop offset="0%" stopColor="rgba(107, 62, 38, 0.3)" />
                  <stop offset="100%" stopColor="rgba(28, 28, 28, 0.5)" />
                </radialGradient>
              </defs>
              
              {/* Render 4 wedge segments */}
              {slots.map((slotText, index) => {
                const startAngle = index * 90;
                const endAngle = startAngle + 90;
                // Highlight the segment facing up (under the arrow)
                // After rotation, we need to check which segment is at the top (0°)
                const isSelected = !isSpinning && selectedSlot !== null && selectedSlot === index;
                
                // Calculate wedge path
                const startRad = (startAngle - 90) * Math.PI / 180;
                const endRad = (endAngle - 90) * Math.PI / 180;
                const radius = 150;
                
                const x1 = 150 + radius * Math.cos(startRad);
                const y1 = 150 + radius * Math.sin(startRad);
                const x2 = 150 + radius * Math.cos(endRad);
                const y2 = 150 + radius * Math.sin(endRad);
                
                const pathData = `M 150 150 L ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2} Z`;
                
                return (
                  <g key={index}>
                    {/* Wedge segment */}
                    <path
                      d={pathData}
                      fill={isSelected ? 'url(#selectedGradient)' : segmentColors[index]}
                      stroke="var(--rust-brown)"
                      strokeWidth="3"
                      className={isSelected ? 'selected-segment' : ''}
                    />
                    
                    {/* Text label */}
                    <text
                      x="150"
                      y="150"
                      transform={`rotate(${startAngle + 45} 150 150) translate(0 -80)`}
                      textAnchor="middle"
                      className={`segment-text ${isSelected ? 'selected-text' : ''} ${isSpinning ? 'blur-text' : ''}`}
                      fill="var(--ash-black)"
                      fontSize="16"
                      fontWeight="700"
                    >
                      {slotText}
                    </text>
                  </g>
                );
              })}
              
              {/* Selected gradient definition */}
              <defs>
                <radialGradient id="selectedGradient">
                  <stop offset="0%" stopColor="var(--burnt-gold)" />
                  <stop offset="100%" stopColor="rgba(193, 154, 63, 0.7)" />
                </radialGradient>
              </defs>
            </svg>
            
            {/* Center circle decoration */}
            <div className="center-circle"></div>
          </div>
        </div>
      </div>
      
      {/* Result display */}
      {selectedSlot !== null && !isSpinning && (
        <div className="result-display">
          <span className="result-label">Selected:</span>
          <span className="result-value">{slots[selectedSlot]}</span>
        </div>
      )}
    </div>
  );
}

export default Roulette;
