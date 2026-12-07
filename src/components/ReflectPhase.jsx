import React, { useState, useCallback, useEffect, useRef } from 'react';
import { narrate, stopNarration, sounds } from '../utils/audio';

const REFLECT_QUESTIONS = [
  { 
    q: "If we divide 14 sweets among 4 plates, how many sweets are left over as the remainder?", 
    options: [
      { text: "2 sweets leftover", correct: true, emoji: "🍬" },
      { text: "3 sweets leftover", correct: false, emoji: "❌" },
      { text: "0 sweets leftover", correct: false, emoji: "❓" },
    ]
  },
  { 
    q: "Why can't we share a remainder of 3 sweets among 4 friends?", 
    options: [
      { text: "Not enough sweets for everyone to get one", correct: true, emoji: "🤝" },
      { text: "Remainders must be zero in division", correct: false, emoji: "❌" },
      { text: "Remainders must be eaten immediately", correct: false, emoji: "😋" },
    ]
  },
  { 
    q: "Which formula checks if our division with remainder is correct?", 
    options: [
      { text: "(Quotient × Divisor) + Remainder = Dividend", correct: true, emoji: "✅" },
      { text: "Quotient + Divisor + Remainder = Dividend", correct: false, emoji: "➕" },
      { text: "Quotient × Divisor = Remainder", correct: false, emoji: "❓" },
    ]
  },
];

const CONFIDENCE_LEVELS = [
  { emoji: '👑', label: "I'm great at division with remainders!", color: '#4caf50' },
  { emoji: '😊', label: 'I can do most remainder problems!', color: '#ff9800' },
  { emoji: '🧩', label: "I'm still practicing!", color: '#42a5f5' },
];

