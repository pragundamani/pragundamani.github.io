document.currentScript.puzzle = {
  "claim": "Prove that √n < ∑_{i=1}^{n} 1/√i for every integer n ≥ 2.",
  "steps": [
    "For integers n ≥ 2, set S(n) = ∑_{i=1}^{n} 1/√i.\nLet P(n) assert √n < S(n).\nWe proceed by induction.",
    "Since 1 < √2, we have 2 < √2+1.\nDividing by √2 gives √2 < 1+1/√2 = S(2).\nHence P(2) holds.",
    "Let k ≥ 2 be an arbitrary integer.\nAssume √k < S(k).\nWe must show √(k+1) < S(k+1).",
    "√(k+1)−√k = [(k+1)−k]/[√(k+1)+√k]\n= 1/[√(k+1)+√k] < 1/√(k+1), since √k > 0.",
    "√(k+1) < √k + 1/√(k+1)\n< S(k) + 1/√(k+1) = S(k+1).\nThus P(k+1) holds.",
    "By induction, √n < S(n) for every integer n ≥ 2."
  ],
  "decoys": [
    "The new term is 1/√k, so S(k+1) = S(k) + 1/√k.",
    "Since √(k+1)+√k > √(k+1), we get\n1/[√(k+1)+√k] > 1/√(k+1)."
  ],
  "hints": [
    "Name the sum and inequality.",
    "Scale the first inequality by a positive number.",
    "Distinguish the old bound from the new one.",
    "Rationalize the change in the lower bound.",
    "Combine the comparison with the hypothesis.",
    "Use the stated starting index."
  ],
  "extras": [
    "Let j ≥ 1 be an arbitrary integer.\nAssume P(j,1): S(j,1) = j(j+3)/2.\nWe must show S(j+1,1) = (j+1)(j+4)/2.",
    "For each p ∈ {1, 2, 3}, split off the last term:\nS_{p}(k+1) = S_{p}(k) + (k+1)^{p}.",
    "By ordinary induction, both identities and the bound hold for every integer n ≥ 1.",
    "∑_{i=1}^{k+2} i·2^{i} = ∑_{i=1}^{k+1} i·2^{i} + (k+2)·2^{k+2}\n= k·2^{k+2}+2 + (k+2)·2^{k+2} by the hypothesis."
  ]
};
