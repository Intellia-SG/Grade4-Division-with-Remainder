import React, { useEffect, useCallback, useRef } from 'react';
import { narrate, stopNarration, preloadNarration } from '../utils/audio';
import { wonderNarration, wonderDiscoverNarration } from '../utils/narration';

const WONDER_QUESTION = {
  question: "Wei Ming has 23 sweets and 4 friends. Can he share them so everyone gets exactly the same?",
  subtext: "What do we do with the sweets that are left over?",
  emoji: "🍬",
};

export default function WonderPhase({ onComplete, audioEnabled }) {
  const narrationRef = useRef(null);

  const playWonderVoice = useCallback(() => {
    narrationRef.current?.cancel();
    stopNarration();
    narrationRef.current = narrate(
      wonderNarration(WONDER_QUESTION.question, WONDER_QUESTION.subtext),
      true
    );
  }, []);

  useEffect(() => {
    preloadNarration(wonderNarration(WONDER_QUESTION.question, WONDER_QUESTION.subtext));
    preloadNarration(wonderDiscoverNarration());
  }, []);

  useEffect(() => {
    if (audioEnabled) {
      narrationRef.current = narrate(
        wonderNarration(WONDER_QUESTION.question, WONDER_QUESTION.subtext),
        true
      );
    }
    return () => {
      narrationRef.current?.cancel();
    };
  }, [audioEnabled]);

  const handleDiscover = useCallback(() => {
    narrationRef.current?.cancel();
    stopNarration();
    if (audioEnabled) {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        onComplete();
      };
      const n = narrate(wonderDiscoverNarration(), true);
      n.promise.then(finish);
      setTimeout(finish, 3000);
    } else {
      onComplete();
    }
  }, [onComplete, audioEnabled]);

  return (
    <div className="wonder-phase">
      <div className="wonder-content">
        <div className="wonder-qmark revealed">
          <span className="wonder-qmark-icon">?</span>
          <div className="wonder-qmark-glow" />
        </div>
        <div className="wonder-mascot visible">
          <div className="mascot thinking">🤖</div>
          <div className="speech-bubble wonder-bubble">Hmm... I wonder... 🤔</div>
        </div>
        <div className="wonder-question-card visible">
          <div className="wonder-emoji">{WONDER_QUESTION.emoji}</div>
          <h2 className="wonder-question-text">{WONDER_QUESTION.question}</h2>
          <p className="wonder-subtext">{WONDER_QUESTION.subtext}</p>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={playWonderVoice}
            style={{ marginTop: '14px' }}
          >
            🔊 Listen
          </button>
        </div>
        <button className="btn btn-wonder visible" onClick={handleDiscover} id="discover-btn">
          <span className="wonder-btn-sparkle">✨</span>
          Let's Discover!
          <span className="wonder-btn-sparkle">✨</span>
        </button>
      </div>
    </div>
  );
}
