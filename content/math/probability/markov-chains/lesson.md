---
id: math.probability.markov-chains
title: |
  马尔可夫链
goal: |
  会写出马尔可夫链的转移矩阵，并用矩阵的幂求多步转移概率和分布。
prerequisites: [math.probability.discrete-distributions, math.linear-algebra.matrix-powers, math.probability.bayes]
minutes: 37
summary: |
  马尔可夫链的分布每步左乘转移矩阵，$n$步转移概率是$M^n$的元。
status: reviewed
---

## 这一节要回答的问题

1913 年，俄国数学家马尔可夫（Andrei Markov）数了普希金（Alexander Pushkin）的诗体小说《叶甫盖尼·奥涅金》开头的字母。他只看每个字母是元音还是辅音，发现元音后面很少紧跟着元音。那么一个元音后面隔一个字母，又是元音的机会有多大？比辅音后面隔一个字母的大，还是小？

## 讲解

### 只看现在

文中第$n$个字母（从第 0 个数起）是元音记${X_n=1}$，是辅音记${X_n=2}$。马尔可夫数的是开头的两万个字母（暂找不到来源）。他数出，元音后面跟元音的约占$0.128$，辅音后面跟元音的约占$0.663$（暂找不到来源）。

设下一个字母是哪一类，只看当前这一个。只要当前是元音，不论更早是什么，下一个是元音的概率（probability）都是$0.128$。这样一个接一个、只看现在的一列随机变量，就是下面的定义。

::anchor{id="def-markov-chain"}
设随机变量（random variable）$X_0,X_1,X_2,\dots$都取值在一个有限集里，把它的元素编号为$1,2,\dots,m$，叫作状态（state）。设$m_{ij}$（${i,j=1,\dots,m}$）都不小于$0$，每个$j$都有${\sum_{i=1}^mm_{ij}=1}$。若对每个$n\ge0$和任意状态$i,j,j_0,\dots,j_{n-1}$，只要${P(X_n=j,X_{n-1}=j_{n-1},\dots,X_0=j_0)>0}$，就有${P(X_{n+1}=i\mid X_n=j,X_{n-1}=j_{n-1},\dots,X_0=j_0)}=m_{ij}$，就说$X_0,X_1,X_2,\dots$是一条:term[马尔可夫链]{id="math.probability.markov-chain"}（Markov chain），$m_{ij}$叫作从$j$到$i$的:term[转移概率]{id="math.probability.transition-probability"}（transition probability）。下一步的:term[条件概率]{id="math.probability.conditional-probability"}（conditional probability）只由现在的状态决定、和更早的状态无关，这个性质叫作:term[马尔可夫性]{id="math.probability.markov-property"}（Markov property）。

读法：已知现在和全部过去时，下一步怎样只看现在在哪，规则也不随$n$变。条件里的逗号读作「且」。

为什么这样定义：只记得现在，往下推算只要跟着现在走，算得动。$m_{ij}$非负、每列加起来是$1$，是因为下一步总要落在某个状态上。

