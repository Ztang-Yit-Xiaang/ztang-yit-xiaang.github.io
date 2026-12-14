---
title: "What is one more column worth?"
description: "Spend 60 matrix–vector products. Compare a break-even calculation with our recorded Hutch++ results."
date: 2026-09-29
tags:
  - Proofs from papers
---

**December 12, 2026** · The 2nd MATH4AI Workshop at AAAI-27 accepted our report, *When Does Checking a Subspace Improve Hutch++ Trace Estimation?*

## I have 44 probes left. Would I trade two?

Set the dial to **8**. Of my 60 matrix–vector products I have spent eight on $AS$ and eight on $AQ$. I have 44 left to estimate the residual trace. Someone offers me a better basis, one column wider. If the new basis cuts the noise of each probe by 4%, should I take it?

Here “noise” means variance. My first instinct was to take any reduction I could get. The catch is that the new column costs two products, leaving 42 probes. I'll keep the 4% offer on the table until we can price it.

This is the allocation problem in §§1–2 of my **October 22 research report**. The [original Hutch++ algorithm](/blog/hutch-plus-plus-trace/) supplies the estimator. The question here is how to spend a fixed budget.

Let $m$ be the budget, $q$ the number of sketch columns, $r$ the number of orthonormal columns actually kept and $c$ the extra products spent on checking. If we reuse what we have already computed, the remaining count is

$$
\ell=m-q-r-c>0.
$$

The diagram uses $r=q$ and $c=0$. A check is a query I spend learning whether the proposed change helps. I cannot also count it as a fresh final observation.

## What are we trying to minimize?

Fix a nonzero symmetric matrix $A$ and the basis $Q$ selected so far. Let $R=I-QQ^\top$ and $H_q=RAR$. We know the part of the trace inside $Q$. For the rest we average $\ell$ new, independent copies of $g^\top H_qg$, where each coordinate of $g$ is a fair independent sign.

The diagonal contributes exactly its trace. Each off-diagonal pair contributes $2(H_q)_{ij}g_i g_j$ for $i<j$. Distinct pairs have zero covariance because at least one sign is unpaired. Squaring and summing, then dividing by the sum of squared entries of $A$, gives a dimensionless variance for **one** probe.

$$
v_q=\frac{2\|\operatorname{off}(H_q)\|_F^2}{\|A\|_F^2}.
$$

Here $\operatorname{off}$ zeroes the diagonal. Scaling $A$ by ten multiplies both squared norms by 100 for the same subspace. This lets us compare cases on different scales.

Since the conditional estimate is unbiased, its mean squared error is its variance. The variance of the mean is $v_q/\ell$ in these units. Across matrices and random bases, with no extra checks, our target is

$$
J_q=\mathbb E\left[\frac{v_q}{m-q-r}\right].
$$

Each denominator belongs to its own case. Suppose two equally likely cases have $(v,\ell)=(1,2)$ and $(0,4)$. Averaging the two risks gives $1/4$. Dividing the mean variance by the mean count gives $1/6$. The latter hides the fact that the noisier case got fewer probes.

## How much is enough?

Assume full rank at every width and no extra checks. The denominator is now common to all cases. Write $V_q=\mathbb E[v_q]$ and $L=m-2q$. Compare $q$ and $q+1$ with $L>2$ and $V_q>0$. Cross-multiplying by positive numbers gives

$$
\begin{aligned}
\frac{V_{q+1}}{L-2}&<\frac{V_q}{L}\\
L(V_q-V_{q+1})&>2V_q\\
\frac{V_q-V_{q+1}}{V_q}&>\frac2L.
\end{aligned}
$$

At **8**, I need a reduction greater than $2/44$, about 4.55%. The 4% offer makes the final risk $0.96\times44/42\approx1.006$ times as large. I'd turn it down. At **14** I need more than 6.25%. At **29** there is no legal next width. If $V_q=0$, nothing can strictly improve on zero.

### When does a local comparison settle the whole grid?

Here is the equal-cost-step case of the report's adjacent-margin result. Put $d_q=V_q-V_{q+1}$ and $F_q=(m-2q)d_q-2V_q$. We just proved that $F_q>0$ means moving right helps. Subtract two successive margins, using $V_{q+1}=V_q-d_q$.

$$
F_{q+1}-F_q=(m-2q-2)(d_{q+1}-d_q).
$$

On the feasible grid, if the **mean** gains $d_q$ never increase, the margins never increase either. If $F_{k-1}\ge0$ and $F_k\le0$, every move up to $k$ weakly improves risk and every later move weakly worsens it. That proves global optimality of $k$ under the stated conditions. Ties are possible. The shape assumption needs its own evidence.

### A trap even with nested subspaces

Take $A=I_2$. Direct sign probes always return 2. Project out $u=(1,1)^\top/\sqrt2$. Now

$$
H=I-uu^\top=\tfrac12
\begin{pmatrix}1&-1\\-1&1\end{pmatrix}.
$$

Its squared Frobenius norm fell from 2 to 1, but the raw single-probe variance rose from 0 to 1. Even the sign of a gain cannot be read off from the rank. This is the report's two-dimensional counterexample.

## What the green dots can tell us

Each green dot is the best width **after** evaluating a saved grid. The red dot rounds 24% of that budget to a whole number of columns. The last column is the excess of the red choice over the green minimum, measured as a percentage of that minimum.

| Budget | Best width | 24% | Excess |
| ---: | ---: | ---: | ---: |
| 60 | 8 | 14 | 8.5810% |
| 96 | 18 | 23 | 2.1153% |
| 160 | 35 | 38 | 0.2708% |
| 256 | 70 | 61 | 4.8757% |

Move the dashed line to **8**. It marks $8/60$ of every budget. By the last row even the red point is to the left of the green one. A fraction that overspends at 60 can underspend at 256.

### Could the best recorded width generalize?

Suppose, for every width at once, the recorded mean $\widehat J_q$ differs from the population risk $J_q$ by at most $\eta$. Let $a$ minimize the recorded mean and $b$ minimize the population risk. Then

$$
\begin{aligned}
J_a&\le\widehat J_a+\eta\\
&\le\widehat J_b+\eta\\
&\le J_b+2\eta.
\end{aligned}
$$

The middle line is the only one the recorded minimum gives us. The first and last require a uniform error bound. This is why I keep the four rows as evidence about the saved cohort. They do not supply that bound or a free way to choose a width before seeing the curve.

**Your turn**　If the candidate needs two construction queries and three extra checks, what reduction would repay all five out of 44?

<details><summary>Check your reasoning</summary>
<p>With 39 fresh probes left, the candidate needs a reduction greater than 5/44, about 11.36%, compared with the unchecked baseline. This prices the cost. A noisy check may still choose badly.</p>
</details>

### Sources and next steps

[Report §2 · Derivation and counterexample](https://github.com/Ztang-Yit-Xiaang/Matrix-vector_queries_estimation/blob/main/reports/latex/adaptive_hutchpp_20261022_v5_average_case/concise/setup_allocation.tex) · [Mean risk and global optimality](https://github.com/Ztang-Yit-Xiaang/Matrix-vector_queries_estimation/blob/main/reports/latex/adaptive_hutchpp_20261022_v5_average_case/concise/average_allocation.tex) · [v5 data and scope](https://github.com/Ztang-Yit-Xiaang/Matrix-vector_queries_estimation/blob/main/reports/latex/adaptive_hutchpp_20261022_v5_average_case/AVERAGE_CASE_EVIDENCE.md) · [Project](/portfolio/matrix-vector-trace-estimation/)
