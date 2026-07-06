/**
 * Gamification scoring logic for XP, Stars, and level gating.
 */

export const XP_TABLE = {
  correctFirstTry: 10,
  correctSecondTry: 7,
  correctWithHint: 5,
};

/**
 * Calculates XP earned for a question attempt.
 * @param {number} attemptNumber - 1 for first try, 2 for second try
 * @param {boolean} hintsUsed - whether the user clicked the hint
 * @param {number} streak - current consecutive correct answer streak
 */
export function calcXP(attemptNumber, hintsUsed, streak) {
  let base = XP_TABLE.correctFirstTry;
  if (hintsUsed) {
    base = XP_TABLE.correctWithHint;
  } else if (attemptNumber === 2) {
    base = XP_TABLE.correctSecondTry;
  }
  
  // Streak bonus: +5 XP for every 5 streak threshold
  const streakBonus = (streak > 0 && streak % 5 === 0) ? 5 : 0;
  return base + streakBonus;
}

/**
 * Calculates star rating (0-3) for a world score.
 * @param {number} correct - number of correct answers
 * @param {number} total - total questions in the world (usually 10)
 */
export function calcStars(correct, total = 10) {
  const percentage = (correct / total) * 100;
  if (percentage >= 90) return 3;
  if (percentage >= 70) return 2;
  if (percentage >= 50) return 1;
  return 0;
}

/**
 * Determines if the next world can be unlocked.
 * Unlocks if the previous world has >= 1 star (which means >= 5/10 correct).
 */
export function canUnlockWorld(worldScore) {
  return worldScore !== null && worldScore >= 5;
}
