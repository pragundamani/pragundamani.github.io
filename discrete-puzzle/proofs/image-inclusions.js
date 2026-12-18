document.currentScript.puzzle = {
  "claim": "Does A ⊆ B imply f(A) ⊆ f(B) for every f?\nTest the converse f(A) ⊆ f(B) ⇒ A ⊆ B first in general, then for injective f.\nProve true claims by the element method only and disprove false ones by counterexample.",
  "given": "Let X and Y be arbitrary sets.\nThis includes the case of nonempty subsets X, Y of a universe U.\nLet f: X → Y and A, B ⊆ X.",
  "steps": [
    "Suppose A ⊆ B and take any y ∈ f(A).\nChoose a ∈ A with f(a) = y.",
    "Since A ⊆ B, the same a lies in B.\nThus y = f(a) ∈ f(B).\nSince y was arbitrary, f(A) ⊆ f(B) for every f.",
    "To test the converse, let U = X = Y = {0, 1}.\nDefine f: X → Y by f(0) = f(1) = 1.\nTake A = {0} and B = {1}, both subsets of X.",
    "Then f(A) = {1} = f(B), so f(A) ⊆ f(B).\nBut 0 ∈ A and 0 ∉ B, so A ⊈ B.\nThus the converse fails in general.",
    "Now let X, Y be arbitrary and f: X → Y be injective.\nSuppose A, B ⊆ X satisfy f(A) ⊆ f(B).\nTake any a ∈ A.",
    "Then f(a) ∈ f(A), so f(a) ∈ f(B).\nChoose b ∈ B with f(b) = f(a).",
    "Since a, b ∈ X, injectivity gives a = b, so a ∈ B.\nThus A ⊆ B, proving the converse for injective f."
  ],
  "hints": [
    "Find an input for an arbitrary output in f(A).",
    "Use the same input in the larger set.",
    "Can distinct inputs have the same output?",
    "Compare the images, then check where 0 lies.",
    "Choose an input from A under the new hypotheses.",
    "Use f(A) ⊆ f(B) to find a second witness.",
    "Compare the two inputs using injectivity."
  ],
  "decoys": [
    "In the example, 0 ∉ B, so 1 = f(0) ∉ f(B).\nThus f(A) ⊈ f(B).",
    "For injective f, f(A) ⊆ f(B) gives each b ∈ B some a ∈ A with f(a) = f(b).\nThus B ⊆ A."
  ],
  "extras": [
    "The output a also comes from 2 ∈ B.\nF(A) − F(B) = {a} − {a} = ∅.",
    "Now take arbitrary C, D ⊆ Y and any x ∈ f^{−1}(C) ∪ f^{−1}(D).\nThen x ∈ f^{−1}(C) or x ∈ f^{−1}(D).",
    "Then y ∈ f(A) and y ∈ f(B).\nChoose u ∈ A and v ∈ B with f(u) = y = f(v).",
    "For the other reverse inclusion, assume only that f is onto.\nTake any y ∈ B.\nSince y ∈ Y, there is an x ∈ X with f(x) = y."
  ]
};
