---
title: "兩個求解器算得一樣，就算解對了嗎？"
date: 2026-09-29
tags:
  - research notes
---

假設兩個求解器都說，在 $x\ge1$ 下最小化 $x^2$，答案是 0.99。兩個答案一減是零。拿下界減去答案，卻得到 0.01。測試到底要看哪個數？

## 寫兩個檢查

我兩個都要。第一個問移植後和參考實作是否一致。第二個把答案放回原問題檢查限制。假設例子裡允許的誤差是 0.001，兩個答案都不合格。這組數字是為了手算設計的。

## Torch-OSQP 的紀錄要留什麼

我把輸入、實際後端、狀態、殘差和 polishing 選項放在一起看。較早的稠密版本審查，在明確開啟 polishing 時，仍留有一項 float64 數值驗收問題。那是當時的範圍，後續範圍見專案頁和 PR #65。單靠兩個程式輸出相同，還做不了發布決定。

## 可行了，還可能錯在哪裡？

同一題改交 $x=1.1$。這回可行性過了。把限制寫成 $1-x\le0$，引入非負乘子 $\lambda$。拉格朗日函數是 $x^2+\lambda(1-x)$。再看兩項條件。

$$
2x-\lambda=0,\qquad\lambda(1-x)=0.
$$

平穩性要求 $\lambda=2.2$，限制有餘裕又要求 $\lambda=0$。沒有一個乘子能同時通過。換成 $x=1$、$\lambda=2$，兩項都過，配合凸性便能證明這是最小值。

現在手上就有三個可以心算的測試。0.99 在前面的容許誤差下應該報不可行。1.1 應該被最優性檢查攔下。1 配上正確對偶值，兩關都該過。單看狀態字串，分不出檢查器寫錯和真的解對。這是我設計檢查的例子，專案實際驗收仍要另外看紀錄。

**先猜一下**　兩個不同答案，有可能都最優嗎？

<details><summary>看我的推理</summary>
<p>可以。在區間 [0, 1] 上最小化常數，任何可行點都可以。先看可行性、目標值和最優條件，再決定是否要求座標一致。</p>
</details>

### 接著讀

[專案紀錄](/portfolio/osqp-method-in-torch/) · [PyGRANSO](https://github.com/Ztang-Yit-Xiaang/PyGRANSO) · [PR #65](https://github.com/sun-umn/PyGRANSO/pull/65) · [參考分支](https://github.com/Ztang-Yit-Xiaang/PyGRANSO/tree/feature/torch-osqp-dense-reference)
