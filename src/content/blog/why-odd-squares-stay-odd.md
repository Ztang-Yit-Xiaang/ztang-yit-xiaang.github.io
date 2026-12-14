---
title: "Why start with an odd square?"
description: "Pair the tiles of a square, then prove the original claim by turning it around."
date: 2026-12-13
tags:
  - Proof techniques
---

I want to prove that if the square of an integer is even, the integer itself is even. A natural first step is to write $n^2=2k$. Then what? Taking a square root gives $|n|=\sqrt{2k}$, and I still owe the reader an argument about divisibility.

## Look for the easier starting point

Let $P$ mean “$n^2$ is even” and $Q$ mean “$n$ is even.” The only way for $P\Rightarrow Q$ to fail is to have $P$ true and $Q$ false. That is exactly the same failure as for $\neg Q\Rightarrow\neg P$. This second statement is the **contrapositive**.

Now I have a better place to start. If $n$ is an odd integer, I can write down its shape immediately: $n=2k+1$ for some integer $k$.

## Read the square as a sum

Set the picture to 5. Cover the upper-left $4\times4$ block with eight pairs. The last column contributes two more pairs, and the last row contributes another two. Only the corner remains. I get $25=2\cdot12+1$.

For any odd side of length $2k+1$, the same partition gives a square, two strips and a corner.

$$
(2k+1)^2=4k^2+4k+1.
$$

Factor out the pairs.

$$
n^2=2(2k^2+2k)+1.
$$

The expression in parentheses is an integer. The square of every odd integer is therefore odd. By contraposition, the original implication follows. The algebra covers negative integers too, even though the picture uses positive lengths.

## The wrong direction is tempting

Starting with $n=2k$ proves that an even integer has an even square. This is the **converse**. It happens to be true here, so checking only the final sentence can hide a proof of the wrong statement.

My quick check is to write the exact hypothesis at the top of the page. Then I compare it with the first line I actually used.

### Change the divisor and the proof becomes a theorem

Does $m\mid n^2$ imply $m\mid n$ for every integer $n$? Try $m=4,n=2$ first. For a positive $m$ the exact criterion is that no prime square divides $m$.

If $m$ is a product of distinct primes, each prime dividing $n^2$ divides $n$, by unique factorization. Their product then divides $n$. In the other direction suppose $m=p^2r$. Choose $n=pr$. Its square is $mr$, yet $n/m=1/p$ is not an integer. A single construction now supplies a counterexample for **every** divisor with a repeated prime. The even-square exercise was the special case $m=2$.

## Try it on a different expression

Does $n^2+2$ being even force $n$ to be even? What about $n^2+1$?

<details><summary>Show the reasoning</summary>
<p>Adding two preserves parity. If n were odd, its square plus two would still be odd. Adding one reverses parity, so the second claim fails at n = 1. Its square plus one is 2.</p>
</details>

The [proof strategies reference](https://github.com/Ztang-Yit-Xiaang/mathproof-skill/blob/main/skill/references/basic-proof-strategies.md#3-contrapositive) includes a related Lean example over the natural numbers. Next, [use a single counterexample to fix a claim](/blog/positive-slope-negative-value/).
