---
title: "Attention is a weighted sum"
description: "Change one query and watch three keys compete. Reconstruct the output from the values, one contribution at a time."
date: 2026-12-13
tags:
  - Transformers
---

## Give one token three jobs

In a self-attention layer each token representation $x_i$ produces $q_i=x_iW_Q$, $k_i=x_iW_K$ and $v_i=x_iW_V$. The query says what the current position seeks. The key describes what another position can match. The value is what that position can send.

Try one scalar head with $q$ on the dial, keys $(-1,0,1)$ and values $(2,8,5)$. A high key and a high value are different properties.

## Turn compatibility into weights

For one query the scores and weights are

$$
s_i=\frac{q^\top k_i}{\sqrt{d_k}},\qquad
\alpha_i=\frac{e^{s_i}}{\sum_j e^{s_j}}.
$$

Here $d_k=1$. At $q=1$ the scores are $(-1,0,1)$. Their exponentials normalized by the sum give about $(0.090,0.245,0.665)$.

### Why divide by a square root?

Suppose the query and key coordinates are independent, centered and have unit variance. Each product $q_j k_j$ then has mean zero and variance one. With independent coordinates, adding $d_k$ products gives variance $d_k$. The typical scale grows like $\sqrt{d_k}$. Dividing by that scale keeps a longer vector from automatically pushing softmax toward a near winner-take-all decision.

To see the consequence, take logits $(0,1)$, then $(0,10)$. The second probability moves from about 0.731 to 0.99995. Its derivative $p(1-p)$ falls from about 0.197 to 0.000045. Trained coordinates may be correlated. This argument explains the scaling convention under simple assumptions.

## Send the values, not the keys

Multiply each value by its weight. The three paths in the diagram carry the terms of

$$
o=\sum_i\alpha_i v_i.
$$

At $q=1$ the contributions are roughly $0.18,1.96,3.33$. The result is about $5.46$. At zero each weight is a third. Positive weights summing to one force a single head's output into the convex hull of its values.

### Would increasing the brightest score raise the output?

Call the logits $s_j$, their softmax weights $a_j$ and the scalar output $o$. Raise just $s_j$ while holding all values fixed. The denominator changes for every token. Differentiating the quotient gives

$$
\begin{aligned}
\partial_{s_j}a_i&=a_i(\mathbf1_{i=j}-a_j),\\
\partial_{s_j}o&=a_j(v_j-o).
\end{aligned}
$$

At $q=1$, token three owns about 0.665 of the mass but its value 5 is below the output 5.46. Increasing that score alone actually lowers the output. Now vary the dial. Since $s_j=qk_j$ here, the derivative along the dial is $\sum_j a_j k_j(v_j-o)$. That is a weighted covariance. The sign can flip as the weights move.

[Jay Alammar · The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/) · [A test for attention heatmaps](/blog/what-i-look-for-in-attention-maps/)

## Put the head back in a Transformer

Stack queries to get $\operatorname{softmax}(QK^\top/\sqrt{d_k})V$, normalizing each row. Different heads learn different projections. Concatenating their outputs and applying $W_O$ can move outside the single-head hull. A residual path adds the original representation.

Watch what happens as $q$ grows from one to four. Attention concentrates on the last token, yet the output approaches five **from above**. Weight alone cannot explain a token's numerical contribution.

**Your turn**　Swap the first two values with q held fixed. What changes?

<details><summary>Check your reasoning</summary>
<p>The weights stay fixed. The output changes by 6 times the first weight minus 6 times the second. At q = 0 nothing changes.</p>
</details>

### Papers and further reading

[Vaswani et al. · Attention Is All You Need](https://arxiv.org/pdf/1706.03762) · [Dubey et al. · The Llama 3 Herd of Models](https://arxiv.org/pdf/2407.21783)
