import React, { useState, useEffect } from 'react';
import LongDivisionDiagram from '../shared/LongDivisionDiagram';
import NumberPad from '../shared/NumberPad';
import { sounds } from '../../utils/audio';

const DIVISION_PRESETS = [
  { dividend: 23, divisor: 4, quotient: 5, remainder: 3 },
  { dividend: 38, divisor: 6, quotient: 6, remainder: 2 },
  { dividend: 47, divisor: 9, quotient: 5, remainder: 2 },
];

export default function LongDivisionStation({ onStationComplete }) {
  const [presetIdx, setPresetIdx] = useState(0);
  const preset = DIVISION_PRESETS[presetIdx];

  const [step, setStep] = useState(0); // 0: quotient, 1: product, 2: subtraction/remainder, 3: completed
  const [inputValue, setInputValue] = useState('');
  const [shake, setShake] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    resetStation();
  }, [presetIdx]);

  const resetStation = () => {
    setStep(0);
    setInputValue('');
    setShake(false);
    setIsDone(false);
  };

  const getStepInstruction = () => {
    switch (step) {
      case 0:
        return `How many times does ${preset.divisor} go into ${preset.dividend}? Look at the multiples strip below. Enter the quotient digit.`;
      case 1:
        return `Multiply divisor (${preset.divisor}) × quotient (${preset.quotient}). What is the product?`;
      case 2:
        return `Subtract the product (${preset.divisor * preset.quotient}) from the dividend (${preset.dividend}) to find the remainder.`;
      default:
        return `Well done! The long division is complete. ${preset.dividend} ÷ ${preset.divisor} = ${preset.quotient} r ${preset.remainder}.`;
    }
  };

  const handleDigitPress = (digit) => {
    sounds.click();
    setInputValue(prev => prev + digit);
  };

  const handleDeletePress = (clearAll = false) => {
    sounds.click();
    if (clearAll === true) {
      setInputValue('');
    } else {
      setInputValue(prev => prev.slice(0, -1));
    }
  };

  const handleSubmit = () => {
    const val = parseInt(inputValue, 10);
    if (isNaN(val)) return;

    let isCorrect = false;

    if (step === 0) {
      // entering quotient
      if (val === preset.quotient) isCorrect = true;
    } else if (step === 1) {
      // entering product
      if (val === preset.divisor * preset.quotient) isCorrect = true;
    } else if (step === 2) {
      // entering remainder
      if (val === preset.remainder) isCorrect = true;
    }

    if (isCorrect) {
      sounds.correct();
      setInputValue('');
      if (step < 2) {
        setStep(prev => prev + 1);
      } else {
        setStep(3);
        setIsDone(true);
        onStationComplete(true);
      }
    } else {
      sounds.wrong();
      setShake(true);
      setInputValue('');
      setTimeout(() => setShake(false), 500);
    }
  };

  const handleAutoSolve = () => {
    sounds.correct();
    setStep(3);
    setIsDone(true);
    onStationComplete(true);
  };

  // Generate fact strip items
  const tableMultiples = Array.from({ length: 7 }, (_, i) => ({
    multiplier: i + 1,
    product: preset.divisor * (i + 1)
  }));

  return (
    <div className="long-division-builder" style={{ animation: 'slideUp 0.4s ease' }}>
      {/* Preset selector */}
      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
        {DIVISION_PRESETS.map((p, idx) => (
          <button
            key={idx}
            className={`btn btn-sm ${presetIdx === idx ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setPresetIdx(idx)}
          >
            Problem {idx + 1}
          </button>
        ))}
      </div>

      <div className="simulate-tip">
        <strong>Formal Steps:</strong> Divide, Multiply, Subtract. Learn long division with remainders!
      </div>

      {/* Main Scaffold Row */}
      <div className="division-scaffold-row">
        {/* Left Card: SVG bracket */}
        <div className="interactive-diagram-card">
          <LongDivisionDiagram
            dividend={preset.dividend}
            divisor={preset.divisor}
            quotient={preset.quotient}
            remainder={preset.remainder}
            revealStep={step}
            highlightError={shake}
          />
        </div>

        {/* Middle Section: Inputs and directions */}
        <div className="division-inputs-section">
          <div className="division-step-instruction">
            <strong>Step {Math.min(step + 1, 3)}:</strong> {getStepInstruction()}
          </div>

          <div style={{ margin: '8px 0' }}>
            <div className="step-field-label">Your Input:</div>
            <div className="step-value-display">
              <span>{inputValue || <span style={{ color: 'var(--text-muted)' }}>?</span>}</span>
            </div>
          </div>

          {/* Auto solver inside middle section to save space */}
          {!isDone && (
            <button 
              className="btn btn-outline btn-sm" 
              onClick={handleAutoSolve}
              style={{ borderColor: 'rgba(255,255,255,0.15)', marginTop: '4px', width: '100%' }}
            >
              Auto Complete 🤖
            </button>
          )}
        </div>

        {/* Right Section: Number Pad or Success message */}
        <div className="number-pad-wrapper">
          {!isDone && (
            <NumberPad
              onDigitPress={handleDigitPress}
              onDeletePress={handleDeletePress}
              onSubmitPress={handleSubmit}
            />
          )}

          {isDone && (
            <div 
              style={{
                background: 'rgba(46, 196, 182, 0.15)',
                border: '2px solid var(--green)',
                borderRadius: '12px',
                padding: '12px',
                color: 'var(--green-light)',
                fontWeight: 700,
                textAlign: 'center',
                animation: 'bounceIn 0.4s ease',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center'
              }}
            >
              🎉 Superb Division!
              <div style={{ fontSize: '0.8rem', fontWeight: 500, marginTop: '8px', color: 'rgba(255,255,255,0.8)' }}>
                Verification:
                <br />
                ({preset.quotient} × {preset.divisor}) + {preset.remainder} = {preset.dividend}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Multiples Fact Strip */}
      <div className="fact-strip">
        <div className="fact-strip-title">Multiples of {preset.divisor} Strip</div>
        <div className="fact-strip-items">
          {tableMultiples.map((item) => {
            const isHighlight = item.product <= preset.dividend && (item.product + preset.divisor) > preset.dividend;
            return (
              <div
                key={item.multiplier}
                className={`fact-strip-item ${isHighlight && step === 0 ? 'highlighted' : ''}`}
                onClick={() => {
                  if (step === 0 && !isDone) {
                    sounds.click();
                    setInputValue(String(item.multiplier));
                  }
                }}
              >
                {preset.divisor} × {item.multiplier} = {item.product}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
