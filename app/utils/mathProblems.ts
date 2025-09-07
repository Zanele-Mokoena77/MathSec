type Difficulty = 'easy' | 'medium' | 'hard';

/**
 * Generates a random integer between min and max (inclusive)
 */
function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Generates a math problem based on the specified difficulty
 */
export function generateMathProblem(difficulty: Difficulty) {
  let num1: number, num2: number, operation: string, answer: number;

  switch (difficulty) {
    case 'easy':
      // Addition and subtraction with small numbers
      num1 = getRandomInt(1, 10);
      num2 = getRandomInt(1, 10);
      if (Math.random() > 0.5) {
        operation = '+';
        answer = num1 + num2;
      } else {
        // Ensure subtraction doesn't result in negative numbers
        if (num1 < num2) [num1, num2] = [num2, num1];
        operation = '-';
        answer = num1 - num2;
      }
      break;

    case 'medium':
      // Addition, subtraction, and multiplication with medium numbers
      const op = getRandomInt(1, 3);
      if (op === 1) {
        // Addition with larger numbers
        num1 = getRandomInt(10, 50);
        num2 = getRandomInt(10, 50);
        operation = '+';
        answer = num1 + num2;
      } else if (op === 2) {
        // Subtraction with larger numbers
        num1 = getRandomInt(20, 100);
        num2 = getRandomInt(1, num1);
        operation = '-';
        answer = num1 - num2;
      } else {
        // Simple multiplication
        num1 = getRandomInt(2, 10);
        num2 = getRandomInt(2, 10);
        operation = '×';
        answer = num1 * num2;
      }
      break;

    case 'hard':
      // Addition, subtraction, multiplication, and division with larger numbers
      const hardOp = getRandomInt(1, 4);
      if (hardOp === 1) {
        // Addition with large numbers
        num1 = getRandomInt(50, 100);
        num2 = getRandomInt(50, 100);
        operation = '+';
        answer = num1 + num2;
      } else if (hardOp === 2) {
        // Subtraction with large numbers
        num1 = getRandomInt(50, 200);
        num2 = getRandomInt(25, num1);
        operation = '-';
        answer = num1 - num2;
      } else if (hardOp === 3) {
        // Multiplication with larger numbers
        num1 = getRandomInt(5, 20);
        num2 = getRandomInt(5, 12);
        operation = '×';
        answer = num1 * num2;
      } else {
        // Division with whole number results
        num2 = getRandomInt(2, 12);
        answer = getRandomInt(1, 10);
        num1 = num2 * answer; // Ensure clean division
        operation = '÷';
      }
      break;
  }

  return {
    question: `${num1} ${operation} ${num2} = ?`,
    answer,
  };
}