---
layout: page
title: Study Hub
---

<style>
:root {
  color-scheme: dark;
  --base: #0b1120;
  --surface: #141f33;
  --edge: #30415c;
  --text: #f1f5ff;
  --muted: #b7c6dd;
  --link: #93c5fd;
}
body { background: var(--base); color: var(--text); }
a, a:visited { color: var(--link); }
a:hover { color: var(--text); }
a:focus-visible { outline: 3px solid var(--link); outline-offset: 4px; }
.site-header, .site-footer, .site-nav { background: #10192b; border-color: var(--edge); }
.site-header { border-top-color: #538ef5; }
.site-title, .site-title:visited, .site-nav .page-link { color: var(--text); }
.site-nav .menu-icon > svg, .svg-icon { fill: var(--muted); }
.footer-col-wrapper { color: var(--muted); }
/* The hero already contains the page title. */
.post-header { display: none; }
.study-hero {
  padding: 1.6rem;
  margin: .25rem 0 1.6rem;
  background: linear-gradient(115deg, #172d55, #183e65);
  border: 1px solid #335883;
  border-radius: .85rem;
}
.study-hero h1 { margin: 0 0 .4rem; font-size: clamp(1.8rem, 6vw, 2.8rem); }
.study-hero p { max-width: 42rem; margin: 0; color: #dbeafe; font-size: 1.08rem; }
.study-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); gap: 1rem; margin: 0 0 2rem; }
.study-card, .repo-link {
  background: var(--surface);
  border: 1px solid var(--edge);
  transition: background-color .16s ease, border-color .16s ease;
}
.study-card { display: block; padding: 1.25rem; border-radius: .75rem; }
.study-card:hover, .repo-link:hover, .study-card:focus-visible, .repo-link:focus-visible {
  background: #1b2c46;
  border-color: #71afff;
  text-decoration: none;
}
.study-card strong { display: block; margin-bottom: .35rem; font-size: 1.1rem; }
.study-card span { color: var(--muted); line-height: 1.5; }
.repo-link { display: inline-flex; padding: .7rem 1rem; border-radius: 999px; font-weight: 650; }
</style>

<section class="study-hero">
  <h1>Study Hub</h1>
  <p>Practice exams, physics tools, programming review, and course notes in one place.</p>
</section>

<div class="study-grid">
  <a class="study-card" href="/emf.html">
    <strong>EMF practice</strong>
    <span>Exam and WebAssign questions with answer reveals and saved progress.</span>
  </a>
  <a class="study-card" href="/discrete.html">
    <strong>Discrete mathematics practice</strong>
    <span>Review definitions and practice proofs from chapters 5–9.</span>
  </a>
  <a class="study-card" href="/discrete-puzzle/">
    <strong>Discrete Puzzle</strong>
    <span>Put proof steps in order and spot the decoys in 64 puzzles across 12 topics.</span>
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
