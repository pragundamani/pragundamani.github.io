document.currentScript.puzzle = {
  "claim": "Use ordinary induction only to prove both identities together for every integer n ≥ 1, product first:\ns_{n+1} = 1 + ∏_{m=1}^{n} s_{m},\n∑_{m=1}^{n} 1/s_{m} = (s_{n+1} − 2)/(s_{n+1} − 1).",
  "given": "s₁ = 2 and s_{j} = s_{j−1}(s_{j−1} − 1) + 1 for integers j ≥ 2.",
  "steps": [
    "For each integer n ≥ 1, let P(n) assert both identities and the bound\ns_{m} ≥ 2 for every integer m with 1 ≤ m ≤ n+1.\nThis bound keeps all denominators positive.\nWe use ordinary induction.",
    "Since s₁ = 2, we have s₂ = 2(2−1) + 1 = 3 = 1 + s₁.\n1/s₁ = 1/2 = (3−2)/(3−1).\nThus P(1) holds.",
    "Let k ≥ 1 be an arbitrary integer and set x = s_{k+1}.\nAssume s_{m} ≥ 2 for 1 ≤ m ≤ k+1 and both identities at k:\nx = 1 + ∏_{m=1}^{k} s_{m},\n∑_{m=1}^{k} 1/s_{m} = (x−2)/(x−1).",
    "To prove P(k+1), we must show s_{k+2} ≥ 2 and\ns_{k+2} = 1 + ∏_{m=1}^{k+1} s_{m},\n∑_{m=1}^{k+1} 1/s_{m} = (s_{k+2} − 2)/(s_{k+2} − 1).",
    "Since k+2 ≥ 2, the recurrence gives s_{k+2} − 1 = x(x−1).\nSince x ≥ 2, we have x(x−1) ≥ 2 and s_{k+2} ≥ 3.\nThus all denominators remain positive.",
    "By the product hypothesis, x−1 = ∏_{m=1}^{k} s_{m}.\nHence s_{k+2} = 1 + x(x−1)\n= 1 + (∏_{m=1}^{k} s_{m})s_{k+1}\n= 1 + ∏_{m=1}^{k+1} s_{m}.",
    "∑_{m=1}^{k+1} 1/s_{m} = (∑_{m=1}^{k} 1/s_{m}) + 1/x.\nBy the sum hypothesis, this is (x−2)/(x−1) + 1/x\n= [x(x−2) + (x−1)]/[x(x−1)]\n= [x(x−1) − 1]/[x(x−1)].",
    "Since x(x−1) = s_{k+2} − 1, the sum is (s_{k+2} − 2)/(s_{k+2} − 1).\nThus P(k+1) holds.",
    "By ordinary induction, both identities and the bound hold for every integer n ≥ 1."
  ],
  "hints": [
    "Include a lower bound for every term used in a denominator.",
    "Use the same first two terms to check both identities.",
    "Name the next term and assume all parts at k.",
    "Advance the upper bounds and the output index together.",
    "Apply the recurrence and check the new denominator.",
    "Replace x−1 by the known product and append x.",
    "Add the new reciprocal over a common denominator.",
    "Recognize the product in the numerator and denominator.",
    "Conclude all parts of the induction."
  ],
  "decoys": [
    "By the product hypothesis, x = ∏_{m=1}^{k} s_{m}.\nHence s_{k+2} = 1 + (x−1)∏_{m=1}^{k} s_{m}.",
    "By the sum hypothesis, the new sum is (x−2)/(x−1) + 1/x\n= [x(x−2) + 1]/[x(x−1)]."
  ],
  "extras": [
    "The first term of B_{k} moves to A_{k+1}.\nA_{k+1} = A_{k}+(2k+1) = k²+2k+1 = (k+1)².",
    "Let k ≥ 2 be an arbitrary integer.\nAssume ∏_{i=2}^{k} (1−1/i) = 1/k.\nWe must show ∏_{i=2}^{k+1} (1−1/i) = 1/(k+1).",
    "Let k ≥ 1 be an arbitrary integer and assume P(k):\nS₁(k) = k(k+1)/2,\nS₂(k) = k(k+1)(2k+1)/6,\nS₃(k) = [k(k+1)/2]².",
    "By ordinary induction, a_{n} = 2/n! for every integer n ≥ 1.\nIn the other notation, d_{n} = 2/n! for the same integers."
  ]
};
