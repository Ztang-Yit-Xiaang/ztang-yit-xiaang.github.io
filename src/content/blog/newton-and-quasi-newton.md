---
title: "What does curvature buy us?"
description: "Compare gradient descent, Newton, damping and BFGS on a valley with two very different curvatures."
date: 2026-12-13
tags:
  - Descent & curvature
---

## See the conditioning problem

Start at $(1,1)$ on $f=(x^2+ay^2)/2$, with $a\geq1$. Change $a$ to squeeze the contours. The Hessian $H=\operatorname{diag}(1,a)$ has condition number $a$. A stable gradient step of size $1/a$ clears the steep coordinate, but leaves $x=1-1/a$. At $a=16$ that is still 93.75% of the starting error along the slow axis.

## Minimize a local quadratic

Expand around the current point. The quadratic model is $f+g^\top p+p^\top Hp/2$. Differentiate with respect to $p$.

$$
Hp=-g,\qquad p=(-1,-1).
$$

Solve this linear system rather than forming the inverse. Here the model is exact and positive definite, so one Newton step reaches the minimum. Near a smooth nondegenerate minimum with locally Lipschitz Hessian, full Newton steps can converge quadratically.

## Make the step less trusting

An indefinite Hessian can send Newton uphill. A shift large enough to make $H+\lambda I$ positive definite restores descent for nonzero $g$. With $\lambda=1$ the new point in this example is $(1/2,1/(a+1))$. A line search instead scales a proposed direction after testing the actual loss.

## Recover curvature from gradients

BFGS uses a displacement $s$ and a gradient change $y$ to update a Hessian estimate $B$.

$$
B^+=B-\frac{Bss^\top B}{s^\top Bs}+\frac{yy^\top}{y^\top s}.
$$

For $B=I$, $s=(0,1)$ and $y=(0,a)$ the last two terms replace only the second diagonal entry. The estimate becomes exact by luck. A general displacement only enforces $B^+s=y$. Positive curvature $y^\top s>0$ preserves positive definiteness. L-BFGS stores recent pairs to avoid a dense matrix.

### Can a single pair keep a whole matrix positive definite?

Take any nonzero $z$. Multiplying the BFGS formula by $z$ on both sides gives

$$
z^\top Bz-\frac{(z^\top Bs)^2}{s^\top Bs}
+\frac{(z^\top y)^2}{s^\top y}.
$$

The first two terms measure what is left after projecting $z$ onto $s$ in the inner product defined by positive definite $B$. Cauchy–Schwarz makes their sum nonnegative. Equality forces $z$ to be a nonzero multiple of $s$. In that case the last term is strictly positive because $s^\top y>0$. This proves the claim in every direction.

Try $B=I$, $s=(1,0)$ and $y=(-1,0)$. The formula replaces the first diagonal entry by −1. This explains the practical interest in a curvature check, damping or skipping an update. Collecting more pairs cannot rescue an invalid argument for positivity.

**Your turn**　What would a horizontal displacement teach BFGS here?

<details><summary>Check your reasoning</summary>
<p>Nothing new from the identity. The first curvature is already one, so the vertical curvature stays unknown.</p>
</details>

### Papers and further reading

[Boyd & Vandenberghe · Convex Optimization, §9](https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf) · [Stanford CS231n · Neural Networks Part 3](https://cs231n.github.io/neural-networks-3/)
