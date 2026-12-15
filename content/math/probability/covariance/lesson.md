---
id: math.probability.covariance
title: |
  协方差与相关系数
goal: |
  会计算协方差和相关系数，并求随机变量之和的方差。
prerequisites: [math.probability.joint-distributions, math.probability.linearity-of-expectation]
minutes: 57
summary: |
  都有方差时，$\Var(X+Y)=\Var(X)+\Var(Y)+2\Cov(X,Y)$，且$|\rho|\le1$。
status: reviewed
---

## 这一节要回答的问题

设两只股票一年的收益率平均都是$8\%$，:term[标准差]{id="math.probability.standard-deviation"}（standard deviation）都是$20\%$，这里的数都是假设的。把钱分成两半，各买一只，平均的收益率仍是$8\%$。用标准差来量风险，它还是$20\%$吗？

两只股票常常同涨同跌，或者常常此涨彼跌，结果差多少？只知道各自的:term[方差]{id="math.probability.variance"}（variance），还缺什么？

## 讲解

### 两个随机变量的函数的期望

两只股票的收益率记作$X$、$Y$。要看是不是同涨同跌，就看偏差之积$(X-\mu_X)(Y-\mu_Y)$，其中$\mu_X$、$\mu_Y$是两者的:term[期望]{id="math.probability.expectation"}（expectation）。同时偏高或同时偏低，它是正的，一高一低就是负的。它同时依赖$X$、$Y$，期望怎样求？

::anchor{id="thm-function-expectation-2d"}
**定理 1**　设$X$、$Y$是同一个:term[样本空间]{id="math.probability.sample-space"}（sample space）上的随机变量（random variable），$g(X,Y)$在每个:term[样本点]{id="math.probability.sample-point"}（sample point）$\omega$处取$g\bigl(X(\omega),Y(\omega)\bigr)$。(1) 设$X$、$Y$都是:term[离散型随机变量]{id="math.probability.discrete-random-variable"}（discrete random variable），:term[联合分布列]{id="math.probability.joint-probability-mass-function"}（joint probability mass function）是$p_{jk}$，$g$在每个$(x_j,y_k)$处都有定义。两者的取值都只有有限个，或者$\sum_{j,k}|g(x_j,y_k)|p_{jk}$收敛时，$\E\bigl(g(X,Y)\bigr)=\sum_{j,k}g(x_j,y_k)p_{jk}$；级数发散时，$g(X,Y)$没有期望。

::anchor{id="thm-function-expectation-density"}
**定理 1 (2)**　设$X$、$Y$有:term[联合密度]{id="math.probability.joint-density"}（joint probability density）$f$，$g$在每个有界区域上有界，除有限条曲线外连续，这些曲线和联合密度的约定里的一样。$|g|f$在整个平面上的积分（照[联合分布与边缘分布](lesson:math.probability.joint-distributions)，用越来越大的矩形去截再取极限）收敛时，$\E\bigl(g(X,Y)\bigr)=\iint g(x,y)f(x,y)\,\dd A$；发散时，$g(X,Y)$没有期望。

读法：不必先求$g(X,Y)$的分布。离散型时，把各格的$g$值按这一格的概率（probability）加权相加。有联合密度时，把求和换成二重积分（double integral）。

