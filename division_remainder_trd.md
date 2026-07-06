# Technical Requirements Document (TRD)
## Introduction to Division & Division with Remainder — Grade 4 Math
### Intellia SG | Singapore Primary Mathematics Curriculum (MOE)

═══════════════════════════════════════════════════════════════

## 1. TECHNICAL OVERVIEW

This document specifies the architecture, component design, state management, data models, simulation logic, gamification implementation, audio pipeline, and quality standards for the **"Introduction to Division & Division with Remainder"** interactive lesson module (Lesson 4.1) within Intellia SG's Grade 4 Math program.

The module is a **React 18 application (Vite + JSX)**, structured identically to the reference repository https://github.com/dsamyak/numberbound, and styled to match https://numberbound.vercel.app/. It will be embedded in WordPress at:

`https://intelliasg.com/courses/grade-4-math/lessons/division-with-remainder/`

Its narration system reuses the ElevenLabs hybrid audio pipeline documented in `audio_generation_pipeline.md`, adapted for this module's own script and question set.

═══════════════════════════════════════════════════════════════

## 2. TECHNOLOGY STACK

| Layer | Technology | Rationale |
|---|---|---|
| UI Framework | React 18 (JSX, Vite) | Matches numberbound repo structure |
| State Management | `useState` + `useReducer` | Sufficient for single-module complexity |
| Styling | CSS Modules + Tailwind | Matches existing repo CSS approach |
| Icons | Lucide React | Available in artifact environment |
| Animation | CSS keyframes + transitions | No external dependency needed |
| SVG Diagrams | Inline SVG (React) | For long-division & array diagrams |
| Persistence | localStorage | Session state, no backend needed |
| Audio (TTS) | ElevenLabs API (`eleven_multilingual_v2`) + static pre-generated `.mp3` | Matches `audio_generation_pipeline.md`; higher quality than browser TTS |
| Audio (SFX) | Web Audio API (oscillator tones) | Browser-native, no dependency |
| Math | Vanilla JS | No library needed |
| Build Tool | Vite | Matches repo (`vite.config.js` present) |

═══════════════════════════════════════════════════════════════

## 3. PROJECT STRUCTURE (mirrors numberbound repo)

