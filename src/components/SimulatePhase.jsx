import React, { useState, useEffect, useRef } from 'react';
import SharingGridStation from './simulations/SharingGridStation';
import LongDivisionStation from './simulations/LongDivisionStation';
import SentenceCheckStation from './simulations/SentenceCheckStation';
import { narrate } from '../utils/audio';
import { 
  simulateSharingGridIntro, 
  simulateLongDivisionIntro, 
  simulateSentenceCheckIntro 
} from '../utils/narration';

const STATIONS = [
  { id: 0, name: 'Sharing Grid', icon: '🍬' },
  { id: 1, name: 'Long Division', icon: '➗' },
  { id: 2, name: 'Sentence Check', icon: '📝' },
];

export default function SimulatePhase({ onComplete, audioEnabled, updateSimStationsComplete, simStationsComplete = [false, false, false] }) {
  const [activeStation, setActiveStation] = useState(0);
  const narrationRef = useRef(null);

  // Play narration when switching stations
  useEffect(() => {
    if (!audioEnabled) return;
    narrationRef.current?.cancel();

    let segments = [];
    if (activeStation === 0) segments = simulateSharingGridIntro();
    else if (activeStation === 1) segments = simulateLongDivisionIntro();
    else if (activeStation === 2) segments = simulateSentenceCheckIntro();

    narrationRef.current = narrate(segments, true);
    return () => {
      narrationRef.current?.cancel();
    };
  }, [activeStation, audioEnabled]);

  const handleStationComplete = (isCorrect) => {
    if (isCorrect) {
      const newStatus = [...simStationsComplete];
      newStatus[activeStation] = true;
      updateSimStationsComplete(newStatus);
    }
  };

  const allDone = simStationsComplete.every(Boolean);

  return (
    <div className="simulate-phase" style={{ animation: 'fadeIn 0.5s ease' }}>
      {/* Header */}
      <div className="simulate-header">
        <h3 className="simulate-label">🧪 Simulate Phase</h3>
        <p className="simulate-sublabel">Practice sharing, long division steps, and equations below!</p>
      </div>

      {/* Tabs */}
      <div 
        style={{ 
          display: 'flex', 
          gap: '12px', 
          justifyContent: 'center', 
          marginBottom: '16px',
          width: '100%',
          maxWidth: '1000px'
        }}
      >
        {STATIONS.map((st) => (
          <button
            key={st.id}
            className={`btn btn-sm ${activeStation === st.id ? 'btn-primary' : 'btn-outline'}`}
            style={{ 
              flex: 1, 
              padding: '12px 6px', 
              fontSize: '1.05rem',
              fontWeight: '700',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px'
            }}
            onClick={() => setActiveStation(st.id)}
          >
            <span style={{ fontSize: '1.4rem' }}>{st.icon}</span>
            <span>{st.name} {simStationsComplete[st.id] ? '✅' : ''}</span>
          </button>
        ))}
      </div>

      {/* Main Glass Card container */}
      <div className="glass-card" style={{ maxWidth: '1000px', width: '100%', padding: '28px 36px' }}>
        {activeStation === 0 && (
          <SharingGridStation onStationComplete={handleStationComplete} />
        )}
        {activeStation === 1 && (
          <LongDivisionStation onStationComplete={handleStationComplete} />
        )}
        {activeStation === 2 && (
          <SentenceCheckStation onStationComplete={handleStationComplete} />
        )}
      </div>

      {/* Next Phase Button */}
      {allDone && (
        <button
          className="btn btn-green btn-lg bounceIn"
          onClick={onComplete}
          id="simulate-continue-btn"
          style={{ marginTop: '24px', width: '100%', maxWidth: '520px' }}
        >
          🚀 Proceed to Practice Phase!
        </button>
      )}

      {/* Completion tracker message */}
      {!allDone && (
        <div style={{ marginTop: '16px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          Solve all 3 sandbox stations to unlock the Practice Phase! ({simStationsComplete.filter(Boolean).length}/3 completed)
        </div>
      )}
    </div>
  );
}
