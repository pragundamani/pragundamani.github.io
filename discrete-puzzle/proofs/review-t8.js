document.currentScript.puzzle = {
  "claim": "Use strong induction only to prove that for every integer n ≥ 1,\nc_{n} = 5·3^{n} + 7·2^{n}.",
  "given": "c₁ = 12, c₂ = 29 and c_{j} = 5c_{j−1} − 6c_{j−2} for integers j ≥ 3.",
  "steps": [
    "At n = 1, the printed formula gives 5·3 + 7·2 = 29 ≠ 12 = c₁.\nAt n = 2, it gives 5·9 + 7·4 = 73 ≠ 29 = c₂.\nThe claim is false, so no strong induction proof exists.",
    "For integers n ≥ 1, let P(n) be the corrected identity\nc_{n} = 5·3^{n−1} + 7·2^{n−1}.\nWe prove this identity by strong induction.",
    "5·3⁰ + 7·2⁰ = 12 = c₁.\n5·3¹ + 7·2¹ = 29 = c₂.\nThus P(1) and P(2) hold.",
    "Let k ≥ 2 be an arbitrary integer.\nAssume c_{i} = 5·3^{i−1} + 7·2^{i−1} for all integers 1 ≤ i ≤ k.\nWe must show c_{k+1} = 5·3^{k} + 7·2^{k}.",
    "Since k+1 ≥ 3 and 1 ≤ k−1 < k, the recurrence and hypothesis give\nc_{k+1} = 5c_{k} − 6c_{k−1}\n= 5(5·3^{k−1} + 7·2^{k−1}) − 6(5·3^{k−2} + 7·2^{k−2}).",
    "Grouping the powers of each base gives\nc_{k+1} = 5·3^{k−2}(5·3−6) + 7·2^{k−2}(5·2−6)\n= 5·3^{k−2}·9 + 7·2^{k−2}·4\n= 5·3^{k} + 7·2^{k}.",
    "Thus P(k+1) holds.\nBy strong induction, P(n) holds for all integers n ≥ 1.\nApplying it at n+1 gives c_{n+1} = 5·3^{n} + 7·2^{n}.\nBoth powers increase, so c_{n+1} > c_{n}."
  ],
  "decoys": [
    "At n = 1, the printed expression equals 29 = c₂.\nThis verifies the required equality for c₁.",
    "Applying the recurrence at index k+1 gives\nc_{k+1} = 5c_{k} + 6c_{k−1}."
  ],
  "hints": [
    "Test the printed formula at the starting indices.",
    "Align the powers with the starting index.",
    "Check both initial values with the same indexing.",
    "State the full hypothesis and the next target.",
    "Justify both substitutions into the recurrence.",
    "Group like bases before simplifying.",
    "Identify exactly which formula was proved."
  ],
  "extras": [
    "Let k ≥ 1 be an arbitrary integer.\nAssume d_{i} = 2·5^{i} for every integer i with 0 ≤ i ≤ k.\nWe must show d_{k+1} = 2·5^{k+1}.",
    "Let j = ⌊(k+1)/2⌋.\nSince 1 ≤ (k+1)/2 ≤ k and k is an integer, 1 ≤ j ≤ k.\nBy the hypothesis, b_{j} = 3t for some integer t.",
    "For integers n ≥ 0, let P(n) mean f_{n} = (φ^{n+1} − ψ^{n+1})/√5.\nWe use strong induction.",
    "For integers n ≥ 0, let P(n) state that 2 ∣ b_{n}.\nWe use strong induction."
  ]
};
