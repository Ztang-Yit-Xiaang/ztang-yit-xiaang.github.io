---
title: "How does a policy learn?"
description: "Differentiate a two-action policy. Test a baseline, a sampled update and the clipping rule in PPO."
date: 2026-12-13
tags:
  - Reinforcement learning
---

## Optimize an actual decision

Use a one-step bandit to isolate a policy update. Right pays 3, left pays 1. Let $p=\sigma(\theta)$ be the probability of going right. The score we maximize is $J=3p+1(1-p)=1+2p$. Using $dp/d\theta=p(1-p)$ gives

$$
\nabla_\theta J=2p(1-p).
$$

An almost deterministic policy barely moves in logit space, even when it prefers the worse action.

## Get the same derivative from samples

Differentiate the finite sum $\sum_a\pi_\theta(a)r(a)$ and use $\nabla\pi=\pi\nabla\log\pi$. Right has score $1-p$, left has score $-p$. Averaging the two reward-weighted scores gives

$$
p\,3(1-p)+(1-p)\,1(-p)=2p(1-p).
$$

A sampled right action supplies just the first score times three, without multiplying again by its sampling probability. In longer episodes the policy also affects which states are visited. The policy gradient theorem accounts for this through visitation weights and action values.

## Subtract a baseline

Use the expected reward $b=1+2p$ as a baseline, held fixed for this gradient estimate. The expected score is zero, so subtracting the same baseline from both rewards preserves the mean gradient. At $p=1/2$ both sampled estimates become 0.5. In actor–critic methods a learned value function plays this baseline role. An imperfect baseline need not reduce variance.

### How does one choice turn into a trajectory?

For trajectory $\tau$, multiply the initial-state probability, the action probabilities and the environment transitions. Assume the environment and initial law have no direct dependence on $\theta$. Taking a log and differentiating leaves only $\sum_t\nabla_\theta\log\pi_\theta(a_t\mid s_t)$. The environment need not be differentiable.

Why can we drop past rewards? Condition on everything known just before choosing $a_t$. Past rewards are now fixed. The conditional mean of the policy score is

$$
\sum_a \pi_\theta(a\mid s)
\nabla_\theta\log\pi_\theta(a\mid s)
=\nabla_\theta 1=0.
$$

This uses a differentiable policy with fixed support. A state-only baseline cancels for the same reason when held fixed in the actor update. For the discounted objective starting at time zero, the reward-to-go term gets an outer factor $\gamma^t$ as well as discounts measured from $t$. [Spinning Up · Intro to Policy Optimization](https://spinningup.openai.com/en/latest/spinningup/rl_intro3.html) walks through the trajectory calculation.

## Clip the incentive in PPO

Now freeze the behavior policy at $p_{\rm old}=0.5$. For a recorded right action with estimated advantage $A=1$, the likelihood ratio is $r=2p$. PPO maximizes a sample term

$$
\min(rA,\operatorname{clip}(r,0.8,1.2)A).
$$

The curve flattens beyond $p=0.6$. A negative advantage instead clips the incentive below ratio 0.8. Clipping changes a surrogate objective. It does not force every updated probability into that interval.

### Where does the advantage come from?

Freeze a critic $V$. A one-step estimate is $\delta_t=r_t+\gamma V(s_{t+1})-V(s_t)$, with zero bootstrap at a true terminal state. Generalized advantage estimation weights later residuals by powers of $\gamma\lambda$. With $\lambda=0$ only today's error matters. At $\lambda=1$ the intermediate values telescope.

For two rewards 0 and 4 with $V(A)=1,V(B)=2,\gamma=0.9$, the residuals are 0.8 and 2. The advantage at A becomes $0.8+1.8\lambda$. At one it equals $3.6-1$. A critic error at B disappears in this full return but survives for smaller $\lambda$. Short training windows that cut a trajectory early must account for the remaining value.

[Schulman et al. · High-Dimensional Continuous Control Using Generalized Advantage Estimation](https://arxiv.org/pdf/1506.02438) · [Compare the same rewards in TD](/blog/monte-carlo-or-td/)

**Your turn**　At p = 0.75 and A = −1, which term wins?

<details><summary>Check your reasoning</summary>
<p>The ratio is 1.5. The smaller term is −1.5, so the penalty for making a bad action more likely remains.</p>
</details>

### Papers and further reading

[Sutton et al. · Policy Gradient Methods for Reinforcement Learning with Function Approximation](https://proceedings.neurips.cc/paper/1999/hash/464d828b85b0bed98e80ade0a5c43b0f-Abstract.html) · [Schulman et al. · Proximal Policy Optimization Algorithms](https://arxiv.org/pdf/1707.06347) · [Stanford CS234 · Reinforcement Learning](https://web.stanford.edu/class/cs234/)
