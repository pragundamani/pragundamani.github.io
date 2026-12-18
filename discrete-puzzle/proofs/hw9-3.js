document.currentScript.puzzle = {
  "claim": "Prove 3 ∣ b_{n} for every integer n ≥ 1.",
  "given": "b₁ = 0, b₂ = 3.\nb_{k} = 5b_{⌊k/2⌋} + 6 for every integer k ≥ 3.",
  "steps": [
    "For integers n ≥ 1, let P(n) mean 3 ∣ b_{n}.\nWe use strong induction.",
    "b₁ = 0 = 3·0.\nb₂ = 3 = 3·1.\nThus P(1) and P(2) hold.",
    "Let k ≥ 2 be an arbitrary integer.\nAssume 3 ∣ b_{i} for every integer i with 1 ≤ i ≤ k.\nWe must show 3 ∣ b_{k+1}.",
    "Let j = ⌊(k+1)/2⌋.\nSince 1 ≤ (k+1)/2 ≤ k and k is an integer, 1 ≤ j ≤ k.\nBy the hypothesis, b_{j} = 3t for some integer t.",
    "Since k+1 ≥ 3, the recurrence gives\nb_{k+1} = 5b_{j} + 6 = 5(3t) + 6 = 3(5t + 2).",
    "Since 5t + 2 is an integer, 3 ∣ b_{k+1}.\nThus P(k+1) holds.\nBy strong induction, 3 ∣ b_{n} for every integer n ≥ 1."
  ],
  "decoys": [
    "For every k ≥ 2, ⌊(k+1)/2⌋ = ⌊k/2⌋ + 1.\nThus b_{k+1} = 5b_{⌊k/2⌋+1} + 6.",
    "Since b_{j} = 3t, factoring out 3 gives\nb_{k+1} = 5(3t) + 6 = 3(5t + 6)."
  ],
  "hints": [
    "Identify the property of each sequence term.",
    "Write the initial terms as integer multiples.",
    "State the earlier range and the next divisibility goal.",
    "Bound the floor index and introduce an integer witness.",
    "Substitute the witness into the recurrence.",
    "Check the remaining factor and conclude by induction."
  ],
  "extras": [
    "For integers n ≥ 2, let P(n) mean n is prime or a product of primes.\nWe use strong induction.",
    "Factoring the lower power gives\nd_{k+1} = 2·5^{k−1}(10·5 − 25)\n= 2·5^{k−1}·5² = 2·5^{k+1}.",
    "By strong induction, every integer total n ≥ 28 is obtainable.",
    "For integers n ≥ 0, let P(n) mean f_{n} = (φ^{n+1} − ψ^{n+1})/√5.\nWe use strong induction."
  ]
};
