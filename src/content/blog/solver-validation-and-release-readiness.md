---
title: "Two solvers agree. Did either solve the problem?"
date: 2026-09-29
tags:
  - research notes
---

Suppose two solvers both return 0.99 for minimizing $x^2$ subject to $x\ge1$. If I subtract their answers, I get zero. If I subtract the returned point from the lower bound, I get 0.01. Which number should go into the test?

## Write down two assertions

I want both. The first asks whether a translation matches its reference. The second checks the constraint on the original problem. With a feasibility tolerance of 0.001 in these units, both answers fail. The numbers here are a hand example.

## What I keep in the Torch-OSQP record

I keep the input, backend, status, residuals and polishing choice together. The earlier dense audit had an unresolved float64 acceptance check with explicit polishing. That qualification belongs to that audit. The project page and PR #65 give the later scope. A passing comparison alone cannot decide whether to release a solver.

## A feasible answer can still fail

Keep the same problem and try $x=1.1$. Feasibility now passes. Write the constraint as $1-x\le0$ and introduce a nonnegative multiplier $\lambda$. The Lagrangian is $x^2+\lambda(1-x)$. Its two remaining tests are

$$
2x-\lambda=0,\qquad\lambda(1-x)=0.
$$

Stationarity would require $\lambda=2.2$, while a slack constraint forces $\lambda=0$. No multiplier can satisfy both. At $x=1$, $\lambda=2$ passes both and convexity certifies the minimum.

This gives me three hand-checkable cases for a test suite. At 0.99 I expect a feasibility complaint under the stated tolerance. At 1.1 I expect an optimality complaint. At 1 I expect both tests to pass with the right dual value. A status string cannot distinguish a broken checker from a genuine solution. The cases above are examples of what to check, separate from project acceptance records.

**Make a prediction**　Can two different outputs both be optimal?

<details><summary>Compare reasoning</summary>
<p>Yes. Minimize a constant on [0, 1]. Any feasible point works. Compare feasibility, objective and optimality conditions before demanding the same coordinates.</p>
</details>

### Further reading

[Project notes](/portfolio/osqp-method-in-torch/) · [PyGRANSO](https://github.com/Ztang-Yit-Xiaang/PyGRANSO) · [PR #65](https://github.com/sun-umn/PyGRANSO/pull/65) · [Reference branch](https://github.com/Ztang-Yit-Xiaang/PyGRANSO/tree/feature/torch-osqp-dense-reference)
