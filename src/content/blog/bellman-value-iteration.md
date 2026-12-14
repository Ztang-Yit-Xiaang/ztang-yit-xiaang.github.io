---
title: "What is a future reward worth?"
description: "Choose an immediate reward or wait two steps. Propagate value backward and prove why iteration converges."
date: 2026-12-13
tags:
  - Reinforcement learning
---

## Put rewards on transitions

At state S you can exit for 2 now or move to A for zero. A leads to B for zero. Leaving B pays 4 and ends the episode. We count the first reward with weight one and discount each later transition by $\gamma$.

The return along the long route is $0+\gamma 0+\gamma^2 4$. Before doing any iteration, try to guess where the decision changes.

## Back up one transition at a time

The principle of optimality in MIT 6.231 says a remaining decision problem starts at the state we reach. With a known model we can score each action by immediate reward plus discounted future value.

$$
(TV)(s)=\max_a\mathbb E[r+\gamma V(S')\mid s,a].
$$

Start all values at zero and update synchronously. The first pass gives $(2,0,4)$ for $(S,A,B)$. The terminal state stays zero.

## Watch the reward travel backward

Pass two gives $(2,4\gamma,4)$. Pass three gives $(\max(2,4\gamma^2),4\gamma,4)$. Use the slider to cross $\gamma=1/\sqrt{2}$. At equality either action is optimal. A greedy decision after just one backup could miss the long route.

## Prove the iteration is stable

Taking a maximum changes by at most the largest change of any candidate. An expectation cannot exceed the maximum absolute error either. For bounded values in a finite discounted MDP,

$$
\|TV-TW\|_\infty\leq\gamma\|V-W\|_\infty.
$$

Iterating shrinks differences geometrically for $0\le\gamma<1$. Completeness gives a unique fixed point. Stanford CS229 uses this operator for planning. Without a known model, Q-learning replaces the expectation by sampled transitions and updates an action value toward $r+\gamma\max_{a'}Q(s',a')$. The contraction alone does not prove convergence of a learned neural network.

### How much of a proof can a stopping test give me?

Suppose an entire synchronous sweep changes the table by at most $\delta=\|TV-V\|_\infty$. Insert $TV$ between $V$ and the unknown fixed point $V^*=TV^*$.

$$
\begin{aligned}
\|V-V^*\|_\infty
&\le\delta+\gamma\|V-V^*\|_\infty,\\
\|V-V^*\|_\infty&\le\delta/(1-\gamma).
\end{aligned}
$$

At $\gamma=0.99$ a residual of 0.01 still permits an error of 1. A single sampled TD error is not this maximum over all states. [Replay one transition](/blog/monte-carlo-or-td/) to see what the sample leaves unknown.

What about the decision? If the value error is bounded by $e$, each action score can be wrong by $\gamma e$. A measured gap larger than $2\gamma e$ protects the ordering. At $\gamma=0.8$ the exact long-route advantage is 0.56. With $e=0.1$ even opposite errors of 0.08 cannot reverse it. Near the switching threshold I would demand a much tighter bound.

**Your turn**　At γ = 0.8 what is the advantage of waiting over exiting?

<details><summary>Check your reasoning</summary>
<p>4 × 0.64 − 2 = 0.56. There are two delays before the payoff.</p>
</details>

### Papers and further reading

[Stanford CS229 · Reinforcement learning and control](https://cs229.stanford.edu/notes2022fall/main_notes.pdf) · [Stanford CS234 · Reinforcement Learning](https://web.stanford.edu/class/cs234/) · [MIT 6.231 · Dynamic Programming and Stochastic Control](https://ocw.mit.edu/courses/6-231-dynamic-programming-and-stochastic-control-fall-2015/pages/lecture-notes/)
