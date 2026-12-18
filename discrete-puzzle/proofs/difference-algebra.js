document.currentScript.puzzle = {
  "claim": "Use set algebra to prove (A ∩ B)ᶜ ∩ A = A−B.\nThen reuse the intersection form of A−B to prove (A−B) ∩ (A ∩ B) = ∅.",
  "given": "Let A, B ⊆ U be arbitrary.",
  "steps": [
    "By De Morgan’s law, (A ∩ B)ᶜ ∩ A = (Aᶜ ∪ Bᶜ) ∩ A.",
    "Use commutativity and distribute A over the union.\n(Aᶜ ∪ Bᶜ) ∩ A = (A ∩ Aᶜ) ∪ (A ∩ Bᶜ).",
    "Apply the complement and identity laws.\n(A ∩ Aᶜ) ∪ (A ∩ Bᶜ) = ∅ ∪ (A ∩ Bᶜ) = A ∩ Bᶜ.",
    "The difference law gives A ∩ Bᶜ = A−B.\nThus (A ∩ B)ᶜ ∩ A = A−B.",
    "Substitute the same intersection for A−B in the second expression.\n(A−B) ∩ (A ∩ B) = (A ∩ Bᶜ) ∩ (A ∩ B).",
    "Regroup the factors by associativity and commutativity.\n(A ∩ Bᶜ) ∩ (A ∩ B) = (A ∩ A) ∩ (Bᶜ ∩ B).",
    "By idempotence and the complement law, (A ∩ A) ∩ (Bᶜ ∩ B) = A ∩ ∅.\nBy the universal bound law, A ∩ ∅ = ∅.\nHence (A−B) ∩ (A ∩ B) = ∅."
  ],
  "hints": [
    "Move the complement inside the parentheses.",
    "Intersect each term with A.",
    "Eliminate the complementary pair involving A.",
    "Write the remaining intersection as a difference.",
    "Read the difference law in reverse.",
    "Bring Bᶜ and B together.",
    "Simplify each pair and intersect the results."
  ],
  "decoys": [
    "By De Morgan’s law, (A ∩ B)ᶜ ∩ A = (Aᶜ ∩ Bᶜ) ∩ A.",
    "By the complement law, Bᶜ ∩ B = U.\nThus (A ∩ A) ∩ (Bᶜ ∩ B) = A."
  ],
  "extras": [
    "Also, y ∈ A−B gives y ∉ B.\nHence y ∈ (A ∩ C)−B.\nThus (A−B) ∩ (C−B) ⊆ (A ∩ C)−B.",
    "Applying A ⊆ B with t = z gives z ∈ B.\nSince z ∈ C as well, z ∈ B ∩ C.\nThus A ∩ C ⊆ B ∩ C for every C ⊆ U.",
    "Suppose for contradiction that Uᶜ ≠ ∅.\nChoose x ∈ Uᶜ.",
    "Now let R = A △ (B △ C).\nBy the formula for X △ Y, R = (A ∩ (B △ C)ᶜ) ∪ (Aᶜ ∩ (B △ C))."
  ]
};
