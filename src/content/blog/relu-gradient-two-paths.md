---
title: "What survives a closed ReLU?"
description: "Trace one weight through a prediction and a penalty. Only one path crosses the gate."
date: 2026-12-13
tags:
  - "UMN · CSCI 5521 · CSCI 5527"
---

## Draw both routes from the weight

While differentiating a small network by hand, I found it useful to circle every place a weight appears. Start with one input $x=2$, label $y=1$, and weight $w$. Our logit is $z=\max(0,2w)$.

A second copy of the weight appears in a quadratic penalty. With $\lambda=0.1$ the total loss is

$$
L(w)=-\log\sigma(z)+\tfrac{\lambda}{2}w^2.
$$

Trace the first term through the ReLU. The second term reaches the weight directly.

## Differentiate at the logit first

The sigmoid gives $p=\sigma(z)=1/(1+e^{-z})$. Its derivative is $p(1-p)$. For the positive label, the chain rule simplifies the log loss to

$$
\frac{d(-\log p)}{dz}=-\frac{p(1-p)}p=p-1.
$$

At $w=-1$ the logit is zero and the probability is 0.5. The signal arriving at the gate is still $-0.5$. Does it reach the weight?

## Walk backward through the gate

For $w>0$, changing the weight by a small amount changes the logit by twice as much. For $w<0$, the logit stays flat. The prediction path contributes

$$
g_1=2(p-1)\mathbf{1}_{w>0}.
$$

At zero the left and right slopes of the loss are 0 and $-1$. The ordinary derivative does not exist there. The diagram uses a zero backward multiplier at the ReLU kink.

## Add the path that skipped the gate

Differentiate $\lambda w^2/2$ on its own to get $g_2=\lambda w$. Add both contributions before updating the weight.

$$
g=g_1+0.1w.
$$

At $w=-1$ we get $g=-0.1$. A gradient step of size 0.5 changes the weight to $-0.95$, leaving the gate closed. At $w=1$, the two contributions are about $-0.2384$ and $+0.1$. They pull in opposite directions. This calculation adds a penalty to the objective itself.

### Why a gradient check needs a direction

With a vector of weights $w$, I can check one direction $d$ without computing every partial derivative twice. At a smooth point compare $g^\top d$ with

$$
\frac{L(w+hd)-L(w-hd)}{2h}.
$$

Try the scalar case at $w=1,d=1$. The analytical prediction is $2(\sigma(2)-1)+0.1\approx-0.1384$. Dropping the direct path shifts it by exactly 0.1. Halve $h$ a few times. In a smooth region with bounded third derivative the central error initially scales as $h^2$. Eventually subtracting nearly equal floating-point losses loses precision. If the interval crosses the ReLU kink, the smooth argument is unavailable. I would record both gate states alongside the discrepancy.

**Your turn**　Does repeating the same step ever make a negative weight positive?

<details><summary>Check your reasoning</summary>
<p>No. While w is negative, each update multiplies it by 0.95. In exact arithmetic it approaches zero from below.</p>
</details>

<details><summary>Why can a gradient check fail at zero?</summary>
<p>Try a centered finite difference at w = 0. As the interval shrinks, the left slope approaches 0 and the right slope approaches −1, so the centered estimate tends to −0.5. An implementation returning zero at that kink can still be using its intended convention. Compare both sides separately.</p>
</details>

### From the notebook

CSCI 5521 · CSCI 5527 · Linear Discrimination, pp. 22–26 · Training DNNs, p. 16

A scalar check inspired by my handwritten sigmoid, ReLU and L2 derivatives.
