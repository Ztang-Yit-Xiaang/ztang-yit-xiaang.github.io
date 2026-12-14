---
title: "What does a projector throw away?"
description: "Split (3, 2) into two perpendicular pieces and recover the formula for a whole subspace."
date: 2026-12-13
tags:
  - Linear algebra
---

## Store one number

In my PCA notes I wrote $W^\top W=I$. A few lines later I was trying to reconstruct a point with $WW^\top$. Interchanging the two factors changes the question.

Fix $x=(3,2)$ and a unit direction $u$. If I can keep only one number along this line, which multiple $tu$ should stand in for $x$?

## Complete the square

Expand the squared distance. Since $u^\top u=1$,

$$
\|x-tu\|^2=13-2t\,u^\top x+t^2.
$$

The only varying square is $(t-u^\top x)^2$. Its minimum occurs at $t=u^\top x$. At 0° we save 3 and recover $(3,0)$. At 90° we save 2 and recover $(0,2)$.

## Where did the missing part go?

Write $P=uu^\top$ and $r=x-Px$. A one-line check gives

$$
u^\top r=u^\top x-(u^\top u)u^\top x=0.
$$

Turn the line near 34°. The dashed residual almost disappears. Rotate another 90°. Almost all of the point now lives in the residual.

## Replace one direction with a basis

Put orthonormal columns in $Q$. Now $Q^\top x$ collects the coordinates and $QQ^\top x$ puts them back into the original space. Because $Q^\top Q=I$, applying the projector twice gives the same result.

$$
\|x\|^2=\|Px\|^2+\|(I-P)x\|^2.
$$

PCA measures the energy we keep. In Hutch++ the complement $I-P$ tells us where we still need to sample.

### What if the columns overlap?

Give me two measured directions $a_1=(1,0,0)^\top$ and $a_2=(1,1,0)^\top$ and a point $x=(3,2,4)^\top$. Stacking the directions into $A$, blindly using $AA^\top x$ gives $(8,5,0)^\top$. Even a point already in the plane can move.

A closest point $Ac$ needs residual perpendicular to **both** columns. Hence $A^\top(x-Ac)=0$. In this example the normal equations are

$$
\begin{pmatrix}1&1\\1&2\end{pmatrix}c
=\begin{pmatrix}3\\5\end{pmatrix}.
$$

They give $c=(1,2)^\top$ and $Ac=(3,2,0)^\top$. The residual is $(0,0,4)^\top$. For any other coefficients $d$, the squared error splits into 16 plus $\|A(c-d)\|^2$. That proves global minimality. A thin QR factorization gives the same point as $QQ^\top x$ without forming an inverse. Dependent columns can make the coefficients ambiguous while the projected point stays unique.

**Your turn**　What if the direction is (2, 0)?

<details><summary>Check your reasoning</summary>
<p>Divide the dot product by the squared length 4. The coefficient is 6/4, giving (3, 0) again.</p>
</details>

### Sources and next steps

MATH 4242 · Applied Linear Algebra §4.4 · [PCA](/blog/pca-or-lda/) · [Hutch++](/blog/hutch-plus-plus-trace/)
