document.currentScript.puzzle = {
  "claim": "Is R₄ transitive on A?\nJustify your answer and give a counterexample if not.",
  "given": "A = {0, 1, 2, 3} and R₄ = {(1,2), (2,1), (1,3), (3,1)}.",
  "steps": [
    "Take x = 1, y = 2 and z = 1 in A.\nBoth (1,2) and (2,1) belong to R₄.",
    "Transitivity would require (1,1) ∈ R₄, but (1,1) ∉ R₄.\nThus the triple (1,2,1) shows R₄ is not transitive."
  ],
  "decoys": [
    "Transitivity only applies to triples of distinct vertices.\nThus 1 → 2 → 1 cannot violate it.",
    "Every pair has a reverse, so R₄ is transitive."
  ],
  "hints": [
    "Find two arrows whose endpoints allow them to be joined.",
    "Check whether the direct arrow is present."
  ],
  "extras": [
    "Now let m,n,p ∈ ℤ⁺ and suppose m D n and n D p.\nThen n = mc and p = nd for some c,d ∈ ℤ.",
    "Rᵗ = {(0,0), (0,1), (0,2), (0,3),\n(1,0), (1,1), (1,2), (1,3),\n(2,2), (3,0), (3,1), (3,2), (3,3)}.",
    "√(k+1) < √k + 1/√(k+1)\n< S(k) + 1/√(k+1) = S(k+1).\nThus P(k+1) holds.",
    "If x ∈ B, then x ∈ A ∩ B.\nIf x ∈ C, then x ∈ A ∩ C.\nEither way, x ∈ (A ∩ B) ∪ (A ∩ C).\nThus A ∩ (B ∪ C) ⊆ (A ∩ B) ∪ (A ∩ C)."
  ]
};
