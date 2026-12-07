// ──────────────────────────────────────────────────
// Enhanced Audio Narration Engine — Grade 4 Division
// Natural, teacher-like speech for young learners
// ──────────────────────────────────────────────────

let currentQueue = null;
let isSpeaking = false;
let currentAudio = null;
let playId = 0;
const elevenLabsCache = new Map();

const ELEVENLABS_VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';

import { audioMap } from './audioMap.js';

const SPEECH_STYLES = {
  statement: { rate: 0.85, pitch: 1.15, volume: 0.95 },
  question: { rate: 0.78, pitch: 1.25, volume: 0.98 },
  encouragement: { rate: 0.90, pitch: 1.30, volume: 1.0 },
  emphasis: { rate: 0.72, pitch: 1.20, volume: 0.98 },
  thinking: { rate: 0.80, pitch: 1.10, volume: 0.92 },
  celebration: { rate: 0.98, pitch: 1.35, volume: 1.0 },
  instruction: { rate: 0.82, pitch: 1.18, volume: 0.95 },
};

const getElevenLabsSettings = (speechStyle) => {
  switch (speechStyle) {
    case 'celebration':
      return { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true };
    case 'encouragement':
      return { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true };
    case 'question':
      return { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true };
    case 'emphasis':
      return { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true };
    case 'thinking':
      return { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true };
    default:
      return { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true };
  }
};

