document.currentScript.puzzle = {
  "claim": "Use ordinary induction only to prove that a_{n} = d_{n} = 2/n! for every integer n ≥ 1.",
  "given": "The sequence a_{n} is also denoted by d_{n}.\na₁ = 2 and a_{j} = a_{j−1}/j for integers j ≥ 2.",
  "steps": [
    "For each integer n ≥ 1, let P(n) state that a_{n} = 2/n!.\nWe use ordinary induction.",
    "Since 1! = 1, a₁ = 2 = 2/1!.\nThus P(1) holds.",
    "Let k ≥ 1 be an arbitrary integer.\nAssume a_{k} = 2/k!.\nWe must show a_{k+1} = 2/(k+1)!.",
    "Since k+1 ≥ 2, the recurrence gives a_{k+1} = a_{k}/(k+1).\nBy the hypothesis, a_{k+1} = (2/k!)/(k+1) = 2/[k!(k+1)].",
    "Since k!(k+1) = (k+1)!, we get a_{k+1} = 2/(k+1)!.\nThus P(k+1) holds.",
    "By ordinary induction, a_{n} = 2/n! for every integer n ≥ 1.\nIn the other notation, d_{n} = 2/n! for the same integers."
  ],
  "hints": [
    "Use one name for the sequence throughout the induction.",
    "Evaluate the first factorial.",
    "State the formula assumed at k and the goal at k+1.",
    "Divide the known term by the new index.",
    "Recognize the next factorial in the denominator.",
    "Conclude for both names of the sequence."
  ],
  "decoys": [
    "At index k+1, the recurrence gives a_{k+1} = (k+1)a_{k}.\nThus a_{k+1} = 2(k+1)/k!.",
    "Expanding the next factorial gives (k+1)! = k·k!.\nThus 2/(k+1)! = 2/[k·k!]."
  ],
  "extras": [
    "By induction, 5 ∣ (7^{n}−2^{n}) for every integer n ≥ 0.",
    "√(k+1) < √k + 1/√(k+1)\n< S(k) + 1/√(k+1) = S(k+1).\nThus P(k+1) holds.",
    "∑_{i=1}^{k+2} i·2^{i} = [k+(k+2)]·2^{k+2}+2\n= 2(k+1)·2^{k+2}+2 = (k+1)·2^{k+3}+2.\nThus P(k+1) holds.",
    "For each p ∈ {1, 2, 3}, split off the last term:\nS_{p}(k+1) = S_{p}(k) + (k+1)^{p}."
  ]
};