```
division-with-remainder/
├── api/
│   └── elevenlabs.js               # Serverless proxy for dynamic TTS fallback
├── public/
│   ├── images/                     # Static assets (baskets, mascot, backgrounds)
│   │   ├── mascot-idle.svg
│   │   ├── mascot-happy.svg
│   │   ├── mascot-thinking.svg
│   │   ├── mascot-celebrate.svg
│   │   ├── token-bun.svg
│   │   ├── token-sticker.svg
│   │   └── world-map-bg.svg
│   └── assets/
│       └── audio/                  # Pre-generated ElevenLabs .mp3 files
├── scripts/
│   ├── generate_audio.js           # Offline ElevenLabs TTS generation (see §10.1)
│   └── clean_audio.js              # Removes orphaned .mp3 files (see §10.3)
├── src/
│   ├── main.jsx                    # React entry point
│   ├── App.jsx                     # Root component, global state
│   ├── App.css                     # Global styles (matches numberbound CSS)
│   ├── components/
│   │   ├── IntroScreen.jsx         # Welcome + lesson overview
│   │   ├── ProgressMap.jsx         # 5-phase dot tracker (top bar)
│   │   ├── phases/
│   │   │   ├── WonderPhase.jsx     # Phase 1: Hook animation
│   │   │   ├── StoryPhase.jsx      # Phase 2: Narrative panels
│   │   │   ├── SimulatePhase.jsx   # Phase 3: Simulation wrapper
│   │   │   ├── PlayPhase.jsx       # Phase 4: IntelliPlay™ quiz
│   │   │   └── ReflectPhase.jsx    # Phase 5: Journal / AI prompt
│   │   ├── simulations/
│   │   │   ├── SharingGridStation.jsx     # Station A: equal-sharing grid
│   │   │   ├── LongDivisionStation.jsx    # Station B: long division builder
│   │   │   └── SentenceCheckStation.jsx   # Station C: sentence + verification
│   │   ├── quiz/
│   │   │   ├── QuestionRenderer.jsx        # Polymorphic question dispatcher
│   │   │   ├── GroupingVisualQ.jsx         # Q1: equal-grouping visual
│   │   │   ├── FillBlankQ.jsx              # Q2: fill quotient/remainder blanks
│   │   │   ├── LongDivisionStepQ.jsx       # Q3: complete the long-division step
│   │   │   ├── WordProblemQ.jsx            # Q4: Singapore word problem
│   │   │   ├── FactFamilyQ.jsx             # Q5: multiplication-division link
│   │   │   ├── TrueFalseQ.jsx              # Q6: true/false
│   │   │   ├── VerificationQ.jsx           # Q7: check the working
│   │   │   ├── InterpretRemainderQ.jsx     # Q8: real-world remainder reasoning
│   │   │   ├── SortRemainderQ.jsx          # Q9: no-remainder vs remainder sort
│   │   │   ├── FindDividendQ.jsx           # Q10: reverse — find dividend
│   │   │   └── HintOverlay.jsx             # Hint 1 & 2 + explanation
│   │   ├── gamification/
│   │   │   ├── XPTracker.jsx        # XP bar + score display
│   │   │   ├── StarRating.jsx       # 1–3 stars per world
│   │   │   ├── BadgePanel.jsx       # Badge unlock display
│   │   │   ├── StreakCounter.jsx    # Fire streak counter
│   │   │   └── WorldMap.jsx         # 10-world progress map
│   │   ├── shared/
│   │   │   ├── Mascot.jsx                  # LearnFlow AI robot mascot
│   │   │   ├── LongDivisionDiagram.jsx     # Reusable SVG long-division layout
│   │   │   ├── ArrayGroupingDiagram.jsx    # Reusable SVG array/grouping model
│   │   │   ├── SharingBaskets.jsx          # Draggable basket + token grid
│   │   │   ├── NumberPad.jsx               # Large tap-friendly number input
│   │   │   └── FeedbackOverlay.jsx         # Correct / incorrect modal
│   ├── data/
│   │   ├── questionBank.js          # All 100 question objects
│   │   └── storyContent.js          # Story phase panel data
│   ├── hooks/
│   │   ├── useAudio.js              # ElevenLabs narration + SFX hook (see §10)
│   │   ├── useGameState.js          # Gamification state hook
│   │   └── useLocalStorage.js       # Persistence hook
│   └── utils/
│       ├── audioMap.js              # Auto-generated text→mp3 dictionary
│       ├── narration.js             # Phase-mapped narration scripts
│       ├── shuffle.js               # Fisher-Yates randomisation
│       ├── scoring.js               # XP and star calculation
│       ├── divisionEngine.js        # Long-division step generator/validator
│       └── badgeEngine.js           # Badge unlock logic
├── index.html
├── package.json
├── vite.config.js
├── .env.local                       # VITE_ELEVENLABS_API_KEY
└── .gitignore
```

═══════════════════════════════════════════════════════════════

## 4. APPLICATION STATE ARCHITECTURE

### 4.1 Global State (`App.jsx` — `useReducer`)

```javascript
const initialState = {
  // Navigation
  phase: 'intro', // 'intro' | 'wonder' | 'story' | 'simulate' | 'play' | 'reflect' | 'results'
  currentSimStation: 0, // 0=SharingGrid, 1=LongDivisionBuilder, 2=SentenceCheck
  simStationsComplete: [false, false, false],

  // Play / Challenge phase
  questionSet: [],        // 100 shuffled question objects
  currentQuestion: 0,     // 0–99
  currentWorld: 0,        // 0–9 (10 worlds × 10 questions)
  worldScores: Array(10).fill(null), // Score per world (0–10)
  hintsUsed: 0,
  attemptCount: 0,        // Attempts on current question

  // Gamification
  xp: 0,
  totalStars: 0,
  streak: 0,
  maxStreak: 0,
  badges: [],             // Array of unlocked badge IDs

  // Session metadata
  phaseComplete: {
    wonder: false, story: false, simulate: false,
    play: false, reflect: false
  },
  sessionId: crypto.randomUUID(),

  // Settings
  audioEnabled: true,
  musicEnabled: false,
};
```

### 4.2 Reducer Actions

```javascript
const ACTIONS = {
  SET_PHASE: 'SET_PHASE',
  ADVANCE_SIM_STATION: 'ADVANCE_SIM_STATION',
  COMPLETE_SIM_STATION: 'COMPLETE_SIM_STATION',
  LOAD_QUESTIONS: 'LOAD_QUESTIONS',
  ANSWER_CORRECT: 'ANSWER_CORRECT',
  ANSWER_INCORRECT: 'ANSWER_INCORRECT',
  USE_HINT: 'USE_HINT',
  NEXT_QUESTION: 'NEXT_QUESTION',
  UNLOCK_BADGE: 'UNLOCK_BADGE',
  COMPLETE_PHASE: 'COMPLETE_PHASE',
  TOGGLE_AUDIO: 'TOGGLE_AUDIO',
  RESTORE_SESSION: 'RESTORE_SESSION',
};
```

