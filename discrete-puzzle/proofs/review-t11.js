document.currentScript.puzzle = {
  "claim": "For all A, B, C ⊆ U, (A − C) ∩ (B − C) ∩ (A − B) = ∅.\nProve by contradiction using only the element method.",
  "steps": [
    "Let A, B, C ⊆ U be arbitrary.\nSuppose for contradiction that the intersection is nonempty.\nChoose x ∈ (A − C) ∩ (B − C) ∩ (A − B).",
    "Then x ∈ A − C, x ∈ B − C and x ∈ A − B.\nThe first two differences give x ∈ A, x ∈ B and x ∉ C.",
    "But x ∈ A − B gives x ∉ B, contradicting x ∈ B.\nThus (A − C) ∩ (B − C) ∩ (A − B) = ∅."
  ],
  "decoys": [
    "By definition, x ∈ B − C means x ∈ C and x ∉ B.",
    "If each difference is nonempty, so is their intersection."
  ],
  "hints": [
    "What witness does the negation provide?",
    "Unpack the two differences involving C.",
    "Check the condition imposed by the last difference."
  ],
  "extras": [
    "Apply the complement and identity laws.\n(A ∩ Aᶜ) ∪ (A ∩ Bᶜ) = ∅ ∪ (A ∩ Bᶜ) = A ∩ Bᶜ.",
    "Either hypothesis gives x ∉ C, contradicting x ∈ C.\nTherefore A ∩ C = ∅.",
    "If x ∈ B, then x ∈ A ∩ B.\nIf x ∈ C, then x ∈ A ∩ C.\nEither way, x ∈ (A ∩ B) ∪ (A ∩ C).\nThus A ∩ (B ∪ C) ⊆ (A ∩ B) ∪ (A ∩ C).",
    "Applying A ⊆ B with t = z gives z ∈ B.\nSince z ∈ C as well, z ∈ B ∩ C.\nThus A ∩ C ⊆ B ∩ C for every C ⊆ U."
  ]
};
