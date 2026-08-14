import React from 'react';
import ModalPopup from './ModalPopup';

/**
 * Overlay modal indicating whether an answer was correct or incorrect.
 */
export default function FeedbackOverlay({ isCorrect, explanation = '', onContinue, audioEnabled = true }) {
  return (
    <ModalPopup
      isOpen={true}
      type={isCorrect ? 'success' : 'error'}
      icon={isCorrect ? '🌟' : '💡'}
      title={isCorrect ? 'Awesome Job! 🎉' : 'Let\'s Review! 💡'}
      message={explanation}
      primaryBtnText={isCorrect ? 'Keep Rolling! 🚀' : 'Continue ➡️'}
      onPrimary={onContinue}
      audioText={isCorrect ? `Correct! ${explanation}` : `Let's learn: ${explanation}`}
      audioEnabled={audioEnabled}
    />
  );
}
