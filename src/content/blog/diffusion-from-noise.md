---
title: "DDPM, DDIM and the reverse clock"
description: "Derive the reverse Gaussian, change the sampler and connect a discrete noise schedule to a probability flow ODE."
date: 2026-12-13
tags:
  - Generative models
---

## Corrupt a clean observation

A DDPM chooses small variances $\beta_t$, then sets $\alpha_t=1-\beta_t$. One corruption step combines $\sqrt{\alpha_t}x_{t-1}$ and independent Gaussian noise with variance $\beta_t$. The squared coefficients sum to one, so a standard normal input stays standard normal.

I used to draw a row of increasingly blurry images and call the last arrow “run it backward”. Try doing that with a single number. If I tell you the result is 0.707, can you separate the part that was a clean observation from the part that came out of a random number generator?

Here $t$ counts steps **away from the data**. The slider instead shows what fraction of signal power survives. A standard Gaussian $z_t$ has mean zero and variance one in each coordinate. The forward rule is

$$
x_t=\sqrt{\alpha_t}x_{t-1}+\sqrt{\beta_t}z_t.
$$

At each step we draw fresh noise. For a standard normal input the mean stays zero and the variance becomes $\alpha_t+\beta_t=1$. For an arbitrary dataset the distribution changes. After many steps the influence of the initial point is small if the product of the $\alpha_t$ is small. That gives us a distribution we can easily sample from when we reverse the process.

## Jump to any noise level

Repeated substitution leaves a signal coefficient $\sqrt{\bar\alpha_t}$ with $\bar\alpha_t=\prod_{i=1}^t\alpha_i$. Independent Gaussian noise terms combine by adding variances.

$$
x_t=\sqrt{\bar\alpha_t}x_0+\sqrt{1-\bar\alpha_t}\epsilon.
$$

The slider controls retained signal power, so moving it left adds noise. Fix $x_0=2$ and $\epsilon=-1$. At one half, the two contributions are about 1.414 and −0.707. These are coupled snapshots with one shared noise draw, not a simulated Markov chain.

### Why are we allowed to skip steps during training?

Try $\alpha_1=0.8$ and $\alpha_2=0.5$. After substitution the signal coefficient is $\sqrt{0.4}$. The first noise is attenuated, the second is fresh. Their variances are $0.5(0.2)$ and $0.5$. Together that is $0.6$, exactly the missing power.

In general if yesterday's variance was $1-\bar\alpha_{t-1}$, today's is $\alpha_t(1-\bar\alpha_{t-1})+\beta_t=1-\bar\alpha_t$. A linear combination of independent Gaussian variables is Gaussian. This proves the marginal formula by induction. It lets us train on a random noise level with one draw. It does not say samples at neighboring times are independent.

### What would the previous point look like if I knew the clean one?

Set $A=\bar\alpha_{t-1}$ and, for $t>1$, call the missing previous point $y$. Bayes' rule multiplies its density given $x_0$ by the likelihood of reaching $x_t$ from $y$. Up to constants, twice the negative log of that product is

$$
\frac{\|y-\sqrt A x_0\|^2}{1-A}
+\frac{\|x_t-\sqrt{\alpha_t}y\|^2}{\beta_t}.
$$

Completing the square gives a Gaussian. Its precision (inverse variance per coordinate) is the coefficient of $\|y\|^2$. Divide the linear coefficient by minus twice that precision for its mean.

$$
\begin{aligned}
\tilde\beta_t^{-1}&=\frac1{1-A}+\frac{\alpha_t}{\beta_t},\\
\tilde\mu_t&=\tilde\beta_t\left(
\frac{\sqrt A x_0}{1-A}+
\frac{\sqrt{\alpha_t}x_t}{\beta_t}\right).
\end{aligned}
$$

Both terms pull on the answer. A precise observation gets more weight. We can calculate this posterior during training. At generation time the missing $x_0$ is exactly what we hoped to create.

## Learn what was added

Ho et al. train a network on random times and noises with the simplified objective $\mathbb E\|\epsilon-\epsilon_\theta(x_t,t)\|^2$. Least squares predicts the conditional mean of the noise at the given observation. It cannot in general recover the particular random draw.

Take a prediction of $-0.8$ for our example. The squared error is 0.04. The reconstructed clean estimate is

$$
\hat x_0=\frac{x_t-\sqrt{1-\bar\alpha_t}\,\epsilon_\theta}{\sqrt{\bar\alpha_t}}.
$$

### How does predicting noise give us a reverse step?

Substitute $\hat x_0$ into yesterday's posterior mean. Use $1-\bar\alpha_t=1-A\alpha_t$ to collect the $x_t$ terms. Their coefficient becomes $1/\sqrt{\alpha_t}$. The noise term keeps a minus sign. This is [Ho et al., equation 11](https://arxiv.org/pdf/2006.11239#page=4).

