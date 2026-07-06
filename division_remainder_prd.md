# Product Requirements Document (PRD)
## Introduction to Division & Division with Remainder — Grade 4 Math
### Intellia SG | Singapore Primary Mathematics Curriculum (MOE)

═══════════════════════════════════════════════════════════════

## 1. EXECUTIVE SUMMARY

This document defines product requirements for the **"Introduction to Division & Division with Remainder"** interactive lesson module, delivered as **Lesson 4.1** within Intellia SG's **Grade 4 Math** program. The module targets **Singapore Primary 4 students aged 9–10** and teaches division as equal sharing/grouping, the connection between division and multiplication, the long-division algorithm, and how to interpret and calculate remainders — fully aligned with the **Singapore MOE Mathematics Framework** and the **Primary 4 syllabus (Section 4: Division)**.

The product is a standalone web page hosted at:

`https://intelliasg.com/courses/grade-4-math/lessons/division-with-remainder/`

It is built using **React (Vite + JSX, JavaScript/CSS)** and designed to **strictly mirror the visual and UX structure** established at **https://numberbound.vercel.app/** and the repository **https://github.com/dsamyak/numberbound**.

The module follows Intellia's 5-phase learner journey:

- **Phase 1 — WONDER** → curiosity hook
- **Phase 2 — STORY** → narrative-based concept introduction
- **Phase 3 — SIMULATE** → sandbox-style interactive simulation
- **Phase 4 — PLAY** → IntelliPlay™ gamified practice (100 randomised questions)
- **Phase 5 — REFLECT** → journal / LearnFlow AI prompt

═══════════════════════════════════════════════════════════════

## 2. PRODUCT VISION & GOALS

### Vision
To make division — and the idea of a "leftover" remainder — intuitive, visual, and memorable for 9–10 year old Singapore learners through animated simulations, equal-sharing scaffolding, and adaptive gamified challenge, all delivered in a consistent Intellia experience.

### Goals

| Goal | Metric |
|---|---|
| Learning Completion | ≥85% of students complete all 5 phases |
| Practice Engagement | ≥90% attempt at least 10 practice questions |
| Score Achievement | Average challenge score ≥75% on first attempt |
| Session Duration | Average engagement ≥16 minutes per session |
| Curriculum Alignment | 100% aligned to Singapore MOE Primary 4 (Section 4.1) |
| Phase Progression | ≥80% reach Play phase in a single session |
| Remainder Interpretation | ≥80% correctly interpret remainder in word-problem context |

═══════════════════════════════════════════════════════════════

## 3. TARGET USERS

### Primary: Grade 4 Students (Age 9–10)
- Comfortable with basic reading; benefit from visual models (arrays, bar models, long-division layout)
- Learn concretely first, then move to procedure (**C → P → A: Concrete–Pictorial–Abstract**)
- Building fluency with multiplication facts up to 10×10 — division should reinforce, not fight, this
- Singapore context: familiar with local names, hawker-centre/school-canteen scenarios, local currency (SGD)

### Secondary: Parents & Teachers
- Assign as classwork or homework
- Expect strict MOE curriculum alignment
- Monitor via completion indicators and score reports

═══════════════════════════════════════════════════════════════

## 4. CURRICULUM ALIGNMENT — Singapore MOE Primary 4

**Topic:** Introduction to Division & Division with Remainder (Lesson 4.1)
**Programme:** Intellia SG Grade 4 Math — Section 4: Division
**Preceding Section:** Section 3 — Multiplication (multiplication facts up to 9×9, multi-digit multiplication)
**Following Lesson:** 4.2 — Dividing 4-digit numbers by 1-digit numbers

**Source Textbooks Referenced (illustrative alignment):**
- *Shaping Maths / My Pals are Here! Primary 4A* — Chapter on Division
  - Division as equal sharing and equal grouping
  - Relating division to multiplication facts
  - Long division algorithm (short division method)
  - Division with remainder
  - Word problems involving division and remainder

**MOE Learning Objectives Covered:**
- **LO1:** Understand division as sharing into equal groups and as repeated subtraction
- **LO2:** Connect division facts to multiplication facts (fact families): `a × b = c → c ÷ a = b, c ÷ b = a`
- **LO3:** Divide 2- and 3-digit numbers by a 1-digit number using the short/long division algorithm
- **LO4:** Recognise that a division does not always divide exactly, and identify the **remainder**
- **LO5:** State a division result correctly as `dividend ÷ divisor = quotient remainder r` (e.g. `23 ÷ 4 = 5 r 3`)
- **LO6:** Verify a division-with-remainder answer using `quotient × divisor + remainder = dividend`
- **LO7:** Solve real-world word problems requiring **interpretation** of the remainder (round up, round down, or state as leftover)

