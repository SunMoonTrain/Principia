---
id: math.probability.stationary-distributions
title: |
  平稳分布
goal: |
  会求马尔可夫链的平稳分布，并说明正则链的分布为什么趋于它。
prerequisites: [math.probability.markov-chains]
minutes: 50
summary: |
  满足$M\boldsymbol\pi=\boldsymbol\pi$的分布是平稳分布；正则链的分布趋于唯一的平稳分布。
status: reviewed
---

## 这一节要回答的问题

1998 年，布林（Sergey Brin）和佩奇（Larry Page）想给网页排出先后。他们设想一个人在网上随手点链接，一直点下去。点了很多次以后，他停在各个网页上的概率各是多少？这些概率和他从哪个网页开始点，有没有关系？

## 讲解

### 算下去会怎样

[马尔可夫链](lesson:math.probability.markov-chains)一节的例子里，元音、辅音的:term[转移矩阵]{id="math.probability.transition-matrix"}（transition matrix）取两位小数是

$$
M=\begin{pmatrix}0.13&0.66\\0.87&0.34\end{pmatrix}.
$$

状态 1 是元音，状态 2 是辅音。从元音出发是${\vb p_0=(1,0)}$，从辅音出发是${\vb p_0=(0,1)}$。由[分布怎样变的定理](lesson:math.probability.markov-chains#thm-distribution-evolution)，每走一步乘一次$M$。第$n$个字母是元音的概率依次是（取三位小数）：

| $n$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 从元音出发 | 1 | 0.13 | 0.591 | 0.347 | 0.476 | 0.408 | 0.444 |
| 从辅音出发 | 0 | 0.66 | 0.310 | 0.496 | 0.397 | 0.449 | 0.422 |

两行数一上一下，彼此越来越近，都靠向$0.43$附近。第 0 个字母是什么，影响越来越淡。

设$\vb p_n$趋于向量$\boldsymbol\pi$，即每个分量（component）都趋于$\boldsymbol\pi$的对应分量。在${\vb p_{n+1}=M\vb p_n}$两边令$n\to\infty$，就得${M\boldsymbol\pi=\boldsymbol\pi}$。$M\vb p_n$的每个分量是$\vb p_n$各分量的固定倍数之和。这样的和可以逐项取极限（limit），见[极限的运算法则](lesson:math.calculus.limit-laws#thm-limit-laws)，数列的情形道理一样。

不小于$0$的数趋于的极限不会是负数，和的极限又是极限的和，所以$\boldsymbol\pi$也是一个分布。下面给满足${M\boldsymbol\pi=\boldsymbol\pi}$的分布起名。

### 平稳分布

::anchor{id="def-stationary-distribution"}
设:term[马尔可夫链]{id="math.probability.markov-chain"}（Markov chain）的:term[转移矩阵]{id="math.probability.transition-matrix"}是$M$。列向量${\boldsymbol\pi=(\pi_1,\dots,\pi_m)}$的分量都不小于$0$、加起来是$1$，并且${M\boldsymbol\pi=\boldsymbol\pi}$，就把$\boldsymbol\pi$叫作这条链的:term[平稳分布]{id="math.probability.stationary-distribution"}（stationary distribution）。

读法：开始时按$\boldsymbol\pi$的比例落在各状态上，走一步以后，落在各状态的概率还是这些。

为什么这样定义：由分布怎样变的定理，${\vb p_0=\boldsymbol\pi}$时${\vb p_n=M^n\boldsymbol\pi=\boldsymbol\pi}$，每一步的分布都不变。上面又说明，$\vb p_n$若有极限，极限一定满足${M\boldsymbol\pi=\boldsymbol\pi}$。所以要找长期的分布，先找平稳分布。

换成线性代数的话，平稳分布是$M$属于特征值（eigenvalue）$1$的特征向量（eigenvector）。可并不是每个这样的特征向量都是分布，见常见误区。

边界情况：状态不止一个时，取${M=I}$，谁也不动，每个分布都是平稳分布，平稳分布不唯一。只有一个状态时，分布只有一个，它就是唯一的平稳分布。

### 平稳分布总是有

::anchor{id="thm-stationary-exists"}
**定理**　每条:term[马尔可夫链]{id="math.probability.markov-chain"}都至少有一个:term[平稳分布]{id="math.probability.stationary-distribution"}。

读法：不论:term[转移矩阵]{id="math.probability.transition-matrix"}是什么，${M\boldsymbol\pi=\boldsymbol\pi}$总有分量非负、和为$1$的解。

:::proof
**证明**：由[矩阵的幂与线性递推](lesson:math.linear-algebra.matrix-powers)第 8 题，转移矩阵$M$有特征值$1$。所以有非零的实向量$\vb v$，使${M\vb v=\vb v}$。把各分量取绝对值，得到${\vb w=(|v_1|,\dots,|v_m|)}$。由$m_{ij}\ge0$，

$$
(M\vb w)_i=\sum_jm_{ij}|v_j|\ge\Bigl|\sum_jm_{ij}v_j\Bigr|=|v_i|=w_i.
$$

$M\vb w$和$\vb w$的分量之和却相等。每列之和是$1$，所以

$$
\sum_i(M\vb w)_i=\sum_jw_j\sum_im_{ij}=\sum_jw_j.
$$

各个差${(M\vb w)_i-w_i}$都不小于 0，加起来却是 0，只能都是 0，所以${M\vb w=\vb w}$。$\vb w\ne\vb 0$，把它除以分量之和，就是一个平稳分布。
:::

求法：解齐次线性方程组（homogeneous linear system）${(M-I)\boldsymbol\pi=\vb 0}$，再用分量之和为$1$定下倍数（例 1、例 2）。

### 不一定唯一，也不一定趋于它

有总是有的，唯一和收敛却要条件。状态不止一个时的单位矩阵（identity matrix）已经说过：每个分布都平稳。再看两个例子。

两块互不相通：

$$
M=\begin{pmatrix}0.5&0.5&0&0\\0.5&0.5&0&0\\0&0&0.5&0.5\\0&0&0.5&0.5\end{pmatrix}.
$$

状态 1、2 之间来回走，3、4 之间来回走，两块之间没有路。$\bigl(\frac12,\frac12,0,0\bigr)$和$\bigl(0,0,\frac12,\frac12\bigr)$都是:term[平稳分布]{id="math.probability.stationary-distribution"}。从状态 1 出发，永远到不了 3、4，长期的样子取决于从哪一块出发。

来回跳：${M=\begin{pmatrix}0&1\\1&0\end{pmatrix}}$，每一步必换状态。解${M\boldsymbol\pi=\boldsymbol\pi}$得${\pi_1=\pi_2}$，平稳分布是$\bigl(\frac12,\frac12\bigr)$。从状态 1 出发，$\vb p_n$在$(1,0)$和$(0,1)$之间来回跳，没有极限。

::anchor{id="def-regular-chain"}
若有正整数$k$，使$M^k$的元素全都大于$0$，就说这条:term[马尔可夫链]{id="math.probability.markov-chain"}是正则链（regular chain），也说$M$是正则的。

读法：$M^k$的每一列，是从对应的状态出发走$k$步后的分布（见[多步转移概率的定理](lesson:math.probability.markov-chains#thm-chapman-kolmogorov)）。正则就是：走$k$步以后，不论从哪个状态出发，到每个状态都有可能。

为什么这样定义：上面三个例子都不是正则的。两个以上状态的单位矩阵和两块的链，每个$M^k$里都有 0 元。来回跳的链，$M$的偶数次幂是$I$、奇数次幂是$M$，也都有 0 元。下面的定理说明，正则这个条件就够了。

边界情况：元素全为正的:term[转移矩阵]{id="math.probability.transition-matrix"}，取${k=1}$就是正则的。

### 正则链的分布趋于唯一的平稳分布

::anchor{id="thm-regular-convergence"}
**定理**　设:term[马尔可夫链]{id="math.probability.markov-chain"}是正则链，:term[转移矩阵]{id="math.probability.transition-matrix"}是$M$。则它的:term[平稳分布]{id="math.probability.stationary-distribution"}只有一个，记作$\boldsymbol\pi$。并且不论$\vb p_0$是什么分布，${n\to\infty}$时$\vb p_n$的每个分量都趋于$\boldsymbol\pi$的对应分量。特别地，$M^n$的每一列都趋于$\boldsymbol\pi$。

读法：正则链走得够久，就忘了从哪里出发，分布都靠到同一个$\boldsymbol\pi$上。

:::proof
**证明思路**：对列向量$\vb v$，记${\|\vb v\|=|v_1|+\cdots+|v_m|}$。乘一次$M$，${\|\vb v\|}$不会变大。设$M^k$的元素都不小于${\delta>0}$。它每列有$m$个元、和是 1，所以${m\delta\le1}$。

设$\vb v$的分量之和是 0。把$M^k$的每个元素拆成$\delta$和余下的部分。$\delta$那部分乘$\vb v$，得到的是零向量：每个分量都是$\delta$乘以分量之和。余下的部分每列之和是${1-m\delta}$，所以${\|M^k\vb v\|\le(1-m\delta)\|\vb v\|}$。

由${M\boldsymbol\pi=\boldsymbol\pi}$，${\vb p_n-\boldsymbol\pi=M^n(\vb p_0-\boldsymbol\pi)}$，它的分量之和是$0$。所以每走$k$步，它的$\|\cdot\|$至少缩到原来的${1-m\delta}$倍。${0\le1-m\delta<1}$，它的幂趋于$0$（道理见[无穷级数与收敛](lesson:math.calculus.series#thm-geometric-series)），于是${\vb p_n\to\boldsymbol\pi}$。

这里的$\boldsymbol\pi$是由平稳分布存在的定理取来的。另有一个平稳分布$\boldsymbol\pi'$时，从它出发，分布一直是$\boldsymbol\pi'$。它又要趋于$\boldsymbol\pi$，只能${\boldsymbol\pi'=\boldsymbol\pi}$。

从一个状态出发时，$\vb p_n$就是$M^n$的那一列。所以$M^n$的每一列都趋于$\boldsymbol\pi$。细节见第 5 题。
:::

定理只管正则链。不正则的链，上面的例子说明，平稳分布可能不唯一，$\vb p_n$也可能不收敛。

唯一却不必正则。设从每个状态出发，经若干步都可能到达每个状态，步数可以随状态不同。这样的链平稳分布也只有一个，来回跳的链就是这样。这是定理，这里不证。

平稳分布还有一种读法：对正则链，走了$n$步以后，数一数其中停在状态$i$的有几步。这个步数所占的比例，在步数很多时接近$\pi_i$。确切的说法要先讲清楚，一个随机的比例趋于一个数是什么意思。这是定理（遍历定理，ergodic theorem），这里不证。

### 网页排名

布林和佩奇的网页排名（PageRank）用的就是:term[马尔可夫链]{id="math.probability.markov-chain"}，这里只讲简化以后的模型。把网页编号为$1,\dots,N$。网页$j$链向$c_j$个别的网页时，点链接的人在这些网页里等可能地挑一个。于是$M$的第$j$列，在它链向的网页处是$\frac1{c_j}$，在别处是 0。

这样的$M$有几个毛病。不链向任何网页的网页，那一列全是 0，$M$不是:term[转移矩阵]{id="math.probability.transition-matrix"}。简化的办法是当它链向全部$N$个网页，把那一列的元素都改成$\frac1N$。

几群网页互不链接时，:term[平稳分布]{id="math.probability.stationary-distribution"}不唯一，排名定不下来。几个网页只互相链接时，点进去的人出不来，$\vb p_n$还可能来回跳、不收敛（例 2）。

他们的办法是加阻尼（damping）。每一步，以概率$d$照链接点下去，以概率$1-d$在全部$N$个网页里等可能地随便挑一个。新的转移矩阵是

$$
M'=dM+\frac{1-d}N\,J,
$$

$J$是元素全为$1$的$N$阶方阵（square matrix）。他们取${d=0.85}$。

$M'$仍是转移矩阵：两部分的每列之和都是$1$，加权以后还是$1$。它的元素都不小于$\frac{1-d}N$，全都大于$0$，取${k=1}$就是正则链。由正则链的定理，它的平稳分布只有一个，从哪个网页开始点，$\vb p_n$都趋于它。

布林和佩奇拿这个平稳分布的分量衡量网页有多重要，分量越大越重要。给搜索结果排先后时，他们再把它和网页内容合不合搜索词等别的依据合起来用。

## 几何图像

![两幅坐标图，横轴是步数 n，从 0 到 8，纵轴是第 n 步在状态 1 的概率，从 0 到 1。左图是元音、辅音的链：实心圆点从元音出发，依次是 1、0.13、0.59、0.35、0.48……；空心圆点从辅音出发，依次是 0、0.66、0.31、0.50、0.40……；两串点都在高 0.43 的虚线上下跳着靠近它。右图是来回跳的链：实心圆点从状态 1 出发，在 1 和 0 之间交替；空心圆点从平稳分布出发，一直落在高 0.5 的虚线上](convergence.svg)

左图是元音、辅音的链：讲解里表中的两行数，再往后多算两步，画成了两串点。两串点在虚线${\pi_1\approx0.431}$上下跳着靠近它，为什么一上一下，见例 1。右图是来回跳的链：从状态 1 出发，概率在$1$和$0$之间跳个不停，没有极限。从:term[平稳分布]{id="math.probability.stationary-distribution"}$\bigl(\frac12,\frac12\bigr)$出发，概率一直是$\frac12$：有平稳分布，不等于从别处出发也会趋于它。

## 例题

### 例 1　元音的长期比例

用讲解里元音、辅音的$M$，求它的:term[平稳分布]{id="math.probability.stationary-distribution"}。再说明不论$\vb p_0$是什么分布，$\vb p_n$都趋于它，并解释表里的数为什么一上一下。

**为什么想到这么做**：平稳分布是${(M-I)\boldsymbol\pi=\vb 0}$的解，再用分量之和定倍数。$M$的元素全为正，是正则链，由正则链的定理已经知道会收敛。两个状态时，还能直接看出差距怎样缩小。

**推导**：${(M-I)\boldsymbol\pi=\vb 0}$的第一行是${-0.87\pi_1+0.66\pi_2=0}$，第二行是它的$-1$倍。和${\pi_1+\pi_2=1}$联立，解得

$$
\pi_1=\frac{0.66}{1.53}\approx0.431,\qquad\pi_2=\frac{0.87}{1.53}\approx0.569.
$$

第一行可以读成${0.87\pi_1=0.66\pi_2}$。按$\boldsymbol\pi$的比例开始时，下一步由元音换到辅音的概率，和由辅音换到元音的一样大。

再看差距。${\vb p_n-\boldsymbol\pi}$的两个分量之和是${1-1=0}$，所以它是$(1,-1)$的倍数。直接算得${M(1,-1)=(-0.53,\ 0.53)}$，即${M(1,-1)=-0.53\,(1,-1)}$。于是

$$
\vb p_n-\boldsymbol\pi=M^n(\vb p_0-\boldsymbol\pi)=(-0.53)^n(\vb p_0-\boldsymbol\pi).
$$

第一个等号用了${M\boldsymbol\pi=\boldsymbol\pi}$。${|-0.53|<1}$，所以${(-0.53)^n\to0}$（道理见[无穷级数与收敛](lesson:math.calculus.series#thm-geometric-series)）。不论$\vb p_0$是什么，都有${\vb p_n\to\boldsymbol\pi}$。

走得够久，第$n$个字母是元音的概率约是$0.43$，和开头是什么无关。差距每走一步乘一次$-0.53$，正负交替，所以表里的数在$0.431$上下跳，越跳越近。

马尔可夫数出的元音约占全文的$43.2\%$（暂找不到来源）。用[马尔可夫链](lesson:math.probability.markov-chains)一节里数出的$0.128$、$0.663$解同样的方程，得${\pi_1\approx0.432}$。这不是巧合。

文中每个元音（第一个字母除外）前面不是元音就是辅音。所以除去第一个字母，元音的个数等于元音后面跟元音的次数，加上辅音后面跟元音的次数。这两个次数之和约是$0.128$乘元音数，加$0.663$乘辅音数。两边除以字母总数，就是第一行的方程，只差首尾各一个字母，所以这算不上在验证模型。

### 例 2　四个网页

设一个小网只有四个网页：1 链到 2 和 3，2 链到 1，3 链到 4，4 链到 3。分别求不加阻尼和加阻尼（${d=0.85}$）时的:term[平稳分布]{id="math.probability.stationary-distribution"}，看阻尼起了什么作用。

**为什么想到这么做**：先按链接写出$M$。不加阻尼时解${M\boldsymbol\pi=\boldsymbol\pi}$，再看$\vb p_n$收不收敛。加阻尼时$M'$是正则的，平稳分布只有一个。$\boldsymbol\pi$的分量之和是$1$，所以${J\boldsymbol\pi=(1,1,1,1)}$，方程可以一个个地解。

**推导**：按链接，

$$
M=\begin{pmatrix}0&1&0&0\\\frac12&0&0&0\\\frac12&0&0&1\\0&0&1&0\end{pmatrix}.
$$

不加阻尼：${M\boldsymbol\pi=\boldsymbol\pi}$的前两行是${\pi_1=\pi_2}$和${\pi_2=\frac12\pi_1}$。两式只容得下${\pi_1=\pi_2=0}$。后两行是${\pi_3=\frac12\pi_1+\pi_4}$和${\pi_4=\pi_3}$，于是平稳分布只有$\bigl(0,0,\frac12,\frac12\bigr)$。

网页 1、2 互相链着，排名却都是$0$：点链接的人迟早经网页 1 走进 3、4，再也出不来。从网页 3 出发，他在 3、4 之间来回跳，$\vb p_n$不收敛。

加阻尼：${\frac{1-d}N=0.0375}$，由${M'\boldsymbol\pi=0.85\,M\boldsymbol\pi+0.0375\,J\boldsymbol\pi}$，

$$
\begin{aligned}
\pi_1&=0.85\,\pi_2+0.0375,\\
\pi_2&=0.425\,\pi_1+0.0375,\\
\pi_3&=0.85\bigl(\tfrac12\pi_1+\pi_4\bigr)+0.0375,\\
\pi_4&=0.85\,\pi_3+0.0375.
\end{aligned}
$$

前两式消去$\pi_2$，得${0.63875\,\pi_1=0.069375}$。于是${\pi_1\approx0.109}$，${\pi_2\approx0.084}$。再由${\pi_3+\pi_4=1-\pi_1-\pi_2}$和第四式，解得${\pi_3\approx0.416}$、${\pi_4\approx0.391}$。代回第三式也成立。

加了阻尼，网页 1、2 有了正的排名。3、4 也分出了先后：网页 3 多得了网页 1 链来的一份。可 3、4 合起来仍占约八成。网页 1 把一半的去向给了 3，进了 3、4 的人要靠那$0.15$的随便跳才出得来。

## 常见误区

- 「链到了:term[平稳分布]{id="math.probability.stationary-distribution"}，就停住不动了。」不变的是落在各状态的概率，链照样在跳。元音的链从$\boldsymbol\pi$出发，每个字母是元音的概率都约是$0.431$。可一个元音后面，下一个字母仍以$0.87$的概率换成辅音。
- 「属于特征值$1$的特征向量，除以分量之和就是平稳分布。」特征向量的分量可能有正有负，和也可能是 0。例如$(2,-1)$是二阶单位矩阵属于特征值$1$的特征向量，分量之和正好是 1，可它不是分布。平稳分布存在的证明里先取绝对值，就是为了绕开这一点。
- 「平稳分布里分量大的状态，是链爱待着不走的状态。」例 2 加了阻尼以后，没有哪个网页链到自己，每个网页下一步留在原地的概率都是$0.0375$。排名的高低全看从别处流进来多少：网页 3 最高，靠的是网页 1、4 链过来。
