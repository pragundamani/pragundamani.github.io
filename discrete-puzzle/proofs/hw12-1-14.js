document.currentScript.puzzle = {
  "claim": "Let H, K: ℝ → ℝ satisfy H(x) = ⌊x⌋ + 1 and K(x) = ⌈x⌉.\nDoes H = K?\nJustify your answer.",
  "steps": [
    "Test the common input 2 ∈ ℝ.\nH(2) = ⌊2⌋ + 1 = 2 + 1 = 3.",
    "At the same input, K(2) = ⌈2⌉ = 2.\nSince H(2) ≠ K(2), H ≠ K."
  ],
  "decoys": [
    "The ceiling is the next larger integer, so K(2) = 3.",
    "Since H(1.5) = K(1.5) = 2, the two functions agree on all real inputs."
  ],
  "hints": [
    "Test the floor rule at an integer.",
    "Compare both values at that input."
  ],
  "extras": [
    "Let y ∈ ℝ be an arbitrary target for g.\nSolving mx + b = y gives x = (y − b)/m.\nSince m ≠ 0, this x belongs to ℝ.",
    "Comparing first coordinates gives x₁ + 1 = x₂ + 1 = u.\nComparing second coordinates gives 2 − y₁ = 2 − y₂ = v.",
    "Let b,x,y be arbitrary positive reals with b≠1.\nSet p=log_{b}(x) and q=log_{b}(y), both real.",
    "Choose the one-letter string b ∈ S as a target.\nA preimage would require as = b for some s ∈ S."
  ]
};