**Singapore Syllabus Concepts (CPA Progression):**
- **Concrete** → physical objects shared into equal groups (simulated digitally: counters into baskets/plates)
- **Pictorial** → array models, bar models, place-value long-division layout
- **Abstract** → division number sentences and the standard long-division algorithm

**Number Ranges (phased):**
- **Phase A — Introduction to Division (foundation):** Dividend up to 100, divisor 1–10, no remainder (exact division only), grounded in multiplication facts
- **Phase B — Division with Remainder (extension):** Dividend up to 999 (2–3 digit), divisor 1–9 (single digit), remainder always less than the divisor
- **Stretch tier:** Dividend up to 4 digits ÷ 1-digit, bridging toward Lesson 4.2

═══════════════════════════════════════════════════════════════

## 5. THE 5-PHASE LEARNER JOURNEY (Intellia Model)

```
┌────────────────────────────────────────────────────────────┐
│  INTRO SCREEN → Progress Map (5-step visual tracker)        │
└────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│ PHASE 1 — WONDER (≈ 1–2 min)                                 │
│ Hook: "23 sweets. 4 friends. Can everyone get exactly the    │
│ same amount? What happens to the leftovers? 🍬"              │
│ Animated question, mystery basket animation, child "leans in"│
│ → Mascot appears, poses the mystery                          │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│ PHASE 2 — STORY (≈ 3–4 min)                                  │
│ Narrative: Farah has 23 sweets to share equally among 4      │
│ friends at recess. Visual story panels (illustrated, animated)│
│ Array/grouping model introduced visually                     │
│ → Groups filled one at a time; 3 sweets can't form a group   │
│ → "Leftover" reframed as the "remainder"                     │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│ PHASE 3 — SIMULATE (≈ 5–6 min)                                │
│ Sandbox: Interactive division & remainder lab                │
│ Station A: Equal-Sharing Grid (drag items into equal groups) │
│ Station B: Long Division Builder (fill each step of algorithm)│
│ Station C: Number Sentence & Verification (÷ = q r r check)  │
│ → Hypothesis becomes felt knowledge                           │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│ PHASE 4 — PLAY (≈ 6–8 min)                                    │
│ IntelliPlay™ Level: 100 randomised questions                 │
│ Shown in sets of 10 — "worlds" to unlock                     │
│ Stars, XP, badges, streak fire counter                       │
│ → Mastery is the cost of getting to the next world            │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│ PHASE 5 — REFLECT (≈ 1–2 min)                                 │
│ Journal prompt: "Explain what a remainder means, in your     │
│ own words!" Or: LearnFlow AI chat (type/speak your reasoning)│
│ → Lesson complete only here. Completion badge unlocked.       │
└─────────────────────────────────────────────────────────────┘
```

═══════════════════════════════════════════════════════════════

## 6. PHASE 3 — SIMULATION DESIGN (Detail)

### 6.1 Station A — Equal-Sharing Grid (Concrete)
**Visual:** A pile of colourful item tokens (up to 40) and a row of "group baskets" (2–10 baskets)
**Interaction:**
- Drag tokens one at a time into baskets, round-robin style (mirrors real sharing)
- OR tap "Deal One Round" to auto-distribute one token to every basket at once
- Tokens that cannot form a full new round collect in a highlighted "Leftover Tray"
**Display:** Live division sentence updates: `Dividend ÷ Baskets = Tokens per basket, remainder = tray count`
**Teaching:** Child discovers the remainder by dealing, not being told — "what's left over when everyone has an equal share?"

### 6.2 Station B — Long Division Builder (Pictorial → Abstract Bridge)
**Visual:** Step-by-step long-division scaffold (place-value columns: hundreds/tens/ones)
**Interaction:**
- Child estimates how many times the divisor fits into each place-value chunk (multiplication-fact recall, e.g. "How many 4s fit into 23? Think: 4 × 5 = 20")
- Drags/taps the digit into the quotient line
- App shows the "multiply and subtract" step automatically animated (subtract 20 from 23 → 3 remains)
- Continues until the remainder is smaller than the divisor
**Variants:**
- 2-digit ÷ 1-digit (no remainder) — bridges from Phase A
- 2-digit ÷ 1-digit (with remainder)
- 3-digit ÷ 1-digit (with remainder)
**Scaffolding:** A "multiplication fact strip" for the current divisor (e.g. the 4× table) is always visible as a helper

