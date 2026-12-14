---
title: "Diffusion and flow matching on the same path"
description: "One noisy number and two possible origins. Derive the score, the denoiser and the velocity, then test two ways to take the next step."
date: 2026-12-13
tags:
  - Generative models
---

## I see 0.5. Which way should I move?

I kept getting stuck on a small question. If a diffusion model tells me where the density increases and a flow model tells me where to move, should the two arrows always point the same way? We can decide this with a dataset that fits in one line.

Flip a fair coin. The clean datum $X$ is either $-2$ or $2$. Draw independent standard normal noise $Z$. I will run time **from noise to data**. On the straight path, the observation at time $t$ is

$$
Y_t=tX+(1-t)Z.
$$

Fix the observation $x=0.5$. Press **0**, then **0.5**. At zero the two colors overlap completely. Halfway, a clean 2 would require $Z=-1$. A clean −2 would require $Z=3$. Which noise draw sounds more likely?

The black curve is the mixture of the two colored Gaussian densities. Their means are $\pm2t$ and their common standard deviation is $b=1-t$. Heights rescale between frames. The dashed line stays still. You are comparing different observations of the same **value**, not following a particle.

### How to read the other two chapters

[DDPM and DDIM](/blog/diffusion-from-noise/) start their corruption clock at the clean end. Read it backward for generation. [Flow matching](/blog/flow-matching-velocity/) starts at noise, as I do here. Reversing the clock reverses a velocity. It does not turn the usual diffusion coefficients into $t$ and $1-t$. We will account for that difference below.

## How much do I trust the right endpoint?

For a continuous observation we compare densities at $x$. The priors are equal and both bell curves have the same width, so the normalizing constants cancel. Divide the density from the right endpoint by the one from the left. Call the probability of the right endpoint after observing $x$ by the name $p$.

$$
\begin{aligned}
\log\frac p{1-p}
&=\frac{(x+2t)^2-(x-2t)^2}{2b^2}\\
&=\frac{4tx}{b^2}.
\end{aligned}
$$

At the halfway point the log odds are 4. So $p=1/(1+e^{-4})\approx0.982$. The bars show these probabilities. What number should a network trained by squared error return?

Try a prediction $a$. Its average loss at this observation is $p(a-2)^2+(1-p)(a+2)^2$. Take the derivative and set it to zero. The second derivative is 2. The unique minimizer is

$$
\begin{aligned}
m(x,t)&=2p-2(1-p)\\
&=2\tanh(2tx/b^2).
\end{aligned}
$$

This $m$ is the conditional mean of $X$. Our halfway answer is **1.928**. The training set contains no such point. If I round to 2, I make a sensible classification decision, but a worse squared-error prediction. If I return the mean as the final sample at time zero, every sample collapses to zero. A good one-step predictor and a good generator have different jobs.

## Three predictions from one calculation

Keep $t<1$ and write $p_t(x)$ for the mixture density. The **score** $s=\partial_x\log p_t(x)$ is a spatial derivative at a fixed time. For one component with clean value $X$, differentiating its log density gives $(tX-x)/b^2$. To differentiate the log of the mixture, divide the sum of density derivatives by the sum of densities. Each component's derivative of log density is therefore weighted by its posterior probability. This replaces $X$ by $m$.

For the noise prediction $e$, solve the original mixing equation for $Z$ and average at the same observation. For velocity $u$, differentiate the path holding its endpoints fixed, then average $X-Z$. The three readings are

$$
\begin{aligned}
e&=(x-tm)/b,\\
s&=(tm-x)/b^2=-e/b,\\
u&=m-e=(m-x)/b.
\end{aligned}
$$

Press **0.25**. The score is about **−0.518** while the velocity is **+0.446**. Locally the density increases to the left, yet mass is moving right as the two peaks separate. At **0.5** both signs are positive. The apparent disagreement is about which derivative we took.

### What if I change the path?

For $Y=a(t)X+b(t)Z$ with independent Gaussian noise and $b>0$, the same argument gives $x=am+be$, $s=-e/b$ and $u=a'm+b'e$. A prime means derivative with respect to time. Solve the two linear equations for the two unknowns.

$$
\begin{aligned}
D&=ab'-a'b,\\
m&=(b'x-bu)/D,\\
e&=(au-a'x)/D.
\end{aligned}
$$

This needs $D\ne0$. If both coefficients just double at the same rate, velocity adds no new information about the hidden pieces. For the straight path $D=-1$. For the trigonometric path $a=\sin(\pi t/2)$ and $b=\cos(\pi t/2)$, $D=-\pi/2$. Here $a^2+b^2=1$, while halfway along our straight path the sum of squares is only $1/2$.

One exact bridge is to divide the straight-path sample by $c=\sqrt{t^2+(1-t)^2}$. This produces a variance-preserving coefficient pair at the same signal-to-noise ratio. The derivative becomes $u/c-xc'/c^2$, with an additional chain rule if we change clocks. Feeding one network the other's raw inputs and ignoring the scale skips this term.

## One step that has two names

Take the current predictions $m,e$ and freeze them. At a later time $t+h$, rebuild the sample on the straight path. This is the deterministic denoise-and-remix idea used by DDIM, applied here to our coefficients. Expand once.

$$
\begin{aligned}
x_{\rm next}&=(t+h)m+(1-t-h)e\\
&=tm+be+h(m-e)\\
&=x+hu.
\end{aligned}
$$

The last line is exactly one Euler step of the flow. This equality uses compatible predictions and linear coefficients. With curved coefficients, a tangent step generally misses the remixed point by a second-order term. Adding fresh random noise also changes the update.

In the plot $h=(1-t)/2$. Red freezes the prediction for one step. Green takes two half steps and asks the model again in the middle. At **0.25**, red ends at 0.667 and green at 1.005. Both started with the very same velocity. The difference measures sensitivity to step size. Neither curve supplies an exact reference solution.

### Can I train with any of the three losses?

For $0<t<1$, suppose the network predicts noise and we convert its output into $m$ and $u$ using the same $x$. On a training pair the target velocity is $U=X-Z$. Eliminating $X$ gives $U=(x-Z)/t$, hence

$$
\|\hat u-U\|^2=\|\hat e-Z\|^2/t^2.
$$

A mistake at $t=0.1$ costs 100 times its noise loss in this velocity objective. Equivalent outputs at one time do not make equally weighted training over time equivalent. Near the endpoint the conversion itself is unstable.

This example uses independent Gaussian noise. Pairing nearby endpoints by optimal transport changes the conditional noise law. The linear algebra for velocities survives, but the Gaussian score identity needs a fresh justification. That is where I would go next in the flow chapter.

**Your turn**　At time zero, why can the predicted velocity move a positive observation left?

<details><summary>Check your reasoning</summary>
<p>The clean draw is independent of the observation. Its conditional mean is zero while the noise is exactly 0.5, so the initial velocity is −0.5. The two peaks only separate later.</p>
</details>

### Sources and next steps

[Diffusion Meets Flow Matching: Two Sides of the Same Coin](https://diffusionflow.github.io/) · [Holderrieth & Erives · An Introduction to Flow Matching and Diffusion Models](https://diffusion.csail.mit.edu/docs/lecture-notes.pdf) · [Lipman et al. · Flow Matching for Generative Modeling, Theorems 1–2](https://arxiv.org/pdf/2210.02747#page=3) · [Song, Meng & Ermon · Denoising Diffusion Implicit Models, Eq. 12](https://arxiv.org/pdf/2010.02502#page=5)
