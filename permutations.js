// Brute-force permutation generator using recursion + backtracking.
// Beginner-friendly version with step-by-step comments.

/**
 * Generate and print all permutations of an array of letters.
 *
 * @param {string[]} letters - Input array, for example: ['A', 'B', 'C']
 * @returns {number} total number of permutations found
 */
function printAllPermutations(letters) {
  // This array will store each permutation as a string (example: "ABC").
  const results = [];

  /**
   * Recursive helper function.
   *
   * @param {string[]} current - The current partial permutation being built.
   * @param {boolean[]} used - Keeps track of which letters are already used.
   */
  function backtrack(current, used) {
    // Base case:
    // If current length equals input length, we built one full permutation.
    if (current.length === letters.length) {
      const permutation = current.join("");
      results.push(permutation);
      console.log(permutation);
      return;
    }

    // Try each letter one by one.
    for (let i = 0; i < letters.length; i++) {
      // If this letter is already used in current path, skip it.
      if (used[i]) {
        continue;
      }

      // Choose: add this letter to the current permutation path.
      used[i] = true;
      current.push(letters[i]);

      // Explore: continue building the permutation recursively.
      backtrack(current, used);

      // Un-choose (backtrack): remove the letter and mark it unused.
      // This lets us try a different letter in this position.
      current.pop();
      used[i] = false;
    }
  }

  // Edge case: empty input should still have 1 permutation (the empty string).
  if (letters.length === 0) {
    console.log("(empty permutation)");
    console.log("Total permutations: 1");
    return 1;
  }

  // Start recursion with an empty path and all letters marked as unused.
  backtrack([], new Array(letters.length).fill(false));

  // Print and return the total count.
  console.log("Total permutations:", results.length);
  return results.length;
}

// Convert command-line input into a letter array.
// Example command: node permutations.js A B C
// Another example: node permutations.js ABC
function getLettersFromCommandLine() {
  const args = process.argv.slice(2);

  // If no arguments are provided, use a beginner-friendly default example.
  if (args.length === 0) {
    return ["A", "B", "C"];
  }

  // If user gives one argument (like "ABC"), split it into letters.
  if (args.length === 1) {
    return args[0].split("");
  }

  // If user gives multiple arguments (like A B C), use them as letters.
  return args;
}

/**
 * Validate the input letter array.
 * Rules:
 * 1) Every item must be a single English letter (A-Z or a-z)
 * 2) Letters must be unique (no duplicates)
 *
 * @param {string[]} letters
 */
function validateLetters(letters) {
  // Check that each item is exactly one letter.
  for (const letter of letters) {
    if (!/^[A-Za-z]$/.test(letter)) {
      throw new Error(
        'Invalid input: use letters only (A-Z), one character per item. Example: A B C or ABC'
      );
    }
  }

  // Check duplicates, case-insensitive (A and a are considered the same letter).
  const normalized = letters.map((letter) => letter.toUpperCase());
  const unique = new Set(normalized);
  if (unique.size !== normalized.length) {
    throw new Error("Invalid input: duplicate letters are not allowed.");
  }
}

const letters = getLettersFromCommandLine();

try {
  validateLetters(letters);

  console.log("Input letters:", letters);
  printAllPermutations(letters);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}

// Bonus: this function is reusable for any number of letters.
// You can call printAllPermutations(["D", "E", "F", "G"]) anywhere.

module.exports = { printAllPermutations };
