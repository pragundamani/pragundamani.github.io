document.currentScript.puzzle = {
  "claim": "Is 56.556655566655556666… rational or irrational? Explain.",
  "given": "The runs of 5s and 6s each grow longer with every repetition.",
  "steps": [
    "Both digits recur forever, so the decimal does not terminate.\nArbitrarily long runs of 5s and 6s occur after any cutoff.",
    "Suppose the decimal eventually repeats with period p ∈ ℤ⁺.\nThe repeating block must contain both 5 and 6.",
    "Any p consecutive digits in the tail are a cyclic shift of the block.\nThey contain both digits, so every run there is shorter than p.",
    "The unbounded runs contradict eventual repetition.\nEvery rational decimal terminates or eventually repeats.\nThus the number is irrational."
  ],
  "decoys": [
    "Alternating runs of 5s and 6s make the digits repeat with period 2.",
    "A decimal with only 5s and 6s after the point must eventually repeat."
  ],
  "hints": [
    "Describe the digits beyond an arbitrary fixed point.",
    "What must be in a hypothetical repeating block?",
    "Bound a run using a window as long as the period.",
    "Compare the bound with the pattern and apply the decimal criterion."
  ],
  "extras": [
    "By the definition of logarithm, 2^{m/n} = 7.\nRaising both sides to the power n gives\n2^{m} = (2^{m/n})^{n} = 7^{n}.",
    "r·C(p,r) = p! / [(r−1)!(p−r)!]\n= p·C(p−1,r−1).",
    "Since p ≥ 5 is prime, gcd(p,6) = 1.\nBy Euclid’s lemma, p ∣ S for every starting integer n.",
    "If k+1 is prime, P(k+1) holds immediately.\nOtherwise k+1 is composite, so k+1 = ab for integers a,b ≥ 2."
  ]
};