### 6.3 Station C — Number Sentence & Verification (Abstract)
**Visual:** Division sentence with blanks: `[23] ÷ [4] = [__] r [__]`
**Interaction:**
- Number pad (large tap-friendly buttons)
- After answering, app auto-runs the **check**: `quotient × divisor + remainder = dividend?` shown as an animated equation
- If the check fails, the app nudges the child back to Station B's scaffold
**Teaching Point:** Verification builds number sense and self-correction habits, matching MOE's emphasis on checking working

═══════════════════════════════════════════════════════════════

## 7. PHASE 4 — QUESTION BANK (100 Randomised Questions)

### 7.1 Question Types (10 types × 10 questions = 100)

| Type | Description | Example |
|---|---|---|
| Q1 | Equal-grouping visual — find quotient & remainder | 🍪×23 shared into 4 groups → how many each, how many left? |
| Q2 | Division sentence — fill blank(s) | 35 ÷ 6 = ___ r ___ |
| Q3 | Long division — complete the working | Show partial long-division layout; fill missing digit(s) |
| Q4 | Word problem — Singapore context | Kai packs 47 buns into boxes of 5. Full boxes? Buns left over? |
| Q5 | Fact family / multiplication link | 6 × 7 = 42 → complete: 42 ÷ 7 = ? and 42 ÷ 6 = ? |
| Q6 | True/False — is the division statement correct? | Is 29 ÷ 5 = 5 r 4 True or False? |
| Q7 | Verification — check the working | Is 6 × 4 + 3 = 27 the correct check for 27 ÷ 4? |
| Q8 | Interpret the remainder (real-world reasoning) | 50 students, vans hold 8. How many vans needed in total? |
| Q9 | No-remainder vs remainder sort | Which of these divisions has NO remainder: 36÷6, 37÷6, 40÷6? |
| Q10 | Reverse — find the dividend | ___ ÷ 5 = 8 r 2 (what is the dividend?) |

### 7.2 Question Distribution

| Type | Count | Difficulty Split (Easy / Medium / Hard) |
|---|---|---|
| Q1 | 10 | 5 / 3 / 2 |
| Q2 | 10 | 4 / 4 / 2 |
| Q3 | 10 | 3 / 4 / 3 |
| Q4 | 10 | 3 / 4 / 3 |
| Q5 | 10 | 4 / 4 / 2 |
| Q6 | 10 | 5 / 3 / 2 |
| Q7 | 10 | 4 / 4 / 2 |
| Q8 | 10 | 2 / 4 / 4 |
| Q9 | 10 | 5 / 3 / 2 |
| Q10 | 10 | 3 / 4 / 3 |
| **TOTAL** | **100** | **38 / 37 / 25** |

### 7.3 Number Ranges

- **Easy:** Dividend up to 50, divisor 2–5 (grounded in Phase A "no remainder" facts, plus first remainder introductions)
- **Medium:** Dividend up to 200, divisor 2–9
- **Hard:** Dividend up to 999 (2–3 digit), divisor 2–9, including stretch 4-digit ÷ 1-digit items that bridge to Lesson 4.2

### 7.4 Singapore Context Names Used in Word Problems
Wei Ming, Priya, Raju, Ahmad, Mei Ling, Farah, Kai, Aisha, Ryan, Xiu Ling

### 7.5 Question Randomisation Requirement
- All 100 questions are held in a structured question bank and **every session re-randomises**: which questions appear, their order, and (where applicable) numeric values are regenerated within the type's difficulty constraints, so no two attempts are identical (see TRD §8 for the generation engine).

═══════════════════════════════════════════════════════════════

## 8. GAMIFICATION DESIGN

### 8.1 Reward System
- **Stars (⭐):** Earned per 10-question set (1–3 stars based on score)
- **XP Points:** 10 XP correct first try | 7 XP second try | 5 XP with hint
- **Streak 🔥:** Fire counter for consecutive correct answers
- **Streak bonus:** +5 XP per correct answer when streak ≥ 5

### 8.2 Badges (Unlockable)
- 🏅 **"Division Discoverer"** — Complete Wonder + Story phases
- 🥈 **"Grouping Guru"** — Complete Simulate phase (all 3 stations)
- 🥇 **"Remainder Master"** — Score 80%+ on Play phase (Challenge)
- 💎 **"Perfect Split"** — 100% on any 10-question world
- 🔥 **"Streak Legend"** — Achieve a streak of 10+
- 🌟 **"Full Journey"** — Complete all 5 phases (lesson complete)

