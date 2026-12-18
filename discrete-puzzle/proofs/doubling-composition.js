document.currentScript.puzzle = {
  "claim": "Evaluate G∘F and F∘G at 8, then 3.\nExplain whether the compositions are equal.\nIf g∘f is injective, must g be injective?\nJustify your answer with F and G on ℤ, then with a one-element domain for f.",
  "given": "Let f:X→Y and g:Y→Z be functions.\nUse F,G:ℤ→ℤ defined by F(n) = 2n and G(n) = ⌊n/2⌋.",
  "steps": [
    "The compositions agree at 8.\n(G∘F)(8) = G(16) = ⌊16/2⌋ = 8\n(F∘G)(8) = F(⌊8/2⌋) = F(4) = 2·4 = 8",
    "At 3 the outputs differ.\n(G∘F)(3) = G(6) = ⌊6/2⌋ = 3\n(F∘G)(3) = F(⌊3/2⌋) = F(1) = 2·1 = 2\nSince equal functions agree at every input, G∘F ≠ F∘G.",
    "To test the implication, take X = Y = Z = ℤ, f = F and g = G.\nLet n ∈ ℤ be arbitrary.\n(G∘F)(n) = G(2n) = ⌊2n/2⌋ = ⌊n⌋ = n",
    "Let u,v ∈ ℤ satisfy (G∘F)(u) = (G∘F)(v).\nu = (G∘F)(u) = (G∘F)(v) = v\nThus G∘F is injective on ℤ.",
    "Yet 2 and 3 are distinct integers with the same image under G.\nG(2) = ⌊2/2⌋ = 1 = ⌊3/2⌋ = G(3)\nThus G is not injective, so the implication is false.",
    "Keep only input 1 and the intermediate values a = 2 and b = 3.\nF(1) = a, and F misses b since its outputs are even.\nRelabel the common output G(a) = G(b) = 1 as 0.",
    "Now X = {1}, Y = {a,b}, Z = {0}, with f(1) = a and g(a) = g(b) = 0.\n(g∘f)(1) = g(a) = 0\nSince X has just one element, g∘f is injective.\nAgain g is not injective because a ≠ b and g(a) = g(b)."
  ],
  "hints": [
    "Apply the inner function first at 8.",
    "Check the floor at 3 and compare the results.",
    "Simplify G after F for an arbitrary integer.",
    "Assume two composite outputs are equal.",
    "Compare G on consecutive even and odd inputs.",
    "Keep the pair with equal outputs but only one input of F.",
    "Can two distinct inputs lie in X?"
  ],
  "decoys": [
    "Since ⌊3/2⌋ = 2, (F∘G)(3) = F(2) = 4.",
    "Since G(2) = G(3), we have (G∘F)(2) = (G∘F)(3).\nThus G∘F is not injective."
  ],
  "extras": [
    "Both f⁻¹ and g map Y to X and agree at every y ∈ Y.\nTherefore f⁻¹ = g.",
    "Since u∈D, we can write H(u)=(u+1)/(u−1).\nu+1=((x+1)+(x−1))/(x−1)=2x/(x−1).",
    "g(x) = m((y − b)/m) + b = y − b + b = y.\nEvery real target has a preimage under g, so g is surjective.",
    "So y ∈ A ∩ (B ∪ C).\nHence (A ∩ B) ∪ (A ∩ C) ⊆ A ∩ (B ∪ C).\nThe two inclusions give A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)."
  ]
};
