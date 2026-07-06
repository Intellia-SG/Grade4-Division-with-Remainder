import React, { useState, useEffect } from 'react';
import NumberPad from '../shared/NumberPad';
import ArrayGroupingDiagram from '../shared/ArrayGroupingDiagram';
import { sounds } from '../../utils/audio';

const SENTENCE_PRESETS = [
  { dividend: 19, divisor: 5, quotient: 3, remainder: 4 },
  { dividend: 26, divisor: 3, quotient: 8, remainder: 2 },
  { dividend: 31, divisor: 7, quotient: 4, remainder: 3 },
];

export default function SentenceCheckStation({ onStationComplete }) {
  const [presetIdx, setPresetIdx] = useState(0);
  const preset = SENTENCE_PRESETS[presetIdx];

  const [activeField, setActiveField] = useState('quotient'); // 'quotient' or 'remainder'
  const [quotientVal, setQuotientVal] = useState('');
  const [remainderVal, setRemainderVal] = useState('');
  const [isDone, setIsDone] = useState(false);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    resetStation();
  }, [presetIdx]);

  const resetStation = () => {
    setActiveField('quotient');
    setQuotientVal('');
    setRemainderVal('');
    setShake(false);
    setIsDone(false);
  };

  const handleDigitPress = (digit) => {
    sounds.click();
    if (activeField === 'quotient') {
      setQuotientVal(prev => prev + digit);
    } else {
      setRemainderVal(prev => prev + digit);
    }
  };

  const handleDeletePress = (clearAll = false) => {
    sounds.click();
    if (clearAll === true) {
      if (activeField === 'quotient') setQuotientVal('');
      else setRemainderVal('');
    } else {
      if (activeField === 'quotient') setQuotientVal(prev => prev.slice(0, -1));
      else setRemainderVal(prev => prev.slice(0, -1));
    }
  };

  const handleSubmit = () => {
    const q = parseInt(quotientVal, 10);
    const r = parseInt(remainderVal, 10);

    if (isNaN(q) || isNaN(r)) {
      // Prompt user to fill both
      sounds.wrong();
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    if (q === preset.quotient && r === preset.remainder) {
      sounds.correct();
      setIsDone(true);
      onStationComplete(true);
    } else {
      sounds.wrong();
      setShake(true);
      setQuotientVal('');
      setRemainderVal('');
      setActiveField('quotient');
      setTimeout(() => setShake(false), 500);
    }
  };

  const handleAutoSolve = () => {
    sounds.correct();
    setQuotientVal(String(preset.quotient));
    setRemainderVal(String(preset.remainder));
    setIsDone(true);
    onStationComplete(true);
  };

  return (
    <div className="sentence-check-station" style={{ animation: 'slideUp 0.4s ease' }}>
      {/* Preset selector */}
      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
        {SENTENCE_PRESETS.map((p, idx) => (
          <button
            key={idx}
            className={`btn btn-sm ${presetIdx === idx ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setPresetIdx(idx)}
          >
            Equation {idx + 1}
          </button>
        ))}
      </div>

      <div className="simulate-tip">
        <strong>Sentence check:</strong> Fill in the Quotient and the Remainder. Use the grouping array diagram as a clue!
      </div>

      {/* Main Scaffold Row */}
      <div className="sentence-scaffold-row">
        {/* Left Column: Visual Hint Array Grouping */}
        <div style={{ flex: 1.2, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <ArrayGroupingDiagram
            groups={preset.divisor}
            perGroup={preset.quotient}
            leftover={preset.remainder}
            emoji="🧁"
          />
        </div>

        {/* Right Column: Equation display and inputs */}
        <div className="sentence-inputs-section">
          {/* Equation display with input blanks */}
          <div className={`sentence-row ${shake ? 'shake' : ''}`} style={{ margin: '4px 0 10px' }}>
            <span className="given-value">{preset.dividend}</span>
            <span className="sentence-equals">÷</span>
            <span className="given-value">{preset.divisor}</span>
            <span className="sentence-equals">=</span>
            
            {/* Quotient Blank */}
            <div 
              className={`blank-input ${activeField === 'quotient' ? 'active' : ''} ${quotientVal ? 'filled' : ''} ${isDone ? 'correct' : ''}`}
              onClick={() => !isDone && setActiveField('quotient')}
              style={{ width: '44px', height: '44px', fontSize: '1.5rem' }}
            >
              {quotientVal || <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.2)' }}>Q</span>}
            </div>

            <span className="sentence-label" style={{ fontSize: '1rem' }}>r</span>

            {/* Remainder Blank */}
            <div 
              className={`blank-input ${activeField === 'remainder' ? 'active' : ''} ${remainderVal ? 'filled' : ''} ${isDone ? 'correct' : ''}`}
              onClick={() => !isDone && setActiveField('remainder')}
              style={{ width: '44px', height: '44px', fontSize: '1.5rem' }}
            >
              {remainderVal || <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.2)' }}>R</span>}
            </div>
          </div>

          {!isDone && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'center', width: '100%' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Typing in: <strong style={{ color: 'var(--gold)' }}>{activeField.toUpperCase()}</strong> blank
              </div>
              <NumberPad
                onDigitPress={handleDigitPress}
                onDeletePress={handleDeletePress}
                onSubmitPress={handleSubmit}
              />
              <button 
                className="btn btn-outline btn-sm" 
                onClick={handleAutoSolve}
                style={{ borderColor: 'rgba(255,255,255,0.15)', marginTop: '4px', width: '100%', maxWidth: '240px' }}
              >
                Auto Solve 🤖
              </button>
            </div>
          )}

          {isDone && (
            <div className="sentence-check-equation" style={{ margin: '4px 0', padding: '10px 14px', width: '100%' }}>
              🎯 Perfect Match!
              <div style={{ fontSize: '0.8rem', color: 'white', marginTop: '4px', fontWeight: 500 }}>
                Checking Formula:
                <br />
                ({preset.quotient} × {preset.divisor}) + {preset.remainder} = {preset.dividend}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
