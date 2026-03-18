const { useEffect, useState } = React;

const BRUTE_FORCE_SOURCE = `function generatePermutations(letters) {
  const results = [];

  function backtrack(current, used) {
    // If we used all letters, save one full permutation.
    if (current.length === letters.length) {
      results.push(current.join(""));
      return;
    }

    // Try every letter in this position.
    for (let i = 0; i < letters.length; i++) {
      if (used[i]) continue;

      used[i] = true;
      current.push(letters[i]);

      // Recurse to build the next position.
      backtrack(current, used);

      // Backtrack so we can try a different letter.
      current.pop();
      used[i] = false;
    }
  }

  backtrack([], new Array(letters.length).fill(false));
  return results;
}`;

// Parse text input into an array of letters.
// Supports input like: "ABC" or "A B C" or "A, B, C"
function parseInput(rawText) {
  const trimmed = rawText.trim();

  if (trimmed === "") {
    return [];
  }

  // If user typed separators, split by spaces or commas.
  if (trimmed.includes(" ") || trimmed.includes(",")) {
    return trimmed
      .split(/[\s,]+/)
      .filter(Boolean)
      .map((item) => item.trim());
  }

  // Otherwise treat as one string and split into characters.
  return trimmed.split("");
}

// Validate the letter array.
function validateLetters(letters) {
  if (letters.length === 0) {
    throw new Error("Please enter at least one letter.");
  }

  for (const letter of letters) {
    if (!/^[A-Za-z]$/.test(letter)) {
      throw new Error("Use letters only (A-Z), one character per item.");
    }
  }

  const normalized = letters.map((letter) => letter.toUpperCase());
  const unique = new Set(normalized);

  if (unique.size !== normalized.length) {
    throw new Error("Duplicate letters are not allowed.");
  }
}

// Generate all permutations using recursion + backtracking.
function generatePermutations(letters) {
  const results = [];

  function backtrack(current, used) {
    if (current.length === letters.length) {
      results.push(current.join(""));
      return;
    }

    for (let i = 0; i < letters.length; i++) {
      if (used[i]) {
        continue;
      }

      used[i] = true;
      current.push(letters[i]);

      backtrack(current, used);

      current.pop();
      used[i] = false;
    }
  }

  backtrack([], new Array(letters.length).fill(false));
  return results;
}

function App() {
  const [inputValue, setInputValue] = useState("ABC");
  const [errorMessage, setErrorMessage] = useState("");
  const [permutations, setPermutations] = useState([]);

  useEffect(() => {
    // Show default example output on first render.
    try {
      const letters = parseInput("ABC");
      validateLetters(letters);
      setPermutations(generatePermutations(letters));
    } catch (error) {
      setErrorMessage(error.message);
    }
  }, []);

  function handleGenerate() {
    setErrorMessage("");

    try {
      const letters = parseInput(inputValue);
      validateLetters(letters);
      const allPermutations = generatePermutations(letters);
      setPermutations(allPermutations);
    } catch (error) {
      setPermutations([]);
      setErrorMessage(error.message);
    }
  }

  function handleClear() {
    setInputValue("");
    setErrorMessage("");
    setPermutations([]);
  }

  function handleKeyDown(event) {
    if (event.key === "Enter") {
      handleGenerate();
    }
  }

  return (
    <main className="page">
      <section className="card">
        <h1>Brute-Force Permutations</h1>
        <p className="subtitle">
          Enter letters (like <strong>ABC</strong> or <strong>A B C</strong>) and generate all
          permutations using recursion + backtracking.
        </p>

        <label htmlFor="lettersInput">Letters</label>
        <input
          id="lettersInput"
          type="text"
          placeholder="Example: ABC"
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
          onKeyDown={handleKeyDown}
        />

        <div className="actions">
          <button type="button" onClick={handleGenerate}>Generate</button>
          <button type="button" className="secondary" onClick={handleClear}>Clear</button>
        </div>

        <p className="message" aria-live="polite">{errorMessage}</p>

        <section className="results">
          <h2>Permutations</h2>
          <pre className="output">{permutations.join("\n")}</pre>
          <p className="count">Total permutations: {permutations.length}</p>
        </section>

        <section className="learn">
          <h2>Source Code</h2>
          <p className="learn-text">
            This is the core recursion + backtracking function used to generate every possible
            order of letters.
          </p>
          <pre className="code-block">{BRUTE_FORCE_SOURCE}</pre>
        </section>
      </section>
    </main>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
