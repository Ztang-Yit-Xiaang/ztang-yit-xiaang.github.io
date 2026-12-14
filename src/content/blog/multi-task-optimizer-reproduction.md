---
title: "When a trial update changes the next one"
date: 2026-09-29
tags:
  - research notes
---

Two tasks share one parameter. I want to try task A, undo the step, then try B. So I save the weights and restore them. Is B really starting where A started?

## A number hidden in the optimizer

Take momentum $m^+=0.9m+g$ starting at zero. A gives gradient 2. Restore only the weight, then let B supply −1. Its momentum becomes $0.9(2)-1=0.8$. In a clean run B gets −1. We even flipped the sign.

## What a fair comparison has to save

For a task probe I need the optimizer buffers, step counters and random state alongside the weights. For comparisons across runs I also want matching data splits, schedules, seeds and per-task metrics. The example isolates one failure mode. It gives no ranking of Muon, Adam or a multi-task weighting rule.

## What can two conflicting gradients agree on?

Before ranking task weights, try $g_A=(1,0)$ and $g_B=(-1,1)$. Their dot product is negative. Does that rule out a step that helps both? For $d=(-1,-2)$ the two directional derivatives are both −1. A disagreement between gradients does not rule out a common descent direction.

Now let the update be the negative of $w g_A+(1-w)g_B$ with $0\le w\le1$. The two first-order changes per unit step are

$$
g_A^\top d=1-2w,\qquad g_B^\top d=3w-2.
$$

Both are strictly negative only for $1/2<w<2/3$. Equal weighting lands exactly at the boundary. Replace $g_B$ by $-g_A$ and strict common descent becomes impossible. This is a small test where I can distinguish the geometry of the task gradients from optimizer state. With finite steps I would also check both actual losses.

**Make a prediction**　How could you detect this without reading the optimizer?

<details><summary>Compare reasoning</summary>
<p>Run B alone, then B after a supposedly discarded A probe, on the same batch. Compare the first parameter displacement with randomness held fixed.</p>
</details>

### Further reading

[Project notes](/portfolio/multi-task-optimizer/) · [Muon](/blog/muon-matrix-momentum/)