:::proof
**证明思路**：(1) 和[$\E\bigl(g(X)\bigr)=\sum_kg(x_k)p_k$那条定理](lesson:math.probability.expectation#thm-function-expectation)的证明一样，按$g(X,Y)$的取值把各格分组。:term[期望的线性性]{id="math.probability.linearity-of-expectation"}（linearity of expectation）的证明，对$g(x,y)=x+y$做过这一步。(2) 这里不证，连这时$g(X,Y)$是随机变量也不证。
:::

有联合密度时，$g(X,Y)$可能既不是离散型、也不是:term[连续型]{id="math.probability.continuous-random-variable"}（continuous random variable）。这时就用 (2) 的积分作它的期望，和[一个随机变量时](lesson:math.probability.continuous-distributions#def-continuous-expectation)一样。以后$X$、$Y$的函数的期望和:term[方差]{id="math.probability.variance"}，都照定理 1 用联合分布列或联合密度来求。

一个离散型、一个连续型的一对，这一节不讲。两个连续型却没有联合密度的，如$Y=X$（见[联合分布与边缘分布](lesson:math.probability.joint-distributions)第 8 题），也不讲。下面的定义和定理，只对定理 1 的两种情形说。

### 和的期望与乘积的期望

:term[期望的线性性]{id="math.probability.linearity-of-expectation"}在那一节只对:term[离散型]{id="math.probability.discrete-random-variable"}证明，有:term[联合密度]{id="math.probability.joint-density"}的情形由定理 1 推得出来。

::anchor{id="thm-linearity-density"}
**定理 2**　设$X$、$Y$都是离散型随机变量，或者有联合密度。设$g_1(X,Y)$、$g_2(X,Y)$都有:term[期望]{id="math.probability.expectation"}，有联合密度时$g_1$、$g_2$都合定理 1 (2) 的条件，$a$、$b$是常数。则${ag_1(X,Y)+bg_2(X,Y)}$也有期望，并且它等于$a\E\bigl(g_1(X,Y)\bigr)+b\E\bigl(g_2(X,Y)\bigr)$。特别地，$X$、$Y$都有期望时，$\E(aX+bY)=a\E(X)+b\E(Y)$。

读法：有联合密度时，和的期望照样等于期望的和，也不要求两者:term[相互独立]{id="math.probability.independent-random-variables"}（independent）。

:::proof
**证明思路**：离散型时，$g_1(X,Y)$、$g_2(X,Y)$都是离散型随机变量，这就是期望的线性性。有联合密度$f$时，由定理 1，有期望就是$|g|f$的积分收敛，两个函数都这样。

$ag_1+bg_2$也合定理 1 (2) 的条件，在每个矩形上${|ag_1+bg_2|f\le|a||g_1|f+|b||g_2|f}$。左边的积分随矩形变大而增大，又有界，所以收敛，${ag_1(X,Y)+bg_2(X,Y)}$有期望。和一元时一样，绝对收敛（absolutely convergent）时可以去掉绝对值，逐项取极限。

最后取$g_1(x,y)=x$、$g_2(x,y)=y$。$X$本身是这两个随机变量的函数，又有期望。由定理 1，$|x|f$的积分收敛，$\E(X)=\iint xf\,\dd A$，$Y$也一样。
:::

::anchor{id="thm-independent-product"}
**定理 3**　设$X$、$Y$相互独立，都是离散型，或者都是:term[连续型]{id="math.probability.continuous-random-variable"}、密度合[判定独立的那条定理](lesson:math.probability.joint-distributions#thm-independence-criteria)里 (2)(3) 的约定。设$g(X)$、$h(Y)$都有期望，连续型时$g$、$h$都在每个有限区间上有界、除有限个点外连续。则$g(X)h(Y)$也有期望，并且$\E\bigl(g(X)h(Y)\bigr)=\E\bigl(g(X)\bigr)\E\bigl(h(Y)\bigr)$。特别地，独立的$X$、$Y$都有期望时，$\E(XY)=\E(X)\E(Y)$。

:::proof
**证明思路**：离散型时，由判定独立的那条定理的 (1)，$p_{jk}={P(X=x_j)}\,{P(Y=y_k)}$。级数$\sum_{j,k}|g(x_j)h(y_k)|p_{jk}$按$j$分组，是两个收敛的、各项不取负值的级数之积，所以收敛。去掉绝对值同样分组，就得到两个期望之积。

连续型时，由那条定理的 (3)，$f_X(x)f_Y(y)$是联合密度。在矩形上由富比尼定理（Fubini's theorem），积分拆成两个一元积分之积。矩形越来越大时取极限，先对绝对值、再去掉绝对值，即得。
:::

白话：独立时，乘积的期望拆得开。[期望的线性性](lesson:math.probability.linearity-of-expectation)那一节有个例子：$X$等可能地取$\pm1$，$Y=X$。这时$\E(XY)=1$，而$\E(X)\E(Y)=0$，乘积拆不开：定理 3 的独立这个条件不能随便去掉。

### 协方差

回到开头的股票，要求的是偏差之积的:term[期望]{id="math.probability.expectation"}。

::anchor{id="def-covariance"}
设$X$、$Y$都是:term[离散型随机变量]{id="math.probability.discrete-random-variable"}，或者有:term[联合密度]{id="math.probability.joint-density"}，并且都有:term[方差]{id="math.probability.variance"}。记$\mu_X=\E(X)$、$\mu_Y=\E(Y)$，$\Cov(X,Y)=\E\bigl((X-\mu_X)(Y-\mu_Y)\bigr)$叫作$X$、$Y$的:term[协方差]{id="math.probability.covariance"}（covariance）。

这个期望一定存在。由$|ab|\le\frac{a^2+b^2}2$（即$(|a|-|b|)^2\ge0$），偏差之积的绝对值不超过两个偏差的平方的平均。后者的期望是两个方差的平均，照定理 1 比一比，前者的级数或积分也收敛。级数用比较判别法（comparison test），积分照定理 2 的证明在矩形上比。

同样的道理，由$|xy|\le\frac{x^2+y^2}2$，$XY$也有期望。由$(x+y)^2\le2x^2+2y^2$，$(X+Y)^2$也有。

为什么这样定义：偏差同号时乘积为正，异号时为负。平均下来正的占上风，$X$、$Y$就偏向同涨同跌。负的占上风，就偏向此涨彼跌。用乘积，是因为它能展开、能逐项求期望，和方差用平方是一个道理。

边界情况：$Y=X$时，偏差之积就是$(X-\mu_X)^2$，所以${\Cov(X,X)=\Var(X)}$，方差是协方差的特例。

约定：$X$、$Y$这一对的两个函数（比如$aX+b$与$cY+d$）的协方差，也照定理 1 来求。$X$是:term[连续型]{id="math.probability.continuous-random-variable"}时，$X$与$2X+1$这样的两个函数没有联合密度。它们的协方差照一个随机变量的函数的期望来求，$\Cov(X,X)$也就是$\Var(X)$。两种算法都能用时结果相同，这里不证。

::anchor{id="thm-covariance-formula"}
**定理 4**　设$X$、$Y$都是离散型，或者有联合密度，都有方差。(1) $XY$有期望，并且$\Cov(X,Y)=\E(XY)-\E(X)\E(Y)$。(2) $a$、$b$、$c$、$d$是常数时，$\Cov(aX+b,\ cY+d)=ac\Cov(X,Y)$。(3) $X$、$Y$:term[独立]{id="math.probability.independent-random-variables"}，又合定理 3 的条件时，$\Cov(X,Y)=0$。

:::proof
**证明**：(1) 协方差的定义后面说过，$XY$有期望。把$(X-\mu_X)(Y-\mu_Y)$展开成$XY-\mu_YX-\mu_XY+\mu_X\mu_Y$，由定理 2 逐项求期望，得$\E(XY)-\mu_X\mu_Y$。

(2) $aX+b$的期望是$a\mu_X+b$，偏差是$a(X-\mu_X)$。$cY+d$的偏差同样是$c(Y-\mu_Y)$，两个偏差之积提出$ac$。(3) 由定理 3，$\E(XY)=\E(X)\E(Y)$，代进 (1)。
:::

读法：(1) 说协方差是乘积的期望减去期望的乘积，和$\Var(X)=\E(X^2)-[\E(X)]^2$一个样子。(2) 说平移不改变协方差，伸缩把倍数乘上去。

::anchor{id="def-uncorrelated"}
设$X$、$Y$都是离散型，或者有联合密度，都有方差。$\Cov(X,Y)=0$时，说$X$与$Y$:term[不相关]{id="math.probability.uncorrelated"}（uncorrelated）。

为什么起这个名字：协方差是$0$，偏差之积正负相抵，看不出偏向同涨同跌还是此涨彼跌。合定理 3 的条件时，独立的一定不相关（定理 4 的 (3)）。

边界情况：反过来不对。设$X$等可能地取$-1,0,1$，$Y=X^2$。$\E(X)=0$，$\E(XY)=\E(X^3)=0$，所以$\Cov(X,Y)=0$，两者不相关。可${P(X=0,\ Y=0)}=\frac13$，而${P(X=0)}\,{P(Y=0)}=\frac19$，由判定独立的那条定理的 (1)，两者不独立。

其实$Y$完全由$X$决定。$Y$的期望是$\frac23$。$X=0$时偏差之积为零，$X=\pm1$时一负一正，正好抵消。

### 和的方差

::anchor{id="thm-variance-of-sum"}
**定理 5**　(1) 设$X$、$Y$都是:term[离散型随机变量]{id="math.probability.discrete-random-variable"}，或者有:term[联合密度]{id="math.probability.joint-density"}，都有:term[方差]{id="math.probability.variance"}，则$X+Y$也有方差，并且$\Var(X+Y)=\Var(X)+\Var(Y)+2\Cov(X,Y)$。(2) 设$X_1,\dots,X_n$是同一个:term[样本空间]{id="math.probability.sample-space"}上的离散型随机变量，都有方差，则$X_1+\cdots+X_n$也有方差，并且${\Var(X_1+\cdots+X_n)}=\sum_{i=1}^n\Var(X_i)+2\sum_{i<j}\Cov(X_i,X_j)$。

:::proof
**证明思路**：(1) 定义:term[协方差]{id="math.probability.covariance"}时说过，$(X+Y)^2$有:term[期望]{id="math.probability.expectation"}，$X+Y$有方差。由定理 2，$X+Y$的期望是$\mu_X+\mu_Y$。偏差$(X-\mu_X)+(Y-\mu_Y)$平方，展开成两个偏差的平方，加上两倍的偏差之积。由定理 2 逐项求期望即得。

(2) 记$S=X_1+\cdots+X_n$，$\mu_i=\E(X_i)$，$\mu=\mu_1+\cdots+\mu_n$。$(S-\mu)^2$展开成$n^2$项$(X_i-\mu_i)(X_j-\mu_j)$，每一项都有期望。由:term[期望的线性性]{id="math.probability.linearity-of-expectation"}逐项求期望，$i=j$的项给出各个方差，$i\ne j$的每一对出现两次。所以$(S-\mu)^2$有期望，$S^2=(S-\mu)^2+2\mu S-\mu^2$也有，$S$有方差。
:::

读法：和的方差不只是方差之和，还要加上两倍的协方差。同涨同跌时，偏差叠在一起，和散得更开。此涨彼跌时，偏差互相抵掉一部分。

(2) 只对离散型证明。$n$个随机变量不全是离散型时，要先说清$n$个一起的:term[联合分布]{id="math.probability.joint-distribution"}（joint distribution）。协方差也照它来算，那时 (2) 照样成立，这一节不讲、不证，后面的节会这样用。

$X_1,\dots,X_n$两两:term[不相关]{id="math.probability.uncorrelated"}时，和的方差就是方差之和。:term[相互独立]{id="math.probability.independent-random-variables"}的随机变量任取两个也独立，其余的区间都取成$\R$就行。合定理 3 的条件时，它们就两两不相关。

方差都是$\sigma^2$时，和的方差是$n\sigma^2$，:term[标准差]{id="math.probability.standard-deviation"}是$\sqrt n\,\sigma$。平均数$\frac{X_1+\cdots+X_n}n$的方差再除以$n^2$，标准差是$\frac\sigma{\sqrt n}$。$n$个偏差加起来，标准差是单个的$\sqrt n$倍，不是$n$倍：它们互相抵掉了一部分。物理里常说误差随测量次数按$\sqrt N$减小，说的就是这个平均数。

### 相关系数

:term[协方差]{id="math.probability.covariance"}带着$X$、$Y$的单位。两只股票的收益率都改用百分数记，写$20$而不是$0.2$。由定理 4 的 (2)，协方差就变成原来的$10000$倍，两只股票的涨跌却一点没变。要说偏向同涨同跌到什么程度，得换成和单位无关的数。

::anchor{id="def-correlation-coefficient"}
设$X$、$Y$都是:term[离散型随机变量]{id="math.probability.discrete-random-variable"}，或者有:term[联合密度]{id="math.probability.joint-density"}，都有:term[方差]{id="math.probability.variance"}，:term[标准差]{id="math.probability.standard-deviation"}$\sigma_X$、$\sigma_Y$都大于$0$。$\rho=\frac{\Cov(X,Y)}{\sigma_X\sigma_Y}$叫作$X$、$Y$的:term[相关系数]{id="math.probability.correlation-coefficient"}（correlation coefficient），要分清是哪两个时写作$\rho_{XY}$。

为什么这样定义：设$a$、$c$都是正数。由定理 4 的 (2)，$aX+b$与$cY+d$的协方差是原来的$ac$倍。两个标准差也分别是原来的$a$倍、$c$倍，比值不变。所以换单位、换零点，相关系数都不变。

边界情况：$\sigma_X=0$时，$X$以概率$1$是常数。偏差之积也以概率$1$为零，协方差和分母都是零，相关系数没有定义。

::anchor{id="thm-correlation-bound"}
**定理 6**　设$X$、$Y$的相关系数是$\rho$，则$-1\le\rho\le1$，也就是$|\Cov(X,Y)|\le\sigma_X\sigma_Y$。

:::proof
**证明**：记$U=\frac X{\sigma_X}$，$V=\frac Y{\sigma_Y}$。它们的方差都是$1$，由定理 4 的 (2)，协方差是$\rho$。照定理 5 的 (1) 展开，$\Var(U+V)=2+2\rho$。$V$换成$-V$，协方差变号，得$\Var(U-V)=2-2\rho$。

方差是偏差的平方的:term[期望]{id="math.probability.expectation"}，求和或积分的每一项都不小于$0$，所以方差不小于$0$。于是$2+2\rho\ge0$，$2-2\rho\ge0$，即$-1\le\rho\le1$。
:::

读法：协方差的大小不超过两个标准差之积，相关系数总在$-1$到$1$之间。

## 几何图像

![四幅散点图，排成两行两列。每幅是一个矩形框，框里有 60 个圆点，一竖一横两条虚线把框分成四块；框的右下角外标着 x，左上角外标着 y。左上那幅标着 ρ ≈ 0.90，点挤成一条从左下斜到右上的窄带。右上那幅标着 ρ ≈ 0.00，点散成一团，看不出往哪边斜。左下那幅标着 ρ ≈ −0.60，点从左上斜向右下，散得比左上那幅开。右下那幅标着 ρ = 0，点却围成一个环，点是强调色，围成的环左右对称](scatter.svg)

四幅图各画了$60$个点，坐标由程序随机生成后写死。把一幅里的点看成$(X,Y)$等可能的$60$个取值，两者就是:term[离散型]{id="math.probability.discrete-random-variable"}的。图上标的$\rho$是照定义由这些点算出的，保留两位小数。

虚线分别过横坐标、纵坐标的平均值，把框分成四块。落在右上、左下两块的点，偏差之积为正。落在左上、右下两块的，偏差之积为负。

左上、右上、左下三幅，点从往右上斜的窄带，变成散开的一团，再变成往右下斜。右下那幅的点左右对称，偏差之积正负正好抵消，:term[相关系数]{id="math.probability.correlation-coefficient"}是$0$。可横坐标靠近中间的点，纵坐标都在环的上下两头，中间一段一个点也没有。知道了横坐标，纵坐标能落在哪里就变了：两者明显互相牵连，:term[不相关]{id="math.probability.uncorrelated"}却不:term[独立]{id="math.probability.independent-random-variables"}。

## 例题

### 例 1　两只股票各买一半

接开头的问题，数仍是假设的。设两只股票的收益率$X$、$Y$都是:term[离散型]{id="math.probability.discrete-random-variable"}，或者有:term[联合密度]{id="math.probability.joint-density"}。

它们的:term[期望]{id="math.probability.expectation"}都是$8\%$，:term[标准差]{id="math.probability.standard-deviation"}都是$20\%$，:term[相关系数]{id="math.probability.correlation-coefficient"}是$\rho$。各买一半，组合的收益率是$\frac{X+Y}2$。分别就$\rho=0.5,\ 0,\ -0.5$求它的标准差。$\rho=1$时呢？

**为什么想到这么做**：组合的收益率是$X+Y$的一半。期望由:term[期望的线性性]{id="math.probability.linearity-of-expectation"}得出。:term[方差]{id="math.probability.variance"}由定理 5 的 (1) 得出，再乘上$\frac14$。

**推导**：组合的期望是$\frac{8\%+8\%}2=8\%$，和$\rho$无关。记$\sigma=20\%$，由相关系数的定义，$\Cov(X,Y)=\rho\sigma^2$。于是

$$
\Var\Bigl(\frac{X+Y}2\Bigr)=\frac14\bigl(\sigma^2+\sigma^2+2\rho\sigma^2\bigr)=\frac{1+\rho}2\sigma^2 ,
$$

标准差是$20\%\times\sqrt{\frac{1+\rho}2}$。代入四个$\rho$：

- $\rho=0.5$时约是$17.3\%$。
- $\rho=0$时约是$14.1\%$。
- $\rho=-0.5$时是$10\%$。
- $\rho=1$时是$20\%$。

两只:term[不相关]{id="math.probability.uncorrelated"}时，风险降到原来的约七成。此涨彼跌越明显，降得越多。相关系数是$1$时，标准差还是$20\%$，一点也没分散掉。分散着买能降风险，靠的是两只不总是同涨同跌。

### 例 2　测单摆的周期

用秒表手按着测单摆摆一个来回的时间。开表、停表都会按得或早或晚，每次的读数带一个误差。设误差的:term[期望]{id="math.probability.expectation"}是$0$，:term[标准差]{id="math.probability.standard-deviation"}是$0.15\,\mathrm s$，各次的误差:term[相互独立]{id="math.probability.independent-random-variables"}，数是设的。秒表只显示到$0.01\,\mathrm s$，误差只取有限个值，是:term[离散型]{id="math.probability.discrete-random-variable"}的。

（1）分开测$9$次，取平均。平均值的误差，标准差是多少？要把它再减半，得测几次？

（2）实验课上常连着计几十个来回的时间，再除以来回数。设连着计$9$个来回，误差仍只来自开表、停表那两下，标准差仍是$0.15\,\mathrm s$。这样得到的周期，误差的标准差是多少？

**为什么想到这么做**：平均值减去真正的周期，就是$9$个误差的平均数。各次独立，所以两两:term[不相关]{id="math.probability.uncorrelated"}，可以用定理 5 的 (2)。连着计时只有一个误差，除以$9$以后用[$\Var(aX+b)=a^2\Var(X)$](lesson:math.probability.variance#thm-variance-linear)。

**推导**：（1）设真正的周期是$T$，第$i$次的读数是$T+e_i$。平均值是$T+\bar e$，其中$\bar e=\frac{e_1+\cdots+e_9}9$。由定理 5 的 (2)，${\Var(e_1+\cdots+e_9)=9\times0.15^2}$，所以$\bar e$的标准差是${\frac{0.15}{\sqrt9}=0.05\,\mathrm s}$。

测$n$次时，它是$\frac{0.15}{\sqrt n}$。要减半到$0.025\,\mathrm s$，得$\sqrt n=6$，要测$36$次。

（2）连着计$9$个来回，读数是$9T+e$。除以$9$，得$T+\frac e9$，误差的标准差是${\frac{0.15}9\approx0.017\,\mathrm s}$。

分开测$9$次，误差只降到三分之一。连着计$9$个来回，降到九分之一。分开测时，九个误差互相抵掉一部分，可抵得慢，只按$\sqrt n$变小。连着计时只吃一次误差，又被除以$9$，所以在这个模型里，多计几个来回比多测几次划算。

## 常见误区

- 「:term[相关系数]{id="math.probability.correlation-coefficient"}是正的，就是$X$越大，$Y$也越大。」不对：$\rho>0$只说偏差之积平均起来是正的，一对对地看不一定。几何图像左上那幅$\rho\approx0.90$，里面照样有一对点，横坐标大的那个，纵坐标反而小。
- 「相关系数是负的，两者的关系就比相关系数是正的松。」不对：由定理 4 的 (2)，把$Y$换成$-Y$，:term[协方差]{id="math.probability.covariance"}变号，:term[标准差]{id="math.probability.standard-deviation"}不变，相关系数也就变号。$Y$和$-Y$跟$X$牵连得一样紧，相关系数却正负相反。正负号只说方向，不说紧不紧。
- 「$\Var(X-Y)=\Var(X)-\Var(Y)$。」不对：掷两颗均匀的骰子，点数$X$、$Y$:term[独立]{id="math.probability.independent-random-variables"}，:term[方差]{id="math.probability.variance"}都是$\frac{35}{12}$。照这个式子，差的方差是$0$，可点数之差明明会变。$-Y$的方差和$Y$一样大，减去$Y$，它的偏差照样添进差的偏差里。
