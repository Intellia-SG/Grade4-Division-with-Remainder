import React, { useState, useEffect } from 'react';
import { sounds } from '../../utils/audio';

const SHARING_PRESETS = [
  { label: '🍬 14 Sweets among 4 plates', total: 14, divisor: 4, emoji: '🍬' },
  { label: '🧁 17 Cupcakes among 3 plates', total: 17, divisor: 3, emoji: '🧁' },
  { label: '🍎 23 Apples among 5 plates', total: 23, divisor: 5, emoji: '🍎' },
];

export default function SharingGridStation({ onStationComplete }) {
  const [presetIndex, setPresetIndex] = useState(0);
  const currentPreset = SHARING_PRESETS[presetIndex];
  
  const targetQuotient = Math.floor(currentPreset.total / currentPreset.divisor);
  const targetRemainder = currentPreset.total % currentPreset.divisor;

  const [pool, setPool] = useState([]);
  const [plates, setPlates] = useState([]);
  const [leftovers, setLeftovers] = useState([]);
  const [selectedTokenId, setSelectedTokenId] = useState(null);
  const [isDone, setIsDone] = useState(false);

  // Initialize pool and plates
  useEffect(() => {
    resetPreset();
  }, [presetIndex]);

  const resetPreset = () => {
    // Generate pool
    const initialPool = Array.from({ length: currentPreset.total }, (_, i) => ({
      id: i,
      emoji: currentPreset.emoji
    }));
    setPool(initialPool);
    
    // Generate empty plates
    const initialPlates = Array.from({ length: currentPreset.divisor }, () => []);
    setPlates(initialPlates);
    
    // Empty leftovers
    setLeftovers([]);
    setSelectedTokenId(null);
    setIsDone(false);
  };

  // Check if correctly shared
  const checkSharing = (updatedPool, updatedPlates, updatedLeftovers) => {
    if (updatedPool.length > 0) return false;
    
    // Every plate must have exactly the target quotient
    const allPlatesCorrect = updatedPlates.every(plate => plate.length === targetQuotient);
    const leftoversCorrect = updatedLeftovers.length === targetRemainder;

    if (allPlatesCorrect && leftoversCorrect) {
      sounds.correct();
      setIsDone(true);
      onStationComplete(true);
      return true;
    }
    return false;
  };

  // Click-to-move handlers
  const handleSelectToken = (tokenId) => {
    sounds.click();
    setSelectedTokenId(tokenId === selectedTokenId ? null : tokenId);
  };

  const handlePlaceInPlate = (plateIdx) => {
    if (selectedTokenId === null) return;
    sounds.click();
    
    const token = pool.find(t => t.id === selectedTokenId);
    if (!token) return;

    // Move from pool to plate
    const newPool = pool.filter(t => t.id !== selectedTokenId);
    const newPlates = plates.map((plate, idx) => 
      idx === plateIdx ? [...plate, token] : plate
    );

    setPool(newPool);
    setPlates(newPlates);
    setSelectedTokenId(null);
    checkSharing(newPool, newPlates, leftovers);
  };

  const handlePlaceInLeftovers = () => {
    if (selectedTokenId === null) return;
    sounds.click();

    const token = pool.find(t => t.id === selectedTokenId);
    if (!token) return;

    // Move from pool to leftovers
    const newPool = pool.filter(t => t.id !== selectedTokenId);
    const newLeftovers = [...leftovers, token];

    setPool(newPool);
    setLeftovers(newLeftovers);
    setSelectedTokenId(null);
    checkSharing(newPool, plates, newLeftovers);
  };

  const handleReturnToPool = (token, source, sourceIdx) => {
    sounds.click();
    
    // Add back to pool
    const newPool = [...pool, token];
    
    let newPlates = [...plates];
    let newLeftovers = [...leftovers];

    if (source === 'plate') {
      newPlates = plates.map((plate, idx) => 
        idx === sourceIdx ? plate.filter(t => t.id !== token.id) : plate
      );
    } else {
      newLeftovers = leftovers.filter(t => t.id !== token.id);
    }

    setPool(newPool);
    setPlates(newPlates);
    setLeftovers(newLeftovers);
    setIsDone(false);
  };

  // Auto-deal feature: Deals 1 round to all plates
  const handleDealOneRound = () => {
    if (pool.length < currentPreset.divisor) {
      // Not enough left to deal another full round. Move all remaining to leftovers!
      sounds.click();
      const newLeftovers = [...leftovers, ...pool];
      const newPool = [];
      setPool(newPool);
      setLeftovers(newLeftovers);
      checkSharing(newPool, plates, newLeftovers);
      return;
    }

    sounds.click();
    // Take 'divisor' tokens from pool
    const tokensToDeal = pool.slice(0, currentPreset.divisor);
    const remainingPool = pool.slice(currentPreset.divisor);

    // Give 1 to each plate
    const newPlates = plates.map((plate, idx) => [...plate, tokensToDeal[idx]]);
    
    setPool(remainingPool);
    setPlates(newPlates);
    checkSharing(remainingPool, newPlates, leftovers);
  };

  return (
    <div className="sharing-grid-container" style={{ animation: 'slideUp 0.4s ease' }}>
      {/* Preset selector */}
      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
        {SHARING_PRESETS.map((preset, idx) => (
          <button
            key={idx}
            className={`btn btn-sm ${presetIndex === idx ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setPresetIndex(idx)}
          >
            Config {idx + 1}
          </button>
        ))}
      </div>

      <div className="simulate-tip" style={{ marginBottom: '8px', padding: '6px 12px' }}>
        <strong>Goal:</strong> Share <strong>{currentPreset.total}</strong> {currentPreset.emoji} onto <strong>{currentPreset.divisor}</strong> plates &nbsp;|&nbsp; <strong>{currentPreset.total} ÷ {currentPreset.divisor}</strong>
      </div>

      {/* Deal controls */}
      <div className="deal-controls" style={{ margin: '4px 0 8px' }}>
        <button 
          className="btn btn-outline btn-sm" 
          onClick={handleDealOneRound}
          disabled={pool.length === 0 || isDone}
        >
          {pool.length >= currentPreset.divisor ? 'Deal One Round 🔄' : 'Move leftovers to tray 📥'}
        </button>
        <button 
          className="btn btn-outline btn-sm" 
          onClick={resetPreset}
        >
          Reset 🗑️
        </button>
      </div>

      {/* Baskets/Plates layout */}
      <div className="sharing-baskets-container" style={{ margin: '8px 0', gap: '12px' }}>
        {plates.map((plate, idx) => (
          <div
            key={idx}
            className={`basket-plate ${plate.length === targetQuotient ? 'completed' : ''} ${selectedTokenId !== null ? 'drag-over' : ''}`}
            onClick={() => handlePlaceInPlate(idx)}
          >
            <span className="basket-label">Plate {idx + 1}</span>
            <div className="basket-items-grid">
              {plate.map((token) => (
                <span
                  key={token.id}
                  className="basket-item-token"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleReturnToPool(token, 'plate', idx);
                  }}
                  title="Click to put back"
                  style={{ cursor: 'pointer' }}
                >
                  {token.emoji}
                </span>
              ))}
            </div>
            <div className="basket-counter">{plate.length}</div>
          </div>
        ))}
      </div>

      {/* Leftover Tray and Tokens Pool Side-by-Side */}
      <div style={{ display: 'flex', gap: '12px', width: '100%', maxWidth: '600px', margin: '4px 0 8px' }}>
        {/* Leftover Tray */}
        <div 
          className={`leftover-tray ${leftovers.length === targetRemainder ? 'highlight' : ''}`}
          onClick={handlePlaceInLeftovers}
          style={{ cursor: selectedTokenId !== null ? 'pointer' : 'default', flex: 1, margin: 0, padding: '10px', minHeight: '110px' }}
        >
          <div className="leftover-tray-title" style={{ fontSize: '0.85rem' }}>
            📥 Leftovers Tray (Remainder)
          </div>
          <div className="leftover-items-grid" style={{ minHeight: '24px' }}>
            {leftovers.map((token) => (
              <span
                key={token.id}
                style={{ fontSize: '1.4rem', cursor: 'pointer' }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleReturnToPool(token, 'leftovers');
                }}
                title="Click to put back"
                className="bounceIn"
              >
                {token.emoji}
              </span>
            ))}
            {leftovers.length === 0 && (
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Click to place leftovers here
              </span>
            )}
          </div>
          {leftovers.length > 0 && <div style={{ fontSize: '0.75rem', color: '#ffdc5e', fontWeight: 600 }}>Count: {leftovers.length}</div>}
        </div>

        {/* Tokens pool */}
        <div className="tokens-pool-wrapper" style={{ flex: 1, margin: 0, padding: '10px', minHeight: '110px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div className="tokens-pool-title" style={{ fontSize: '0.85rem', marginBottom: '6px' }}>
            🍬 Unplaced Items ({pool.length} remaining)
          </div>
          <div className="tokens-pool" style={{ minHeight: '32px' }}>
            {pool.map((token) => (
              <span
                key={token.id}
                className={`draggable-token ${selectedTokenId === token.id ? 'selected' : ''}`}
                onClick={() => handleSelectToken(token.id)}
                style={{
                  border: selectedTokenId === token.id ? '2px solid var(--gold)' : 'none',
                  borderRadius: '6px',
                  padding: '1px',
                  fontSize: '1.4rem',
                  background: selectedTokenId === token.id ? 'rgba(255,183,3,0.15)' : 'transparent',
                }}
              >
                {token.emoji}
              </span>
            ))}
            {pool.length === 0 && (
              <span style={{ fontSize: '0.75rem', color: 'var(--green)', fontWeight: 600 }}>
                All distributed! Check plates & tray.
              </span>
            )}
          </div>
          {pool.length > 0 && (
            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '4px', marginBottom: 0 }}>
              💡 Select item above, then tap Plate or Tray
            </p>
          )}
        </div>
      </div>

      {/* Done display */}
      {isDone && (
        <div 
          style={{
            background: 'rgba(46, 196, 182, 0.15)',
            border: '2px solid var(--green)',
            borderRadius: '12px',
            padding: '12px 24px',
            color: 'var(--green-light)',
            fontWeight: 700,
            textAlign: 'center',
            marginTop: '12px',
            animation: 'bounceIn 0.4s ease'
          }}
        >
          🎉 Excellent! {currentPreset.total} ÷ {currentPreset.divisor} = {targetQuotient} with a remainder of {targetRemainder}.
        </div>
      )}
    </div>
  );
}
