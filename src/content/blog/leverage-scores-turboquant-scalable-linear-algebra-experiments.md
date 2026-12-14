---
title: "Three different ways to lose information"
date: 2026-06-26
permalink: /blog/leverage-scores-turboquant-scalable-linear-algebra-experiments/
tags:
  - research note
  - randomized algorithms
  - leverage scores
  - TurboQuant
---

I put leverage scores and TurboQuant in the same presentation. The more interesting question came when I tried to put them on the same error plot. What would the vertical axis mean?

## A row that barely registers

For rows $(1,0),(1,0),(0,0.01)$, deleting the last row changes the squared Frobenius norm by only 0.0001. Yet applying the resulting operator to $(0,1)$ loses the entire output. That is why I check the directions the sampled matrix must preserve.

## A vector that changes its score

Now keep every coordinate, but round the stored values. The error in a query score is a dot product with the residual. Turn the query 90 degrees away from the residual and that error vanishes. For Hutch++ I ask yet another question, the variability of an estimated trace at equal cost. The TurboQuant material here is a reading example. The trace project has a separate experimental record.

## Put three denominators on the page

For a row sketch $S$, I would start with the worst relative change in squared length over $Av\ne0$. In this example deleting the last row gives a 100% loss for the vertical direction. Yet the fraction of total squared Frobenius norm lost is only $0.0001/2.0001$, about 0.005%. The very same experiment can produce both numbers.

For a quantized vector with residual $r$, ask how a query is chosen. The worst absolute error over unit queries is $\|r\|$. For a uniformly random unit query $y$ independent of $r$, symmetry gives $\mathbb E[yy^\top]=I/d$. Therefore

$$
\mathbb E (y^\top r)^2=\|r\|^2/d.
$$

A workload that seeks the largest dot product may select queries or items very differently. For a trace estimate I would keep the number of matrix products fixed and compare squared errors across independent runs. An average over directions, a worst direction and an average over algorithmic randomness answer three separate questions. That is why a vertical axis needs its sampling rule next to it.

**Make a prediction**　Would one compression ratio settle the comparison?

<details><summary>Compare reasoning</summary>
<p>No. Specify the object being stored, the operations allowed at query time and the error you can tolerate. Only then does a storage comparison have a clear meaning.</p>
</details>

### Further reading

[Project notes](/portfolio/randomized-sketching/) · [TurboQuant](/blog/turboquant-inner-product/) · [Leverage scores](/blog/leverage-score-row/) · [Hutch++](/portfolio/matrix-vector-trace-estimation/)
