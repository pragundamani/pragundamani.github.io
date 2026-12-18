document.currentScript.puzzle = {
  "claim": "Decide whether C is one-to-one, then whether it is onto.\nUse the definitions to prove or disprove each property.",
  "given": "Let S be all finite strings over {a, b}.\nDefine C: S → S by C(s) = as, prefixing s with a.",
  "steps": [
    "Let s₁, s₂ ∈ S be arbitrary and suppose C(s₁) = C(s₂).\nBy the prefix rule, as₁ = as₂.",
    "Deleting the initial a from both equal strings leaves s₁ = s₂.\nThus C is one-to-one.",
    "Choose the one-letter string b ∈ S as a target.\nA preimage would require as = b for some s ∈ S.",
    "For every s ∈ S, even the empty string, C(s) = as starts with a.\nThus C(s) ≠ b for every s ∈ S.\nSince b has no preimage, C is not onto."
  ],
  "hints": [
    "Expand two equal outputs using the prefix rule.",
    "Remove the same prefix from both strings.",
    "Try a one-letter target with a different first letter.",
    "Compare the target with every possible output."
  ],
  "decoys": [
    "The strings a and aa are distinct, but C(a) = aa = C(aa).\nThus C is not one-to-one.",
    "Removing the first letter of b leaves the empty string ε.\nSince C(ε) = b, the target b has a preimage."
  ],
  "extras": [
    "Test the common input 2 ∈ ℝ.\nH(2) = ⌊2⌋ + 1 = 2 + 1 = 3.",
    "g(x) = m((y − b)/m) + b = y − b + b = y.\nEvery real target has a preimage under g, so g is surjective.",
    "Let s ∈ S be arbitrary.\nSince f(s) is a count or zero, f(s) ∈ {0, 1, 2, …}.\nReversal only reorders the letters, so g(s) ∈ S.",
    "H(u − 1, 2 − v) = ((u − 1) + 1, 2 − (2 − v)) = (u, v).\nEvery target has a preimage, so H is onto."
  ]
};
