---
title: "How can 1 and 49 both estimate 25?"
description: "Drop 3 and 4 into two counters. Replay signed collisions and find the term that averages away."
date: 2026-12-13
tags:
  - Proofs from papers
---

## Two counters, three answers

The first time I see 49, I want to debug the code. Before I do, I try the same two numbers with a different sign. Now the answer is 1. What could possibly make both runs useful?

Write $x=(3,4)^\top$. We want its squared length $F=\|x\|_2^2=25$. Imagine a stream so wide that we can only afford a few running totals. For each coordinate $i$, pick a bucket $h(i)$ and a fair sign $\sigma_i$ once. Send every update to that coordinate to the same bucket with the same sign. The whole operation is linear.

$$
S e_i=\sigma_i e_{h(i)},\qquad Z=\|Sx\|_2^2.
$$

Here $e_i$ has a single 1 in slot $i$. Each column of $S$ therefore has just one nonzero entry. Try **1, 2, 3** on the replay. The first two columns land together in the first two runs. We square $3+4$, then $3-4$. In the third run they land apart and we square before adding.

**Which proof?** Charikar, Chen and Farach-Colton use signed counters in §3 to estimate item frequencies. For the squared length here I use Weinberger et al., Lemma 2, taking both inputs of their inner product to be $x$. The two-counter replay is my example.

## What the signs actually cancel

Look at the Gram matrix $S^\top S$. Its diagonal is all ones because every column has length one. Two different columns have dot product zero unless they hit the same bucket. Call the indicator of that event $C_{ij}$. Expanding $x^\top S^\top Sx$ gives

$$
Z-F=2\sum_{i<j}x_ix_j C_{ij}\sigma_i\sigma_j.
$$

The 2 counts the two mirror entries. In our example the only possible extra term is $2\cdot3\cdot4=24$ with either sign. Freeze the buckets, even a terrible assignment with every coordinate in one bucket. Independent fair signs still give $\mathbb E[\sigma_i\sigma_j]=0$ for $i\ne j$. So $\mathbb E[Z\mid h]=F$. The vertical bar means we only redraw the signs.

Now unfreeze the buckets. Two independent uniform choices among two buckets collide half the time. The two signs then agree half the time. This gives probabilities $1/4,1/2,1/4$ for $1,25,49$. Their weighted average is 25. This is **unbiasedness**. A single run can still miss by 24.

## How much noise survives?

Variance measures the average squared miss. In the picture only the two outer outcomes contribute, so it is $24^2/2=288$. Can we get that number without listing every sketch?

Square the sum above. A product from two different unordered pairs vanishes on averaging. Even if the pairs share a coordinate, say $(1,2)$ and $(1,3)$, the signs multiply to $\sigma_1^2\sigma_2\sigma_3$. A lone fair sign still kills the term. Disjoint pairs need independence of four signs. Identical pairs leave $C_{ij}^2=C_{ij}$.

With signs independent of the hash and collision probability $1/b$ for every pair in $b$ buckets, we get

$$
\begin{aligned}
\operatorname{Var}(Z)
&=\frac4b\sum_{i<j}x_i^2 x_j^2\\
&=\frac2b\left(F^2-\sum_i x_i^4\right).
\end{aligned}
$$

The last step comes from squaring $F=\sum_i x_i^2$. Plug in $b=2$ and get $625-81-256=288$. Now compare $(5,0)$ with $(3,4)$. Both have $F=25$. Only one has a pair that can interfere, so only one needs a variance budget.

## Would you stop after the second run?

In this fixed replay the mean lands exactly on 25 at run 2, then slides to 19 at run 8. It is 24.25 at 64. The sequence was chosen to show the collisions. A guarantee has to describe **new independent sketches**.

Average $n$ independent copies. When we square the sum of their centered errors, the mixed terms again have mean zero. Dividing by $n^2$ leaves $\operatorname{Var}(\bar Z)=288/n$. At 64 runs the root mean squared error is about 2.12. That is a scale for the error across experiments, never a cap on one run.

### From squared error to a probability

Whenever the absolute miss is at least 5, the squared miss is at least 25. So the contribution from just those runs already gives

$$
25\Pr(|\bar Z-25|\ge5)\le\frac{288}{n}.
$$

For $n=116$ the resulting upper bound is below 10%. This is Chebyshev's inequality, derived here just for our example. Reusing the exact same $S$ a hundred times gives a hundred identical answers. None of that averaging buys us a single new independent observation.

**Your turn**　If I remove the random signs, will enough repetitions fix the estimate?

<details><summary>Check your reasoning</summary>
<p>No. With two buckets I get 49 or 25 with equal probability. The mean is 37. Averaging shrinks the fluctuations around 37 and leaves the bias of 12 intact.</p>
</details>

### Sources and next steps

[CMU · Woodruff, Lecture 7](https://www.cs.cmu.edu/afs/cs/user/dwoodruf/www/teaching/15859-fall21/weekSeven.pdf) · [The same cancellation in Hutch++](/blog/hutch-plus-plus-trace/) · [Replay GIF](/images/countsketch.gif)