### 8.3 Feedback Mechanics
- ✅ **Correct:** Bounce animation + sound + "Perfectly shared! You found the remainder! 🎉"
- ❌ **Incorrect:** Gentle shake + "Let's re-check the grouping 🔢"
- **Hint 1:** Multiplication fact strip highlighted for the divisor
- **Hint 2:** Equal-sharing animation shows the dealing-out process visually
- After 2 fails: Answer revealed with animated long-division explanation
- No negative scoring — encouragement-first, always

### 8.4 World Map (IntelliPlay™ Level Progression)
| World | Theme | Questions | Range |
|---|---|---|---|
| 1 | "Bakery Basics" | 1–10 | Easy, dividend ≤ 50 |
| 2 | "Hawker Centre Hustle" | 11–20 | Easy, dividend ≤ 50 |
| 3 | "School Canteen Challenge" | 21–30 | Easy–Medium |
| 4 | "Sports Day Split" | 31–40 | Medium |
| 5 | "Toy Factory Trek" | 41–50 | Medium |
| 6 | "Library Book Sort" | 51–60 | Medium |
| 7 | "Farmers' Market Maze" | 61–70 | Medium–Hard |
| 8 | "MRT Carriage Count" | 71–80 | Hard |
| 9 | "National Day Parade Prep" | 81–90 | Hard |
| 10 | "Grand Division Palace" | 91–100 | Mixed, Hard |

Each world unlocks only when **≥6/10 correct** (1-star minimum). 3 stars required for a bonus "hidden challenge" in each world.

### 8.5 Mascot (LearnFlow AI Companion)
- **Character:** Friendly robot (matching Intellia branding — "LearnFlow")
- **Mood states:** idle | curious | happy | thinking | celebrating
- **Appears in:** Wonder hook, Story narration, Reflect phase
- **Reacts to:** Correct answer, badge unlock, streak milestone

═══════════════════════════════════════════════════════════════

## 9. UX & VISUAL DESIGN REQUIREMENTS

### 9.1 Visual Theme
- **Brand:** Intellia SG — Think. Explore. Become.
- **Colours:** Match numberbound.vercel.app exactly
  - Primary blue: consistent with existing lesson series
  - Accent gold/yellow for rewards
  - Soft coral for alerts/wrong answers
  - White card backgrounds, soft shadows
- **Typography:** Rounded, friendly — Nunito / Fredoka One
- **Illustrations:** Cartoon-style, child-friendly, Singapore context (hawker stalls, school canteen, MRT, National Day)
- **Phase cards:** Each of the 5 phases has a distinct colour band (matching the Intellia learner journey infographic)

### 9.2 Layout Structure (mirrors numberbound.vercel.app)
- **Top bar:** Intellia logo | Lesson title | Progress (5-dot tracker)
- **Main area:** Phase content (fills screen, responsive)
- **Bottom bar:** XP counter | Stars | Streak | Phase navigation
- **Sidebar:** Hidden on mobile, shown on tablet+ (phase map)

### 9.3 Accessibility
- Large tap targets (min 44×44px)
- WCAG AA colour contrast on all text
- Audio narration via the **ElevenLabs pre-generated narration pipeline** (see §10.4 / TRD §10)
- Keyboard navigable
- No mandatory time pressure (optional timer in challenge mode)

### 9.4 Responsive Design
- **Primary:** iPad / tablet (768px+)
- **Secondary:** Desktop browser (1024px+)
- **Tertiary:** Mobile (375px+) — stacked layout

═══════════════════════════════════════════════════════════════

## 10. CONTENT REQUIREMENTS

### 10.1 Simulation Visuals
- Equal-sharing grid: animated basket-and-token layout, supports up to 10 baskets / 40 tokens
- Long-division scaffold: SVG-rendered place-value columns with animated "bring down" and "subtract" steps
- Array/grouping model: clear rows × columns visual linking multiplication to division
- Number-line reference: optional visual aid showing repeated subtraction (division as "how many jumps")

### 10.2 Question Bank Coverage
- All 10 question types × 10 questions = 100 unique question templates
- Questions randomised per session (Fisher–Yates shuffle; see TRD §8)
- No two sessions present the same question order
- MCQ distractors are plausible (common remainder-calculation slips, e.g. off-by-one, forgetting the remainder, dividing digits incorrectly)