═══════════════════════════════════════════════════════════════

## 5. QUESTION DATA MODEL

### 5.1 Question Schema (TypeScript-style)

```typescript
interface Question {
  id: string;                 // e.g. "Q1_007", "Q4_015"
  type: QuestionType;         // Enum (10 types — see PRD §7.1)
  world: number;               // 0–9 (which world it belongs to)
  difficulty: 1 | 2 | 3;       // 1=easy, 2=medium, 3=hard

  dividend: number;            // The number being divided
  divisor: number;             // The number dividing by
  quotient: number;            // Whole number result
  remainder: number;           // 0 ≤ remainder < divisor

  // Rendering
  questionText: string;        // Full question text
  visual: 'grouping' | 'longDivision' | 'sentence' | 'wordProblem' | 'trueFalse' | 'sort';
  itemEmoji?: string;          // '🍬' | '🥟' | '📕' | '🎽' etc.
  options?: (string | number)[]; // MCQ: always 4 options

  // Hints
  hint1: string;                // Highlight multiplication fact strip for divisor
  hint2: string;                // Show equal-sharing animation
  explanation: string;          // Full explanation after 2 fails

  // Singapore context (word problems only)
  characterName?: string;       // 'Kai', 'Farah' etc.
  objectName?: string;          // 'buns', 'stickers' etc.
  requiresRoundUp?: boolean;    // For Q8 remainder-interpretation items

  // Answer
  correctAnswer: number | string; // Or "quotient r remainder" composite for Q2/Q10
}

type QuestionType =
  | 'grouping_visual'      // Q1: equal-grouping visual, find quotient & remainder
  | 'fill_blank'           // Q2: ___ ÷ ___ = ___ r ___
  | 'long_division_step'   // Q3: complete the long-division working
  | 'word_problem'         // Q4: Singapore narrative
  | 'fact_family'          // Q5: multiplication ↔ division link
  | 'true_false'           // Q6: is the division statement correct?
  | 'verification'         // Q7: check quotient × divisor + remainder = dividend
  | 'interpret_remainder'  // Q8: real-world remainder reasoning (round up/down)
  | 'sort_remainder'       // Q9: no-remainder vs remainder sort
  | 'find_dividend';       // Q10: reverse — find the dividend
```

### 5.2 Sample Question Objects

```javascript
// Q1 Example — Equal-grouping visual
{
  id: "Q1_004",
  type: "grouping_visual",
  world: 0,
  difficulty: 1,
  dividend: 23, divisor: 4, quotient: 5, remainder: 3,
  questionText: "23 stickers are shared equally into 4 groups. How many in each group, and how many are left over?",
  visual: "grouping",
  itemEmoji: "⭐",
  hint1: "Think about the 4 times table. 4 × 5 = 20.",
  hint2: "Deal one sticker to each group at a time. Watch what's left when no full round is possible.",
  explanation: "23 ÷ 4 = 5 remainder 3, because 4 × 5 = 20, and 23 − 20 = 3.",
  options: ["5 r 3", "5 r 4", "6 r 1", "4 r 3"],
  correctAnswer: "5 r 3",
}

// Q4 Example — Word problem
{
  id: "Q4_012",
  type: "word_problem",
  world: 1,
  difficulty: 2,
  dividend: 47, divisor: 5, quotient: 9, remainder: 2,
  questionText: "Kai packs 47 buns into boxes of 5. How many full boxes can he make, and how many buns are left over?",
  visual: "wordProblem",
  itemEmoji: "🥟",
  characterName: "Kai",
  objectName: "buns",
  hint1: "Think about the 5 times table. How many 5s fit into 47?",
  hint2: "5 × 9 = 45. What is 47 − 45?",
  explanation: "47 ÷ 5 = 9 remainder 2. Kai makes 9 full boxes, with 2 buns left over.",
  options: ["9 r 2", "8 r 7", "9 r 5", "10 r 0"],
  correctAnswer: "9 r 2",
}

// Q8 Example — Interpret the remainder
{
  id: "Q8_007",
  type: "interpret_remainder",
  world: 7,
  difficulty: 3,
  dividend: 50, divisor: 8, quotient: 6, remainder: 2,
  questionText: "50 students go on a trip. Each van holds 8 students. How many vans are needed so that every student has a seat?",
  visual: "wordProblem",
  itemEmoji: "🚐",
  requiresRoundUp: true,
  hint1: "50 ÷ 8 = 6 remainder 2. But can 2 students travel without a van?",
  hint2: "If there is any remainder, one more van is needed for the leftover students.",
  explanation: "50 ÷ 8 = 6 r 2. Since 2 students still need a seat, 7 vans are needed in total (round up).",
  options: [6, 7, 8, 2],
  correctAnswer: 7,
}
```

