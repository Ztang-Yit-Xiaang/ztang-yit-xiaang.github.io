---
title: "Can the shortest row matter most?"
description: "Shrink one row without changing its leverage. See what breaks when you delete it."
date: 2026-12-13
tags:
  - Linear algebra
---

## Which row would you discard?

Here is a test I like for a row sampler. Make one row so small that it barely shows up on the plot. Would you still keep it?

$$
A=\begin{pmatrix}1&0\\1&0\\0&t\end{pmatrix},\quad t>0.
$$

The first two rows tell us the same thing. Only the last one responds to $(0,1)$.

## Try sampling by squared length

With one draw proportional to squared row length, the probability of selecting row three is

$$
p_3=t^2/(2+t^2).
$$

At $t=0.1$ that is about half a percent. At 0.01 it is about 0.005%. Shrinking a column changed the sampling distribution without adding a substitute for this row.

## Measure the column space instead

Normalize the two already orthogonal columns to obtain $Q$. Their lengths were $\sqrt2$ and $t$. Row leverage is the corresponding diagonal entry of the projector.

$$
\ell_i=(QQ^\top)_{ii}=\|Q_{i,:}\|^2.
$$

The scores are $1/2,1/2,1$ for every positive $t$. They sum to the rank, two. Divide by two for sampling probabilities. The green bars display scores before normalization.

## Delete the row and find a witness

Try $v=(0,1)$. Before deletion $\|Av\|=t$. After deletion it is zero. No rescaling of the first two rows can repair a relative guarantee along that direction.

At $t=0$ the rank itself changes. Normalizing a zero column is illegal, which is why the slider stops at 0.01. The score calculation explains a sampling choice. A simultaneous guarantee for every direction still needs a sample size and a concentration argument.

### How many samples buy both directions?

Draw $m$ rows independently with replacement using normalized leverage scores. The third row has probability $1/2$. Let $K$ count how often it appears. Missing the vertical axis means $K=0$. Missing the horizontal axis means $K=m$. For positive $m$ these events are disjoint. With eight draws the probability of losing rank is $2^{1-8}=1/128$.

Now scale each sampled row $i$ by $1/\sqrt{mp_i}$. For $v=(a,b)$ the sketched squared length becomes

$$
\frac{4(m-K)}m a^2+\frac{2K}m t^2 b^2.
$$

Compare it with $2a^2+t^2b^2$. The two relative factors are $2-2K/m$ and $2K/m$. Both must lie within $\varepsilon$ of one, and that condition suffices for every vector. With eight draws and 20% tolerance only $K=4$ works. Its probability is $\binom84/256=70/256$. Preserving rank is far easier than preserving every length.

**Your turn**　Does one leverage draw guarantee success?

<details><summary>Check your reasoning</summary>
<p>No. The third row is still missed with probability 1/2. One draw cannot preserve rank two.</p>
</details>

### Sources and next steps

[Projection](/blog/projection-and-residual/) · [Randomized sketching project](/portfolio/randomized-sketching/)
