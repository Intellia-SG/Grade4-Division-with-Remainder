import { generateDivisionProblem, generateDistractors } from './divisionEngine';
import { shuffleArray } from './shuffle';

// Emojis for Singapore MOE items
const EMOJIS = ['🍬', '🥟', '🧁', '⭐', '🎈', '🍎', '🚗', '✏️', '📖', '⚽'];
const CHARACTERS = ['Wei Ming', 'Wei Ming', 'Priya', 'Raju', 'Wei Ming', 'Kai', 'Aisha', 'John', 'Wei Ming', 'Dev'];
const OBJECTS = ['sweets', 'buns', 'cupcakes', 'stickers', 'balloons', 'apples', 'toy cars', 'pencils', 'books', 'erasers'];

/**
 * Procedurally generates 100 questions for the game:
 * 10 worlds, each containing 10 questions (1 of each type).
 */
export function generateQuestionBank() {
  const bank = [];
  
  // Question types
  const types = [
    'grouping_visual',      // Q1
    'fill_blank',           // Q2
    'long_division_step',   // Q3
    'word_problem',         // Q4
    'fact_family',          // Q5
    'true_false',           // Q6
    'verification',         // Q7
    'interpret_remainder',  // Q8
    'sort_remainder',       // Q9
    'find_dividend'         // Q10
  ];

  // For each of the 10 worlds
  for (let world = 0; world < 10; world++) {
    // Generate one question of each type for this world
    types.forEach((type, index) => {
      const id = `${type}_W${world}_Q${index}`;
      const characterName = CHARACTERS[(world + index) % CHARACTERS.length];
      const objectName = OBJECTS[(world + index) % OBJECTS.length];
      const itemEmoji = EMOJIS[(world + index) % EMOJIS.length];

      // Define difficulties / sizes based on world number
      // World 0-2: easy divisors (2, 3, 4, 5), easy quotients (2-9)
      // World 3-6: medium divisors (4, 5, 6, 7), quotients (5-15)
      // World 7-9: harder divisors (6, 7, 8, 9), quotients (10-25)
      let divisorRange = { min: 3, max: 5 };
      let quotientRange = { min: 3, max: 9 };
      if (world >= 3 && world <= 6) {
        divisorRange = { min: 4, max: 7 };
        quotientRange = { min: 6, max: 15 };
      } else if (world >= 7) {
        divisorRange = { min: 6, max: 9 };
        quotientRange = { min: 10, max: 20 };
      }

      // We force remainder for most questions, except a few true_false/sort items
      const forceRemainder = type !== 'true_false' && type !== 'sort_remainder';
      const prob = generateDivisionProblem({ divisorRange, quotientRange, forceRemainder });
      const { dividend, divisor, quotient, remainder } = prob;

      let questionText = '';
      let options = [];
      let correctAnswer = '';
      let hint1 = '';
      let hint2 = '';
      let explanation = '';
      let visual = 'wordProblem';
      let requiresRoundUp = false;

      switch (type) {
        case 'grouping_visual':
          questionText = `Share ${dividend} ${objectName} equally into ${divisor} groups. How many in each group, and how many are left over?`;
          options = generateDistractors(quotient, remainder, divisor);
          correctAnswer = `${quotient} r ${remainder}`;
          hint1 = `Think about the ${divisor} times table. What is ${divisor} × ${quotient}?`;
          hint2 = `If you share them one by one, each group gets ${quotient}. Look at what is left in the tray.`;
          explanation = `${dividend} shared into ${divisor} groups gives ${quotient} in each group, with ${remainder} left over. Equation: ${dividend} ÷ ${divisor} = ${quotient} remainder ${remainder}.`;
          visual = 'grouping';
          break;

        case 'fill_blank':
          questionText = `Solve the division equation: ${dividend} ÷ ${divisor} = ___ r ___`;
          options = generateDistractors(quotient, remainder, divisor);
          correctAnswer = `${quotient} r ${remainder}`;
          hint1 = `Find how many times ${divisor} fits into ${dividend}.`;
          hint2 = `Check the multiplication: ${divisor} × ${quotient} = ${divisor * quotient}. Subtract this from ${dividend} to get the remainder.`;
          explanation = `${dividend} ÷ ${divisor} = ${quotient} r ${remainder} because ${divisor} × ${quotient} = ${divisor * quotient}, and ${dividend} - ${divisor * quotient} = ${remainder}.`;
          visual = 'sentence';
          break;

        case 'long_division_step':
          // Ask for the product step or subtraction step
          const productVal = divisor * quotient;
          questionText = `In the long division working for ${dividend} ÷ ${divisor}, what number do we write below ${dividend} after placing ${quotient} in the quotient?`;
          options = shuffleArray([productVal, productVal + 1, productVal - divisor, productVal - 1]);
          correctAnswer = productVal;
          hint1 = `Multiply the divisor (${divisor}) by the quotient (${quotient}).`;
          hint2 = `We write the product of ${divisor} × ${quotient} below the dividend to subtract it.`;
          explanation = `We multiply ${divisor} × ${quotient} = ${productVal} and write it below the dividend ${dividend} to find the remainder.`;
          visual = 'longDivision';
          break;

        case 'word_problem':
          questionText = `${characterName} has ${dividend} ${objectName}. She puts them into packets of ${divisor}. How many full packets can she make, and how many are left over?`;
          options = generateDistractors(quotient, remainder, divisor);
          correctAnswer = `${quotient} r ${remainder}`;
          hint1 = `We are grouping by ${divisor}. How many groups of ${divisor} can we get from ${dividend}?`;
          hint2 = `Multiply: ${divisor} × ${quotient} = ${divisor * quotient}. What is the leftover?`;
          explanation = `${dividend} ÷ ${divisor} = ${quotient} remainder ${remainder}. ${characterName} can make ${quotient} full packets and has ${remainder} ${objectName} left over.`;
          visual = 'wordProblem';
          break;

        case 'fact_family':
          questionText = `If we know that ${divisor} × ${quotient} = ${divisor * quotient}, and ${dividend} - ${divisor * quotient} = ${remainder}, what is the result of ${dividend} ÷ ${divisor}?`;
          options = generateDistractors(quotient, remainder, divisor);
          correctAnswer = `${quotient} r ${remainder}`;
          hint1 = `The multiplication fact ${divisor} × ${quotient} = ${divisor * quotient} tells us the quotient is ${quotient}.`;
          hint2 = `The subtraction tells us how much is left over (the remainder).`;
          explanation = `Since ${divisor} × ${quotient} = ${divisor * quotient} fits into ${dividend} with ${remainder} left over, then ${dividend} ÷ ${divisor} = ${quotient} r ${remainder}.`;
          visual = 'sentence';
          break;

        case 'true_false':
          // 50% chance of being true
          const isTrue = Math.random() < 0.5;
          if (isTrue) {
            questionText = `True or False: ${dividend} ÷ ${divisor} = ${quotient} r ${remainder}`;
            correctAnswer = 'True';
          } else {
            const wrongQuotient = quotient + (Math.random() < 0.5 ? 1 : -1);
            const wrongRemainder = Math.max(0, remainder + (Math.random() < 0.5 ? 1 : -1));
            questionText = `True or False: ${dividend} ÷ ${divisor} = ${wrongQuotient} r ${wrongRemainder}`;
            correctAnswer = 'False';
          }
          options = ['True', 'False'];
          hint1 = `Calculate ${divisor} × the quotient. Then add the remainder.`;
          hint2 = `Does that calculation equal the dividend (${dividend})?`;
          explanation = isTrue 
            ? `It is True because ${divisor} × ${quotient} + ${remainder} = ${dividend}.` 
            : `It is False. The correct answer is ${quotient} r ${remainder} because ${divisor} × ${quotient} + ${remainder} = ${dividend}.`;
          visual = 'trueFalse';
          break;

        case 'verification':
          questionText = `To check if ${dividend} ÷ ${divisor} = ${quotient} r ${remainder} is correct, we calculate: (${quotient} × ${divisor}) + [ ? ] = ${dividend}. What number goes in the [ ? ]?`;
          options = shuffleArray([remainder, divisor, quotient, dividend]);
          correctAnswer = remainder;
          hint1 = `To verify division, we calculate: (Quotient × Divisor) + Remainder = Dividend.`;
          hint2 = `The missing number is the remainder! Look at the equation.`;
          explanation = `The verification equation is (Quotient × Divisor) + Remainder = Dividend. Here, (${quotient} × ${divisor}) + ${remainder} = ${dividend}. The missing number is ${remainder}.`;
          visual = 'sentence';
          break;

        case 'interpret_remainder':
          // Two styles: Round up (needs +1 van/box) or Round down (discard leftovers)
          const isRoundUp = Math.random() < 0.5;
          if (isRoundUp) {
            requiresRoundUp = true;
            questionText = `${characterName} wants to pack ${dividend} ${objectName} into boxes. Each box holds ${divisor}. How many boxes are needed so that ALL ${objectName} are packed?`;
            correctAnswer = quotient + (remainder > 0 ? 1 : 0);
            options = shuffleArray([correctAnswer, quotient, quotient - 1, remainder]);
            hint1 = `${dividend} ÷ ${divisor} = ${quotient} r ${remainder}. We get ${quotient} full boxes. But what about the leftover ${remainder} ${objectName}?`;
            hint2 = `Since every item must be packed, we need 1 more box to hold the remaining ${remainder} ${objectName}.`;
            explanation = `${dividend} ÷ ${divisor} = ${quotient} r ${remainder}. Since ${remainder} items are left over, we need one more box: ${quotient} + 1 = ${correctAnswer} boxes total.`;
          } else {
            requiresRoundUp = false;
            questionText = `${characterName} has $${dividend}. Each ${objectName.slice(0, -1)} costs $${divisor}. What is the maximum number of ${objectName} he can buy?`;
            correctAnswer = quotient;
            options = shuffleArray([quotient, quotient + 1, remainder, quotient - 1]);
            hint1 = `${dividend} ÷ ${divisor} = ${quotient} r ${remainder}. He can afford ${quotient} items.`;
            hint2 = `He has $${remainder} left over. Is $${remainder} enough to buy another ${objectName.slice(0, -1)}? (Hint: No, because it costs $${divisor}).`;
            explanation = `${dividend} ÷ ${divisor} = ${quotient} r ${remainder}. He has enough money for ${quotient} items. The leftover $${remainder} is not enough for another one.`;
          }
          visual = 'wordProblem';
          break;

        case 'sort_remainder':
          // Sort question: does this problem have a remainder or not?
          const hasRem = remainder > 0;
          questionText = `Does the equation ${dividend} ÷ ${divisor} have a remainder?`;
          options = ['Yes (Has Remainder)', 'No (No Remainder)'];
          correctAnswer = hasRem ? 'Yes (Has Remainder)' : 'No (No Remainder)';
          hint1 = `Divide ${dividend} by ${divisor}. Is there any leftover?`;
          hint2 = `Is ${dividend} a multiple of ${divisor}? check if it is in the ${divisor} times table.`;
          explanation = hasRem 
            ? `${dividend} ÷ ${divisor} = ${quotient} r ${remainder}, so it has a remainder of ${remainder}.` 
            : `${dividend} ÷ ${divisor} = ${quotient} exactly (remainder is 0), so it has no remainder.`;
          visual = 'sort';
          break;

        case 'find_dividend':
          questionText = `A number divided by ${divisor} gives a quotient of ${quotient} and a remainder of ${remainder}. What is the number?`;
          options = shuffleArray([dividend, dividend + 1, dividend - 1, dividend + divisor]);
          correctAnswer = dividend;
          hint1 = `Use the check formula: Dividend = (Quotient × Divisor) + Remainder.`;
          hint2 = `Multiply ${quotient} by ${divisor}, then add ${remainder}.`;
          explanation = `To find the starting number (dividend), we multiply the quotient by the divisor and add the remainder: (${quotient} × ${divisor}) + ${remainder} = ${dividend}.`;
          visual = 'sentence';
          break;
      }

      bank.push({
        id,
        type,
        world,
        difficulty: world < 3 ? 1 : world < 7 ? 2 : 3,
        dividend,
        divisor,
        quotient,
        remainder,
        questionText,
        options,
        correctAnswer,
        hint1,
        hint2,
        explanation,
        visual,
        itemEmoji,
        characterName,
        objectName,
        requiresRoundUp
      });
    });
  }

  return bank;
}

/**
 * Gets the questions for a specific world.
 * Each world has exactly 10 questions.
 */
export function getWorldQuestions(bank, worldId) {
  return bank.filter(q => q.world === worldId);
}
