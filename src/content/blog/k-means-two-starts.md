---
title: "One dataset, two K-means answers"
description: "Move one initial center. A single tie changes which group keeps the middle pair."
date: 2026-12-13
tags:
  - "UMN · CSCI 5521 · STAT 4051"
---

## Fix the data and move one seed

In my handwritten runs I counted iterations. Only after comparing the residuals did I ask whether the faster run found a better answer. Here is a smaller test you can do without a calculator.

Place six observations at $0,1,5,6,10,12$. Set $K=2$. Start the left center at zero and the right center at $b$. The quantity we want to reduce is the within-cluster sum of squares

$$
\mathrm{WSS}=\sum_i(x_i-\mu_{g_i})^2.
$$

## Assign each point to its nearer center

The boundary solves $x^2=(x-b)^2$. Since $b>0$, it sits at $b/2$. Send ties left throughout.

Set $b=6$. The boundary is 3, so only 0 and 1 go left. Now try $b=12$. The boundary is 6. The point at 6 lands exactly on it and joins 0, 1 and 5. One pair has switched sides before either mean moves.

## Replace the centers by means

Why the mean? In a group of size $m$, expand each residual around the group mean $\bar x$. The cross term vanishes because the deviations sum to zero.

$$
\sum_i(x_i-c)^2
=\sum_i(x_i-\bar x)^2+m(c-\bar x)^2.
$$

Only the last term depends on $c$. With the first start the new centers are 0.5 and 8.25. With the second they are 3 and 11. Each update minimizes WSS for its current assignment.

## Check the assignment again

The new midpoints are 4.375 and 7. Neither crosses a point, so both runs have stabilized. For the first split WSS is $0.5+32.75=33.25$. For the second it is $26+2=28$. Both runs stop after one update. Their costs differ.

For an elbow plot, try several recorded starts at each $K$ and keep the best cost. The global optimum cannot increase when another group is allowed, since splitting a group and refitting cannot raise the cost. A single fitted run need not follow that curve.

### Can we certify the best split just this once?

Sort the line. For two distinct ordered centers the nearer center changes at their midpoint, so some optimum consists of two contiguous groups. We only have five cuts to check. For a block of $m$ points let $S$ be its sum and $Q$ its sum of squares. Expanding around the mean gives cost $Q-S^2/m$.

The whole sample has $S=34$ and $Q=306$. Cut after the fourth point. The left cost is $62-12^2/4=26$. The right cost is $244-22^2/2=2$. Sweeping the five possible cuts gives 74.8, 33.25, $98/3$, 28 and 65.2. Now 28 has a certificate independent of how Lloyd's iterations started. In higher dimensions there is no single sorted order that guarantees this enumeration.

**Your turn**　Try b = 10. Which point breaks a tie?

<details><summary>Check your reasoning</summary>
<p>The point at 5 goes left. The means are 2 and 28/3, the new boundary is 17/3, and WSS is 98/3.</p>
</details>

<details><summary>What if a tie goes right?</summary>
<p>Start at 12. If the point at 6 goes right, the first groups become {0,1,5} and {6,10,12}. Their means are 2 and 28/3. The new boundary 17/3 preserves this split. Compare the result with the slider at 10 under the original tie rule. Both runs now reach the same partition.</p>
</details>

### From the notebook

CSCI 5521 · STAT 4051 · Mixture Models and EM I, p. 4 · STAT 4051, K-means and WSS

Adapted from my two handwritten runs and my R notes on seeds and elbow plots.
