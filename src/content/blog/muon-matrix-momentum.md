---
title: "Muon sees a matrix"
description: "Send a circle through a momentum matrix. Follow its singular values through a Newton–Schulz iteration."
date: 2026-12-13
tags:
  - Optimizers
---

## Watch a matrix stretch a circle

Take a hidden-layer weight matrix. After accumulating momentum, suppose the proposed matrix direction is $M=\operatorname{diag}(4,s)$ with $0<s\le4$. For example, simple momentum uses $M_t=\beta M_{t-1}+G_t$. The original Muon implementation also uses a Nesterov-style lookahead. Here we begin after that choice.

A unit circle becomes an ellipse. The two radii are singular values, so the dominant direction can overwhelm a weak one.

## Ask for a bounded matrix step

For a compact SVD $M=U\Sigma V^\top$, consider $D=UV^\top$. Why this product? Under a spectral norm budget $\|P\|_2\le1$,

$$
\langle M,P\rangle=\sum_i\sigma_i u_i^\top P v_i\ge-\sum_i\sigma_i.
$$

Each scalar is at least $-1$. Taking $P=-D$ attains the bound. The ideal polar direction sends both nonzero singular values to one. The argument describes a linear model of the momentum direction, not a guarantee for the current loss.

### What does each norm let me spend?

At $s=1$ the spectral choice earns a predicted drop of 5. Restricting Frobenius norm to one instead gives the normalized gradient and a drop of $\sqrt{17}$. The spectral choice spends $\sqrt2$ in Frobenius units. A larger decrease under a different constraint cannot rank optimizers by itself.

Finite Newton–Schulz steps, aspect-ratio scaling and the difference between momentum and today's gradient all matter before interpreting a real loss curve.

## Approximate without an SVD

Normalize by the Frobenius norm. In exact arithmetic the matrix iteration $X^+=aX+b(XX^\top)X+c(XX^\top)^2X$ acts independently on each singular direction. The scalar map used here is

$$
p(z)=3.4445z-4.775z^3+2.0315z^5.
$$

Compare the first iteration with the fifth. A small singular value initially grows by about 3.44 times. Since $p(1)=0.701$, treating this particular polynomial as exact convergence to one would be a mistake.

## Separate direction from scale

The figure takes five iterations, ignoring roundoff and the tiny normalization stabilizer. The residual ellipse is intentional. In training the step also needs a learning rate. Liu et al. study update scaling and weight decay for larger models. Check the parameter groups too. Embeddings, biases and output heads often use a separate optimizer such as AdamW.

**Your turn**　Could this iteration create a missing singular direction at s = 0?

<details><summary>Check your reasoning</summary>
<p>No. Every term contains a positive power of the singular value, so zero stays zero.</p>
</details>

### Papers and further reading

[Keller Jordan · Muon: An optimizer for hidden layers in neural networks](https://kellerjordan.github.io/posts/muon/)

[Liu et al. · Muon is Scalable for LLM Training](https://arxiv.org/pdf/2502.16982)
