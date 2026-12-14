---
id: math.probability.linearity-of-expectation
title: |
  期望的线性性
goal: |
  会用期望的线性性求随机变量之和的期望，并把计数问题写成指示函数之和来求期望。
prerequisites: [math.probability.expectation]
minutes: 26
summary: |
  离散型随机变量都有期望时，$\E(aX+bY)=a\E(X)+b\E(Y)$，不要求独立。
status: reviewed
---

## 这一节要回答的问题

小浣熊干脆面里的水浒卡一套 108 张，每包随机送一张。设每张出现的机会相等，各包送哪张互不影响。集齐一套，平均要买多少包，是 108 包的几倍？

总包数取各个值的概率（probability）很难写出来，它的:term[期望]{id="math.probability.expectation"}（expectation）却能一段一段加出来。凭的是什么？

## 讲解

### 和的期望

把总包数$T$按进度拆成 108 段。已有$i-1$种卡以后，到买到下一种新卡为止要买的包数，记作$T_i$。于是${T=T_1+T_2+\cdots+T_{108}}$，其中${T_1=1}$。每个$T_i$只管一段，:term[期望]{id="math.probability.expectation"}好求。

$T$的:term[分布列]{id="math.probability.probability-mass-function"}（probability mass function）却很难写。和的期望，能不能直接由各段的期望加出来？

设$X$、$Y$是同一个:term[样本空间]{id="math.probability.sample-space"}（sample space）上的:term[离散型随机变量]{id="math.probability.discrete-random-variable"}（discrete random variable）。它们的不同取值分别是$x_1,x_2,\dots$和$y_1,y_2,\dots$。$X+Y$在每个:term[样本点]{id="math.probability.sample-point"}（sample point）$\omega$处取${X(\omega)+Y(\omega)}$。记${p_{jk}=P\bigl(\{X=x_j\}\cap\{Y=y_k\}\bigr)}$，以后也写成${P(X=x_j,\ Y=y_k)}$，逗号读作「且」。

各块${\{X=x_j\}\cap\{Y=y_k\}}$都是事件（event），:term[两两互斥]{id="math.probability.pairwise-exclusive"}（pairwise mutually exclusive），并起来是整个样本空间。${\{X+Y\le z\}}$是其中${x_j+y_k\le z}$的那些块的并。

$j+k$相同的数对$(j,k)$只有有限个。按$j+k$从小到大一段段排，所有数对就排成一列，所以这是可数并（countable union），仍是事件。$X+Y$因此是随机变量（random variable），取值也只有有限个或者能排成一列，是离散型的。

::anchor{id="thm-linearity"}
**定理（:term[期望的线性性]{id="math.probability.linearity-of-expectation"}，linearity of expectation）**　设$X$、$Y$是同一个样本空间上的离散型随机变量，都有期望，$a$、$b$是常数。则$aX+bY$也有期望，并且$\E(aX+bY)=a\E(X)+b\E(Y)$。$n$个也一样：$X_1,\dots,X_n$都有期望时，$\E(X_1+\cdots+X_n)=\E(X_1)+\cdots+\E(X_n)$。这里对$X$、$Y$之间的关系没有任何要求。

读法：和的期望等于期望的和，两个量怎样互相牵连都不影响。

