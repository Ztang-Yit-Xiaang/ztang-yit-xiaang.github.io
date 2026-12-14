---
title: "Fifteen minutes closer tonight, farther tomorrow"
date: 2026-04-18
permalink: /blog/from-single-day-routes-to-multi-day-itineraries/
tags:
  - project log
  - optimization
  - travel planning
  - gurobi
---

My single-day routing model had a convenient ending. Once the last stop was fixed, I could finish costing the day. Add a second day and last night’s hotel becomes this morning’s starting point.

## Try two hotels

Hotel A is 10 minutes from the last stop and 65 from tomorrow’s first stop. Hotel B is 25 minutes away tonight and 15 away tomorrow. Picking A saves 15 minutes tonight but adds 35 across the two days. The numbers are illustrative.

## The coupling is the interesting part

The transfer cost into a hotel and the cost out of it share the same decision variable. Optimizing each day in isolation can give incompatible choices. A relaxed traveler may also value a later start more than another stop. That changes the objective, even on the same map.

## What should I pass from one day to the next?

Suppose tonight's two options arrive at tomorrow's first stop after 65 and 15 minutes respectively, with a common morning departure. Let the stop open $w$ minutes after departure. The relevant elapsed costs, including waiting, become

$$
\begin{aligned}
C_A&=10+\max(65,w),\\
C_B&=25+\max(15,w).
\end{aligned}
$$

When $15<w<65$, the difference is $50-w$. At $w=50$ the hotels tie. At $w=60$ the short evening walk wins by ten minutes. The road times never changed.

For several days I would carry a cost-to-go indexed by the overnight location. Add today's travel cost to the best continuation from that hotel, then minimize. If tomorrow also depends on arrival time, remaining cash or a reservation, two histories at the same hotel may have different futures. The state must retain those differences. This is the state design question behind the [Bellman example](/blog/bellman-value-iteration/).

**Make a prediction**　When could A still make sense?

<details><summary>Compare reasoning</summary>
<p>If the next stop opens late and the longer transfer uses otherwise idle time, the 35 extra driving minutes may cost no visiting time. Compare the actual windows.</p>
</details>

### Further reading

[Project notes](/portfolio/context-aware-travel-itinerary-optimization/) · [Trip repair](/blog/from-weather-aware-to-context-aware-itinerary-repair/)
