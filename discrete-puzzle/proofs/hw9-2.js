document.currentScript.puzzle = {
  "claim": "Use strong induction to prove that every integer greater than 1 is prime or a product of primes.",
  "steps": [
    "For integers n ≥ 2, let P(n) mean n is prime or a product of primes.\nWe use strong induction.",
    "The only positive divisors of 2 are 1 and 2.\nThus 2 is prime and P(2) holds.",
    "Let k ≥ 2 be an arbitrary integer.\nAssume every integer i with 2 ≤ i ≤ k is prime or a product of primes.\nWe must show k+1 is prime or a product of primes.",
    "If k+1 is prime, P(k+1) holds immediately.\nOtherwise k+1 is composite, so k+1 = ab for integers a,b ≥ 2.",
    "Each factor is strictly smaller than ab because the other exceeds 1.\nThus 2 ≤ a ≤ k and 2 ≤ b ≤ k.\nBy the hypothesis, each factor is prime or a product of primes.",
    "Multiplying the prime factors of a and b expresses k+1 as a product of primes.\nThus P(k+1) holds in both cases.\nBy strong induction, P(n) holds for every integer n ≥ 2."
  ],
  "decoys": [
    "If k+1 is composite, it always has two distinct factors a,b ≥ 2 with ab = k+1.",
    "If k+1 = ab with 2 ≤ a,b ≤ k, the hypothesis guarantees that a and b are both prime."
  ],
  "hints": [
    "Define the property only on eligible integers.",
    "Examine the smallest eligible integer.",
    "Allow all earlier eligible indices in the hypothesis.",
    "Separate the two possibilities for the next integer.",
    "Check the size of each factor before invoking induction.",
    "Combine the earlier factorizations and close both cases."
  ],
  "extras": [
    "Let j = ⌊(k+1)/2⌋.\nSince 1 ≤ (k+1)/2 ≤ k and k is an integer, 1 ≤ j ≤ k.\nBy the hypothesis, b_{j} = 3t for some integer t.",
    "Since k+1 ≥ 3, the recurrence gives b_{k+1} = 3b_{k−2}.\nSince 0 ≤ k−2 ≤ k, the hypothesis gives b_{k−2} = 2t for some t ∈ ℤ.",
    "k+1 = (k−4)+5 = 5(x+1)+8y.\nSince x+1 and y are nonnegative integers, P(k+1) holds.",
    "Let k ≥ 1 be an arbitrary integer.\nAssume d_{i} = 2·5^{i} for every integer i with 0 ≤ i ≤ k.\nWe must show d_{k+1} = 2·5^{k+1}."
  ]
};
