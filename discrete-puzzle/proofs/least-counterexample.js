document.currentScript.puzzle = {
  "claim": "Why is P(x) false?\nShow that P(x−1) is true if P(a) holds, then explain why this need not follow if P(a) is unknown.",
  "given": "Let a ∈ ℤ and let P be a predicate on ℤ.\nLet S = {n ∈ ℤ : n ≥ a and P(n) is false}.\nSuppose S ≠ ∅ and x = min S.",
  "steps": [
    "Since x ∈ S, we have x ≥ a and P(x) is false.",
    "Since x−1 < x, minimality gives x−1 ∉ S.\nThus either x−1 < a or P(x−1) is true.",
    "To rule out x−1 < a, suppose P(a) holds.\nThen x ≠ a, so x > a.\nSince x and a are integers, x−1 ≥ a.",
    "If P(x−1) were false, we would now have x−1 ∈ S, contradicting minimality.\nHence P(x−1) is true.",
    "If P(a) is unknown, it could be false.\nThen a ∈ S, so x = a since a bounds S below.",
    "In that case x−1 = a−1 < a, so x−1 ∉ S regardless of P(x−1).\nFor example, define P(n) for n ∈ ℤ by P(n) ⇔ n > a.\nThen S = {a} and P(x−1) is false since a−1 < a."
  ],
  "hints": [
    "Unpack membership of x in S.",
    "What are the two ways to stay out of S?",
    "Use P(a) to locate x relative to a.",
    "Can an eligible predecessor be a counterexample?",
    "Could the first allowed index itself fail?",
    "Try a predicate that holds only above a."
  ],
  "decoys": [
    "If P(a) is true, the lower bound a must be the least element of S.\nThus x = a.",
    "If P(a−1) were false, then a−1 ∈ S.\nThis contradicts the lower bound, so P(a−1) must be true."
  ],
  "extras": [
    "Suppose some integer greater than 1 fails at least one claim.\nLet S = {n ∈ ℤ : n > 1 and (¬F(n) or ¬D(n))}.",
    "For n = 2 the product is 1−1/2 = 1/2.\nThus P(2) holds.",
    "Let j = ⌊(k+1)/2⌋.\nSince 1 ≤ (k+1)/2 ≤ k and k is an integer, 1 ≤ j ≤ k.\nBy the hypothesis, b_{j} = 3t for some integer t.",
    "Hence B ⊆ f(f^{−1}(B)).\nCombining this with f(f^{−1}(B)) ⊆ B gives f(f^{−1}(B)) = B."
  ]
};
