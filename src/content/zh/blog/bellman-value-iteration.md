---
title: "未來的獎勵值多少？"
description: "立刻領取獎勵，還是再等兩步？把價值往回傳，證明反覆更新為何收斂。"
date: 2026-12-13
tags:
  - 強化學習
---

## 把獎勵寫在轉移上

在狀態 S，可以立刻領二離開，或領零前往 A。從 A 到 B 也領零。離開 B 時領四，回合結束。第一筆獎勵的權重是一，往後每次轉移都多折扣一次 $\gamma$。

長路線的回報為 $0+\gamma 0+\gamma^2 4$。先猜猜折扣因子調到哪裡會改變決策。

## 每次往回推一步

MIT 6.231 的最適性原理指出，剩下的決策問題從抵達的狀態重新開始。若知道環境模型，就能用即時獎勵加上折扣後的未來價值來評分。

$$
(TV)(s)=\max_a\mathbb E[r+\gamma V(S')\mid s,a].
$$

把所有價值初始化為零，同步更新。第一次得到 $(S,A,B)$ 的價值 $(2,0,4)$。終止狀態始終維持零。

## 看獎勵一路往回傳

第二次得到 $(2,4\gamma,4)$。第三次得到 $(\max(2,4\gamma^2),4\gamma,4)$。把滑桿調過 $\gamma=1/\sqrt{2}$。恰好相等時兩個動作都最優。只做一次更新就貪婪選擇，可能錯過長路線。

## 證明迭代為何穩定

取最大值時，結果的變化量不會超過任一候選值的最大變化量。取期望也不會放大最大絕對誤差。對有限折扣馬可夫決策過程的有界價值函數，

$$
\|TV-TW\|_\infty\leq\gamma\|V-W\|_\infty.
$$

當 $0\le\gamma<1$，反覆操作使差異等比縮小。空間的完備性保證唯一不動點。Stanford CS229 用這個算子做規劃。若不知道模型，Q-learning 用抽樣轉移，將動作價值往 $r+\gamma\max_{a'}Q(s',a')$ 更新。收縮性本身仍不足以證明神經網路訓練會收斂。

### 停止條件能給我多大的保證？

假設同步更新整張表，最大的變動量是 $\delta=\|TV-V\|_\infty$。想知道離真值多遠，在 $V$ 和未知的不動點 $V^*=TV^*$ 之間插入 $TV$。

$$
\begin{aligned}
\|V-V^*\|_\infty
&\le\delta+\gamma\|V-V^*\|_\infty,\\
\|V-V^*\|_\infty&\le\delta/(1-\gamma).
\end{aligned}
$$

取 $\gamma=0.99$，殘差只有 0.01，允許的誤差卻還有 1。一次抽樣得到的 TD 誤差，並沒有量到所有狀態裡最大的殘差。可以[重播一次轉移](/blog/monte-carlo-or-td/)，看看少了哪些資訊。

那動作會選錯嗎？價值誤差若不超過 $e$，每個動作分數就可能差 $\gamma e$。兩邊往相反方向錯，最多吃掉 $2\gamma e$ 的差距。取 $\gamma=0.8$，長路線的真實優勢是 0.56。若 $e=0.1$，兩邊各錯 0.08 也翻不了盤。靠近切換門檻，我就得把誤差界收得更緊。

**換你試試**　若 γ = 0.8，等待比立刻離開多多少？

<details><summary>核對推導</summary>
<p>4 × 0.64 − 2 = 0.56。領獎前經過兩次延遲。</p>
</details>

### 原文與延伸閱讀

[Stanford CS229 · Reinforcement learning and control](https://cs229.stanford.edu/notes2022fall/main_notes.pdf) · [Stanford CS234 · Reinforcement Learning](https://web.stanford.edu/class/cs234/) · [MIT 6.231 · Dynamic Programming and Stochastic Control](https://ocw.mit.edu/courses/6-231-dynamic-programming-and-stochastic-control-fall-2015/pages/lecture-notes/)
