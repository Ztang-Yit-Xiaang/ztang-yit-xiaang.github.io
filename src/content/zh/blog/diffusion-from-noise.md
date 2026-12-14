---
title: "DDPM 和 DDIM 怎麼把時間倒過來？"
description: "從一個高斯後驗推到兩種取樣器，再把離散加噪接到連續時間的機率流。"
date: 2026-12-13
tags:
  - 生成模型
---

## 讓乾淨的觀測逐步變髒

DDPM 選一串小變異數 $\beta_t$，再設 $\alpha_t=1-\beta_t$。每步把 $\sqrt{\alpha_t}x_{t-1}$ 加上變異數為 $\beta_t$ 的獨立高斯雜訊。兩個係數的平方和為一，因此標準常態輸入仍然是標準常態。

我以前會把一排越來越模糊的圖片畫出來，最後補一支箭頭，寫「倒過來」。把圖片換成一個數字就知道難在哪裡。現在告訴你結果是 0.707，裡面哪一段是乾淨資料，哪一段來自亂數產生器？

這裡 $t$ 從**乾淨資料往雜訊**數，滑桿顯示的是還剩幾成訊號功率。令標準高斯向量 $z_t$ 的每個座標平均為零、變異數為一。一步更新可以寫成

$$
x_t=\sqrt{\alpha_t}x_{t-1}+\sqrt{\beta_t}z_t.
$$

每走一步都抽新的雜訊。輸入若是標準常態，平均仍是零，變異數變成 $\alpha_t+\beta_t=1$。但拿一般資料進來，分布會改變。走得夠久，如果所有 $\alpha_t$ 的乘積已經很小，起始點的影響就很小。倒過來生成時，這給了我們一個很容易抽樣的出發分布。

## 直接跳到指定雜訊程度

反覆代入後，訊號係數是 $\sqrt{\bar\alpha_t}$，其中 $\bar\alpha_t=\prod_{i=1}^t\alpha_i$。獨立高斯雜訊能透過相加變異數合併成一項。

$$
x_t=\sqrt{\bar\alpha_t}x_0+\sqrt{1-\bar\alpha_t}\epsilon.
$$

滑桿控制保留的訊號功率，往左拉才是增加雜訊。固定 $x_0=2$、$\epsilon=-1$。當功率為一半，兩項約是 1.414 和 −0.707。各個畫面共用同一次雜訊，方便比較不同時間的邊際分布，沒有模擬整條馬可夫鏈。

### 訓練時為什麼能跳步？

試試 $\alpha_1=0.8$、$\alpha_2=0.5$。代入兩次後，訊號係數是 $\sqrt{0.4}$。第一份雜訊走到今天已經縮小，第二份才剛加進來。兩者的變異數是 $0.5(0.2)$ 和 $0.5$，合起來剛好是缺掉的 $0.6$。

一般來說，若昨天的變異數是 $1-\bar\alpha_{t-1}$，今天就是 $\alpha_t(1-\bar\alpha_{t-1})+\beta_t=1-\bar\alpha_t$。獨立高斯變數的線性組合仍是高斯，這就用歸納法證明了邊際分布公式。訓練時能隨機挑一個程度、抽一次雜訊直接跳過去。相鄰時刻的樣本仍然有關聯。

### 如果知道原圖，前一刻應該長什麼樣？

令 $A=\bar\alpha_{t-1}$，取 $t>1$，把未知的前一刻記成 $y$。用貝氏公式，把給定 $x_0$ 時 $y$ 的密度，乘上從 $y$ 走到 $x_t$ 的條件密度。取負對數再乘二，丟掉跟 $y$ 無關的常數，剩下

$$
\frac{\|y-\sqrt A x_0\|^2}{1-A}
+\frac{\|x_t-\sqrt{\alpha_t}y\|^2}{\beta_t}.
$$

配方後是一個高斯分布。$\|y\|^2$ 前面的係數是精度，也就是每個座標變異數的倒數。把一次項的係數除以精度的負兩倍，就找到了中心。

$$
\begin{aligned}
\tilde\beta_t^{-1}&=\frac1{1-A}+\frac{\alpha_t}{\beta_t},\\
\tilde\mu_t&=\tilde\beta_t\left(
\frac{\sqrt A x_0}{1-A}+
\frac{\sqrt{\alpha_t}x_t}{\beta_t}\right).
\end{aligned}
$$

兩邊都在拉這個答案，越精確的觀測權重越大。訓練時能算這個後驗。真正要生成時，式子裡缺的 $x_0$ 恰好就是我們想生出來的東西。

## 學習加進去的東西

Ho 等人隨機抽時間與雜訊，使用簡化目標 $\mathbb E\|\epsilon-\epsilon_\theta(x_t,t)\|^2$。最小平方預測的是給定觀測下雜訊的條件均值，一般無法唯一還原當初的隨機樣本。

若本例預測為 $-0.8$，平方誤差是 0.04。推回乾淨樣本的估計為

$$
\hat x_0=\frac{x_t-\sqrt{1-\bar\alpha_t}\,\epsilon_\theta}{\sqrt{\bar\alpha_t}}.
$$

### 預測雜訊，怎麼就能往回走？

