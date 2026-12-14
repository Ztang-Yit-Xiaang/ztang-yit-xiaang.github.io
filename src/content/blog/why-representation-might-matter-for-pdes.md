---
title: "Can the model read the same equation twice?"
date: 2026-04-14
permalink: /blog/why-representation-might-matter-for-pdes/
tags:
  - research note
  - nlp
  - symbolic reasoning
  - pdes
---

In PDEBench-Lang I want to separate reading an equation from recognizing the way it is usually printed. Start with the spatial term $a(u_x+u_y)$. What operation happens last?

## Move the multiplication sign

In postfix notation the expression becomes “a uₓ uᵧ + ×”. The last token gives the root operation away. In ordinary notation the same operation sits next to the opening parenthesis. A model could get this question right by looking in one position.

## Break the shortcut

Keep the mathematical expression paired across formats. Then ask about an internal operator or the operands of a chosen node. Hold out entire expression structures when testing generalization. This is the comparison I would want before crediting an apparent gain to symbolic reasoning.

## Two identical accuracies can conceal opposite failures

I would keep an identifier for the underlying expression tree and score two renderings together. Imagine ten trees. Format A gets eight right and format B also gets eight right. If they miss the same two, eight survive the format change. If their mistakes are disjoint, only six do.

For each tree I would record a pair of correctness bits. The proportion with both bits set measures joint success. The fraction with exactly one bit set measures sensitivity to the change. Both wrong still deserves its own count. An always-wrong model looks perfectly stable under a pure agreement test.

To isolate syntax I would first preserve the operator tree, leaf names and question. In a second experiment I would rename variables consistently. A third can test algebraic equivalence under expansion. Mixing all three at once would leave me unable to tell what the failed pair was testing. The ten trees here are a counting example.

**Make a prediction**　Does expanding the brackets preserve the same experiment?

<details><summary>Compare reasoning</summary>
<p>It preserves the algebra under the usual assumptions but changes the expression tree. That adds a second change to what was meant to be a formatting test.</p>
</details>

### Further reading

[Project notes](/portfolio/pdebench-lang/)