═══════════════════════════════════════════════════════════════

## 6. SIMULATION COMPONENT SPECS

### 6.1 `SharingGridStation.jsx` — Station A (Concrete)

**State:**
```javascript
const [dividend, setDividend] = useState(23);   // Total tokens
const [groups, setGroups] = useState(4);        // Number of baskets
const [dealt, setDealt] = useState(0);          // Tokens dealt so far
const perGroup = Math.floor(dealt / groups);
const leftover = dealt - (perGroup * groups);
```

**Interaction:**
- Each token is a draggable `<div>` with drag event handlers, or tapped via "Deal One Round" button
- Dragging/dealing distributes tokens round-robin into basket zones
- Tokens that don't complete a full round collect in a highlighted "Leftover Tray"
- Long-division sentence live-updates on every state change
- "+/−" controls for accessibility (non-drag users)

**Props:** `{ dividend: number, groups: number, onComplete: () => void }`

### 6.2 `LongDivisionStation.jsx` — Station B (Pictorial → Abstract Bridge)

**State:**
```javascript
const [step, setStep] = useState(0);            // Current place-value step
const [quotientDigits, setQuotientDigits] = useState([]);
const [workingRemainder, setWorkingRemainder] = useState(0);
const [isCorrect, setIsCorrect] = useState(null);
```

**Interaction:**
- SVG long-division scaffold: dividend written under the "bar", divisor to the left
- At each place-value step, child selects/taps the correct quotient digit from a multiplication-fact strip
- App auto-animates the "multiply and subtract" step (e.g. subtract 20 from 23 → 3 remains)
- Repeats until final remainder < divisor
- 5 problems per station; advance after 4/5 correct

### 6.3 `SentenceCheckStation.jsx` — Station C (Abstract)

**State:**
```javascript
const [quotientAnswer, setQuotientAnswer] = useState('');
const [remainderAnswer, setRemainderAnswer] = useState('');
const [showCheck, setShowCheck] = useState(false);
```

**Layout:**
```
[ 23 ] ÷ [ 4 ] = [ __ ] r [ __ ]
                    ↑ tap blank → NumberPad opens
```

**Verification step (auto-triggered on submit):**
```
Check: quotient × divisor + remainder = dividend?
       5     ×    4     +    3     =   23  ✓
```

**Hint Button:** "Show me the sharing grid 🔢" → renders `SharingBaskets` below the sentence (animated slide-in)

═══════════════════════════════════════════════════════════════

## 7. SVG DIAGRAM COMPONENTS

### 7.1 `LongDivisionDiagram.jsx` — reusable SVG

```javascript
// LongDivisionDiagram.jsx
const LongDivisionDiagram = ({ dividend, divisor, quotient, remainder, revealStep }) => (
  <svg viewBox="0 0 260 160" xmlns="http://www.w3.org/2000/svg">
    {/* Divisor */}
    <text x="20" y="70" fontSize="24" fontWeight="bold" fill="#2E6DB4">{divisor}</text>
    {/* Division bracket */}
    <path d="M45,30 L45,90 L230,90" stroke="#2E6DB4" strokeWidth="3" fill="none" />
    <line x1="45" y1="30" x2="60" y2="20" stroke="#2E6DB4" strokeWidth="3" />
    {/* Dividend */}
    <text x="70" y="70" fontSize="24" fontWeight="bold" fill="#333">{dividend}</text>
    {/* Quotient (revealed progressively) */}
    <text x="70" y="15" fontSize="22" fontWeight="bold" fill="#FF8A50">
      {revealStep >= 1 ? quotient : '?'}
    </text>
    {/* Remainder badge */}
    <circle cx="230" cy="120" r="22" fill={remainder > 0 ? '#FFF3CD' : '#D4EDDA'} stroke="#E0A800" strokeWidth="2" />
    <text x="230" y="126" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#7A5B00">
      r{remainder}
    </text>
  </svg>
);
```

- Animated fill variant: CSS transition on each revealed digit (0.3s ease)
- Shake variant: CSS keyframe `shake` applied on wrong answer
- Bounce variant: CSS keyframe `bounceIn` on correct answer

### 7.2 `ArrayGroupingDiagram.jsx`
Renders an `n`-row × `m`-column dot/emoji array to visually connect multiplication facts to the division being solved (e.g. showing 4 × 5 = 20 as a grid, with the 3 leftover items floating beside it).

═══════════════════════════════════════════════════════════════

## 8. RANDOMISATION ENGINE