export default function ReflectPhase({ stats, onRestart, onGoHome, audioEnabled }) {
  const [step, setStep] = useState(0);
  const [teachIdx, setTeachIdx] = useState(0);
  const [teachAnswered, setTeachAnswered] = useState(false);
  const [teachCorrect, setTeachCorrect] = useState(0);
  const [confidence, setConfidence] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [confettiPieces, setConfettiPieces] = useState([]);
  const narrationRef = useRef(null);

  const { score = 0, totalAnswered = 0, xp = 0, maxStreak = 0, worldScores = [] } = stats || {};
  const totalCorrect = worldScores.reduce((sum, ws) => sum + (ws || 0), 0);
  const pct = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
  
  // Calculate total stars earned
  const totalStars = worldScores.reduce((sum, ws) => {
    if (ws === null) return sum;
    const pctLvl = ws / 10;
    if (pctLvl >= 0.9) return sum + 3;
    if (pctLvl >= 0.7) return sum + 2;
    if (pctLvl >= 0.5) return sum + 1;
    return sum;
  }, 0);

  useEffect(() => {
    if (step === 0 && audioEnabled) {
      narrationRef.current = narrate([
        { text: "Welcome to the Reflect Phase! Let's teach our mascot what you learned.", style: 'statement', pause: 400 }
      ], true);
    }
    return () => { narrationRef.current?.cancel(); };
  }, [step, audioEnabled]);

  useEffect(() => {
    if (showConfetti) {
      const pieces = Array.from({ length: 45 }, (_, i) => ({
        id: i, 
        x: Math.random() * 100, 
        delay: Math.random() * 2,
        color: ['#ffc107', '#e91e63', '#4caf50', '#2196f3', '#ff5722', '#9c27b0'][i % 6],
        size: 6 + Math.random() * 10, 
        duration: 2.5 + Math.random() * 2.5,
      }));
      setConfettiPieces(pieces);
    }
  }, [showConfetti]);

  const handleTeachAnswer = useCallback((option) => {
    if (teachAnswered) return;
    setTeachAnswered(true);
    narrationRef.current?.cancel();
    
    if (option.correct) {
      setTeachCorrect(c => c + 1);
      sounds.correct();
      if (audioEnabled) {
        narrationRef.current = narrate([
          { text: "That is correct! You are an excellent teacher!", style: 'encouragement', pause: 200 }
        ], true);
      }
    } else {
      sounds.wrong();
      if (audioEnabled) {
        narrationRef.current = narrate([
          { text: "Not quite, let's learn this together.", style: 'statement', pause: 200 }
        ], true);
      }
    }

    setTimeout(() => {
      setTeachAnswered(false);
      if (teachIdx + 1 < REFLECT_QUESTIONS.length) {
        setTeachIdx(i => i + 1);
      } else {
        setStep(1);
      }
    }, 1800);
  }, [teachAnswered, teachIdx, audioEnabled]);

  const handleConfidenceSelect = useCallback((idx) => {
    setConfidence(idx);
    sounds.badge();
    setShowConfetti(true);
    narrationRef.current?.cancel();
    
    if (audioEnabled) {
      narrationRef.current = narrate([
        { text: "Amazing job! You have earned your certificate! Let's celebrate!", style: 'celebration', pause: 200 }
      ], true);
    }
    setTimeout(() => setStep(2), 1000);
  }, [audioEnabled]);

  useEffect(() => {
    if (step === 1 && audioEnabled) {
      narrationRef.current?.cancel();
      narrationRef.current = narrate([
        { text: "How confident do you feel dividing numbers with remainders?", style: 'question', pause: 400 }
      ], true);
    }
  }, [step, audioEnabled]);

  useEffect(() => {
    return () => { 
      narrationRef.current?.cancel(); 
      stopNarration(); 
    };
  }, []);

  // Step 0: Teach Mascot review
  if (step === 0) {
    const rq = REFLECT_QUESTIONS[teachIdx];
    return (
      <div className="reflect-phase">
        <div className="reflect-header">
          <h3 className="reflect-label">📓 Reflective Journal</h3>
          <p className="reflect-sublabel">Teach the mascot what you learned!</p>
        </div>
        
        <div className="reflect-card">
          <div className="reflect-mascot-row">
            <div className="mascot thinking" style={{ width: 70, height: 70, fontSize: '2rem', flexShrink: 0 }}>🤖</div>
            <div className="speech-bubble" style={{ maxWidth: '480px', flex: 1 }}>
              Help me understand: {rq.q}
            </div>
          </div>
          
          <div className="reflect-options">
            {rq.options.map((opt, i) => (
              <button 
                key={i}
                className={`reflect-option ${teachAnswered ? (opt.correct ? 'correct' : 'wrong') : ''}`}
                onClick={() => handleTeachAnswer(opt)} 
                disabled={teachAnswered}
              >
                <span className="reflect-option-emoji">{opt.emoji}</span>
                <span>{opt.text}</span>
              </button>
            ))}
          </div>
          
          <div className="reflect-progress">
            {REFLECT_QUESTIONS.map((_, i) => (
              <div 
                key={i} 
                className={`reflect-dot ${i === teachIdx ? 'active' : i < teachIdx ? 'done' : ''}`} 
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Step 1: Confidence selector
  if (step === 1) {
    return (
      <div className="reflect-phase">
        <div className="reflect-card">
          <h3 className="reflect-card-title">How do you feel about division with remainders?</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>Be honest — every choice is great!</p>
          
          <div className="confidence-grid">
            {CONFIDENCE_LEVELS.map((c, i) => (
              <button 
                key={i} 
                className={`confidence-btn ${confidence === i ? 'selected' : ''}`}
                onClick={() => handleConfidenceSelect(i)} 
                style={{ '--conf-color': c.color }}
              >
                <span className="confidence-emoji">{c.emoji}</span>
                <span className="confidence-label">{c.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Step 2: Graduate Certificate card
  return (
    <div className="reflect-phase">
      {showConfetti && (
        <div className="confetti-container">
          {confettiPieces.map(p => (
            <div 
              key={p.id} 
              className="confetti-piece" 
              style={{
                left: `${p.x}%`, 
                animationDelay: `${p.delay}s`,
                backgroundColor: p.color, 
                width: p.size, 
                height: p.size,
                animationDuration: `${p.duration}s`,
              }} 
            />
          ))}
        </div>
      )}
      
      <div className="certificate-card">
        <div className="cert-badge">🏆</div>
        <h2 className="cert-title">Graduation Day!</h2>
        <p className="cert-subtitle">You have successfully mastered Division with Remainders!</p>
        
        <div 
          style={{ 
            fontFamily: 'var(--font-display)', 
            fontSize: '1.6rem', 
            margin: '12px 0', 
            color: 'var(--gold)' 
          }}
        >
          {totalCorrect} / {totalAnswered} Correct Answers
        </div>

        {/* Stars */}
        <div style={{ fontSize: '2rem', display: 'flex', gap: 8, justifyContent: 'center', margin: '16px 0' }}>
          {Array.from({ length: 3 }).map((_, i) => (
            <span key={i} style={{ opacity: i < Math.ceil(totalStars / 10) ? 1 : 0.2 }}>⭐</span>
          ))}
        </div>

        {/* Stat badges */}
        <div className="cert-stats">
          <div className="cert-stat">
            <div className="cert-stat-value" style={{ color: 'var(--gold)' }}>{xp}</div>
            <div className="cert-stat-label">Total XP</div>
          </div>
          <div className="cert-stat">
            <div className="cert-stat-value" style={{ color: 'var(--coral)' }}>🔥 {maxStreak}</div>
            <div className="cert-stat-label">Max Streak</div>
          </div>
          <div className="cert-stat">
            <div className="cert-stat-value" style={{ color: 'var(--green-light)' }}>{teachCorrect}/3</div>
            <div className="cert-stat-label">Teaching Score</div>
          </div>
        </div>

        {/* Companion robot evaluation */}
        <div className="mascot-container" style={{ marginTop: 16 }}>
          <div className="mascot happy" style={{ width: 80, height: 80, fontSize: '2rem' }}>🤖</div>
          <div className="speech-bubble">
            {pct >= 80 
              ? 'Outstanding! You are a remainder division champion! 🏆' 
              : pct >= 50 
                ? 'Terrific job! You understand leftovers very well! 💪' 
                : 'Good start! Retry to master remainders! 📚'}
          </div>
        </div>

        {/* Final Actions */}
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center', marginTop: 24 }}>
          <button 
            className="btn btn-primary btn-lg" 
            onClick={() => { 
              narrationRef.current?.cancel(); 
              stopNarration(); 
              onRestart(); 
            }}
          >
            🔄 Play Again
          </button>
          <button 
            className="btn btn-secondary" 
            onClick={() => { 
              narrationRef.current?.cancel(); 
              stopNarration(); 
              onGoHome(); 
            }}
          >
            🏠 Home Map
          </button>
        </div>
      </div>
    </div>
  );
}