$$
\mu_\theta=\frac1{\sqrt{\alpha_t}}
\left(x_t-\frac{\beta_t\epsilon_\theta}
{\sqrt{1-\bar\alpha_t}}\right).
$$

For fixed reverse variance $\sigma_t^2$, the mean-dependent part of the Gaussian KL divergence is $\|\tilde\mu_t-\mu_\theta\|^2/(2\sigma_t^2)$. The two $x_t$ terms cancel. The remaining squared noise error has weight

$$
w_t=\frac{\beta_t^2}
{2\sigma_t^2\alpha_t(1-\bar\alpha_t)}.
$$

This is one intermediate term. The full variational bound also accounts for the endpoints. The simple loss drops the time-dependent weight. With finite capacity that changes which mistakes training emphasizes. The [VAE chapter](/blog/vae-and-the-elbo/) explains where the KL comes from.

### Predict a rotated coordinate instead

Write $a=\sqrt{\bar\alpha_t}$, $b=\sqrt{1-\bar\alpha_t}$ and $v=a\epsilon-bx_0$. The rows $(a,b)$ and $(-b,a)$ form an orthogonal matrix. Transpose to invert it.

$$
x_0=ax_t-bv,\qquad\epsilon=bx_t+av.
$$

This $v$ parameterization from [Progressive Distillation for Fast Sampling of Diffusion Models](https://arxiv.org/pdf/2202.00512) avoids dividing by small $a$. For $a=\cos\phi,b=\sin\phi$, $v$ is the derivative with respect to angle. The velocity of a linear path on another clock has different units.

## Follow an error back to the data

The error magnitude is $0.2\sqrt{(1-\bar\alpha_t)/\bar\alpha_t}$. As the signal disappears, direct inversion gets fragile. DDPM sampling instead starts near Gaussian noise, uses the network to set successive reverse means and adds scheduled noise except on the last step.

A U-Net and a diffusion Transformer can serve the same prediction role. DiT divides a noisy latent into patches, processes their embeddings with attention and conditions the computation on time. The network architecture and the noise process are separate choices.

### DDPM and DDIM can reuse a prediction

Pick an earlier, cleaner index $j<t$. Set $a_j=\sqrt{\bar\alpha_j}$ and $b_j=\sqrt{1-\bar\alpha_j}$. In [Song, Meng and Ermon's DDIM update, equation 12](https://arxiv.org/pdf/2010.02502#page=5), the noise budget splits between a predicted direction and fresh independent $z$.

$$
x_j=a_j\hat x_0+\sqrt{b_j^2-\sigma^2}\,\hat\epsilon+\sigma z.
$$

At $\sigma=0$ the same initial noise and deterministic network give the same trajectory. For the adjacent case $j=t-1$, taking $\sigma^2=\tilde\beta_t$ recovers the DDPM posterior-variance choice. Skipping indices saves network evaluations. Imperfect predictions on a coarser grid can change the output.

### How can deterministic paths reproduce noisy marginals?

In continuous corruption time write $dX=f(X,t)dt+g(t)dW$. In a short interval $dt$ the random increment has variance $g^2dt$ per coordinate. In the variance-preserving limit of DDPM, $f=-\beta(t)x/2$ and $g^2=\beta(t)$. The variance-exploding family sets the drift to zero and grows the noise variance instead.

Call the density $p$ and its score $s=\nabla\log p$. For smooth densities, diffusion contributes $g^2\Delta p/2$ to the density equation. Since $\nabla p=ps$, this equals the divergence of $g^2ps/2$. Combine it with the drift.

$$
\partial_t p=-\nabla\cdot[p(f-g^2s/2)].
$$

This describes transport with velocity $f-g^2s/2$. The reverse SDE uses drift $f-g^2s$ with a backward clock and keeps random noise. With exact scores and the right starting law the time marginals agree under standard regularity conditions. Individual trajectories can differ. Finite numerical steps add another approximation.

[Song et al. · Score-Based Generative Modeling through Stochastic Differential Equations, §4.3](https://arxiv.org/pdf/2011.13456#page=7) · [Test both arrows](/blog/diffusion-and-flow-matching/) · [Lilian Weng · What are Diffusion Models?](https://lilianweng.github.io/posts/2021-07-11-diffusion-models/)

**Your turn**　At retained power 0.2, how far off is the estimate?

<details><summary>Check your reasoning</summary>
<p>The noise error doubles. The estimate is 1.6, an absolute error of 0.4.</p>
</details>

### Papers and further reading

[Ho, Jain & Abbeel · Denoising Diffusion Probabilistic Models](https://arxiv.org/pdf/2006.11239) · [MIT 6.S184 · An Introduction to Flow Matching and Diffusion Models](https://diffusion.csail.mit.edu/docs/lecture-notes.pdf) · [Peebles & Xie · Scalable Diffusion Models with Transformers](https://arxiv.org/pdf/2212.09748)
