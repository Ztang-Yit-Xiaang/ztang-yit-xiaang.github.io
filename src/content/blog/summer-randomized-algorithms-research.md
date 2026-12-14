---
title: "What survives when I throw the stream away?"
date: 2026-05-24
permalink: /blog/summer-randomized-algorithms-research/
tags:
  - research note
  - randomized algorithms
  - numerical linear algebra
  - sketching
---

In my summer work with Swati Padmanabhan, I kept returning to the question of access. Do I get to see rows, updates, or only the result of multiplying by a vector? That one detail changes the algorithm I can actually run.

## Keep a state you can update

Start at zero. Add 3 to coordinate one, add 4 to coordinate two, then subtract 1 from coordinate one. If the sketch matrix is fixed, update $y$ by the corresponding column of $S$ times the increment. At the end $y=2S_{:,1}+4S_{:,2}$. This equality costs no probability.

## Where randomness enters

The question comes when I use that state to estimate something about the original data. With a single signed bucket and signs + and −, I store −2, whose square is 4. The true squared norm is 20. In the trace project the interface changes again. I pay for each matrix–vector product and decide how many to save for the residual.

## Could I split the stream across machines?

Give one worker the first two updates and another the last subtraction. The first worker sees $a=(3,4)$ and the second $b=(-1,0)$. If they share $S$, adding their sketches exactly reproduces $S(a+b)$. The same statement fails after squaring. Even before sketching, $25+1$ misses the correct 20 by six.

$$
\|a+b\|^2=\|a\|^2+\|b\|^2+2a^\top b.
$$

With signs $(+1,-1)$, the stored scalars happen to be −1 and −1. Adding their squares returns 2. Squaring their sum returns 4. Only 4 agrees with the single-pass sketch, and that single pass is still far from 20.

I would test these two properties separately. For a fixed small integer stream, partition it at every possible boundary and compare merged counters with the serial counters. Then hold the stream fixed and redraw independent sketches to measure estimation error. The first test catches a broken merge even when a few random estimates look excellent.

**Make a prediction**　Should the final subtraction get a fresh sign?

<details><summary>Compare reasoning</summary>
<p>No. It must cancel part of the previous contribution to the same coordinate. Changing signs would break the state identity before any error analysis begins.</p>
</details>

### Further reading

[Project notes](/portfolio/randomized-sketching/) · [CountSketch](/blog/countsketch-collision/) · [Hutch++](/blog/adaptive-hutchpp-query-budget/)

