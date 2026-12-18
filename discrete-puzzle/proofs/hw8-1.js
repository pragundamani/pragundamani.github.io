document.currentScript.puzzle = {
  "claim": "For prime p and integer r with 0 < r < p,\nprove p ∣ C(p,r), where C(p,r) means p choose r.",
  "steps": [
    "Let p be prime and r ∈ ℤ with 0 < r < p.\nThe count C(p,r) of r-element subsets of a p-element set is an integer.\nBy definition, C(p,r) = p! / [r!(p−r)!].",
    "r·C(p,r) = p! / [(r−1)!(p−r)!]\n= p·C(p−1,r−1).",
    "Since 0 ≤ r−1 ≤ p−1, C(p−1,r−1) is an integer.\nThus p ∣ r·C(p,r).",
    "Since 0 < r < p, we have p ∤ r.\nBy Euclid’s lemma, p ∣ C(p,r)."
  ],
  "decoys": [
    "Canceling the factorials gives r·C(p,r) = (p−1)·C(p−1,r−1).",
    "Since r is smaller than the prime p, gcd(p,r) = p."
  ],
  "hints": [
    "Start with the factorial definition.",
    "Remove one factor from each of two factorials.",
    "Check the remaining coefficient is integral.",
    "Which factor can the prime divide?"
  ],
  "extras": [
    "Suppose the decimal eventually repeats with period p ∈ ℤ⁺.\nThe repeating block must contain both 5 and 6.",
    "Both powers exceed 1.\nThe only prime factor of 2^{m} is 2.\nThe only prime factor of 7^{n} is 7.",
    "There are (p−1)−0+1 = p terms.\nExpanding gives S = pn² + 2n ∑_{j=0}^{p−1} j + ∑_{j=0}^{p−1} j².",
    "Let u,v ∈ ℤ satisfy (G∘F)(u) = (G∘F)(v).\nu = (G∘F)(u) = (G∘F)(v) = v\nThus G∘F is injective on ℤ."
  ]
};
