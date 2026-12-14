---
title: "Why give an encoder a distribution?"
description: "Derive the VAE lower bound and trade reconstruction against the cost of an informative latent code."
date: 2026-12-13
tags:
  - Generative models
---

## Introduce a latent variable

Suppose $z\sim\mathcal N(0,1)$ and $x\mid z\sim\mathcal N(z,1)$. Observe $x=2$. Which codes might explain it? Let the encoder propose $q(z\mid x)=\mathcal N(\mu,1/2)$ and slide its mean. The likelihood prefers codes close to two. The prior prefers zero.

## Open the logarithm carefully

The marginal $p(x)=\int p(x,z)\,dz$ can be difficult to evaluate. Multiply and divide by $q$ inside the integral. Jensen's inequality for the concave log gives

$$
\log p(x)\geq \mathbb E_q\log p(x\mid z)
-\mathrm{KL}(q\Vert p(z)).
$$

The right side is the evidence lower bound, or ELBO. Subtracting it from $\log p(x)$ leaves the nonnegative $\mathrm{KL}(q\Vert p(z\mid x))$. Notice the two different distributions on the right of the KL symbol.

### What exactly did the inequality cost?

Start with Bayes' rule $\log p(z\mid x)=\log p(x,z)-\log p(x)$. The last term is constant in $z$. Take an expectation under the encoder and subtract from $\mathbb E_q\log q$. For densities with the required common support and finite expectations,

$$
\begin{aligned}
\log p(x)-\mathrm{ELBO}
&=\mathbb E_q\log\frac{q(z\mid x)}{p(z\mid x)}.
\end{aligned}
$$

The right side compares the encoder with the true posterior. The KL **inside** the ELBO compares it with the prior. Even a perfect encoder can pay a positive prior cost. In our example $X$ is the sum of two independent unit Gaussians, so its variance is 2. We can check the bound against $\log p(2)=-1-\tfrac12\log(4\pi)$ without numerical integration.

## Price the two terms

Drop the constant Gaussian normalizer. The reconstruction cost is $R=((2-\mu)^2+1/2)/2$. The prior cost is $K=(\mu^2+1/2-1-\log(1/2))/2$. Moving toward two lowers one cost and raises the other.

Differentiate their sum. The derivative is $2\mu-2$, so the best mean is one. Completing the square in $z^2+(2-z)^2$ confirms the exact posterior is $\mathcal N(1,1/2)$.

### Slide away from the exact posterior

The two Gaussians have equal variance $1/2$. Their log normalizers cancel. In the remaining difference of squared distances to the means, the centered cross term has expectation zero. The gap is exactly $(\mu-1)^2$. At $\mu=2$ the reconstruction looks better, yet the bound is **one nat** below the evidence. Try zero. The same gap comes from the opposite mistake.

Give the prior penalty a multiplier $\beta>0$ and keep the variance fixed. Differentiating $R+\beta K$ gives $(1+\beta)\mu-2$. With $\beta=3$ the new optimum is $1/2$. Changing this coefficient changes what the model is asked to optimize. The original identity for the gap holds for the unmodified ELBO.

## Differentiate through a sample

Write $z=\mu+\sigma\epsilon$ with $\epsilon\sim\mathcal N(0,1)$. For a fixed noise draw, $dz/d\mu=1$. The plot marks $\epsilon=1$ so the sample moves with the slider. Training resamples the noise and averages stochastic gradients.

In a learned VAE a network predicts the mean and log variance. After training, drawing a new code from the prior and decoding it is different from encoding and reconstructing an observed input.

### What if the decoder ignores the code?

Imagine the decoder gives every $z$ the same likelihood for a given $x$. The reconstruction term no longer rewards encoding information. The best encoder can then set $q(z\mid x)=p(z)$ and pay zero KL. That is one mechanism behind posterior collapse. I would compare reconstructions with their codes randomly exchanged across observations. Little change suggests that these predictions barely use the code, although it does not identify the cause.

This matters in [latent diffusion](/blog/diffusion-from-noise/). If an image detail disappears after just encoding and decoding, I would measure that loss before blaming the denoiser. A generative model can invent plausible texture without recovering that particular original texture.

**Your turn**　If the observation changes to four, what is the optimal mean?

<details><summary>Check your reasoning</summary>
<p>Two. The derivative becomes 2μ − 4. Equal prior and observation variances give equal weight to zero and four.</p>
</details>

### Papers and further reading

[Kingma & Welling · Auto-Encoding Variational Bayes](https://arxiv.org/pdf/1312.6114) · [MIT 6.S184 · Lecture notes](https://diffusion.csail.mit.edu/docs/lecture-notes.pdf)
