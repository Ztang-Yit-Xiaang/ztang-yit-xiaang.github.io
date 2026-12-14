---
title: "Where did the other nine go?"
description: "One matrix, two possible signs. Isolate a direction and watch the variance fall from 64 to 1."
date: 2026-12-13
tags:
  - Proofs from papers
---

## Why does every single try miss 10?

If I could read the entries of $A$, I would just add the diagonal. In trace estimation I get to choose $g$ and ask for $Ag$. One such query gives me the scalar $g^\top Ag$ for free. Hide this matrix behind that interface.

$$
A=\begin{pmatrix}5&4\\4&5\end{pmatrix},
\qquad \operatorname{tr} A=10.
$$

Draw the two entries of $g$ independently, each equally likely to be $+1$ or $-1$. Then $g^\top Ag=10+8g_1g_2$. Every answer is either 2 or 18. The average is 10 and the variance, the mean squared deviation from 10, is 64.

I want to explain **Algorithm 1 in Meyer et al.** using this matrix. The long axis in the drawing points along $(1,1)^\top$. Multiplication by $A$ stretches it by 9 and the perpendicular direction by 1. If we pay to measure the 9 exactly, what randomness will we still have to live with?

The dial lets me pick a direction by hand. The paper has to find one using matrix products. Keep that distinction in mind when we count queries.

## Where the nine goes

Turn the dial to **45°**. With $q=(1,1)^\top/\sqrt2$ we have $Aq=9q$, so $q^\top Aq=9$. The remaining unit direction $u=(-1,1)^\top/\sqrt2$ has $u^\top Au=1$. Why does that addition still work if we rotate away from the eigenvectors?

Let $Q$ have orthonormal columns. Put $P=QQ^\top$, $R=I-P$ and $H=RAR$. The identity $P+R=I$ lets us split the trace. In the last step we move factors around a trace cyclically and use $R^2=R$.

$$
\begin{aligned}
\operatorname{tr}A
&=\operatorname{tr}(AP)+\operatorname{tr}(AR)\\
&=\operatorname{tr}(Q^\top AQ)+\operatorname{tr}(H).
\end{aligned}
$$

In particular $\operatorname{tr}(AR)=\operatorname{tr}(AR^2)=\operatorname{tr}(RAR)$. We never claimed that $A=PAP+RAR$. The missing cross block $PAR$ can be nonzero. Its trace vanishes because $\operatorname{tr}(PAR)=\operatorname{tr}(RPA)$ and $RP=0$.

Algorithm 1 builds $Q$ by orthonormalizing the columns of $AS$ for a random sign matrix $S$. It pays for $AQ$ once and averages $g^\top Hg=(Rg)^\top A(Rg)$ over **fresh** sign vectors. The nine stays in the exact first term.

## A smaller residual can be noisier

Fix the basis before drawing $g$. For symmetric $H$, the diagonal contributes exactly its trace because $g_i^2=1$. The random part is

$$
g^\top Hg-\operatorname{tr}H=2\sum_{i<j}H_{ij}g_i g_j.
$$

It averages to zero. Square this expression. Two distinct unordered pairs leave at least one unpaired sign, so only identical pairs survive. Writing $\operatorname{off}$ for setting the diagonal to zero and $\|\cdot\|_F^2$ for the sum of all squared entries gives

$$
\operatorname{Var}(g^\top Hg\mid Q)
=2\|\operatorname{off}(H)\|_F^2.
$$

The factor is 2 because $4\sum_{i<j}H_{ij}^2$ counts each upper entry four times while the squared norm counts it twice.

### Try 45°, then 0°

Write $q=(c,s)^\top$ with $c=\cos\theta$, $s=\sin\theta$. Only $u=(-s,c)^\top$ remains. Thus $H=r uu^\top$, where $r=u^\top Au=5-8cs$. Its off-diagonal entry is $-rcs$. The two possible full estimates are $10\pm 2rcs$.

At 45° we have $r=1$ and answers 9 and 11. At 0° we leave **five** units of trace, yet $H$ is diagonal. Both answers are 10. The smaller residual loses this contest. This comparison uses sign probes. A Gaussian probe would also randomize the diagonal.

## How does the paper get to fewer queries?

The green pair in the plot is for **one** residual probe. To connect it to Theorem 1 we need two more ingredients. Assume $A$ is positive semidefinite, with eigenvalues $\lambda_1\ge\cdots\ge\lambda_d\ge0$ and trace $T>0$. Let $A_k$ keep the largest $k$ eigenvalues, $1\le k<d$.

**First, bound what the best rank-$k$ approximation leaves.** The first $k$ eigenvalues each exceed or equal $\lambda_{k+1}$, so $k\lambda_{k+1}\le T$. This is the key step in Lemma 3.

$$
\begin{aligned}
\|A-A_k\|_F^2
&=\sum_{i>k}\lambda_i^2\\
&\le\lambda_{k+1}\sum_{i>k}\lambda_i\\
&\le T^2/k.
\end{aligned}
$$

**Second, get close without knowing the eigenvectors.** I use the random subspace result invoked in the paper's [proof of Theorem 1, p. 6](https://arxiv.org/pdf/2010.09649v5#page=6). At fixed high probability, a sufficiently large constant times $k$ sketch columns gives $\|H\|_F\le 2\|A-A_k\|_F$. That guarantee takes work beyond the trace identity. An arbitrary $Q$ need not satisfy it.

On this event, averaging $\ell$ independent residual probes divides variance by $\ell$. Dropping the diagonal only decreases the norm, so for the final estimate $\widehat T$,

$$
\frac{\mathbb E[(\widehat T-T)^2\mid Q]}{T^2}
\le\frac{8}{k\ell}.
$$

To see the scale, set $k=\ell$. The relative root mean squared error bound now falls as $1/k$. Dividing the squared bound by $\varepsilon^2$ bounds the chance of missing by at least $\varepsilon T$ on a good basis. Allocate a small fixed failure probability to each of the basis and probe stages. Then $k,\ell$ proportional to $1/\varepsilon$ suffice, as do the total products for $AS$, $AQ$ and $A(Rg)$. This recovers the **fixed-confidence** rate. The paper also tracks the dependence on failure probability.

For this tiny matrix, two coordinate queries already give the exact trace. The example explains the mechanism. The saving matters in large dimensions.

**Your turn**　What breaks in the tail bound for a diagonal matrix with entries 1 and −1?

<details><summary>Check your reasoning</summary>
<p>Its trace is zero while the squared error after keeping one direction is 1. Opposite signs cancel in the trace. The trace split still holds, but the positive semidefinite tail bound fails.</p>
</details>

### Sources and next steps

[Projection refresher](/blog/projection-and-residual/) · [Signed pairs in CountSketch](/blog/countsketch-collision/) · [Our allocation question](/blog/adaptive-hutchpp-query-budget/)
