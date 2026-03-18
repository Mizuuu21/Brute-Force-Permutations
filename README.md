# Brute-Force-Permutations

Beginner-friendly JavaScript program that generates all permutations of a letter array using recursion and backtracking.

## Website Version

Open index.html in your browser to use the visual version.

This version is built with React (loaded from CDN) and the main UI logic is in app.jsx.

Features:
- Enter letters as ABC, A B C, or A, B, C
- Click Generate to list all permutations
- Shows total number of permutations
- Validates non-letter input and duplicate letters
- Shows source code for brute-force recursion + backtracking
- Explains step-by-step logic of how permutation generation runs

## Run

1. Make sure Node.js is installed.
2. Run:

	node permutations.js

You can also pass input from the command line:

- Separate letters:

	node permutations.js A B C

- One combined string:

	node permutations.js ABC

## Input Rules

- Use letters only (A-Z).
- Do not repeat letters (duplicates are rejected).
- If no input is provided, the program uses the default example: A, B, C.

## Example Input

["A", "B", "C"]

## Example Output

ABC
ACB
BAC
BCA
CAB
CBA
Total permutations: 6

You can change the input array in permutations.js to any number of letters.
If you pass letters in the command line, the program uses those letters instead.