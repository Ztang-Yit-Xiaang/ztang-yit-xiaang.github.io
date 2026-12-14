---
title: "How soon can A learn from B?"
description: "Replay one episode. Compare the full return with a one-step TD target as B’s estimate changes."
date: 2026-12-13
tags:
  - "UMN · CSCI 5525"
---

## Freeze one episode

Imagine you are estimating the value of a state under a fixed policy. From A you receive 0 and reach B. From B you receive 4 and the episode ends. Use discount $\gamma=0.9$ and learning rate $\alpha=0.5$. Start with $V(A)=1$ and call the current estimate of B $v$.

Replay this same episode for every comparison. Freeze $v$ just before leaving A. Which numbers do you already know when you arrive at B?

## Wait for the full return

Monte Carlo (MC) waits for the episode to finish. The reward of 4 occurs one transition after the first reward, so discount it once.

$$
G_A=0+0.9\cdot4=3.6.
$$

Move the slider. The green target stays put because the sampled return does not use the current value table. A different episode could have a different return.

## Stop after one transition

One-step temporal difference learning, TD(0), replaces the rest of the episode with an estimate. On arriving at B it already has a target

$$
Y_A=0+0.9V(B)=0.9v.
$$

At $v=2$ the target is 1.8. The TD error is $1.8-1=0.8$. A later update to B does not retroactively change this online update at A. This use of another estimate is called bootstrapping.

## Move halfway toward each target

Start both updates from the same old value. With target $T$ the rule is $V^+(A)=1+0.5(T-1)$. Substitution gives

$$
V^+_{\rm MC}=2.3,\qquad V^+_{\rm TD}=0.5+0.45v.
$$

At 2, TD moves to 1.4. At 4 the updates agree on this episode. If the terminal reward fluctuates, one sample can differ from the true expected value of B. Bootstrapping can reduce sampling variance while carrying error from the value estimate.

Compare this sample update with the [Bellman backup](/blog/bellman-value-iteration/) that uses a model.

### Which target wins over many replays?

Let the last reward now be 0 or 8 with equal probability. B is still worth 4. Freeze $v$ before the experiment. The MC target has mean 3.6 and variance $0.9^2\times16=12.96$. Given the deterministic first transition, the TD target has zero variance but squared bias $0.81(v-4)^2$. At $v=2$ that is 3.24. At $v=0$ the two target errors tie.

There is even a compromise. Put weight $\lambda$ on the sampled return and the rest on the one-step target. At $v=2$ the expected squared target error is

$$
3.24(1-\lambda)^2+12.96\lambda^2.
$$

Setting the derivative to zero gives $\lambda=0.2$. This optimum depends on the frozen value error and reward variance. It changes as the critic learns. Follow these same two steps into [advantage estimation](/blog/policy-gradient-and-ppo/).

**Your turn**　Suppose the last reward changes to 6 and v stays 2. Which update changes?

<details><summary>Check your reasoning</summary>
<p>MC now targets 5.4 and moves to 3.2. The first online TD update still moves to 1.4.</p>
</details>

<details><summary>What changes if we update B first?</summary>
<p>Start with v = 2. A half step toward 4 brings B to 3. If we now replay A using that updated value, its target is 2.7 and its updated value is 1.85. The original online update gave 1.4. The rewards stayed fixed. Only the order of access to the value table changed.</p>
</details>

### From the notebook

CSCI 5525 · Lecture 18, pp. 58–65 · Incremental Monte Carlo and TD(0)

This two-transition replay follows the order of the policy evaluation lecture.