把 $\hat x_0$ 放回上一節的後驗平均，用 $1-\bar\alpha_t=1-A\alpha_t$ 合併 $x_t$ 的項。它前面的係數會化成 $1/\sqrt{\alpha_t}$。雜訊前面則留下一個負號。這正是 [Ho 等人的式 11](https://arxiv.org/pdf/2006.11239#page=4)。

$$
\mu_\theta=\frac1{\sqrt{\alpha_t}}
\left(x_t-\frac{\beta_t\epsilon_\theta}
{\sqrt{1-\bar\alpha_t}}\right).
$$

若反向變異數固定為 $\sigma_t^2$，兩個高斯分布的 KL 散度裡，跟這個平均有關的部分就是 $\|\tilde\mu_t-\mu_\theta\|^2/(2\sigma_t^2)$。兩個平均相減，$x_t$ 的項消掉了。剩下的雜訊平方誤差前面，還乘著一個權重

$$
w_t=\frac{\beta_t^2}
{2\sigma_t^2\alpha_t(1-\bar\alpha_t)}.
$$

這裡只拆了中間一步，完整變分界還要算兩端。簡化損失把隨時間變動的權重拿掉。同一個容量有限的網路得兼顧所有時刻，這會改變訓練時優先修正哪些錯誤。至於為什麼會出現 KL 散度，可以接著讀 [VAE 那一篇](/blog/vae-and-the-elbo/)。

### 同一筆樣本，換個標籤

記 $a=\sqrt{\bar\alpha_t}$、$b=\sqrt{1-\bar\alpha_t}$。再取 $v=a\epsilon-bx_0$。把 $(a,b)$ 和 $(-b,a)$ 排成兩列，就是一個正交矩陣。反矩陣直接取轉置，於是

$$
x_0=ax_t-bv,\qquad\epsilon=bx_t+av.
$$

這就是 [Progressive Distillation for Fast Sampling of Diffusion Models](https://arxiv.org/pdf/2202.00512) 裡的 $v$ 參數化。還原乾淨資料時不必除以很小的 $a$。如果 $a=\cos\phi,b=\sin\phi$，它剛好是對角度求的導數。直線流用的是另一個時鐘，速度的單位也跟著變。

## 追蹤誤差如何回到資料

誤差大小是 $0.2\sqrt{(1-\bar\alpha_t)/\bar\alpha_t}$。訊號越弱，直接反推越脆弱。DDPM 取樣從近似高斯雜訊開始，用網路設定逐步反向轉移的均值，除了最後一步外還會加入排程指定的雜訊。

U-Net 與擴散 Transformer 都能擔任預測器。DiT 將帶噪潛在表示切成小塊，對嵌入運用注意力，並用時間調節運算。網路架構和加噪過程可以分開選。

### 同一個預測，能給 DDPM 和 DDIM 共用嗎？

挑一個更早、更乾淨的時刻 $j<t$。寫 $a_j=\sqrt{\bar\alpha_j}$、$b_j=\sqrt{1-\bar\alpha_j}$。[Song、Meng 與 Ermon 的 DDIM 更新式 12](https://arxiv.org/pdf/2010.02502#page=5) 把雜訊額度分成兩份，一份沿預測的方向走，另一份用新抽的獨立雜訊 $z$。

$$
x_j=a_j\hat x_0+\sqrt{b_j^2-\sigma^2}\,\hat\epsilon+\sigma z.
$$

取 $\sigma=0$，初始雜訊相同，網路又是確定性的，整條路就相同。若只退一步，$j=t-1$，取 $\sigma^2=\tilde\beta_t$，就回到 DDPM 使用後驗變異數的版本。跳過幾個時間點可以少跑幾次網路。預測有誤差時，時間格子變粗，生成結果也可能跟著變。

### 確定性的路徑，怎麼重現隨機過程的分布？

把加噪時鐘換成連續時間，寫 $dX=f(X,t)dt+g(t)dW$，其中雜訊尺度 $g$ 只跟時間有關。在很短的 $dt$ 裡，每個座標的隨機增量有變異數 $g^2dt$。DDPM 取連續極限得到保變異數的 VP 過程，$f=-\beta(t)x/2$，$g^2=\beta(t)$。另一族 VE 過程則讓漂移為零，直接把雜訊變異數越加越大。

把密度記成 $p$，分數記成 $s=\nabla\log p$。在光滑條件下，密度方程裡描述擴散的項是 $g^2\Delta p/2$。用 $\nabla p=ps$，這一項也等於向量場 $g^2ps/2$ 的散度。散度衡量一小塊區域淨流出去多少。把兩股流量合在一起，得到

$$
\partial_t p=-\nabla\cdot[p(f-g^2s/2)].
$$

這一行可以讀成速度為 $f-g^2s/2$ 的確定性搬運。若走反向隨機微分方程，時鐘倒著跑，漂移寫成 $f-g^2s$，還要保留隨機雜訊。分數精確、起始分布正確，且滿足相應正則條件時，每個時刻看到的分布一致。單顆粒子一路怎麼走，卻可以很不一樣。電腦切成有限步以後，還會多一層數值誤差。

[Song 等 · Score-Based Generative Modeling through Stochastic Differential Equations，第 4.3 節](https://arxiv.org/pdf/2011.13456#page=7) · [在同一點試兩支箭頭](/blog/diffusion-and-flow-matching/) · [Lilian Weng · What are Diffusion Models?](https://lilianweng.github.io/posts/2021-07-11-diffusion-models/)

**換你試試**　保留功率為 0.2 時，估計差多遠？

<details><summary>核對推導</summary>
<p>雜訊誤差放大兩倍。估計是 1.6，絕對誤差為 0.4。</p>
</details>

### 原文與延伸閱讀

[Ho, Jain & Abbeel · Denoising Diffusion Probabilistic Models](https://arxiv.org/pdf/2006.11239) · [MIT 6.S184 · An Introduction to Flow Matching and Diffusion Models](https://diffusion.csail.mit.edu/docs/lecture-notes.pdf) · [Peebles & Xie · Scalable Diffusion Models with Transformers](https://arxiv.org/pdf/2212.09748)
