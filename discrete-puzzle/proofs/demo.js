document.currentScript.puzzle = {
  "claim": "Prove that 4 ∣ (a_{n} − 1) for every integer n ≥ 0.",
  "given": "a_{0} = 1,    a_{1} = 5,    a_{2} = 9     •     a_{n} = 3a_{n−1} + 2a_{n−3}    (n ≥ 3)",
  "steps": [
    "For each integer n ≥ 0, define P(n) by\n4 ∣ (a_{n} − 1).",
    "a_{0} − 1 = 4 · 0\na_{1} − 1 = 4 · 1\na_{2} − 1 = 4 · 2\nThus P(0), P(1), and P(2) hold.",
    "Let k ≥ 2 be an arbitrary integer.\nAssume P(i) for each integer 0 ≤ i ≤ k.\nWe must prove P(k + 1).",
    "Since 0 ≤ k − 2 ≤ k, both P(k − 2) and P(k) hold.\nThus, for some r, s ∈ ℤ,\na_{k} = 4r + 1,\na_{k−2} = 4s + 1.",
    "By the recurrence,\na_{k+1} − 1 = 3a_{k} + 2a_{k−2} − 1\n= 3(4r + 1) + 2(4s + 1) − 1\n= 4(3r + 2s + 1).",
    "Since 3r + 2s + 1 ∈ ℤ, P(k + 1) holds.\nBy strong induction, P(n) holds for all integers n ≥ 0."
  ],
  "decoys": [
    "Let k ≥ 2 be an arbitrary integer.\nAssume P(i) for each integer 0 ≤ i ≤ k + 1.\nWe must prove P(k + 1).",
    "By the recurrence,\na_{k+1} − 1 = 3a_{k} + 2a_{k−2} − 1\n= 3(4r + 1) + 2(4s + 1) − 1\n= 4(3r + 2s)."
  ],
  "hints": [
    "Define the statement for each eligible index.",
    "Which indices come before the recurrence starts?",
    "Choose an arbitrary index, state the hypothesis and identify your goal.",
    "Which two earlier indices are in range? Write their terms using integer witnesses.",
    "Substitute both expressions into the recurrence and factor out the divisor.",
    "Which principle extends the result to all eligible indices?"
  ],
  "challenge": "Keep b_{0} = 1, b_{1} = 5, b_{2} = 9, but change the recurrence to\nb_{n} = 3b_{n−1} + 3b_{n−3}   for every integer n ≥ 3.\n\nProve or disprove: 4 ∣ (b_{n} − 1) for every integer n ≥ 0.",
  "extras": [
    "{w,x,v} ∪ {u,y,q} ∪ {p,z} = {p,q,u,v,w,x,y,z} = S.",
    "Use commutativity and distribute A over the union.\n(Aᶜ ∪ Bᶜ) ∩ A = (A ∩ Aᶜ) ∪ (A ∩ Bᶜ).",
    "p = nd = (mc)d = m(cd)\nSince cd ∈ ℤ and m ≠ 0, m D p.\nThus D, like F, is transitive.",
    "If X beats T₁, place X first.\nThe only new adjacent pair is X followed by T₁, in the required order."
  ]
};
