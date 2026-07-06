import React from 'react';

/**
 * Overlay modal indicating whether an answer was correct or incorrect.
 */
export default function FeedbackOverlay({ isCorrect, explanation = '', onContinue }) {
  return (
    <div className="feedback-overlay">
      <div className={`feedback-content ${isCorrect ? 'correct' : 'wrong'}`}>
        <div className="feedback-emoji">
          {isCorrect ? '🌟' : '💡'}
        </div>
        <div className="feedback-message">
          {isCorrect ? 'Amazing Job!' : 'Not Quite!'}
        </div>
        {explanation && (
          <p className="feedback-sub">
            {explanation}
          </p>
        )}
        <button 
          className="btn btn-secondary btn-sm" 
          onClick={onContinue}
          id="feedback-continue-btn"
          style={{ width: '100%', marginTop: '8px' }}
        >
          {isCorrect ? 'Keep Rolling! 🚀' : 'Got it, let\'s try! 👍'}
        </button>
      </div>
    </div>
  );
}
