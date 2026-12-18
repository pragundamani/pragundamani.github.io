document.currentScript.puzzle = {
  "claim": "Does the given collection partition S? Explain.",
  "given": "S = {p,q,u,v,w,x,y,z}.\nCollection: {{w,x,v}, {u,y,q}, {p,z}}.",
  "steps": [
    "Each block is a subset of S.\nThe elements w, u and p witness that the respective blocks are nonempty.",
    "{w,x,v} ∪ {u,y,q} ∪ {p,z} = {p,q,u,v,w,x,y,z} = S.",
    "{w,x,v} ∩ {u,y,q} = ∅.\n{w,x,v} ∩ {p,z} = ∅.\n{u,y,q} ∩ {p,z} = ∅.\nThese nonempty blocks are pairwise disjoint and cover S, so they partition S."
  ],
  "decoys": [
    "The element q is absent from all three blocks.",
    "The first and second blocks share v, so they are not disjoint."
  ],
  "hints": [
    "Check membership and nonemptiness first.",
    "Collect the letters from the blocks.",
    "Check for repeated letters across blocks."
  ],
  "extras": [
    "Then n ≥ 2, with 1/n ≤ x−1 and 1/n ≤ 2−x.\nHence 1+1/n ≤ x ≤ 2−1/n, so x ∈ Iₙ and x lies in the union.",
    "Then 1+1/i < x, so x ∉ R_{i}, contradicting membership in every R_{i}.\nThus x = 1, and ⋂_{i=1}^{∞} R_{i} = {1}.",
    "The subsets of this singleton are ∅ and the singleton itself.\nThus 𝒫(𝒫(∅)) = {∅, {∅}}.",
    "For the same y, we have y = 10b−3 = 10(b−1)+7.\nSince b−1 ∈ ℤ, y ∈ C.\nThus B ⊆ C."
  ]
};
