---
title: "Which backend actually solved my QP?"
date: 2026-06-26
permalink: /blog/pygranso-torch-osqp-dense-reference-notes/
tags:
  - research note
  - PyGRANSO
  - OSQP
  - optimization
---

I see a CUDA tensor at the start and a CUDA tensor at the end. Can I conclude that every linear system in between was solved on the GPU? A device transfer could produce exactly the same observation.

## Locate the boundary

In this PyGRANSO path, autograd supplies objective and constraint gradients. Those numbers help form a quadratic program. The dense Torch OSQP adapter solves that program. This path does not backpropagate through the QP solve.

## Request versus execution

On the reference branch, builtin requests CPU OSQP, torch requests the dense reference, and auto can fall back visibly. I want a run record to include the request, the executed route, device, dtype, and any fallback reason. Dense storage alone grows quadratically with the system dimension. Small runs cannot settle sparse scaling.

## How much work can hide behind a fast call?

Consider an illustrative dense system of order 10,000 in float64. The coefficient matrix alone uses $10^8$ entries, or 800 million bytes. A separate factor array of the same size doubles that amount before workspace. Changing only the right-hand side can let us reuse a factorization. Changing the penalty inside the matrix can invalidate it even when dimensions stay fixed.

I would compare two short sequences. In the first, keep the matrix fixed and change the right-hand side. In the second, change one diagonal coefficient. Count factorizations and solves, and verify each residual against the intended system. Reusing the old factor can look impressively fast until that last check.

For a GPU timing I would separate setup, transfers, solve and result extraction, synchronizing around a wall-clock measurement. A separate end-to-end time still matters. This is a proposed measurement protocol. The memory arithmetic does not establish a speedup for a particular device.

**Make a prediction**　Double the system dimension. How much storage for a dense square matrix?

<details><summary>Compare reasoning</summary>
<p>Four times as many entries at fixed precision. The actual solve can also require factors and workspace.</p>
</details>

### Further reading

[Project notes](/portfolio/osqp-method-in-torch/) · [Solver validation](/blog/solver-validation-and-release-readiness/) · [Reference branch](https://github.com/Ztang-Yit-Xiaang/PyGRANSO/tree/feature/torch-osqp-dense-reference)
