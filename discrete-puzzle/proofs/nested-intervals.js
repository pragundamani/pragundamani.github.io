document.currentScript.puzzle = {
  "claim": "Find, in order, ⋃_{i=1}^{n} R_{i}, ⋂_{i=1}^{n} R_{i} and ⋂_{i=1}^{∞} R_{i}.",
  "given": "For every positive integer i, let R_{i} = [1, 1+1/i] ⊆ ℝ.\nLet n be a positive integer.",
  "steps": [
    "For every integer i with 1 ≤ i ≤ n, we have 1/n ≤ 1/i ≤ 1.\nSince all left endpoints are 1, R_{n} ⊆ R_{i} ⊆ R_{1} = [1, 2].",
    "Every point of the finite union lies in some R_{i} with 1 ≤ i ≤ n, hence in R_{1}.\nSince n ≥ 1, the index i = 1 puts all of R_{1} in the union.\nThus ⋃_{i=1}^{n} R_{i} = [1, 2].",
    "Every point of the finite intersection lies in R_{n} since i = n occurs.\nConversely, R_{n} ⊆ R_{i} for every integer i with 1 ≤ i ≤ n.\nThus ⋂_{i=1}^{n} R_{i} = R_{n} = [1, 1+1/n].",
    "For every positive integer i, 1 ≤ 1 ≤ 1+1/i.\nThus 1 ∈ R_{i} for every such i, so 1 ∈ ⋂_{i=1}^{∞} R_{i}.",
    "Let x ∈ ⋂_{i=1}^{∞} R_{i} be arbitrary.\nThen x ∈ R_{1}, so x ≥ 1.\nSuppose for contradiction that x > 1.",
    "Choose i = ⌊1/(x−1)⌋+1.\nThis positive integer satisfies i > 1/(x−1), so 1/i < x−1.",
    "Then 1+1/i < x, so x ∉ R_{i}, contradicting membership in every R_{i}.\nThus x = 1, and ⋂_{i=1}^{∞} R_{i} = {1}."
  ],
  "hints": [
    "Compare the right endpoints for all indices through n.",
    "Which index gives the largest interval?",
    "Which interval lies inside all the others through n?",
    "Check the shared left endpoint for every positive index.",
    "What other points could belong to every interval?",
    "Choose an integer larger than the reciprocal of x−1.",
    "Compare the chosen right endpoint with x."
  ],
  "decoys": [
    "A common point must lie strictly below the smallest right endpoint.\nThus ⋂_{i=1}^{n} R_{i} = [1, 1+1/n).",
    "Since 3/2 = 1+1/2, we have 3/2 ∈ R_{2}.\nThus 3/2 ∈ ⋂_{i=1}^{∞} R_{i}."
  ],
  "extras": [
    "Each block is a subset of S.\nThe elements w, u and p witness that the respective blocks are nonempty.",
    "y = 10b−3 = 10b−5+2 = 5(2b−1)+2.\nSince 2b−1 ∈ ℤ, y ∈ A.\nHence B ⊆ A.",
    "For each integer n ≥ 2 let Iₙ = [1+1/n, 2−1/n].\nAs n increases, 1/n decreases, so I₂ ⊆ I₃ ⊆ I₄ ⊆ ⋯.",
    "The subsets of this singleton are ∅ and the singleton itself.\nThus 𝒫(𝒫(∅)) = {∅, {∅}}."
  ]
};
