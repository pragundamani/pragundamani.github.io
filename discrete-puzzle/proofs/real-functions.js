document.currentScript.puzzle = {
  "claim": "Is g a bijection?\nIs h injective or surjective?\nTest injectivity, then surjectivity, each time for g before h.\nProve each claim or its negation directly from the definitions by the element method only.",
  "given": "Fix m, b ∈ ℝ with m ≠ 0.\nDefine g, h: ℝ → ℝ by g(x) = mx + b and h(x) = x².",
  "steps": [
    "Let x₁, x₂ ∈ ℝ be arbitrary and suppose g(x₁) = g(x₂).\nThen mx₁ + b = mx₂ + b.",
    "Subtract and factor to obtain m(x₁ − x₂) = 0.\nSince m ≠ 0, x₁ = x₂, so g is injective.",
    "For h, take the distinct real inputs −1 and 1.\nh(−1) = (−1)² = 1 = 1² = h(1).\nThus h is not injective.",
    "Let y ∈ ℝ be an arbitrary target for g.\nSolving mx + b = y gives x = (y − b)/m.\nSince m ≠ 0, this x belongs to ℝ.",
    "g(x) = m((y − b)/m) + b = y − b + b = y.\nEvery real target has a preimage under g, so g is surjective.",
    "Use −1 ∈ ℝ again, now as a target for h.\nFor every x ∈ ℝ, h(x) = x² ≥ 0 > −1.\nThus −1 has no preimage and h is not surjective.",
    "Since g is both injective and surjective, it is a bijection.\nSince h is neither, the claim that h is injective or surjective is false."
  ],
  "hints": [
    "Write out what equal outputs of g mean.",
    "Use the restriction on m to compare the inputs.",
    "Test h on a nonzero input and its opposite.",
    "Solve for an input of g and check its domain.",
    "Substitute the input into g.",
    "Can a real square be negative?",
    "A bijection needs both properties, but “or” needs at least one."
  ],
  "decoys": [
    "For the distinct real inputs −1 and 1, g(−1) = b − m = b + m = g(1).\nThus g is not injective.",
    "For any y ∈ ℝ, let x = √|y| ∈ ℝ.\nThen h(x) = (√|y|)² = y, so h is surjective."
  ],
  "extras": [
    "Let b,x,y be arbitrary positive reals with b≠1.\nSet p=log_{b}(x) and q=log_{b}(y), both real.",
    "For any target t ∈ S, take s = g(t) ∈ S.\nReversing twice restores the original order, so g(s) = g(g(t)) = t.\nThus range(g) = S.",
    "Comparing first coordinates gives x₁ + 1 = x₂ + 1 = u.\nComparing second coordinates gives 2 − y₁ = 2 − y₂ = v.",
    "Choose the one-letter string b ∈ S as a target.\nA preimage would require as = b for some s ∈ S."
  ]
};
