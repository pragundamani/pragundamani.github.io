document.currentScript.puzzle = {
  "claim": "Find 𝒫(𝒫(𝒫(∅))).",
  "steps": [
    "Since ∅ has only itself as a subset, 𝒫(∅) = {∅}.",
    "The subsets of this singleton are ∅ and the singleton itself.\nThus 𝒫(𝒫(∅)) = {∅, {∅}}.",
    "The two-element set has ∅, two singletons and itself as subsets.\n𝒫(𝒫(𝒫(∅))) = {∅, {∅}, {{∅}}, {∅, {∅}}}."
  ],
  "decoys": [
    "Since ∅ and {∅} are equal, 𝒫(𝒫(∅)) has just one element.",
    "Each power set adds exactly one element, so 𝒫(𝒫(𝒫(∅))) has three elements."
  ],
  "hints": [
    "Start with the innermost operation.",
    "Take the subsets of the first result.",
    "Keep each singleton distinct from its member."
  ],
  "extras": [
    "Let x ∈ ⋂_{i=1}^{∞} R_{i} be arbitrary.\nThen x ∈ R_{1}, so x ≥ 1.\nSuppose for contradiction that x > 1.",
    "If 2 ∈ B, then 2 = 10b−3 for some b ∈ ℤ.\nThis forces b = (2+3)/10 = 1/2 ∉ ℤ.\nThus 2 ∈ A but 2 ∉ B, so A ⊈ B.",
    "Conversely, let x ∈ (1, 2) be arbitrary.\nBoth x−1 and 2−x are positive.\nChoose the integer n = ⌈max{2, 1/(x−1), 1/(2−x)}⌉.",
    "{w,x,v} ∪ {u,y,q} ∪ {p,z} = {p,q,u,v,w,x,y,z} = S."
  ]
};
