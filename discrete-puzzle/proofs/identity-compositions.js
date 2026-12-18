document.currentScript.puzzle = {
  "claim": "Use only the element method and definitions.\nProve directly that f is injective, then surjective.\nUse bijectivity to prove f⁻¹ = g.",
  "given": "Let X,Y be arbitrary sets, including the case where X,Y ⊆ U are nonempty.\nLet f:X→Y and g:Y→X satisfy f∘g = id_{Y} and g∘f = id_{X}.",
  "steps": [
    "Let x₁,x₂ ∈ X be arbitrary and suppose f(x₁) = f(x₂).\nApplying g gives g(f(x₁)) = g(f(x₂)).",
    "Since g∘f = id_{X}, we have g(f(x)) = x for every x ∈ X.\nx₁ = g(f(x₁)) = g(f(x₂)) = x₂\nThus f is injective.",
    "Next let y ∈ Y be arbitrary.\nChoose x = g(y) ∈ X.",
    "Since f∘g = id_{Y}, f(x) = f(g(y)) = y.\nThus f is surjective and, by injectivity, bijective.",
    "By bijectivity, f⁻¹:Y→X exists.\nFor this y, f⁻¹(y) is the unique x ∈ X with f(x) = y.\nOur witness g(y) is that unique preimage, so f⁻¹(y) = g(y).",
    "Both f⁻¹ and g map Y to X and agree at every y ∈ Y.\nTherefore f⁻¹ = g."
  ],
  "hints": [
    "Start with equal outputs of f.",
    "Use the identity on X.",
    "Choose a preimage for an arbitrary target.",
    "Use the identity on Y to verify that choice.",
    "Which preimage does the inverse select?",
    "Apply equality of functions."
  ],
  "decoys": [
    "The identity f∘g = id_{Y} alone gives g(f(x)) = x for every x ∈ X.\nSo the identity on Y alone forces f to be injective.",
    "The identity g∘f = id_{X} alone gives f(g(y)) = y for every y ∈ Y.\nSo the identity on X alone forces f to be surjective."
  ],
  "extras": [
    "The compositions agree at 8.\n(G∘F)(8) = G(16) = ⌊16/2⌋ = 8\n(F∘G)(8) = F(⌊8/2⌋) = F(4) = 2·4 = 8",
    "Since u∈D, we can write H(u)=(u+1)/(u−1).\nu+1=((x+1)+(x−1))/(x−1)=2x/(x−1).",
    "For integers n ≥ 0, let P(n) mean f_{n} = 3·2^{n} + 2·5^{n}.\nWe use strong induction.",
    "7⁰−2⁰ = 1−1 = 0 = 5·0.\nThus P(0) holds."
  ]
};
