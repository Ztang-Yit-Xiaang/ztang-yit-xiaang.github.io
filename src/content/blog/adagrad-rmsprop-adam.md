---
title: "Which gradients does Adam remember?"
description: "Replay a sudden gradient spike through AdaGrad, RMSProp, Adam and AdamW. Check the first update by hand."
date: 2026-12-13
tags:
  - Optimizers
---

## AdaGrad accumulates a history

Replay one coordinate with gradients $(1,1,8,1,1,-1)$. Choose a time $t$. The plot compares signed directions before the learning rate. A parameter moves in the opposite direction. For clarity set $\epsilon=0$ on this nonzero stream.

$$
G_t=\sum_{i=1}^t g_i^2,\qquad u_t=g_t/\sqrt{G_t}.
$$

At step four the denominator is $\sqrt{67}$. A rare large gradient permanently increases it. Diagonal AdaGrad gives a different budget to each coordinate.

## RMSProp forgets old squares

Replace the sum by $v_t=0.9v_{t-1}+0.1g_t^2$ starting at zero. RMSProp uses $g_t/\sqrt{v_t}$. The spike contributes $6.4$ at step three and $5.76$ one step later. Its influence fades geometrically. This uncorrected moving average starts small, so even a unit gradient can produce a direction larger than one.

## Adam estimates two moments

Use $m_t=0.9m_{t-1}+0.1g_t$ too. Both decay rates are 0.9 here to isolate the difference. The Adam paper commonly uses 0.999 for the second moment.

$$
\hat m_t=\frac{m_t}{1-0.9^t},\quad
\hat v_t=\frac{v_t}{1-0.9^t},\quad
u_t=\frac{\hat m_t}{\sqrt{\hat v_t}}.
$$

Initially $m_1=v_1=0.1$. Correction gives a direction of one. The denominator measures the raw second moment, which includes the squared mean. At step six the sign of the average can disagree with the newest gradient.

### What does the bias correction actually fix?

Expand the recurrence from zero. If every $g_i$ has the same mean $\mu$, linearity gives

$$
\mathbb E m_t=(1-\beta)\mu
\sum_{j=0}^{t-1}\beta^j=(1-\beta^t)\mu.
$$

Dividing removes the shrinkage from zero initialization under this assumption. It does not make a lagging estimate current when the gradient distribution changes. In particular an expectation of a ratio rarely equals a ratio of expectations.

Try a more extreme first step. Let $g$ be 9 with probability 0.2 and −1 otherwise. The mean gradient is +1. With $\epsilon=0$, the bias-corrected first Adam direction is $g/|g|$, whose expectation is −0.6. A well-behaved moment calculation can still produce a direction with a surprising sign.

## Keep decay out of the moments

AdamW applies $\theta^+=(1-\eta\lambda)\theta-\eta u_t$. Feeding $\lambda\theta$ into the gradient would change both moment histories. In the plot set $\theta=2$ and $\lambda=0.1$ for a **single** comparison at each time. The direction gains 0.2. This replay holds gradients fixed; actual training would change them as parameters move.

For real code restore the stabilizer in the denominator and check its placement.

### A test I can run without training a network

Start with a positive scalar parameter $\theta=2$, zero data gradient, zero moments, $\lambda=0.1$, $\eta=0.01$ and a tiny positive $\epsilon$. Coupled L2 regularization feeds 0.2 into Adam. On step one the square root of the corrected second moment is also 0.2, so the parameter moves almost 0.01. AdamW keeps both moments zero and moves exactly $0.01\times0.1\times2=0.002$.

Repeat with $\theta=20$. One movement is still about 0.01. The decoupled movement is now 0.02. This is a quick way to identify which convention a training script implements. Ensure the gradient tensor exists and contains zero. A missing gradient may cause an optimizer to skip the parameter entirely.

**Your turn**　Which direction is negative at step six?

<details><summary>Check your reasoning</summary>
<p>AdaGrad and RMSProp follow the latest sign. Adam still has positive first moment, so its direction is positive.</p>
</details>

### Papers and further reading

[Duchi, Hazan & Singer · Adaptive Subgradient Methods for Online Learning and Stochastic Optimization](https://jmlr.org/papers/v12/duchi11a.html)

[Hinton, Srivastava & Swersky · Lecture 6e · rmsprop: Divide the gradient by a running average of its recent magnitude](https://www.cs.toronto.edu/~tijmen/csc321/slides/lecture_slides_lec6.pdf#page=26)

[Kingma & Ba · Adam: A Method for Stochastic Optimization](https://arxiv.org/pdf/1412.6980)

[Loshchilov & Hutter · Decoupled Weight Decay Regularization](https://arxiv.org/pdf/1711.05101)
