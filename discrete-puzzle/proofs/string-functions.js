document.currentScript.puzzle = {
  "claim": "Evaluate f and g on aba, then bbab, then b.\nFind both ranges: first restrict the outputs of both rules, then give preimages for f and then g.",
  "given": "Let S be all finite strings over {a, b}.\nFor s ∈ S, f(s) counts the b’s before the first a, or is 0 if no a occurs.\nLet g(s) be s read from right to left.",
  "steps": [
    "Since aba starts with a, f(aba) = 0.\nReading aba backward gives g(aba) = aba.",
    "Only two b’s precede the first a, so f(bbab) = 2.\nReading bbab backward gives g(bbab) = babb.",
    "Since b contains no a, f(b) = 0.\nReversing one letter gives g(b) = b.",
    "Let s ∈ S be arbitrary.\nSince f(s) is a count or zero, f(s) ∈ {0, 1, 2, …}.\nReversal only reorders the letters, so g(s) ∈ S.",
    "For any integer n ≥ 0, take s = b^{n}a ∈ S with n copies of b.\nWhen n = 0, this is just a.\nExactly n b’s precede the first a, so f(s) = n.\nThus range(f) = {0, 1, 2, …}.",
    "For any target t ∈ S, take s = g(t) ∈ S.\nReversing twice restores the original order, so g(s) = g(g(t)) = t.\nThus range(g) = S."
  ],
  "hints": [
    "Check the first letter of aba and read the string backward.",
    "Check whether the last b counts before reversing bbab.",
    "Use the no-a rule and reverse one letter.",
    "What kind of value can each rule return?",
    "Place the desired number of b’s before one a.",
    "What happens if you reverse a string twice?"
  ],
  "decoys": [
    "Without an a, the count runs to the end, so f(b) = 1.",
    "Reversal swaps only the two outer letters, so g(bbab) = bbab."
  ],
  "extras": [
    "Comparing first coordinates gives x₁ + 1 = x₂ + 1 = u.\nComparing second coordinates gives 2 − y₁ = 2 − y₂ = v.",
    "g(x) = m((y − b)/m) + b = y − b + b = y.\nEvery real target has a preimage under g, so g is surjective.",
    "Let s₁, s₂ ∈ S be arbitrary and suppose C(s₁) = C(s₂).\nBy the prefix rule, as₁ = as₂.",
    "Since xy is positive, its logarithm is defined.\nThus log_{b}(xy)=p+q=log_{b}(x)+log_{b}(y)."
  ]
};
