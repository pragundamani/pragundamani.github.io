document.currentScript.puzzle = {
  "claim": "Use strong induction only to prove that for every integer n ≥ 0,\nd_{n} = 2·5^{n}.",
  "given": "d₀ = 2, d₁ = 10 and d_{j} = 10d_{j−1} − 25d_{j−2} for integers j ≥ 2.",
  "steps": [
    "For integers n ≥ 0, let P(n) state that d_{n} = 2·5^{n}.\nWe use strong induction.",
    "d₀ = 2 = 2·5⁰ and d₁ = 10 = 2·5¹.\nThus P(0) and P(1) hold.",
    "Let k ≥ 1 be an arbitrary integer.\nAssume d_{i} = 2·5^{i} for every integer i with 0 ≤ i ≤ k.\nWe must show d_{k+1} = 2·5^{k+1}.",
    "Since k+1 ≥ 2 and 0 ≤ k−1 < k, the recurrence and hypothesis give\nd_{k+1} = 10d_{k} − 25d_{k−1}\n= 10(2·5^{k}) − 25(2·5^{k−1}).",
    "Factoring the lower power gives\nd_{k+1} = 2·5^{k−1}(10·5 − 25)\n= 2·5^{k−1}·5² = 2·5^{k+1}.",
    "Thus P(k+1) holds.\nBy strong induction, P(n) holds for every integer n ≥ 0."
  ],
  "decoys": [
    "At index k+1, the recurrence gives d_{k+1} = 10d_{k−1} − 25d_{k}.",
    "Factoring the larger power gives\n10(2·5^{k}) − 25(2·5^{k−1}) = 2·5^{k}(10 − 25)."
  ],
  "hints": [
    "State the formula at a general index.",
    "Check both starting indices.",
    "Give the full hypothesis and the next claim.",
    "Check the two indices before substituting.",
    "Factor out the smaller power.",
    "Finish with the correct starting index."
  ],
  "extras": [
    "Then b_{k+1} = 3(2t) = 2(3t).\nSince 3t ∈ ℤ, we have 2 ∣ b_{k+1}.",
    "Since k ≥ 32, 28 ≤ (k+1)−5 = k−4 ≤ k.\nBy the hypothesis, k−4 = 5x+8y for some nonnegative integers x,y.",
    "For integers n ≥ 0, let P(n) mean f_{n} = 3·2^{n} + 2·5^{n}.\nWe use strong induction.",
    "Since k+1 ≥ 3, the recurrence gives\nb_{k+1} = 5b_{j} + 6 = 5(3t) + 6 = 3(5t + 2)."
  ]
};
