import { shuffleArray } from './shuffle';

/**
 * Generates a procedural division problem with optional forced remainders.
 */
export function generateDivisionProblem({ divisorRange, quotientRange, forceRemainder }) {
  const divisor = randInt(divisorRange.min, divisorRange.max);
  const quotient = randInt(quotientRange.min, quotientRange.max);
  
  let remainder;
  if (divisor <= 1) {
    remainder = 0;
  } else if (forceRemainder) {
    remainder = randInt(1, divisor - 1);
  } else {
    remainder = randInt(0, divisor - 1);
  }
  
  const dividend = quotient * divisor + remainder;
  return { dividend, divisor, quotient, remainder };
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Generates MCQ distractor options for division questions.
 * Forms: "Q r R" or "Q" or "R".
 */
export function generateDistractors(quotient, remainder, divisor, format = 'standard') {
  const correctOption = format === 'quotientOnly' 
    ? String(quotient) 
    : format === 'remainderOnly' 
      ? String(remainder) 
      : `${quotient} r ${remainder}`;

  const distractors = new Set();
  
  if (format === 'standard') {
    // Standard division with remainder representation: Q r R
    distractors.add(`${quotient + 1} r ${remainder}`); // off-by-one quotient
    distractors.add(`${quotient} r ${remainder === 0 ? 1 : remainder - 1}`); // off-by-one remainder
    
    // under-counted rounds or swap error
    const underCountRemainder = remainder + divisor;
    distractors.add(`${quotient - 1} r ${underCountRemainder}`);
    distractors.add(`${remainder} r ${quotient}`); // swap
    
    // Add simple variation if set size is too small
    let offset = 1;
    while (distractors.size < 4) {
      distractors.add(`${Math.max(1, quotient + offset)} r ${Math.max(0, (remainder + offset) % divisor)}`);
      distractors.add(`${Math.max(1, quotient - offset)} r ${Math.max(0, (remainder - offset + divisor) % divisor)}`);
      offset++;
    }
  } else if (format === 'quotientOnly') {
    distractors.add(String(quotient + 1));
    distractors.add(String(Math.max(0, quotient - 1)));
    distractors.add(String(quotient + 2));
    distractors.add(String(remainder));
  } else if (format === 'remainderOnly') {
    distractors.add(String((remainder + 1) % divisor));
    distractors.add(String((remainder - 1 + divisor) % divisor));
    distractors.add(String((remainder + 2) % divisor));
    distractors.add(String(quotient));
  }

  // Filter out duplicate or matching correct option
  distractors.delete(correctOption);
  
  const selectedDistractors = Array.from(distractors).slice(0, 3);
  return shuffleArray([correctOption, ...selectedDistractors]);
}
