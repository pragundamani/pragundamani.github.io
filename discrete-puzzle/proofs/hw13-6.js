document.currentScript.puzzle = {
  "claim": "Verify by composition that H⁻¹=H.",
  "given": "Let D=ℝ∖{1} and H:D→D be given by H(x)=(x+1)/(x−1).",
  "steps": [
    "Let x∈D be arbitrary, so x−1≠0.\nSet u=H(x)=(x+1)/(x−1).",
    "u−1=((x+1)−(x−1))/(x−1)=2/(x−1)≠0.\nThus u∈D, so H(u) is defined.",
    "Since u∈D, we can write H(u)=(u+1)/(u−1).\nu+1=((x+1)+(x−1))/(x−1)=2x/(x−1).",
    "(H∘H)(x)=H(u)=[2x/(x−1)]/[2/(x−1)]=x.",
    "Thus H∘H=id_{D}.\nH is both a left and a right inverse of H, so H⁻¹=H."
  ],
  "decoys": [
    "For x=0, H(0)=1, so H(H(0)) is undefined.",
    "Subtracting 1 gives u−1=((x+1)−1)/(x−1)=x/(x−1)."
  ],
  "hints": [
    "Name the result of applying H once.",
    "Check that the second application is allowed.",
    "Simplify the numerator using a common denominator.",
    "Divide the two fractions.",
    "Use the two-sided inverse criterion."
  ],
  "extras": [
    "Next let y ∈ Y be arbitrary.\nChoose x = g(y) ∈ X.",
    "To test the implication, take X = Y = Z = ℤ, f = F and g = G.\nLet n ∈ ℤ be arbitrary.\n(G∘F)(n) = G(2n) = ⌊2n/2⌋ = ⌊n⌋ = n",
    "Hence B ⊆ f(f^{−1}(B)).\nCombining this with f(f^{−1}(B)) ⊆ B gives f(f^{−1}(B)) = B.",
    "For each integer n ≥ 1, let P(n) state that a_{n} = 2/n!.\nWe use ordinary induction."
  ]
};
