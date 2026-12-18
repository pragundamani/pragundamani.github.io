document.currentScript.puzzle = {
  "claim": "Prove A ∩ C = ∅ under either hypothesis: B ∩ C = ∅ or B ⊆ Cᶜ.\nUse one proof by contradiction with the element method only.\nCheck the hypotheses in that order.",
  "given": "Let A, B, C ⊆ U with A ⊆ B.",
  "steps": [
    "Suppose for contradiction that A ∩ C ≠ ∅.\nChoose x ∈ A ∩ C, so x ∈ A and x ∈ C.",
    "Since x ∈ A and A ⊆ B, we have x ∈ B.\nTogether with x ∈ C, this gives x ∈ B ∩ C.",
    "If B ∩ C = ∅, no element of B belongs to C.\nSince x ∈ B, we must have x ∉ C.",
    "If B ⊆ Cᶜ, then x ∈ B implies x ∈ Cᶜ.\nBy definition of complement, x ∈ U and x ∉ C.",
    "Either hypothesis gives x ∉ C, contradicting x ∈ C.\nTherefore A ∩ C = ∅."
  ],
  "hints": [
    "Negate the conclusion and choose a witness.",
    "Use the inclusion common to both cases.",
    "Can an element of B lie in C if B ∩ C is empty?",
    "What does membership in the complement mean?",
    "Which membership of x conflicts with both cases?"
  ],
  "decoys": [
    "The negation of A ∩ C = ∅ is A ≠ ∅ and C ≠ ∅.",
    "Since B ⊆ Cᶜ, every element of U outside C must belong to B."
  ],
  "extras": [
    "But x ∈ A − B gives x ∉ B, contradicting x ∈ B.\nThus (A − C) ∩ (B − C) ∩ (A − B) = ∅.",
    "If x ∈ A, then A ⊆ B gives x ∈ B.\nThis contradicts x ∉ B, so x ∉ A.",
    "The complement is taken inside U, so x ∈ U.\nBut membership in Uᶜ also requires x ∉ U.",
    "Take any x ∈ A−B.\nBy definition, x ∈ A and x ∉ B."
  ]
};
