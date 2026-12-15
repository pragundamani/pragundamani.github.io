---
layout: page
title: Study Hub
---

<style>
.study-hero {
  padding: 1.6rem;
  margin: .25rem 0 1.6rem;
  color: #f8fafc;
  background: #1d4ed8;
  border-radius: .85rem;
}
.study-hero h1 { margin: 0 0 .4rem; font-size: clamp(1.8rem, 6vw, 2.8rem); }
.study-hero p { max-width: 42rem; margin: 0; color: #dbeafe; font-size: 1.08rem; }
.study-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; margin: 0 0 2rem; }
.study-card {
  display: block;
  padding: 1.25rem;
  color: #0f172a !important;
  background: #fff;
  border: 1px solid #dbe3ef;
  border-radius: .75rem;
  box-shadow: 0 4px 14px rgba(15, 23, 42, .07);
  text-decoration: none !important;
  transition: transform .16s ease, box-shadow .16s ease, border-color .16s ease;
}
.study-card:hover { transform: translateY(-2px); border-color: #60a5fa; box-shadow: 0 8px 20px rgba(15, 23, 42, .11); }
.study-card strong { display: block; margin-bottom: .35rem; color: #1d4ed8; font-size: 1.1rem; }
.study-card span { color: #475569; line-height: 1.5; }
.study-section { margin-top: 2rem; }
.repo-link { display: inline-flex; align-items: center; gap: .45rem; padding: .7rem 1rem; border: 1px solid #cbd5e1; border-radius: 999px; text-decoration: none !important; font-weight: 650; }
</style>

<section class="study-hero">
  <h1>Study Hub</h1>
  <p>Practice exams, physics tools, programming review, and course notes in one place.</p>
</section>

<div class="study-grid">
  <a class="study-card" href="/emf.html">
    <strong>EMF midterm practice</strong>
    <span>125 exam and WebAssign questions with answer reveals and saved progress.</span>
  </a>
  <a class="study-card" href="/discrete.html">
    <strong>Discrete mathematics practice</strong>
    <span>Review definitions and practice proofs from chapters 5–9.</span>
  </a>
  <a class="study-card" href="/dsa_exam_practice.html">
    <strong>CS 1134 DSA exam practice</strong>
    <span>Review data structures and algorithms with focused practice questions.</span>
  </a>
  <a class="study-card" href="/oops.html">
    <strong>OOP C++ practice</strong>
    <span>Practice object-oriented programming concepts and exam problems.</span>
  </a>
  <a class="study-card" href="/mobile-physics.html">
    <strong>Mobile physics practice</strong>
    <span>A compact physics practice page designed for smaller screens.</span>
  </a>
  <a class="study-card" href="/notes/">
    <strong>Course notes</strong>
    <span>Browse the published collection of study notes.</span>
  </a>
</div>

<a class="repo-link" href="https://github.com/pragundamani/pragundamani.github.io">View this site on GitHub →</a>
