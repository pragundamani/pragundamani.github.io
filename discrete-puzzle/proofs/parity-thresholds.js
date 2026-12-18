document.currentScript.puzzle = {
  "claim": "Must T contain both an even and an odd integer? Explain.\nThen find the fewest distinct integers to choose from 0 through 2n to guarantee an odd integer.",
  "given": "Let n ∈ ℤ⁺, S = {1,2,…,2n} and T ⊆ S with N(T) = n + 1.\nN counts elements, so N(S) = 2n.\nFor finite sets A,B, N(A ∪ B) = N(A) + N(B) − N(A ∩ B).",
  "steps": [
    "Fix arbitrary n and T as given.\nLet E and O be the sets of even and odd integers in S, respectively.\nThe n pairs (2i − 1, 2i), i = 1,…,n, partition S.\nThus N(E) = N(O) = n.",
    "If T had no even integer, then T ⊆ O.\nThis gives n + 1 = N(T) ≤ N(O) = n, a contradiction.\nThus T contains an even integer.",
    "Likewise, if T had no odd integer, then T ⊆ E.\nAgain n + 1 = N(T) ≤ N(E) = n, a contradiction.\nThus T contains both an even and an odd integer.",
    "Adding 0 gives the even set E ∪ {0} = {2i : i ∈ ℤ, 0 ≤ i ≤ n}.\nSince 0 ∉ E, inclusion-exclusion gives N(E ∪ {0}) = n + 1 − 0 = n + 1.",
    "Choosing all these n + 1 distinct even integers gives no odd integer.\nHence n + 1 choices do not suffice.",
    "There are 2n + 1 integers from 0 through 2n, and 2n + 1 ≥ n + 2 since n ≥ 1.\nAmong any n + 2 distinct choices, at most n + 1 can be even.\nThus at least one is odd, and n + 2 is the minimum."
  ],
  "hints": [
    "Pair each odd integer with the next even integer.",
    "Can all of T fit in O?",
    "Now test whether T fits in E.",
    "Count even integers after including 0.",
    "Exhibit a choice that avoids all odd integers.",
    "What does one additional choice force?"
  ],
  "decoys": [
    "The even integers in S include 0 and 2n, so N(E) = n + 1.",
    "Zero is neither even nor odd, so adding it leaves only n even choices.\nThus n + 1 choices still guarantee an odd integer."
  ],
  "extras": [
    "Each L covers 3 squares, so we need (4·6)/3 = 8 pieces.\nUse one letter per piece, A through H.",
    "No age in this distribution occurs four times.\nHence four are not guaranteed, and the largest x is 3.",
    "Partition S into pairs with sum 15:\n{3,12}, {4,11}, {5,10}, {6,9}, {7,8}.",
    "Choose the one-letter string b ∈ S as a target.\nA preimage would require as = b for some s ∈ S."
  ]
};
