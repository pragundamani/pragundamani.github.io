document.currentScript.puzzle = {
  "claim": "Prove that log₂ 7 is irrational.\nUse the definition of logarithm and unique factorization of integers.",
  "steps": [
    "Assume for contradiction that log₂ 7 is rational.\nSince 7 > 1 and the base is 2 > 1, log₂ 7 > 0.\nWrite log₂ 7 = m/n for positive integers m and n.",
    "By the definition of logarithm, 2^{m/n} = 7.\nRaising both sides to the power n gives\n2^{m} = (2^{m/n})^{n} = 7^{n}.",
    "Both powers exceed 1.\nThe only prime factor of 2^{m} is 2.\nThe only prime factor of 7^{n} is 7.",
    "The same integer cannot have these two different prime factorizations.\nThis contradicts unique factorization, so log₂ 7 is irrational."
  ],
  "decoys": [
    "The definition gives 7^{log₂ 7} = 2.",
    "Since 7 = 8 − 1, log₂ 7 = log₂ 8 − log₂ 1 = 3."
  ],
  "hints": [
    "Express a hypothetical rational value with the right signs.",
    "Convert to exponential form and clear the denominator.",
    "Compare the sets of prime factors.",
    "Check whether the factorizations can coexist."
  ],
  "extras": [
    "Suppose the decimal eventually repeats with period p ∈ ℤ⁺.\nThe repeating block must contain both 5 and 6.",
    "Since p ≥ 5 is prime, gcd(p,6) = 1.\nBy Euclid’s lemma, p ∣ S for every starting integer n.",
    "r·C(p,r) = p! / [(r−1)!(p−r)!]\n= p·C(p−1,r−1).",
    "H(u − 1, 2 − v) = ((u − 1) + 1, 2 − (2 − v)) = (u, v).\nEvery target has a preimage, so H is onto."
  ]
};
