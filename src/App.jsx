import { useState } from 'react';
import Roulette from './components/Roulette';
import Controls from './components/Controls';
import './App.css';

/**
 * Main App Component
 * Manages state for two parallel roulettes with editable slots
 */
function App() {
  // State for first roulette slots
  const [roulette1Slots, setRoulette1Slots] = useState([
    'Weather API',
    'Dad Joke API',
    'Colour API',
    'Public Holiday API'
  ]);

  // State for second roulette slots
  const [roulette2Slots, setRoulette2Slots] = useState([
    'Dating APP',
    'College ERP',
    'Food APP',
    'Gym APP'
  ]);

  // Spinning state for both roulettes
  const [isSpinning, setIsSpinning] = useState(false);

  // Selected slot indices for both roulettes
  const [selectedSlot1, setSelectedSlot1] = useState(null);
  const [selectedSlot2, setSelectedSlot2] = useState(null);

  /**
   * Handle spin button click
   * Spins both roulettes simultaneously
   */
  const handleSpin = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    setSelectedSlot1(null);
    setSelectedSlot2(null);

    // Random selection for both roulettes
    const randomSlot1 = Math.floor(Math.random() * 4);
    const randomSlot2 = Math.floor(Math.random() * 4);

    // Stop spinning after animation duration (3 seconds)
    setTimeout(() => {
      setSelectedSlot1(randomSlot1);
      setSelectedSlot2(randomSlot2);
      setIsSpinning(false);
    }, 3000);
  };

  /**
   * Update slot text for roulette 1
   */
  const updateRoulette1Slot = (index, value) => {
    const newSlots = [...roulette1Slots];
    newSlots[index] = value;
    setRoulette1Slots(newSlots);
  };

  /**
   * Update slot text for roulette 2
   */
  const updateRoulette2Slot = (index, value) => {
    const newSlots = [...roulette2Slots];
    newSlots[index] = value;
    setRoulette2Slots(newSlots);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Double Roulette</h1>
        <p>Edit slots and spin to see your results</p>
      </header>

      <main className="app-main">
        {/* Two parallel roulettes */}
        <div className="roulettes-container">
          <Roulette
            slots={roulette1Slots}
            isSpinning={isSpinning}
            selectedSlot={selectedSlot1}
            rouletteId="roulette-1"
          />
          
          {/* Spin button as mountain emoji */}
          <button
            className={`spin-button-emoji ${isSpinning ? 'spinning' : ''}`}
            onClick={handleSpin}
            disabled={isSpinning}
            title="Spin both roulettes"
          >
            🏔️
          </button>
          
          <Roulette
            slots={roulette2Slots}
            isSpinning={isSpinning}
            selectedSlot={selectedSlot2}
            rouletteId="roulette-2"
          />
        </div>

        {/* Controls section with inputs */}
        <Controls
          roulette1Slots={roulette1Slots}
          roulette2Slots={roulette2Slots}
          onUpdateRoulette1={updateRoulette1Slot}
          onUpdateRoulette2={updateRoulette2Slot}
          isSpinning={isSpinning}
        />
      </main>

      <footer className="app-footer">
        <p>Built with React • Minimalistic Design</p>
      </footer>
    </div>
  );
}

export default App;
