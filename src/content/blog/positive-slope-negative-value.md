---
title: "A rising line below zero"
description: "Slide a line to break a claim about derivatives. Find the missing information and prove a repair."
date: 2026-12-13
tags:
  - Proof techniques
---

A function climbs everywhere. Must it be positive? When I first draw the tangent arrows, it feels plausible. Then I cover the vertical axis and realize I have hidden exactly the information I need.

## Make the claim precise

Suppose $f$ is differentiable on $\mathbb{R}$ and $f'(x)>0$ everywhere. A proposed conclusion is that $f(x)>0$ for every $x>0$. To disprove it, I only need **one** function meeting the hypothesis and **one** positive input where the conclusion fails.

## Move the line without changing the slope

Try $f_b(x)=x+b$. Every member of the family has derivative 1. Slide the intercept to $b=-2$ and read the marked point. At $x=1$, the value is $-1$.

The boundary is also worth keeping. At $b=-1$, the value is exactly zero. A strict inequality fails there too. Replacing “positive” with “nonnegative” would fix only the boundary example.

## Repair the statement and prove it

Add one checkable condition: $f(0)\geq0$. For an arbitrary $x>0$, differentiability gives continuity on $[0,x]$. By the mean value theorem there is some $c$ between 0 and $x$ such that

$$
f(x)=f(0)+x f'(c).
$$

The first term is nonnegative and the second is strictly positive. This proves the repaired claim. The derivative controls the change. The extra value tells me where the change starts.

Could the extra condition be weaker? Under these hypotheses it is necessary too. If $f(0)<0$, continuity gives negative values for sufficiently small positive inputs.

### What survives in several dimensions?

Let $f$ be continuously differentiable and pick a nonzero vector $x$ with nonnegative entries. Restrict the function to the segment $g(t)=f(tx)$. Then

$$
f(x)-f(0)=\int_0^1 \nabla f(tx)^\top x\,dt.
$$

If every partial derivative along the segment is positive, at least one component contributes strictly and none subtracts. The difference is positive. The condition $\|\nabla f\|>0$ alone cannot replace this sign test. Take $f(x,y)=x-2y$. The gradient length is always $\sqrt5$, yet at $(1,1)$ the function is −1. To read movement along a direction we need a [dot product](/blog/why-negative-gradient/).

## Try weakening the hypothesis

Keep $f(0)\geq0$ but assume only $f'(x)\geq0$. Can we keep the strict conclusion?

<details><summary>Reveal a counterexample</summary>
<p>The constant zero function meets both assumptions. The same mean value argument proves only a nonnegative result. Requiring a strictly positive starting value would restore strict positivity for positive inputs.</p>
</details>

This is how I use an [assumption audit](https://github.com/Ztang-Yit-Xiaang/mathproof-skill/pull/36). I check what each added condition buys, and whether I could verify it before solving the problem. See the [MathProof project](/portfolio/mathproof-skill/) for the distinction between an informal repair and a checked statement.
