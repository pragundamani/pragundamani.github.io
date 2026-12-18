document.currentScript.puzzle = {
  "claim": "Compare the two bases, then check the set step and the parity step in order.\nWhere does each induction fail?",
  "given": "For integers n ≥ 1, S(n) says all numbers in any n-element set of numbers are equal.\nE(n) says 3^{n}−2 is even.\nBoth arguments assert their base cases at n = 1 and take an arbitrary integer k ≥ 1.\nFor S(k+1), take a (k+1)-element set A = {a₁,…,a_{k+1}}.\nLet B = A − {a_{k+1}} and C = A − {a₂}.\nSince a₁ ∈ B ∩ C, the argument uses S(k) to conclude that every element of B ∪ C equals a₁.\nIt claims B ∪ C = A.\nAssuming E(k), the other argument calls 3^{k+1}−2 = (3^{k}−2)+2·3^{k} a sum of even numbers.",
  "steps": [
    "S(1) holds because a singleton has just one element.\nBut 3¹−2 = 1 = 2·0+1 is odd, so E(1) is false.",
    "To test the step from S(1) to S(2), take A = {1,2} with a₁ = 1 and a₂ = 2.\nAt k = 1, a_{k+1} = a₂, so B = C = {1}.",
    "Thus 2 ∉ B ∪ C, so B ∪ C ≠ A.\nApplying S(1) twice tells us nothing about 2.\nSince 1 ≠ 2, the set {1,2} disproves S(2).",
    "In contrast, for any integer k ≥ 1, the parity step adds an even number.\n(3^{k+1}−2)−(3^{k}−2) = (3−1)·3^{k} = 2·3^{k}.\nSince 3^{k} ∈ ℤ, E(k) implies E(k+1).",
    "The same step preserves the odd starting value’s parity.\nIndeed, 3^{n} is a product of n odd factors, so 3^{n}−2 is odd for every integer n ≥ 1.",
    "The set induction has a true base but fails at its first step.\nThe parity induction has a valid step but a false base."
  ],
  "hints": [
    "Test both claims at n = 1.",
    "Compare the two deletions when A = {1,2}.",
    "Which elements does the union cover?",
    "Subtract the expression at k from the one at k+1.",
    "What happens to the odd starting value’s parity when the step adds an even number?",
    "Contrast the base and step in each argument."
  ],
  "decoys": [
    "At k = 1, B = {a₁} and C = {a₂}.\nTheir union is A, but they lack a common element.",
    "The parity step fails for odd k ≥ 1.\nThen 3^{k} is odd, so 2·3^{k} is odd."
  ],
  "extras": [
    "The hypothesis covers k−1 only when 0 ≤ k−1 ≤ k, that is, k ≥ 1.\nAt k = 0 it gives only Q(0), not r^{−1} = 1.",
    "To test the implication, take X = Y = Z = ℤ, f = F and g = G.\nLet n ∈ ℤ be arbitrary.\n(G∘F)(n) = G(2n) = ⌊2n/2⌋ = ⌊n⌋ = n",
    "∏_{i=2}^{k+1} (1−1/i) = [∏_{i=2}^{k} (1−1/i)]·(1−1/(k+1))\n= (1/k)·(1−1/(k+1)) by the hypothesis.",
    "A − B = {1}, so F(A − B) = F({1}) = {a}."
  ]
};
