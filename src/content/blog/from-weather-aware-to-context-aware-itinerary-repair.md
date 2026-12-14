---
title: "Rain at two. Which stop should move?"
date: 2026-06-26
permalink: /blog/from-weather-aware-to-context-aware-itinerary-repair/
tags:
  - research note
  - itinerary optimization
  - context-aware planning
  - decision systems
---

Say the park is outdoors at two, the museum closes at four, and the train leaves at five. The weather changes. Moving the museum earlier sounds reasonable. Before doing that I want to know which parts of the plan the traveler has already paid for.

## A small change with a long tail

Suppose the new slot ends at 3:20 and the station is 45 minutes away. A 4:00 departure would already be impossible. Even a replacement with higher utility can invalidate a downstream connection. I would check the travel edges on both sides of the change.

## Separate preferences from evidence

I use this example to explain the shift from weather-aware routing to context-aware repair in the project with Seongjin Choi. A relaxed pace changes what a traveler prefers. Conflicting opening hours change what we can justify. For the latter, I want the plan to show the uncertainty and a fallback.

## Work backward from the train

Use minutes after 3 pm. The replacement ends at minute 20. Travel takes 45 minutes, and I will reserve another ten at the station. The 5 pm train leaves at minute 120. The latest feasible end of the activity is $120-45-10=65$. We have 45 minutes of slack. For the 4 pm train, the cutoff is minute 5, so we are 15 minutes late even before any delay.

For a chain of stops let $b_i$ be the latest time a visit may finish, $d_i$ its duration, and $c_i$ the transfer to the next stop. With fixed travel times, a backward pass gives the latest start

$$
L_i=\min(b_i,L_{i+1}-c_i)-d_i.
$$

Compare this with the earliest start from the forward pass, including opening times. A negative gap rules out that fixed sequence under these assumptions. If the transfer depends on a timetable, I need the latest actual departure that meets the next cutoff. Subtracting an average travel time can invent a connection. I would compare disruption costs only among candidates that survived these checks.

**Make a prediction**　What if the original park stop is still feasible?

<details><summary>Compare reasoning</summary>
<p>Compare the gain from replacing it with the cost of disrupting the existing schedule. Keeping the original route can be a legitimate outcome.</p>
</details>

### Further reading

[Project notes](/portfolio/context-aware-travel-itinerary-optimization/) · [Multi-day planning](/blog/from-single-day-routes-to-multi-day-itineraries/)
