document.currentScript.puzzle = {
  "claim": "Prove A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C) by both inclusions.\nThen swap ∩ and ∪ and verify A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C) by Venn shading.",
  "given": "Let A, B, C ⊆ U be arbitrary.",
  "steps": [
    "Take any x ∈ A ∩ (B ∪ C).\nThen x ∈ A and x belongs to at least one of B and C.",
    "If x ∈ B, then x ∈ A ∩ B.\nIf x ∈ C, then x ∈ A ∩ C.\nEither way, x ∈ (A ∩ B) ∪ (A ∩ C).\nThus A ∩ (B ∪ C) ⊆ (A ∩ B) ∪ (A ∩ C).",
    "For the reverse inclusion, take any y ∈ (A ∩ B) ∪ (A ∩ C).\nThen y ∈ A ∩ B or y ∈ A ∩ C.\nBoth alternatives give y ∈ A and y ∈ B ∪ C.",
    "So y ∈ A ∩ (B ∪ C).\nHence (A ∩ B) ∪ (A ∩ C) ⊆ A ∩ (B ∪ C).\nThe two inclusions give A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C).",
    "After swapping ∩ and ∪, draw two identical Venn diagrams for A, B and C in U.\nFor A ∪ (B ∩ C), shade all of A and the overlap B ∩ C on the first diagram.",
    "On the second diagram, mark A ∪ B and A ∪ C separately.\nKeep only the regions marked twice.",
    "In the first law membership in A was required.\nHere all of A is marked twice.\nOutside A, both marks appear exactly where B and C overlap.\nThe shadings match, so A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)."
  ],
  "hints": [
    "Unpack the intersection on the left.",
    "Pair membership in A with each alternative.",
    "What do both intersections on the right require?",
    "Finish the reverse inclusion and combine the two.",
    "Shade the two parts of the new union.",
    "How does the outer intersection affect the marks?",
    "Compare the regions inside and outside A."
  ],
  "decoys": [
    "Since x ∈ B ∪ C, we have both x ∈ B and x ∈ C.\nThus x ∈ (A ∩ B) ∩ (A ∩ C).",
    "The region inside A alone gets just one mark.\nDiscard it on the second diagram."
  ],
  "extras": [
    "Let A, B ⊆ U satisfy A ⊆ B.\nTake any x ∈ Bᶜ.\nThen x ∈ U and x ∉ B.",
    "By associativity and commutativity,\nD = (A ∩ A) ∩ ((B ∪ C) ∩ Bᶜ).\nBy idempotence, D = A ∩ ((B ∪ C) ∩ Bᶜ).",
    "Use commutativity and distribute A over the union.\n(Aᶜ ∪ Bᶜ) ∩ A = (A ∩ Aᶜ) ∪ (A ∩ Bᶜ).",
    "But x ∈ A − B gives x ∉ B, contradicting x ∈ B.\nThus (A − C) ∩ (B − C) ∩ (A − B) = ∅."
  ]
};
