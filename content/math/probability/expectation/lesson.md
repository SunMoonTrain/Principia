---
id: math.probability.expectation
title: |
  数学期望
goal: |
  会求离散型随机变量的期望，并用$\E\bigl(g(X)\bigr)=\sum_kg(x_k)p_k$求它的函数的期望。
prerequisites: [math.probability.discrete-distributions, math.calculus.comparison-tests, math.calculus.lhopital]
minutes: 36
summary: |
  离散型时$\E(X)=\sum_kx_kp_k$，$\E\bigl(g(X)\bigr)=\sum_kg(x_k)p_k$；取值有一列时要求绝对值的和收敛。
status: reviewed
---

## 这一节要回答的问题

1943 年，美国要给大批应征的士兵验血，查有没有梅毒。经济学家多夫曼（Robert Dorfman）提议：把几个人的血样混在一起验一次。结果是阴性，这几个人就都没病。结果是阳性，再逐个重验。

碰上阳性，比一开始就逐个验还多一次。这样做到底是省了还是费了？有时一次就完，有时要好几次，「平均要验几次」该怎样算？

## 讲解

### 数学期望

商场里摸一次奖，中 100 元的概率（probability）是$0.01$，中 10 元的概率是$0.1$，别的时候什么也没有。一次一次地摸下去，平均每次得多少钱？

摸$n$次，有$n_1$次中 100 元，$n_2$次中 10 元。平均每次得$100\cdot\frac{n_1}n+10\cdot\frac{n_2}n$元。$n$很大时，:term[频率]{id="math.probability.relative-frequency"}（relative frequency）稳定在概率附近，平均每次大约得

$$
100\times0.01+10\times0.1=2
$$

元。办法就是每个取值乘上它的概率，再加起来。

::anchor{id="def-expectation"}
设:term[离散型随机变量]{id="math.probability.discrete-random-variable"}（discrete random variable）$X$的不同取值是$x_1,x_2,\dots$，${p_k=P(X=x_k)}$。取值有限个时，$\sum_kx_kp_k$叫作$X$的:term[数学期望]{id="math.probability.expectation"}（expectation），简称期望，也叫均值（mean），记作$\E(X)$。取值有一列时，只在$\sum_{k=1}^{\infty}|x_k|p_k$收敛时规定${\E(X)=\sum_{k=1}^{\infty}x_kp_k}$，不收敛就说$X$没有期望。

读法：每个取值占多大比重，就看它有多大机会出现。照频率的说法，同一个试验做很多次，平均每次大约得到这个数。

为什么这样定义：这是以概率为权的加权平均。各个取值的机会相等时，它就是算术平均。期望只由:term[分布列]{id="math.probability.probability-mass-function"}（probability mass function）决定，所以也说一个分布（probability distribution）的期望。课本把它写作$E(X)$，物理书里常写作$\langle X\rangle$。

边界情况：期望不必是$X$的一个取值。均匀骰子的点数，期望是${\frac{1+2+\cdots+6}6=3.5}$。

### 什么时候没有期望

取值有一列时，$x_1,x_2,\dots$怎样编号是随意的，:term[期望]{id="math.probability.expectation"}不该跟着编号变。定义里要$\sum|x_k|p_k$收敛，就是为了这个。

把正的部分和负的部分分开：记${a_k=\max(x_k,0)\,p_k}$，${b_k=\max(-x_k,0)\,p_k}$，则

$$
x_kp_k=a_k-b_k,\qquad |x_k|p_k=a_k+b_k .
$$

