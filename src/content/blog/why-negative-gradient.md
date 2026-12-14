---
title: "Why follow the negative gradient?"
description: "Rotate a unit arrow. Prove which direction decreases the linear model fastest and see how the norm changes the answer."
date: 2026-12-13
tags:
  - Descent & curvature
---

## Predict the loss before taking a step

At a differentiable point let $g=\nabla f(x)=(3,4)$. Choose a unit vector $d$ and a small distance $h>0$. The directional derivative is a prediction per unit distance.

$$
f(x+hd)=f(x)+h\,g^\top d+o(h).
$$

I measure the dial angle from $g$. At $90^\circ$ the first-order prediction vanishes. A curved surface can still rise.

## Put a floor under that prediction

Why limit the length? Without a budget we could multiply any descent vector by a million. Over the Euclidean unit ball, Cauchy–Schwarz gives

$$
g^\top d\geq-\|g\|_2\|d\|_2\geq-5.
$$

The dashed line in the diagram projects $d$ onto the gradient axis. Only this component affects the linear term.

## Find the equality case

At $180^\circ$ we have $d=-g/5=(-0.6,-0.8)$. It attains the lower bound, so no other unit vector can improve the linear prediction. Writing $h=5\eta$ recovers the familiar $x-\eta g$.

If $g=0$, every direction ties at first order. Think of the origin of $x_1^2-x_2^2$. A zero gradient alone cannot certify a minimum.

## Change the meaning of one unit

With $\|d\|_\infty\leq1$ the feasible set is a square. Each coordinate can move one unit, so $(-1,-1)$ gives $-7$. The extra decrease comes from a different budget. Under $d^\top H d\leq1$ with $H$ positive definite, the minimizing direction is proportional to $-H^{-1}g$. Apply the same inequality to $H^{1/2}d$ and $H^{-1/2}g$.

Boyd and Vandenberghe develop this geometry in §9.4. Now separate direction from [step size](/blog/gradient-descent-step-size/).

### Does the direction buy a real decrease?

Suppose the gradient changes by at most $L$ times the distance between points along the step. Put $s$ for the displacement. Integrate the directional derivative from $x$ to $x+s$. The difference from the linear prediction is bounded by

$$
\begin{aligned}
&\int_0^1(\nabla f(x+ts)-g)^\top s\,dt\\
&\le\int_0^1 Lt\|s\|^2\,dt=\tfrac L2\|s\|^2.
\end{aligned}
$$

For $s=-\eta g$ the predicted drop is $\eta\|g\|^2$. Subtract the possible curvature cost. We can guarantee a drop of at least $\eta(1-L\eta/2)\|g\|^2$. At $\eta=1/L$ this certificate is strongest. Beyond $2/L$ it gives no decrease guarantee. A flat direction may tolerate more.

Try $g=(3,4)$ and $L=10$. The safe choice predicts a drop of 2.5 and certifies at least 1.25. That gap is the price of only knowing a bound on curvature.

**Your turn**　What happens with a unit ℓ₁ budget?

<details><summary>Check your reasoning</summary>
<p>Spend it on the second coordinate. The vector (0, −1) gives −4, the negative of the largest absolute gradient component.</p>
</details>

### Papers and further reading

[Boyd & Vandenberghe · Convex Optimization, §9](https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf) · [Stanford CS231n · Neural Networks Part 3](https://cs231n.github.io/neural-networks-3/)
