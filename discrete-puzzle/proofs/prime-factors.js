document.currentScript.puzzle = {
  "claim": "Use well-ordering for integers to prove F(n) and D(n) together for every integer n > 1.\nFor a composite, prove F(n) first.",
  "given": "F(n) means n is prime or a product of primes.\nD(n) means n has a prime divisor.",
  "steps": [
    "Suppose some integer greater than 1 fails at least one claim.\nLet S = {n ∈ ℤ : n > 1 and (¬F(n) or ¬D(n))}.",
    "Then S is a nonempty set of integers bounded below by 2.\nBy well-ordering, S has a least element m.",
    "If m were prime, F(m) would hold and m = m·1 would give D(m).\nThis would contradict m ∈ S, so m is composite.",
    "Write m = ab with a,b ∈ ℤ, 1 < a < m and 1 < b < m.\nBy minimality, neither a nor b belongs to S, so each satisfies both claims.",
    "By F(a) and F(b), write each factor as a product of primes, counting a prime as one factor.\nCombining the products makes m = ab a product of primes, proving F(m).",
    "Take a prime p from the product for a.\nLet t ∈ ℤ be the product of the remaining factors of a, taking t = 1 if a = p.\nThen a = pt.",
    "m = ab = (pt)b = p(tb).\nSince tb ∈ ℤ and p ≠ 0, p ∣ m, proving D(m).",
    "Now F(m) and D(m) both hold, contradicting m ∈ S.\nThus S = ∅, so every integer n > 1 is prime or a product of primes.\nEvery such n also has a prime divisor."
  ],
  "hints": [
    "A counterexample need only fail one claim.",
    "Check nonemptiness and a lower bound.",
    "Can a prime be its own prime divisor?",
    "Check both factors against the bounds for minimality.",
    "Combine the prime factors of a and b.",
    "Isolate one prime from a, allowing a single factor.",
    "Find an integer quotient for m divided by p.",
    "Compare both conclusions with membership in S."
  ],
  "decoys": [
    "If m is prime, its only positive divisors are 1 and m.\nThus it has no prime divisor, so D(m) fails.",
    "Since m is composite, its two proper factors a and b must both be prime.\nThus every composite is a product of exactly two primes."
  ],
  "extras": [
    "If P(a) is unknown, it could be false.\nThen a ∈ S, so x = a since a bounds S below.",
    "For integers n ≥ 0, let P(n) state that 2 ∣ b_{n}.\nWe use strong induction.",
    "By mathematical induction, P(n) holds for every integer n ≥ 2.",
    "S₁(1) = 1 = 1·2/2.\nS₂(1) = 1² = 1·2·3/6.\nS₃(1) = 1³ = [1·2/2]².\nThus P(1) holds."
  ]
};
