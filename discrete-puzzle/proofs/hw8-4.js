document.currentScript.puzzle = {
  "claim": "Use Theorem 5.2.1 and Exercise 10 to show that for prime p ≥ 5,\nthe sum of the squares of any p consecutive integers is divisible by p.",
  "steps": [
    "Let p ≥ 5 be prime and n ∈ ℤ arbitrary.\nSet S = ∑_{j=0}^{p−1} (n+j)².",
    "There are (p−1)−0+1 = p terms.\nExpanding gives S = pn² + 2n ∑_{j=0}^{p−1} j + ∑_{j=0}^{p−1} j².",
    "Apply Theorem 5.2.1 and Exercise 10 at p−1; the j = 0 terms vanish.\n∑_{j=0}^{p−1} j = (p−1)p/2.\n∑_{j=0}^{p−1} j² = (p−1)p(2p−1)/6.\nThus S = pn² + n(p−1)p + (p−1)p(2p−1)/6.",
    "6S = p[6n²+6n(p−1)+(p−1)(2p−1)].\nThe bracket is an integer, so p ∣ 6S.",
    "Since p ≥ 5 is prime, gcd(p,6) = 1.\nBy Euclid’s lemma, p ∣ S for every starting integer n."
  ],
  "decoys": [
    "The square sum is ∑_{j=0}^{p−1} j² = (p−1)p(2p+1)/6.",
    "Counting indices from 0 through p−1 gives only p−1 terms."
  ],
  "hints": [
    "Parameterize the consecutive integers.",
    "Expand each square before summing.",
    "Use the two formulas at the actual upper limit.",
    "Clear the denominator before testing divisibility.",
    "Use the lower bound on the prime."
  ],
  "extras": [
    "r·C(p,r) = p! / [(r−1)!(p−r)!]\n= p·C(p−1,r−1).",
    "By the definition of logarithm, 2^{m/n} = 7.\nRaising both sides to the power n gives\n2^{m} = (2^{m/n})^{n} = 7^{n}.",
    "Suppose the decimal eventually repeats with period p ∈ ℤ⁺.\nThe repeating block must contain both 5 and 6.",
    "Let k ≥ 1 be an arbitrary integer and assume P(k):\nS₁(k) = k(k+1)/2,\nS₂(k) = k(k+1)(2k+1)/6,\nS₃(k) = [k(k+1)/2]²."
  ]
};
