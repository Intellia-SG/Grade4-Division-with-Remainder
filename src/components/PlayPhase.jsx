import React, { useState, useEffect, useRef } from 'react';
import { calcXP, calcStars } from '../utils/scoring';
import { checkNewBadges } from '../utils/badgeEngine';
import { generateQuestionBank } from '../utils/questionBank';
import { narrate, stopNarration, sounds } from '../utils/audio';
import ArrayGroupingDiagram from './shared/ArrayGroupingDiagram';
import LongDivisionDiagram from './shared/LongDivisionDiagram';
import FeedbackOverlay from './shared/FeedbackOverlay';
import ModalPopup from './shared/ModalPopup';

const WORLDS = [
  { id: 0, name: 'Sweet Share 🍬', divisor: '3', desc: 'Sweets & Candy share-out', color: '#ffb703' },
  { id: 1, name: 'Donut Shop 🍩', divisor: '4', desc: 'Bakery packaging leftovers', color: '#ff7043' },
  { id: 2, name: 'Cupcake Party 🧁', divisor: '5', desc: 'Plate distribution parties', color: '#ff4081' },
  { id: 3, name: 'Balloon Burst 🎈', divisor: '3-5', desc: 'Tying bunches together', color: '#4caf50' },
  { id: 4, name: 'Car Garage 🚗', divisor: '6', desc: 'Loading cars into transport carriers', color: '#03a9f4' },
  { id: 5, name: 'Apple Orchard 🍎', divisor: '7', desc: 'Sorting apples into crates', color: '#00bcd4' },
  { id: 6, name: 'Pencil Box ✏️', divisor: '8', desc: 'Packing school pencils', color: '#ff5722' },
  { id: 7, name: 'Book Shelf 📚', divisor: '9', desc: 'Stacking library books', color: '#673ab7' },
  { id: 8, name: 'Crystal Vault 💎', divisor: '6-9', desc: 'Mining math crystals', color: '#9c27b0' },
  { id: 9, name: 'Number Castle 🏰', divisor: '6-9', desc: 'Ultimate remainder challenge', color: '#e91e63' },
];

