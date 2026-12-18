document.currentScript.puzzle = {
  "claim": "Prove by mathematical induction for every integer n ≥ 0:\n∑_{i=1}^{n+1} i·2^{i} = n·2^{n+2}+2.",
  "steps": [
    "For integers n ≥ 0, let P(n) assert\n∑_{i=1}^{n+1} i·2^{i} = n·2^{n+2}+2.\nWe prove P(n) by induction.",
    "For n = 0, the sum is 1·2¹ = 2 = 0·2²+2.\nSo P(0) holds.",
    "Let k ≥ 0 be an arbitrary integer.\nAssume ∑_{i=1}^{k+1} i·2^{i} = k·2^{k+2}+2.\nWe must show ∑_{i=1}^{k+2} i·2^{i} = (k+1)·2^{k+3}+2.",
    "∑_{i=1}^{k+2} i·2^{i} = ∑_{i=1}^{k+1} i·2^{i} + (k+2)·2^{k+2}\n= k·2^{k+2}+2 + (k+2)·2^{k+2} by the hypothesis.",
    "∑_{i=1}^{k+2} i·2^{i} = [k+(k+2)]·2^{k+2}+2\n= 2(k+1)·2^{k+2}+2 = (k+1)·2^{k+3}+2.\nThus P(k+1) holds.",
    "By mathematical induction, P(n) holds for all integers n ≥ 0."
  ],
  "decoys": [
    "For n = 0 the sum has no terms, so its value is 0.",
    "The new summand at i = k+2 is (k+2)·2^{k+1}."
  ],
  "hints": [
    "Define the assertion including its upper limit.",
    "How many terms are present at the start?",
    "Advance both the limit and exponent.",
    "Separate the last summand.",
    "Combine like powers and absorb a factor.",
    "Conclude over the original range."
  ],
  "extras": [
    "To prove P(k+1), we must show\nS₁(k+1) = (k+1)(k+2)/2,\nS₂(k+1) = (k+1)(k+2)(2k+3)/6,\nS₃(k+1) = [(k+1)(k+2)/2]².",
    "Since x(x−1) = s_{k+2} − 1, the sum is (s_{k+2} − 2)/(s_{k+2} − 1).\nThus P(k+1) holds.",
    "√(k+1)−√k = [(k+1)−k]/[√(k+1)+√k]\n= 1/[√(k+1)+√k] < 1/√(k+1), since √k > 0.",
    "For each integer n ≥ 1, let P(n) state that a_{n} = 2/n!.\nWe use ordinary induction."
  ]
};
