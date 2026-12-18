document.currentScript.puzzle = {
  "claim": "Choose six distinct integers from S = {3, 4, …, 12}.\nMust two of them sum to 15? Explain.",
  "steps": [
    "Partition S into pairs with sum 15:\n{3,12}, {4,11}, {5,10}, {6,9}, {7,8}.",
    "Assign each chosen integer to its pair.\nThere are six chosen integers and five pairs.",
    "By the Pigeonhole Principle, one pair contains two chosen integers.\nThey are distinct, so both members were chosen and their sum is 15."
  ],
  "decoys": [
    "The six integers 3, 4, 5, 6, 7, 8 contain no pair summing to 15.",
    "All six chosen integers must form three pairs summing to 15."
  ],
  "hints": [
    "Match each integer with its complement.",
    "Count the selections and the groups.",
    "What does sharing a pair mean here?"
  ],
  "extras": [
    "No age in this distribution occurs four times.\nHence four are not guaranteed, and the largest x is 3.",
    "Each L covers 3 squares, so we need (4·6)/3 = 8 pieces.\nUse one letter per piece, A through H.",
    "If T had no even integer, then T ⊆ O.\nThis gives n + 1 = N(T) ≤ N(O) = n, a contradiction.\nThus T contains an even integer.",
    "Applying A ⊆ B with t = z gives z ∈ B.\nSince z ∈ C as well, z ∈ B ∩ C.\nThus A ∩ C ⊆ B ∩ C for every C ⊆ U."
  ]
};
