---
title: "Flow matching, transport and rectified flow"
description: "Two paths cross. Derive conditional flow matching, change the endpoint pairs and see what straightening can buy a solver."
date: 2026-12-13
tags:
  - Generative models
---

## Draw a path between two samples

Follow the convention of the MIT flow matching notes here, with noise at time zero and data at one. Draw endpoints $Z$ and $X$ from a chosen coupling. Linear interpolation gives

$$
X_t=(1-t)Z+tX,\qquad U=X-Z.
$$

The drawing uses two equally likely pairs $(-1,1)$ and $(1,-1)$. They are a toy coupling chosen to expose an ambiguity. Each conditional path has constant velocity.

### Which part of this choice belongs to me?

Keep the same two endpoints on each side but pair −1 with −1 and 1 with 1. Now nothing moves. Both pairings have exactly the same start and end distributions. Their mean squared travel costs are 4 and 0. A **coupling** specifies who goes with whom. A **path** specifies how each pair travels. I can change either without changing the endpoint distributions.

For a conditional Gaussian path write $Y_t=\mu_t(X)+\sigma_t Z$, with independent standard Gaussian $Z$. Differentiate at fixed $Z$ and solve for it using the observed position $y$. When $\sigma_t>0$,

$$
U_t=\dot\mu_t+\frac{\dot\sigma_t}{\sigma_t}(y-\mu_t).
$$

The first term moves the center. The second rescales the distance to it. For $\mu_t=tX$ and $\sigma_t=1-t$ this reduces to $(X-y)/(1-t)$. For a variance-preserving diffusion path the coefficient functions differ. The same regression machinery can train on either. A small positive terminal width avoids division by zero at the cost of a blurred endpoint.

## Hide the endpoints

At $t=1/2$ both positions are zero. One target velocity is $+2$, the other $-2$. The model sees only position and time. Which label should it predict?

At the crossing the average loss for prediction $v$ is $((v-2)^2+(v+2)^2)/2=v^2+4$. Zero wins, even though neither training label is zero.

### What can a training batch actually change?

Under independent pairing I sample a source and a target separately. Minibatch optimal transport instead draws two batches and finds a low-cost joint assignment. For two equally sized batches with equal weights and an exact unregularized assignment this means choosing a permutation $\pi$ to minimize

$$
\frac1B\sum_{i=1}^B\|Z_i-X_{\pi(i)}\|^2.
$$

Pick sources $(0,3)$ and targets $(1,4)$. In order the cost is 1. Cross the pairs and the cost becomes $(16+4)/2=10$. Each batch still uses every point once. With $B=1$ there is nothing to optimize. A finite batch cannot see attractive partners outside it.

There are two uses of “OT” worth separating. Lipman et al. use a Gaussian optimal transport path **conditioned on one target**. Tong et al. also optimize **which endpoints meet**. Optimality inside each conditional problem alone does not settle the population coupling. See [Improving and Generalizing Flow-Based Generative Models with Minibatch Optimal Transport](https://arxiv.org/pdf/2302.00482).

## Prove the conditional mean rule

Let $m=\mathbb E[U\mid X_t,t]$. Expand the square and condition on position and time. The cross term vanishes because $\mathbb E[U-m\mid X_t,t]=0$.

$$
\mathbb E\|v-U\|^2=\mathbb E\|v-m\|^2+\mathbb E\|U-m\|^2.
$$

The last term is constant with respect to the model. This is the regression idea behind conditional flow matching. The crossing example has a singular midpoint distribution. It illustrates the loss only, not a unique smooth ODE transporting these two atoms through each other.

### A regression theorem still owes us a transport argument

Why should averaging arrows carry the right amount of probability? Let $\phi$ be a smooth function that vanishes outside a bounded region. Picture it as a counter with softened edges. Its average tells us how much mass sits in that region. For differentiable paths with integrable velocities allowing differentiation under expectation, the chain rule gives

$$
\begin{aligned}
\frac{d}{dt}\mathbb E\phi(X_t)
&=\mathbb E[\nabla\phi(X_t)^\top U_t]\\
&=\mathbb E[\nabla\phi(X_t)^\top m(X_t,t)].
\end{aligned}
$$

At a fixed position the gradient of the counter is already known. That is why replacing the velocity by its conditional mean leaves this derivative unchanged. With density $p_t$ we integrate by parts, moving the spatial derivative from the counter to the flux $p_tm$. This gives the continuity equation

$$
\partial_t p_t+\nabla\cdot(p_t m)=0.
$$

In one dimension the rate of mass change on $[a,b]$ is incoming flux $p_t(a)m(a,t)$ minus outgoing flux $p_t(b)m(b,t)$. That is the physical content of the equation. With a well-posed flow and unique density evolution, following the mean field reproduces those marginals. These are the two separate jobs of [Theorems 1 and 2](https://arxiv.org/pdf/2210.02747#page=3) in the flow matching paper.

At our singular crossing, two starting points meet and immediately branch again. A unique deterministic ODE starting at that meeting point cannot choose two futures. Use the [Gaussian mixture experiment](/blog/diffusion-and-flow-matching/) to see a continuous density at interior times.

## Integrate a learned field

With suitable regularity, sample using $\dot x=v_\theta(x,t)$. A forward Euler step adds $\Delta t\,v_\theta(x,t)$. Switch to the smooth field $v=x$ in the last diagram. Starting from one, a single step of length $t$ gives $1+t$, while the exact solution is $e^t$.

Diffusion models can also have deterministic probability-flow ODE samplers. Compare the regression target, the probability path and the numerical solver separately. The DDPM note uses the opposite forward-time convention.

### If the labels are straight, why do I need a solver?

Each training pair has a constant velocity, but the set of plausible endpoints changes as a generated point moves. Along the learned trajectory its acceleration is $\partial_t v+J_v v$, where $J_v$ is the matrix of spatial derivatives. A straight constant-speed trajectory needs this entire expression to vanish.

Set the dial to 1 in the final graph. For $v=x$, one Euler step returns 2. Two half steps give $1.5^2=2.25$. With $N$ equal steps we get $(1+1/N)^N$, approaching $e$. The field is exact here. All of the discrepancy is from the integrator.

**Rectified flow** fits a field to straight interpolants. **Reflow** runs a learned flow to produce new source–destination pairs, then learns again on straight lines between those partners. Re-pairing can reduce bending and make coarse integration more accurate. It also inherits errors in the generated endpoints. A useful test fixes the initial draws and counts network evaluations, then compares one-step samples with a fine solve of the same field and with real data separately.

[Liu, Gong & Liu · Flow Straight and Fast: Learning to Generate and Transfer Data with Rectified Flow](https://arxiv.org/pdf/2209.03003) · [The diffusion view](/blog/diffusion-from-noise/)

**Your turn**　If the velocity +2 has conditional probability 3/4 at the crossing, what wins?

<details><summary>Check your reasoning</summary>
<p>The weighted mean is 1. Attention also forms weighted sums, but these weights come from a conditional data distribution.</p>
</details>

### Papers and further reading

[Lipman et al. · Flow Matching for Generative Modeling](https://arxiv.org/pdf/2210.02747) · [MIT 6.S184 · An Introduction to Flow Matching and Diffusion Models](https://diffusion.csail.mit.edu/docs/lecture-notes.pdf) · [Yang Song · Generative Modeling by Estimating Gradients of the Data Distribution](https://yang-song.net/blog/2021/score/)
