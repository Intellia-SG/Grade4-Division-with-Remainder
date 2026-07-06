import React, { useState, useEffect, useCallback, useRef } from 'react';
import { narrate, stopNarration, preloadNarration } from '../utils/audio';
import { getStoryNarration, STORY_SLIDES_TEXTS } from '../utils/narration';

const STORY_SLIDES = STORY_SLIDES_TEXTS.map((slide, index) => ({
  ...slide,
  image: `/assets/story/slide_${index}.png`
}));

export default function StoryPhase({ onComplete, audioEnabled }) {
  const [slide, setSlide] = useState(0);
  const [anim, setAnim] = useState(false);
  const [textVis, setTextVis] = useState(false);
  const [hlVis, setHlVis] = useState(false);
  const [imgError, setImgError] = useState(false);
  
  const narrationRef = useRef(null);
  const s = STORY_SLIDES[slide];
  const isLast = slide === STORY_SLIDES.length - 1;
  const pct = ((slide + 1) / STORY_SLIDES.length) * 100;

  // Get matching emoji if image is missing
  const getSlideEmoji = (idx) => {
    switch (idx) {
      case 0: return '🍬🎒';
      case 1: return '🍽️✨';
      case 2: return '🔍🍬';
      case 3: return '➗🏫';
      case 4: return '🧮✅';
      default: return '🚀🤖';
    }
  };

  // Reset image error state on slide change
  useEffect(() => {
    setImgError(false);
  }, [slide]);

  // Preload audio segments
  useEffect(() => {
    if (audioEnabled) {
      preloadNarration(getStoryNarration(slide));
      if (slide + 1 < STORY_SLIDES.length) {
        preloadNarration(getStoryNarration(slide + 1));
      }
    }
  }, [slide, audioEnabled]);

  useEffect(() => {
    setTextVis(false); 
    setHlVis(false);
    const t1 = setTimeout(() => setTextVis(true), 100);
    const t2 = setTimeout(() => setHlVis(true), 800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [slide]);

  useEffect(() => {
    if (textVis && audioEnabled) {
      narrationRef.current?.cancel();
      narrationRef.current = narrate(getStoryNarration(slide), true);
    }
    return () => { narrationRef.current?.cancel(); };
  }, [textVis, slide, audioEnabled]);

  const goNext = useCallback(() => {
    if (anim) return;
    narrationRef.current?.cancel();
    stopNarration();
    setAnim(true);
    setTimeout(() => { 
      if (isLast) {
        onComplete();
      } else {
        setSlide(i => i + 1);
      }
      setAnim(false); 
    }, 400);
  }, [anim, isLast, onComplete]);

  const goPrev = useCallback(() => {
    if (anim || slide === 0) return;
    narrationRef.current?.cancel();
    stopNarration();
    setAnim(true);
    setTimeout(() => { 
      setSlide(i => i - 1); 
      setAnim(false); 
    }, 400);
  }, [anim, slide]);

  return (
    <div className="story-phase">
      {/* HUD-like progress bar */}
      <div className="story-progress">
        <div className="story-progress-bar">
          <div className="story-progress-fill" style={{ width: `${pct}%` }} />
        </div>
        <span className="story-progress-label">{slide + 1} / {STORY_SLIDES.length}</span>
      </div>

      {/* Story Board Card */}
      <div className={`story-card ${anim ? 'flipping' : ''}`}>
        <div className="story-image-section">
          {!imgError ? (
            <img 
              src={s.image} 
              alt={s.title} 
              className="story-image" 
              onError={() => setImgError(true)} 
            />
          ) : (
            <div className="story-image-placeholder">
              <span style={{ fontSize: '3.5rem' }}>{getSlideEmoji(slide)}</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Loading Illustration...</span>
            </div>
          )}
          <div className="story-image-overlay" />
        </div>
        
        <div className="story-text-section">
          <h2 className="story-title">{s.title}</h2>
          <p className={`story-text ${textVis ? 'revealed' : ''}`}>{s.text}</p>
          
          <div className={`story-highlight ${hlVis ? 'visible' : ''}`}>
            <span>✨</span>
            <span className="story-highlight-text">{s.highlight}</span>
            <span>✨</span>
          </div>
          
          <div className="story-mascot">
            <div className="mascot" style={{ width: 50, height: 50, fontSize: '1.4rem' }}>🤖</div>
            <div className="speech-bubble" style={{ fontSize: '0.8rem', padding: '8px 14px', maxWidth: 180 }}>
              {s.mascotText}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Controller */}
      <div className="story-nav">
        <button 
          className="btn btn-outline btn-sm" 
          onClick={goPrev} 
          disabled={slide === 0} 
          style={{ opacity: slide === 0 ? 0.3 : 1 }}
        >
          ← Back
        </button>
        
        <div className="story-dots">
          {STORY_SLIDES.map((_, i) => (
            <div 
              key={i} 
              className={`story-dot ${i === slide ? 'active' : i < slide ? 'completed' : ''}`} 
            />
          ))}
        </div>
        
        <button 
          className={`btn ${isLast ? 'btn-green' : 'btn-primary'} btn-sm`} 
          onClick={goNext}
          id="story-next-btn"
        >
          {isLast ? "🚀 Let's Simulate!" : 'Next →'}
        </button>
      </div>
    </div>
  );
}
