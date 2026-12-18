document.currentScript.puzzle = {
  "claim": "Use elements to prove A−B ⊆ A.\nThen apply this fact to prove (A−B) ∩ (C−B) = (A ∩ C)−B.\nShow (a) the forward inclusion and (b) the reverse inclusion.",
  "given": "Let A, B and C be arbitrary sets.",
  "steps": [
    "Take any x ∈ A−B.\nBy definition, x ∈ A and x ∉ B.",
    "In particular, x ∈ A.\nSince x was arbitrary, A−B ⊆ A for all sets A and B.",
    "Now take any y ∈ (A−B) ∩ (C−B).\nThen y ∈ A−B and y ∈ C−B.",
    "Applying the inclusion just proved gives A−B ⊆ A and C−B ⊆ C.\nThus y ∈ A and y ∈ C, so y ∈ A ∩ C.",
    "Also, y ∈ A−B gives y ∉ B.\nHence y ∈ (A ∩ C)−B.\nThus (A−B) ∩ (C−B) ⊆ (A ∩ C)−B.",
    "Conversely, take any z ∈ (A ∩ C)−B.\nApplying the difference inclusion to A ∩ C gives z ∈ A ∩ C.\nHence z ∈ A and z ∈ C, while z ∉ B by definition of difference.",
    "Since z ∉ B, we obtain z ∈ A−B and z ∈ C−B.\nHence z ∈ (A−B) ∩ (C−B).\nThus (A ∩ C)−B ⊆ (A−B) ∩ (C−B).",
    "The two inclusions give (A−B) ∩ (C−B) = (A ∩ C)−B."
  ],
  "hints": [
    "Unpack membership in a difference.",
    "Keep the membership needed for the first inclusion.",
    "Start with a member of the left intersection.",
    "Use the first inclusion once for each difference.",
    "Which set must the common element avoid?",
    "Reverse direction and unpack the right side.",
    "Use the same exclusion in both differences.",
    "Combine the forward and reverse inclusions."
  ],
  "decoys": [
    "By definition, x ∈ A−B gives x ∈ B and x ∉ A.\nThus A−B ⊆ B.",
    "Since z ∈ (A ∩ C)−B, exactly one of z ∈ A−B and z ∈ C−B holds.\nThus z ∉ (A−B) ∩ (C−B)."
  ],
  "extras": [
    "If B ∩ C = ∅, no element of B belongs to C.\nSince x ∈ B, we must have x ∉ C.",
    "Now let C ⊆ U be arbitrary, without assuming B ⊆ C.\nTake any z ∈ A ∩ C.\nBy definition, z ∈ A and z ∈ C.",
    "Let A, B ⊆ U satisfy A ⊆ B.\nTake any x ∈ Bᶜ.\nThen x ∈ U and x ∉ B.",
    "Apply the complement and identity laws.\n(A ∩ Aᶜ) ∪ (A ∩ Bᶜ) = ∅ ∪ (A ∩ Bᶜ) = A ∩ Bᶜ."
  ]
};
