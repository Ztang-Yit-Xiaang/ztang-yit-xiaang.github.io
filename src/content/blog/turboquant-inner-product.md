---
title: "TurboQuant and the missing inner product"
description: "Keep the reconstruction fixed. Turn the query until its error disappears, then derive the one-bit correction."
date: 2026-12-13
tags:
  - Proofs from papers
---

## The key is wrong. Can the score still be right?

In attention, a query $y$ reads a key $x$ through a dot product. Ignore the common scale factor for a moment. I have only stored a coarse reconstruction $\tilde x$. Here are two numbers I can keep in my head.

$$
x=(0.8,0.6)^\top,\quad\tilde x=(0.75,0.75)^\top.
$$

Turn the query $y=(\cos\theta,\sin\theta)^\top$ to **0°**. The exact score is 0.8 and the stored key gives 0.75. At **90°** the exact score falls to 0.6, but I still get 0.75. Somewhere between those two angles I should be able to get the score exactly right without fixing a single coordinate. Where?

I picked these coordinates for arithmetic. They are an illustration of a coarse reconstruction. In **TurboQuant, Algorithm 2**, the actual first stage uses the paper's mean squared error quantizer at $b-1$ bits per coordinate. The question here is what the last bit per coordinate can buy.

## The part the query can see

Draw the segment from the reconstructed key to the true one. It is the residual $r=x-\tilde x=(0.05,-0.15)^\top$. Its squared length is always $0.025$. The missing part of the score is

$$
\begin{aligned}
\delta&=y^\top x-y^\top\tilde x=y^\top r\\
&=0.05\cos\theta-0.15\sin\theta.
\end{aligned}
$$

For the first zero, divide by $\cos\theta$ to get $\tan\theta=1/3$. The answer is about **18.435°**. The 18° preset gets close. Geometrically the query is perpendicular to the discarded segment. Cauchy–Schwarz gives $|\delta|\le\|r\|\|y\|$. Equality needs the query parallel or antiparallel to the residual.

### What the encoder keeps

Take $k$ independent standard Gaussian row vectors $s_i^\top$, independent of the coarse reconstruction. The encoder saves the sign of each $s_i^\top r$ and the norm $\rho=\|r\|$. The decoder shares the same rows. It needs the norm because $r$ and $100r$ have identical signs. If $\rho=0$, just return the coarse score.

The paper uses $k=d$ in dimension $d$. I keep the row count visible so we can see what averaging does. Two rows in this example cost two signs **plus the norm** in addition to the coarse code.

## Where does the square root of π over two come from?

The gap between the green and red curves is the number we want to recover. Freeze $r\ne0$ and $y$ before drawing the Gaussian rows. For one row, the QJL correction is

$$
D=\sqrt{\pi/2}\,\rho\,(s^\top y)
\operatorname{sign}(s^\top r).
$$

Here is my way through **QJL, Lemma 3.2**, which TurboQuant invokes in Lemma 4. Use the residual as the first axis. Put $u=r/\rho$ and decompose $s=zu+w$ with $w$ perpendicular to $u$. A standard Gaussian has density proportional to $\exp(-\|s\|^2/2)$. An orthogonal change of axes preserves length. In these axes the density factors because $\|s\|^2=z^2+\|w\|^2$. So $z$ is a standard normal and $w$ is independent with mean zero.

Now $\operatorname{sign}(s^\top r)=\operatorname{sign}(z)$. The perpendicular term averages away, while multiplying $z$ by its sign turns it into $|z|$.

$$
\begin{aligned}
\mathbb E[s\,\operatorname{sign}(z)]
&=u\,\mathbb E|z|,\\
\mathbb E|z|&=\frac{2}{\sqrt{2\pi}}
\int_0^\infty t e^{-t^2/2}\,dt\\
&=\sqrt{2/\pi}.
\end{aligned}
$$

For the integral, the derivative of $-e^{-t^2/2}$ is the integrand. The integral is 1. This is the only Gaussian constant we need. Its reciprocal explains the scale in $D$.

Taking the dot product with $y$ and multiplying by $\rho\sqrt{\pi/2}$ now gives $\mathbb E D=\rho\,y^\top u=\delta$. Add the mean of $k$ such corrections to $y^\top\tilde x$ and we recover $y^\top x$ **in expectation over the shared random matrix**. One stored code can still miss.

## Can an unbiased correction make the score worse?

The last graph switches to **mean squared error**. Lower is better. Red is the squared error of leaving the coarse score alone. Green averages over the randomness of the two-row correction. Try **18°** first, then **90°**. The winner changes.

TurboQuant Lemma 4 gives an upper bound. Here is an extra calculation for our fixed residual. Squaring removes the sign almost surely. Since $\mathbb E[ss^\top]=I$, we have $\mathbb E[(s^\top y)^2]=\|y\|^2$. Thus

$$
\begin{aligned}
\mathbb E[D^2]&=\tfrac{\pi}{2}\rho^2\|y\|^2,\\
\operatorname{Var}(D)&=\mathbb E[D^2]-\delta^2.
\end{aligned}
$$

The $k$ rows are independent. Their average is unbiased for $\delta$, so its variance is exactly the mean squared error of the corrected score.

$$
\begin{aligned}
M_{\rm red}&=\delta^2,\\
M_{\rm green}&=\frac{\pi\rho^2\|y\|^2/2-\delta^2}{k}.
\end{aligned}
$$

At the exact perpendicular angle the red error is zero. The green value is about 0.01963 for $k=2$. At 90° the red value is 0.02250 and the green value falls to about 0.00838. We can even predict where the lines cross. Multiply the second expression by $k$ and collect the two squared errors. Green wins precisely when

$$
(k+1)\delta^2>\tfrac{\pi}{2}\rho^2\|y\|^2.
$$

This comparison holds the coarse code fixed and charges extra storage for the correction. It says nothing by itself about the best use of an equal bit budget. And an unbiased dot product does not imply unbiased attention weights. The exponential and the normalization in softmax are nonlinear.

**Your turn**　At 0°, how many independent rows would it take for green to beat red?

<details><summary>Check your reasoning</summary>
<p>Here δ² = 0.0025 and ρ² = 0.025. The test becomes k + 1 > 5π, so the smallest integer k is 15. That is a thought experiment with extra rows. Algorithm 2 uses only two in this dimension.</p>
</details>

### Sources and next steps

[TurboQuant · Lemma 4, p. 8](https://arxiv.org/pdf/2504.19874v1#page=8) · [Attention as a weighted sum](/blog/attention-as-a-weighted-sum/) · [Reading notes](/blog/leverage-scores-turboquant-scalable-linear-algebra-experiments/)
