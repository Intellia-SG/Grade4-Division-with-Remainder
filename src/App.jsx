import React, { useState, useCallback, useEffect } from 'react';
import { stopNarration, sounds } from './utils/audio';
import FloatingNumbers from './components/shared/FloatingNumbers';
import IntroScreen from './components/IntroScreen';
import WonderPhase from './components/WonderPhase';
import StoryPhase from './components/StoryPhase';
import SimulatePhase from './components/SimulatePhase';
import PlayPhase from './components/PlayPhase';
import ReflectPhase from './components/ReflectPhase';
import ModalPopup from './components/shared/ModalPopup';
import { BADGES } from './utils/badgeEngine';

const PHASES = ['intro', 'wonder', 'story', 'simulate', 'play', 'reflect'];

const JOURNEY_ITEMS = [
  { icon: '🔍', label: 'Wonder' },
  { icon: '📖', label: 'Story' },
  { icon: '🧪', label: 'Simulate' },
  { icon: '🎮', label: 'Practice' },
  { icon: '📓', label: 'Reflect' },
];

const LOCAL_STORAGE_KEY = 'intellia_g4_division_v1';

export default function App() {
  // Global State
  const [phase, setPhase] = useState('intro');
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [worldScores, setWorldScores] = useState(Array(10).fill(null));
  const [badges, setBadges] = useState([]);
  
  const [phaseComplete, setPhaseComplete] = useState({
    wonder: false,
    story: false,
    simulate: false,
    play: false,
    reflect: false,
  });

  const [simStationsComplete, setSimStationsComplete] = useState([false, false, false]);

  // Badge notification toast & Modal state
  const [badgeToast, setBadgeToast] = useState(null);
  const [showExitModal, setShowExitModal] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    try {
      const dataStr = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (dataStr) {
        const parsed = JSON.parse(dataStr);
        if (parsed.xp !== undefined) setXp(parsed.xp);
        if (parsed.streak !== undefined) setStreak(parsed.streak);
        if (parsed.maxStreak !== undefined) setMaxStreak(parsed.maxStreak);
        if (parsed.worldScores !== undefined) setWorldScores(parsed.worldScores);
        if (parsed.badges !== undefined) setBadges(parsed.badges);
        if (parsed.phaseComplete !== undefined) setPhaseComplete(parsed.phaseComplete);
        if (parsed.simStationsComplete !== undefined) setSimStationsComplete(parsed.simStationsComplete);
        if (parsed.audioEnabled !== undefined) setAudioEnabled(parsed.audioEnabled);
      }
    } catch (err) {
      console.error("Failed to load local storage state:", err);
    }
  }, []);

  // Save to local storage on change
  useEffect(() => {
    try {
      const stateObj = {
        xp,
        streak,
        maxStreak,
        worldScores,
        badges,
        phaseComplete,
        simStationsComplete,
        audioEnabled
      };
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(stateObj));
    } catch (err) {
      console.error("Failed to write state to local storage:", err);
    }
  }, [xp, streak, maxStreak, worldScores, badges, phaseComplete, simStationsComplete, audioEnabled]);

  const toggleAudio = useCallback(() => {
    setAudioEnabled(prev => {
      if (prev) stopNarration();
      return !prev;
    });
  }, []);

  const goHome = useCallback(() => {
    sounds.click();
    setShowExitModal(true);
  }, []);

  const handleConfirmExit = () => {
    stopNarration();
    setShowExitModal(false);
    setPhase('intro');
  };

  const handleResetProgress = () => {
    sounds.click();
    if (window.confirm("Are you sure you want to clear your points, badges, and progress?")) {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
      setXp(0);
      setStreak(0);
      setMaxStreak(0);
      setWorldScores(Array(10).fill(null));
      setBadges([]);
      setPhaseComplete({
        wonder: false,
        story: false,
        simulate: false,
        play: false,
        reflect: false,
      });
      setSimStationsComplete([false, false, false]);
      setPhase('intro');
    }
  };

  const handleEarnBadges = (newBadgeIds) => {
    // Filter duplicates
    const incomingUnique = newBadgeIds.filter(bId => !badges.includes(bId));
    if (incomingUnique.length === 0) return;

    sounds.badge();
    const updatedBadges = [...badges, ...incomingUnique];
    setBadges(updatedBadges);

    // Show the first unlocked badge as a toast notification
    const firstBadgeDetails = BADGES.find(b => b.id === incomingUnique[0]);
    if (firstBadgeDetails) {
      setBadgeToast(firstBadgeDetails);
      setTimeout(() => {
        setBadgeToast(null);
      }, 4000);
    }
  };

  const handlePhaseComplete = (phaseName, nextPhase) => {
    sounds.correct();
    setPhaseComplete(prev => ({
      ...prev,
      [phaseName]: true
    }));
    setPhase(nextPhase);
  };

  const phaseIndex = PHASES.indexOf(phase);
  const showJourneyProgress = phase !== 'intro';

  // Stats bundle for Reflect phase summary
  const totalQuestionsPlayPhase = 100; // 10 worlds × 10 questions each
  const statsBundle = {
    score: worldScores.reduce((sum, ws) => sum + (ws || 0), 0),
    totalAnswered: worldScores.filter(ws => ws !== null).length * 10,
    xp,
    maxStreak,
    worldScores
  };

  return (
    <>
      <FloatingNumbers />
      
      {/* Badge Achievement Toast */}
      {badgeToast && (
        <div className="badge-toast bounceIn">
          <div className="badge-toast-icon">🏆</div>
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>NEW BADGE UNLOCKED!</div>
            <div className="badge-toast-title">{badgeToast.title}</div>
            <div className="badge-toast-desc">{badgeToast.description}</div>
          </div>
        </div>
      )}

      <div className="app-container">
        {/* Audio Toggle */}
        <button 
          className="audio-toggle-btn" 
          onClick={toggleAudio} 
          title={audioEnabled ? 'Mute' : 'Unmute'}
        >
          {audioEnabled ? '🔊' : '🔇'}
        </button>

        {/* Home Button */}
        {showJourneyProgress && (
          <button className="home-btn" onClick={goHome}>
            🏠 Map
          </button>
        )}

        {/* Global Journey Phase Progress Indicator */}
        {showJourneyProgress && (
          <div className="journey-bar">
            {JOURNEY_ITEMS.map((item, i) => {
              const stepIndex = i + 1; // wonder=1, story=2...
              const isActive = phaseIndex === stepIndex;
              const isDone = phaseComplete[PHASES[stepIndex]] || phaseIndex > stepIndex;

              const targetPhase = PHASES[stepIndex];

              return (
                <div key={i} className="journey-step-wrapper">
                  <button
                    type="button"
                    className={`journey-step ${isActive ? 'active' : ''} ${isDone ? 'completed' : ''}`}
                    onClick={() => {
                      sounds.click();
                      stopNarration();
                      setPhase(targetPhase);
                    }}
                    title={`Go to ${item.label}`}
                  >
                    <div className="journey-step-dot">
                      {isDone ? '✓' : item.icon}
                    </div>
                    <div className="journey-step-label">{item.label}</div>
                  </button>
                  {i < JOURNEY_ITEMS.length - 1 && (
                    <div className={`journey-connector ${isDone ? 'filled' : ''}`} />
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Phase Components Orchestration */}
        {phase === 'intro' && (
          <IntroScreen
            xp={xp}
            badges={badges}
            phaseComplete={phaseComplete}
            onStart={() => setPhase('wonder')}
            onSelectPhase={(targetPhase) => setPhase(targetPhase)}
            onReset={handleResetProgress}
            audioEnabled={audioEnabled}
            setAudioEnabled={setAudioEnabled}
          />
        )}

        {phase === 'wonder' && (
          <WonderPhase
            audioEnabled={audioEnabled}
            onComplete={() => handlePhaseComplete('wonder', 'story')}
          />
        )}

        {phase === 'story' && (
          <StoryPhase
            audioEnabled={audioEnabled}
            onComplete={() => handlePhaseComplete('story', 'simulate')}
          />
        )}

        {phase === 'simulate' && (
          <SimulatePhase
            audioEnabled={audioEnabled}
            simStationsComplete={simStationsComplete}
            updateSimStationsComplete={setSimStationsComplete}
            onComplete={() => handlePhaseComplete('simulate', 'play')}
          />
        )}

        {phase === 'play' && (
          <PlayPhase
            audioEnabled={audioEnabled}
            xp={xp}
            setXp={setXp}
            streak={streak}
            setStreak={setStreak}
            maxStreak={maxStreak}
            setMaxStreak={setMaxStreak}
            worldScores={worldScores}
            setWorldScores={setWorldScores}
            earnBadges={handleEarnBadges}
            onComplete={() => handlePhaseComplete('play', 'reflect')}
          />
        )}

        {phase === 'reflect' && (
          <ReflectPhase
            stats={statsBundle}
            audioEnabled={audioEnabled}
            onRestart={() => {
              // Quick reset for replay
              setPhase('wonder');
              setPhaseComplete({
                wonder: false,
                story: false,
                simulate: false,
                play: false,
                reflect: false,
              });
              setSimStationsComplete([false, false, false]);
            }}
            onGoHome={goHome}
          />
        )}
      </div>

      {/* Exit Confirmation Modal Popup */}
      <ModalPopup
        isOpen={showExitModal}
        type="exit"
        icon="🚪"
        title="Return to Main Menu?"
        message="Are you sure you want to return to the home map? Your current level progress will be saved."
        primaryBtnText="Yes, Return to Map"
        onPrimary={handleConfirmExit}
        secondaryBtnText="Keep Playing"
        onSecondary={() => setShowExitModal(false)}
        onClose={() => setShowExitModal(false)}
        audioText="Are you sure you want to return to the main menu?"
        audioEnabled={audioEnabled}
      />
    </>
  );
}
