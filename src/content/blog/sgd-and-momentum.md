---
title: "What does SGD actually estimate?"
description: "Eight data points, one noisy gradient. Compare a mini-batch with the population, then add momentum."
date: 2026-12-13
tags:
  - Optimizers
---

## Start with a finite dataset

Take eight targets $a_i=(-2,4,0,6,1,3,2,2)$. Fit one number $w$ by minimizing mean half squared error. At $w=0$ the full gradient is $-2$.

$$
F'(w)=\frac18\sum_i(w-a_i)=w-2.
$$

The dots are individual derivatives. The heavy marker is their mean. A negative derivative makes the descent update positive.

## Pay for a few examples

Select the first $B$ dots to see one possible batch. The diagram keeps the order fixed for comparison. With $B=1$ the estimate is $+2$, the wrong sign. At $B=2$ it is $-1$.

In SGD we sample uniformly. Conditional on the current point, each draw has expectation $F'(w)$, so their average is unbiased by linearity. A fixed prefix has no such guarantee.

## Measure the variation

For independent draws with replacement, write the per-example variance as $\sigma^2$. Cross covariances vanish, giving

$$
\operatorname{Var}(\hat g_B)=\sigma^2/B.
$$

Here the squared deviations sum to 42. Thus $\sigma^2=42/8$. Sampling without replacement multiplies the variance by $(8-B)/7$, making it exactly zero at eight. Compare the two scales on the figure.

## Give the update a memory

Take the exponential-average convention $m_t=0.9m_{t-1}+0.1\hat g_t$, $w_{t+1}=w_t-\eta m_t$. Set $m_{t-1}=-2$. A single misleading gradient of $+2$ leaves $m_t=-1.6$. The history prevents a reversal here but also delays a necessary turn.

Bottou discusses computation per example. Stanford CS231n uses a velocity convention that absorbs scaling into the learning rate. Check which convention your code uses.

### What remains after the mean has converged?

Return to plain SGD with a fixed rate. Draw a fresh batch of size $B$ with replacement at every step. Write $e_t=w_t-2$ and let $\xi_t$ be the batch mean target minus 2. Then $e_{t+1}=(1-\eta)e_t+\eta\xi_t$. The fresh noise is centered and independent of $e_t$. Square and average.

$$
\mathbb E e_{t+1}^2=(1-\eta)^2\mathbb E e_t^2
+\eta^2\frac{42}{8B}.
$$

For $0<\eta<2$ the old error contracts. At equilibrium the left and right second moments agree. Dividing by $1-(1-\eta)^2$ leaves $\eta(42/8)/(B(2-\eta))$. With $B=1$ and $\eta=0.4$ the mean approaches the optimum, yet the mean **squared** distance tends to 1.3125. A batch of four reduces that floor by a factor of four. It also costs four sample gradients per update.

Momentum adds another state. Eliminating the moving average in this note gives $e_{t+1}=(1.9-0.1\eta)e_t-0.9e_{t-1}+0.1\eta\xi_t$. That previous error is why the scalar SGD stability test cannot just be pasted onto momentum.

**Your turn**　How many independent samples halve the standard deviation relative to one?

<details><summary>Check your reasoning</summary>
<p>Four. The standard deviation is proportional to the inverse square root of the batch size.</p>
</details>

### Papers and further reading

[Bottou · Large-Scale Machine Learning with Stochastic Gradient Descent](https://leon.bottou.org/publications/pdf/compstat-2010.pdf) · [Stanford CS231n · Neural Networks Part 3](https://cs231n.github.io/neural-networks-3/)
