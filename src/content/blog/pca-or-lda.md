---
title: "Which axis keeps the labels apart?"
description: "Rotate a line through eight points. Watch PCA and Fisher’s criterion pick perpendicular directions."
date: 2026-12-13
tags:
  - "UMN · CSCI 5521"
---

## Start with eight points

My margin note says $W^\top W=I$. I kept wondering how an orthonormal basis could still lose information. Try keeping only one column of that basis.

Take every combination of $x=\pm3$ and $y\in\{-2,-1,1,2\}$. Color by the sign of $y$. The mean is already zero. Turn a unit vector $u=(\cos\theta,\sin\theta)$ from horizontal to vertical. At zero degrees the colors land on top of each other. Can that still be the best projection?

## Measure what survives

For a point $a=(x,y)$, save the single number $t=u^\top a$. With equal weights on the eight points, the average of $xy$ is zero because each term has a mirror image. The two mean squares are 9 and 2.5. Expand the square of $t$ to get

$$
V(\theta)=9\cos^2\theta+2.5\sin^2\theta.
$$

This is $9-6.5\sin^2\theta$. PCA picks the horizontal axis. Using the sample denominator 7 multiplies both eigenvalues by $8/7$ and leaves the direction unchanged.

## Try to reconstruct a point

The decoder puts $t$ back at $ut$. Because $u$ has length one, the residual is perpendicular to the line. Pythagoras gives

$$
\|a-ut\|^2=\|a\|^2-t^2.
$$

Average the squared dashed lengths. The error is $11.5-V(\theta)$, so maximizing variance also minimizes the mean squared reconstruction error. At zero degrees, $(3,2)$ comes back as $(3,0)$.

Here $W=u$ has one column. The scalar $W^\top W$ is one, while $WW^\top$ has rank one in a two-dimensional space. The lost coordinate explains the difference.

### From eight dots to any number of axes

For centered data with covariance $C$, the retained variance of an orthonormal frame $W$ of width $k$ is $\operatorname{tr}(W^\top C W)$. Write $C=U\Lambda U^\top$ and order the eigenvalues from largest to smallest. The trace is

$$
\sum_i\lambda_i a_i,\quad a_i=\|W^\top u_i\|^2.
$$

Each $a_i$ lies between zero and one because projection cannot increase length. Their sum is $k$ by cyclicity of the trace. Spending any weight on a smaller eigenvalue while a larger one has room cannot improve the weighted sum. The upper bound is the sum of the first $k$ eigenvalues, attained by their eigenvectors. A tie at the cutoff explains how two different learned frames can have the same reconstruction error. Compare the [projectors](/blog/projection-and-residual/) before comparing individual signed columns.

## Now ask for separation

The two class means sit at $(0,\pm1.5)$. After projection their gap is $3\sin\theta$. Each class has horizontal variance 9 and vertical variance 0.25. Divide the squared gap by the average within-class variance to get this version of Fisher’s criterion.

$$
J=\frac{9\sin^2\theta}{9\cos^2\theta+0.25\sin^2\theta}.
$$

As the line rotates toward vertical, the numerator grows and the denominator shrinks. At 90 degrees $J=36$, and a threshold of zero separates every point. Labels changed what counts as useful information.

**Your turn**　What is the mean squared error at 45°?

<details><summary>Check your reasoning</summary>
<p>Both squared trigonometric terms are ½. The variance is 5.75, so the error is also 5.75.</p>
</details>

<details><summary>What if we standardize both coordinates?</summary>
<p>Divide each centered coordinate by its own standard deviation. Here the covariance becomes the identity because the cross term was zero. Every unit direction now has variance one. The labels still separate vertically. The PCA answer depended on the units of the input.</p>
</details>

### From the notebook

CSCI 5521 · Dimensionality Reduction I, pp. 12–16, 25 · II, pp. 9–11, 14

My PCA and class scatter notes led to this eight-point example.
