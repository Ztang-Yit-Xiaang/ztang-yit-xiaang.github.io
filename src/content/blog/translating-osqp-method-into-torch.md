---
title: "Where would you look for the first wrong digit?"
date: 2026-05-24
permalink: /blog/translating-osqp-method-into-torch/
tags:
  - research note
  - optimization
  - torch
  - nonconvex optimization
---

Working on the Torch translation with Ju Sun, I find a final objective gap difficult to debug. By that point the linear solve, projection and dual update have already passed numbers back and forth. I would rather start with one shared input.

## Freeze the value before projection

Take a box with bounds [0, 2] and [−1, 1]. Feed the projection the vector $(2.4,-1.2)$. It must return $(2,-1)$. Now suppose both implementations return that same vector. Have I checked the preceding solve?

## A projection can hide a discrepancy

Inputs $(2.4,-1.2)$ and $(2.1,-3)$ produce the same projection. So I compare the right-hand side and linear solution before checking the projected state and dual update. Dense LU and sparse factorizations can follow different floating-point paths. This example tells me where to look first.

## A difference the dual step remembers

Use a scalar penalty $\rho=2$ and start the dual variable at zero. In this stripped-down splitting step, let $w$ be the relaxed input before adding the scaled dual, and $z$ its box projection. The dual increment is $\rho(w-z)$. For the two candidates above, one gives $(0.8,-0.4)$ and the other gives $(0.2,-4)$. The projected points agree. The next right-hand sides can already disagree.

This also explains what I would log. Write $Kx=b$ for the linear system of the current iteration. For a computed $\hat x$, one scale-aware residual is

$$
\frac{\|b-K\hat x\|_\infty}
{\|K\|_\infty\|\hat x\|_\infty+\|b\|_\infty}.
$$

When the scale vanishes I check the absolute residual directly. If both implementations solve their own systems accurately but received different $b$, I move upstream. If they received identical $K,b$, a small residual can still coexist with a large solution discrepancy for an ill-conditioned matrix. I would check sensitivity before attributing the gap to a rounding convention. These numbers illustrate the diagnostic, not a measured solver discrepancy.

**Make a prediction**　Can matching final objectives prove the states matched?

<details><summary>Compare reasoning</summary>
<p>No. Even x² takes the same value at opposite signs. The state and its residuals carry information the objective discards.</p>
</details>

### Further reading

[Project notes](/portfolio/osqp-method-in-torch/) · [Torch OSQP](/blog/pygranso-torch-osqp-dense-reference-notes/) · [Solver validation](/blog/solver-validation-and-release-readiness/)
