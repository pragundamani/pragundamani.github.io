document.currentScript.puzzle = {
  "claim": "Simplify ((A ∩ (B ∪ C)) ∩ (A−B)) ∩ (B ∪ Cᶜ).\nName the set law used at each step.",
  "steps": [
    "For arbitrary A, B, C ⊆ U, let D = (A ∩ (B ∪ C)) ∩ (A−B).\nWrite the full expression as E = D ∩ (B ∪ Cᶜ).\nBy the difference law, D = (A ∩ (B ∪ C)) ∩ (A ∩ Bᶜ).",
    "By associativity and commutativity,\nD = (A ∩ A) ∩ ((B ∪ C) ∩ Bᶜ).\nBy idempotence, D = A ∩ ((B ∪ C) ∩ Bᶜ).",
    "By distributivity, D = A ∩ ((B ∩ Bᶜ) ∪ (C ∩ Bᶜ)).\nBy the complement law, D = A ∩ (∅ ∪ (C ∩ Bᶜ)).\nBy identity and associativity, D = A ∩ C ∩ Bᶜ.",
    "Substitute D to get E = (A ∩ C ∩ Bᶜ) ∩ (B ∪ Cᶜ).\nBy distributivity,\nE = ((A ∩ C ∩ Bᶜ) ∩ B) ∪ ((A ∩ C ∩ Bᶜ) ∩ Cᶜ).",
    "By associativity and commutativity,\nE = (A ∩ C ∩ (Bᶜ ∩ B)) ∪ (A ∩ Bᶜ ∩ (C ∩ Cᶜ)).\nBy the complement law, E = (A ∩ C ∩ ∅) ∪ (A ∩ Bᶜ ∩ ∅).",
    "By the universal bound law, E = ∅ ∪ ∅.\nBy the identity law, the original expression simplifies to E = ∅."
  ],
  "decoys": [
    "By distributivity, (B ∪ C) ∩ Bᶜ = (B ∩ Bᶜ) ∪ C.",
    "By De Morgan’s law, B ∪ Cᶜ = (B ∩ C)ᶜ."
  ],
  "hints": [
    "Name the inner expression and expand the difference.",
    "Group repeated factors and remove duplicates.",
    "Distribute the complemented factor inside D.",
    "Return to the outer intersection and expand.",
    "Pair each set with its complement.",
    "Simplify the two intersections and their union."
  ],
  "extras": [
    "The difference law gives A ∩ Bᶜ = A−B.\nThus (A ∩ B)ᶜ ∩ A = A−B.",
    "Since x ∈ U and x ∉ A, x ∈ Aᶜ.\nThus Bᶜ ⊆ Aᶜ.",
    "The complement is taken inside U, so x ∈ U.\nBut membership in Uᶜ also requires x ∉ U.",
    "But x ∈ A − B gives x ∉ B, contradicting x ∈ B.\nThus (A − C) ∩ (B − C) ∩ (A − B) = ∅."
  ]
};
