---
title: "How far should a gradient step go?"
description: "Follow a quadratic through four updates. Find the exact boundary between overshooting and diverging."
date: 2026-12-13
tags:
  - Optimization
---

Here is the question I ask before tuning a learning rate. If the next point jumps across the minimum, did I take too large a step? Compare 0.8 with 1 in the figure. At 0.8, the signs alternate, yet the points get closer to zero.

## Reduce an optimizer to one number

Start at $x_0=1$ and minimize $f(x)=x^2$. Its derivative is $2x$. One gradient step with a fixed learning rate $\eta$ gives

$$
x_{k+1}=x_k-\eta(2x_k)=(1-2\eta)x_k.
$$

Write $r=1-2\eta$. Each step multiplies the current point by the same number. After $k$ updates the point is $r^k x_0$ and the loss is $r^{2k}x_0^2$. **The sign of the multiplier tells me which side I land on. Its magnitude tells me whether I got closer.**

## Look at the boundary cases

- At $\eta=0.25$, each step halves the distance and quarters the loss.
- At $\eta=0.5$, a single step reaches zero.
- At $\eta=0.8$, the multiplier is $-0.6$. The first three points after the start are $-0.6$, $0.36$ and $-0.216$.
- At $\eta=1$, the points alternate between $1$ and $-1$ forever. The loss stays flat.
- At $\eta=1.1$, the distance grows by a factor of $1.2$ per step.

The drawing connects successive iterates to show their order. The horizontal axis counts updates, so the zigzag is a history of positions, not the graph of the objective.

## Carry the calculation to another curvature

For $f(x)=\frac{a}{2}x^2$ with $a>0$, the multiplier becomes $1-\eta a$. Starting away from zero, convergence to zero is equivalent to

$$
|1-\eta a|<1
\quad\Longleftrightarrow\quad
0<\eta<2/a.
$$

On a diagonal quadratic with positive entries, this calculation applies to every coordinate. A single fixed rate that works from **every** starting point must satisfy the tightest of those bounds. This explains why a narrow direction can dictate the pace of a wide one.

### Which stable rate is fastest in the worst direction?

Rotate a positive definite quadratic into its eigenbasis. Each component of the error gets multiplied by $1-\eta\lambda_i$. If the smallest and largest eigenvalues are $\mu$ and $L$, the largest absolute multiplier occurs at an endpoint. The graph of an absolute affine function is V-shaped.

At first increasing $\eta$ improves the slow direction. Eventually the steep direction oscillates so much that it becomes the bottleneck. Balance the magnitudes $1-\eta\mu=\eta L-1$ to get

$$
\eta_*=\frac2{L+\mu},\qquad
\rho_*=\frac{L-\mu}{L+\mu}.
$$

For the next example the eigenvalues are 2 and 8. The balanced rate is 0.2 and the two multipliers are 0.6 and −0.6. After ten steps each error component has shrunk to about 0.006 of its initial magnitude. This is the best fixed scalar rate for worst-case Euclidean error on this quadratic. If the initial error lives on one axis, we can do better.

[Distill · Why Momentum Really Works](https://distill.pub/2017/momentum/) follows the same eigenbasis into momentum.

## Try a two-coordinate problem

Take $f(x,y)=x^2+4y^2$. Does $\eta=0.3$ work from $(1,1)$?

<details><summary>Check the two multipliers</summary>
<p>The multipliers are 0.4 and −1.4. The first coordinate shrinks, but the second one grows in magnitude. Both converge from every start only for a rate strictly between 0 and 0.25. Starting on the x-axis would have hidden the unstable direction.</p>
</details>

Try a different landscape in the [optimization playground](/work/optimization-playground/). Next, [keep the direction downhill and change the distance](/blog/momentum-reflection/).
