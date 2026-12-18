document.currentScript.puzzle = {
  "claim": "Prove ∑_{a=1}^{b} ∑_{c=1}^{d} (a+c) = bd(b+d+2)/2 for positive integers b,d.\nUse induction on b for d = 1, then induction on d.",
  "steps": [
    "For b,d ∈ ℤ⁺, let S(b,d) = ∑_{a=1}^{b} ∑_{c=1}^{d} (a+c).\nLet P(b,d) assert S(b,d) = bd(b+d+2)/2.\nWe first prove P(b,1) by induction on b.",
    "S(1,1) = 1+1 = 2 = 1·1·(1+1+2)/2.\nThus P(1,1) holds.",
    "Let j ≥ 1 be an arbitrary integer.\nAssume P(j,1): S(j,1) = j(j+3)/2.\nWe must show S(j+1,1) = (j+1)(j+4)/2.",
    "S(j+1,1) = S(j,1) + (j+2)\n= j(j+3)/2 + j+2 = (j+1)(j+4)/2.\nThus P(j+1,1) holds.",
    "By induction, P(b,1) holds for every integer b ≥ 1.\nNow fix any such b and induct on d.",
    "Let k ≥ 1 be an arbitrary integer.\nAssume P(b,k): S(b,k) = bk(b+k+2)/2.\nWe must show S(b,k+1) = b(k+1)(b+k+3)/2.",
    "S(b,k+1) = S(b,k) + ∑_{a=1}^{b} (a+k+1)\n= S(b,k) + S(b,1) + bk\n= bk(b+k+2)/2 + b(b+3)/2 + bk.",
    "S(b,k+1) = (b/2)[k(b+k+2)+(b+3)+2k]\n= (b/2)[b(k+1)+k²+4k+3]\n= (b/2)(k+1)(b+k+3).\nThus P(b,k+1) holds.",
    "By induction on d, P(b,d) holds for every integer d ≥ 1.\nSince b was arbitrary, the identity holds for all b,d ∈ ℤ⁺."
  ],
  "decoys": [
    "At d = 1 the new row contributes only j+1.\nHence S(j+1,1) = S(j,1) + j+1.",
    "The extra column has sum ∑_{a=1}^{b} (a+k+1) = b(b+1)/2 + bk."
  ],
  "hints": [
    "Name the sum and the two-variable statement.",
    "Check the smallest pair.",
    "Fix the second bound and advance the first.",
    "Evaluate the new row.",
    "Use the inner induction to start the outer one.",
    "State the hypothesis and target for this b.",
    "Compare the new column with the first one.",
    "Factor the common coefficient.",
    "Restore both quantifiers."
  ],
  "extras": [
    "By mathematical induction, P(n) holds for all integers n ≥ 2.",
    "By induction, √n < S(n) for every integer n ≥ 2.",
    "For p = 2, S₂(k+1) = k(k+1)(2k+1)/6 + (k+1)²\n= (k+1)[k(2k+1) + 6(k+1)]/6\n= (k+1)(2k² + 7k + 6)/6\n= (k+1)(k+2)(2k+3)/6.",
    "The only remaining case is that X loses to every team.\nPlace X last, since T_{k} beats X."
  ]
};
