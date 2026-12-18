document.currentScript.puzzle = {
  "claim": "Prove A ∪ B ⊆ B.\nThen decide these questions in order:\nFor C ⊆ U with B ⊆ C, must A ⊆ C?\nFor arbitrary C ⊆ U, must A ∩ C ⊆ B ∩ C?",
  "given": "Let U be a set and A, B ⊆ U with A ⊆ B.\nUse only direct element proofs from definitions for true claims.\nFor any false claim, prove its negation.",
  "steps": [
    "Take any x ∈ A ∪ B.\nBy definition, x ∈ A or x ∈ B.",
    "By definition, A ⊆ B means t ∈ A implies t ∈ B for every t ∈ U.\nThus x ∈ A gives x ∈ B, and the other alternative already gives x ∈ B.\nIn either case x ∈ B, so A ∪ B ⊆ B.",
    "Now take any C ⊆ U with B ⊆ C.\nTake any y ∈ A.\nThe same implication with t = y gives y ∈ B.",
    "Since y ∈ B and B ⊆ C, we have y ∈ C.\nThus A ⊆ C under this extra hypothesis.",
    "Now let C ⊆ U be arbitrary, without assuming B ⊆ C.\nTake any z ∈ A ∩ C.\nBy definition, z ∈ A and z ∈ C.",
    "Applying A ⊆ B with t = z gives z ∈ B.\nSince z ∈ C as well, z ∈ B ∩ C.\nThus A ∩ C ⊆ B ∩ C for every C ⊆ U."
  ],
  "hints": [
    "Translate union membership into alternatives.",
    "Use A ⊆ B on the first alternative.",
    "Assume the extra inclusion and start with a member of A.",
    "Apply the extra inclusion to the same element.",
    "Drop the extra hypothesis and unpack A ∩ C.",
    "Keep membership in C while passing from A to B."
  ],
  "decoys": [
    "Since x ∈ A ∪ B, both x ∈ A and x ∈ B must hold.\nThus A ∪ B ⊆ A.",
    "Since A ⊆ B, every element of B ∩ C belongs to A and C.\nHence B ∩ C ⊆ A ∩ C."
  ],
  "extras": [
    "If x ∈ B, then x ∈ A ∩ B.\nIf x ∈ C, then x ∈ A ∩ C.\nEither way, x ∈ (A ∩ B) ∪ (A ∩ C).\nThus A ∩ (B ∪ C) ⊆ (A ∩ B) ∪ (A ∩ C).",
    "Now let R = A △ (B △ C).\nBy the formula for X △ Y, R = (A ∩ (B △ C)ᶜ) ∪ (Aᶜ ∩ (B △ C)).",
    "Since x ∈ U, we have x ∈ Aᶜ and x ∈ Bᶜ.\nIn particular, x ∈ Aᶜ ∪ Bᶜ.\nThus (A ∪ B)ᶜ ⊆ Aᶜ ∪ Bᶜ.",
    "Use commutativity and distribute A over the union.\n(Aᶜ ∪ Bᶜ) ∩ A = (A ∩ Aᶜ) ∪ (A ∩ Bᶜ)."
  ]
};
