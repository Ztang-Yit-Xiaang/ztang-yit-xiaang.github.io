---
title: "Context-aware travel itinerary optimization"
date: 2026-09-29
---

## The problem
A travel plan is more than an ordered list of attractions. Weather changes, lodging choices, driving limits, and personal commitments all affect what remains feasible. Repairing a trip should preserve what the traveler cares about and explain what changed.

## What I built
The project combines Python planning components, optimization, route data, and interactive map dashboards. Its current architecture records parent plans, typed changes, owned constraints, and the evidence supporting route choices. A repair controller searches progressively broader changes, while an independent evaluator checks candidate plans.

The application work connects those pieces to conversational planning and inspectable route views. My focus is on making a suggested change traceable from user intent through constraints to the resulting itinerary.

## Why independent evaluation matters
A planner's own success flag is not enough. Route coverage, feasibility, utility units, preservation of commitments, and plan lineage need independent checks. Failed and incomplete attempts remain part of the evidence.

## Move one stop to tomorrow

Suppose a museum is closed on day two. Moving it to day three means checking the route and timing on both days, including the overnight connection. The edit starts as a draft. The user sees an evaluated preview before accepting the change. The public workflow supports [cross-day moves](https://github.com/Ztang-Yit-Xiaang/context-aware-travel-itinerary-optimization/pull/4) and [combined edits, including requests in Chinese](https://github.com/Ztang-Yit-Xiaang/context-aware-travel-itinerary-optimization/pull/5), in one preview.

The [preservation model](https://github.com/Ztang-Yit-Xiaang/context-aware-travel-itinerary-optimization/pull/6) uses mixed-integer programming to protect existing commitments during repair. The whole-trip objective does not include a numerical weather-risk term. A [later interface update](https://github.com/Ztang-Yit-Xiaang/context-aware-travel-itinerary-optimization/pull/7) queues preferences changed during loading and waits for the map to render before reporting it ready.

## Reading the demo

The maps below are **archived examples** of route presentation. See the public repository for the supported edits in the current application.

- [Open the archived route dashboard](/images/weather_dashboard/customer.html)
- [Open the lightweight map](/images/lightweight_share_map.html)
- [Inspect the public repository](https://github.com/Ztang-Yit-Xiaang/context-aware-travel-itinerary-optimization)

![Archived travel-planner dashboard with route choices and a map](/images/weather_dashboard_preview.png)
