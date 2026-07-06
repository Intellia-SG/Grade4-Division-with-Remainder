import React from 'react';

/**
 * Mascot companion robot component.
 * @param {string} mood - 'idle' | 'happy' | 'thinking' | 'celebrate'
 * @param {string} speechText - Optional bubble text to display beside the mascot
 */
export default function Mascot({ mood = 'idle', speechText = '' }) {
  const getEmoji = () => {
    switch (mood) {
      case 'happy': return '🤖✨';
      case 'thinking': return '🤖💭';
      case 'celebrate': return '🎉🤖🎉';
      default: return '🤖';
    }
  };

  return (
    <div className="mascot-container">
      <div className={`mascot ${mood}`}>
        {getEmoji()}
      </div>
      {speechText && (
        <div className="speech-bubble">
          {speechText}
        </div>
      )}
    </div>
  );
}
