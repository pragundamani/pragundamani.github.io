document.currentScript.puzzle = {
  "claim": "Use set algebra to prove (A △ B) △ C = A △ (B △ C).\nHere △ denotes symmetric difference.",
  "steps": [
    "Let A, B, C ⊆ U be arbitrary.\nFor any X, Y ⊆ U, X △ Y = (X−Y) ∪ (Y−X).\nBy the difference law and commutativity,\nX △ Y = (X ∩ Yᶜ) ∪ (Xᶜ ∩ Y).",
    "By De Morgan’s law,\n(X △ Y)ᶜ = (X ∩ Yᶜ)ᶜ ∩ (Xᶜ ∩ Y)ᶜ.\nApplying it again and using double complementation gives\n(X △ Y)ᶜ = (Xᶜ ∪ Y) ∩ (X ∪ Yᶜ).",
    "By distributivity and commutativity,\n(X △ Y)ᶜ = (Xᶜ ∩ X) ∪ (Xᶜ ∩ Yᶜ) ∪ (X ∩ Y) ∪ (Y ∩ Yᶜ).\nBy the complement and identity laws,\n(X △ Y)ᶜ = (Xᶜ ∩ Yᶜ) ∪ (X ∩ Y).",
    "Let L = (A △ B) △ C.\nBy the formula for X △ Y, L = ((A △ B) ∩ Cᶜ) ∪ ((A △ B)ᶜ ∩ C).",
    "Substitute both formulas for A and B and distribute.\nL = (A ∩ Bᶜ ∩ Cᶜ) ∪ (Aᶜ ∩ B ∩ Cᶜ)\n∪ (Aᶜ ∩ Bᶜ ∩ C) ∪ (A ∩ B ∩ C).",
    "Now let R = A △ (B △ C).\nBy the formula for X △ Y, R = (A ∩ (B △ C)ᶜ) ∪ (Aᶜ ∩ (B △ C)).",
    "Substitute both formulas for B and C and distribute.\nR = (A ∩ Bᶜ ∩ Cᶜ) ∪ (A ∩ B ∩ C)\n∪ (Aᶜ ∩ B ∩ Cᶜ) ∪ (Aᶜ ∩ Bᶜ ∩ C).",
    "L and R have the same four terms.\nBy associativity and commutativity of union, L = R.\nHence (A △ B) △ C = A △ (B △ C)."
  ],
  "decoys": [
    "Only common elements lie outside the symmetric difference.\nThus (X △ Y)ᶜ = X ∩ Y.",
    "Repeated elements cancel even with three occurrences.\nThus (A △ B) △ C excludes all of A ∩ B ∩ C."
  ],
  "hints": [
    "Express the operation using intersections.",
    "Find the complement of the general formula.",
    "Look for complementary pairs after distribution.",
    "Expand only the outer operation on the left.",
    "Expand both inner terms on the left.",
    "Expand only the outer operation on the right.",
    "Expand both inner terms on the right.",
    "Compare the two unions without regard to order."
  ],
  "extras": [
    "The two inclusions give (A−B) ∩ (C−B) = (A ∩ C)−B.",
    "Since y ∈ B and B ⊆ C, we have y ∈ C.\nThus A ⊆ C under this extra hypothesis.",
    "Take any x ∈ A ∩ (B ∪ C).\nThen x ∈ A and x belongs to at least one of B and C.",
    "If x ∈ A, then A ⊆ B gives x ∈ B.\nThis contradicts x ∉ B, so x ∉ A."
  ]
};
