---
title: "Muon 眼中的矩陣"
description: "讓動量矩陣把圓拉成橢圓。跟著 Newton–Schulz 迭代看奇異值如何改變。"
date: 2026-12-13
tags:
  - 最佳化器
---

## 看矩陣如何拉伸一個圓

取隱藏層的權重矩陣。累積動量後，假設候選方向是 $M=\operatorname{diag}(4,s)$，其中 $0<s\le4$。例如簡單動量寫成 $M_t=\beta M_{t-1}+G_t$。Muon 原始實作還有 Nesterov 式前瞻。圖解從選好候選方向後開始。

單位圓被拉成橢圓。兩條半軸就是奇異值，強方向很容易蓋過弱方向。

## 限制整個矩陣一步能走多遠

把緊緻奇異值分解寫成 $M=U\Sigma V^\top$，考慮 $D=UV^\top$。為什麼要這樣乘？若限制譜範數 $\|P\|_2\le1$，就有

$$
\langle M,P\rangle=\sum_i\sigma_i u_i^\top P v_i\ge-\sum_i\sigma_i.
$$

每個純量都至少是 $-1$。取 $P=-D$ 恰好碰到下界。理想極分解方向把兩個非零奇異值都變成一。這個論證描述動量方向的線性模型，並未保證當下損失一定下降。

### 譜範數和 Frobenius 範數，公平嗎？

當 $s=1$，預測降幅是 5。若把限制換成 Frobenius 範數至多為一，最佳解是正規化梯度，降幅為 $\sqrt{17}$。前一個解用 Frobenius 單位算，實際花了 $\sqrt2$。預算不同，不能只拿降幅大小替最佳化器排名。

真的要讀損失曲線，還得看有限次 Newton–Schulz 迭代、長寬比例的縮放，以及動量跟當下梯度之間的差異。

## 不做奇異值分解也能近似

先除以 Frobenius 範數。在精確算術下，矩陣迭代 $X^+=aX+b(XX^\top)X+c(XX^\top)^2X$ 對各奇異方向分別作用。本例使用的純量映射為

$$
p(z)=3.4445z-4.775z^3+2.0315z^5.
$$

比較第一次與第五次。很小的奇異值起初約放大 3.44 倍。注意 $p(1)=0.701$，這組係數甚至沒有把一當成不動點。

## 把方向和尺度分開

圖中做五次迭代，略去捨入與正規化時的微小穩定項。結果仍是橢圓很正常。實際訓練還要選學習率。Liu 等人研究大模型的更新尺度與權重衰減。也要查看參數分組，嵌入、偏置和輸出頭經常另外使用 AdamW。

**換你試試**　若 s 為零，迭代能創造缺少的奇異方向嗎？

<details><summary>核對推導</summary>
<p>不能。每一項都含奇異值的正次方，零仍然是零。</p>
</details>

### 原文與延伸閱讀

[Keller Jordan · Muon: An optimizer for hidden layers in neural networks](https://kellerjordan.github.io/posts/muon/)

[Liu et al. · Muon is Scalable for LLM Training](https://arxiv.org/pdf/2502.16982)
