document.currentScript.puzzle = {
  "claim": "Decide whether (A ∪ B)ᶜ ⊆ Aᶜ ∪ Bᶜ always holds, then test its converse.\nProve true inclusions directly from definitions by the element method only.\nFor a false inclusion, prove its negation by counterexample.\nIdentify the error in the proposed step and test witnesses in B−A, then A−B.",
  "given": "Let A, B ⊆ U with complements relative to U.\nA proposed proof of Aᶜ ∪ Bᶜ ⊆ (A ∪ B)ᶜ uses this step for x ∈ U:\n(x ∉ A or x ∉ B) ⇒ x ∉ A ∪ B.",
  "steps": [
    "Let A, B ⊆ U be arbitrary and take x ∈ (A ∪ B)ᶜ.\nThen x ∈ U and x ∉ A ∪ B.",
    "By definition, x ∈ A ∪ B means x ∈ A or x ∈ B.\nSo x ∉ A ∪ B gives x ∉ A and x ∉ B.",
    "Since x ∈ U, we have x ∈ Aᶜ and x ∈ Bᶜ.\nIn particular, x ∈ Aᶜ ∪ Bᶜ.\nThus (A ∪ B)ᶜ ⊆ Aᶜ ∪ Bᶜ.",
    "For the converse, take any x ∈ Aᶜ ∪ Bᶜ.\nThis gives x ∉ A or x ∉ B.\nThe proposed step mistakes this “or” for the “and” needed to exclude x from A ∪ B.",
    "Take U = {1}, A = ∅, B = {1} and x = 1.\nSince 1 ∈ B−A, we have 1 ∈ Aᶜ and hence 1 ∈ Aᶜ ∪ Bᶜ.\nBut 1 ∈ B, so 1 ∈ A ∪ B and 1 ∉ (A ∪ B)ᶜ.\nThis refutes both the inference and the converse.",
    "Now take U = {0, 1}, A = {0}, B = {1} and x = 0.\nSince 0 ∈ A−B, we have 0 ∈ Bᶜ and hence 0 ∈ Aᶜ ∪ Bᶜ.\nBut 0 ∈ A, so 0 ∈ A ∪ B and 0 ∉ (A ∪ B)ᶜ.\nAgain Aᶜ ∪ Bᶜ ⊈ (A ∪ B)ᶜ for these sets."
  ],
  "hints": [
    "Start with an element of the complement of the union.",
    "Negate the condition for union membership.",
    "Does missing both sets suffice for the union of complements?",
    "Compare the two connectives in the reverse argument.",
    "Try a singleton universe with A empty.",
    "Switch which set contains the witness."
  ],
  "decoys": [
    "Membership in Aᶜ ∪ Bᶜ requires membership in exactly one complement.\nSince x ∈ Aᶜ and x ∈ Bᶜ, we have x ∉ Aᶜ ∪ Bᶜ.",
    "Take U = {0, 1}, A = {0} and B = {1}.\nSince 0 ∈ A, we get 0 ∉ Aᶜ ∪ Bᶜ."
  ],
  "extras": [
    "Since x ∈ U and x ∉ A, x ∈ Aᶜ.\nThus Bᶜ ⊆ Aᶜ.",
    "Also, y ∈ A−B gives y ∉ B.\nHence y ∈ (A ∩ C)−B.\nThus (A−B) ∩ (C−B) ⊆ (A ∩ C)−B.",
    "Applying A ⊆ B with t = z gives z ∈ B.\nSince z ∈ C as well, z ∈ B ∩ C.\nThus A ∩ C ⊆ B ∩ C for every C ⊆ U.",
    "The complement is taken inside U, so x ∈ U.\nBut membership in Uᶜ also requires x ∉ U."
  ]
};
