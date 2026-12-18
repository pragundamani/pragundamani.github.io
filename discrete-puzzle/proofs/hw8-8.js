document.currentScript.puzzle = {
  "claim": "In a round-robin tournament each pair plays once, with no ties.\nProve by induction that for any integer n ≥ 2, the n teams can be ordered\nT₁,…,T_{n} so T_{i} beats T_{i+1} for each integer 1 ≤ i < n.",
  "steps": [
    "For integers n ≥ 2, let P(n) assert that every such n-team tournament\nhas an order T₁,…,T_{n} where T_{i} beats T_{i+1} for 1 ≤ i < n.\nWe use induction.",
    "With two teams, put the winner first and the loser second.\nThis gives P(2).",
    "Let k ≥ 2 be an arbitrary integer.\nAssume every such k-team tournament has an order T₁,…,T_{k}\nwith T_{i} beating T_{i+1} for each integer 1 ≤ i < k.\nWe need this property for k+1 teams and all integers 1 ≤ i ≤ k.",
    "Take any such tournament on k+1 teams and set aside one team X.\nEach remaining pair still plays once, without a tie.\nBy P(k), order them T₁,…,T_{k} so each beats its successor.",
    "If X beats T₁, place X first.\nThe only new adjacent pair is X followed by T₁, in the required order.",
    "Suppose X loses to T₁ but beats a later team.\nLet T_{m+1} be the first team in the order that X beats.\nThen 1 ≤ m ≤ k−1 and X loses to T₁,…,T_{m}.\nInsert X after T_{m}: T_{m} beats X and X beats T_{m+1}.",
    "The only remaining case is that X loses to every team.\nPlace X last, since T_{k} beats X.",
    "These cases exhaust all possible results for X.\nAll unchanged adjacent pairs retain their wins.\nRelabeling in order gives P(k+1).",
    "By mathematical induction, P(n) holds for every integer n ≥ 2."
  ],
  "decoys": [
    "If X loses to T₁, put X first.\nThe pair X,T₁ works because T₁ beats X.",
    "If X beats T₁, it must beat all later teams because wins are transitive."
  ],
  "hints": [
    "Specify the ordering property.",
    "Order the smallest tournament.",
    "State the hypothesis and the longer target.",
    "Create a tournament covered by the hypothesis.",
    "Check for a win at the front.",
    "Look for a switch from a loss to a win.",
    "Handle the remaining outcome.",
    "Verify exhaustiveness and restore the labels.",
    "Conclude for all tournament sizes."
  ],
  "extras": [
    "For integers n ≥ 2, let P(n) assert ∏_{i=2}^{n} (1−1/i) = 1/n.\nWe prove P(n) by induction.",
    "Let k ≥ 1 be an arbitrary integer.\nAssume P(b,k): S(b,k) = bk(b+k+2)/2.\nWe must show S(b,k+1) = b(k+1)(b+k+3)/2.",
    "For integers n ≥ 0, let P(n) assert\n∑_{i=1}^{n+1} i·2^{i} = n·2^{n+2}+2.\nWe prove P(n) by induction.",
    "For each integer n ≥ 1, let P(n) state that a_{n} = 2/n!.\nWe use ordinary induction."
  ]
};