:::proof
**证明思路**：先看$a=b=1$。$X+Y$取某个值的事件，由那些$x_j+y_k$等于这个值的块并成，概率是这些$p_{jk}$之和。和[$\E\bigl(g(X)\bigr)=\sum_kg(x_k)p_k$那条定理](lesson:math.probability.expectation#thm-function-expectation)的证明一样按取值分组，得${\E(X+Y)=\sum_{j,k}(x_j+y_k)p_{jk}}$。条件是右边各项取绝对值后收敛。

由${|x_j+y_k|\le|x_j|+|y_k|}$，只要$\sum_{j,k}|x_j|p_{jk}$和$\sum_{j,k}|y_k|p_{jk}$都收敛。固定$j$，各块对不同的$k$两两互斥，并起来是${\{X=x_j\}}$。由:term[可数可加性]{id="math.probability.countable-additivity"}（countable additivity），${\sum_kp_{jk}=P(X=x_j)}$。各项不小于$0$的级数怎样分组，和都不变，按$j$分组得${\sum_{j,k}|x_j|p_{jk}=\sum_j|x_j|P(X=x_j)}$，收敛。

去掉绝对值同样分组，得${\sum_{j,k}x_jp_{jk}=\E(X)}$。$y$的一半同理，两半相加就是$\E(X)+\E(Y)$。$aX$是$X$的函数，由[逐项求期望那条定理](lesson:math.probability.expectation#thm-expectation-rules)的 (1)，${\E(aX)=a\E(X)}$。$n$个的情形反复用两个的。
:::

为什么有用：$X+Y$的分布（probability distribution）要看各个$p_{jk}$，两者怎样牵连会影响它。期望却不受影响，开头的$T$只要各段的期望。

边界情况：条件「都有期望」不能省。$X$没有期望时，$-X$也没有，可两者之和恒为$0$。和的期望是$0$，右边的$\E(X)+\E(-X)$却没有意义。和有期望，推不出各自有期望，也就拆不开。

乘积没有这样的性质。设$X$等可能地取$\pm1$，$Y=X$。这时$XY$恒为$1$，可${\E(X)\E(Y)=0}$。乘积的期望什么时候能拆开，见[协方差与相关系数](lesson:math.probability.covariance)。

这一节只对离散型证明。两个:term[连续型随机变量]{id="math.probability.continuous-random-variable"}（continuous random variable）$X$、$Y$有:term[联合密度]{id="math.probability.joint-density"}（joint probability density）时，期望的线性性也成立。这一情形在[协方差与相关系数](lesson:math.probability.covariance)里由二维的期望公式推出。更一般的情形要用测度论（measure theory）才能给期望下定义，这里不讲。

### 数一数发生了几件

把成功概率为$p$的:term[伯努利试验]{id="math.probability.bernoulli-trial"}（Bernoulli trial）:term[独立地]{id="math.probability.independent-events"}（independently）做$n$次。记$A_i$为第$i$次成功，成功的次数就是${X=\mathbf 1_{A_1}+\cdots+\mathbf 1_{A_n}}$。由[逐项求期望那条定理](lesson:math.probability.expectation#thm-expectation-rules)的 (3)，指示函数（indicator function）$\mathbf 1_{A_i}$的:term[期望]{id="math.probability.expectation"}是${P(A_i)=p}$，相加得${\E(X)=np}$。

这就是:term[二项分布]{id="math.probability.binomial-distribution"}（binomial distribution）的期望（见[数学期望](lesson:math.probability.expectation#thm-binomial-expectation)）。这里不用:term[组合数]{id="math.probability.binomial-coefficient"}（binomial coefficient）的恒等式，也没用到各次独立：每次成功的概率都是$p$就够了。

::anchor{id="thm-indicator-sum"}
**定理**　设$A_1,\dots,A_n$是同一个:term[样本空间]{id="math.probability.sample-space"}里的事件，$N=\mathbf 1_{A_1}+\cdots+\mathbf 1_{A_n}$是其中发生的个数，则$\E(N)=P(A_1)+\cdots+P(A_n)$。

:::proof
**证明**：每个$\mathbf 1_{A_i}$的期望是$P(A_i)$，由:term[期望的线性性]{id="math.probability.linearity-of-expectation"}相加即得。
:::

读法：平均发生几件，就把各件发生的概率加起来，不用管它们之间有没有牵连。数「有几个」的问题，常常这样拆成一个个是非问题。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 62], y: [0, 300] }
functions:
  - expr: "x*ln(x) + 0.5772*x"
    label: |
      $x\ln x+0.5772x$
  - expr: "x"
    label: |
      每包都是新卡时的包数
sequences:
  - expr: "n*sum(k, 1, n, 1/k)"
    n: [1, 60]
    label: |
      $n\bigl(1+\frac12+\cdots+\frac1n\bigr)$
:::

横轴是卡的种数$n$（图上写作 x）。绿点是$n$种卡等可能时，集齐平均要买的包数$n\bigl(1+\frac12+\cdots+\frac1n\bigr)$，算法见例 1。蓝线是$x\ln x+0.5772x$，和绿点差不到半包。$0.5772$是一个常数，这里不讲它的来历。

橙线是每包都恰好是新卡时要买的$n$包，绿点比它高得越来越多。绿点一路往上弯：种数翻一倍，平均包数比翻一倍还多。括号里是调和级数（harmonic series）的部分和，它随$n$无限增大，所以平均每种卡要买的包数也越来越多。

## 例题

### 例 1　集齐一套水浒卡

接开头的问题：108 种卡等可能，各包互不影响。集齐一套平均要买多少包？集齐前 54 种、后 54 种，各平均要多少包？

**为什么想到这么做**：$T$的:term[分布列]{id="math.probability.probability-mass-function"}写不出来，可每一段都是在「等第一次成功」。各段的:term[期望]{id="math.probability.expectation"}由:term[几何分布]{id="math.probability.geometric-distribution"}（geometric distribution）知道，再用:term[期望的线性性]{id="math.probability.linearity-of-expectation"}相加。

**推导**：已有$i-1$种以后，每买一包，是新卡的概率都是$\frac{109-i}{108}$，和前面买了什么无关。各包又互不影响，所以$i\ge2$时$T_i$服从参数为$\frac{109-i}{108}$的几何分布。由[几何分布的期望](lesson:math.probability.expectation#thm-geometric-expectation)，${\E(T_i)=\frac{108}{109-i}}$。$i=1$时${T_1=1}$，也合这个式子。

由期望的线性性，

$$
\E(T)=\sum_{i=1}^{108}\frac{108}{109-i}=108\Bigl(1+\frac12+\cdots+\frac1{108}\Bigr)\approx568.5 ,
$$

是 108 包的约$5.26$倍。前 54 种是$i=1$到$54$的各段，平均只要${108\bigl(\frac1{55}+\cdots+\frac1{108}\bigr)\approx74.4}$包。后 54 种平均要$494.1$包，最后一种单独就平均要$108$包。手里的卡越多，新卡越难碰上，后一半的卡占了八成多的包数。

### 例 2　散列表里的空桶

程序把 1000 个键存进有 1000 个桶的散列表（hash table）。设每个键等可能地落进各个桶，各个键落在哪里互不影响。平均有几个桶是空的？

**为什么想到这么做**：空桶的个数是 1000 个指示函数之和，每个只管一个桶空不空。一个桶空了，别的桶就更挤，各桶空不空互相牵连。:term[期望的线性性]{id="math.probability.linearity-of-expectation"}不管这个。

**推导**：记$A_b$为「第$b$个桶是空的」，空桶的个数是${N=\mathbf 1_{A_1}+\cdots+\mathbf 1_{A_{1000}}}$。第$b$个桶空，就是每个键都没落进它。每个键没落进它的概率是$0.999$，各键互不影响，这 1000 个事件:term[相互独立]{id="math.probability.independent-events"}，所以${P(A_b)=0.999^{1000}}$。于是

$$
\E(N)=1000\times0.999^{1000}\approx367.7 .
$$

键和桶一样多，平均却有约$36.8\%$的桶空着，和$\frac1e\approx0.368$很接近。空出来的桶有多少，就有多少个键挤进了别人已经占着的桶。

## 常见误区

- 「几个随机变量互不影响，它们的和的:term[期望]{id="math.probability.expectation"}才等于期望的和。」不对：:term[期望的线性性]{id="math.probability.linearity-of-expectation"}没有这个条件。例 2 里各桶空不空互相牵连，空桶个数的期望照样逐个相加。
- 「集齐一半的种数，平均要买的包数也是集齐一套的一半。」不对：例 1 里集齐前 54 种平均只要约$74.4$包，不到$568.5$包的一成半。开头新卡容易碰上，越到后面越难，平均包数不和种数成正比。
