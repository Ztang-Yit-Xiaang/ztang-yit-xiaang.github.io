---
title: "When a proof swaps two quantifiers"
description: "Pick a vector after seeing the sketch. A two-dimensional example catches the gap."
date: 2026-10-22
tags:
  - tools
  - mathematical reasoning
---

What would convince me that a sketch preserves length? Imagine I pick a vector, you draw a random matrix, and my vector survives. Now let me see your matrix before I choose my vector.

## The step I would circle

A proof might establish a high success probability for every fixed vector. The next line claims that with high probability the same draw works for all vectors. The words barely moved. The experiment changed.

## Try a matrix with one row

Write the row as $(a,b)$. Unless both entries vanish, choose $x=(-b,a)$. The dot product is zero even though the vector has positive length. This is why my MathProof review starts by recording what was fixed, what was random and what became visible before the choice. A Lean check only covers the statement actually formalized.

## When can I move from one vector to many?

Fix a list of $N$ test vectors before drawing $S$. Let $E_i$ be the event that the $i$th vector fails its length test. If each probability is at most $\delta$, count a draw with any failure once on the left and once per failure on the right.

$$
\Pr\!\left(\bigcup_i E_i\right)
\le\sum_i\Pr(E_i)\le N\delta.
$$

No independence between the tests is required. For 100 fixed vectors and a desired total failure probability at most 0.01, a per-vector bound of 0.0001 suffices. With a 0.01 per-vector guarantee the bound is just 1. It says nothing useful about simultaneous success.

For a whole subspace, taking a union over infinitely many directions this way fails. One route is to cover its unit sphere with finitely many nearby directions, then bound what the linear map can do between them. The second step needs proof. I would look for it explicitly before accepting a subspace guarantee. [The leverage example](/blog/leverage-score-row/) solves a special case with only two axis tests.

**Make a prediction**　Does this disprove a guarantee for a fixed input?

<details><summary>Compare reasoning</summary>
<p>No. The witness depends on the sampled row. For a fixed-vector claim I would need to fix the input before sampling and bound the failure probability.</p>
</details>

### Further reading

[Project notes](/portfolio/mathproof-skill/) · [CountSketch](/blog/countsketch-collision/) · [mathproof-skill](https://github.com/Ztang-Yit-Xiaang/mathproof-skill) · [Examples](https://github.com/Ztang-Yit-Xiaang/mathproof-skill/tree/main/examples) · [GitHub](https://github.com/Ztang-Yit-Xiaang?tab=repositories)
