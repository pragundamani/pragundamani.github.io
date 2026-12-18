document.currentScript.puzzle = {
  "claim": "For each integer n ≥ 1, prove that the sum of the first n positive odd integers\ndivided by the sum of the next n equals 1/3.",
  "steps": [
    "For integers n ≥ 1, set A_{n} = ∑_{i=1}^{n} (2i−1)\nand B_{n} = ∑_{i=n+1}^{2n} (2i−1).\nLet P(n) assert A_{n} = n² and B_{n} = 3n².\nWe prove both formulas together by induction.",
    "A₁ = 1 = 1² and B₁ = 3 = 3·1².\nThus P(1) holds.",
    "Let k ≥ 1 be an arbitrary integer.\nAssume A_{k} = k² and B_{k} = 3k².\nWe must show A_{k+1} = (k+1)² and B_{k+1} = 3(k+1)².",
    "The first term of B_{k} moves to A_{k+1}.\nA_{k+1} = A_{k}+(2k+1) = k²+2k+1 = (k+1)².",
    "After losing 2k+1, the second block gains 4k+1 and 4k+3.\nB_{k+1} = B_{k}−(2k+1)+(4k+1)+(4k+3)\n= 3k²+6k+3 = 3(k+1)².\nThus P(k+1) holds.",
    "By induction, A_{n} = n² and B_{n} = 3n² for all integers n ≥ 1.\nSince 3n² > 0, A_{n}/B_{n} = n²/(3n²) = 1/3."
  ],
  "decoys": [
    "The next odd number after 2k−1 is 2k+3, so A_{k+1} = A_{k}+2k+3.",
    "The second block keeps its lower limit, so B_{k+1} = B_{k}+(4k+1)+(4k+3)."
  ],
  "hints": [
    "Name both blocks of odd numbers.",
    "Check both sums at the first index.",
    "State both hypotheses and both targets.",
    "Extend the first block by one odd number.",
    "Account for both boundaries of the second block.",
    "Use both formulas and justify division."
  ],
  "extras": [
    "Since k!(k+1) = (k+1)!, we get a_{k+1} = 2/(k+1)!.\nThus P(k+1) holds.",
    "√(k+1) < √k + 1/√(k+1)\n< S(k) + 1/√(k+1) = S(k+1).\nThus P(k+1) holds.",
    "Since s₁ = 2, we have s₂ = 2(2−1) + 1 = 3 = 1 + s₁.\n1/s₁ = 1/2 = (3−2)/(3−1).\nThus P(1) holds.",
    "7^{k+1}−2^{k+1} = 7·7^{k}−2·2^{k}\n= 7(7^{k}−2^{k}) + 5·2^{k}."
  ]
};
