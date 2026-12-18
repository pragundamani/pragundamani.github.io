document.currentScript.puzzle = {
  "claim": "Use ordinary induction only to prove these together, in order, for every integer n ≥ 1:\nS₁(n) = n(n+1)/2,\nS₂(n) = n(n+1)(2n+1)/6,\nS₃(n) = [n(n+1)/2]².",
  "given": "For integers n ≥ 1 and p ∈ {1, 2, 3}, let S_{p}(n) = ∑_{i=1}^{n} i^{p}.",
  "steps": [
    "For each integer n ≥ 1, let P(n) assert all three sum formulas at n.\nWe use ordinary induction.",
    "S₁(1) = 1 = 1·2/2.\nS₂(1) = 1² = 1·2·3/6.\nS₃(1) = 1³ = [1·2/2]².\nThus P(1) holds.",
    "Let k ≥ 1 be an arbitrary integer and assume P(k):\nS₁(k) = k(k+1)/2,\nS₂(k) = k(k+1)(2k+1)/6,\nS₃(k) = [k(k+1)/2]².",
    "To prove P(k+1), we must show\nS₁(k+1) = (k+1)(k+2)/2,\nS₂(k+1) = (k+1)(k+2)(2k+3)/6,\nS₃(k+1) = [(k+1)(k+2)/2]².",
    "For each p ∈ {1, 2, 3}, split off the last term:\nS_{p}(k+1) = S_{p}(k) + (k+1)^{p}.",
    "For p = 1, the hypothesis gives\nS₁(k+1) = k(k+1)/2 + (k+1)\n= (k+1)(k+2)/2.",
    "For p = 2, S₂(k+1) = k(k+1)(2k+1)/6 + (k+1)²\n= (k+1)[k(2k+1) + 6(k+1)]/6\n= (k+1)(2k² + 7k + 6)/6\n= (k+1)(k+2)(2k+3)/6.",
    "For p = 3, S₃(k+1) = [k(k+1)/2]² + (k+1)³\n= (k+1)²[k² + 4(k+1)]/4\n= (k+1)²(k+2)²/4\n= [(k+1)(k+2)/2]².",
    "Thus P(k+1) holds.\nBy ordinary induction, all three identities hold for every integer n ≥ 1."
  ],
  "hints": [
    "Combine the three identities into one statement.",
    "Check each sum with just one term.",
    "Assume all three formulas at the same upper bound.",
    "Increase the index in every factor of each target.",
    "Separate the new term for any of the three powers.",
    "Add k+1 and factor out k+1.",
    "Factor out k+1 and then factor the quadratic.",
    "Take out (k+1)² and look for a perfect square.",
    "Conclude all three formulas at once."
  ],
  "decoys": [
    "For p = 2, S₂(k+1) = S₂(k) + k² + 1\n= k(k+1)(2k+1)/6 + k² + 1.",
    "For p = 3, S₃(k+1) = [k(k+1)/2]² + (k+1)³\n= k²(k+1)²/2 + (k+1)³\n= (k+1)²[k² + 2(k+1)]/2."
  ],
  "extras": [
    "For each integer n ≥ 1, let P(n) state that a_{n} = 2/n!.\nWe use ordinary induction.",
    "The first term of B_{k} moves to A_{k+1}.\nA_{k+1} = A_{k}+(2k+1) = k²+2k+1 = (k+1)².",
    "Let k ≥ 0 be an arbitrary integer.\nAssume P(k), so 7^{k}−2^{k} = 5t for some t ∈ ℤ.\nWe must prove 5 ∣ (7^{k+1}−2^{k+1}).",
    "By mathematical induction, P(n) holds for all integers n ≥ 2."
  ]
};
