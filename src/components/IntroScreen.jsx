import React, { useState } from 'react';

export default function IntroScreen({
  xp,
  badges,
  phaseComplete,
  onStart,
  onReset,
  audioEnabled,
  setAudioEnabled,
  onSelectPhase
}) {
  const [showBubble, setShowBubble] = useState(true);

  const phases = [
    { id: 'wonder', name: 'Wonder', desc: 'A math mystery!', emoji: '🧐', done: phaseComplete?.wonder },
    { id: 'story', name: 'Story', desc: "Farah's bakery order", emoji: '📖', done: phaseComplete?.story },
    { id: 'simulate', name: 'Simulate', desc: 'Break it apart', emoji: '🧪', done: phaseComplete?.simulate },
    { id: 'play', name: 'Play', desc: '100 challenges', emoji: '🎮', done: phaseComplete?.play },
    { id: 'reflect', name: 'Reflect', desc: 'Quiz & review', emoji: '📓', done: phaseComplete?.reflect },
  ];

  const hasProgress = phaseComplete?.wonder || phaseComplete?.story || phaseComplete?.simulate || phaseComplete?.play || phaseComplete?.reflect || xp > 0;

  return (
    <div 
      className="intro-screen-hero"
      style={{ 
        maxWidth: '920px', 
        width: '100%', 
        margin: '0 auto', 
        padding: '24px 20px', 
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10,
        animation: 'fadeIn 0.6s ease'
      }}
    >
      {/* Top Pill Badge */}
      <div 
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          padding: '6px 18px',
          borderRadius: '9999px',
          background: 'rgba(255, 255, 255, 0.07)',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          color: '#d3c7ff',
          fontSize: '0.88rem',
          fontWeight: '700',
          marginBottom: '16px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
          letterSpacing: '0.2px'
        }}
      >
        ✨ Intellia SG • Grade 4 Math
      </div>
      
      {/* Main Title */}
      <h1 
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2.6rem, 6vw, 3.8rem)',
          fontWeight: '900',
          color: '#ffb703', // Vibrant golden-yellow
          lineHeight: '1.05',
          marginBottom: '6px',
          letterSpacing: '-0.5px',
          textShadow: '0 4px 20px rgba(255, 183, 3, 0.25)'
        }}
      >
        DivideQuest
      </h1>
      
      {/* Subtitle */}
      <p 
        style={{
          fontFamily: 'var(--font-display)',
          color: '#ff7043', // Bright vibrant orange
          fontSize: 'clamp(1.2rem, 3vw, 1.6rem)',
          fontWeight: '800',
          margin: '0 auto 18px',
          lineHeight: '1.2'
        }}
      >
        Division with Remainder!
      </p>

      {/* Mascot & Speech Bubble */}
      {showBubble && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', margin: '8px 0 24px' }}>
          <span style={{ fontSize: '2.2rem', filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.3))' }}>🦊</span>
          <div 
            style={{ 
              background: 'rgba(255, 255, 255, 0.06)', 
              border: '1px solid rgba(255, 255, 255, 0.12)', 
              borderRadius: '22px', 
              padding: '10px 20px', 
              color: 'rgba(255, 255, 255, 0.95)', 
              fontSize: '1.02rem',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              backdropFilter: 'blur(10px)',
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.25)'
            }}
          >
            <span>Let's learn division and division with remainder like a pro!</span>
            <span 
              onClick={() => setShowBubble(false)} 
              style={{ cursor: 'pointer', color: 'rgba(255,255,255,0.4)', fontWeight: 'bold', fontSize: '1.1rem', paddingLeft: '4px' }}
              title="Dismiss"
            >
              ✕
            </span>
          </div>
        </div>
      )}

      {/* Horizontal Phase Cards (5 Cards) */}
      <div 
        style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '14px', 
          width: '100%', 
          margin: '16px 0 32px',
          flexWrap: 'wrap'
        }}
      >
        {phases.map((ph) => (
          <div 
            key={ph.id} 
            onClick={() => onSelectPhase ? onSelectPhase(ph.id) : onStart()}
            style={{ 
              flex: '1 1 140px',
              maxWidth: '170px',
              minWidth: '120px',
              background: ph.done ? 'rgba(46, 196, 182, 0.12)' : '#1e184e', 
              border: ph.done ? '1px solid rgba(46, 196, 182, 0.4)' : '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '20px',
              padding: '20px 12px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '6px',
              textAlign: 'center',
              boxShadow: '0 6px 20px rgba(0, 0, 0, 0.3)',
              transition: 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease',
              position: 'relative',
              cursor: 'pointer'
            }}
            className="home-phase-card"
          >
            {ph.done && (
              <span 
                style={{ 
                  position: 'absolute', 
                  top: '8px', 
                  right: '8px', 
                  fontSize: '0.85rem'
                }}
              >
                ✅
              </span>
            )}
            <span style={{ fontSize: '2.1rem', marginBottom: '2px' }}>{ph.emoji}</span>
            <div style={{ fontWeight: '800', fontSize: '1.08rem', color: 'white' }}>{ph.name}</div>
            <div style={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.3' }}>{ph.desc}</div>
          </div>
        ))}
      </div>

      {/* Primary Action Button */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' }}>
        <button 
          onClick={onStart} 
          id="start-journey-btn"
          style={{
            background: 'linear-gradient(135deg, #ffc107 0%, #ff9800 100%)',
            border: 'none',
            borderRadius: '9999px',
            padding: '15px 44px',
            color: '#0c0a26', // Dark bold font matching reference
            fontFamily: 'var(--font-display)',
            fontSize: '1.25rem',
            fontWeight: '900',
            boxShadow: '0 0 25px rgba(255, 193, 7, 0.45), 0 6px 16px rgba(0, 0, 0, 0.3)',
            cursor: 'pointer',
            transition: 'all 0.25s ease',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            letterSpacing: '0.3px'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-3px) scale(1.02)';
            e.currentTarget.style.boxShadow = '0 0 35px rgba(255, 193, 7, 0.65), 0 10px 22px rgba(0, 0, 0, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0) scale(1)';
            e.currentTarget.style.boxShadow = '0 0 25px rgba(255, 193, 7, 0.45), 0 6px 16px rgba(0, 0, 0, 0.3)';
          }}
        >
          🚀 {hasProgress ? 'Resume Your Journey!' : 'Begin Your Journey!'}
        </button>

        {/* Audio voice setting toggle */}
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.82rem', color: 'rgba(255,255,255,0.65)', marginTop: '4px' }}>
          <input 
            type="checkbox" 
            checked={audioEnabled}
            onChange={(e) => setAudioEnabled(e.target.checked)}
            style={{ width: '15px', height: '15px', accentColor: '#ffb703', cursor: 'pointer' }}
          />
          Enable Voice Narration 🔊
        </label>
      </div>

      {/* Bottom Info Badges (3 Badges) */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap', marginTop: '28px' }}>
        <div style={{ padding: '8px 18px', borderRadius: '20px', background: '#1f1a4e', border: '1px solid rgba(255, 255, 255, 0.12)', color: 'white', fontSize: '0.85rem', fontWeight: '700', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>
          🎯 100 Questions
        </div>
        <div style={{ padding: '8px 18px', borderRadius: '20px', background: '#1f1a4e', border: '1px solid rgba(255, 255, 255, 0.12)', color: 'white', fontSize: '0.85rem', fontWeight: '700', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>
          📊 2, 3 & 4-Digit
        </div>
        <div style={{ padding: '8px 18px', borderRadius: '20px', background: '#1f1a4e', border: '1px solid rgba(255, 255, 255, 0.12)', color: 'white', fontSize: '0.85rem', fontWeight: '700', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>
          🏆 {xp > 0 ? `${xp} XP • ${badges?.length || 0} Badges` : 'Badges & XP'}
        </div>
      </div>

      {/* Reset Progress Link */}
      {hasProgress && (
        <div style={{ marginTop: '16px' }}>
          <span 
            onClick={onReset} 
            style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', cursor: 'pointer', textDecoration: 'underline' }}
          >
            Reset Progress
          </span>
        </div>
      )}
    </div>
  );
}