边界情况：设一个试验的结果只有有限种。把它:term[独立]{id="math.probability.independent-events"}地一次次重复（independent trials，见[事件的独立性](lesson:math.probability.independence#def-independent-repetition)），各次的结果组成马尔可夫链。这时$m_{ij}$和$j$无关。

反例：下一步光看当前不够、还要看更早的，就不是马尔可夫链。例如独立地抛一枚均匀的硬币，$X_n$记第$n+1$、$n+2$两次里正面的个数。已知${X_0=2}$、${X_1=1}$，第三次一定是反面，$X_2$至多是 1。已知${X_0=0}$、${X_1=1}$，第三次一定是正面，$X_2$有一半的机会是 2。

两种情形只差在更早的$X_0$上，下一步的条件概率却不同，定义要的$m_{ij}$找不出来。投篮的「手感」也是这一类，见第 6 题。

::anchor{id="thm-partial-past"}
**定理**　设$X_0,X_1,\dots$是马尔可夫链，事件（event）$C$写明了${X_n=j}$和更早某几步的状态，${P(C)>0}$。则${P(X_{n+1}=i\mid C)=m_{ij}}$。特别地，${P(X_n=j)>0}$时${P(X_{n+1}=i\mid X_n=j)=m_{ij}}$。

读法：只知道现在，或者现在加上一部分过去，下一步的条件概率仍是$m_{ij}$。

:::proof
**证明**：把$C$按没写出的各步的状态分块，每块都写满了全部过去。由:term[乘法公式]{id="math.probability.multiplication-rule"}（multiplication rule）和定义，每块和${\{X_{n+1}=i\}}$的交的概率，都是块的概率乘$m_{ij}$。概率为 0 的块，两边都是 0。相加再除以$P(C)$即得。
:::

### 转移矩阵

::anchor{id="def-transition-matrix"}
把:term[马尔可夫链]{id="math.probability.markov-chain"}的:term[转移概率]{id="math.probability.transition-probability"}排成$m$阶方阵（square matrix）${M=(m_{ij})}$，第$i$行第$j$列是$m_{ij}$，它叫作这条链的:term[转移矩阵]{id="math.probability.transition-matrix"}（transition matrix）。$M$的第$j$列是从$j$出发、下一步落在各状态的概率，元素都不小于$0$，每列之和是$1$。

元音的例子里，取两位小数，

$$
M=\begin{pmatrix}0.13&0.66\\0.87&0.34\end{pmatrix}.
$$

第一列是元音后面的情形，第二列是辅音后面的情形。

为什么这样定义：排成矩阵，分布（probability distribution）的变化就是矩阵乘向量，见下面的定理。本站按列写，和[矩阵的幂与线性递推](lesson:math.linear-algebra.matrix-powers)里人口的矩阵一致。很多书按行写：一行记从同一个状态出发的概率，每行之和是$1$。那时分布写成行向量，从左边去乘矩阵。

边界情况：单位矩阵（identity matrix）$I$也是转移矩阵，链永远停在出发的状态上。

### 分布一步步怎样变

知道了开始时在各状态的概率，以后每一步在各状态的概率都算得出。

::anchor{id="thm-distribution-evolution"}
**定理**　设$X_0,X_1,\dots$是:term[转移矩阵]{id="math.probability.transition-matrix"}为$M$的:term[马尔可夫链]{id="math.probability.markov-chain"}，把$X_n$的:term[分布列]{id="math.probability.probability-mass-function"}（probability mass function）写成列向量${\vb p_n=\bigl(P(X_n=1),\dots,P(X_n=m)\bigr)}$。则${\vb p_{n+1}=M\vb p_n}$，从而${\vb p_n=M^n\vb p_0}$。

读法：分布每走一步，就被$M$乘一次。

:::proof
**证明**：用:term[全概率公式]{id="math.probability.law-of-total-probability"}（law of total probability），按$X_n$取哪个值分块。概率为$0$的块并进别的块，见[全概率公式与贝叶斯公式](lesson:math.probability.bayes#thm-total-probability)讲解里的说明。再用${P(X_{n+1}=i\mid X_n=j)=m_{ij}}$，得

$$
P(X_{n+1}=i)=\sum_{j=1}^m m_{ij}\,P(X_n=j).
$$

右边正是$M\vb p_n$的第$i$个分量（component），见[按行计算](lesson:math.linear-algebra.matrices#thm-row-rule)。反复用就得${\vb p_n=M^n\vb p_0}$。
:::

[矩阵的幂与线性递推](lesson:math.linear-algebra.matrix-powers)里城区、郊区的人口，也是这样逐年乘一次矩阵。把每个人住在哪里看成一条两状态的链，各人:term[独立]{id="math.probability.independent-events"}地搬家。城区人口所占的比例，平均来说就是任挑一人、他住在城区的概率。

那一节第 8 题说，转移矩阵都有特征值（eigenvalue）$1$。属于它、分量非负且和为$1$的向量，就是[平稳分布](lesson:math.probability.stationary-distributions)一节讲的:term[平稳分布]{id="math.probability.stationary-distribution"}（stationary distribution）。

### 多步转移概率

开头问的隔一个字母，就是走两步。

::anchor{id="def-n-step-transition"}
设$n$是正整数，${P(X_k=j)>0}$。:term[条件概率]{id="math.probability.conditional-probability"}${P(X_{k+n}=i\mid X_k=j)}$叫作从$j$到$i$的:term[$n$步转移概率]{id="math.probability.n-step-transition-probability"}（$n$-step transition probability）。

为什么起名：要问的常是走$n$步以后在哪，不管中间怎样走。边界情况：$n=1$时它就是$m_{ij}$。${P(X_k=j)=0}$时它没有定义。

::anchor{id="thm-chapman-kolmogorov"}
**定理**　设$X_0,X_1,\dots$是:term[转移矩阵]{id="math.probability.transition-matrix"}为$M$的:term[马尔可夫链]{id="math.probability.markov-chain"}，${P(X_k=j)>0}$。则从$j$到$i$的$n$步转移概率等于$M^n$第$i$行第$j$列的元，和$k$无关。

读法：从$j$出发走$n$步，到各状态的概率排成$M^n$的这一列。

:::proof
**证明思路**：写$n=2$的情形。记${Q(\cdot)=P(\cdot\mid X_k=j)}$，它也是概率（[条件概率与乘法公式](lesson:math.probability.conditional-probability#thm-conditional-axioms)）。对$Q$按$X_{k+1}$分块，用:term[全概率公式]{id="math.probability.law-of-total-probability"}：

$$
Q(X_{k+2}=i)=\sum_{l=1}^mQ(X_{k+1}=l)\,Q(X_{k+2}=i\mid X_{k+1}=l).
$$

先缩到${\{X_k=j\}}$、再缩到${\{X_{k+1}=l\}}$，和一次缩到交集上一样（[全概率公式与贝叶斯公式](lesson:math.probability.bayes)第 5 题（1））。由[只知道一部分过去的定理](lesson:math.probability.markov-chains#thm-partial-past)，后一个因子是$m_{il}$。前一个因子是$m_{lj}$，右边就是$M^2$的$(i,j)$元（见[矩阵与矩阵乘法](lesson:math.linear-algebra.matrices#def-matrix-product)）。

$Q$概率为$0$的块照样并进别的块。

一般的$n$对$n$归纳：按倒数第二步$X_{k+n-1}$分块。前一个因子由归纳假设是$M^{n-1}$的元，同样的道理，右边成了${M\cdot M^{n-1}=M^n}$的元。细节见第 5 题。
:::

步数多时，可以先对角化（diagonalization）再算幂，见[矩阵的幂与线性递推](lesson:math.linear-algebra.matrix-powers#thm-power)。

## 几何图像

![三个圆排成三角形，左下是站 1，右下是站 2，上方是站 3。每两个站之间有两条方向相反的弯箭头，每个站旁边还有一个回到自己的小圈。箭头上的数：站 1 到站 2 是 0.3，站 1 到站 3 是 0.1，站 1 自己的小圈是 0.6，这三条用强调色；站 2 到站 1 是 0.2，站 2 到站 3 是 0.1，站 2 自己的小圈是 0.7；站 3 到站 1 是 0.3，站 3 到站 2 是 0.2，站 3 自己的小圈是 0.5](bike-stations.svg)

这是例 2 的三个共享单车站画成的图，每个圆是一个状态。从站$j$指向站$i$的箭头上写着:term[转移概率]{id="math.probability.transition-probability"}$m_{ij}$，回到自己的小圈也一样。从同一个站出发的箭头上的数加起来是$1$，它们正是:term[转移矩阵]{id="math.probability.transition-matrix"}的一列。强调色的三条从站 1 出发，三个数就是$M$的第一列。

## 例题

### 例 1　隔一个字母

用讲解里元音、辅音的$M$。一个元音后面隔一个字母，又是元音的概率是多少？辅音后面隔一个字母呢？

**为什么想到这么做**：隔一个字母就是走两步，要的是:term[$2$步转移概率]{id="math.probability.n-step-transition-probability"}。由$n$步转移概率的定理，它们是$M^2$的元。两问都问「是元音」，答案都在第一行。

**推导**：

$$
M^2=\begin{pmatrix}0.13&0.66\\0.87&0.34\end{pmatrix}^2=\begin{pmatrix}0.5911&0.3102\\0.4089&0.6898\end{pmatrix}.
$$

元音后面隔一个又是元音的概率约是$0.59$，辅音后面隔一个的约是$0.31$。前一个数由两条路加成：元音、元音、元音的$0.13\times0.13$，和元音、辅音、元音的$0.87\times0.66$。

紧挨着时，元音后面难得再跟元音。隔一个时，反而比辅音后面更容易是元音。两种起点下是元音的概率，紧挨着时差约$0.5$，隔一个只差约$0.3$。前一个字母的影响随距离变淡。

### 例 2　共享单车

一个小区有三个共享单车站。设每辆车明天停在哪个站，只看它今天停在哪个站。今天停在站$j$的车，明天停在各站的概率是下面$M$的第$j$列：

$$
M=\begin{pmatrix}0.6&0.2&0.3\\0.3&0.7&0.2\\0.1&0.1&0.5\end{pmatrix}.
$$

一辆车今天停在站 1，它明天、后天停在各站的概率各是多少？

**为什么想到这么做**：今天的分布是${\vb p_0=(1,0,0)}$，由分布怎样变的定理，一天乘一次$M$。

**推导**：明天的分布$\vb p_1$就是$M$的第一列$(0.6,0.3,0.1)$。再乘一次$M$，按[矩阵乘向量](lesson:math.linear-algebra.matrices#def-matrix-vector)的定义，是各列以$\vb p_1$的分量为系数相加：

$$
\vb p_2=0.6\begin{pmatrix}0.6\\0.3\\0.1\end{pmatrix}+0.3\begin{pmatrix}0.2\\0.7\\0.1\end{pmatrix}+0.1\begin{pmatrix}0.3\\0.2\\0.5\end{pmatrix}=\begin{pmatrix}0.45\\0.41\\0.14\end{pmatrix}.
$$

后天它停在站 1 的概率是$0.45$，仍比在别的站大，可已不到一半：车在往各站散开。

$0.45$也是从站 1 到站 1 的:term[$2$步转移概率]{id="math.probability.n-step-transition-probability"}，即$M^2$左上角的元。按明天停在哪个站，它由三条路加成：

$$
0.6\times0.6+0.3\times0.2+0.1\times0.3=0.36+0.06+0.03=0.45.
$$

明天、后天都停在站 1 的只占$0.36$。另外的$0.09$，是明天停在站 2 或站 3、后天又回到站 1 的情形。

## 常见误区

- 「:term[马尔可夫链]{id="math.probability.markov-chain"}的下一步和过去无关。」不对：已知现在时，再多知道过去也没用。不知道现在时，过去一般仍有用。例 1 里，两步以前是元音还是辅音，这一个是元音的概率分别约是$0.59$和$0.31$，差得不少。
- 「:term[转移矩阵]{id="math.probability.transition-matrix"}每一行之和也是$1$。」本站按列写，第$j$列是从$j$出发的去向，加起来是$1$。一行是从各处到同一个状态的概率，不必是$1$。元音的$M$两行之和是$0.79$和$1.21$。
- 「元音后面隔一个又是元音，要两步都是元音到元音，概率是$0.13^2$。」漏了经过辅音的那条路。$0.13^2$不到$0.02$，真值约是$0.59$，大头正是元音、辅音、元音那条路。
