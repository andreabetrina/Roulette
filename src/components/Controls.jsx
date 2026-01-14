import './Controls.css';

/**
 * Controls Component
 * Provides inputs to edit slot text and a button to spin both roulettes
 * @param {Array} roulette1Slots - Slot texts for first roulette
 * @param {Array} roulette2Slots - Slot texts for second roulette
 * @param {Function} onUpdateRoulette1 - Callback to update roulette 1 slot
 * @param {Function} onUpdateRoulette2 - Callback to update roulette 2 slot
 * @param {Function} onSpin - Callback to trigger spin
 * @param {Boolean} isSpinning - Whether roulettes are currently spinning
 */
function Controls({
  roulette1Slots,
  roulette2Slots,
  onUpdateRoulette1,
  onUpdateRoulette2,
  onSpin,
  isSpinning
}) {
  return (
    <div className="controls-container">
      {/* Editable slots section */}
      <div className="slots-editor">
        {/* Roulette 1 inputs */}
        <div className="roulette-editor">
          <h3>Roulette 1 Options</h3>
          <div className="input-group">
            {roulette1Slots.map((slot, index) => (
              <div key={index} className="input-wrapper">
                <label htmlFor={`r1-slot-${index}`}>Slot {index + 1}</label>
                <input
                  id={`r1-slot-${index}`}
                  type="text"
                  value={slot}
                  onChange={(e) => onUpdateRoulette1(index, e.target.value)}
                  disabled={isSpinning}
                  maxLength={20}
                  placeholder={`Option ${index + 1}`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Roulette 2 inputs */}
        <div className="roulette-editor">
          <h3>Roulette 2 Options</h3>
          <div className="input-group">
            {roulette2Slots.map((slot, index) => (
              <div key={index} className="input-wrapper">
                <label htmlFor={`r2-slot-${index}`}>Slot {index + 1}</label>
                <input
                  id={`r2-slot-${index}`}
                  type="text"
                  value={slot}
                  onChange={(e) => onUpdateRoulette2(index, e.target.value)}
                  disabled={isSpinning}
                  maxLength={20}
                  placeholder={`Option ${index + 1}`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Spin button */}
      <div className="spin-button-container">
        <button
          className={`spin-button ${isSpinning ? 'spinning' : ''}`}
          onClick={onSpin}
          disabled={isSpinning}
        >
          {isSpinning ? 'Spinning...' : 'SPIN BOTH ROULETTES'}
        </button>
      </div>
    </div>
  );
}

export default Controls;
