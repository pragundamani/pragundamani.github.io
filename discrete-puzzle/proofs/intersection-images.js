document.currentScript.puzzle = {
  "claim": "Use the element method only.\nFirst prove f(A ∩ B) ⊆ f(A) ∩ f(B) for every f.\nTest the reverse inclusion in general, giving a counterexample if false.\nThen prove the reverse inclusion and deduce equality for injective f.",
  "given": "Let X and Y be arbitrary sets.\nThis includes the case of nonempty subsets X, Y of a universe U.\nLet f: X → Y and A, B ⊆ X.",
  "steps": [
    "Take any y ∈ f(A ∩ B).\nChoose x ∈ A ∩ B with f(x) = y.",
    "Since x ∈ A and x ∈ B, the same x gives y ∈ f(A) and y ∈ f(B).\nThus y ∈ f(A) ∩ f(B).\nHence f(A ∩ B) ⊆ f(A) ∩ f(B) for every f.",
    "To test the reverse inclusion, let U = {0, 1, 2}, X = {1, 2} and Y = {0}.\nDefine f: X → Y by f(1) = f(2) = 0.\nTake A = {1} and B = {2}, both subsets of X.",
    "Then f(A) = {0} = f(B), so 0 ∈ f(A) ∩ f(B).\nBut A ∩ B = ∅, so no input there maps to 0.\nThus 0 ∉ f(A ∩ B), disproving the reverse inclusion.",
    "Now let X, Y be arbitrary and f: X → Y be injective.\nFix any A, B ⊆ X and take any y ∈ f(A) ∩ f(B).",
    "Then y ∈ f(A) and y ∈ f(B).\nChoose u ∈ A and v ∈ B with f(u) = y = f(v).",
    "Since u, v ∈ X, injectivity gives u = v.\nThus u ∈ A ∩ B, so y = f(u) ∈ f(A ∩ B).",
    "Hence f(A) ∩ f(B) ⊆ f(A ∩ B) for injective f.\nTogether with the first inclusion, this gives f(A ∩ B) = f(A) ∩ f(B)."
  ],
  "hints": [
    "Find an input in the intersection.",
    "Use that input for both images.",
    "Try disjoint sets whose images share an output.",
    "Does the shared output come from the intersection?",
    "Start the reverse inclusion again with injectivity.",
    "Choose a witness for each image separately.",
    "Compare the witnesses and locate the common input.",
    "Combine the reverse inclusion with the general one."
  ],
  "decoys": [
    "In the example, f is constant with value 0.\nThus f(A ∩ B) = f(∅) = {0}.",
    "Since u ∈ A and v ∈ B, we must have u ≠ v.\nThus an injective f always gives f(A) ∩ f(B) = ∅."
  ],
  "extras": [
    "For the first reverse inclusion, suppose f is one-to-one.\nTake any x ∈ f^{−1}(f(A)).\nThen x ∈ X and f(x) ∈ f(A).",
    "To test the converse, let U = X = Y = {0, 1}.\nDefine f: X → Y by f(0) = f(1) = 1.\nTake A = {0} and B = {1}, both subsets of X.",
    "The output a also comes from 2 ∈ B.\nF(A) − F(B) = {a} − {a} = ∅.",
    "Suppose C ⊆ D and take any x ∈ f^{−1}(C).\nBy definition, x ∈ X and f(x) ∈ C."
  ]
};
