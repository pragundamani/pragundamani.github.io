document.currentScript.puzzle = {
  "claim": "Prove by contradiction that Uᶜ = ∅ for the universal set U.",
  "steps": [
    "Suppose for contradiction that Uᶜ ≠ ∅.\nChoose x ∈ Uᶜ.",
    "The complement is taken inside U, so x ∈ U.\nBut membership in Uᶜ also requires x ∉ U.",
    "The conditions x ∈ U and x ∉ U contradict each other.\nTherefore Uᶜ = ∅."
  ],
  "decoys": [
    "For any universal set U, Uᶜ = U because U has no larger set.",
    "The complement of U is always {∅}, since ∅ is the only subset with no elements."
  ],
  "hints": [
    "Negate the claim and select a witness.",
    "Use both conditions in the definition of complement.",
    "Identify the contradiction and conclude."
  ],
  "extras": [
    "Use commutativity and distribute A over the union.\n(Aᶜ ∪ Bᶜ) ∩ A = (A ∩ Aᶜ) ∪ (A ∩ Bᶜ).",
    "If x ∈ A, then A ⊆ B gives x ∈ B.\nThis contradicts x ∉ B, so x ∉ A.",
    "Substitute both formulas for B and C and distribute.\nR = (A ∩ Bᶜ ∩ Cᶜ) ∪ (A ∩ B ∩ C)\n∪ (Aᶜ ∩ B ∩ Cᶜ) ∪ (Aᶜ ∩ Bᶜ ∩ C).",
    "Take any x ∈ A ∪ B.\nBy definition, x ∈ A or x ∈ B."
  ]
};
