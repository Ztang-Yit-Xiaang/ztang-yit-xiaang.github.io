---
title: "Torch-OSQP for PyGRANSO"
date: 2026-09-29
---

## The problem
PyGRANSO solves constrained, nonsmooth optimization problems. At every iteration it has to solve a quadratic program, and it hands that job to OSQP, a C solver that runs on the CPU. PyGRANSO itself lives in PyTorch and can keep its data on a GPU, so each iteration moves data from one device to the other and back. A PyTorch translation of OSQP keeps the whole computation in one framework and on one device, but only if the translation can be trusted.

## What I built and studied
Working with **Ju Sun**, I translated a fixed revision of the OSQP C source into PyTorch line by line, including its sparse LDL factorization and its AMD ordering routine. The standard is strict: double-precision results must be **identical to C in every binary digit**, compared byte for byte with no tolerance. Any difference then points to a specific line.

An earlier version used a general dense solver for the linear system inside each ADMM step. It reached the same status in the same number of iterations as C, but its digits were never identical. Replacing it with a translation of the ordering and factorization routines that OSQP itself uses closed that gap. The contribution is the translation and its validation; OSQP's algorithm and its linear-algebra routines remain prior work.

## Why the engineering matters
Agreement, accuracy, and speed are three separate questions, and each needs its own test.

Reasonable answers are not evidence: a translation can stop with the same status after the same number of iterations and still compute different numbers. The order in which the equations are eliminated decides every digit that follows, so the ordering routine has to be translated as faithfully as the factorization.

Agreement is also not accuracy. On one constructed 2 × 2 linear system with condition number 2.62, the C program and the translation agree in every digit, and both are wrong by 16.7%. Solving the same equations in a different order brings the error down to rounding level. This is a single example, not a rate of failure, but it shows that matching a reference proves the translation is faithful, not that the reference is correct.

## What the symposium tests cover
In the double-precision CPU cases reported on the poster, **the comparisons matched C bit for bit**, with polishing off and on. On a problem that cannot be set up, the translation fails as C does, where the earlier dense version returned an answer. Matching a setup failure still leaves the problem unsolved.

On GPU tensors, status and iteration counts match C and the digits are identical in most cases. The exceptions are the tests that replace the problem matrices between solves, and **those are still open**.

Speed depends on the problem. Measured on one A40 GPU against C on one CPU thread:

- 2,000 independent blocks, structure reused between solves: 0.39 to 0.40 of the C time.
- The same blocks, counting setup for a new structure: 3.9 to 4.1 times the C time.
- A sequential problem with long chains of dependent operations (QPLIB_8845): about 15 times slower.

These timings describe the solver on its own. **The complete PyGRANSO package with the translation inside it has not been measured yet**, and a comparison with the GPU backend written by the OSQP authors is still to come.

PyGRANSO uses autograd for objective and constraint gradients before forming the QP. **The OSQP solve itself is not an automatically differentiable layer.**

## Which version should I read?

As of December 13, 2026, [my PyGRANSO fork](https://github.com/Ztang-Yit-Xiaang/PyGRANSO) uses the PyTorch translation by default. The direct solver uses AMD ordering and QDLDL factorization. [Upstream proposal #65](https://github.com/sun-umn/PyGRANSO/pull/65) remains open. The earlier dense branch below captures a different stage of the comparison.

[Read the validation note](/blog/solver-validation-and-release-readiness/) · [Earlier dense reference branch](https://github.com/Ztang-Yit-Xiaang/PyGRANSO/tree/feature/torch-osqp-dense-reference)

## Final report and symposium poster
Prepared for the Fall 2026 UROP Virtual Symposium, as a December 2026 research snapshot.

[Read the UROP final report (PDF)](/files/torch-osqp/UROP_Final_Report.pdf) · [View the poster (PDF)](/files/torch-osqp/Torch_OSQP_UROP_poster.pdf) · [Video script](/files/torch-osqp/Video_script.md) · [Poster source (LaTeX)](/files/torch-osqp/poster_columns.tex)
