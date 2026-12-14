---
title: "Two bends for XOR"
description: "Fold four corners onto a line and build a peak with two ReLU units."
date: 2026-12-13
tags:
  - "UMN · CSCI 5527"
---

## Can one line split the square?

I drew the XOR square again and connected corners with the same label. The two diagonals meet exactly where a linear classifier runs into trouble.

Let $h(x)=w^\top x+b$. The positive pair is $(1,0),(0,1)$ and the negative pair is $(0,0),(1,1)$. Predict one for $h\geq0$. At the shared midpoint, affinity gives

$$
h(\tfrac12,\tfrac12)=\tfrac{h(1,0)+h(0,1)}2
$$

and the other diagonal gives the same midpoint score. The first average must be nonnegative and the second strictly negative. That is impossible.

## Collapse the square to three positions

Try $s=x_1+x_2$. The corners become $0,1,1,2$. Combining the two middle points is safe because their labels agree. We only need the sequence of outputs $0,1,0$.

A single affine score on this axis can cross a threshold only once. The middle position needs a rise followed by a fall. Where should the slope change?

## Build the peak with two ReLUs

Write $r(t)=\max(0,t)$. The first hidden unit $r(s)$ climbs on the positive axis. A second unit $r(s-1)$ starts climbing one step later. Mix their outputs with a linear readout

$$
f_c(s)=r(s)-c\,r(s-1).
$$

Between zero and one the slope is 1. Beyond one it is $1-c$. Choose $c=2$ to make the second slope $-1$. The endpoints then return exactly zero.

## A score and a decision are different

Keep the decision rule fixed at $f_c(s)\geq0.5$. Only the last position depends on the slider. To classify it as zero we need

$$
2-c<0.5 \quad\Longleftrightarrow\quad c>1.5.
$$

Try 1.5, then 1.6. Accuracy jumps from three to four even though the score changes by only a tenth. At 3 the final score is negative. The decisions are still correct, but these raw scores cannot be read as probabilities.

### How far can I perturb a correctly classified point?

At $c=2$ the positive band is $0.5\le x_1+x_2\le1.5$. A perturbation $d$ changes the sum by $(1,1)^\top d$, whose magnitude is at most $\sqrt2\|d\|_2$. Every corner has a gap of 0.5 to the nearest boundary. Thus any perturbation shorter than $0.5/\sqrt2$ preserves all four decisions. Moving $(0,0)$ to $(0.25,0.25)$ attains this bound and flips the label under our tie rule.

Try $c=1.6$. Training accuracy is still perfect. The upper boundary solves $s-1.6(s-1)=0.5$, giving $s=11/6$. The negative corner $(1,1)$ is now just $1/(6\sqrt2)$ away. Equal accuracy hid a threefold change in the smallest distance to a decision boundary.

**Your turn**　If equality at 0.5 predicts zero, which endpoint changes?

<details><summary>Check your reasoning</summary>
<p>The boundary value c = 1.5 now succeeds too. The two middle scores stay at one.</p>
</details>

<details><summary>Does another linear layer solve XOR?</summary>
<p>Compose two affine layers. Expanding the brackets gives W₂W₁x + W₂b₁ + b₂. Collect the constant terms and you still have an affine score. The midpoint contradiction survives any number of these layers. The hinge is the step that breaks it.</p>
</details>

### From the notebook

CSCI 5527 · Training DNNs, Feb 19, p. 16 · XOR

I used the diagonal pairing from my XOR sketch to construct this midpoint proof.
