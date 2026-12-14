---
title: "碰撞與梯度下降"
date: 2026-11-23
---

## 動量把我們帶上坡時，該留下什麼？

沿著彎曲的谷底前進時，動量可能把迭代點直接推上對面的坡。在 EE 5239 的課程研究裡，我想知道有多少速度值得留下。重啟會清空速度；反射只翻轉垂直於等高線的分量，保留沿著等高線移動的分量。

上圖只取二次函數上的一次反射。虛線是原本的移動方向，紅點是反射後的落點。把步長先調到 1，再調到 1.5。出發方向相同，結果卻不一樣。[手算這個例子](/blog/momentum-reflection/)，可以求出下降效果剛好消失的距離。

## 什麼時候介入？

[主動介入方法](https://github.com/Ztang-Yit-Xiaang/Collision-Gradient-Descent/blob/main/src/collision_optim/active.py)會檢查試探方向是否明顯朝上坡，以及相對損失增幅是否超過門檻。預設要連續三次出現不利的試探，演算法才介入。比較[反射](https://github.com/Ztang-Yit-Xiaang/Collision-Gradient-Descent/blob/main/src/collision_optim/core.py)和重啟時，我給兩者相同的觸發條件，分開檢驗「何時介入」與「怎麼改變速度」。

## 如何公平比較？

試探與再次求值都有成本。因此除了損失，我也記錄求值次數與介入次數，避免只看迭代次數而低估計算量。[實驗紀錄](https://github.com/Ztang-Yit-Xiaang/Collision-Gradient-Descent/blob/main/docs/experiment_log.md)分開列出合成地形、接觸模型與小型模型基準。僅憑地形測試，還無法推論神經網路訓練也有優勢。

[閱讀課程報告（PDF）](https://github.com/Ztang-Yit-Xiaang/Collision-Gradient-Descent/blob/main/docs/ee5239_final_report.pdf) · [檢視原始碼](https://github.com/Ztang-Yit-Xiaang/Collision-Gradient-Descent)
