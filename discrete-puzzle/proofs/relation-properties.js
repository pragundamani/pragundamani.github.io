document.currentScript.puzzle = {
  "claim": "Compare F and D for reflexivity, symmetry and transitivity, in that order.\nCheck F before D for each property and justify every answer.",
  "given": "For m,n ∈ ℤ, m F n ⇔ 5 ∣ (m − n).\nFor m,n ∈ ℤ⁺, m D n ⇔ m ∣ n.",
  "steps": [
    "Let m ∈ ℤ be arbitrary.\nm − m = 0 = 5·0, so m F m.\nIf m ∈ ℤ⁺, then m ≠ 0 and m = m·1, so m D m.\nHence both relations are reflexive on their domains.",
    "Let m,n ∈ ℤ and suppose m F n.\nThen m − n = 5r for some r ∈ ℤ.\nn − m = 5(−r) with −r ∈ ℤ, so n F m.\nThus F is symmetric.",
    "In contrast, take 2,4 ∈ ℤ⁺.\n4 = 2·2, but 2/4 = 1/2 ∉ ℤ.\nThus 2 D 4 but not 4 D 2, so D is not symmetric.",
    "Let m,n,p ∈ ℤ and suppose m F n and n F p.\nThen m − n = 5a and n − p = 5b for some a,b ∈ ℤ.",
    "m − p = (m − n) + (n − p) = 5(a + b)\nSince a + b ∈ ℤ, m F p.\nThus F is transitive.",
    "Now let m,n,p ∈ ℤ⁺ and suppose m D n and n D p.\nThen n = mc and p = nd for some c,d ∈ ℤ.",
    "p = nd = (mc)d = m(cd)\nSince cd ∈ ℤ and m ≠ 0, m D p.\nThus D, like F, is transitive."
  ],
  "hints": [
    "Compare each integer with itself in both domains.",
    "Negate the difference and its multiplier.",
    "Try reversing a proper divisibility pair.",
    "Use separate multiples of 5 for the two differences.",
    "Add the differences to eliminate n.",
    "Use separate integer multipliers for the divisibility assumptions.",
    "Substitute for n and check the product."
  ],
  "decoys": [
    "Since 6 − 1 = 5 but 5 ∤ (−5), we have 6 F 1 but not 1 F 6.\nThus F is not symmetric.",
    "Take 2,6,3 ∈ ℤ⁺.\nSince 2 ∣ 6 and 3 ∣ 6 but 2 ∤ 3, D is not transitive."
  ],
  "extras": [
    "The arrows 0 → 1 → 3 → 0 form a cycle.\nEach of 0, 1 and 3 can therefore reach all three, including itself.",
    "Take x = 1, y = 2 and z = 1 in A.\nBoth (1,2) and (2,1) belong to R₄.",
    "Factoring the lower power gives\nd_{k+1} = 2·5^{k−1}(10·5 − 25)\n= 2·5^{k−1}·5² = 2·5^{k+1}.",
    "For each integer n ≥ 1, let P(n) assert all three sum formulas at n.\nWe use ordinary induction."
  ]
};
