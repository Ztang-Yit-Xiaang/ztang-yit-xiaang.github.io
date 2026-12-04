---
title: "用於 PyGRANSO 的 Torch-OSQP"
date: 2026-09-29
---

## 問題
PyGRANSO 用於求解受限、非光滑最佳化問題。其內部的二次規劃子問題，是研究成熟數值演算法如何轉化為張量軟體的合適切入點。轉寫不只要保留方程式，也必須保留求解器的行為。

## 我的實作與研究
在與 **Ju Sun** 合作的過程中，我開發並稽核了用於 OSQP 子問題的稠密 PyTorch 參考路徑。工作涵蓋 ADMM 更新、稠密 KKT 系統、分解重用、縮放、殘差、停止規則、自適應懲罰參數更新，以及與 PyGRANSO 的介面。

我將其行為與原始 C 實作比較，區分數學等價性，以及稀疏排序與矩陣分解造成的差異。保留的實作採用稠密張量與 LU 分解，並不主張與稀疏 QDLDL 有完全相同的浮點軌跡。

## 為甚麼工程細節重要
殘差縮放、失敗處理與解精修（polishing）中的細微決策，都可能改變求解器是否接受結果。這項專案明確定義這些契約，並在一般求解之外測試邊界情況。工程貢獻是一份可讀、且有證據可供檢視的實作。

## 目前結果與限制
本機完成稽核關閉了已定義的轉寫範圍，但 **explicit-polishing float64 數值驗收與更廣泛的發布準備仍未完成**。通過固定測試案例，並不能證明普遍的數值一致性或加速器效能提升。近期本機稽核也超出了較早的公開分支快照。

PyGRANSO 會先透過 autograd 計算目標函數與限制條件的梯度，再形成 QP。**OSQP 求解本身並不是可自動微分的層。**

[閱讀驗證筆記](/blog/solver-validation-and-release-readiness/)・[公開參考分支](https://github.com/Ztang-Yit-Xiaang/PyGRANSO/tree/feature/torch-osqp-dense-reference)

## 最終報告與研討會海報
為 2026 年秋季 UROP 線上研討會準備，內容為 2026 年 12 月的研究進度。

[閱讀 UROP 最終報告（PDF）](/files/torch-osqp/UROP_Final_Report.pdf)・[檢視海報（PDF）](/files/torch-osqp/Torch_OSQP_UROP_poster.pdf)・[影片講稿](/files/torch-osqp/Video_script.md)・[海報原始檔（LaTeX）](/files/torch-osqp/poster_columns.tex)