### 8.1 Fisher–Yates Shuffle

```javascript
// utils/shuffle.js
export function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function generateSessionQuestions(bank) {
  // Ensure distribution: pick 10 from each type, then shuffle
  const byType = {};
  bank.forEach(q => {
    if (!byType[q.type]) byType[q.type] = [];
    byType[q.type].push(q);
  });
  const selected = Object.values(byType).flatMap(qs => shuffleArray(qs).slice(0, 10));
  return shuffleArray(selected); // Final shuffle of all 100
}
```

### 8.2 Procedural Value Randomisation (Division-Specific)

Because division problems must respect the constraint `remainder < divisor`, numeric values for each question template are regenerated at runtime rather than only reshuffling a fixed bank:

```javascript
// utils/divisionEngine.js
export function generateDivisionProblem({ divisorRange, quotientRange, forceRemainder }) {
  const divisor = randInt(divisorRange.min, divisorRange.max);
  const quotient = randInt(quotientRange.min, quotientRange.max);
  const remainder = forceRemainder
    ? randInt(1, divisor - 1)          // guarantees a non-zero remainder
    : randInt(0, divisor - 1);         // may be exact (remainder 0)
  const dividend = quotient * divisor + remainder;
  return { dividend, divisor, quotient, remainder };
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
```

### 8.3 MCQ Distractor Generation

```javascript
// utils/scoring.js
export function generateDistractors(quotient, remainder, divisor) {
  const distractors = new Set();
  // Common error patterns for division-with-remainder MCQs:
  distractors.add(`${quotient + 1} r ${remainder}`);            // off-by-one quotient
  distractors.add(`${quotient} r ${remainder + 1}`);            // off-by-one remainder
  distractors.add(`${quotient - 1} r ${Math.min(remainder + divisor, divisor - 1)}`); // under-counted rounds
  return shuffleArray([`${quotient} r ${remainder}`, ...distractors].slice(0, 4));
}
```

### 8.4 Session Seed Persistence

```javascript
const SESSION_KEY = 'intellia_g4_division_v1';

// On load: restore if within 24 hours
const savedSession = JSON.parse(localStorage.getItem(SESSION_KEY));
if (savedSession && Date.now() - savedSession.timestamp < 86400000) {
  // Restore state
}

// On state change: save progress
localStorage.setItem(SESSION_KEY, JSON.stringify({
  phase: state.phase,
  currentQuestion: state.currentQuestion,
  xp: state.xp,
  badges: state.badges,
  worldScores: state.worldScores,
  timestamp: Date.now(),
}));
```

═══════════════════════════════════════════════════════════════

## 9. GAMIFICATION IMPLEMENTATION

### 9.1 XP Calculation

```javascript
// utils/scoring.js
const XP_TABLE = {
  correctFirstTry: 10,
  correctSecondTry: 7,
  correctWithHint: 5,
};

export function calcXP(attemptNumber, hintsUsed, streak) {
  const base = attemptNumber === 1 ? 10 : hintsUsed > 0 ? 5 : 7;
  const streakBonus = streak >= 5 ? 5 : 0;
  return base + streakBonus;
}
```

### 9.2 Star Rating (per world / per 10 questions)

```javascript
export function calcStars(correct, total = 10) {
  if (correct >= 9) return 3;
  if (correct >= 7) return 2;
  if (correct >= 5) return 1;
  return 0;
}

// World unlock gate: must have ≥ 1 star (≥ 5/10 correct)
export function canUnlockWorld(worldScore) {
  return worldScore !== null && worldScore >= 5;
}
```

### 9.3 Badge Engine

```javascript
// utils/badgeEngine.js
export const BADGES = [
  {
    id: 'division_discoverer',
    label: '🏅 Division Discoverer',
    description: 'Complete Wonder & Story phases',
    condition: (s) => s.phaseComplete.wonder && s.phaseComplete.story,
  },
  {
    id: 'grouping_guru',
    label: '🥈 Grouping Guru',
    description: 'Complete all 3 simulation stations',
    condition: (s) => s.simStationsComplete.every(Boolean),
  },
  {
    id: 'remainder_master',
    label: '🥇 Remainder Master',
    description: 'Score 80%+ on Play phase',
    condition: (s) => {
      const totalCorrect = s.worldScores.reduce((sum, ws) => sum + (ws || 0), 0);
      return totalCorrect >= 80;
    },
  },
  {
    id: 'perfect_split',
    label: '💎 Perfect Split',
    description: 'Score 10/10 in any world',
    condition: (s) => s.worldScores.some(ws => ws === 10),
  },
  {
    id: 'streak_legend',
    label: '🔥 Streak Legend',
    description: 'Achieve a 10-answer streak',
    condition: (s) => s.maxStreak >= 10,
  },
  {
    id: 'full_journey',
    label: '🌟 Full Journey',
    description: 'Complete all 5 phases',
    condition: (s) => Object.values(s.phaseComplete).every(Boolean),
  },
];

export function checkBadges(state) {
  return BADGES
    .filter(b => !state.badges.includes(b.id) && b.condition(state))
    .map(b => b.id);
}
```

