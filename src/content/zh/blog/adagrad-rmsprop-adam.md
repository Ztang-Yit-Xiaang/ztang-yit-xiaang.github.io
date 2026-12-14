---
title: "Adam 記住了哪些梯度？"
description: "把一次突增的梯度交給 AdaGrad、RMSProp、Adam 與 AdamW，手算第一步的偏差修正。"
date: 2026-12-13
tags:
  - 最佳化器
---

## AdaGrad 累積所有歷史

重播一個座標的梯度 $(1,1,8,1,1,-1)$，選擇時間 $t$。圖上比較乘上學習率之前的帶符號方向。參數往相反方向移動。這組資料的分母始終非零，為方便手算先設 $\epsilon=0$。

$$
G_t=\sum_{i=1}^t g_i^2,\qquad u_t=g_t/\sqrt{G_t}.
$$

第四步的分母是 $\sqrt{67}$。一次罕見的大梯度會永久增加累積量。對角 AdaGrad 因此讓不同座標擁有不同的步伐。

## RMSProp 逐漸忘記舊的平方

從零開始，把總和換成 $v_t=0.9v_{t-1}+0.1g_t^2$。RMSProp 使用 $g_t/\sqrt{v_t}$。第三步的尖峰貢獻 $6.4$，下一步只剩 $5.76$，影響以等比級數衰減。未修正的移動平均起初很小，單位梯度也可能給出大於一的方向。

## Adam 估計兩個動差

再計算 $m_t=0.9m_{t-1}+0.1g_t$。為了單獨看出差異，這裡兩個衰減率都用 0.9。Adam 論文常用的二階動差衰減率是 0.999。

$$
\hat m_t=\frac{m_t}{1-0.9^t},\quad
\hat v_t=\frac{v_t}{1-0.9^t},\quad
u_t=\frac{\hat m_t}{\sqrt{\hat v_t}}.
$$

第一步 $m_1=v_1=0.1$，修正後方向為一。分母使用原始二階動差，其中包含均值的平方。第六步，平均方向甚至可能與最新梯度異號。

### 偏差修正到底修了什麼？

把從零開始的遞迴展開。如果每一步的 $g_i$ 都有相同平均 $\mu$，由期望的線性性質得到

$$
\mathbb E m_t=(1-\beta)\mu
\sum_{j=0}^{t-1}\beta^j=(1-\beta^t)\mu.
$$

除掉這個因子，修的是在這個假設下從零初始化造成的縮小。梯度分布如果已經改變，歷史平均還是會慢半拍。尤其要小心，比值的期望和期望的比值通常不同。

拿極端一點的第一步試試。令 $g$ 有 0.2 的機率是 9，其餘時間是 −1。平均梯度是 +1。取 $\epsilon=0$，Adam 第一步修正後的方向卻是 $g/|g|$，期望為 −0.6。動差修正的算式都對，最後方向的符號還是可能出乎意料。

## 把權重衰減移到動差之外

AdamW 使用 $\theta^+=(1-\eta\lambda)\theta-\eta u_t$。如果先把 $\lambda\theta$ 加進梯度，兩個動差的歷史都會改變。圖中每個時間點都固定 $\theta=2$、$\lambda=0.1$ 做**單步比較**，方向多出 0.2。這裡固定梯度重播，實際訓練的梯度會隨參數改變。

寫程式時要把穩定分母的小常數補回去，並確認它在根號內還是外。

### 不訓練網路，也能辨認是哪一種衰減

取正參數 $\theta=2$，資料梯度為零，動差從零開始，$\lambda=0.1$、$\eta=0.01$，再加一個很小的正 $\epsilon$。把 L2 懲罰併入梯度，Adam 收到的是 0.2。第一步修正後的二階動差開根號也是 0.2，參數約移動 0.01。AdamW 則讓兩個動差都停在零，參數剛好移動 $0.01\times0.1\times2=0.002$。

再把 $\theta$ 換成 20。前者仍然約移動 0.01，分離衰減現在移動 0.02。這是一個讀訓練程式時可以直接重做的測試。記得讓梯度張量真的存在、內容為零。沒有梯度的參數有可能被整個跳過。

**換你試試**　第六步哪些方向為負？

<details><summary>核對推導</summary>
<p>AdaGrad 與 RMSProp 跟隨最新符號。Adam 的一階動差仍為正，方向也為正。</p>
</details>

### 原文與延伸閱讀

[Duchi, Hazan & Singer · Adaptive Subgradient Methods for Online Learning and Stochastic Optimization](https://jmlr.org/papers/v12/duchi11a.html)

[Hinton, Srivastava & Swersky · Lecture 6e · rmsprop: Divide the gradient by a running average of its recent magnitude](https://www.cs.toronto.edu/~tijmen/csc321/slides/lecture_slides_lec6.pdf#page=26)

[Kingma & Ba · Adam: A Method for Stochastic Optimization](https://arxiv.org/pdf/1412.6980)

[Loshchilov & Hutter · Decoupled Weight Decay Regularization](https://arxiv.org/pdf/1711.05101)
