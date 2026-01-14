import './Slot.css';

/**
 * Slot Component
 * Represents a single slot in the roulette disc
 * @param {String} text - The text to display in the slot
 * @param {Boolean} isSelected - Whether this slot is the selected winner
 * @param {Boolean} isSpinning - Whether the roulette is currently spinning
 * @param {Number} angle - The rotation angle for this slot position
 */
function Slot({ text, isSelected, isSpinning, angle }) {
  return (
    <div 
      className={`slot ${isSelected ? 'selected' : ''} ${isSpinning ? 'blur' : ''}`}
      style={{ transform: `rotate(${angle}deg) translateY(-120px)` }}
    >
      <div className="slot-content" style={{ transform: `rotate(-${angle}deg)` }}>
        <span className="slot-text">{text}</span>
      </div>
    </div>
  );
}

export default Slot;