═══════════════════════════════════════════════════════════════

## 10. AUDIO IMPLEMENTATION (ElevenLabs Narration Pipeline)

This module reuses the pipeline defined in `audio_generation_pipeline.md`, adapted with this module's own narration script and question set.

### 10.1 Voice Profile & Settings

- **Voice Provider:** ElevenLabs
- **Voice Name:** Alice (Clear, Engaging Educator)
- **Voice ID:** `Xb7hH8MSUJpSbSDYk0k2`
- **Model:** `eleven_multilingual_v2`

| Style | Stability | Similarity Boost | Style | Speaker Boost |
|---|---|---|---|---|
| `celebration` | 0.12 | 0.45 | 0.75 | ✅ |
| `encouragement` | 0.16 | 0.50 | 0.65 | ✅ |
| `question` | 0.20 | 0.55 | 0.55 | ✅ |
| `emphasis` | 0.16 | 0.50 | 0.60 | ✅ |
| `thinking` | 0.24 | 0.60 | 0.35 | ✅ |
| `statement` / `instruction` | 0.20 | 0.55 | 0.50 | ✅ |

**Content Policy:** Audio is generated ONLY for paragraph text and questions. Titles, headings, and section labels are never narrated.

### 10.2 Pipeline Components

**A. Offline Generation (`scripts/generate_audio.js`)**
- Reads a `phrases` array containing every Wonder/Story/Reflect narration line and all 100 question texts for this lesson, each tagged with its `style`
- Applies per-style ElevenLabs voice settings (`stability`, `similarity_boost`, `style`, `use_speaker_boost`)
- Hits the ElevenLabs text-to-speech API using `.env.local` variable `VITE_ELEVENLABS_API_KEY`
- Saves `.mp3` files into `public/assets/audio/` with slugified filenames
- Auto-generates `src/utils/audioMap.js`
- Rate-limits at 500ms between API calls

**B. Audio Mapping (`src/utils/audioMap.js`)**
- Auto-generated dictionary: **Key** = exact narration/question text, **Value** = relative `.mp3` path
- Frontend performs exact-match lookup, bypassing dynamic generation when a static file exists

**C. Audio Cleanup (`scripts/clean_audio.js`)**
- Scans `public/assets/audio/`, deletes any `.mp3` not referenced in the active `audioMap`

**D. Audio Engine (`src/hooks/useAudio.js`)**
1. **Segment helpers:** `say()`, `ask()`, `cheer()`, `emphasize()`, `think()`, `celebrate()`, `instruct()` — build styled narration segments for each phase and question
2. **Cache check:** `getAudioUrl(text, style)` checks `audioMap[text]` first
3. **Dynamic request:** Falls back to `/api/elevenlabs` proxy (or direct ElevenLabs call) with per-style settings if not cached
4. **Queue management:** `narrate(segments)` plays sequentially via a `currentQueue` symbol to prevent overlap; `stopNarration()` halts playback immediately
5. **Preloading:** While segment `i` plays, `getAudioUrl` is preemptively called for segment `i+1`

**E. Narration Scripts (`src/utils/narration.js`)**
- Exports phase-specific functions: `introNarration()`, `wonderNarration()`, `getStoryNarration()`, `simulateSharingGridIntro()`, `simulateLongDivisionIntro()`, `simulateSentenceCheckIntro()`, `reflectQuestionNarration()`, and one narration segment per question in the bank
- Only paragraph/question text — never titles
- 1:1 strict parity with on-screen text

### 10.3 Workflow: Updating or Adding Narration

1. Add the new exact text + intended style to `phrases` in `scripts/generate_audio.js`:
   ```javascript
   { text: "23 stickers are shared equally into 4 groups. How many in each group, and how many are left over?", style: 'question' },
   ```
2. Run `node scripts/generate_audio.js` — generates the `.mp3` and updates `audioMap.js`
3. (Optional) Run `node scripts/clean_audio.js` to remove orphaned files
4. Implement the identical text string in the relevant `narration.js` phase function using the matching helper:
   ```javascript
   export function question_Q1_004() {
     return [
       ask("23 stickers are shared equally into 4 groups. How many in each group, and how many are left over?")
     ];
   }
   ```