$\sum a_k$、$\sum b_k$都是正项级数（series of nonnegative terms），部分和都不超过$\sum|x_k|p_k$。所以它们都收敛（见[比较判别法与积分判别法](lesson:math.calculus.comparison-tests#thm-bounded-partial-sums)），${\sum x_kp_k=\sum a_k-\sum b_k}$。

正项级数换了次序，新级数前若干项的和总不超过原来的和，反过来也一样，所以和不变。于是期望和编号无关。同样的道理，正项级数的项怎样分组相加，和也都不变。

这个条件说的是级数$\sum_kx_kp_k$:term[绝对收敛]{id="math.calculus.absolute-convergence"}（absolute convergence）。不加会怎样？设${k=1,2,\dots}$时，${P\bigl(X=(-1)^{k+1}\frac{2^k}k\bigr)=\frac1{2^k}}$。这时

$$
\sum_kx_kp_k=1-\frac12+\frac13-\frac14+\cdots .
$$

它收敛，可换个次序相加，和能变成原来的一半（见[交错级数与绝对收敛](lesson:math.calculus.alternating-series)）。这样的$X$没有期望。

取值都是正数，期望也可以不存在。设${P(X=k)=\frac1{k(k+1)}}$（${k=1,2,\dots}$），它们加起来是$1$（见[无穷级数与收敛](lesson:math.calculus.series)例 1）。可是

$$
\sum_kk\cdot\frac1{k(k+1)}=\sum_k\frac1{k+1}
$$

是调和级数（harmonic series）去掉第一项，发散。大的取值虽然难得出现，它们乘上概率再加起来，却加不出一个有限的数。

### 两个分布的期望

:term[两点分布]{id="math.probability.bernoulli-distribution"}（Bernoulli distribution）的:term[期望]{id="math.probability.expectation"}是${1\cdot p+0\cdot(1-p)=p}$。:term[$n$重伯努利试验]{id="math.probability.repeated-bernoulli-trials"}（$n$ repeated Bernoulli trials）里平均成功几次？一次次做下去，等到第一次成功平均要做几次？

::anchor{id="thm-binomial-expectation"}
**定理**　$X$服从参数为$n$、$p$的:term[二项分布]{id="math.probability.binomial-distribution"}（binomial distribution）时，${\E(X)=np}$。

:::proof
**证明**：${k=0}$的项是$0$。${k\ge1}$时，用${k\binom nk=n\binom{n-1}{k-1}}$（见[二项式定理](lesson:math.probability.binomial-theorem#thm-choose-leader)）把因数$k$换掉：

$$
\begin{aligned}
\E(X)&=\sum_{k=1}^nk\binom nkp^k(1-p)^{n-k}\\
&=np\sum_{k=1}^n\binom{n-1}{k-1}p^{k-1}(1-p)^{n-k}\\
&=np\bigl(p+(1-p)\bigr)^{n-1}=np.
\end{aligned}
$$

最后一步令${j=k-1}$，用:term[二项式定理]{id="math.probability.binomial-theorem"}（binomial theorem）。
:::

读法：每次成功的机会是$p$，做$n$次，平均成功的次数就是两者相乘。

::anchor{id="thm-geometric-expectation"}
**定理**　$X$服从参数为$p$的:term[几何分布]{id="math.probability.geometric-distribution"}（geometric distribution）时，${\E(X)=\frac1p}$。

:::proof
**证明**：记${q=1-p}$，则${0<q<1}$。令${T_n=\sum_{k=1}^nkq^{k-1}}$。错位相减，

$$
T_n-qT_n=1+q+\cdots+q^{n-1}-nq^n=\frac{1-q^n}p-nq^n.
$$

${n\to\infty}$时${q^n\to0}$。$nq^n$也趋于$0$，理由如下。记${a=\ln\frac1q}$，它大于$0$，并且${nq^n=\frac n{e^{an}}}$。

${x\to+\infty}$时，$\frac x{e^{ax}}$的分子、分母各求一次导，得$\frac1{ae^{ax}}$，它趋于 0。由[洛必达法则](lesson:math.calculus.lhopital#thm-lhopital)，${\frac x{e^{ax}}\to0}$。让$x$只取正整数，得${nq^n\to0}$（[二项式定理](lesson:math.probability.binomial-theorem)第 6 题用别的办法证过）。

于是${pT_n=T_n-qT_n\to\frac1p}$，${T_n\to\frac1{p^2}}$，即${\sum_{k=1}^{\infty}kq^{k-1}=\frac1{p^2}}$。各项都是正的，所以$\sum_k|x_k|p_k$就是$p\sum_kkq^{k-1}$，它收敛。所以${\E(X)=p\cdot\frac1{p^2}=\frac1p}$。
:::

读法：成功的机会是几分之一，平均就要做几次。掷一颗均匀的骰子，平均要掷 6 次才第一次出六点。成功的概率越小，等得越久。

### 随机变量的函数的期望

求$\E(X^2)$，照定义要先求$X^2$的:term[分布列]{id="math.probability.probability-mass-function"}。设$X$取$-1,0,2$的概率依次是$0.3,0.5,0.2$，列成表：

| $X$ | $-1$ | $0$ | $2$ |
| --- | --- | --- | --- |
| $X^2$ | $1$ | $0$ | $4$ |
| 概率 | $0.3$ | $0.5$ | $0.2$ |

所以

$$
\E(X^2)=1\times0.3+0\times0.5+4\times0.2=1.1,
$$

也就是拿$X$的各个概率去乘$x_k^2$，再相加。

把最后一个取值从$2$换成$1$，概率不变。这时$X^2$取$1$的概率由两处合成，是$0.3+0.2$。可是$1\times(0.3+0.2)$和$1\times0.3+1\times0.2$是一回事，照样不必先求$X^2$的分布列。

::anchor{id="thm-function-expectation"}
**定理**　设:term[离散型随机变量]{id="math.probability.discrete-random-variable"}$X$的不同取值是$x_1,x_2,\dots$，${p_k=P(X=x_k)}$，$g$在每个$x_k$处都有定义，取实数值。$X$的取值有限个，或者$\sum_k|g(x_k)|p_k$收敛时，${\E\bigl(g(X)\bigr)=\sum_kg(x_k)p_k}$。取值有一列而这个级数发散时，$g(X)$没有:term[期望]{id="math.probability.expectation"}。

读法：求$g(X)$的平均，概率还用$X$的，把每个取值换成它的函数值就行。

:::proof
**证明思路**：设$y$是$g(X)$的一个取值。${\{g(X)=y\}}$由那些${g(x_k)=y}$的${\{X=x_k\}}$并成。由[随机变量与分布列](lesson:math.probability.random-variables#thm-distribution-sum)，

$$
y\,P\bigl(g(X)=y\bigr)=\sum_{g(x_k)=y}g(x_k)p_k .
$$

对各个取值$y$相加，就是把$\sum_kg(x_k)p_k$的项按$g(x_k)$的值分组求和。

取值有一列时，用正项级数怎样分组和都不变。先用在$|g(x_k)|p_k$上，知道两边一起收敛，或者一起发散。收敛时，再分别用在正、负两部分上。
:::

边界情况：$X$没有期望时，$g(X)$也可以有。仍取${P(X=k)=\frac1{k(k+1)}}$的$X$，这时${\E\bigl(\frac1X\bigr)=\sum_k\frac1{k^2(k+1)}}$。各项不超过$\frac1{k(k+1)}$，由比较判别法（comparison test），这个级数收敛。

::anchor{id="thm-expectation-rules"}
**定理**　设$X$是离散型随机变量，$g(X)$、$h(X)$都有期望，$a$、$b$是常数。(1) ${\E\bigl(ag(X)+bh(X)\bigr)=a\E\bigl(g(X)\bigr)+b\E\bigl(h(X)\bigr)}$；特别地，$X$有期望时，${\E(aX+b)=a\E(X)+b}$。(2) 对$X$的每个取值$x$都有${g(x)\le h(x)}$时，${\E\bigl(g(X)\bigr)\le\E\bigl(h(X)\bigr)}$。(3) 对每个事件（event）$A$，${\E(\mathbf 1_A)=P(A)}$。

读法：

- (1) 先乘常数、先相加，再求平均，和先求平均再乘、再加，结果一样。
- (2) 处处不比别人大，平均也不比别人大。
- (3) 事件发生记 1、不发生记 0，平均下来就是它的概率。

:::proof
**证明**：(1) 取值有一列时，先看收敛。${|ag(x)+bh(x)|\le|a||g(x)|+|b||h(x)|}$，由比较判别法，$\sum_k|ag(x_k)+bh(x_k)|p_k$收敛。

由${\E\bigl(g(X)\bigr)=\sum_kg(x_k)p_k}$那条定理，$ag(X)+bh(X)$的期望是$\sum_k\bigl(ag(x_k)+bh(x_k)\bigr)p_k$。收敛的级数可以逐项相加、乘常数，它就是$a\E\bigl(g(X)\bigr)+b\E\bigl(h(X)\bigr)$。

取${g(x)=x}$、${h(x)=1}$，因为${\sum_kp_k=1}$，就得到后一个等式。

(2) 由 (1)，${\E\bigl(h(X)\bigr)-\E\bigl(g(X)\bigr)=\sum_k\bigl(h(x_k)-g(x_k)\bigr)p_k}$。各项都不小于$0$，和也不小于$0$。

(3) 指示函数（indicator function）$\mathbf 1_A$取 1 的概率是$P(A)$（见[随机变量与分布列](lesson:math.probability.random-variables)）。取 0 的那一项乘出来是 0。
:::

这里相加的都是同一个$X$的函数。两个不同的随机变量相加，见[期望的线性性](lesson:math.probability.linearity-of-expectation)。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 61], y: [0, 7.2] }
functions:
  - expr: "1/p + 0*x"
    label: |
      $\frac1p$
sequences:
  - expr: "sum(k, 1, n, k*p*(1 - p)^(k - 1))"
    n: [1, 60]
    label: |
      $\sum_{k=1}^nkp(1-p)^{k-1}$
sliders:
  - name: p
    min: 0.15
    max: 0.85
    step: 0.1
    default: 0.25
    label: |
      成功的概率$p$
:::

横轴是加到第几项（图上写作 x）。橙点是:term[几何分布]{id="math.probability.geometric-distribution"}的:term[期望]{id="math.probability.expectation"}那个级数的部分和，蓝线是$\frac1p$。

部分和一路增加，贴近蓝线。每次加上的是$kp(1-p)^{k-1}$：$k$在变大，$(1-p)^{k-1}$在变小。后者终究压过前者，加的越来越少。把$p$往小拖，蓝线变高，要加更多项才靠近它。

## 例题

### 例 1　进多少货

一种点心每天的需求量$X$（份）取$2,3,4$的概率依次是$0.3,0.5,0.2$。每份进价 4 元、售价 10 元，当天卖不掉的就作废。每天进 2、3、4 份，平均每天的利润各是多少？进几份最好？

**为什么想到这么做**：进$m$份时，卖出的是$X$和$m$中较小的一个。利润是$10\min(X,m)-4m$，它是$X$的函数。用${\E\bigl(g(X)\bigr)=\sum_kg(x_k)p_k}$来求，常数$4m$可以单独提出来。

**推导**：进 2 份时总能卖光，利润总是${20-8=12}$元。

进 3 份时，$X$是 2 就只卖出 2 份，其余时候卖出 3 份。平均卖出${2\times0.3+3\times0.7=2.7}$份，平均利润是${27-12=15}$元。

进 4 份时，卖出的就是$X$份。平均卖出${2\times0.3+3\times0.5+4\times0.2=2.9}$份，平均利润是${29-16=13}$元。

所以进 3 份最好。多进一份多花 4 元，卖得掉才多收 10 元。第 4 份卖得掉的概率只有$0.2$，平均只多收 2 元，不划算。

### 例 2　混在一起验血

回到开头的办法。设一批人每人患病的概率都是$0.1$，各人患病与否:term[相互独立]{id="math.probability.independent-events"}（independent）。又设混在一起也验得准，这是理想化。

每 4 个人的血样混在一起先验一次，阳性再逐个各验一次。平均每 4 个人要验几次？和逐个验比，省了多少？

**为什么想到这么做**：验的次数只有 1 和 5 两种，写出:term[分布列]{id="math.probability.probability-mass-function"}就能求:term[期望]{id="math.probability.expectation"}。

**推导**：4 个人都没病的概率是${0.9^4=0.6561}$。所以验的次数$X$取 1 的概率是$0.6561$，取 5 的概率是$0.3439$，

$$
\E(X)=1\times0.6561+5\times0.3439=2.3756 .
$$

逐个验要 4 次。平均每 4 个人省约$1.62$次，只要原来的$59\%$左右。

开头的问题有了答案。碰上阳性是多验一次，可是六成半的时候一次就完，省下三次。平均下来，这样做是省的。

这也要看患病的人多不多。每人患病的概率要是$0.3$，同样的算法得${5-4\times0.7^4\approx4.04}$次，反倒费了一点。

## 常见误区

- 「:term[期望]{id="math.probability.expectation"}就是最可能出现的值。」不对：期望是以概率为权的平均，可以根本取不到，均匀骰子的期望$3.5$就不是点数。例 2 里最可能验 1 次，期望却约是$2.38$次。
- 「${\E\bigl(g(X)\bigr)=g\bigl(\E(X)\bigr)}$。」一般不对。设$X$取 1、3 的概率各是一半，则${\E\bigl(\frac1X\bigr)=\frac12\bigl(1+\frac13\bigr)=\frac23}$，而${\frac1{\E(X)}=\frac12}$。$g(x)$是一次函数$ax+b$时它成立，见讲解里逐项求期望的定理。
- 「尖括号、字母上的横线，都表示期望。」要看是对什么平均。

  热学的$\langle v^2\rangle$是同一时刻对所有分子求平均（见[气体动理论](lesson:physics.thermal-physics.kinetic-theory)）。等可能（equally likely）地任挑一个分子，它的$v^2$的期望就等于这个平均。量子力学的:term[期望值]{id="physics.quantum-mechanics.expectation-value"}（expectation value）$\langle x\rangle$，就是测量值的期望。

  牛顿力学里，字母上的横线常是对时间平均，如:term[平均力]{id="physics.newtonian-mechanics.average-force"}（average force）$\bar{\vb F}$。线性代数[最小二乘法](lesson:math.linear-algebra.least-squares)第 5 题的$\bar y$，是数据的算术平均。
