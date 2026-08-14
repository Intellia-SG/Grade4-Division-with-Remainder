import { say, ask, cheer, emphasize, think, instruct } from './audio';

export function introNarration() {
  return [
    say("Welcome! Today, we are going to explore the exciting world of Division and Division with Remainder."),
    instruct("Let's join our mascot companion on a 5-phase journey of math discovery!")
  ];
}

export function wonderNarration(question, subtext) {
  return [
    think("Hmm... I wonder..."),
    ask(question),
    say(subtext)
  ];
}

export function wonderDiscoverNarration() {
  return [
    cheer("Fantastic! Let's discover how sharing works when we have leftovers!")
  ];
}

// Slides text matching Fara's sweets division
export const STORY_SLIDES_TEXTS = [
  {
    title: "Fara's Recess Sweets",
    text: "**Fara** has a bag of **23 colorful sweets**. She wants to share them **equally** with her **4 friends** during recess. Can she share them so everyone gets exactly the same amount?",
    highlight: "Can we share 23 sweets equally among 4 friends?",
    mascotText: "Sharing equally is the key to division! 🍬"
  },
  {
    title: "Dealing the Sweets",
    text: "**Fara** starts giving out sweets to her friends one by one. She deals a round, then another. Each of her **4 friends** receives **5 sweets** in total. That's a total of **20 sweets shared**!",
    highlight: "4 friends × 5 sweets each = 20 sweets shared",
    mascotText: "That's multiplication: 4 times 5 is 20! 🍽️"
  },
  {
    title: "The Leftovers",
    text: "**Fara** looks in her bag. There are only **3 sweets left**! But she has **4 friends**. She cannot give one sweet to everyone because there are not enough. These 3 sweets are **leftovers**.",
    highlight: "3 sweets left over, cannot make another equal round",
    mascotText: "We can't share these fairly without cutting them! 🔍"
  },
  {
    title: "Reframing as Remainder",
    text: "In mathematics, when we share items equally and have leftovers that cannot complete another round, we call them the **remainder**! **Fara** shared **23 sweets** among **4 friends**, giving each friend **5 sweets**, with a **remainder of 3**.",
    highlight: "23 ÷ 4 = 5 remainder 3",
    mascotText: "The leftover is called the remainder! ➗"
  },
  {
    title: "Checking Our Math",
    text: "We can check our division using **multiplication and addition**! Four friends times five sweets each is **20 sweets**. Add the **3 leftover sweets**, and we get **23**! It matches perfectly!",
    highlight: "(5 × 4) + 3 = 23",
    mascotText: "Checking our work makes us super mathematicians! 🚀"
  },
  {
    title: "Let's Sandbox!",
    text: "Now it's your turn to practice! We will explore **sharing objects**, building **formal long division**, and writing **division sentences**. Let's go practice in the sandbox!",
    highlight: "Equal groups with remainders — let's simulate!",
    mascotText: "Ready when you are! Let's explore! ✨"
  }
];

export function getStoryNarration(slideIndex) {
  const slide = STORY_SLIDES_TEXTS[slideIndex];
  if (!slide) return [];
  const cleanText = slide.text.replace(/\*\*/g, '');
  return [
    say(cleanText),
    emphasize(slide.highlight),
    say(slide.mascotText)
  ];
}

export function simulateSharingGridIntro() {
  return [
    instruct("Welcome to the Equal Sharing Grid. Drag the sweets into the plates to share them equally. Or tap Deal One Round to see how they distribute! Look at what is left in the leftover tray.")
  ];
}

export function simulateLongDivisionIntro() {
  return [
    instruct("Welcome to the Long Division Builder. Let's learn the formal steps! Place the quotient digits above the bar, multiply by the divisor, and subtract to find the remainder.")
  ];
}

export function simulateSentenceCheckIntro() {
  return [
    instruct("Welcome to the Sentence Check Station. Solve the division sentence and check if quotient times divisor plus remainder equals the dividend!")
  ];
}

export function reflectQuestionNarration(index) {
  const reflects = [
    "In your own words, what does a remainder mean in division?",
    "How confident do you feel dividing numbers with remainders?",
    "Congratulations! You've earned your Certificate of Achievement! Tap Finish to save your progress."
  ];
  return [ask(reflects[index] || "")];
}

export function questionNarration(questionObj) {
  return [
    ask(questionObj.questionText),
    say("Which option is correct?")
  ];
}
