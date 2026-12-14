---
title: "情境感知旅行行程最佳化"
date: 2026-09-29
---

## 問題
旅行計畫不只是一份排序後的景點清單。天氣變化、住宿選擇、駕駛限制與個人安排，都會影響哪些方案仍然可行。修復行程時，應保留旅客重視的內容，並說明改變了甚麼。

## 我的實作
這項專案結合 Python 規劃元件、最佳化、路線資料與互動地圖儀表板。目前架構會記錄父計畫、具型別的變更、明確歸屬的限制條件，以及路線選擇的支持證據。修復控制器逐步搜尋更廣泛的調整，獨立評估器則檢查候選行程。

應用端將這些元件連接至對話式規劃與可檢視的路線視圖。我關注的是讓每一項建議變更，都能從使用者意圖，經過限制條件，一路追溯到最終行程。

## 為甚麼獨立評估重要
規劃器自行回報成功並不足夠。路線覆蓋、可行性、效用單位、既有安排的保留，以及計畫衍生關係，都需要獨立檢查。失敗與未完成的嘗試也應保留在證據中。

## 把一站移到明天

假設第二天的博物館關門了，想把它挪到第三天。先建立草稿，同時檢查移出與移入兩天的路線、時間和過夜銜接。使用者看到預覽並接受後，行程才更新。公開版本支援[跨日移動](https://github.com/Ztang-Yit-Xiaang/context-aware-travel-itinerary-optimization/pull/4)，也能把[中文與複合修改](https://github.com/Ztang-Yit-Xiaang/context-aware-travel-itinerary-optimization/pull/5)放在同一次預覽中。

[保留原行程的混合整數規劃](https://github.com/Ztang-Yit-Xiaang/context-aware-travel-itinerary-optimization/pull/6)將保留既有安排納入修復。整趟行程的目標函數沒有納入數值化天氣風險。[介面更新](https://github.com/Ztang-Yit-Xiaang/context-aware-travel-itinerary-optimization/pull/7)會保留載入期間修改的偏好，並等地圖真正繪製後再顯示就緒。

## 如何閱讀展示

下方地圖是**封存範例**，可以用來看路線的呈現方式。即時功能與支援的操作請以公開原始碼庫為準。

- [開啟封存路線儀表板](/images/weather_dashboard/customer.html)
- [開啟輕量地圖](/images/lightweight_share_map.html)
- [檢視公開原始碼庫](https://github.com/Ztang-Yit-Xiaang/context-aware-travel-itinerary-optimization)

![封存旅行規劃儀表板，顯示路線選擇與地圖](/images/weather_dashboard_preview.png)
