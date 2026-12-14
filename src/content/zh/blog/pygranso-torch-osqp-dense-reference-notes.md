---
title: "這道二次規劃究竟是哪個後端解的？"
date: 2026-06-26
permalink: /blog/pygranso-torch-osqp-dense-reference-notes/
tags:
  - research note
  - PyGRANSO
  - OSQP
  - optimization
---

開頭看到 CUDA 張量，最後拿回來也是 CUDA 張量。我就能說中間每一個線性系統都在 GPU 上解了嗎？光是把結果搬回來也可以得到同樣的現象。

## 先找出交界在哪裡

這條 PyGRANSO 路徑先用自動微分求出目標和限制的梯度。拿這些數組成二次規劃，再交給稠密 Torch OSQP 介面求解。這裡沒有穿過整個 QP 求解過程做反向傳播。

## 要求走哪條路，實際走哪條路

在參考分支裡，builtin 要求 CPU OSQP，torch 要求稠密參考實作，auto 在條件不合時可能明確退回其他路徑。我會一起記錄要求、實際後端、裝置、精度和退回原因。光是稠密儲存就隨維度平方成長，小問題跑得動還回答不了稀疏問題的規模上限。

## 一次很快的呼叫，背後省掉了什麼？

假設一個一萬階的稠密系統用 float64。光係數矩陣就有 $10^8$ 個元素，約八億位元組。若另外存一份一樣大的分解陣列，還沒算工作空間，用量就翻倍。只換右端項時可能重用分解。但如果懲罰係數進了矩陣，改動它，即使尺寸完全沒變，原來的分解也可能失效。

我會比較兩小串輸入。第一串只換右端項，第二串換掉一個對角元素。數清楚做了幾次分解、幾次求解，再把每次答案代回當次真正要解的系統。漏了最後一步，重用過期的分解也可以快得很漂亮。

量 GPU 時間，我會拆開建構、傳輸、求解和取回結果，量牆鐘時間時在兩端同步。另外仍然保留一次端到端計時。這是我會採用的量測方法。從記憶體的算術本身，還看不出任何一張卡的實際加速比。

**先猜一下**　系統維度加倍，稠密方陣的儲存量呢？

<details><summary>看我的推理</summary>
<p>精度相同時，元素數變成四倍。實際求解往往還得另外存分解結果和工作空間。</p>
</details>

### 接著讀

[專案紀錄](/portfolio/osqp-method-in-torch/) · [數值驗證](/blog/solver-validation-and-release-readiness/) · [參考分支](https://github.com/Ztang-Yit-Xiaang/PyGRANSO/tree/feature/torch-osqp-dense-reference)