export default function PlayPhase({
  onComplete,
  audioEnabled,
  xp,
  setXp,
  streak,
  setStreak,
  maxStreak,
  setMaxStreak,
  worldScores = Array(10).fill(null),
  setWorldScores,
  earnBadges
}) {
  const [selectedWorld, setSelectedWorld] = useState(null); // null means show world map
  const [questions, setQuestions] = useState([]);
  const [qIdx, setQIdx] = useState(0);
  const [currentScore, setCurrentScore] = useState(0);
  
  // Question attempts state
  const [attempts, setAttempts] = useState(0); // 0, 1, 2
  const [hintsUsed, setHintsUsed] = useState(0); // 0, 1, 2
  const [selectedOption, setSelectedOption] = useState(null);
  
  // Feedback Overlay
  const [feedback, setFeedback] = useState(null); // { isCorrect: boolean, explanation: string }
  const [showExplanationOnly, setShowExplanationOnly] = useState(false);

  // Level Complete & Hint Modals
  const [levelComplete, setLevelComplete] = useState(false);
  const [newEarnedXP, setNewEarnedXP] = useState(0);
  const [showHintModal, setShowHintModal] = useState(false);
  
  const questionBankRef = useRef(null);
  const narrationRef = useRef(null);

  // Initialize or fetch full question bank
  if (!questionBankRef.current) {
    questionBankRef.current = generateQuestionBank();
  }

  const currentQuestion = questions[qIdx];

  // Narration for reading current question
  useEffect(() => {
    if (!audioEnabled || !currentQuestion || levelComplete || feedback) return;

    narrationRef.current?.cancel();
    narrationRef.current = narrate([
      { text: currentQuestion.questionText, style: 'question', pause: 400 }
    ], true);

    return () => {
      narrationRef.current?.cancel();
    };
  }, [qIdx, currentQuestion, levelComplete, feedback, audioEnabled]);

  const handleStartWorld = (wId) => {
    sounds.click();
    const wQs = questionBankRef.current.filter(q => q.world === wId);
    setQuestions(wQs);
    setSelectedWorld(wId);
    setQIdx(0);
    setCurrentScore(0);
    setAttempts(0);
    setHintsUsed(0);
    setSelectedOption(null);
    setFeedback(null);
    setShowExplanationOnly(false);
    setLevelComplete(false);
  };

  const handleOptionClick = (option) => {
    if (selectedOption !== null && attempts >= 2) return; // Answer locked
    sounds.click();
    setSelectedOption(option);

    const isCorrect = String(option) === String(currentQuestion.correctAnswer);
    const newAttemptCount = attempts + 1;
    setAttempts(newAttemptCount);

    if (isCorrect) {
      sounds.correct();
      
      // Calculate XP
      const earnedXP = calcXP(newAttemptCount, hintsUsed >= 2, streak + 1);
      setXp(prev => prev + earnedXP);
      setNewEarnedXP(prev => prev + earnedXP);

      // Streak
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > maxStreak) setMaxStreak(newStreak);
      if (newStreak % 5 === 0) sounds.streak();

      setCurrentScore(prev => prev + 1);

      // Trigger correct overlay
      setFeedback({
        isCorrect: true,
        explanation: `Correct! ${currentQuestion.explanation}`
      });
    } else {
      // Incorrect attempt
      sounds.wrong();
      
      if (newAttemptCount < 2) {
        // Allow a second attempt
        setSelectedOption(null); // clear choice so they can try again
      } else {
        // Done with 2 attempts, show answer and explanation
        setStreak(0);
        setFeedback({
          isCorrect: false,
          explanation: `Let's learn: ${currentQuestion.explanation}`
        });
        setShowExplanationOnly(true);
      }
    }
  };

  const handleContinue = () => {
    sounds.click();
    setFeedback(null);
    setShowExplanationOnly(false);
    setSelectedOption(null);
    setAttempts(0);
    setHintsUsed(0);

    if (qIdx + 1 < questions.length) {
      setQIdx(prev => prev + 1);
    } else {
      // Completed all 10 questions of this level
      handleCompleteLevel();
    }
  };

  const handleCompleteLevel = () => {
    sounds.badge();
    const finalStars = calcStars(currentScore, 10);
    
    // Save score
    const updatedScores = [...worldScores];
    updatedScores[selectedWorld] = currentScore;
    setWorldScores(updatedScores);

    // Check badges
    const mockState = {
      phaseComplete: { wonder: true, story: true, simulate: true, play: true, reflect: false },
      simStationsComplete: [true, true, true],
      worldScores: updatedScores,
      maxStreak: Math.max(maxStreak, streak),
      badges: [] // will get compared
    };
    const newBadges = checkNewBadges(mockState);
    if (newBadges.length > 0) {
      earnBadges(newBadges);
    }

    setLevelComplete(true);
  };

  const handleReturnToMap = () => {
    sounds.click();
    stopNarration();
    setSelectedWorld(null);
    setLevelComplete(false);
    setNewEarnedXP(0);
  };

  // Render visual diagram based on question requirement
  const renderQuestionDiagram = () => {
    if (!currentQuestion) return null;
    
    if (currentQuestion.visual === 'grouping') {
      return (
        <ArrayGroupingDiagram
          groups={currentQuestion.divisor}
          perGroup={currentQuestion.quotient}
          leftover={currentQuestion.remainder}
          emoji={currentQuestion.itemEmoji}
        />
      );
    }
    
    if (currentQuestion.visual === 'longDivision') {
      return (
        <div style={{ maxWidth: '200px', margin: '0 auto' }}>
          <LongDivisionDiagram
            dividend={currentQuestion.dividend}
            divisor={currentQuestion.divisor}
            quotient={currentQuestion.quotient}
            remainder={currentQuestion.remainder}
            revealStep={1} // Quotient revealed, subtraction product hidden
          />
        </div>
      );
    }

    return null;
  };

  // Show Map View
  if (selectedWorld === null) {
    const isAllWorldsFinished = worldScores.every(score => score !== null);
    
    return (
      <div className="play-phase">
        <div className="play-header">
          <h2 className="play-title">🎮 Practice Phase</h2>
          <p className="play-subtitle">Select a world to start your challenge. Score 5/10 (1 Star) to unlock the next world!</p>
        </div>

        <div className="world-map">
          {WORLDS.map((w, idx) => {
            const isUnlocked = idx === 0 || (worldScores[idx - 1] !== null && worldScores[idx - 1] >= 5);
            const isCompleted = worldScores[idx] !== null;
            const stars = isCompleted ? calcStars(worldScores[idx], 10) : 0;

            return (
              <div 
                key={w.id} 
                className={`world-card ${isUnlocked ? 'unlocked' : 'locked'} ${isCompleted ? 'completed' : ''}`}
                style={{ '--world-color': w.color }}
                onClick={() => isUnlocked && handleStartWorld(idx)}
              >
                {!isUnlocked && <div className="world-lock">🔒</div>}
                <div className="world-icon">{w.icon}</div>
                <div className="world-info">
                  <div className="world-name">{w.name}</div>
                  <div className="world-desc">{w.desc} (Divisor: {w.divisor})</div>
                  {isCompleted && (
                    <div className="world-stars-row">
                      {Array.from({ length: 3 }).map((_, sIdx) => (
                        <span key={sIdx} style={{ opacity: sIdx < stars ? 1 : 0.2 }}>⭐</span>
                      ))}
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginLeft: '6px' }}>
                        Score: {worldScores[idx]}/10
                      </span>
                    </div>
                  )}
                </div>
                {isUnlocked && !isCompleted && <div className="world-lock" style={{ color: 'var(--gold-light)' }}>▶</div>}
              </div>
            );
          })}
        </div>

        {isAllWorldsFinished && (
          <button
            className="btn btn-green btn-lg bounceIn"
            onClick={onComplete}
            style={{ marginTop: '30px', width: '100%', maxWidth: '400px' }}
          >
            🏆 Proceed to Reflect Phase!
          </button>
        )}
      </div>
    );
  }

  // Level Complete modal card
  if (levelComplete) {
    const w = WORLDS[selectedWorld];
    const stars = calcStars(currentScore, 10);
    const isSuccess = currentScore >= 5;

    return (
      <div className="play-phase">
        <div className="world-complete-card">
          <div className="world-complete-icon">{w.icon}</div>
          <h2 className="world-complete-title">{w.name} Challenge!</h2>
          
          <div className="world-complete-score">
            {currentScore} / 10 Correct
          </div>
          
          <div className="world-complete-stars">
            {Array.from({ length: 3 }).map((_, sIdx) => (
              <span 
                key={sIdx} 
                className={`world-star ${sIdx < stars ? 'earned' : ''}`}
                style={{ animationDelay: `${sIdx * 0.2}s` }}
              >
                ⭐
              </span>
            ))}
          </div>

          <div className="world-complete-xp">
            ⚡ Earned {newEarnedXP} XP during this level!
          </div>

          {!isSuccess && (
            <p style={{ color: 'var(--red-light)', fontSize: '0.9rem', marginBottom: '16px' }}>
              ⚠️ You need at least 5 correct answers (1 star) to unlock the next world! Try again to boost your score!
            </p>
          )}

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <button className="btn btn-outline btn-sm" onClick={handleReturnToMap}>
              ← World Map
            </button>
            <button className="btn btn-primary btn-sm" onClick={() => handleStartWorld(selectedWorld)}>
              Retry 🔄
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!currentQuestion) return null;

  const progressPercentage = (qIdx / questions.length) * 100;

  return (
    <div className="play-phase">
      {/* World Name display */}
      <div 
        className="play-world-badge" 
        style={{ background: WORLDS[selectedWorld].color }}
      >
        {WORLDS[selectedWorld].name} (Q {qIdx + 1}/10)
      </div>

      {/* Stats bar */}
      <div className="hud">
        <div className="hud-item hud-xp">⚡ {xp} XP</div>
        <div className="hud-item hud-streak">🔥 {streak}x Streak</div>
        <div style={{ display: 'flex', gap: '4px' }}>
          {Array.from({ length: 2 }).map((_, hIdx) => (
            <span 
              key={hIdx} 
              style={{ opacity: hIdx < (2 - attempts) ? 1 : 0.2 }}
            >
              ❤️
            </span>
          ))}
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ width: '100%', maxWidth: '650px', marginBottom: '16px' }}>
        <div className="progress-bar-container">
          <div className="progress-bar-label">
            <span>Progress</span>
            <span>{Math.round(progressPercentage)}%</span>
          </div>
          <div className="progress-bar-track">
            <div className="progress-bar-fill" style={{ width: `${progressPercentage}%` }} />
          </div>
        </div>
      </div>

      {/* Quiz Card */}
      <div className="question-card">
        {/* Render interactive model helper */}
        {renderQuestionDiagram()}

        {/* Question Text */}
        <h3 className="question-text">
          {currentQuestion.questionText}
        </h3>

        {/* Option Grid */}
        <div className="options-grid">
          {currentQuestion.options.map((opt, idx) => {
            const isSelected = selectedOption === opt;
            const isCorrect = String(opt) === String(currentQuestion.correctAnswer);
            
            let btnClass = '';
            if (isSelected) {
              if (feedback) {
                btnClass = isCorrect ? 'correct' : 'wrong';
              } else {
                btnClass = 'selected';
              }
            } else if (feedback && isCorrect && showExplanationOnly) {
              // Reveal correct answer on 2 failed attempts
              btnClass = 'correct';
            }

            return (
              <button
                key={idx}
                className={`option-btn ${btnClass}`}
                onClick={() => feedback === null && handleOptionClick(opt)}
                disabled={feedback !== null}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {/* Hints system */}
        {feedback === null && (
          <div style={{ marginTop: '16px' }}>
            <button 
              className="btn btn-outline btn-sm" 
              onClick={() => {
                sounds.click();
                setHintsUsed(prev => Math.min(prev + 1, 2));
                setShowHintModal(true);
              }}
              disabled={hintsUsed >= 2}
            >
              {hintsUsed === 0 ? 'Show Hint 💡' : hintsUsed === 1 ? 'Show Clue 🔑' : 'View Hint 💡'}
            </button>
            
            {hintsUsed >= 1 && (
              <div className="hint-text">
                💡 {currentQuestion.hint1}
              </div>
            )}
            {hintsUsed >= 2 && (
              <div className="hint-text" style={{ color: 'var(--gold-light)' }}>
                🔑 {currentQuestion.hint2}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Back button */}
      {feedback === null && (
        <button 
          className="btn btn-outline btn-sm" 
          onClick={handleReturnToMap}
          style={{ marginTop: '20px' }}
        >
          ← Quit Level
        </button>
      )}

      {/* Hint Modal Popup */}
      <ModalPopup
        isOpen={showHintModal}
        type="hint"
        icon={hintsUsed >= 2 ? "🔑" : "💡"}
        title={hintsUsed >= 2 ? "Extra Clue" : "Math Hint"}
        message={hintsUsed >= 2 ? currentQuestion.hint2 : currentQuestion.hint1}
        primaryBtnText="Got it! 👍"
        onPrimary={() => setShowHintModal(false)}
        onClose={() => setShowHintModal(false)}
        audioText={hintsUsed >= 2 ? `Clue: ${currentQuestion.hint2}` : `Hint: ${currentQuestion.hint1}`}
        audioEnabled={audioEnabled}
      />

      {/* Correct/Incorrect Overlay */}
      {feedback && (
        <FeedbackOverlay
          isCorrect={feedback.isCorrect}
          explanation={feedback.explanation}
          onContinue={handleContinue}
          audioEnabled={audioEnabled}
        />
      )}
    </div>
  );
}
