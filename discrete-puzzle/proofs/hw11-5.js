document.currentScript.puzzle = {
  "claim": "For A, B ⊆ U, prove that A ⊆ B implies Bᶜ ⊆ Aᶜ.",
  "steps": [
    "Let A, B ⊆ U satisfy A ⊆ B.\nTake any x ∈ Bᶜ.\nThen x ∈ U and x ∉ B.",
    "If x ∈ A, then A ⊆ B gives x ∈ B.\nThis contradicts x ∉ B, so x ∉ A.",
    "Since x ∈ U and x ∉ A, x ∈ Aᶜ.\nThus Bᶜ ⊆ Aᶜ."
  ],
  "decoys": [
    "The inclusion A ⊆ B guarantees that every element outside A is outside B.",
    "Since x ∈ Bᶜ, x lies outside U as well as outside B."
  ],
  "hints": [
    "Translate membership in the first complement.",
    "Test membership in the smaller set.",
    "Use the common universe to finish."
  ],
  "extras": [
    "If B ∩ C = ∅, no element of B belongs to C.\nSince x ∈ B, we must have x ∉ C.",
    "Then x ∈ A − C, x ∈ B − C and x ∈ A − B.\nThe first two differences give x ∈ A, x ∈ B and x ∉ C.",
    "Now take any y ∈ (A−B) ∩ (C−B).\nThen y ∈ A−B and y ∈ C−B.",
    "Apply the complement and identity laws.\n(A ∩ Aᶜ) ∪ (A ∩ Bᶜ) = ∅ ∪ (A ∩ Bᶜ) = A ∩ Bᶜ."
  ]
};
