document.currentScript.puzzle = {
  "claim": "Use strong induction to prove f_{n} = (φ^{n+1} − ψ^{n+1})/√5 for every integer n ≥ 0.",
  "given": "f₀ = f₁ = 1, and f_{k} = f_{k−1} + f_{k−2} for every integer k ≥ 2.\nφ = (1 + √5)/2 and ψ = (1 − √5)/2.",
  "steps": [
    "For integers n ≥ 0, let P(n) mean f_{n} = (φ^{n+1} − ψ^{n+1})/√5.\nWe use strong induction.",
    "Substitution gives φ − ψ = √5 and φ + ψ = 1.\n(φ − ψ)/√5 = 1 = f₀.\n(φ² − ψ²)/√5 = (φ − ψ)(φ + ψ)/√5 = 1 = f₁.\nThus P(0) and P(1) hold.",
    "Let k ≥ 1 be an arbitrary integer.\nAssume f_{i} = (φ^{i+1} − ψ^{i+1})/√5 for every integer i with 0 ≤ i ≤ k.\nWe must show f_{k+1} = (φ^{k+2} − ψ^{k+2})/√5.",
    "Since 0 ≤ k−1 ≤ k, the hypothesis covers indices k−1 and k.\nSince k+1 ≥ 2, the recurrence gives\nf_{k+1} = f_{k} + f_{k−1}\n= (φ^{k+1} − ψ^{k+1} + φ^{k} − ψ^{k})/√5.",
    "Factoring gives f_{k+1} = [φ^{k}(φ + 1) − ψ^{k}(ψ + 1)]/√5.\nφ² = (6 + 2√5)/4 = φ + 1.\nψ² = (6 − 2√5)/4 = ψ + 1.",
    "Substituting these squares gives\nf_{k+1} = (φ^{k}φ² − ψ^{k}ψ²)/√5 = (φ^{k+2} − ψ^{k+2})/√5.\nThus P(k+1) holds.\nBy strong induction, P(n) holds for every integer n ≥ 0."
  ],
  "decoys": [
    "Since φ − ψ = √5, we have φ² − ψ² = (φ − ψ)² = 5.",
    "Factoring the two terms containing ψ gives\nf_{k+1} = [φ^{k}(φ + 1) − ψ^{k}(ψ − 1)]/√5."
  ],
  "hints": [
    "Name the formula, keeping the exponent shift.",
    "Use a difference of squares for the second initial value.",
    "Write the full hypothesis and shift the target by one.",
    "Substitute the earlier formulas at the two required indices.",
    "Group like bases and square each constant.",
    "Use the identities to reach the target exponents."
  ],
  "extras": [
    "5·3⁰ + 7·2⁰ = 12 = c₁.\n5·3¹ + 7·2¹ = 29 = c₂.\nThus P(1) and P(2) hold.",
    "Let k ≥ 2 be an arbitrary integer.\nAssume 3 ∣ b_{i} for every integer i with 1 ≤ i ≤ k.\nWe must show 3 ∣ b_{k+1}.",
    "For integers n ≥ 0, let P(n) state that d_{n} = 2·5^{n}.\nWe use strong induction.",
    "Then b_{k+1} = 3(2t) = 2(3t).\nSince 3t ∈ ℤ, we have 2 ∣ b_{k+1}."
  ]
};
