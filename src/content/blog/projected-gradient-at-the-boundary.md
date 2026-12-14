---
title: "The minimum has slope −1"
description: "Take a step past the boundary. Projection and a KKT multiplier explain why the next step stops."
date: 2026-12-13
tags:
  - "UMN · IE 3013 · EE 5239"
---

## When does the slope have to vanish?

My IE 3013 summary puts several convergence tests on one page. The easiest one to misuse is a small gradient. For a differentiable function at an interior minimum we can test motion in either direction. A boundary takes one direction away.

$$
\min_{0\le x\le2}\ \tfrac12(x-3)^2.
$$

The slope $f'(x)=x-3$ is negative throughout the interval. Every feasible move to the right helps, so the best point is 2. Its slope is $-1$.

## Take a step that ignores the wall

Start at $x=1$. The slope there is $-2$, so a gradient step of size $s>0$ proposes

$$
y=1-s(-2)=1+2s.
$$

At 0.2 the proposal is 1.4. At 0.5 it lands on the wall. Try 1 and it finds the unconstrained minimum at 3, a point we cannot use. Reducing the objective alone cannot certify feasibility.

## Find the nearest feasible point

Project onto $C=[0,2]$. If the proposal lies inside the interval it is already its own nearest point. Above 2 the distance to $y$ decreases all the way to the right endpoint. The lower case is symmetric.

$$
P_C(y)=\min(2,\max(0,y)).
$$

The update is $x^+=P_C(y)$. From 1, all steps of size at least 0.5 now agree. This clipping formula depends on the interval geometry. For a general convex set the projection may itself require an optimization problem.

## Test a fixed point and check KKT

Restart at 2. Every positive step proposes $2+s$ and returns to 2. The projected gradient mapping is

$$
G_s(x)=\frac{x-P_C(x-s f'(x))}{s}.
$$

Here $G_s(2)=0$. The KKT calculation says the same thing. Use constraints $x-2\le0$ and $-x\le0$ with nonnegative multipliers $\lambda,\mu$. The lower bound is slack, so $\mu=0$. Stationarity becomes $-1+\lambda-\mu=0$, giving $\lambda=1$. Feasibility and complementary slackness hold, and convexity makes these conditions sufficient.

### What does the multiplier predict in real units?

Replace the upper limit by $b>0$. The optimal point is $\min(b,3)$, so the optimal cost is $V(b)=\max(3-b,0)^2/2$. For $b<3$, differentiation gives $V'(b)=b-3=-\lambda$. At $b=2$ I should save about 0.1 units of loss if I loosen the constraint by 0.1.

Check the prediction. The exact saving is $0.5-0.405=0.095$. The missing 0.005 is the quadratic remainder. Once $b$ exceeds 3, extra room has zero value. In this example we can read the multiplier as a marginal price because we explicitly solved the perturbed problem. That interpretation needs more care when an optimum is nonunique or the value function has a corner.

**Your turn**　Move the upper bound to 2.5. What multiplier balances the slope?

<details><summary>Check your reasoning</summary>
<p>At 2.5 the slope is −0.5. The active upper bound needs a multiplier of 0.5.</p>
</details>

<details><summary>Which inequality certifies the boundary?</summary>
<p>At x = 2 the gradient is −1. For every feasible z, the product (−1)(z − 2) is nonnegative. Convexity puts the function above its tangent, so f(z) is at least f(2). This gives a second certificate without solving for multipliers.</p>
</details>

### From the notebook

IE 3013 · EE 5239 · EE 5239, Lecture 6b, pp. 14–26 · Lecture 8, pp. 11–14

I paired my IE 3013 descent notes with the projection and duality lectures.
