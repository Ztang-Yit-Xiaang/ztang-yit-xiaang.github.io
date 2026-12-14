---
title: "策略如何學會做選擇？"
description: "對兩個動作的策略微分，依序試驗基準值、抽樣更新和 PPO 的裁切規則。"
date: 2026-12-13
tags:
  - 強化學習
---

## 從一次選擇開始最佳化

先看單步吃角子老虎機，向右得三、向左得一。令 $p=\sigma(\theta)$ 為向右的機率。想最大化的期望回報為 $J=3p+1(1-p)=1+2p$。代入 $dp/d\theta=p(1-p)$，得到

$$
\nabla_\theta J=2p(1-p).
$$

策略接近確定時，即使偏好較差的動作，對數勝算參數的梯度也很小。

## 用抽樣得到同一個導數

對有限和 $\sum_a\pi_\theta(a)r(a)$ 微分，利用 $\nabla\pi=\pi\nabla\log\pi$。向右的對數機率導數為 $1-p$，向左為 $-p$。按機率平均兩個乘上獎勵的導數得到

$$
p\,3(1-p)+(1-p)\,1(-p)=2p(1-p).
$$

若已經抽到向右，單次估計就是三乘以右側導數，毋須再乘抽中它的機率。多步問題裡，策略也會影響造訪哪些狀態。策略梯度定理透過造訪權重與動作價值納入此影響。

## 扣除基準值

用期望獎勵 $b=1+2p$ 作基準，計算此梯度估計時把它視為常數。對數機率導數的期望是零，兩個動作都減去相同基準，平均梯度不變。當 $p=1/2$，兩種抽樣結果都變為 0.5。行動者與評論者方法常讓學到的價值函數擔任基準。基準選得不好，變異數也可能上升。

### 從一次選擇，怎麼推到整條軌跡？

把初始狀態機率、每次選動作的機率和環境轉移機率全部乘起來，就是軌跡 $\tau$ 的機率。假設初始分布和環境本身都不直接依賴 $\theta$。取對數再微分，剩下的只有 $\sum_t\nabla_\theta\log\pi_\theta(a_t\mid s_t)$。環境本身不必可微。

為什麼能丟掉過去的獎勵？把選 $a_t$ 以前知道的一切固定，過去的獎勵已經確定。策略對數導數的條件平均則是

$$
\sum_a \pi_\theta(a\mid s)
\nabla_\theta\log\pi_\theta(a\mid s)
=\nabla_\theta 1=0.
$$

這裡假設策略可微、支撐範圍固定。只看狀態的基準值，在更新行動者時視為常數，也就能這樣消掉。若目標是從時間零開始折現的總回報，從第 $t$ 步往後算的回報，外面還要再乘 $\gamma^t$。完整軌跡推導可對照 [Spinning Up · Intro to Policy Optimization](https://spinningup.openai.com/en/latest/spinningup/rl_intro3.html)。

## 看 PPO 在哪裡裁切誘因

固定舊策略 $p_{\rm old}=0.5$。若紀錄的動作為向右，估計優勢 $A=1$，機率比為 $r=2p$。PPO 最大化的單筆代理目標是

$$
\min(rA,\operatorname{clip}(r,0.8,1.2)A).
$$

超過 $p=0.6$ 曲線便轉平。若優勢為負，裁切發生在機率比低於 0.8 的一側。裁切修改了代理目標，並沒有強制每個更新後的機率比都落在區間內。

### 優勢值是從哪裡來的？

先固定評論者的估值 $V$。一步誤差是 $\delta_t=r_t+\gamma V(s_{t+1})-V(s_t)$。真的終止了，下一步價值就取零。廣義優勢估計把後面幾步的誤差，按 $\gamma\lambda$ 的冪次加權。$\lambda=0$ 只看今天。$\lambda=1$ 時中間的估值會一正一負消掉。

兩步獎勵取 0 和 4，令 $V(A)=1,V(B)=2,\gamma=0.9$，兩個誤差就是 0.8 和 2。A 的優勢估計變成 $0.8+1.8\lambda$。取一時剛好等於 $3.6-1$。這時 B 的估值即使有錯也消掉了，較小的 $\lambda$ 卻還留著它的影響。如果只是訓練視窗結束、回合還在進行，就得計入後面剩下的價值。

[Schulman 等 · High-Dimensional Continuous Control Using Generalized Advantage Estimation](https://arxiv.org/pdf/1506.02438) · [拿同一組獎勵比較 TD](/blog/monte-carlo-or-td/)

**換你試試**　當 p = 0.75 且 A = −1，哪一項較小？

<details><summary>核對推導</summary>
<p>機率比是 1.5。較小的項為 −1.5，讓壞動作更頻繁的懲罰仍在。</p>
</details>

### 原文與延伸閱讀

[Sutton et al. · Policy Gradient Methods for Reinforcement Learning with Function Approximation](https://proceedings.neurips.cc/paper/1999/hash/464d828b85b0bed98e80ade0a5c43b0f-Abstract.html) · [Schulman et al. · Proximal Policy Optimization Algorithms](https://arxiv.org/pdf/1707.06347) · [Stanford CS234 · Reinforcement Learning](https://web.stanford.edu/class/cs234/)
