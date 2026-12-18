document.currentScript.puzzle = {
  "claim": "Decide whether H is one-to-one, then whether it is onto.\nUse the definitions to prove or disprove each property.",
  "given": "Define H: ℝ² → ℝ² by H(x, y) = (x + 1, 2 − y).",
  "steps": [
    "Take arbitrary (x₁, y₁), (x₂, y₂) ∈ ℝ².\nSuppose H(x₁, y₁) = H(x₂, y₂) and call the common output (u, v) ∈ ℝ².",
    "Comparing first coordinates gives x₁ + 1 = x₂ + 1 = u.\nComparing second coordinates gives 2 − y₁ = 2 − y₂ = v.",
    "Subtracting 1 gives x₁ = x₂ = u − 1.\nSubtracting each second coordinate from 2 gives y₁ = y₂ = 2 − v.\nThus (x₁, y₁) = (x₂, y₂), so H is one-to-one.",
    "Now let (u, v) ∈ ℝ² be any target, not assumed to be an output.\nThe same equations suggest taking (x, y) = (u − 1, 2 − v).\nBoth coordinates are real, so (x, y) ∈ ℝ².",
    "H(u − 1, 2 − v) = ((u − 1) + 1, 2 − (2 − v)) = (u, v).\nEvery target has a preimage, so H is onto."
  ],
  "hints": [
    "Give the common output of two inputs a name.",
    "Compare matching coordinates.",
    "Recover both input coordinates from the output.",
    "Use the recovered coordinates for an arbitrary target.",
    "Substitute the proposed input into H."
  ],
  "decoys": [
    "The points (0, 1) and (0, −1) are distinct, but H(0, 1) = (1, 1) = H(0, −1).\nThus H is not one-to-one.",
    "Since 2 − y ≤ 2 for every real y, (0, 3) has no preimage.\nThus H is not onto."
  ],
  "extras": [
    "Let y ∈ ℝ be an arbitrary target for g.\nSolving mx + b = y gives x = (y − b)/m.\nSince m ≠ 0, this x belongs to ℝ.",
    "Since xy is positive, its logarithm is defined.\nThus log_{b}(xy)=p+q=log_{b}(x)+log_{b}(y).",
    "Only two b’s precede the first a, so f(bbab) = 2.\nReading bbab backward gives g(bbab) = babb.",
    "At the same input, K(2) = ⌈2⌉ = 2.\nSince H(2) ≠ K(2), H ≠ K."
  ]
};
