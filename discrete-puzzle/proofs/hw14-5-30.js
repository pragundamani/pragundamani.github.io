document.currentScript.puzzle = {
  "claim": "A class has 40 students aged 17 through 34 in whole years.\nWhat is the largest x for which at least x students must have the same age?",
  "steps": [
    "Group the students by age.\nThere are 34 − 17 + 1 = 18 possible ages.",
    "40 > 2 · 18 = 36.\nBy the Pigeonhole Principle, some age occurs at least three times.",
    "Put three students at each of four ages and two at each other age.\n4 · 3 + 14 · 2 = 40.",
    "No age in this distribution occurs four times.\nHence four are not guaranteed, and the largest x is 3."
  ],
  "decoys": [
    "There are 34 − 17 = 17 possible ages.",
    "The four students beyond 36 must all have the same age, so x ≥ 4."
  ],
  "hints": [
    "Count both endpoints of the age range.",
    "Find the first group size that is forced.",
    "Construct a distribution with a small maximum group size.",
    "Use the distribution to establish sharpness."
  ],
  "extras": [
    "Partition S into pairs with sum 15:\n{3,12}, {4,11}, {5,10}, {6,9}, {7,8}.",
    "Choosing all these n + 1 distinct even integers gives no odd integer.\nHence n + 1 choices do not suffice.",
    "Each L covers 3 squares, so we need (4·6)/3 = 8 pieces.\nUse one letter per piece, A through H.",
    "For the other reverse inclusion, assume only that f is onto.\nTake any y ∈ B.\nSince y ∈ Y, there is an x ∈ X with f(x) = y."
  ]
};
