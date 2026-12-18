document.currentScript.puzzle = {
  "claim": "Prove f_{n} = 3·2^{n} + 2·5^{n} for every integer n ≥ 0.",
  "given": "f₀ = 5, f₁ = 16.\nf_{k} = 7f_{k−1} − 10f_{k−2} for every integer k ≥ 2.",
  "steps": [
    "For integers n ≥ 0, let P(n) mean f_{n} = 3·2^{n} + 2·5^{n}.\nWe use strong induction.",
    "3·2⁰ + 2·5⁰ = 5 = f₀.\n3·2¹ + 2·5¹ = 16 = f₁.\nThus P(0) and P(1) hold.",
    "Let k ≥ 1 be an arbitrary integer.\nAssume f_{i} = 3·2^{i} + 2·5^{i} for every integer i with 0 ≤ i ≤ k.\nWe must show f_{k+1} = 3·2^{k+1} + 2·5^{k+1}.",
    "Since 0 ≤ k−1 ≤ k, the hypothesis covers indices k−1 and k.\nSince k+1 ≥ 2, the recurrence gives\nf_{k+1} = 7f_{k} − 10f_{k−1}\n= 7(3·2^{k} + 2·5^{k}) − 10(3·2^{k−1} + 2·5^{k−1}).",
    "Grouping like bases gives\nf_{k+1} = 3·2^{k−1}(14 − 10) + 2·5^{k−1}(35 − 10)\n= 3·2^{k−1}·2² + 2·5^{k−1}·5².",
    "Adding exponents gives f_{k+1} = 3·2^{k+1} + 2·5^{k+1}.\nThus P(k+1) holds.\nBy strong induction, P(n) holds for every integer n ≥ 0."
  ],
  "decoys": [
    "At k = 2, the recurrence gives f₃ = 7f₂ − 10f₀.",
    "Factoring out the powers with exponent k gives\nf_{k+1} = 3·2^{k}(7 − 2) + 2·5^{k}(7 − 5)."
  ],
  "hints": [
    "Name the formula and choose induction suited to two earlier terms.",
    "Check the indices before the recurrence begins.",
    "State the full hypothesis and the next target.",
    "Check both indices before substituting the formulas.",
    "Factor out the smaller power of each base.",
    "Combine powers and state the full range."
  ],
  "extras": [
    "Let j = ⌊(k+1)/2⌋.\nSince 1 ≤ (k+1)/2 ≤ k and k is an integer, 1 ≤ j ≤ k.\nBy the hypothesis, b_{j} = 3t for some integer t.",
    "Let k ≥ 1 be an arbitrary integer.\nAssume d_{i} = 2·5^{i} for every integer i with 0 ≤ i ≤ k.\nWe must show d_{k+1} = 2·5^{k+1}.",
    "For integers n ≥ 0, let P(n) state that 2 ∣ b_{n}.\nWe use strong induction.",
    "For integers n ≥ 28, let P(n) mean that n = 5x+8y\nfor some nonnegative integers x,y.\nWe use strong induction."
  ]
};
