---
id: math.probability.conditional-expectation
title: |
  条件分布与条件期望
goal: |
  会求条件分布和条件期望，并用全期望公式分情况计算期望。
prerequisites: [math.probability.joint-distributions, math.probability.bayes, math.probability.linearity-of-expectation]
minutes: 57
summary: |
  离散型的$X$有期望，$A_i$两两互斥、并成$\Omega$、概率都为正时，${\E(X)=\sum_i\E(X\mid A_i)P(A_i)}$。
status: reviewed
---

## 这一节要回答的问题

一只猴子在 26 个字母的键盘上乱敲。每一下敲哪个字母都等可能，各下之间互不影响。等它敲出相连的「AB」，平均要敲多少下？等「AA」呢？

任意相连的两下，是「AB」的概率（probability）是$\frac1{676}$，是「AA」的也是。两种等待，平均要敲的下数会不一样吗？

## 讲解

### 条件分布

超市里，推购物车的顾客看上去比提篮子的买得多。随便挑一位来结账的顾客，推车记${Y=1}$，提篮记${Y=0}$。$X$记他这一单的消费（元），为了好算只分三档，:term[联合分布列]{id="math.probability.joint-probability-mass-function"}（joint probability mass function）设为下表：

| | ${X=20}$ | ${X=50}$ | ${X=100}$ | 行和 |
| --- | --- | --- | --- | --- |
| 提篮（${Y=0}$） | $0.40$ | $0.15$ | $0.05$ | $0.6$ |
| 推车（${Y=1}$） | $0.10$ | $0.15$ | $0.15$ | $0.4$ |
| 列和 | $0.5$ | $0.3$ | $0.2$ | $1$ |

只看推车的顾客，就是在${\{Y=1\}}$发生的条件下看$X$。三档的:term[条件概率]{id="math.probability.conditional-probability"}（conditional probability）是这一行各格除以行和，依次是$0.25$、$0.375$、$0.375$。它们加起来是$1$，又是一个:term[分布列]{id="math.probability.probability-mass-function"}（probability mass function）。推车的顾客里，花 100 元的占三成多，全体顾客里只占两成。

::anchor{id="def-conditional-distribution"}
设$A$是事件（event），${P(A)>0}$，$X$是随机变量（random variable）。用条件概率${P(\cdot\mid A)}$代替$P$求出的$X$的分布（probability distribution），叫作在$A$发生的条件下$X$的:term[条件分布]{id="math.probability.conditional-distribution"}（conditional distribution）。$X$是:term[离散型随机变量]{id="math.probability.discrete-random-variable"}（discrete random variable）时，它由各个${P(X=x_j\mid A)}$给出，叫作条件分布列，$x_j$是$X$的不同取值。$Y$也是离散型、${P(Y=y_k)>0}$时，取${A=\{Y=y_k\}}$，条件分布列是${P(X=x_j\mid Y=y_k)=\frac{p_{jk}}{P(Y=y_k)}}$，$p_{jk}$是联合分布列。

