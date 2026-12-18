document.currentScript.puzzle = {
  "claim": "Draw a covering of a 4 × 6 checkerboard by nonoverlapping L-shaped trominoes.",
  "steps": [
    "Each L covers 3 squares, so we need (4·6)/3 = 8 pieces.\nUse one letter per piece, A through H.",
    "A B B C C D\nA A B C D D\nE E F G H H\nE F F G G H",
    "Each letter fills three corners of a 2 × 2 square, forming an L.\nEach cell has one letter, so the eight Ls cover all 24 cells once."
  ],
  "decoys": [
    "A A A C C D\nB B B C D D\nE E F G H H\nE F F G G H",
    "A B B C C D\nA A B C D D\nE F E G H H\nE F F G G H"
  ],
  "hints": [
    "Count the pieces and choose a labeling convention.",
    "Arrange the letters in four rows of six.",
    "Verify shape and full coverage."
  ],
  "extras": [
    "No age in this distribution occurs four times.\nHence four are not guaranteed, and the largest x is 3.",
    "If T had no even integer, then T ⊆ O.\nThis gives n + 1 = N(T) ≤ N(O) = n, a contradiction.\nThus T contains an even integer.",
    "Partition S into pairs with sum 15:\n{3,12}, {4,11}, {5,10}, {6,9}, {7,8}.",
    "Also, y ∈ A−B gives y ∉ B.\nHence y ∈ (A ∩ C)−B.\nThus (A−B) ∩ (C−B) ⊆ (A ∩ C)−B."
  ]
};
