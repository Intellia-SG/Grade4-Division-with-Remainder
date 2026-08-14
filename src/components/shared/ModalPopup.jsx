import React, { useEffect } from 'react';
import { narrate, stopNarration, sounds } from '../../utils/audio';

/**
 * Reusable animated Modal Popup for:
 * - Instructions
 * - Hints
 * - Success messages
 * - Error/Retry messages
 * - Achievement Unlocks
 * - Completion Summaries
 * - Exit Confirmation
 */
export default function ModalPopup({
  isOpen = true,
  type = 'instruction', // 'instruction' | 'hint' | 'success' | 'error' | 'achievement' | 'completion' | 'exit'
  icon,
  title,
  message,
  subtext,
  primaryBtnText = 'Continue',
  onPrimary,
  secondaryBtnText,
  onSecondary,
  audioText,
  audioEnabled = true,
  onClose
}) {
  useEffect(() => {
    if (!isOpen) return;

    // Trigger voice narration if audioText provided
    let narrationObj = null;
    const textToSay = audioText || `${title ? title + '. ' : ''}${message || ''}`;
    
    if (audioEnabled && textToSay) {
      const styleMap = {
        success: 'encouragement',
        error: 'statement',
        hint: 'instruction',
        achievement: 'celebration',
        completion: 'celebration',
        exit: 'question',
        instruction: 'instruction'
      };
      narrationObj = narrate([
        { text: textToSay, style: styleMap[type] || 'statement', pause: 200 }
      ], true);
    }

    return () => {
      if (narrationObj) narrationObj.cancel();
    };
  }, [isOpen, type, title, message, audioText, audioEnabled]);

  if (!isOpen) return null;

  // Default icons per type
  const defaultIcons = {
    instruction: '💡',
    hint: '🔍',
    success: '🌟',
    error: '💡',
    achievement: '🏆',
    completion: '🎉',
    exit: '🚪'
  };

  const modalIcon = icon || defaultIcons[type] || '✨';

  // Badge/Header color accents
  const borderColors = {
    instruction: 'rgba(255, 183, 3, 0.4)',
    hint: 'rgba(255, 183, 3, 0.5)',
    success: 'rgba(46, 196, 182, 0.6)',
    error: 'rgba(231, 29, 54, 0.5)',
    achievement: 'rgba(255, 183, 3, 0.6)',
    completion: 'rgba(46, 196, 182, 0.6)',
    exit: 'rgba(255, 112, 67, 0.5)'
  };

  const glowColors = {
    instruction: 'rgba(255, 183, 3, 0.15)',
    hint: 'rgba(255, 183, 3, 0.2)',
    success: 'rgba(46, 196, 182, 0.2)',
    error: 'rgba(231, 29, 54, 0.2)',
    achievement: 'rgba(255, 183, 3, 0.25)',
    completion: 'rgba(46, 196, 182, 0.25)',
    exit: 'rgba(255, 112, 67, 0.2)'
  };

  const handlePrimaryClick = () => {
    sounds.click();
    stopNarration();
    if (onPrimary) onPrimary();
    else if (onClose) onClose();
  };

  const handleSecondaryClick = () => {
    sounds.click();
    stopNarration();
    if (onSecondary) onSecondary();
    else if (onClose) onClose();
  };

  return (
    <div 
      className="modal-overlay"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(6, 4, 22, 0.75)',
        backdropFilter: 'blur(8px)',
        padding: '20px',
        animation: 'fadeIn 0.25s ease forwards'
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget && onClose) onClose();
      }}
    >
      <div 
        className={`modal-popup ${type === 'error' ? 'shake-modal' : 'bounceIn'}`}
        style={{
          background: 'rgba(22, 20, 60, 0.95)',
          border: `1.5px solid ${borderColors[type] || 'rgba(255,255,255,0.15)'}`,
          borderRadius: '28px',
          padding: '32px 28px',
          maxWidth: '480px',
          width: '100%',
          textAlign: 'center',
          boxShadow: `0 15px 45px rgba(0,0,0,0.6), 0 0 35px ${glowColors[type] || 'transparent'}`,
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '14px'
        }}
      >
        {/* Close Button if onClose provided */}
        {onClose && (
          <button
            onClick={() => { sounds.click(); stopNarration(); onClose(); }}
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: '50%',
              width: '32px',
              height: '32px',
              color: 'rgba(255,255,255,0.7)',
              fontSize: '1rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s ease'
            }}
            title="Close"
          >
            ✕
          </button>
        )}

        {/* Modal Header Icon */}
        <div 
          style={{
            fontSize: '3.2rem',
            filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.3))',
            lineHeight: 1
          }}
        >
          {modalIcon}
        </div>

        {/* Modal Title */}
        {title && (
          <h3 
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.75rem',
              fontWeight: '900',
              color: type === 'error' ? '#ff7043' : type === 'success' ? '#2ec4b6' : '#ffb703',
              lineHeight: '1.25',
              margin: 0
            }}
          >
            {title}
          </h3>
        )}

        {/* Modal Message Body */}
        {message && (
          <div 
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1.25rem',
              fontWeight: '600',
              color: 'rgba(255, 255, 255, 0.95)',
              lineHeight: '1.6',
              maxWidth: '430px'
            }}
          >
            {typeof message === 'string' ? (
              <span dangerouslySetInnerHTML={{ __html: message.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
            ) : (
              message
            )}
          </div>
        )}

        {/* Subtext */}
        {subtext && (
          <div 
            style={{
              fontSize: '1.05rem',
              color: 'rgba(255, 255, 255, 0.75)',
              fontStyle: 'italic',
              marginTop: '-4px'
            }}
          >
            {subtext}
          </div>
        )}

        {/* Action Buttons */}
        <div 
          style={{
            display: 'flex',
            gap: '12px',
            justifyContent: 'center',
            width: '100%',
            marginTop: '10px',
            flexWrap: 'wrap'
          }}
        >
          {secondaryBtnText && (
            <button
              onClick={handleSecondaryClick}
              className="btn btn-outline btn-sm"
              style={{
                flex: '1 1 120px',
                padding: '14px 22px',
                fontSize: '1.15rem',
                fontWeight: '700'
              }}
            >
              {secondaryBtnText}
            </button>
          )}

          <button
            onClick={handlePrimaryClick}
            className={`btn ${type === 'success' || type === 'completion' ? 'btn-green' : type === 'error' || type === 'exit' ? 'btn-secondary' : 'btn-primary'} btn-sm`}
            style={{
              flex: '1 1 140px',
              padding: '14px 26px',
              fontSize: '1.22rem',
              fontWeight: '800'
            }}
          >
            {primaryBtnText}
          </button>
        </div>
      </div>
    </div>
  );
}
