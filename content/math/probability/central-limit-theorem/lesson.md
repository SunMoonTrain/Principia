---
id: math.probability.central-limit-theorem
title: |
  中心极限定理
goal: |
  会用中心极限定理近似计算大量独立随机变量之和落在某个范围内的概率。
prerequisites: [math.probability.law-of-large-numbers, math.probability.moment-generating-functions]
minutes: 65
summary: |
  独立同分布、方差有限不为 0 时，和标准化以后的分布函数趋于$\Phi$。
status: reviewed
---

## 这一节要回答的问题

民意调查的报道里常说：访问了一千多人，误差在正负 3 个百分点以内，把握是 95%。十几亿人里只问一千多人，凭什么这么准？

:term[大数定律]{id="math.probability.law-of-large-numbers"}（law of large numbers）只说问的人越多，越难偏得远。3 个百分点和 95% 这两个数，是怎么算出来的？

## 讲解

### 只知道往哪里集中还不够

设想在很多人里独立、随机地抽$n$个，问他们支不支持某项提案。支持的人占的比例是$p$。第$i$个人支持时记${X_i=1}$，不支持时记${X_i=0}$。${S_n=X_1+\cdots+X_n}$是支持的人数，问出的比例是$\frac{S_n}n$。

这些$X_i$:term[相互独立]{id="math.probability.independent-random-variables"}（independent），都服从参数为$p$的:term[两点分布]{id="math.probability.bernoulli-distribution"}（Bernoulli distribution）。:term[期望]{id="math.probability.expectation"}（expectation）都是$p$，:term[方差]{id="math.probability.variance"}（variance）都是$p(1-p)$。由[伯努利大数定律](lesson:math.probability.law-of-large-numbers#thm-bernoulli-lln)，问出的比例依概率收敛（convergence in probability）到$p$。

偏离的概率到底有多小？:term[切比雪夫不等式]{id="math.probability.chebyshev-inequality"}（Chebyshev's inequality）给出一个上界。问 1068 个人时，

$$
P\Bigl(\Bigl|\frac{S_n}n-p\Bigr|\ge0.03\Bigr)\le\frac{p(1-p)}{1068\times0.03^2}\le\frac{1/4}{0.9612}\approx0.26 .
$$

它只保证偏得远的概率不超过两成六，离报道里说的 5% 差得远。这个不等式只用了期望和方差，对各种分布都得成立，所以保守。

要算得准，得知道$S_n$的分布（probability distribution）。这里$S_n$服从:term[二项分布]{id="math.probability.binomial-distribution"}（binomial distribution）$B(n,p)$，写得出每个概率，可要把几十上百项加起来。$X_i$换成体重、寿命这类量时，$S_n$的分布往往连式子都写不出。有没有一个不挑$X_i$的办法？

### 先标准化，再看分布

设随机变量（random variable）$X_1,\dots,X_n$:term[相互独立]{id="math.probability.independent-random-variables"}，分布都相同。:term[期望]{id="math.probability.expectation"}是$\mu$，:term[标准差]{id="math.probability.standard-deviation"}（standard deviation）是${\sigma>0}$。

先设它们都是:term[离散型]{id="math.probability.discrete-random-variable"}（discrete random variable）。由[期望的线性性](lesson:math.probability.linearity-of-expectation#thm-linearity)，$S_n$的期望是$n\mu$。它们相互独立，任意两个的:term[协方差]{id="math.probability.covariance"}（covariance）都是 0。所以由[和的方差那条定理](lesson:math.probability.covariance#thm-variance-of-sum)，$S_n$的:term[方差]{id="math.probability.variance"}是$n\sigma^2$。

都是:term[连续型]{id="math.probability.continuous-random-variable"}（continuous random variable）时，方差的式子照样成立，[协方差与相关系数](lesson:math.probability.covariance#thm-variance-of-sum)一节说过。期望的式子也成立。两件事这里都不证。

所以$n$变大时，$S_n$的中心跑到$n\mu$。散开的程度也长到$\sigma\sqrt n$。把期望减掉，再除以标准差，才好拿不同的$n$来比：

$$
Z_n=\frac{S_n-n\mu}{\sigma\sqrt n}.
$$

这就是$S_n$的:term[标准化]{id="math.probability.standardization"}（standardization）。离散型的见[方差与标准差](lesson:math.probability.variance#def-standardization)，连续型的见[正态分布](lesson:math.probability.normal-distribution#def-standardization-continuous)。不论$n$是多少，$Z_n$的期望都是 0，方差都是 1。

拿两种很不像的分布试一试。第一种是${p=0.1}$的:term[两点分布]{id="math.probability.bernoulli-distribution"}：一项只有一成人支持的提案。第二种是参数为 1 的:term[指数分布]{id="math.probability.exponential-distribution"}（exponential distribution）。它的:term[密度]{id="math.probability.probability-density"}（probability density）在 0 处最高，往右拖着一条长尾巴。

后面说一个分布「偏」（skewed），指的是它一边的尾巴比另一边拖得长。像指数分布这样，右边拖得长，就是右偏（right-skewed）。

下表是用计算机算的${P(Z_n\le x)}$。最后一行是:term[标准正态分布]{id="math.probability.standard-normal-distribution"}（standard normal distribution）的:term[分布函数]{id="math.probability.cumulative-distribution-function"}（cumulative distribution function）$\Phi(x)$。

| $n$ | 两点，${x=-1}$ | 两点，${x=0}$ | 两点，${x=1}$ | 指数，${x=-1}$ | 指数，${x=0}$ | 指数，${x=1}$ |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 0 | 0.900 | 0.900 | 0 | 0.632 | 0.865 |
| 10 | 0.349 | 0.736 | 0.736 | 0.153 | 0.542 | 0.845 |
| 100 | 0.206 | 0.583 | 0.876 | 0.158 | 0.513 | 0.842 |
| 1000 | 0.158 | 0.527 | 0.842 | 0.159 | 0.504 | 0.841 |
| 10000 | 0.163 | 0.508 | 0.845 | 0.159 | 0.501 | 0.841 |
| $\Phi(x)$ | 0.159 | 0.500 | 0.841 | 0.159 | 0.500 | 0.841 |

${n=1}$时，两种分布都和最后一行对不上。${n=10000}$时，六个数和最后一行都差不到 0.01。出发的分布很不一样，加多了，却都走到了同一个地方。

两点分布的几列会忽上忽下，因为这时$S_n$只取整数，分布函数是一级一级跳上去的。

### 中心极限定理

::anchor{id="def-iid"}
设$X_1,X_2,\dots$是同一个:term[样本空间]{id="math.probability.sample-space"}（sample space）上的随机变量。如果对每个正整数$n$，$X_1,\dots,X_n$都:term[相互独立]{id="math.probability.independent-random-variables"}，并且各个$X_i$的:term[分布函数]{id="math.probability.cumulative-distribution-function"}都相同，就说$X_1,X_2,\dots$:term[独立同分布]{id="math.probability.independent-identically-distributed"}（independent and identically distributed，常缩写成 i.i.d.）。有限个随机变量相互独立、分布函数也都相同时，同样说它们独立同分布。

读法：同一件事互不相干地重复，每次量出一个数。为什么这样定义：独立让偏差能互相抵消，同分布让一个$\mu$、一个$\sigma$管住所有的$X_i$。

边界情况：同分布说的是概率相同，不是取值相同。两枚均匀的硬币，正面都记 1、反面都记 0，两个数的分布相同，可它们常常不相等。反过来，每个$X_i$都取成同一个随机变量$X$，分布当然相同，却一般不独立。

::anchor{id="thm-clt"}
**定理 1（:term[中心极限定理]{id="math.probability.central-limit-theorem"}，central limit theorem）**　设$X_1,X_2,\dots$独立同分布，都是:term[离散型]{id="math.probability.discrete-random-variable"}或都是:term[连续型随机变量]{id="math.probability.continuous-random-variable"}。设它们有:term[方差]{id="math.probability.variance"}，:term[期望]{id="math.probability.expectation"}是$\mu$，方差是$\sigma^2$，${\sigma>0}$。记${S_n=X_1+\cdots+X_n}$。则对每个实数$x$，${n\to\infty}$时${P\Bigl(\frac{S_n-n\mu}{\sigma\sqrt n}\le x\Bigr)\to\Phi(x)}$，这里$\Phi$是:term[标准正态分布]{id="math.probability.standard-normal-distribution"}的分布函数。

读法：先取定一个$x$，再让$n$变大。把和减去期望，再除以:term[标准差]{id="math.probability.standard-deviation"}。加的个数越来越多时，它不超过$x$的概率趋于$\Phi(x)$。单独一个$X_i$的分布长什么样，不影响这个极限。

「中心」是说它在概率论里居于中心。这个名字是波利亚（Pólya）1920 年起的。

条件用在哪里：没有方差，或者${\sigma=0}$，就没法:term[标准化]{id="math.probability.standardization"}。独立也丢不得。设$X$取 1、−1 的概率各是一半，每个$X_i$都取成这个$X$。

这时${S_n=nX}$，标准化以后是$\sqrt n\,X$。$n$从 2 起，它不超过 1 的概率总是$\frac12$，不趋于${\Phi(1)\approx0.841}$。

同分布倒可以放宽。各个$X_i$的分布不同时，也减去和的期望、除以和的标准差。大致说来，总方差不能靠少数几个$X_i$撑着，也不能靠很少出现的极大取值撑着。这时极限照样是$\Phi$，确切的条件是林德伯格（Lindeberg）1922 年给出的，这里不证。

### 为什么是正态分布

下面用:term[矩母函数]{id="math.probability.moment-generating-function"}（moment-generating function）说明道理，要多一个条件：$X_1$有矩母函数。定理 1 本身不要这一条，有:term[方差]{id="math.probability.variance"}就行。

:::proof
**证明思路**：设${h>0}$，${|t|<h}$时$M_{X_1}(t)$都有定义。先看两种情形。一是$X_i$都取整数值。二是$X_i$有:term[密度]{id="math.probability.probability-density"}，密度有界，除有限个点外连续，在这些点处左、右极限都存在。

第一步，求$S_n$的矩母函数。各个$X_i$的分布相同，矩母函数也就相同。加到第$k$个时，前$k-1$个之和与$X_k$:term[相互独立]{id="math.probability.independent-random-variables"}，见[三个以上相加的定理](lesson:math.probability.sums-of-random-variables#thm-partial-sum-independent)。

由[独立随机变量之和的矩母函数的定理](lesson:math.probability.moment-generating-functions#thm-mgf-sum)，一个一个加上去，${|t|<h}$时${M_{S_n}(t)=[M_{X_1}(t)]^n}$。有密度时，每加一个，和的密度都处处连续，仍合那条定理的条件，这里不证。

第二步，换成$Z_n$。它等于$\frac1{\sigma\sqrt n}S_n$减去$\frac{\sqrt n\,\mu}\sigma$。记${s=\frac t{\sqrt n}}$，由[平移与伸缩的定理](lesson:math.probability.moment-generating-functions#thm-mgf-affine)，

$$
M_{Z_n}(t)=e^{-\sqrt n\,\mu t/\sigma}\Bigl[M_{X_1}\Bigl(\frac t{\sigma\sqrt n}\Bigr)\Bigr]^n=\Bigl[e^{-\mu s/\sigma}M_{X_1}\Bigl(\frac s\sigma\Bigr)\Bigr]^n .
$$

记${Y=\frac{X_1-\mu}\sigma}$。对$X_1$再用一次同一条定理，方括号里正是$M_Y(s)$。所以

$$
M_{Z_n}(t)=\Bigl[M_Y\Bigl(\frac t{\sqrt n}\Bigr)\Bigr]^n .
$$

$t$取定以后，只要$n$够大，就有${\bigl|\frac t{\sqrt n}\bigr|<\sigma h}$，右边有定义。

第三步，看$M_Y$在 0 附近的样子。$Y$是$X_1$的:term[标准化]{id="math.probability.standardization"}，:term[期望]{id="math.probability.expectation"}是 0，方差是 1。所以${\E(Y)=0}$，${\E(Y^2)=1}$。由[各阶矩的定理](lesson:math.probability.moment-generating-functions#thm-mgf-moments)的 (2)，${|s|<\sigma h}$时

$$
M_Y(s)=1+\frac{s^2}2+R(s),\qquad R(s)=\sum_{k=3}^{\infty}\frac{\E(Y^k)}{k!}s^k .
$$

$R(s)$比$s^2$小得多，理由如下。取定$r$，${0<r<\sigma h}$。$R(s)$这个幂级数（power series）在${|s|<\sigma h}$时都收敛，自然也在比$r$大的某一点收敛。由[幂级数与收敛半径](lesson:math.calculus.power-series#thm-abel-lemma)一节的定理，它在${s=r}$处绝对收敛（absolute convergence）。

所以${C=\sum_{k=3}^{\infty}\frac{|\E(Y^k)|}{k!}r^{k-3}}$是有限的数。${|s|\le r}$时，每一项提出$|s|^3$，得${|R(s)|\le C|s|^3}$。

第四步，取定$t$，让${n\to\infty}$。$n$够大时${\frac{|t|}{\sqrt n}\le r}$，第三步的估计用得上。把${s=\frac t{\sqrt n}}$代进去，

$$
M_{Z_n}(t)=\Bigl(1+\frac{t^2}{2n}+R\Bigl(\frac t{\sqrt n}\Bigr)\Bigr)^n,\qquad n\,\Bigl|R\Bigl(\frac t{\sqrt n}\Bigr)\Bigr|\le\frac{C|t|^3}{\sqrt n}\to0 .
$$

所以括号里是${1+\frac{a_n}n}$，其中${a_n\to\frac{t^2}2}$。它的$n$次方趋于$e^{t^2/2}$，证明见第 6 题（1）。由[正态分布的矩母函数](lesson:math.probability.moment-generating-functions#thm-normal-mgf)，$e^{t^2/2}$正是:term[标准正态分布]{id="math.probability.standard-normal-distribution"}的矩母函数。

最后还差一步：在 0 附近的每个$t$处，$M_{Z_n}(t)$都趋于标准正态分布的矩母函数。由此推出对每个$x$都有${P(Z_n\le x)\to\Phi(x)}$，靠的是另一条定理，这里不证。
:::

最后这一步，不能拿[由矩母函数认出分布的定理](lesson:math.probability.moment-generating-functions#thm-mgf-uniqueness)代替。那条定理管的是两个矩母函数相等，这里是一列矩母函数越来越近。

这个证法说出了为什么$X_i$的分布不要紧。减去期望，$M_Y$的一次项就没了。除以:term[标准差]{id="math.probability.standard-deviation"}，二次项的系数总是$\frac12$。$X_i$各自的特点都在三次以上的项里，$n$大了，它们加起来也敌不过二次项。

还有两种情形没管到：取值不是整数的:term[离散型]{id="math.probability.discrete-random-variable"}，和无界的密度。独立时和的矩母函数是乘积，对它们也成立，这是定理，这里不证。有了它，后面几步照旧。

有方差、没有矩母函数时，要把$e^{tX}$换成$e^{itX}$，这里${i^2=-1}$。它的期望叫特征函数（characteristic function），总是存在。四步的想法不变，这里不证。

### 棣莫弗-拉普拉斯定理

$X_i$只取 0 和 1 时，$S_n$数的是成功的次数。

::anchor{id="thm-de-moivre-laplace"}
**定理 2（:term[棣莫弗-拉普拉斯定理]{id="math.probability.de-moivre-laplace-theorem"}，de Moivre–Laplace theorem）**　设${0<p<1}$，$p$不随$n$变，对每个正整数$n$，$S_n$服从:term[二项分布]{id="math.probability.binomial-distribution"}$B(n,p)$。则对每个实数$x$，${n\to\infty}$时${P\Bigl(\frac{S_n-np}{\sqrt{np(1-p)}}\le x\Bigr)\to\Phi(x)}$，这里$\Phi$是:term[标准正态分布]{id="math.probability.standard-normal-distribution"}的:term[分布函数]{id="math.probability.cumulative-distribution-function"}。

:::proof
**证明**：把一次成功概率为$p$的试验独立地一直重复下去。这样的模型造得出来，见[指数分布](lesson:math.probability.exponential-distribution)「无穷次重复」一块。这是一条定理，那里没有证，这里也不证。

第$i$次成功时${X_i=1}$，不成功时${X_i=0}$。这些$X_i$:term[独立同分布]{id="math.probability.independent-identically-distributed"}，:term[期望]{id="math.probability.expectation"}是$p$。:term[方差]{id="math.probability.variance"}是$p(1-p)$，由${0<p<1}$，它大于 0。

由[二项分布与几何分布](lesson:math.probability.discrete-distributions#def-binomial-distribution)，前$n$次里成功的次数服从$B(n,p)$，和$S_n$的分布相同。定理 2 里的概率只由$S_n$的分布定，所以对这些$X_i$用定理 1 就行。
:::

读法：$n$很大时，二项分布的柱图:term[标准化]{id="math.probability.standardization"}以后，形状贴近标准正态的钟形。$p$取 0.1 还是 0.5，只影响贴近得快慢。

边界情况：$p$要取定。$p$跟着$n$变小、$np$几乎不变时，极限是[泊松分布](lesson:math.probability.poisson-distribution#thm-poisson-limit)（Poisson distribution），见第 6 题（3）。

棣莫弗（de Moivre）1733 年研究的主要是${p=\frac12}$的情形。拉普拉斯（Laplace）推广到一般的$p$，写进了 1812 年出版的《概率的分析理论》（Théorie analytique des probabilités）。

### 怎样用

取定${a<b}$。由[区间的概率](lesson:math.probability.distribution-functions#thm-interval-probability)是两个:term[分布函数]{id="math.probability.cumulative-distribution-function"}值之差，

$$
P(a<Z_n\le b)=P(Z_n\le b)-P(Z_n\le a)\to\Phi(b)-\Phi(a).
$$

端点取不取，极限都一样。对任一${\delta>0}$，${P(Z_n=x)}$不超过${P(x-\delta<Z_n\le x)}$。后者趋于${\Phi(x)-\Phi(x-\delta)}$。$\Phi$连续，$\delta$取得小，这个差就任意小，所以${P(Z_n=x)\to0}$。

回到$S_n$自己。要${c<S_n\le d}$，就把$c$、$d$也一起:term[标准化]{id="math.probability.standardization"}：

$$
P(c<S_n\le d)\approx\Phi\Bigl(\frac{d-n\mu}{\sigma\sqrt n}\Bigr)-\Phi\Bigl(\frac{c-n\mu}{\sigma\sqrt n}\Bigr).
$$

白话：先问两头各离:term[期望]{id="math.probability.expectation"}几个:term[标准差]{id="math.probability.standard-deviation"}，再查$\Phi$的表。

这里写$\approx$，不写等号。定理说$n$很大时两边很接近，没说$n$取某个数时差多少。$S_n$只取整数值时，往往可以修正得更准，见第 5 题。

人们也说$S_n$近似服从:term[正态分布]{id="math.probability.normal-distribution"}（normal distribution）$N(n\mu,n\sigma^2)$。平均数${\bar X_n=\frac{S_n}n}$近似服从$N\bigl(\mu,\frac{\sigma^2}n\bigr)$。意思都是标准化以后可以查$\Phi$的表。

### 和大数定律对照

:term[大数定律]{id="math.probability.law-of-large-numbers"}说，:term[独立同分布]{id="math.probability.independent-identically-distributed"}、有:term[方差]{id="math.probability.variance"}时，$\bar X_n$依概率收敛到$\mu$。:term[离散型]{id="math.probability.discrete-random-variable"}的见那一节的[定理 1](lesson:math.probability.law-of-large-numbers#thm-weak-lln)，:term[连续型]{id="math.probability.continuous-random-variable"}的见[定理 2](lesson:math.probability.law-of-large-numbers#thm-weak-lln-general)。

:term[中心极限定理]{id="math.probability.central-limit-theorem"}说的是偏离本身。由$Z_n$的定义，

$$
\bar X_n-\mu=\frac\sigma{\sqrt n}\,Z_n .
$$

偏离的大小由$\frac\sigma{\sqrt n}$管，它随$n$变小。偏离的形状由$Z_n$管，它的分布不会缩成一点，而是走向:term[标准正态分布]{id="math.probability.standard-normal-distribution"}。前一条定理说往哪里集中，这一条说集中时怎样散开。

### 什么时候靠不住

第一，$X_i$得有:term[方差]{id="math.probability.variance"}。[连续型随机变量与概率密度](lesson:math.probability.continuous-distributions)第 6 题（2）的:term[密度]{id="math.probability.probability-density"}$\frac1{\pi(1+x^2)}$，连:term[期望]{id="math.probability.expectation"}都没有。这时$n$个独立的量取平均，分布和单独一个完全一样，加多少个也不集中。这是定理，这里不证。

第二，$n$多大才够，没有一刀切的数，见常见误区。

第三，极小的概率不能指望它。设$S_n$服从$B(100,\ 0.1)$，期望是 10，:term[标准差]{id="math.probability.standard-deviation"}是 3。${P(S_n\ge25)}$精确地算约是$1.3\times10^{-5}$。25 离期望 5 个标准差，用$\Phi$近似，得到的是$2.9\times10^{-7}$。

两个数都很接近 0，相差也极小，和定理不矛盾。可要是关心的正是十万分之一的风险，近似值就只有实际的几十分之一。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-4, 4], y: [-0.03, 0.5] }
functions:
  - expr: "prod(j, 1, floor(m*q + x*sqrt(m*q*(1 - q)) + 0.5), (m - j + 1)/j*q/(1 - q)) * (1 - q)^m * sqrt(m*q*(1 - q)) * min(1, max(0, floor(m*q + x*sqrt(m*q*(1 - q)) + 0.5) + 1))"
    label: |
      $B(n,p)$标准化以后的柱图
  - expr: "exp(-x^2/2)/sqrt(2*pi)"
    label: |
      标准正态分布的密度$\varphi$
sliders:
  - name: m
    min: 1
    max: 150
    step: 1
    default: 10
    label: |
      个数$n$
  - name: q
    min: 0.1
    max: 0.9
    step: 0.1
    default: 0.1
    label: |
      概率$p$
:::

蓝线是:term[二项分布]{id="math.probability.binomial-distribution"}$B(n,p)$的柱图，横轴已经:term[标准化]{id="math.probability.standardization"}。每根柱的面积是取那个值的概率。橙线是:term[标准正态分布]{id="math.probability.standard-normal-distribution"}的:term[密度]{id="math.probability.probability-density"}$\varphi$。

${p=0.1}$、${n=10}$时，柱子又少又歪，左边陡，右边拖得长。把$n$往大拖，柱子变细，轮廓往橙线贴过去。${p=0.5}$时柱图左右对称，贴得快得多。

![上半幅是排成三角形的 12 排钉子，第一排 1 颗，每往下一排多 1 颗。一条强调色的折线从顶上的小球出发，每碰到一颗钉子就往左或往右拐半格，一路落到底下。下半幅是 13 个槽，标着 0 到 12，每个槽上一根柱，6 号最高，往两边越来越矮，0 号和 12 号没有柱。那条折线落进 8 号槽。一条绿色的钟形曲线贴着柱顶，峰在 6 号处。顶上写着「小球从这里落下」，底下写着「落进第几号槽，也就是向右的次数」](galton-board.svg)

这叫高尔顿板（Galton board）。高尔顿（Galton）在 1889 年的《自然遗传》（Natural Inheritance）里讲过它。小球每碰到一颗钉子，就往左或往右拐。

设往右的概率是$\frac12$，各排:term[相互独立]{id="math.probability.independent-events"}，这是理想化的板。小球落进几号槽，就是它在 12 排里往右拐了几次，服从$B\bigl(12,\frac12\bigr)$。折线画的是一个小球的路，它往右拐了 8 次。

柱高是计算机模拟的 1000 个小球落进各槽的个数。绿线照正态近似画：:term[期望]{id="math.probability.expectation"}是 6，:term[方差]{id="math.probability.variance"}是 3，再乘上 1000。哪一个小球往哪边拐，谁也说不准，成千个小球堆出的形状却几乎是定的。

## 例题

### 例 1　该问多少人

从很多人里独立、随机地抽$n$个人，问他们支不支持某项提案。支持的人占的比例$p$不知道，问出的比例记作$\hat p$。

要使$\hat p$和$p$相差不超过 3 个百分点的概率约有 95%，至少要问多少人？这个人数要对每个$p$都够用。给${\Phi(1.96)\approx0.975}$。

**为什么想到这么做**：$\hat p$就是讲解里的$\frac{S_n}n$，$S_n$服从:term[二项分布]{id="math.probability.binomial-distribution"}。把 3 个百分点换算成几个:term[标准差]{id="math.probability.standard-deviation"}，再用:term[棣莫弗-拉普拉斯定理]{id="math.probability.de-moivre-laplace-theorem"}。$p$不知道，就按最坏的$p$来算。

**推导**：$p$是 0 或 1 时，$\hat p$就等于$p$，不用算。下面设${0<p<1}$。

$\hat p$的标准差是$\sqrt{\frac{p(1-p)}n}$。总有${p(1-p)\le\frac14}$，所以它不超过$\frac1{2\sqrt n}$。0.03 至少是${0.03\times2\sqrt n=0.06\sqrt n}$个标准差。于是

$$
P(|\hat p-p|\le0.03)\ge P(|Z_n|\le0.06\sqrt n)\approx2\Phi(0.06\sqrt n)-1 .
$$

要右边不小于 0.95，就要${\Phi(0.06\sqrt n)\ge0.975}$，即${0.06\sqrt n\ge1.96}$。所以${n\ge1067.1}$，取${n=1068}$。

报道里的一千多人、3 个百分点、95%，就是这样配出来的。用计算机精确地算，${n=1068}$、${p=\frac12}$时这个概率约是 0.953，近似得很好。

式子里没有总人口。十几亿人和几百万人，要问的人一样多。实际的调查不会把同一个人问两遍，抽取并不独立。总人口比$n$大得多时，这点差别可以不管。

还要当心，这 3 个百分点只算了随机抽样的误差。实际里有人不接电话，有人不说真话，这些误差问再多的人也不会消掉，见[抽样：谁被看见了](lesson:math.statistics.selection-bias)。就算抽样完全理想，$p$接近$\frac12$时，平均二十次调查里也约有一次偏得超过 3 个百分点。

### 例 2　电梯会不会超载

一部电梯标着限载 1200 千克、16 人，正好是每人 75 千克。设乘客的体重:term[相互独立]{id="math.probability.independent-random-variables"}，分布相同，平均 70 千克，:term[标准差]{id="math.probability.standard-deviation"}15 千克，数是设的。

1. 站满 16 人时，总重超过 1200 千克的概率约是多少？给${\Phi(1.33)\approx0.908}$。
2. 只上 15 人呢？给${\Phi(2.58)\approx0.995}$。

**为什么想到这么做**：题目没给体重的分布，只给了平均和标准差。总重是许多个独立的量之和，:term[中心极限定理]{id="math.probability.central-limit-theorem"}正好只要这两个数。

**推导**：

1. 16 人总重的:term[期望]{id="math.probability.expectation"}是${16\times70=1120}$千克，标准差是${15\times\sqrt{16}=60}$千克。1200 比期望高${\frac{80}{60}\approx1.33}$个标准差，所以

   $$
   P(S_{16}>1200)\approx1-\Phi(1.33)\approx0.09 .
   $$

2. 15 人时，期望是 1050 千克，标准差是${15\sqrt{15}\approx58.1}$千克。1200 高出${\frac{150}{58.1}\approx2.58}$个标准差，概率约是${1-0.995=0.005}$。

平均体重比 75 千克轻，站满时仍约有一成的机会超载。少上一个人，这个机会就降到千分之五左右。超载的机会对人数这么敏感，是因为多一个人，期望就多 70 千克，标准差却几乎不动。

16、15 都不算大，近似得好不好，要看体重的分布离钟形有多远。体重的分布本来不太偏，结果大体可信。独立这一条更要当心：一支橄榄球队一起进电梯，体重就不是互不相干地抽出来的了。

## 常见误区

- 「$n$很大时，$S_n$近似服从:term[标准正态分布]{id="math.probability.standard-normal-distribution"}。」漏了:term[标准化]{id="math.probability.standardization"}。问 1068 个人、${p=\frac12}$时，支持的人数$S_n$在 534 上下，:term[标准差]{id="math.probability.standard-deviation"}约 16，离 0 远得很。近似服从标准正态分布的是$\frac{S_n-n\mu}{\sigma\sqrt n}$。
- 「${n\ge30}$就够大，可以放心用正态近似。」设$S_n$服从$B(30,\ 0.01)$，${P(S_n=0)=0.99^{30}\approx0.74}$。四分之三左右的概率压在 0 这一个取值上，右边只拖着几根矮柱，一点也不像钟形。

  30 对不太偏的分布常常够用，对很偏的分布远远不够。一般说来，分布越偏，要的$n$越大。