5. Wire the component:
   ```javascript
   import { narrate, stopNarration } from '../hooks/useAudio';
   import { question_Q1_004 } from '../utils/narration';

   useEffect(() => {
     if (audioEnabled) narrate(question_Q1_004());
     return () => stopNarration();
   }, [audioEnabled]);
   ```

### 10.4 Sound Effects (Web Audio API — layered on top of narration)

```javascript
const playTone = (frequencies, durations) => {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  frequencies.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.3, ctx.currentTime + (durations[i - 1] || 0) / 1000);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + (durations[i] || 200) / 1000 + 0.5);
    osc.start(ctx.currentTime + (durations[i - 1] || 0) / 1000);
    osc.stop(ctx.currentTime + (durations[i] || 200) / 1000 + 0.5);
  });
};

const SOUND_EFFECTS = {
  correct: () => playTone([880, 1100], [150, 150]),
  wrong: () => playTone([220], [300]),
  badge: () => playTone([523, 659, 784, 1047], [100, 100, 100, 200]),
  streak: () => playTone([440, 880], [100, 200]),
  levelUp: () => playTone([523, 659, 784, 1047, 1319], [80, 80, 80, 80, 300]),
};
```

═══════════════════════════════════════════════════════════════

## 11. CSS ANIMATION KEYFRAMES (matching numberbound.vercel.app style)

```css
@keyframes bounceIn {
  0% { transform: scale(0.3); opacity: 0; }
  50% { transform: scale(1.05); opacity: 1; }
  70% { transform: scale(0.9); }
  100% { transform: scale(1); }
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-8px); }
  40% { transform: translateX(8px); }
  60% { transform: translateX(-6px); }
  80% { transform: translateX(6px); }
}

@keyframes floatUp {
  0% { transform: translateY(0) scale(1); opacity: 1; }
  100% { transform: translateY(-60px) scale(1.5); opacity: 0; }
}

@keyframes pulseGlow {
  0%, 100% { box-shadow: 0 0 0 0 rgba(74, 144, 217, 0.4); }
  50% { box-shadow: 0 0 0 12px rgba(74, 144, 217, 0); }
}

@keyframes celebrate {
  0% { transform: rotate(-5deg) scale(1); }
  25% { transform: rotate(5deg) scale(1.1); }
  50% { transform: rotate(-3deg) scale(1.05); }
  75% { transform: rotate(3deg) scale(1.1); }
  100% { transform: rotate(0deg) scale(1); }
}

@keyframes slideInUp {
  from { transform: translateY(30px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

@keyframes dashFill {
  from { stroke-dashoffset: 100; }
  to { stroke-dashoffset: 0; }
}
```

═══════════════════════════════════════════════════════════════

## 12. COMPONENT PROP CONTRACTS (Key Components)

| Component | Props | Returns |
|---|---|---|
| `LongDivisionDiagram` | `{ dividend, divisor, quotient, remainder, revealStep? }` | SVG element |
| `ArrayGroupingDiagram` | `{ rows, cols, leftover, emoji? }` | SVG element |
| `SharingBaskets` | `{ dividend, groups, dealt, onDeal }` | Draggable/tappable basket area |
| `NumberPad` | `{ max, value, onChange, onSubmit }` | 0–max button grid (min 44×44px per button) |
| `Mascot` | `{ mood: 'idle'\|'happy'\|'thinking'\|'celebrating' }` | SVG/img with CSS animation class |
| `QuestionRenderer` | `{ question: Question, onAnswer: (answer) => void }` | Type-specific question component |
| `FeedbackOverlay` | `{ isCorrect, explanation?, onContinue }` | Modal overlay with animation |
| `WorldMap` | `{ worldScores, currentWorld, onSelectWorld }` | Scrollable horizontal world list |

═══════════════════════════════════════════════════════════════

## 13. PERFORMANCE REQUIREMENTS

| Metric | Target |
|---|---|
| Initial load time | < 2 seconds |
| Time to first interaction | < 1 second |
| SVG animation frame rate | 60fps |
| Memory usage | < 60MB |
| Bundle size (gzipped) | < 600KB (excluding pre-generated audio assets) |
| Lighthouse Performance | ≥ 90 |
| Lighthouse Accessibility | ≥ 90 |

═══════════════════════════════════════════════════════════════

## 14. BROWSER & DEVICE SUPPORT

| Environment | Support Level |
|---|---|
| Chrome 110+ | Full |
| Safari 15+ (iPad) | Full |
| Firefox 110+ | Full |
| Edge 110+ | Full |
| Android Chrome | Full |
| iOS Safari 15+ | Full |
| IE 11 | Not supported |