### 10.3 Word Problems — Singapore MOE Style
**Format:** *"[Name] has ___ [objects]. [He/She] shares/packs/arranges them into groups of ___. How many [full groups / items each] are there, and how many are left over?"*
- **Objects:** buns, sweets, pencils, storybooks, medals, stickers, balloons, erasers
- **Names:** Singapore-context (see §7.4)
- **Contexts:** school canteen, hawker centre, sports day, National Day parade, MRT carriages, library
- Includes **remainder-interpretation** variants requiring the student to round the quotient up or down based on context (e.g. "how many vans are needed" requires rounding up)

### 10.4 Audio (ElevenLabs Narration Pipeline)
The narration system for this module reuses the **hybrid ElevenLabs audio pipeline** documented in `audio_generation_pipeline.md`:
- **Voice:** Alice (Clear, Engaging Educator), Voice ID `Xb7hH8MSUJpSbSDYk0k2`, model `eleven_multilingual_v2`
- **Pre-generation:** All Wonder/Story/Simulate/Reflect narration lines and all 100 question texts are pre-generated offline into static `.mp3` assets via `scripts/generate_audio.js`, mapped in `src/utils/audioMap.js`
- **Dynamic fallback:** Any text not found in `audioMap` is requested live from the ElevenLabs API
- **Styles applied per line:** `celebration`, `encouragement`, `question`, `emphasis`, `thinking`, `statement`/`instruction` — each with its own stability/similarity/style/speaker-boost settings (see TRD §10 for the full table)
- **Content policy:** Only paragraph text and questions are narrated — titles, headings, and section labels are **never** narrated
- Background celebratory sound effects (tones) accompany correct answers, badge unlocks, and streaks, layered on top of the spoken narration

═══════════════════════════════════════════════════════════════

## 11. TECHNICAL PLATFORM SUMMARY

- **Framework:** React 18 (Vite + JSX), single-page, single-file deployable
- **Repo mirror:** Structure matches https://github.com/dsamyak/numberbound
- **Hosting:** Embedded in Intellia SG WordPress at the lesson URL via iframe or React CDN bundle
- **Browser:** Chrome, Safari, Edge (latest 2 major versions)
- **Auth:** None required — guest learner access
- **State:** localStorage (session resume within 24 hours)
- **Audio:** ElevenLabs pre-generated `.mp3` assets + live-fallback proxy (see TRD §10)
- **Analytics:** Question attempt tracking (future phase v2)

(Full technical architecture is specified in the companion **Technical Requirements Document — Introduction to Division & Division with Remainder**.)

═══════════════════════════════════════════════════════════════

## 12. SUCCESS CRITERIA (v1.0)

| Criterion | Target |
|---|---|
| All 100 questions randomised correctly | ✅ Required |
| All 3 simulation stations functional | ✅ Required |
| All 5 phases navigable end-to-end | ✅ Required |
| Gamification (XP, stars, badges) working | ✅ Required |
| World map progression logic correct | ✅ Required |
| Mobile/tablet responsive | ✅ Required |
| Singapore MOE syllabus 100% covered (division & remainder) | ✅ Required |
| Load time < 3 seconds | ✅ Required |
| WCAG AA accessible | ✅ Required |
| Matches numberbound.vercel.app UI/UX | ✅ Required |
| ElevenLabs narration plays for every paragraph/question, per audio_generation_pipeline.md | ✅ Required |

═══════════════════════════════════════════════════════════════

## 13. OUT OF SCOPE (v1.0)

- Teacher dashboard / backend analytics
- Student login / account system
- Multiplayer or class competition features
- Parent progress emails
- Print worksheet generation
- Lesson 4.2 (Dividing 4-digit numbers by 1-digit) — separate module, only lightly bridged to as a "stretch tier"
- Division by 2-digit divisors (out of Grade 4 Section 4 scope)

═══════════════════════════════════════════════════════════════

**Document Version:** 1.0 | July 2026
**Product:** Intellia SG — Grade 4 Math, Lesson 4.1
**Curriculum:** Singapore MOE Primary 4 Mathematics
**Reference UI:** https://numberbound.vercel.app/
**Reference Repo:** https://github.com/dsamyak/numberbound
**Parent Page:** https://intelliasg.com/courses/grade-4-math/
**Audio Spec Source:** `audio_generation_pipeline.md` (Number Bonds Audio & Narration Pipeline)
