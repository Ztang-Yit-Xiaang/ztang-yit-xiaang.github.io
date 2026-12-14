---
title: "證明裡兩個量詞一換，哪裡出錯？"
description: "讓我看完草圖再挑向量，一個二維例子就能找出缺口。"
date: 2026-10-22
tags:
  - tools
  - mathematical reasoning
---

怎樣才算草圖保留了長度？我先挑向量，你再抽隨機矩陣，我的向量通過了。現在把順序換一下。讓我先看你的矩陣，再挑向量，可以嗎？

## 我會圈起來的那一步

前一行證明對每個事先固定的向量，成功機率很高。下一行卻說，很有可能同一份草圖對所有向量都成功。字沒動幾個，實驗順序已經變了。

## 拿只有一列的矩陣試試

把這列寫成 $(a,b)$。只要不全是零，就能選 $x=(-b,a)$。內積是零，向量長度卻大於零。這也是我做 MathProof 時，先把固定量、隨機量、選擇前能看見什麼分別寫出來的原因。用 Lean 核對時，也要回頭看形式化的敘述究竟是哪一句。

## 什麼時候能從一個向量推到很多個？

先列好 $N$ 個向量，才抽 $S$。用 $E_i$ 表示第 $i$ 個向量沒有通過長度檢查。假設每個失敗機率都至多為 $\delta$。同一次抽樣只要有失敗，左邊算一次，右邊則是失敗幾項就算幾次。

$$
\Pr\!\left(\bigcup_i E_i\right)
\le\sum_i\Pr(E_i)\le N\delta.
$$

這裡完全不要求各項檢查獨立。事先固定 100 個向量，希望總失敗機率至多 0.01，每個向量有 0.0001 的上界就夠了。若每個只保證 0.01，整體上界就只剩 1，對同時成功沒提供有用的資訊。

換成整個子空間，不能這樣直接把無限多個方向加起來。一條路是挑有限多個代表方向，讓單位球面上的每一點都離某個代表夠近。接著還得控制線性映射在兩個鄰近方向之間能差多少。第二步也需要證明。我會特別去找論文裡補上這一步的位置。[槓桿分數的例子](/blog/leverage-score-row/) 剛好有一種只查兩條軸就夠的特殊結構。

**先猜一下**　這樣推翻了固定向量的保證嗎？

<details><summary>看我的推理</summary>
<p>沒有。這個反例依賴抽到的那一列。要推翻固定輸入的機率保證，得先固定輸入，再分析抽樣失敗機率。</p>
</details>

### 接著讀

[專案紀錄](/portfolio/mathproof-skill/) · [CountSketch](/blog/countsketch-collision/) · [mathproof-skill](https://github.com/Ztang-Yit-Xiaang/mathproof-skill) · [範例](https://github.com/Ztang-Yit-Xiaang/mathproof-skill/tree/main/examples) · [GitHub](https://github.com/Ztang-Yit-Xiaang?tab=repositories)
