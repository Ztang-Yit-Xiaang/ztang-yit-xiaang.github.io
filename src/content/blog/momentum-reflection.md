---
title: "Can a downhill step increase the loss?"
description: "Reflect a velocity vector, keep its length, and test the loss at the landing point."
date: 2026-12-13
tags:
  - Optimization
---

When I look at a proposed momentum step, I want to keep two questions separate. Which way does the loss change **at the start**? What is the loss **where I land**? A reflected vector gives me a clean example where the answers disagree.

## Reflect only the normal component

At a point $p$ with nonzero gradient $g$, let $u=g/\|g\|$. Split a proposed velocity $v$ into its projection onto $u$ and the remainder. A reflection flips that projection and leaves the perpendicular part alone.

$$
v'=v-2(v^\top u)u.
$$

The two pieces are perpendicular, so changing the sign of one preserves the squared length. Taking the dot product with $g$ also gives $g^\top v'=-g^\top v$. Hence a strictly uphill trial velocity becomes a downhill direction. At a zero gradient the normal is undefined, so this formula needs a guard.

## Follow the landing point

Use $f(x,y)=(x^2+y^2)/2$ and start at $p=(1,0)$. The unit normal is $(1,0)$. Choose the trial velocity $v=(1,1)$. Its reflection is $v'=(-1,1)$.

The reflected velocity has directional derivative $-1$ at the start. The figure draws both candidate moves for the same step length parameter $h$. The circle passes through all points with the starting loss $1/2$.

$$
f(p+h v')=\tfrac12-h+h^2.
$$

Subtract $f(p)$. The change is $h(h-1)$. For $0<h<1$ I land inside the circle. At $h=1$ I am back on it. At $h=1.5$ the loss is $1.25$, even with that negative initial derivative.

## What the experiment must compare

In my [collision optimizer prototype](/portfolio/collision-gradient-descent/), the active intervention checks direction and a paired loss change over repeated steps. This picture isolates the reflection after a trigger. It omits the velocity history and the trigger itself.

To test whether reflection helped, I would compare it with a restart at the same trigger and an uninterrupted momentum run. I would also count the evaluations used to check each trial. Otherwise one run may quietly spend more objective calls.

### A bound I would check before running an experiment

For a reflected direction $d$ with $g^\top d<0$ and an $L$-Lipschitz gradient, the change in loss is at most $h g^\top d+Lh^2\|d\|^2/2$. Factor out $h>0$. A sufficient interval is

$$
0<h<\frac{-2g^\top d}{L\|d\|^2}.
$$

Reflection preserves length because $(I-2uu^\top)^2=I$ and the matrix is symmetric. It can change the numerator while leaving the denominator alone. In this circular quadratic the curvature bound is exact. Doubling speed doubles the numerator but quadruples the denominator. That gives a prediction to test in the last panel.

## Try changing the speed

Double the reflected velocity while keeping its direction. Which positive values of $h$ decrease the objective?

<details><summary>Work through the new boundary</summary>
<p>Replace h by 2h. The change becomes 2h(2h − 1), which is negative exactly when 0 &lt; h &lt; 0.5. The direction did not change. Doubling the speed halved the safe interval for this example.</p>
</details>

Inspect the [reflection formula](https://github.com/Ztang-Yit-Xiaang/Collision-Gradient-Descent/blob/main/src/collision_optim/core.py#L49-L58) and the [trigger and restart control](https://github.com/Ztang-Yit-Xiaang/Collision-Gradient-Descent/blob/main/src/collision_optim/active.py#L65-L106).
