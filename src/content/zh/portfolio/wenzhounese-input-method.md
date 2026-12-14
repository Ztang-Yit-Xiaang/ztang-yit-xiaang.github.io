---
title: "溫州話輸入法與語言科技"
collection: portfolio
permalink: /portfolio/wenzhounese-input-method
date: 2025-01-01
---

## 聽得懂，怎麼打出來？

知道一個字怎麼唸，還要知道鍵盤上怎麼拼。在[瑞安話拼寫指南](https://github.com/Ztang-Yit-Xiaang/Ruianese_Typing_Method#pinyin-policy)裡，國際音標 `o` 寫成 `o`，而 `ɔ` 寫成 `oe`。輸入法保留了兩個音的差別，聲調可以用 1 到 8 的數字標記。下面可以試打「人」字。

## 詞條怎麼來？

[國際音標辨識流程](https://github.com/Ztang-Yit-Xiaang/Ruianese_Typing_Method/pull/2)把「原書上印了什麼」和「在鍵盤上如何拼寫」分開。校訂時先確認聲母、韻母和聲調，再由這層標記產生 Rime 欄位。日後調整拼寫規則，仍能保留原始讀音紀錄。

[溫州話擴充](https://github.com/Ztang-Yit-Xiaang/rime-wenzhounese-ruian-extension)建立在原有的溫州話 Rime 專案上，支援模糊音、發音反查，以及繁簡字形切換。

## 試用已實作的輸入法

[開啟瀏覽器試打與安裝指南](https://ztang-yit-xiaang.github.io/Ruianese_Typing_Method/)。公開專案提供 Rime 方案，支援省略聲調輸入；在瀏覽器試打中，輸入 `ssang` 會列出「人」。

![實際瑞安話試打畫面：ssang 的候選字包含「人」](/images/ruianese-typing-demo.png)

這是實際專案網站的截圖，並非概念介面。
