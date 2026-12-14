---
title: "三種壓縮，三種不同的損失"
date: 2026-06-26
permalink: /blog/leverage-scores-turboquant-scalable-linear-algebra-experiments/
tags:
  - research note
  - randomized algorithms
  - leverage scores
  - TurboQuant
---

我把槓桿分數和 TurboQuant 放進同一份簡報。後來想到一件更有意思的事。如果把它們畫在同一張誤差圖上，縱軸到底要寫什麼？

## 一列小到幾乎可以忽略

取三列 $(1,0),(1,0),(0,0.01)$。刪掉最後一列，矩陣的 Frobenius 範數平方只少了 0.0001。可是拿 $(0,1)$ 去乘，整個輸出都沒了。所以做抽樣時，要先問哪些方向必須保住。

## 向量還在，分數變了

現在把所有座標都留下，只降低儲存精度。查詢分數的誤差是查詢向量和殘差的內積。把查詢轉到和殘差垂直，誤差就消失了。換成 Hutch++，我又要看相同成本下跡估計的變異。這裡的 TurboQuant 來自論文閱讀，跡估計另有實驗紀錄。

## 把三種分母先寫在紙上

對列抽樣矩陣 $S$，我會先看所有 $Av\ne0$ 的方向裡，長度平方的最大相對變化。本例刪掉最後一列，垂直方向損失 100%。但整個矩陣元素平方和的損失比例只有 $0.0001/2.0001$，約 0.005%。兩個數字都來自同一次刪除。

向量量化後殘差是 $r$，接下來要問查詢怎麼挑。所有單位查詢裡，最大絕對誤差是 $\|r\|$。如果 $y$ 跟 $r$ 獨立，又在單位球面上均勻抽，由對稱性得到 $\mathbb E[yy^\top]=I/d$。於是

$$
\mathbb E (y^\top r)^2=\|r\|^2/d.
$$

真的在找最大內積時，查詢或候選項的選擇可能完全不同。換到跡估計，我又會把矩陣乘法的次數固定，重抽演算法裡的亂數來比較平方誤差。方向的平均、最壞的方向、演算法的隨機平均，這三個數字回答三個問題。縱軸旁邊還得寫清楚誰在抽樣。

**先猜一下**　只比壓縮率夠嗎？

<details><summary>看我的推理</summary>
<p>還要交代存的是什麼、查詢時容許哪些運算，以及能容忍哪一種誤差。說清楚之後，儲存量才有比較的基準。</p>
</details>

### 接著讀

[專案紀錄](/portfolio/randomized-sketching/) · [TurboQuant](/blog/turboquant-inner-product/) · [槓桿分數](/blog/leverage-score-row/) · [Hutch++](/portfolio/matrix-vector-trace-estimation/)
