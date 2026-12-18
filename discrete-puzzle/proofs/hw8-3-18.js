document.currentScript.puzzle = {
  "claim": "Prove by mathematical induction for every integer n ≥ 2:\n∏_{i=2}^{n} (1−1/i) = 1/n.",
  "steps": [
    "For integers n ≥ 2, let P(n) assert ∏_{i=2}^{n} (1−1/i) = 1/n.\nWe prove P(n) by induction.",
    "For n = 2 the product is 1−1/2 = 1/2.\nThus P(2) holds.",
    "Let k ≥ 2 be an arbitrary integer.\nAssume ∏_{i=2}^{k} (1−1/i) = 1/k.\nWe must show ∏_{i=2}^{k+1} (1−1/i) = 1/(k+1).",
    "∏_{i=2}^{k+1} (1−1/i) = [∏_{i=2}^{k} (1−1/i)]·(1−1/(k+1))\n= (1/k)·(1−1/(k+1)) by the hypothesis.",
    "(1/k)·(1−1/(k+1)) = (1/k)·k/(k+1) = 1/(k+1).\nThus P(k+1) holds.",
    "By mathematical induction, P(n) holds for all integers n ≥ 2."
  ],
  "decoys": [
    "The last factor simplifies to 1−1/(k+1) = (k−1)/(k+1).",
    "By the hypothesis, ∏_{i=2}^{k+1} (1−1/i) = 1/k − 1/(k+1)."
  ],
  "hints": [
    "State the product assertion.",
    "Evaluate the first factor.",
    "State the assumed and required products.",
    "Split off one factor.",
    "Use a common denominator and simplify.",
    "Conclude over all eligible indices."
  ],
  "extras": [
    "By induction, P(b,1) holds for every integer b ≥ 1.\nNow fix any such b and induct on d.",
    "Let k ≥ 2 be an arbitrary integer.\nAssume √k < S(k).\nWe must show √(k+1) < S(k+1).",
    "These cases exhaust all possible results for X.\nAll unchanged adjacent pairs retain their wins.\nRelabeling in order gives P(k+1).",
    "7^{k+1}−2^{k+1} = 7·5t + 5·2^{k} = 5(7t+2^{k}).\nSince 7t+2^{k} ∈ ℤ, P(k+1) holds."
  ]
};
