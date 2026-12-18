document.currentScript.puzzle = {
  "claim": "Find the transitive closure Rᵗ of R on A = {0, 1, 2, 3}.",
  "given": "R = {(0,1), (0,2), (1,1), (1,3), (2,2), (3,0)}.",
  "steps": [
    "Let C consist of pairs joined by one or more successive arrows of R.\nC contains R and is transitive since we can join arrow sequences.\nEvery transitive extension of R contains C by repeated transitivity.\nThus Rᵗ = C.",
    "The arrows 0 → 1 → 3 → 0 form a cycle.\nEach of 0, 1 and 3 can therefore reach all three, including itself.",
    "Since 0 → 2, each vertex on that cycle can also reach 2.\nThe only edge leaving 2 is 2 → 2, so 2 reaches only itself.",
    "Rᵗ = {(0,0), (0,1), (0,2), (0,3),\n(1,0), (1,1), (1,2), (1,3),\n(2,2), (3,0), (3,1), (3,2), (3,3)}."
  ],
  "decoys": [
    "Since 0 reaches 2, the closure must also contain (2,0).",
    "A cycle of length three is too long to force (0,0) into Rᵗ."
  ],
  "hints": [
    "What must the smallest transitive extension contain?",
    "Look for a directed cycle and consider paths back to the start.",
    "Check paths into and out of the remaining vertex.",
    "List exactly the reachable pairs by starting vertex."
  ],
  "extras": [
    "Let m,n ∈ ℤ and suppose m F n.\nThen m − n = 5r for some r ∈ ℤ.\nn − m = 5(−r) with −r ∈ ℤ, so n F m.\nThus F is symmetric.",
    "Transitivity would require (1,1) ∈ R₄, but (1,1) ∉ R₄.\nThus the triple (1,2,1) shows R₄ is not transitive.",
    "The output a also comes from 2 ∈ B.\nF(A) − F(B) = {a} − {a} = ∅.",
    "S(j+1,1) = S(j,1) + (j+2)\n= j(j+3)/2 + j+2 = (j+1)(j+4)/2.\nThus P(j+1,1) holds."
  ]
};
