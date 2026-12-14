---
title: "One token at a time"
description: "Factor a sequence, draw its causal mask and see what a Transformer can reuse during decoding."
date: 2026-12-13
tags:
  - Transformers
---

## Factor the probability of a sentence

The chain rule gives $p(x_{1:T})=\prod_{i=1}^T p(x_i\mid x_{<i})$. This identity holds for any joint distribution. A decoder models each conditional using a prefix. Try the six fixed conditional probabilities $(0.8,0.5,0.9,0.6,0.7,0.4)$. A longer prefix multiplies more numbers smaller than one.

## Hide the future during training

Input positions begin with a start symbol. Row $i$ sees input positions $j\le i$ and predicts the next symbol. Set scores for $j>i$ to negative infinity **before** softmax. The forbidden probabilities become zero and visible ones sum to one.

The target sequence is known during teacher forcing. A triangular mask lets us score every target in parallel without leaking it to its own prediction.

### The diagonal is visible. Is that a leak?

Write the input as [start, A, B] and the labels as [A, B, end]. Row two sees start and A. The visible diagonal gives it A while it is asked to predict B. Forget to shift the labels and a model could simply copy A. Masking the future alone would not catch that bug.

A direct test is to replace B by C in the input and leave earlier tokens untouched. With dropout disabled and positions unchanged, the logits predicting B must stay the same. The logits **after** reading B may change. This is how I would check the convention before interpreting a training curve.

## Learn by adding surprises

Negative log likelihood turns the product into a sum.

$$
-\log p(x_{1:T})=-\sum_i\log p(x_i\mid x_{<i}).
$$

For two positions this is $-\log(0.4)\approx0.916$ nats. A low-probability token contributes a larger penalty. Perplexity exponentiates the **mean** penalty. Compare models with the same tokenization and evaluation data.

## Reuse the prefix at inference

When generating, the next input is not known until we pick a token. In causal attention, older keys and values stay unchanged as the prefix grows. A KV cache stores them per layer. The newest query still compares with the visible prefix, so attention work per new token grows with context.

The Llama 3 report describes grouped-query attention. Multiple query heads share a smaller set of key and value heads, reducing cache size. That changes the architecture while retaining the same probability factorization.

### When does a cache become the bottleneck?

For one sequence with $L$ layers, $T$ cached tokens, $H$ key/value heads, head dimension $d$ and $b$ bytes per element, the two stored arrays require $2LTHdb$ bytes before allocator overhead. Try $L=32,T=8192,H=8,d=128,b=2$. That is exactly 1 GiB. Keeping 32 separate KV heads would take 4 GiB under the same assumptions.

The causal mask still allows $T(T+1)/2$ pairs in a full prefix pass. Caching avoids redoing old projections during decoding. It still leaves the new query reading a growing history. Sharing heads changes $H$. Quantizing keys changes element storage and adds scale metadata. Truncating context changes $T$ and removes information. Those interventions have different failure modes. In the [TurboQuant experiment](/blog/turboquant-inner-product/) we can see which query directions notice a compressed key.

**Your turn**　How many positions are visible in a six-row causal mask, including its diagonal?

<details><summary>Check your reasoning</summary>
<p>1 + 2 + 3 + 4 + 5 + 6 = 21 of the 36 cells. The sixth query alone uses six.</p>
</details>

### Papers and further reading

[Vaswani et al. · Attention Is All You Need](https://arxiv.org/pdf/1706.03762) · [Brown et al. · Language Models are Few-Shot Learners](https://arxiv.org/pdf/2005.14165) · [Dubey et al. · The Llama 3 Herd of Models](https://arxiv.org/pdf/2407.21783)
