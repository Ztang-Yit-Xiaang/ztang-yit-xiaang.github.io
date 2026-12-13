---
title: "槓桿分數取樣與草圖"
date: 2026-09-29
---

## 問題
大型線性代數問題往往包含太多資料列，演算法無法負擔直接使用所有資料的成本。隨機化取樣希望建立較小的問題，同時保留取得有用答案所需的結構。

## 與 Swati Padmanabhan 合作的研究
我的獨立研究與研究工作結合理論閱讀及 Python 實作。目前的槓桿分數筆記本包含廣義槓桿分數、取樣與重新縮放、以 SVD 為基礎的取樣、重複減半與精煉取樣，以及資料載入與實驗程式。

實務問題是：近似誤差如何隨取樣預算與執行時間改變？理論工作協助辨認這些比較背後的假設，而不是將較快的筆記本視為普遍的演算法保證。

## 相關方向
CountSketch 與子空間嵌入也是較廣泛研究的一部分。Hutch++ 已發展為獨立的實作與實驗專案。TurboQuant 是相關文獻閱讀方向；本次檢視找到參考資料，但未確認有已完成的公開 TurboQuant 實作。

## 可取得的程式
[開啟槓桿分數筆記本](https://github.com/Ztang-Yit-Xiaang/Matrix-vector_queries_estimation/blob/main/notebooks/leverage_score_algorithms.ipynb)，比較四種取樣方法在葡萄酒品質、翼型自噪聲與加州房價資料集上的表現。

[自適應 Hutch++ 專案詳情](/portfolio/matrix-vector-trace-estimation/)
