document.currentScript.puzzle = {
  "claim": "Prove or disprove, in order, A ⊆ B, B ⊆ A and B = C.",
  "given": "A = {5a+2 : a ∈ ℤ}, B = {10b−3 : b ∈ ℤ},\nC = {10c+7 : c ∈ ℤ}.",
  "steps": [
    "Take a = 0 ∈ ℤ.\nThen 2 = 5(0)+2, so 2 ∈ A.",
    "If 2 ∈ B, then 2 = 10b−3 for some b ∈ ℤ.\nThis forces b = (2+3)/10 = 1/2 ∉ ℤ.\nThus 2 ∈ A but 2 ∉ B, so A ⊈ B.",
    "For the reverse inclusion, let y ∈ B be arbitrary.\nThen y = 10b−3 for some b ∈ ℤ.",
    "y = 10b−3 = 10b−5+2 = 5(2b−1)+2.\nSince 2b−1 ∈ ℤ, y ∈ A.\nHence B ⊆ A.",
    "For the same y, we have y = 10b−3 = 10(b−1)+7.\nSince b−1 ∈ ℤ, y ∈ C.\nThus B ⊆ C.",
    "Conversely, take any z ∈ C, so z = 10c+7 for some c ∈ ℤ.\nThen z = 10(c+1)−3 with c+1 ∈ ℤ.\nThus z ∈ B, so C ⊆ B.",
    "Since B ⊆ C and C ⊆ B, we conclude B = C."
  ],
  "hints": [
    "Try zero as the parameter for A.",
    "Solve for b and check its domain.",
    "Start the reverse inclusion with an arbitrary member of B.",
    "Write −3 as −5+2 and factor out 5.",
    "Rewrite the same number with constant term 7.",
    "Reverse the shift in the integer parameter.",
    "Combine the last two inclusions."
  ],
  "decoys": [
    "Taking b = 1/2 gives 2 = 10(1/2)−3.\nThus 2 ∈ B.",
    "Solving 10b−3 = 7 gives b = (7−3)/10 = 2/5.\nThus 7 ∈ C but 7 ∉ B, so B ≠ C."
  ],
  "extras": [
    "It follows that (1, 2) ⊆ ⋃_{n=2}^{∞} Iₙ.\nBoth inclusions give ⋃_{n=2}^{∞} Iₙ = (1, 2).",
    "{w,x,v} ∪ {u,y,q} ∪ {p,z} = {p,q,u,v,w,x,y,z} = S.",
    "For every integer i with 1 ≤ i ≤ n, we have 1/n ≤ 1/i ≤ 1.\nSince all left endpoints are 1, R_{n} ⊆ R_{i} ⊆ R_{1} = [1, 2].",
    "The subsets of this singleton are ∅ and the singleton itself.\nThus 𝒫(𝒫(∅)) = {∅, {∅}}."
  ]
};