export async function getAudioUrl(text, style) {
  if (audioMap && audioMap[text]) {
    return audioMap[text];
  }

  const cacheKey = `${text}_${style}`;
  if (elevenLabsCache.has(cacheKey)) {
    return elevenLabsCache.get(cacheKey);
  }

  const fetchPromise = (async () => {
    const localApiKey = import.meta.env.VITE_ELEVENLABS_API_KEY;
    const voiceSettings = getElevenLabsSettings(style);

    let response = await fetch(`/api/elevenlabs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, voiceId: ELEVENLABS_VOICE_ID, voiceSettings })
    });

    const isHtmlFallback = (response.headers.get('content-type') || '').includes('text/html');

    if ((!response.ok || isHtmlFallback) && localApiKey) {
      response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${ELEVENLABS_VOICE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'xi-api-key': localApiKey },
        body: JSON.stringify({ text, model_id: 'eleven_multilingual_v2', voice_settings: voiceSettings })
      });
    }

    if (!response.ok || isHtmlFallback) {
      throw new Error("Failed to fetch audio from ElevenLabs.");
    }

    const blob = await response.blob();
    return URL.createObjectURL(blob);
  })();

  elevenLabsCache.set(cacheKey, fetchPromise);
  fetchPromise.catch(() => elevenLabsCache.delete(cacheKey));
  return fetchPromise;
}

function stopCurrentSpeech() {
  playId++;
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch (e) {}
    currentAudio = null;
  }
  isSpeaking = false;
}

export function stopNarration() {
  currentQueue = null;
  stopCurrentSpeech();
}

export function speak(text, enabled = true, style = 'statement', { preserveQueue = false } = {}) {
  return new Promise(async (resolve) => {
    if (!enabled || !text) { resolve(); return; }

    if (preserveQueue) {
      stopCurrentSpeech();
    } else {
      stopNarration();
    }
    const currentPlayId = playId;
    isSpeaking = true;

    try {
      const audioUrl = await getAudioUrl(text, style);
      if (currentPlayId !== playId) { isSpeaking = false; resolve(); return; }

      if (currentAudio) {
        try { currentAudio.pause(); currentAudio.currentTime = 0; } catch (e) {}
        currentAudio = null;
      }

      const audio = new Audio(audioUrl);
      currentAudio = audio;

      audio.onended = () => {
        if (playId === currentPlayId) {
          isSpeaking = false;
          if (currentAudio === audio) currentAudio = null;
        }
        resolve();
      };

      audio.onerror = () => {
        if (playId === currentPlayId) {
          speakWithBrowserSpeech(text, style, currentPlayId).then(resolve);
        } else {
          resolve();
        }
      };

      if (currentPlayId === playId) {
        await audio.play();
      } else {
        resolve();
      }
    } catch (error) {
      if (currentPlayId === playId) {
        speakWithBrowserSpeech(text, style, currentPlayId).then(resolve);
      } else {
        resolve();
      }
    }
  });
}

function speakWithBrowserSpeech(text, style, currentPlayId) {
  return new Promise((resolve) => {
    if (currentPlayId !== playId || typeof window === 'undefined' || !window.speechSynthesis) {
      if (playId === currentPlayId) isSpeaking = false;
      resolve();
      return;
    }

    try {
      window.speechSynthesis.cancel();
    } catch (e) {}

    const settings = SPEECH_STYLES[style] || SPEECH_STYLES.statement;
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Attempt to pick a good English voice
    const voices = window.speechSynthesis.getVoices();
    const englishVoice = voices.find(v => v.lang.startsWith('en-GB')) || 
                        voices.find(v => v.lang.startsWith('en-US')) || 
                        voices[0];
    if (englishVoice) {
      utterance.voice = englishVoice;
    }
    
    // Apply styling rate and pitch
    utterance.rate = settings.rate || 0.85;
    utterance.pitch = settings.pitch || 1.15;
    utterance.volume = settings.volume || 1.0;
    
    utterance.onend = () => {
      if (playId === currentPlayId) isSpeaking = false;
      resolve();
    };
    
    utterance.onerror = () => {
      if (playId === currentPlayId) isSpeaking = false;
      resolve();
    };
    
    if (currentPlayId === playId) {
      window.speechSynthesis.speak(utterance);
    } else {
      resolve();
    }
  });
}

// ─── Narration Segment Types ────────────────────
export function seg(text, style = 'statement', pause = 400) {
  return { text, style, pause };
}

export const say = (text, pause = 0) => seg(text, 'statement', pause);
export const ask = (text, pause = 0) => seg(text, 'question', pause);
export const cheer = (text, pause = 0) => seg(text, 'encouragement', pause);
export const emphasize = (text, pause = 0) => seg(text, 'emphasis', pause);
export const think = (text, pause = 0) => seg(text, 'thinking', pause);
export const celebrate = (text, pause = 0) => seg(text, 'celebration', pause);
export const instruct = (text, pause = 0) => seg(text, 'instruction', pause);
export const pause = (ms = 0) => seg('', 'statement', ms);

export function preloadNarration(segments) {
  if (!segments) return;
  segments.forEach(seg => {
    if (seg.text && seg.text.trim()) {
      getAudioUrl(seg.text, seg.style).catch(() => { });
    }
  });
}

export function narrate(segments, enabled = true) {
  stopNarration();
  const queueId = Symbol('narration');
  currentQueue = queueId;
  let cancelled = false;

  const cancel = () => {
    cancelled = true;
    if (currentQueue === queueId) {
      stopNarration();
    }
  };

  const promise = (async () => {
    if (!enabled || !segments || segments.length === 0) return;

    for (let i = 0; i < segments.length; i++) {
      const segment = segments[i];
      if (cancelled || currentQueue !== queueId) return;

      if (i + 1 < segments.length) {
        const nextSeg = segments[i + 1];
        if (nextSeg.text && nextSeg.text.trim()) {
          getAudioUrl(nextSeg.text, nextSeg.style).catch(() => {});
        }
      }

      if (segment.text && segment.text.trim()) {
        await speak(segment.text, enabled, segment.style, { preserveQueue: true });
      }

      if (segment.pause > 0 && !cancelled && currentQueue === queueId) {
        await new Promise(r => setTimeout(r, segment.pause));
      }
    }
  })();

  return { cancel, promise };
}

// ─── Tone generation ──────────────────────
let audioCtx = null;
function getCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}

export function playTone(frequency, duration = 200) {
  try {
    const ctx = getCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration / 1000);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration / 1000);
  } catch (e) { /* silent fallback */ }
}

export const sounds = {
  correct: () => { playTone(523, 150); setTimeout(() => playTone(659, 150), 150); setTimeout(() => playTone(784, 200), 300); },
  wrong: () => { playTone(220, 300); },
  badge: () => { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => playTone(f, 200), i * 150)); },
  click: () => playTone(440, 80),
  streak: () => { playTone(880, 100); setTimeout(() => playTone(1100, 150), 100); },
};
