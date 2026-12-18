document.currentScript.puzzle = {
  "claim": "Prove that log_{b}(xy)=log_{b}(x)+log_{b}(y) for all positive reals b,x,y with b≠1.",
  "steps": [
    "Let b,x,y be arbitrary positive reals with b≠1.\nSet p=log_{b}(x) and q=log_{b}(y), both real.",
    "By the definition of logarithm, b^{p}=x and b^{q}=y.",
    "The exponent rule gives b^{p+q}=b^{p}b^{q}=xy.",
    "Since xy is positive, its logarithm is defined.\nThus log_{b}(xy)=p+q=log_{b}(x)+log_{b}(y)."
  ],
  "decoys": [
    "Multiplication of powers gives b^{p}b^{q}=b^{pq}.\nThus log_{b}(xy)=pq.",
    "Taking logs of b^{p+q}=xy gives log_{b}(xy)=p−q."
  ],
  "hints": [
    "Name the two logarithms.",
    "Translate each logarithm into a power.",
    "Combine the powers with the same base.",
    "Translate the resulting exponent back."
  ],
  "extras": [
    "Choose the one-letter string b ∈ S as a target.\nA preimage would require as = b for some s ∈ S.",
    "H(u − 1, 2 − v) = ((u − 1) + 1, 2 − (2 − v)) = (u, v).\nEvery target has a preimage, so H is onto.",
    "Let y ∈ ℝ be an arbitrary target for g.\nSolving mx + b = y gives x = (y − b)/m.\nSince m ≠ 0, this x belongs to ℝ.",
    "At the same input, K(2) = ⌈2⌉ = 2.\nSince H(2) ≠ K(2), H ≠ K."
  ]
};
