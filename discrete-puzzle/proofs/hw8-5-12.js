document.currentScript.puzzle = {
  "claim": "Prove that 5 ∣ (7^{n}−2^{n}) for every integer n ≥ 0.",
  "steps": [
    "For integers n ≥ 0, let P(n) assert 5 ∣ (7^{n}−2^{n}).\nWe prove P(n) by induction.",
    "7⁰−2⁰ = 1−1 = 0 = 5·0.\nThus P(0) holds.",
    "Let k ≥ 0 be an arbitrary integer.\nAssume P(k), so 7^{k}−2^{k} = 5t for some t ∈ ℤ.\nWe must prove 5 ∣ (7^{k+1}−2^{k+1}).",
    "7^{k+1}−2^{k+1} = 7·7^{k}−2·2^{k}\n= 7(7^{k}−2^{k}) + 5·2^{k}.",
    "7^{k+1}−2^{k+1} = 7·5t + 5·2^{k} = 5(7t+2^{k}).\nSince 7t+2^{k} ∈ ℤ, P(k+1) holds.",
    "By induction, 5 ∣ (7^{n}−2^{n}) for every integer n ≥ 0."
  ],
  "decoys": [
    "Since 7⁰−2⁰ = 0, the difference is not divisible by 5 at n = 0.",
    "Factoring out 7 gives 7^{k+1}−2^{k+1} = 7(7^{k}−2^{k}) − 5·2^{k}."
  ],
  "hints": [
    "Name the divisibility statement.",
    "Write the initial difference as a multiple.",
    "Use the definition of divisibility.",
    "Isolate the previous difference.",
    "Substitute the witness and factor.",
    "Conclude from the starting exponent."
  ],
  "extras": [
    "S(b,k+1) = S(b,k) + ∑_{a=1}^{b} (a+k+1)\n= S(b,k) + S(b,1) + bk\n= bk(b+k+2)/2 + b(b+3)/2 + bk.",
    "To prove P(k+1), we must show\nS₁(k+1) = (k+1)(k+2)/2,\nS₂(k+1) = (k+1)(k+2)(2k+3)/6,\nS₃(k+1) = [(k+1)(k+2)/2]².",
    "∏_{i=2}^{k+1} (1−1/i) = [∏_{i=2}^{k} (1−1/i)]·(1−1/(k+1))\n= (1/k)·(1−1/(k+1)) by the hypothesis.",
    "Since k!(k+1) = (k+1)!, we get a_{k+1} = 2/(k+1)!.\nThus P(k+1) holds."
  ]
};
