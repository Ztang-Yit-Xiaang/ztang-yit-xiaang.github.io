---
title: "Collision Gradient Descent"
date: 2026-11-23
---

## What should happen to momentum on an uphill step?

On a curved valley, momentum can carry a point straight up the far wall. In this EE 5239 project I asked how much of that motion is worth keeping. Restarting discards the velocity. Reflecting it reverses only the component normal to a contour. The tangential component survives.

The diagram isolates one reflection on a bowl. The dashed line shows the proposed move. The red dot is the reflected landing point. Set the step to 1, then 1.5. The same initial direction now gives two different outcomes. The [worked example](/blog/momentum-reflection/) derives the exact distance at which the gain disappears.

## When to intervene

In the [active method](https://github.com/Ztang-Yit-Xiaang/Collision-Gradient-Descent/blob/main/src/collision_optim/active.py), a candidate has to point sufficiently uphill and produce a sufficiently large relative loss increase. The default patience is three consecutive adverse trials. Only then does the method intervene. I compare the [reflection](https://github.com/Ztang-Yit-Xiaang/Collision-Gradient-Descent/blob/main/src/collision_optim/core.py) with a restart using the same trigger. That keeps the decision of *when* to act separate from *how* to change the velocity.

## What counts as a fair comparison?

A trial and a second evaluation both cost work. I record evaluations and interventions alongside loss so a run cannot look cheaper just by reporting fewer iterations. The [experiment log](https://github.com/Ztang-Yit-Xiaang/Collision-Gradient-Descent/blob/main/docs/experiment_log.md) separates synthetic landscapes, contact variants and small-model baselines. A test on a landscape alone cannot establish an advantage in network training.

[Read the course report (PDF)](https://github.com/Ztang-Yit-Xiaang/Collision-Gradient-Descent/blob/main/docs/ee5239_final_report.pdf) · [Browse the code](https://github.com/Ztang-Yit-Xiaang/Collision-Gradient-Descent)
