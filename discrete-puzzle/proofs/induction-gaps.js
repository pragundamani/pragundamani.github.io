document.currentScript.puzzle = {
  "claim": "Find the error in the strong induction for Q(n).\nThen decide whether the given conditions force P(n) for every integer n ≥ 0.\nExplain why or give a counterexample.",
  "given": "Fix any nonzero r ∈ ℝ and let Q(n) mean r^{n} = 1.\nThe argument claims Q(n) for all integers n ≥ 0, starting with r⁰ = 1.\nFor any integer k ≥ 0, assume Q(i) for every integer i with 0 ≤ i ≤ k.\nIt uses the following calculation to claim Q(k+1).\nr^{k+1} = r^{k+k−(k−1)} = (r^{k}·r^{k})/r^{k−1} = (1·1)/1 = 1.\nSeparately, P(0), P(1) and P(2) hold, and P(k) implies P(3k) for every integer k ≥ 0.",
  "steps": [
    "Since r ≠ 0, the quotient is defined and its exponent is k+k−(k−1) = k+1.\nReplacing the denominator by 1 requires r^{k−1} = 1.",
    "The hypothesis covers k−1 only when 0 ≤ k−1 ≤ k, that is, k ≥ 1.\nAt k = 0 it gives only Q(0), not r^{−1} = 1.",
    "For r = 2, r⁰ = 1 but r^{−1} = 1/2.\n(r⁰·r⁰)/r^{−1} = (1·1)/(1/2) = 2 ≠ 1.\nThus the step from Q(0) to Q(1) fails.",
    "Unlike the power step, the tripling rule is given as valid.\nIt gives P(3) from P(1), but 4 is neither a starting index nor a multiple of 3.",
    "To test this gap, define P(n) for each integer n ≥ 0 by P(n) ⇔ n ≠ 4.\nSince 0, 1 and 2 differ from 4, all three initial statements hold.",
    "Let k ≥ 0 be an arbitrary integer and suppose P(k) holds.\nSince 3 ∣ 3k but 3 ∤ 4, we have 3k ≠ 4.\nThus P(3k) holds, as required.",
    "Yet P(4) is false, so the conditions do not force P(n) for all integers n ≥ 0.\nThe power step uses an exponent outside the hypothesis, while the valid tripling rule skips an index."
  ],
  "hints": [
    "Separate the exponent law from the substitution.",
    "Check k−1 against both bounds at k = 0.",
    "Try the first step with r = 2.",
    "Which index after 3 cannot be a triple?",
    "Choose a property that fails only at the skipped index.",
    "Check the implication for an arbitrary k.",
    "Test the skipped index and contrast the two failures."
  ],
  "decoys": [
    "At k = 0, r^{−1} is undefined for nonzero real r.\nThus the quotient itself is invalid.",
    "From P(1) we get P(3), and applying the same rule to P(3) gives P(4).\nThus the rule skips no index."
  ],
  "extras": [
    "Thus 2 ∉ B ∪ C, so B ∪ C ≠ A.\nApplying S(1) twice tells us nothing about 2.\nSince 1 ≠ 2, the set {1,2} disproves S(2).",
    "For each integer n ≥ 1, let P(n) assert all three sum formulas at n.\nWe use ordinary induction.",
    "S(b,k+1) = S(b,k) + ∑_{a=1}^{b} (a+k+1)\n= S(b,k) + S(b,1) + bk\n= bk(b+k+2)/2 + b(b+3)/2 + bk.",
    "Since xy is positive, its logarithm is defined.\nThus log_{b}(xy)=p+q=log_{b}(x)+log_{b}(y)."
  ]
};
