document.currentScript.puzzle = {
  "claim": "Draw a Venn diagram for A ∩ B ≠ ∅, B ∩ C ≠ ∅, A ∩ C = ∅, A ⊈ B and C ⊈ B.",
  "steps": [
    "Draw separate circles A on the left and C on the right.\nLeave a gap so A ∩ C = ∅.",
    "Draw an oval B across the gap with ends at the centers of A and C.\nOn the center line of each circle mark one point in B and one outside B.",
    "Read the points and boundaries from left to right through the centers:\nA⟦ ● B⟦ ● ⟧A C⟦ ● ⟧B ● ⟧C\nThe inner points show A ∩ B ≠ ∅ and B ∩ C ≠ ∅.\nThe outer points show A ⊈ B and C ⊈ B."
  ],
  "decoys": [
    "Draw one point in all three circles.\nThis gives both required overlaps while keeping A ∩ C empty.",
    "Draw B enclosing A and C entirely.\nSince A and C are separate, neither is a subset of B."
  ],
  "hints": [
    "Start with the pair that must not meet.",
    "Which regions must have points?",
    "Check both overlaps and both failed inclusions."
  ],
  "extras": [
    "It follows that (1, 2) ⊆ ⋃_{n=2}^{∞} Iₙ.\nBoth inclusions give ⋃_{n=2}^{∞} Iₙ = (1, 2).",
    "Then 1+1/i < x, so x ∉ R_{i}, contradicting membership in every R_{i}.\nThus x = 1, and ⋂_{i=1}^{∞} R_{i} = {1}.",
    "For the reverse inclusion, let y ∈ B be arbitrary.\nThen y = 10b−3 for some b ∈ ℤ.",
    "The subsets of this singleton are ∅ and the singleton itself.\nThus 𝒫(𝒫(∅)) = {∅, {∅}}."
  ]
};
