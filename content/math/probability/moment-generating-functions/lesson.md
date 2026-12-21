---
id: math.probability.moment-generating-functions
title: |
  矩母函数
goal: |
  会求矩母函数，并用它求各阶矩和独立随机变量之和的分布。
prerequisites: [math.probability.sums-of-random-variables, math.probability.normal-distribution]
minutes: 61
summary: |
  $X$有矩母函数${M_X(t)=\E(e^{tX})}$时，${M_X^{(k)}(0)=\E(X^k)}$；独立时，和的矩母函数是乘积。
status: reviewed
---

## 这一节要回答的问题

一家保险公司有一万份保单。设每份保单一年里出险的次数服从参数为 0.02 的:term[泊松分布]{id="math.probability.poisson-distribution"}（Poisson distribution），各份之间:term[相互独立]{id="math.probability.independent-random-variables"}（independent random variables）。一年出险的总次数服从什么分布？

[独立随机变量之和与卷积](lesson:math.probability.sums-of-random-variables#thm-poisson-sum)一节的定理一次并两份，并完一万份要用九千九百九十九次。要是相加的是:term[正态分布]{id="math.probability.normal-distribution"}（normal distribution），那一节连一条现成的定理都没有。有没有办法，把独立的随机变量相加变成一步就能算的事？

## 讲解

### 把和变成积

指数函数把加法变成乘法：${e^{t(x+y)}=e^{tx}e^{ty}}$。拿一个随机变量（random variable）$X$，看$e^{tX}$的:term[期望]{id="math.probability.expectation"}（expectation）。它是$t$的函数，只由$X$的分布（probability distribution）定。

先算一份保单。设$X$服从参数为$\lambda$的:term[泊松分布]{id="math.probability.poisson-distribution"}，$t$是实数。由[数学期望](lesson:math.probability.expectation#thm-function-expectation)一节里随机变量的函数的期望的定理，再用$e^x$的泰勒级数（Taylor series，见[泰勒级数](lesson:math.calculus.taylor-series#thm-exp-sin-cos-series)）：

$$
\E(e^{tX})=\sum_{k=0}^{\infty}e^{tk}e^{-\lambda}\frac{\lambda^k}{k!}=e^{-\lambda}\sum_{k=0}^{\infty}\frac{(\lambda e^t)^k}{k!}=e^{\lambda(e^t-1)}.
$$

各项都是正的，级数收敛，所以这个期望对每个$t$都存在。参数$\lambda$只出现在一处，乘着$e^t-1$。

两份保单的参数是$\lambda$、$\mu$时，两个这样的函数相乘，得到$e^{(\lambda+\mu)(e^t-1)}$。它正是参数为$\lambda+\mu$的那一个，和泊松分布之和的定理对得上。相加变成了相乘。

### 矩母函数

::anchor{id="def-mgf"}
设$X$是:term[离散型随机变量]{id="math.probability.discrete-random-variable"}（discrete random variable）或:term[连续型随机变量]{id="math.probability.continuous-random-variable"}（continuous random variable），$t$是实数。$e^{tX}$有:term[期望]{id="math.probability.expectation"}时，记${M_X(t)=\E(e^{tX})}$。如果有${h>0}$，使${|t|<h}$时$M_X(t)$都有定义，函数$M_X$就叫作$X$的:term[矩母函数]{id="math.probability.moment-generating-function"}（moment-generating function），它定义在使$e^{tX}$有期望的全体$t$上。没有这样的$h$时，说$X$没有矩母函数。

读法：$M_X(t)$是用$e^{tx}$给$X$的各个取值加权以后的平均。离散型时，它是${\sum_ke^{tx_k}P(X=x_k)}$。连续型、:term[密度]{id="math.probability.probability-density"}（probability density）为$f$时，它是$\int_{-\infty}^{+\infty}e^{tx}f(x)\,\dd x$。后一个式子见[连续型随机变量与概率密度](lesson:math.probability.continuous-distributions#def-continuous-expectation)一节，那里没有证明。

各项、被积函数都是正的，所以有期望，就是这个级数或积分收敛。为什么这样定义：$e^{tX}$把和变成积，上面的:term[泊松分布]{id="math.probability.poisson-distribution"}就是例子。要求在$0$的两侧都有定义，是因为后面读出各阶:term[矩]{id="math.probability.moment"}（moment）、认出分布，都要用到两侧的值。

边界情况：${M_X(0)=\E(1)=1}$，对每个$X$都有定义，要紧的是$0$以外。[连续型随机变量与概率密度](lesson:math.probability.continuous-distributions)第 6 题（2）的密度是$\frac1{\pi(1+x^2)}$（柯西分布，Cauchy distribution）。设${t>0}$，被积函数是$\frac{e^{tx}}{\pi(1+x^2)}$。它在${x\to+\infty}$时趋于正无穷，积分发散。

${t<0}$时看左边，也发散。服从这个分布的$X$，$M_X(t)$只在${t=0}$处有定义，没有矩母函数。

只在一侧有定义也不够。设$X$的密度在${x\ge1}$时是$\frac1{x^2}$，在别处是 0。${t\le0}$时${e^{tx}\le1}$，积分收敛。${t>0}$时被积函数趋于$+\infty$，积分发散。

所以$M_X$定义在$(-\infty,0]$上，这个$X$也没有矩母函数。

再看一个有的。设$T$服从参数为$\lambda$的:term[指数分布]{id="math.probability.exponential-distribution"}（exponential distribution），${t<\lambda}$。${(\lambda-t)e^{-(\lambda-t)x}}$是参数为$\lambda-t$的指数分布的密度，在$[0,+\infty)$上的积分是 1。所以

$$
M_T(t)=\int_0^{+\infty}e^{tx}\lambda e^{-\lambda x}\,\dd x=\lambda\int_0^{+\infty}e^{-(\lambda-t)x}\,\dd x=\frac\lambda{\lambda-t}.
$$

${t\ge\lambda}$时被积函数不小于$\lambda$，积分发散。$M_T$定义在$(-\infty,\lambda)$上。它含有$(-\lambda,\lambda)$，所以$T$有矩母函数。

### 正态分布的矩母函数

::anchor{id="thm-normal-mgf"}
**定理 1**　设${X\sim N(\mu,\sigma^2)}$，则对每个实数$t$，${M_X(t)=e^{\mu t+\sigma^2t^2/2}}$。特别地，:term[标准正态分布]{id="math.probability.standard-normal-distribution"}（standard normal distribution）的:term[矩母函数]{id="math.probability.moment-generating-function"}是$e^{t^2/2}$。

:::proof
**证明**：在指数上配方：

$$
tx-\frac{(x-\mu)^2}{2\sigma^2}=-\frac{(x-\mu-\sigma^2t)^2}{2\sigma^2}+\mu t+\frac{\sigma^2t^2}2.
$$

所以$e^{tx}$乘上$X$的:term[密度]{id="math.probability.probability-density"}，等于一个常数因子乘上一个钟形。常数因子是$e^{\mu t+\sigma^2t^2/2}$除以$\sqrt{2\pi}\,\sigma$。钟形和原来的一样，只是中心挪到了${\mu+\sigma^2t}$。

由[正态分布](lesson:math.probability.normal-distribution#thm-bell-area)一节的定理 1，这个钟形下的面积是$\sqrt{2\pi}\,\sigma$。所以${M_X(t)=e^{\mu t+\sigma^2t^2/2}}$。
:::

读法：:term[正态分布]{id="math.probability.normal-distribution"}的矩母函数处处有定义，指数是$t$的二次式。一次项系数是:term[期望]{id="math.probability.expectation"}，二次项系数是:term[方差]{id="math.probability.variance"}（variance）的一半。

### 矩

::anchor{id="def-moment"}
设$k$是正整数，$X$是:term[离散型]{id="math.probability.discrete-random-variable"}或:term[连续型随机变量]{id="math.probability.continuous-random-variable"}。$X^k$有:term[期望]{id="math.probability.expectation"}时，$\E(X^k)$叫作$X$的$k$阶:term[矩]{id="math.probability.moment"}（moment）。一阶矩就是期望$\E(X)$。

读法：$k$阶矩是$X$的$k$次方的平均。为什么要看矩：期望说分布的中心在哪儿，二阶矩管着散开的程度。:term[方差]{id="math.probability.variance"}就是${\E(X^2)-[\E(X)]^2}$，见[方差与标准差](lesson:math.probability.variance#thm-variance-formula)和[连续型随机变量与概率密度](lesson:math.probability.continuous-distributions#def-continuous-expectation)两节。阶数越高，绝对值大的取值占的分量越重，例 1 就拿四阶矩看尾巴。

名字借自力学。把概率看成摊在数轴上的质量，一阶矩是:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}（center of mass）的位置。二阶矩是对原点的:term[转动惯量]{id="physics.newtonian-mechanics.moment-of-inertia"}（moment of inertia）。这一节的矩只指$\E(X^k)$。

边界情况：矩不一定存在。上面那个:term[密度]{id="math.probability.probability-density"}为$\frac1{x^2}$的$X$，$\int_1^{+\infty}\frac{x}{x^2}\,\dd x$发散，连一阶矩都没有。把密度换成$\frac2{x^3}$（仍在${x\ge1}$上），一阶矩是 2。二阶矩的积分$\int_1^{+\infty}\frac2x\,\dd x$却发散。

### 由矩母函数读出各阶矩

先看:term[指数分布]{id="math.probability.exponential-distribution"}。${|t|<\lambda}$时，由几何级数（geometric series，见[无穷级数与收敛](lesson:math.calculus.series#thm-geometric-series)）的和，

$$
M_T(t)=\frac1{1-t/\lambda}=\sum_{k=0}^{\infty}\frac{t^k}{\lambda^k}.
$$

[指数分布](lesson:math.probability.exponential-distribution)第 6 题（1）用分部积分和归纳法，算出了${\E(T^k)=\frac{k!}{\lambda^k}}$。所以第$k$项的系数$\frac1{\lambda^k}$，正是$\frac{\E(T^k)}{k!}$。这不是碰巧：

::anchor{id="thm-mgf-moments"}
**定理 2**　设$X$有:term[矩母函数]{id="math.probability.moment-generating-function"}，${h>0}$，${|t|<h}$时$M_X(t)$都有定义。则：(1) 对每个正整数$k$，$X$的$k$阶:term[矩]{id="math.probability.moment"}都存在；(2) ${|t|<h}$时，${M_X(t)=\sum_{k=0}^{\infty}\frac{\E(X^k)}{k!}t^k}$，这里记${\E(X^0)=1}$；(3) $M_X$在$(-h,h)$上任意阶可导，${M_X^{(k)}(0)=\E(X^k)}$。

读法：$M_X$在$0$处的泰勒级数，系数依次是各阶矩除以$k!$。各阶矩都由这一个函数生出来，矩母函数的名字就是这么来的。

:::proof
**证明思路**：(1) 取$s$，${0<s<h}$。$e^{s|x|}$的泰勒级数各项都不小于 0，所以${e^{s|x|}\ge\frac{s^k|x|^k}{k!}}$。又${e^{s|x|}\le e^{sx}+e^{-sx}}$，于是

$$
|x|^k\le\frac{k!}{s^k}\bigl(e^{sx}+e^{-sx}\bigr).
$$

右边的:term[期望]{id="math.probability.expectation"}是$\frac{k!}{s^k}\bigl(M_X(s)+M_X(-s)\bigr)$，有限。由比较判别法（comparison test），:term[离散型]{id="math.probability.discrete-random-variable"}比级数，连续型比积分，$X^k$有期望。

(2) 对每个$x$，${e^{tx}=\sum_k\frac{t^k}{k!}x^k}$。两边求期望，右边逐项求期望，就是 (2)。逐项求期望，要把期望和无穷求和交换次序。${|t|<h}$时可以交换，这一步这里不证。

(3) 由 (2)，$M_X$在$(-h,h)$上是一个幂级数（power series）的和。这个幂级数在$(-h,h)$上处处收敛。由[幂级数与收敛半径](lesson:math.calculus.power-series#thm-abel-lemma)一节的定理，它的收敛半径不小于$h$。

在收敛区间里，幂级数可以逐项求导，见[幂级数的逐项求导与逐项积分](lesson:math.calculus.power-series-calculus#thm-termwise)。那一节不在这一节的前置里。逐项求导$k$次再令${t=0}$，只剩$\frac{\E(X^k)}{k!}\cdot k!$。
:::

拿:term[泊松分布]{id="math.probability.poisson-distribution"}核对一下。${M_X(t)=e^{\lambda(e^t-1)}}$，求导：

$$
M_X'(t)=\lambda e^tM_X(t),\qquad M_X''(t)=\lambda e^tM_X(t)+\lambda^2e^{2t}M_X(t).
$$

令${t=0}$，得${\E(X)=\lambda}$，${\E(X^2)=\lambda+\lambda^2}$。所以${\Var(X)=\lambda}$，和[泊松分布](lesson:math.probability.poisson-distribution#thm-poisson-moments)一节的定理一样。求导代替了那里的级数求和。

边界情况：只在$0$的一侧有定义时，(1) 可以不成立。前面:term[密度]{id="math.probability.probability-density"}为$\frac1{x^2}$的例子，$M_X$在$(-\infty,0]$上有定义，一阶矩却不存在。

### 独立随机变量之和

::anchor{id="thm-mgf-sum"}
**定理 3**　设$X$、$Y$:term[相互独立]{id="math.probability.independent-random-variables"}，并且属于下面两种情形之一：都只取整数值；或者分别有:term[密度]{id="math.probability.probability-density"}$f$、$g$，都除有限个点外连续，在这些点处左、右极限都存在，其中一个有界。设$M_X(t)$、$M_Y(t)$都有定义，则$M_{X+Y}(t)$也有定义，并且${M_{X+Y}(t)=M_X(t)M_Y(t)}$。

读法：独立时，和的:term[矩母函数]{id="math.probability.moment-generating-function"}是两个矩母函数之积。两种情形，正是:term[卷积公式]{id="math.probability.convolution-formula"}（convolution formula）管的那两种。

:::proof
**证明思路**：先看都取整数值的情形。记${p_k=P(X=k)}$，${q_m=P(Y=m)}$，$X+Y$也取整数值。由[离散型的卷积公式](lesson:math.probability.sums-of-random-variables#thm-discrete-convolution)，把$e^{tn}$拆成$e^{tk}e^{t(n-k)}$：

$$
\begin{aligned}
M_{X+Y}(t)&=\sum_ne^{tn}\sum_kp_kq_{n-k}=\sum_k\sum_ne^{tk}p_k\,e^{t(n-k)}q_{n-k}\\
&=\sum_ke^{tk}p_k\sum_me^{tm}q_m=M_X(t)M_Y(t).
\end{aligned}
$$

第二步交换了两个求和的次序。各项都不小于 0，这样交换不改变和，这里不证。第三步令${m=n-k}$，$n$取遍整数时，$m$也取遍整数。

再看有密度的情形。由[有密度时的卷积公式](lesson:math.probability.sums-of-random-variables#thm-continuous-convolution)，$X+Y$是连续型，密度是${h(z)=\int_{-\infty}^{+\infty}f(x)g(z-x)\,\dd x}$。$h$处处连续，合[连续型随机变量与概率密度](lesson:math.probability.continuous-distributions#thm-density)一节对密度的约定，这里不证。照样拆开${e^{tz}=e^{tx}e^{t(z-x)}}$，再交换积分次序：

$$
\int_{-\infty}^{+\infty}e^{tz}h(z)\,\dd z=\int_{-\infty}^{+\infty}e^{tx}f(x)\Bigl(\int_{-\infty}^{+\infty}e^{t(z-x)}g(z-x)\,\dd z\Bigr)\dd x.
$$

被积函数不取负值，交换次序这里不证。里层把积分区间和被积函数一起平移，值不变，是$M_Y(t)$。平移这件事，卷积公式那一节有密度时的证明思路开头说过。外层就是$M_X(t)$。
:::

为什么要独立：卷积公式那一节的边界情况里，$X$取 0、1 的概率各是$\frac12$，${Y=1-X}$。两者的矩母函数都是$\frac{1+e^t}2$。可${X+Y=1}$，它的矩母函数是$e^t$。两个矩母函数的乘积却是

$$
\Bigl(\frac{1+e^t}2\Bigr)^2=e^t+\Bigl(\frac{1-e^t}2\Bigr)^2,
$$

${t\ne0}$时比$e^t$大。

取值不是整数的:term[离散型]{id="math.probability.discrete-random-variable"}，照卷积公式的证明，按$X$的取值分块，道理一样。一个离散型、一个连续型时，等式也成立。这里不证，下面也不用。

$n$个也一样。设$X_1,\dots,X_n$相互独立，都只取整数值，矩母函数在$t$处都有定义。${n=2}$就是定理 3。${n\ge3}$时，由卷积公式那一节[三个以上相加的定理](lesson:math.probability.sums-of-random-variables#thm-partial-sum-independent)，$X_1+\cdots+X_{n-1}$与$X_n$独立。

$X_1,\dots,X_{n-1}$也相互独立，在定义里把第$n$个区间取成$\R$就是。归纳下去，${M_{X_1+\cdots+X_n}(t)=M_{X_1}(t)\cdots M_{X_n}(t)}$。有密度时，每一步都要核对卷积公式的条件。

### 由矩母函数认出分布

::anchor{id="thm-mgf-uniqueness"}
**定理 4**　设$X$、$Y$都有:term[矩母函数]{id="math.probability.moment-generating-function"}，并且有${h>0}$，使${|t|<h}$时${M_X(t)=M_Y(t)}$。则$X$与$Y$的分布相同。

这是定理，这里不证，证明要用到这一节以外的工具。读法：矩母函数在$0$附近一小段上的值，就把整个分布定下来了。条件里的「一小段」丢不得：只在一点相等不够。在${t=0}$处，所有的矩母函数都等于 1。

用法：算出和的矩母函数，认出它是哪个分布的，就知道了和的分布。下面的推论、例 2 都靠这条不证的定理下结论。

::anchor{id="thm-normal-sum"}
**推论**　设$X$、$Y$:term[相互独立]{id="math.probability.independent-random-variables"}，${X\sim N(\mu_1,\sigma_1^2)}$，${Y\sim N(\mu_2,\sigma_2^2)}$，则${X+Y\sim N(\mu_1+\mu_2,\ \sigma_1^2+\sigma_2^2)}$。

:::proof
**证明**：:term[正态分布]{id="math.probability.normal-distribution"}的:term[密度]{id="math.probability.probability-density"}处处连续，不超过峰高，合定理 3 的条件。由定理 1 和定理 3，对每个$t$，

$$
M_{X+Y}(t)=e^{\mu_1t+\sigma_1^2t^2/2}\,e^{\mu_2t+\sigma_2^2t^2/2}=e^{(\mu_1+\mu_2)t+(\sigma_1^2+\sigma_2^2)t^2/2}.
$$

由定理 1，右边是服从$N(\mu_1+\mu_2,\ \sigma_1^2+\sigma_2^2)$的随机变量的矩母函数。由定理 4，$X+Y$的分布和它相同。
:::

读法：独立的正态分布相加，仍是正态分布，:term[期望]{id="math.probability.expectation"}相加，:term[方差]{id="math.probability.variance"}相加。:term[标准差]{id="math.probability.standard-deviation"}（standard deviation）却不相加：$\sqrt{\sigma_1^2+\sigma_2^2}$比$\sigma_1+\sigma_2$小。

$n$个相互独立的正态分布之和，也服从正态分布。${n=2}$就是推论。${n\ge3}$时，由归纳，前$n-1$个之和服从正态分布。由卷积公式那一节三个以上相加的定理，它与第$n$个独立，再用一次推论。

边界情况：要独立。${Y=-X}$时${X+Y=0}$，以概率 1 取一个值，不服从正态分布。

### 平移与伸缩

::anchor{id="thm-mgf-affine"}
**定理（平移与伸缩）**　设$X$是:term[离散型]{id="math.probability.discrete-random-variable"}或:term[连续型随机变量]{id="math.probability.continuous-random-variable"}，$a$、$b$、$t$是实数。$M_{aX+b}(t)$有定义，当且仅当$M_X(at)$有定义，并且这时${M_{aX+b}(t)=e^{bt}M_X(at)}$。

:::proof
**证明**：$aX+b$仍是离散型或连续型，:term[矩母函数]{id="math.probability.moment-generating-function"}的定义才管得到它。$X$连续、${a\ne0}$的情形这里不证。下面求:term[期望]{id="math.probability.expectation"}只用$X$的分布，不用先求$aX+b$的分布。指数拆开是

$$
e^{t(ax+b)}=e^{bt}e^{(at)x}.
$$

由[数学期望](lesson:math.probability.expectation#thm-function-expectation)、[连续型随机变量与概率密度](lesson:math.probability.continuous-distributions#def-continuous-expectation)两节里随机变量的函数的期望，可以算$e^{t(aX+b)}$的期望。它是$M_X(at)$的级数或积分逐项乘上$e^{bt}$。$e^{bt}$是正的常数，两者一起收敛，和差一个因子$e^{bt}$。
:::

读法：平移$b$，矩母函数多乘$e^{bt}$。伸缩成$a$倍，自变量也乘$a$。:term[标准化]{id="math.probability.standardization"}（standardization）就是先平移、再伸缩。

定义域跟着变：原来的矩母函数在$(-h,h)$上有定义，变过以后在${|at|<h}$上有定义，仍是矩母函数。${a=0}$时这是全体实数。${a<0}$时左右对调，前面:term[密度]{id="math.probability.probability-density"}为$\frac1{x^2}$的例子，取负号以后只在${t\ge0}$处有定义。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-2, 2], y: [-0.5, 4] }
functions:
  - expr: "exp(m*x + s^2*x^2/2)"
    label: |
      $M_X(t)=e^{\mu t+\sigma^2t^2/2}$
  - expr: "1 + m*x"
    label: |
      切线$1+\mu t$
  - expr: "1 + m*x + (s^2 + m^2)*x^2/2"
    label: |
      $1+\mu t+\frac{\sigma^2+\mu^2}2t^2$
sliders:
  - name: m
    min: -1
    max: 1
    step: 0.25
    default: 0.5
    label: |
      期望$\mu$
  - name: s
    min: 0.25
    max: 1.5
    step: 0.25
    default: 1
    label: |
      标准差$\sigma$
:::

蓝线是${X\sim N(\mu,\sigma^2)}$的:term[矩母函数]{id="math.probability.moment-generating-function"}，横轴是$t$（图上写作 x）。橙线是它在${t=0}$处的切线，绿线是它在 0 处的二阶泰勒多项式（Taylor polynomial）。三条线都过点$(0,1)$。

切线的斜率是一阶:term[矩]{id="math.probability.moment"}${\E(X)=\mu}$。绿线二次项的系数，是二阶矩${\E(X^2)=\sigma^2+\mu^2}$的一半。拖$\sigma$、不动$\mu$，切线不动，蓝线和绿线一起弯得更厉害。:term[方差]{id="math.probability.variance"}越大，二阶矩越大。

## 例题

### 例 1　正态分布的四阶矩与尾巴

统计里常拿四阶:term[矩]{id="math.probability.moment"}看数据的尾巴有多厚。设$X$有:term[期望]{id="math.probability.expectation"}$\mu$，:term[标准差]{id="math.probability.standard-deviation"}${\sigma>0}$。$(X-\mu)^4$也有期望时，$\frac{\E\bigl((X-\mu)^4\bigr)}{\sigma^4}$叫作$X$的峰度（kurtosis）。求:term[标准正态分布]{id="math.probability.standard-normal-distribution"}的四阶矩、六阶矩，再求$N(\mu,\sigma^2)$的峰度。

**为什么想到这么做**：直接算$\int z^4\varphi(z)\,\dd z$，要分部积分好几次。$e^{t^2/2}$的泰勒级数却是现成的。把$e^x$的级数里的$x$换成$\frac{t^2}2$就行。再和定理 2 的 (2) 比系数。

**推导**：设${Z\sim N(0,1)}$。由定理 1，对每个$t$，

$$
M_Z(t)=e^{t^2/2}=\sum_{m=0}^{\infty}\frac{t^{2m}}{2^mm!}=1+\frac{t^2}2+\frac{t^4}8+\frac{t^6}{48}+\cdots
$$

由定理 2 的 (2)，$M_Z(t)$也等于另一个幂级数，$t^k$的系数是$\frac{\E(Z^k)}{k!}$。两个幂级数的和处处相等，逐项求导$k$次再令${t=0}$，可见$t^k$的系数也相等。逐项求导和定理 2 的证明 (3) 一样，用的是那里引的、这里不证的定理。

所以奇数阶的矩都是 0，${\E(Z^2)=2!\cdot\frac12=1}$，

$$
\E(Z^4)=4!\cdot\frac18=3,\qquad\E(Z^6)=6!\cdot\frac1{48}=15.
$$

一般地，${\E(Z^{2m})=\frac{(2m)!}{2^mm!}}$，就是${1\cdot3\cdot5\cdots(2m-1)}$。

设${X\sim N(\mu,\sigma^2)}$。由[正态分布](lesson:math.probability.normal-distribution#thm-standardize-normal)一节的定理 3，${Z=\frac{X-\mu}\sigma}$服从$N(0,1)$，而${(X-\mu)^4=\sigma^4Z^4}$。常数$\sigma^4$提到期望外面，得${\E\bigl((X-\mu)^4\bigr)=3\sigma^4}$，峰度是 3。

:term[正态分布]{id="math.probability.normal-distribution"}的峰度总是 3，和$\mu$、$\sigma$无关。奇数阶的矩是 0，对应着$Z$的分布左右对称。一组数据算出的峰度比 3 大得多，说明离中心很远的值比正态模型预言的多。股票每天的涨跌幅常常这样，拿正态模型算，会低估暴涨暴跌的机会。

### 例 2　一万份保单

开头的一万份保单，一年的出险次数$X_1,\dots,X_{10000}$:term[相互独立]{id="math.probability.independent-random-variables"}，都服从参数为 0.02 的:term[泊松分布]{id="math.probability.poisson-distribution"}。总次数$N$服从什么分布？平均每年出险几次，:term[标准差]{id="math.probability.standard-deviation"}是多少？和单独一份保单比，波动相对于平均数是变大了还是变小了？

**为什么想到这么做**：独立随机变量之和的:term[矩母函数]{id="math.probability.moment-generating-function"}是乘积。一万个一样的因子相乘，就是乘方。再由定理 4 认出分布。

**推导**：由讲解开头的计算，每份保单的矩母函数是$e^{0.02(e^t-1)}$，对每个$t$都有定义。出险次数都取整数值，由定理 3 后面$n$个的情形，

$$
M_N(t)=\bigl(e^{0.02(e^t-1)}\bigr)^{10000}=e^{200(e^t-1)}.
$$

这是参数为 200 的泊松分布的矩母函数。由定理 4，$N$服从参数为 200 的泊松分布。由泊松分布一节的定理，${\E(N)=\Var(N)=200}$，标准差${\sqrt{200}\approx14.1}$。

一份保单的平均次数是 0.02，标准差${\sqrt{0.02}\approx0.141}$，是平均数的约 7.07 倍。一份保单大多是 0 次，一出险就至少 1 次，是平均数的 50 倍以上，相对于平均数大起大落。

一万份合起来，标准差只是平均数的约 0.0707 倍，是原来那个比值的$\frac1{100}$。总次数稳在 200 上下，保险公司靠的就是这一点。

不用定理 4，由泊松分布之和的定理两份两份地并，也得到同一个分布。矩母函数的好处是一步写出。

## 常见误区

- 「$M_X(t)$是一个概率，不超过 1。」不对：它是$e^{tX}$的:term[期望]{id="math.probability.expectation"}，$e^{tX}$可以远大于 1。:term[指数分布]{id="math.probability.exponential-distribution"}的$\frac\lambda{\lambda-t}$，在$t$从左边趋近$\lambda$时趋于正无穷。${t\ge\lambda}$时，它干脆没有定义。
- 「两个分布的期望、:term[方差]{id="math.probability.variance"}都一样，:term[矩母函数]{id="math.probability.moment-generating-function"}也就一样。」不对：设$Y$取 −1、1 的概率各是$\frac12$，标准正态的$Z$和它比。两者期望都是 0，方差都是 1，三阶:term[矩]{id="math.probability.moment"}也都是 0。可${M_Y(1)=\frac{e+e^{-1}}2\approx1.543}$，$M_Z(1)$却约是 1.649，四阶矩也一个是 1、一个是 3（例 1）。
