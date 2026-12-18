document.currentScript.puzzle = {
  "claim": "Use strong induction only to prove that for every integer n ≥ 0,\n2 ∣ b_{n}.",
  "given": "b₀ = 2, b₁ = 2, b₂ = 6 and b_{j} = 3b_{j−3} for integers j ≥ 3.",
  "steps": [
    "For integers n ≥ 0, let P(n) state that 2 ∣ b_{n}.\nWe use strong induction.",
    "b₀ = 2·1, b₁ = 2·1 and b₂ = 2·3.\nThus P(0), P(1) and P(2) hold.",
    "Let k ≥ 2 be an arbitrary integer.\nAssume 2 ∣ b_{i} for every integer i with 0 ≤ i ≤ k.\nWe must show 2 ∣ b_{k+1}.",
    "Since k+1 ≥ 3, the recurrence gives b_{k+1} = 3b_{k−2}.\nSince 0 ≤ k−2 ≤ k, the hypothesis gives b_{k−2} = 2t for some t ∈ ℤ.",
    "Then b_{k+1} = 3(2t) = 2(3t).\nSince 3t ∈ ℤ, we have 2 ∣ b_{k+1}.",
    "Thus P(k+1) holds.\nBy strong induction, P(n) holds for every integer n ≥ 0."
  ],
  "decoys": [
    "For every integer k ≥ 2, the recurrence gives\nb_{k+1} = 3b_{k}.",
    "If b_{k−2} = 2t, then b_{k+1} = 3(2t) = 6t.\nHence b_{k+1}/2 = 6t."
  ],
  "hints": [
    "Define the divisibility assertion.",
    "Check all indices before the recurrence begins.",
    "Specify the full interval of earlier indices.",
    "Find the earlier term and justify using the hypothesis.",
    "Exhibit an integer quotient.",
    "Conclude over the original range."
  ],
  "extras": [
    "The first three totals are possible:\n28 = 4·5+8.\n29 = 5+3·8.\n30 = 6·5.",
    "Let k ≥ 2 be an arbitrary integer.\nAssume 3 ∣ b_{i} for every integer i with 1 ≤ i ≤ k.\nWe must show 3 ∣ b_{k+1}.",
    "For integers n ≥ 0, let P(n) mean f_{n} = (φ^{n+1} − ψ^{n+1})/√5.\nWe use strong induction.",
    "3·2⁰ + 2·5⁰ = 5 = f₀.\n3·2¹ + 2·5¹ = 16 = f₁.\nThus P(0) and P(1) hold."
  ]
};
