document.currentScript.puzzle = {
  "claim": "Using only elements, first show A ⊆ f^{−1}(f(A)), then f(f^{−1}(B)) ⊆ B.\nProve f^{−1}(f(A)) = A for one-to-one f.\nThen assume only that f is onto and prove f(f^{−1}(B)) = B.",
  "given": "Let f: X → Y, A ⊆ X and B ⊆ Y be arbitrary.",
  "steps": [
    "Take any x ∈ A.\nThen x ∈ X and f(x) ∈ f(A).\nThus x ∈ f^{−1}(f(A)), so A ⊆ f^{−1}(f(A)).",
    "Now take any y ∈ f(f^{−1}(B)).\nChoose u ∈ f^{−1}(B) with f(u) = y.",
    "Then u ∈ X and f(u) ∈ B, so y ∈ B.\nThus f(f^{−1}(B)) ⊆ B.\nBoth inclusions hold for every f.",
    "For the first reverse inclusion, suppose f is one-to-one.\nTake any x ∈ f^{−1}(f(A)).\nThen x ∈ X and f(x) ∈ f(A).",
    "Choose a ∈ A with f(a) = f(x).\nSince a, x ∈ X, injectivity gives x = a ∈ A.\nThus f^{−1}(f(A)) ⊆ A.\nWith the first inclusion this gives f^{−1}(f(A)) = A.",
    "For the other reverse inclusion, assume only that f is onto.\nTake any y ∈ B.\nSince y ∈ Y, there is an x ∈ X with f(x) = y.",
    "Since f(x) = y ∈ B, we have x ∈ f^{−1}(B).\nThus y = f(x) ∈ f(f^{−1}(B)).",
    "Hence B ⊆ f(f^{−1}(B)).\nCombining this with f(f^{−1}(B)) ⊆ B gives f(f^{−1}(B)) = B."
  ],
  "hints": [
    "Follow an element of A through f and back.",
    "Find a witness in the inner preimage.",
    "Translate membership in that preimage.",
    "Start the first reverse inclusion with an input.",
    "Compare two inputs with the same output.",
    "Which hypothesis supplies an input for any y ∈ B?",
    "Check where the chosen input lies.",
    "Combine the two inclusions involving B."
  ],
  "decoys": [
    "For one-to-one f, x ∈ f^{−1}(f(A)) means f(x) = f(a) for every a ∈ A.",
    "Since f is onto, each y ∈ B has exactly one x ∈ X with f(x) = y."
  ],
  "extras": [
    "The output a also comes from 2 ∈ B.\nF(A) − F(B) = {a} − {a} = ∅.",
    "Then f(A) = {1} = f(B), so f(A) ⊆ f(B).\nBut 0 ∈ A and 0 ∉ B, so A ⊈ B.\nThus the converse fails in general.",
    "Take any y ∈ f(A ∩ B).\nChoose x ∈ A ∩ B with f(x) = y.",
    "Suppose C ⊆ D and take any x ∈ f^{−1}(C).\nBy definition, x ∈ X and f(x) ∈ C."
  ]
};