**Primary Test Device:** iPad (768px, touch) — classroom context
**Secondary:** Desktop Chrome (1280px+)
**Tertiary:** iPhone (375px)

═══════════════════════════════════════════════════════════════

## 15. WORDPRESS EMBEDDING (Intellia SG)

**Option A — React CDN Bundle (preferred)**
```html
<!-- In WordPress Custom HTML block -->
<div id="g4-division-app"></div>
<script src="https://cdn.intelliasg.com/lessons/g4-division-remainder.js"></script>
```

**Option B — iframe Embed**
```html
<iframe
  src="https://lessons.intelliasg.com/grade4/division-with-remainder"
  width="100%"
  height="800px"
  frameborder="0"
  allow="autoplay"
  style="border-radius: 12px;"
></iframe>
```

- iframe dimensions: 100% width, 800px height (scrollable internally)
- The page must match the lesson page layout at intelliasg.com exactly

═══════════════════════════════════════════════════════════════

## 16. QUALITY ASSURANCE CHECKLIST

| Category | Test Case | Status |
|---|---|---|
| Questions | All 100 questions render without error | TBD |
| Questions | MCQ always includes correct answer | TBD |
| Questions | No duplicate options in any question | TBD |
| Questions | Randomisation produces unique order each session | TBD |
| Questions | Generated dividend/divisor always satisfy `remainder < divisor` | TBD |
| Simulations | Station A: sharing-grid dealing works (touch & mouse) | TBD |
| Simulations | Station B: long-division builder updates in real-time | TBD |
| Simulations | Station C: number pad submits, evaluates, and runs the check | TBD |
| Simulations | Long-division SVG renders correctly for 2–3 digit dividends | TBD |
| Phases | All 5 phases navigate end-to-end | TBD |
| Gamification | XP increments correctly (all 3 attempt types) | TBD |
| Gamification | Star rating correct (0,1,2,3 stars) | TBD |
| Gamification | All 6 badges unlock at correct conditions | TBD |
| Gamification | Streak counter resets on wrong answer | TBD |
| Gamification | World unlock gate (≥5/10 required) | TBD |
| Audio | Static `audioMap` lookup plays instantly for all pre-generated lines | TBD |
| Audio | Dynamic ElevenLabs fallback works for any uncached text | TBD |
| Audio | Correct per-style voice settings applied (see §10.1 table) | TBD |
| Audio | Titles/headings are never narrated | TBD |
| Audio | Sound effects trigger correctly alongside narration | TBD |
| Audio | Graceful fallback / muted state when audio disabled | TBD |
| Persistence | localStorage saves and restores within 24h | TBD |
| Persistence | "New Game" clears session and re-randomises | TBD |
| Responsive | Layout correct on 768px tablet | TBD |
| Responsive | Layout correct on 375px mobile | TBD |
| Responsive | Layout correct on 1280px desktop | TBD |
| Accessibility | All tap targets ≥ 44×44px | TBD |
| Accessibility | WCAG AA colour contrast on all text | TBD |
| Accessibility | Keyboard navigation functional | TBD |
| Performance | Load time < 2 seconds (Chrome DevTools) | TBD |
| Performance | Animations run at 60fps | TBD |

═══════════════════════════════════════════════════════════════

## 17. DEPLOYMENT PIPELINE

| Step | Action |
|---|---|
| 1 | `npm install` (Vite + React 18 + dependencies) |
| 2 | `node scripts/generate_audio.js` (pre-generate all ElevenLabs narration) |
| 3 | `node scripts/clean_audio.js` (remove orphaned audio files) |
| 4 | `npm run build` (Vite production bundle) |
| 5 | Upload `dist/` (including `public/assets/audio/`) to CDN or Vercel (preview deploy) |
| 6 | QA pass on preview URL (full checklist above) |
| 7 | Embed into WordPress via Option A or B (§15) |
| 8 | Final QA on intelliasg.com/courses/grade-4-math/lessons/division-with-remainder/ |
| 9 | Set lesson status = Live in LearnPress LMS |

═══════════════════════════════════════════════════════════════

**Document Version:** 1.0 | July 2026
**Product:** Intellia SG — Grade 4 Math, Lesson 4.1
**Reference Repo:** https://github.com/dsamyak/numberbound
**Reference UI:** https://numberbound.vercel.app/
**Technical Lead:** Intellia Engineering Team
**Curriculum Reference:** Singapore MOE Primary 4 Mathematics Syllabus, Section 4 — Division
**Audio Spec Source:** `audio_generation_pipeline.md` (Number Bonds Audio & Narration Pipeline)
