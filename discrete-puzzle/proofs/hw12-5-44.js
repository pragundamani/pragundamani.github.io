document.currentScript.puzzle = {
  "claim": "Let F: X → Y and A, B ⊆ X.\nDoes F(A − B) = F(A) − F(B) hold for every F?\nJustify.",
  "steps": [
    "Choose X = {1, 2}, Y = {a} and F(1) = F(2) = a.\nThis defines a function X → Y.\nTake A = {1, 2} and B = {2}, both subsets of X.",
    "A − B = {1}, so F(A − B) = F({1}) = {a}.",
    "The output a also comes from 2 ∈ B.\nF(A) − F(B) = {a} − {a} = ∅.",
    "Since {a} ≠ ∅, F(A − B) ≠ F(A) − F(B).\nThis counterexample disproves the universal equality."
  ],
  "decoys": [
    "Because F(1) = F(2), this rule fails to define a function on {1, 2}.",
    "Take A = {1, 2}, B = {2} and F(1) = F(2) = a.\nRemoving one copy of a leaves F(A) − F(B) = {a}."
  ],
  "hints": [
    "Test distinct inputs with the same output.",
    "Subtract the sets before taking the image.",
    "Now take images before subtracting.",
    "Compare the two sets and answer the universal question."
  ],
  "extras": [
    "Now take arbitrary C, D ⊆ Y and any x ∈ f^{−1}(C) ∪ f^{−1}(D).\nThen x ∈ f^{−1}(C) or x ∈ f^{−1}(D).",
    "Now take any y ∈ f(f^{−1}(B)).\nChoose u ∈ f^{−1}(B) with f(u) = y.",
    "Since x ∈ A and x ∈ B, the same x gives y ∈ f(A) and y ∈ f(B).\nThus y ∈ f(A) ∩ f(B).\nHence f(A ∩ B) ⊆ f(A) ∩ f(B) for every f.",
    "Since a, b ∈ X, injectivity gives a = b, so a ∈ B.\nThus A ⊆ B, proving the converse for injective f."
  ]
};