为什么这样定义：由[条件概率也满足概率的公理](lesson:math.probability.conditional-probability#thm-conditional-axioms)，${P(\cdot\mid A)}$也是一个概率，所以条件分布列确实是一个分布列。知道了$A$发生，只是换一个概率来看同一个$X$。读法：只看$A$发生的那些情形时，$X$取各个值的比例。边界情况：取${A=\Omega}$，得到的就是$X$本来的分布列。

### 条件概率密度

两位顾客在开门后的一小时里各自随机进店，进店是第几分钟记作$U$、$V$。设两者:term[相互独立]{id="math.probability.independent-random-variables"}（independent），都服从$[0,60]$上的:term[均匀分布]{id="math.probability.uniform-distribution"}（uniform distribution）。先到、后到的时刻记作$S$、$T$。已知后到的那位在第$t$分钟进店，先到的那位平均在第几分钟？

由[判定独立的那条定理](lesson:math.probability.joint-distributions#thm-independence-criteria)的 (3)，$(U,V)$的:term[联合密度]{id="math.probability.joint-density"}（joint probability density）在正方形上是$\frac1{3600}$。$(S,T)$落进三角形${0<s<t<60}$里的小矩形，就是$(U,V)$落进它或它关于对角线的镜像。所以$(S,T)$的联合密度在三角形上是$\frac1{1800}$，在别处是$0$。$T$的:term[边缘密度]{id="math.probability.marginal-distribution"}（marginal density）是${f_T(t)=\frac t{1800}}$，${0<t\le60}$。

难处在于${\{T=t\}}$的概率是$0$，:term[条件概率]{id="math.probability.conditional-probability"}的定义要除以它，用不上。退一步，取小的正数$h$，看${t<T\le t+h}$。设${0\le s<t}$、${t+h\le60}$，用联合密度积出分子、分母：

$$
P(S\le s\mid t<T\le t+h)=\frac{sh/1800}{(2th+h^2)/3600}=\frac{2s}{2t+h}.
$$

${h\to0^+}$时它趋于$\frac st$，先到的那位大致均匀地落在$(0,t)$里。

一般地，设联合密度$f$在横线${Y=y}$上除有限个点外都连续。又设$f_Y$在$y$处连续，${f_Y(y)>0}$。这时${P(X\le x\mid y<Y\le y+h)}$趋于${\int_{-\infty}^x\frac{f(u,y)}{f_Y(y)}\,\dd u}$，这里不证。两位顾客的例子里，$f$在横线${T=t}$上只在两个端点间断，$f_T$也连续，合这些条件。

::anchor{id="def-conditional-density"}
设$X$、$Y$有联合密度$f$，${f_Y(y)>0}$。$x$的函数${f_{X\mid Y}(x\mid y)=\frac{f(x,y)}{f_Y(y)}}$叫作在${Y=y}$的条件下$X$的:term[条件概率密度]{id="math.probability.conditional-distribution"}（conditional probability density），简称条件密度。以它为:term[密度]{id="math.probability.probability-density"}（probability density）的分布，叫作给定${Y=y}$时$X$的条件分布，记${P(X\in S\mid Y=y)=\int_Sf_{X\mid Y}(x\mid y)\,\dd x}$，$S$是区间。

为什么这样定义：上面的极限说明，给$Y$留一小段余地再让它缩小，条件概率就趋于条件密度给出的值。所以条件密度是重新下的定义，不是由条件概率的公式算出来的。它不取负值，对$x$积分得$1$，确实是一个密度。

读法：把联合密度沿横线${Y=y}$切下一条，再按比例放大，使它下面的面积是$1$。边界情况：${f_Y(y)=0}$处没有定义，例子里${t\le0}$或${t>60}$就是这样。两者独立时，取${f(x,y)=f_X(x)f_Y(y)}$，条件密度就是$f_X$。

由[联合密度](lesson:math.probability.joint-distributions#def-joint-density)的边界情况，把$f$在横线${y=y_0}$的一段上改成别的非负数，只要仍有界，就仍是联合密度，概率都不变。${f_{X\mid Y}(\cdot\mid y_0)}$却可以跟着变。所以单独一个$y_0$处的条件密度，:term[联合分布]{id="math.probability.joint-distribution"}（joint distribution）本身定不下来。要么取在那里连续的联合密度，要么把各个$y$合起来用。

例子里，${f_{S\mid T}(s\mid t)=\frac{1/1800}{t/1800}=\frac1t}$，${0<s<t}$，先到的那位在$(0,t)$上服从均匀分布。

模型里常反过来给：先给出$Y$的密度，再给出$X$的条件密度$g(x\mid y)$。意思就规定为联合密度是${f_Y(y)\,g(x\mid y)}$，要合联合密度的约定。由它求出的边缘密度和条件密度，正是$f_Y$和$g$。

区域上的概率可以一条横线一条横线地算。设$D$是联合密度那一节里那样的区域，横线${Y=y}$截出的部分$D_y$由有限个区间组成，则

$$
P\bigl((X,Y)\in D\bigr)=\int_{-\infty}^{+\infty}P(X\in D_y\mid Y=y)\,f_Y(y)\,\dd y ,
$$

${f_Y(y)=0}$处被积函数按$0$算。这就是把二重积分化成先对$x$积分的累次积分，这里不细证。它像:term[全概率公式]{id="math.probability.law-of-total-probability"}（law of total probability），只是求和换成了积分。

### 条件期望

::anchor{id="def-conditional-expectation"}
设${P(A)>0}$，按$X$在$A$发生的条件下的:term[条件分布]{id="math.probability.conditional-distribution"}求出的:term[期望]{id="math.probability.expectation"}（expectation），叫作在$A$发生的条件下$X$的:term[条件期望]{id="math.probability.conditional-expectation"}（conditional expectation），记作${\E(X\mid A)}$。离散型时${\E(X\mid A)=\sum_jx_j\,P(X=x_j\mid A)}$，要求${\sum_j|x_j|\,P(X=x_j\mid A)}$收敛，不收敛就说它不存在。条件分布有:term[密度]{id="math.probability.probability-density"}$g$时，${\E(X\mid A)=\int_{-\infty}^{+\infty}xg(x)\,\dd x}$，要求$|x|g(x)$的积分收敛。取${A=\{Y=y_k\}}$得${\E(X\mid Y=y_k)}$；有:term[联合密度]{id="math.probability.joint-density"}时，规定${\E(X\mid Y=y)=\int_{-\infty}^{+\infty}x\,f_{X\mid Y}(x\mid y)\,\dd x}$，也要求绝对值的积分收敛。

读法：只看$A$发生的那些情形时，$X$的平均。

为什么这样定义：条件分布也是分布，它的期望照[数学期望](lesson:math.probability.expectation#def-expectation)的定义来求，要求收敛的理由也一样。超市里，${\E(X\mid Y=1)=20\times0.25+50\times0.375+100\times0.375=61.25}$，同样算出${\E(X\mid Y=0)\approx34.17}$。知道顾客推着车，估他这一单花 61 元多，提着篮子只估 34 元多。

两位顾客的例子里，条件分布是$(0,t)$上的:term[均匀分布]{id="math.probability.uniform-distribution"}，由[连续型随机变量与概率密度](lesson:math.probability.continuous-distributions#thm-uniform-moments)定理 2，${\E(S\mid T=t)=\frac t2}$。后到的那位在第$t$分钟进店，先到的那位平均在第$\frac t2$分钟。

边界情况：离散型的$X$有期望时，各个${\E(X\mid A)}$都存在，因为${P(X=x_j\mid A)\le\frac{P(X=x_j)}{P(A)}}$，再用比较判别法（comparison test）。反过来不行，后面有例子。

::anchor{id="def-conditional-expectation-variable"}
设$X$、$Y$都是离散型，$X$有期望，于是各个${\E(X\mid Y=y)}$都存在。令${h(y)=\E(X\mid Y=y)}$，${P(Y=y)=0}$处令${h(y)=0}$。$h(Y)$的取值能排成一列，${\{h(Y)\le z\}}$是使${h(y_k)\le z}$的那些${\{Y=y_k\}}$的可数并（countable union），所以$h(Y)$是:term[离散型随机变量]{id="math.probability.discrete-random-variable"}，记作${\E(X\mid Y)}$。$Y$取$y$时，它取${\E(X\mid Y=y)}$。

为什么这样定义：还没看到$Y$时，按$Y$估出的平均也是随机的。超市里，${\E(X\mid Y)}$提篮时约是$34.17$，推车时是$61.25$。读法：它是看了$Y$以后对$X$的平均作出的估计。边界情况：$Y$是常数时，它就是$\E(X)$。

### 全期望公式

超市里，先分别求两种顾客的平均消费，再按两种顾客的比例加权：

$$
0.6\times\frac{205}6+0.4\times61.25=20.5+24.5=45 .
$$

这正是全体顾客的平均消费$\E(X)$，由列和算出也是$45$。一般地有下面的定理。

::anchor{id="thm-total-expectation"}
**定理（:term[全期望公式]{id="math.probability.law-of-total-expectation"}，law of total expectation）**　(1) 设:term[离散型随机变量]{id="math.probability.discrete-random-variable"}$X$有:term[期望]{id="math.probability.expectation"}，事件$A_1,A_2,\dots$（有限个或一列）:term[两两互斥]{id="math.probability.pairwise-exclusive"}（pairwise mutually exclusive），并起来是$\Omega$，概率都大于$0$，则${\E(X)=\sum_i\E(X\mid A_i)\,P(A_i)}$。(2) 设$X$、$Y$都是离散型，$X$有期望，则${\E(X)=\sum_k\E(X\mid Y=y_k)\,P(Y=y_k)}$，只对${P(Y=y_k)>0}$的$k$求和。(3) 设$X$、$Y$有:term[联合密度]{id="math.probability.joint-density"}，$X$有期望，并且对${f_Y(y)>0}$的每个$y$，${\E(X\mid Y=y)}$都存在，则${\E(X)=\int_{-\infty}^{+\infty}\E(X\mid Y=y)\,f_Y(y)\,\dd y}$，${f_Y(y)=0}$处被积函数按$0$算。

读法：先分情况求平均，再按各情况的概率加权平均，就是总的平均。离散型时，(2) 也写成${\E\bigl(\E(X\mid Y)\bigr)=\E(X)}$：估计值的平均就是$X$的平均。

:::proof
**证明思路**：(1) 由上面的边界情况，各个${\E(X\mid A_i)}$都存在。右边乘出来是${\sum_i\sum_jx_j\,P(\{X=x_j\}\cap A_i)}$。各项取绝对值，先对$i$加，由:term[可数可加性]{id="math.probability.countable-additivity"}（countable additivity）得$\sum_j|x_j|P(X=x_j)$，收敛。所以两重级数可以先对$i$加，理由和[期望的线性性](lesson:math.probability.linearity-of-expectation#thm-linearity)证明里的分组一样，得到$\E(X)$。

(2) 取${A_k=\{Y=y_k\}}$。概率为 0 的那些块上，各个联合概率都是 0，去掉不影响结果。

(3) 代进:term[条件密度]{id="math.probability.conditional-distribution"}，右边是${\int\!\!\int xf(x,y)\,\dd x\,\dd y}$。换成先对$y$积分，里层是$xf_X(x)$，整个就是$\E(X)$。在整个平面上交换积分次序要的条件，这里不证。
:::

为什么有用：$\E(X)$不好直接求时，按情况分开，每种情况下的平均往往好求。取$\mathbf 1_B$为事件$B$的指示函数（indicator function），由[逐项求期望那条定理](lesson:math.probability.expectation#thm-expectation-rules)的 (3)，${\E(\mathbf 1_B\mid A_i)=P(B\mid A_i)}$。(1) 里取${X=\mathbf 1_B}$，就成了:term[全概率公式]{id="math.probability.law-of-total-probability"}。全期望公式是它从概率到期望的推广。

边界情况：「$X$有期望」不能省。[数学期望](lesson:math.probability.expectation#def-expectation)那一节有个$X$，取$(-1)^{k+1}\frac{2^k}k$的概率是$\frac1{2^k}$，没有期望。按$X$的各个取值分块，每个:term[条件期望]{id="math.probability.conditional-expectation"}都存在，右边是$1-\frac12+\frac13-\cdots$，收敛，左边却没有意义。

### 随机个数之和

超市一天的营业额，是当天各位顾客的消费之和，加多少项本身是随机的。按来的人数分情况，就能用:term[全期望公式]{id="math.probability.law-of-total-expectation"}。

::anchor{id="thm-random-sum"}
**定理**　设随机变量$N$取非负整数值，有:term[期望]{id="math.probability.expectation"}。$X_1,X_2,\dots$是:term[离散型随机变量]{id="math.probability.discrete-random-variable"}，:term[分布列]{id="math.probability.probability-mass-function"}相同，期望是$\mu$，每个$X_i$都和$N$:term[相互独立]{id="math.probability.independent-random-variables"}。令${S=X_1+\cdots+X_N}$，${N=0}$时${S=0}$。则$S$有期望，并且${\E(S)=\E(N)\,\mu}$。

读法：随机个数之和的平均，是平均的个数乘每项的平均。各个$X_i$之间不必独立。$X_i$要对每个$i$都有定义：编号超过$N$的也照样设上，只是不加进去。

:::proof
**证明思路**：给定${N=n}$时，$S$就是${X_1+\cdots+X_n}$。由[条件概率也满足概率的公理](lesson:math.probability.conditional-probability#thm-conditional-axioms)，:term[期望的线性性]{id="math.probability.linearity-of-expectation"}（linearity of expectation）在${P(\cdot\mid N=n)}$下照样成立。$X_i$与$N$独立，它的:term[条件分布列]{id="math.probability.conditional-distribution"}就是本来的分布列，所以${\E(X_i\mid N=n)=\mu}$。于是${\E(S\mid N=n)=n\mu}$。

再由全期望公式的 (2)，只对${P(N=n)>0}$的$n$求和，${\E(S)=\sum_nn\mu\,P(N=n)=\E(N)\,\mu}$。用这个公式要先知道$S$有期望，把$X_i$换成$|X_i|$做一遍同样的计算可以说明，这里不细说。$S$是离散型随机变量，也不细说。
:::

## 几何图像

![上下两幅图，每幅里从左到右三个圆，写着开头、已有 A、打出了，最右边的是双圈。上一幅标题是等「AB」。开头到已有 A 的箭头写着 A，1/26；已有 A 到打出了的箭头写着 B，1/26；开头上方有一个绕回自己的箭头，写着其他，25/26；已有 A 上方也有一个绕回自己的箭头，用强调色，写着 A，1/26；从已有 A 下方弯回开头的箭头写着其他，24/26。下一幅标题是等「AA」。开头到已有 A 的箭头写着 A，1/26；已有 A 到打出了的箭头写着 A，1/26；开头上方绕回自己的箭头写着其他，25/26；已有 A 上方没有绕回自己的箭头；从已有 A 弯回开头的箭头写着其他，25/26](monkey-states.svg)

上一幅是等「AB」，下一幅是等「AA」。圆是眼下的进展，箭头是再敲一下以后到哪里，旁边写着敲的字母和概率。

两幅图只在「已有 A」那里不同，强调色那个绕回自己的箭头是等「AB」独有的。

## 例题

### 例 1　猴子等「AB」和等「AA」

接开头的问题：26 个字母，每一下等可能，各下之间互不影响。等打出相连的「AB」、「AA」，平均各要敲多少下？

**为什么想到这么做**：等待下数的:term[分布列]{id="math.probability.probability-mass-function"}很难写。可是往后还要敲多少下，只看眼下的进展：还没有进展，或者最后一下是 A。按下一下敲了什么分情况，用:term[全期望公式]{id="math.probability.law-of-total-expectation"}的 (1)，各种进展下的平均下数就连成方程组。这就是:term[分第一步讨论]{id="math.probability.first-step-analysis"}（first-step analysis）。

**推导**：先看「AB」。记$m_0$为从头开始平均要敲的下数，$m_1$为最后一下已是 A 时平均还要敲的下数。下一下和以前互不影响，所以敲完这一下，往后就像从新的进展重新开始。

这两个平均数是有限的，不然下面的方程两边可能都是无穷大。把各下两个一组，每组是「AB」的概率都是$\frac1{676}$，各组互不影响。第一个是「AB」的组，组号记作$G$，服从:term[几何分布]{id="math.probability.geometric-distribution"}（geometric distribution），平均是 676（见[数学期望](lesson:math.probability.expectation#thm-geometric-expectation)）。

第$G$组是「AB」，到第$2G$下为止已经打出了，所以等待的下数不超过$2G$。由此推出平均数也不超过${2\E(G)=1352}$，这里不细证。最后一下已是 A 时，往后打出得不会比从头等更晚，$m_1$也不超过它，等「AA」的也一样。

从开头敲一下：是 A（概率$\frac1{26}$）就有了进展，否则还在开头。由全期望公式的 (1)，

$$
m_0=1+\frac1{26}m_1+\frac{25}{26}m_0 ,
$$

右边的$1$是这一下本身。最后一下是 A 时再敲一下：是 B 就打出了，是 A 进展还在，是其余 24 个字母就回到开头：

$$
m_1=1+\frac1{26}\cdot0+\frac1{26}m_1+\frac{24}{26}m_0 .
$$

由第一式，${m_0=26+m_1}$。代进第二式，得${\frac{m_1}{26}=25}$，所以${m_1=650}$，${m_0=676}$。

再看「AA」。开头的方程不变，仍有${m_0=26+m_1}$。最后一下是 A 时，再敲一个 A 就打出了，其余 25 个字母都回到开头：

$$
m_1=1+\frac{25}{26}m_0 .
$$

联立得${\frac{m_0}{26}=27}$，所以${m_0=702}$，${m_1=676}$。用计算机各模拟一百万次，平均数和算出的值都只差一两下。

等「AA」平均多敲 26 下。两种等待都要先等出一个 A，平均 26 下，差别在有了 A 以后没敲中的时候。等「AB」时没敲中而敲了 A，进展还在。等「AA」时没敲中就前功尽弃，只能从头再等 A。

### 例 2　超市一天的营业额

设超市附近有 1000 户人家，每天每户各自以$0.3$的概率来一个人，各户互不影响。当天来的人数记作$N$，第$i$位顾客的消费记作$X_i$（元），:term[分布列]{id="math.probability.probability-mass-function"}照讲解里那张表的列和：

$$
P(X_i=20)=0.5,\qquad P(X_i=50)=0.3,\qquad P(X_i=100)=0.2 .
$$

编号超过$N$的$X_i$也照样设上。设各个$X_i$都和$N$:term[相互独立]{id="math.probability.independent-random-variables"}，一天营业额的:term[期望]{id="math.probability.expectation"}是多少？

**为什么想到这么做**：营业额是随机个数的消费之和，每人的消费又和人数独立，正合随机个数之和那条定理。人数的平均由:term[二项分布]{id="math.probability.binomial-distribution"}（binomial distribution）来求。

**推导**：各户来不来，是成功概率为$0.3$的:term[伯努利试验]{id="math.probability.bernoulli-trial"}（Bernoulli trial）独立地做 1000 次。所以$N$服从参数为$1000$、$0.3$的二项分布。由[二项分布的期望](lesson:math.probability.expectation#thm-binomial-expectation)，${\E(N)=300}$。

每人的平均消费是${\mu=20\times0.5+50\times0.3+100\times0.2=45}$元。由随机个数之和那条定理，营业额的期望是${300\times45=13500}$元。人数的分布只用到了它的平均数，别的细节都没用上。

## 常见误区

- 「${\E(X\mid Y)}$和${\E(X\mid Y=y)}$是一回事，都是一个数。」不对：后者是给定了$y$以后的一个数。前者（离散型时）是把$y$换成随机变量$Y$得到的随机变量，随$Y$而变，讲解里的超市就是一例。
- 「随机个数之和${S=X_1+\cdots+X_N}$，各项:term[分布列]{id="math.probability.probability-mass-function"}相同时，:term[期望]{id="math.probability.expectation"}总是$\E(N)$乘$\E(X_1)$。」不对，要每个$X_i$都和$N$独立。设一天来 1 人或 2 人，机会各半，只来 1 人时那人花 100 元，来 2 人时两人各花 20 元。营业额的期望是${\frac12\times100+\frac12\times40=70}$元。

  照定理的写法，只来 1 人的日子也要设上$X_2$，记作 100。这样$X_1$、$X_2$都以一半的机会取 100、20，${\E(N)\E(X_1)=1.5\times60=90}$，不是 70。
