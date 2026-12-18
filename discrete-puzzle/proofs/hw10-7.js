document.currentScript.puzzle = {
  "claim": "Write ⋃_{n=2}^{∞} [1+1/n, 2−1/n] as one interval.",
  "steps": [
    "For each integer n ≥ 2 let Iₙ = [1+1/n, 2−1/n].\nAs n increases, 1/n decreases, so I₂ ⊆ I₃ ⊆ I₄ ⊆ ⋯.",
    "For any x in the union, x ∈ Iₙ for some integer n ≥ 2.\nThen 1 < 1+1/n ≤ x ≤ 2−1/n < 2, so the union lies in (1, 2).",
    "Conversely, let x ∈ (1, 2) be arbitrary.\nBoth x−1 and 2−x are positive.\nChoose the integer n = ⌈max{2, 1/(x−1), 1/(2−x)}⌉.",
    "Then n ≥ 2, with 1/n ≤ x−1 and 1/n ≤ 2−x.\nHence 1+1/n ≤ x ≤ 2−1/n, so x ∈ Iₙ and x lies in the union.",
    "It follows that (1, 2) ⊆ ⋃_{n=2}^{∞} Iₙ.\nBoth inclusions give ⋃_{n=2}^{∞} Iₙ = (1, 2)."
  ],
  "decoys": [
    "Since each Iₙ is closed, the union contains both limiting endpoints.\nThus ⋃_{n=2}^{∞} Iₙ = [1, 2].",
    "The intervals shrink as n increases, so their union is I₂ = {3/2}."
  ],
  "hints": [
    "Track how both endpoints move.",
    "Can either limiting endpoint occur?",
    "Choose an index using both distances to the endpoints.",
    "Check the two inequalities for this index.",
    "Combine both inclusions."
  ],
  "extras": [
    "y = 10b−3 = 10b−5+2 = 5(2b−1)+2.\nSince 2b−1 ∈ ℤ, y ∈ A.\nHence B ⊆ A.",
    "Let x ∈ ⋂_{i=1}^{∞} R_{i} be arbitrary.\nThen x ∈ R_{1}, so x ≥ 1.\nSuppose for contradiction that x > 1.",
    "Draw separate circles A on the left and C on the right.\nLeave a gap so A ∩ C = ∅.",
    "Each block is a subset of S.\nThe elements w, u and p witness that the respective blocks are nonempty."
  ]
};
