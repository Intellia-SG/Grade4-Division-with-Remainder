import React, { useState } from 'react';

export default function IntroScreen({
  xp,
  badges,
  phaseComplete,
  onStart,
  onReset,
  audioEnabled,
  setAudioEnabled
}) {
  const [showBubble, setShowBubble] = useState(true);

  const phases = [
    { name: 'Wonder', desc: 'A math mystery!', emoji: '🤔', done: phaseComplete.wonder },
    { name: 'Story', desc: "Farah's sweet sharing", emoji: '📖', done: phaseComplete.story },
    { name: 'Simulate', desc: 'Sandbox stations', emoji: '🧪', done: phaseComplete.simulate },
    { name: 'Play', desc: '100 challenges', emoji: '🎮', done: phaseComplete.play },
    { name: 'Reflect', desc: 'Quiz & review', emoji: '📓', done: phaseComplete.reflect },
  ];

  const hasProgress = phaseComplete.wonder || phaseComplete.story || phaseComplete.simulate || phaseComplete.play || phaseComplete.reflect || xp > 0;

  return (
    <div className="glass-card" style={{ maxWidth: '650px', padding: '28px 24px', animation: 'fadeIn 0.6s ease', textAlign: 'center' }}>
      {/* Top Pill Badge */}
      <div 
        style={{
          display: 'inline-block',
          padding: '6px 14px',
          borderRadius: '20px',
          background: 'rgba(255, 255, 255, 0.08)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          color: '#e0dbff',
          fontSize: '0.75rem',
          fontWeight: '700',
          marginBottom: '16px',
        }}
      >
        ✨ Intellia SG • Grade 4 Math
      </div>
      
      {/* Title */}
      <h1 
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '3.2rem',
          fontWeight: '900',
          color: '#ffb703', // vibrant yellow-gold
          lineHeight: '1.1',
          marginBottom: '4px',
          letterSpacing: '-0.5px'
        }}
      >
        DivideQuest
      </h1>
      
      {/* Subtitle */}
      <p 
        style={{
          fontFamily: 'var(--font-display)',
          color: '#ff7043', // bright orange
          fontSize: '1.4rem',
          fontWeight: '700',
          margin: '0 auto 16px',
          lineHeight: '1.2'
        }}
      >
        Division with Remainder!
      </p>

      {/* Mascot & Speech Bubble */}
      {showBubble && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', margin: '16px 0 24px' }}>
          <span style={{ fontSize: '1.8rem' }}>🦊</span>
          <div 
            style={{ 
              background: 'rgba(255, 255, 255, 0.06)', 
              border: '1px solid rgba(255, 255, 255, 0.12)', 
              borderRadius: '20px', 
              padding: '8px 16px', 
              color: 'rgba(255, 255, 255, 0.95)', 
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <span>Let's learn division and division with remainder like a pro!</span>
            <span 
              onClick={() => setShowBubble(false)} 
              style={{ cursor: 'pointer', color: 'rgba(255,255,255,0.4)', fontWeight: 'bold', fontSize: '0.9rem', paddingLeft: '4px' }}
              title="Dismiss"
            >
              ✕
            </span>
          </div>
        </div>
      )}

      {/* Horizontal Phase Cards */}
      <div 
        style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '10px', 
          width: '100%', 
          margin: '24px 0 32px',
          flexWrap: 'nowrap'
        }}
      >
        {phases.map((ph, idx) => (
          <div 
            key={ph.name} 
            style={{ 
              flex: 1,
              minWidth: '95px',
              background: ph.done ? 'rgba(46, 196, 182, 0.08)' : 'rgba(255, 255, 255, 0.03)', 
              border: ph.done ? '1px solid rgba(46, 196, 182, 0.3)' : '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '16px',
              padding: '16px 8px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '6px',
              textAlign: 'center',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              transition: 'all 0.3s ease',
              position: 'relative'
            }}
          >
            {ph.done && (
              <span 
                style={{ 
                  position: 'absolute', 
                  top: '6px', 
                  right: '6px', 
                  fontSize: '0.75rem'
                }}
              >
                ✅
              </span>
            )}
            <span style={{ fontSize: '1.6rem', marginBottom: '2px' }}>{ph.emoji}</span>
            <div style={{ fontWeight: '700', fontSize: '0.85rem', color: 'white' }}>{ph.name}</div>
            <div style={{ fontSize: '0.68rem', color: 'rgba(255, 255, 255, 0.45)', lineHeight: '1.3' }}>{ph.desc}</div>
          </div>
        ))}
      </div>

      {/* Action Button */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
        <button 
          className="btn" 
          onClick={onStart} 
          id="start-journey-btn"
          style={{
            background: 'linear-gradient(135deg, #ff9f1c 0%, #ff6b6b 100%)',
            border: 'none',
            borderRadius: '30px',
            padding: '12px 36px',
            color: 'white',
            fontFamily: 'var(--font-display)',
            fontSize: '1.1rem',
            fontWeight: 'bold',
            boxShadow: '0 6px 18px rgba(255, 111, 0, 0.35)',
            cursor: 'pointer',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 8px 22px rgba(255, 111, 0, 0.45)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 6px 18px rgba(255, 111, 0, 0.35)';
          }}
        >
          {hasProgress ? '🚀 Resume Your Journey!' : '🚀 Begin Your Journey!'}
        </button>

        {/* Audio settings */}
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', marginTop: '8px' }}>
          <input 
            type="checkbox" 
            checked={audioEnabled}
            onChange={(e) => setAudioEnabled(e.target.checked)}
            style={{ width: '14px', height: '14px', accentColor: 'var(--gold)' }}
          />
          Enable Voice Narration 🔊
        </label>
      </div>

      {/* Bottom Info Badges */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap', marginTop: '28px' }}>
        <div style={{ padding: '6px 14px', borderRadius: '20px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255,255,255,0.08)', color: 'white', fontSize: '0.75rem', fontWeight: '700' }}>
          🎯 100 Questions
        </div>
        <div style={{ padding: '6px 14px', borderRadius: '20px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255,255,255,0.08)', color: 'white', fontSize: '0.75rem', fontWeight: '700' }}>
          📊 2, 3 & 4-Digit
        </div>
        <div style={{ padding: '6px 14px', borderRadius: '20px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255,255,255,0.08)', color: 'white', fontSize: '0.75rem', fontWeight: '700' }}>
          🏆 {xp > 0 ? `${xp} XP • ${badges.length} Badges` : 'Badges & XP'}
        </div>
      </div>

      {/* Reset Progress link */}
      {hasProgress && (
        <div style={{ marginTop: '16px' }}>
          <span 
            onClick={onReset} 
            style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.35)', cursor: 'pointer', textDecoration: 'underline' }}
          >
            Reset Progress
          </span>
        </div>
      )}
    </div>
  );
}
