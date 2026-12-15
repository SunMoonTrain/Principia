---
id: math.probability.poisson-distribution
title: |
  泊松分布
goal: |
  会用泊松分布计算稀有事件的概率，并知道它是二项分布的极限。
prerequisites: [math.calculus.taylor-series, math.probability.variance]
minutes: 34
summary: |
  泊松分布$P(X=k)=e^{-\lambda}\frac{\lambda^k}{k!}$的期望、方差都是$\lambda$；$p$小时它近似$B(n,p)$，$\lambda=np$。
status: reviewed
---

## 这一节要回答的问题

1898 年，博特基维茨（Ladislaus Bortkiewicz）整理了普鲁士军队里被马踢死的士兵人数。常被引用的是其中 10 个军团 20 年的记录，一个军团一年算一个「军团年」，共 200 个。一年里死了 0、1、2、3、4 人的军团年，依次有 109、65、22、3、1 个。

合起来是 122 人，平均每个军团年 0.61 人。只凭这一个平均数，能不能算出一个人也没死的军团年大约该有几个？被马踢死这样罕见、看不出规律的事，凭什么算得出来？

## 讲解

### 很多次机会，每次都很小

一个军团里有很多士兵，每人一年里被马踢死的机会都很小。设各人被踢死与否:term[相互独立]{id="math.probability.independent-events"}（independent），机会都是$p$，这是理想化的假设。每个士兵死没死是一次:term[伯努利试验]{id="math.probability.bernoulli-trial"}（Bernoulli trial）。$n$个士兵合起来，死亡人数就服从:term[二项分布]{id="math.probability.binomial-distribution"}（binomial distribution）$B(n,p)$，道理见[二项分布与几何分布](lesson:math.probability.discrete-distributions#def-binomial-distribution)。

$n$和$p$都不知道。知道的只是平均每个军团年死$0.61$人，也就是:term[期望]{id="math.probability.expectation"}（expectation）$np$大约是$0.61$（见[数学期望](lesson:math.probability.expectation#thm-binomial-expectation)）。$n$很大，$p$很小，乘积却不大。取定${\lambda=np}$，让$n$越来越大，$B\bigl(n,\frac\lambda n\bigr)$会变成什么样？

::anchor{id="thm-poisson-limit"}
**定理（泊松定理，Poisson limit theorem）**　设${\lambda>0}$，$k$是取定的非负整数，${n>\lambda}$时记${p=\frac\lambda n}$。则${n\to\infty}$时，${\binom nkp^k(1-p)^{n-k}\to e^{-\lambda}\frac{\lambda^k}{k!}}$。

读法：机会很多、每次的概率很小、平均次数取定时，二项分布取$k$的概率只由$\lambda$定。机会到底有多少次，几乎没有关系。

:::proof
**证明思路**：把${\binom nk=\frac{n(n-1)\cdots(n-k+1)}{k!}}$代进去，左边拆成四个因子之积：

$$
\begin{aligned}
\binom nk\Bigl(\frac\lambda n\Bigr)^k\Bigl(1-\frac\lambda n\Bigr)^{n-k}
&=\frac{n(n-1)\cdots(n-k+1)}{n^k}\cdot\frac{\lambda^k}{k!}\\
&\quad\cdot\Bigl(1-\frac\lambda n\Bigr)^n\cdot\Bigl(1-\frac\lambda n\Bigr)^{-k}.
\end{aligned}
$$

第一个因子是$k$个形如$1-\frac jn$的数之积，每个都趋于$1$。第四个因子是$k$个$\bigl(1-\frac\lambda n\bigr)^{-1}$之积，每个也趋于$1$。$k$是取定的，所以这两个因子都趋于$1$。

第三个因子令${t=-\frac\lambda n}$，写成$\bigl[(1+t)^{1/t}\bigr]^{-\lambda}$。${n\to\infty}$时${t\to0}$。由第二个重要极限（limit defining $e$，见[两个重要极限](lesson:math.calculus.special-limits#thm-e-limit)），方括号里趋于$e$。$u^{-\lambda}$在${u=e}$处连续，所以第三个因子趋于$e^{-\lambda}$。
:::

泊松定理里的$p$不必恰好取$\frac\lambda n$。只要$np$趋于$\lambda$，结论照样成立，证明见第 6 题。

### 泊松分布

::anchor{id="def-poisson-distribution"}
设${\lambda>0}$。取值为$0,1,2,\dots$、取各个值的概率为${P(X=k)=e^{-\lambda}\frac{\lambda^k}{k!}}$的分布（probability distribution），叫作参数为$\lambda$的:term[泊松分布]{id="math.probability.poisson-distribution"}（Poisson distribution），分布和它相同的:term[离散型随机变量]{id="math.probability.discrete-random-variable"}（discrete random variable）都说服从它。

这些数都是正的，${k=0}$时是$e^{-\lambda}$（${0!=1}$）。它们加起来是$1$：由$e^x$的泰勒级数（Taylor series，见[泰勒级数](lesson:math.calculus.taylor-series#thm-exp-sin-cos-series)），${\sum_{k=0}^{\infty}\frac{\lambda^k}{k!}=e^{\lambda}}$。

为什么这样定义：这些数正是泊松定理里的极限。很多次机会、每次的概率很小时，:term[二项分布]{id="math.probability.binomial-distribution"}取各个值的概率都近似是它们。近似得多好，下面再说。泊松（Siméon Denis Poisson）在 1837 年讨论法庭判决的书里得到了这个极限。

边界情况：泊松分布取每个非负整数的概率都大于$0$，二项分布却取不到$n$以上的数。一个军团一年死的人不会比士兵还多，泊松分布却给「死$100$人」也留了一点概率。这是近似带来的，小到可以不管：${\lambda=0.61}$时，取$10$以上的概率不到$10^{-8}$。

::anchor{id="thm-poisson-moments"}
**定理**　设$X$服从参数为$\lambda$的泊松分布，则${\E(X)=\lambda}$，${\Var(X)=\lambda}$。

:::proof
**证明**：各项都不小于$0$，级数收敛，:term[期望]{id="math.probability.expectation"}就存在。${k=0}$的项是$0$。${k\ge1}$时${\frac k{k!}=\frac1{(k-1)!}}$，令${j=k-1}$，

$$
\E(X)=\sum_{k=1}^{\infty}k\,e^{-\lambda}\frac{\lambda^k}{k!}=\lambda\sum_{j=0}^{\infty}e^{-\lambda}\frac{\lambda^j}{j!}=\lambda .
$$

照[方差与标准差](lesson:math.probability.variance#thm-binomial-variance)里求二项分布:term[方差]{id="math.probability.variance"}（variance）的办法，先求$\E\bigl(X(X-1)\bigr)$。${k\ge2}$时${\frac{k(k-1)}{k!}=\frac1{(k-2)!}}$，令${j=k-2}$。同样提出$\lambda^2$，得${\E\bigl(X(X-1)\bigr)=\lambda^2}$。

${X^2=X(X-1)+X}$，两项都有期望，由[逐项求期望那条定理](lesson:math.probability.expectation#thm-expectation-rules)的 (1)，${\E(X^2)=\lambda^2+\lambda}$。再由${\Var(X)=\E(X^2)-[\E(X)]^2}$，得${\Var(X)=\lambda}$。
:::

读法：$\lambda$就是平均发生的次数，开头的$0.61$可以直接拿来当$\lambda$。方差也是$\lambda$，:term[标准差]{id="math.probability.standard-deviation"}（standard deviation）是$\sqrt\lambda$，和平均次数之比是$\frac1{\sqrt\lambda}$。${\lambda=100}$时标准差只有平均数的一成，${\lambda=1}$时和平均数一样大：平均次数越少，相对的起伏越大。

### 近似得好不好

由[方差与标准差](lesson:math.probability.variance#thm-binomial-variance)，:term[二项分布]{id="math.probability.binomial-distribution"}$B(n,p)$的:term[方差]{id="math.probability.variance"}是$np(1-p)$。取${\lambda=np}$，参数为$\lambda$的:term[泊松分布]{id="math.probability.poisson-distribution"}和它:term[期望]{id="math.probability.expectation"}相同，方差却是$\lambda$。二项分布的方差只有它的$1-p$倍，$p$不小时，两个分布散开的程度差得明显，近似不会好。

方差相近，还推不出两个分布相近。$p$小时近似确实好，下面的定理说得确切。

::anchor{id="thm-poisson-error"}
**定理**　设${0<p<1}$，${\lambda=np}$，$S$是一些非负整数组成的任一集合。取值落在$S$里的概率，按$B(n,p)$算和按参数为$\lambda$的泊松分布算，相差不超过$p$。

这是定理，证明要用更多的工具，这里不证。读法：每次机会的概率$p$有多小，近似的误差就至多有多大。特别地，取每一个值的概率都相差不超过$p$。

要紧的是$p$小，光是$n$大不够。$p$不小而$n$很大时，二项分布另有近似的办法，见[中心极限定理](lesson:math.probability.central-limit-theorem)。

### 什么样的计数近似服从泊松分布

由上面两个定理，可以这样用：机会很多，各次的概率相同而且都很小，各次又互不相干。这时发生的次数近似服从:term[泊松分布]{id="math.probability.poisson-distribution"}，参数$\lambda$就是平均发生的次数。一页书上的错字是这样：每个字都可能印错，印错的机会很小。一个路口一个月的事故也是：来往的车很多，每辆车出事的机会很小。

一块放射性物质一分钟里衰变的原子数也是这样。原子多得数不清，每个原子在这一分钟里衰变的机会极小。这时连$n$和$p$各是多少都不必知道，只要知道平均次数$\lambda$。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-0.5, 12.5], y: [0, 0.52] }
sequences:
  - expr: "exp(-lam)*prod(j, 1, n, lam/j)"
    n: [0, 12]
    label: |
      参数为$\lambda$的泊松分布：$P(X=k)$
  - expr: "prod(j, 1, n, (N - j + 1)/j)*(lam/N)^n*(1 - lam/N)^(N - n)"
    n: [0, 12]
    label: |
      $B\bigl(n,\frac\lambda n\bigr)$：$P(X=k)$
sliders:
  - name: lam
    min: 0.8
    max: 4.8
    step: 0.5
    default: 2.3
    label: |
      平均次数$\lambda$
  - name: N
    min: 20
    max: 500
    step: 20
    default: 20
    label: |
      试验次数$n$
:::

横轴是$k$（图上写作 n），两个滑块调平均次数$\lambda$和试验次数$n$。蓝点是参数为$\lambda$的:term[泊松分布]{id="math.probability.poisson-distribution"}，橙点是:term[二项分布]{id="math.probability.binomial-distribution"}$B\bigl(n,\frac\lambda n\bigr)$。把$n$往大拖，橙点向蓝点靠拢：照上面估计误差的定理，两者相差不超过$\frac\lambda n$。

${n=20}$、$\lambda$拖到最大时，两串点差得最明显：橙点的峰比蓝点的高，两边落得也快。这是因为二项分布的:term[方差]{id="math.probability.variance"}小了一个因子$1-p$，取值挤得更紧。

## 例题

### 例 1　马踢死人的记录

接开头的问题：照:term[泊松分布]{id="math.probability.poisson-distribution"}算，200 个军团年里死 0、1、2、3、4 人的各该有几个？和记录比一比。

**为什么想到这么做**：死亡人数由很多个小机会合起来，近似服从泊松分布。它的:term[期望]{id="math.probability.expectation"}就是$\lambda$，所以用记录里的平均人数来定$\lambda$。

**推导**：取${\lambda=\frac{122}{200}=0.61}$，${P(X=0)=e^{-0.61}\approx0.5434}$。设各军团年互不相干，死$0$人的军团年个数服从:term[二项分布]{id="math.probability.binomial-distribution"}${B\bigl(200,\ P(X=0)\bigr)}$。由[二项分布的期望](lesson:math.probability.expectation#thm-binomial-expectation)，平均是${200P(X=0)\approx108.7}$个。别的人数同样算，$200e^{-0.61}\frac{0.61^k}{k!}$列成表：

| 一年死的人数 | 0 | 1 | 2 | 3 | 4 | 5 以上 |
| --- | --- | --- | --- | --- | --- | --- |
| 记录的军团年数 | 109 | 65 | 22 | 3 | 1 | 0 |
| 照泊松分布算的平均个数 | 108.7 | 66.3 | 20.2 | 4.1 | 0.6 | 0.1 |

只拿平均数这一个数定了$\lambda$，五档的个数就都对上了，差得最多的一档也不到 2 个。不过$\lambda$是从同一组记录里估出来的，这不是事先的预言。它说明的是分布的形状合得上。要更有说服力，得拿没用来定$\lambda$的记录去对。

### 例 2　头奖有几注中

双色球从 33 个红球里选 6 个、16 个蓝球里选 1 个，全选对才中头奖。设某一期卖出 3000 万注，每注都随机选号，各注之间互不相干。这一期头奖一注也没人中的概率是多少？两注以上中的呢？

**为什么想到这么做**：每注中头奖的概率极小，注数极多，中头奖的注数服从$B(n,p)$。$p$小到这个地步，用:term[泊松分布]{id="math.probability.poisson-distribution"}算，误差由上面估计误差的定理管住。

**推导**：一注的选法有${\binom{33}6\times16=17721088}$种，随机选号时每种等可能。所以每注中头奖的概率是${p=\frac1{17721088}\approx5.6\times10^{-8}}$。${\lambda=np=\frac{3\times10^7}{17721088}\approx1.69}$，两种算法的概率至多差$p$，可以不管。

没人中的概率是${e^{-\lambda}\approx0.184}$。要是每期都这样卖、这样选号，大约每五六期就有一期没人中头奖。两注以上中的概率是

$$
1-e^{-\lambda}(1+\lambda)\approx0.505 ,
$$

照同样的设定，略多于一半的期数里，头奖要由好几注来分。

「每注随机选号」是理想化。实际上很多人自己挑号，爱选生日、连号这类号码，只有机选的号才接近随机。同一个号还能一次买好几倍。

这样中头奖的注数会扎堆。没人中的期数会比这里算的多，买了好几倍的号一中就是好几注。

## 常见误区

- 「$\lambda$是一次发生的概率。」$\lambda$是平均发生的次数，可以大于$1$：例 2 的就约是$1.69$。它也不是$P(X=1)$：${\lambda=0.61}$时，${P(X=1)=0.61e^{-0.61}\approx0.331}$。
- 「:term[泊松分布]{id="math.probability.poisson-distribution"}只用来数一段时间里发生了几次。」例 2 数的是一期彩票里中头奖的注数，一页书上的错字也是这样。要的是很多次各自很少发生的机会，不必排在时间里。
- 「:term[方差]{id="math.probability.variance"}等于:term[期望]{id="math.probability.expectation"}，就是泊松分布。」不对：一个随机变量取$0$、$2$的概率各是一半，期望、方差就都是$1$，可它只取两个值。
