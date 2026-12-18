document.currentScript.puzzle = {
  "claim": "Use mathematical induction to show that for every integer n ≥ 28,\nyou can buy exactly n stamps in packages of 5 or 8.",
  "steps": [
    "For integers n ≥ 28, let P(n) mean that n = 5x+8y\nfor some nonnegative integers x,y.\nWe use strong induction.",
    "The first three totals are possible:\n28 = 4·5+8.\n29 = 5+3·8.\n30 = 6·5.",
    "31 = 3·5+2·8.\n32 = 4·8.\nThus P(28) through P(32) hold.",
    "Let k ≥ 32 be an arbitrary integer.\nFor each integer i with 28 ≤ i ≤ k, assume P(i):\ni = 5x+8y for some nonnegative integers x,y.\nWe must show k+1 = 5u+8v for some nonnegative integers u,v.",
    "Since k ≥ 32, 28 ≤ (k+1)−5 = k−4 ≤ k.\nBy the hypothesis, k−4 = 5x+8y for some nonnegative integers x,y.",
    "k+1 = (k−4)+5 = 5(x+1)+8y.\nSince x+1 and y are nonnegative integers, P(k+1) holds.",
    "By strong induction, every integer total n ≥ 28 is obtainable."
  ],
  "decoys": [
    "For every k ≥ 32, we have 28 ≤ (k+1)−8 ≤ k.",
    "The total 31 comes from two packages of 5 and three of 8.\n31 = 2·5+3·8."
  ],
  "hints": [
    "Express feasibility with integer witnesses.",
    "Build the first three totals from whole packages.",
    "Finish a block as long as the smaller package size.",
    "Include the full interval in the hypothesis.",
    "Remove one smaller package and check both bounds.",
    "Put that package back.",
    "State which totals are covered."
  ],
  "extras": [
    "Thus P(k+1) holds.\nBy strong induction, P(n) holds for every integer n ≥ 0.",
    "Let k ≥ 2 be an arbitrary integer.\nAssume 3 ∣ b_{i} for every integer i with 1 ≤ i ≤ k.\nWe must show 3 ∣ b_{k+1}.",
    "Let k ≥ 1 be an arbitrary integer.\nAssume d_{i} = 2·5^{i} for every integer i with 0 ≤ i ≤ k.\nWe must show d_{k+1} = 2·5^{k+1}.",
    "For integers n ≥ 1, let P(n) be the corrected identity\nc_{n} = 5·3^{n−1} + 7·2^{n−1}.\nWe prove this identity by strong induction."
  ]
};
