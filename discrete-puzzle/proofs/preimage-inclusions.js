document.currentScript.puzzle = {
  "claim": "By the element method only, prove C ⊆ D ⇒ f^{−1}(C) ⊆ f^{−1}(D).\nNow drop the assumption C ⊆ D.\nUse the same argument to prove f^{−1}(C) ∪ f^{−1}(D) ⊆ f^{−1}(C ∪ D).",
  "given": "Let X and Y be arbitrary sets.\nThis includes the case of nonempty subsets X, Y of a universe U.\nLet f: X → Y and C, D ⊆ Y.",
  "steps": [
    "Suppose C ⊆ D and take any x ∈ f^{−1}(C).\nBy definition, x ∈ X and f(x) ∈ C.",
    "Since C ⊆ D, we have f(x) ∈ D.\nThus x ∈ f^{−1}(D).\nSince x was arbitrary, f^{−1}(C) ⊆ f^{−1}(D) for every f.",
    "Now take arbitrary C, D ⊆ Y and any x ∈ f^{−1}(C) ∪ f^{−1}(D).\nThen x ∈ f^{−1}(C) or x ∈ f^{−1}(D).",
    "Choose E ∈ {C, D} with x ∈ f^{−1}(E).\nEvery y ∈ E lies in C or D, so E ⊆ C ∪ D.",
    "Apply the first argument to E ⊆ C ∪ D.\nWe have x ∈ X and f(x) ∈ E ⊆ C ∪ D, so x ∈ f^{−1}(C ∪ D).\nHence f^{−1}(C) ∪ f^{−1}(D) ⊆ f^{−1}(C ∪ D)."
  ],
  "hints": [
    "Translate membership in the smaller preimage.",
    "Use C ⊆ D on the output and return to the input.",
    "Drop the nesting assumption and unpack the union.",
    "Which of the two sets contains the output?",
    "Repeat the preimage argument with the union as the larger set."
  ],
  "decoys": [
    "Taking preimages reverses inclusion.\nThus C ⊆ D implies f^{−1}(D) ⊆ f^{−1}(C) for every f.",
    "For any x ∈ f^{−1}(C) ∪ f^{−1}(D), both f(x) ∈ C and f(x) ∈ D must hold.\nThus f(x) ∈ C ∩ D."
  ],
  "extras": [
    "A − B = {1}, so F(A − B) = F({1}) = {a}.",
    "Then y ∈ f(A) and y ∈ f(B).\nChoose u ∈ A and v ∈ B with f(u) = y = f(v).",
    "Suppose A ⊆ B and take any y ∈ f(A).\nChoose a ∈ A with f(a) = y.",
    "For the first reverse inclusion, suppose f is one-to-one.\nTake any x ∈ f^{−1}(f(A)).\nThen x ∈ X and f(x) ∈ f(A)."
  ]
};
