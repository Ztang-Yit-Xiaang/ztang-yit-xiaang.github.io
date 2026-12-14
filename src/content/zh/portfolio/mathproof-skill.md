---
title: "MathProof Skill：證明審查"
date: 2026-10-29
---

## 接受結論之前，先檢查推論
流暢的證明可能隱藏一個缺乏支持的步驟。MathProof Skill 要求列出假設、編號重要依賴，停在第一個失敗的推論，並先找最小反例，再討論修補。

## 我的工作
我建立並維護技能規範、完整審查範例、評估案例與 Lean 檢查流程。公開專案區分非形式判斷與機器驗證的命題，並明確標示部分涵蓋或尚未驗證。形式化檢查也必須比對原始命題；證明另一個命題並不能驗證原本的主張。

## 專案中的一個範例
「導數為正代表函數值為正」對 `f(x)=x` 不成立：在 `x=-1`，導數為正而函數值為負。嵌入的原始專案網站提供完整範例。瀏覽它不會呼叫代理或執行 Lean。儲存庫提供形式化範例與檢查方式；本次作品集更新未重新執行完整驗證套件。

## 一個假設需要付出什麼代價？

以「導數為正，所以函數值為正」為例，平移直線就能推翻結論。補上起點的條件後，還要說清楚定義域，以及新條件有沒有預先假定結論。先做[反例練習](/blog/positive-slope-negative-value/)，再用[奇數平方](/blog/why-odd-squares-stay-odd/)練習改寫命題。

十二月合併的[假設審查](https://github.com/Ztang-Yit-Xiaang/mathproof-skill/pull/36)從七個面向記錄檢查結果。[符號表](https://github.com/Ztang-Yit-Xiaang/mathproof-skill/pull/37)可以記下定義、定義域與作用範圍，幫助辨認同名符號的遮蔽。[反例證書](https://github.com/Ztang-Yit-Xiaang/mathproof-skill/pull/33)另行記錄可核對的反駁。這些圖解是手算練習，正式驗證仍須檢查對應的形式命題。

[GitHub ↗](https://github.com/Ztang-Yit-Xiaang/mathproof-skill)
