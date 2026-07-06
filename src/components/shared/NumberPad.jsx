import React from 'react';

/**
 * Custom NumberPad component.
 * @param {function} onDigitPress - Callback when a number is pressed
 * @param {function} onDeletePress - Callback when delete/backspace is pressed
 * @param {function} onSubmitPress - Callback when check/submit is pressed
 * @param {boolean} showSubmit - Whether to show the submit button in the pad
 */
export default function NumberPad({ onDigitPress, onDeletePress, onSubmitPress, showSubmit = true }) {
  const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

  return (
    <div className="number-pad-container">
      <div className="number-pad">
        {digits.map((digit) => (
          <button
            key={digit}
            type="button"
            className="num-pad-btn"
            onClick={() => onDigitPress(digit)}
          >
            {digit}
          </button>
        ))}
        
        {/* Row 4 */}
        <button
          type="button"
          className="num-pad-btn delete-btn"
          style={{ fontSize: '0.95rem', color: '#ff7043' }}
          onClick={onDeletePress}
        >
          ⌫
        </button>
        
        <button
          type="button"
          className="num-pad-btn"
          onClick={() => onDigitPress('0')}
        >
          0
        </button>
        
        {showSubmit ? (
          <button
            type="button"
            className="num-pad-btn submit-btn"
            style={{ fontSize: '0.95rem', color: '#2ec4b6' }}
            onClick={onSubmitPress}
          >
            ✓
          </button>
        ) : (
          <button
            type="button"
            className="num-pad-btn clear-btn"
            style={{ fontSize: '0.85rem' }}
            onClick={() => onDeletePress(true)} // Clear all
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
