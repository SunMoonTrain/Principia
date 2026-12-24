---
id: math.probability.discrete-distributions
title: |
  二项分布与几何分布
goal: |
  会识别伯努利试验，并用二项分布和几何分布计算概率。
prerequisites: [math.probability.random-variables, math.probability.independence, math.probability.binomial-theorem]
minutes: 32
summary: |
  $n$次独立重复的成功数是二项分布，首次成功在第几次是几何分布。
status: reviewed
---

## 这一节要回答的问题

十道四选一的选择题全靠猜，对六道才及格。蒙及格的机会有多大？

掷骰子等第一个 6 点，已经连着十次都没等到。接下来是不是就快了？

两件事都是把一个只分成败的试验，一次次重复下去。成功了几次，第几次才第一次成功，这两个数取各个值的概率（probability）各是多少？

## 讲解

### 伯努利试验

抛硬币、抽检产品，常常只问一件事发生没有。

::anchor{id="def-bernoulli-trial"}
只关心一个事件（event）发生还是不发生的:term[随机试验]{id="math.probability.random-experiment"}（random experiment），叫作:term[伯努利试验]{id="math.probability.bernoulli-trial"}（Bernoulli trial）；这个事件发生叫作成功（success），记作$1$，不发生叫作失败（failure），记作$0$。

读法：做一次，只问成没成。

为什么这样定义：只分两种结果，成功的概率$p$一个数就说完了。记下的$0$、$1$是那个事件的指示函数（indicator function）。${0<p<1}$时，它服从参数为$p$的:term[两点分布]{id="math.probability.bernoulli-distribution"}（Bernoulli distribution）。

边界情况：结果不止两种的也能这样看。掷骰子时把 6 点当作成功，其余都当作失败。

::anchor{id="def-repeated-bernoulli-trials"}
设$n$是正整数，${0<p<1}$。把一个成功概率为$p$的伯努利试验:term[独立]{id="math.probability.independent-events"}（independent）地重复做$n$次（见[事件的独立性](lesson:math.probability.independence#def-independent-repetition)），叫作:term[$n$重伯努利试验]{id="math.probability.repeated-bernoulli-trials"}（$n$ repeated Bernoulli trials），也叫独立重复试验。

读法：同一个成败试验做$n$次，每次成功的机会都一样，各次互不相干。

为什么要独立、$p$不变：这样每一种结果的概率都能乘出来。只记成败，$n$次的结果是一个长为$n$的 0、1 串，如 110。每个串是一个:term[样本点]{id="math.probability.sample-point"}（sample point），:term[样本空间]{id="math.probability.sample-space"}（sample space）由这$2^n$个串组成。

「第$j$次成功」「第$j$次失败」都只和第$j$次有关。由独立地重复的定义，一个串的概率是各次的概率之积。串里有$k$个$1$时，积就是$p^k(1-p)^{n-k}$。两个条件少了一个，就未必是这个数。

边界情况：不放回（without replacement）地一张张抽签，不是$n$重伯努利试验。每次单看，抽中的概率都一样，见[古典概型](lesson:math.probability.classical-probability)例 2。可前面抽走什么，会改变后面的:term[条件概率]{id="math.probability.conditional-probability"}（conditional probability），各次不独立。

### 二项分布

:term[独立]{id="math.probability.independent-events"}地投三次篮，每次投中的概率都是$p$。恰好投中两次的结果有 110、101、011 三种，概率都是$p^2(1-p)$，合起来是$3p^2(1-p)$。这里${3=\binom32}$，是三次里取两次的取法数。

::anchor{id="def-binomial-distribution"}
设$n$是正整数，${0<p<1}$。成功概率为$p$的:term[$n$重伯努利试验]{id="math.probability.repeated-bernoulli-trials"}里，成功的次数是随机变量（random variable）$X$，它取$0,1,\dots,n$，${P(X=k)=\binom nkp^k(1-p)^{n-k}}$；这个分布（probability distribution）叫作参数为$n$、$p$的:term[二项分布]{id="math.probability.binomial-distribution"}（binomial distribution），分布和它相同的随机变量都说服从它，记作${X\sim B(n,p)}$。

读法：:term[组合数]{id="math.probability.binomial-coefficient"}（binomial coefficient）数的是「哪几次成功」有几种，后面的积是每一种的机会。

道理：${\{X=k\}}$由恰含$k$个$1$的串组成。$k$个$1$放在哪几位，有$\binom nk$种。每个串的概率都是$p^k(1-p)^{n-k}$，由[概率的公理](lesson:math.probability.probability-axioms#thm-finite-sample-space)定理 6 相加即得。

由:term[二项式定理]{id="math.probability.binomial-theorem"}（binomial theorem），这些概率正是$\bigl((1-p)+p\bigr)^n$展开式的各项，加起来是$1$。名字由此而来。

为什么单独起名：不管试验是什么，成功次数的分布只由$n$、$p$决定。边界情况：${n=1}$时就是参数为$p$的:term[两点分布]{id="math.probability.bernoulli-distribution"}。

$\sim$读作「服从」。它和:term[等价关系]{id="math.logic-sets.equivalence-relation"}（equivalence relation）、:term[等价无穷小]{id="math.calculus.equivalent-infinitesimal"}（equivalent infinitesimals）、估数量级时用的$\sim$都不是一回事。

数学分析的:term[伯恩斯坦多项式]{id="math.analysis.bernstein-polynomial"}（Bernstein polynomial）用的权重是$\binom nkx^k(1-x)^{n-k}$。${0<x<1}$时，它就是${p=x}$的这些概率。

成功几次最可能？拿相邻两项相除。${1\le k\le n}$时${\binom nk\big/\binom n{k-1}=\frac{n-k+1}k}$，所以

$$
\frac{P(X=k)}{P(X=k-1)}=\frac{(n-k+1)p}{k(1-p)} .
$$

::anchor{id="thm-binomial-mode"}
**定理**　设${X\sim B(n,p)}$，${1\le k\le n}$。${k<(n+1)p}$时${P(X=k)>P(X=k-1)}$，${k=(n+1)p}$时两者相等，${k>(n+1)p}$时${P(X=k)<P(X=k-1)}$。所以$(n+1)p$不是整数时，${P(X=k)}$在不超过$(n+1)p$的最大整数处最大；$(n+1)p$是整数时，在${k=(n+1)p-1}$和${k=(n+1)p}$两处一样大，都是最大的。

:::proof
**证明**：看上面的比是大于$1$、等于$1$还是小于$1$，就是比较分子和分母。分子减分母是

$$
(n-k+1)p-k(1-p)=(n+1)p-k .
$$

这就是前三句。所以$k$不到$(n+1)p$时，${P(X=k)}$一个比一个大。过了$(n+1)p$，就一个比一个小。${(n+1)p<1}$时，从一开始就越来越小，最大的在${k=0}$处。

又${0<(n+1)p<n+1}$，所说的$k$都在 0 到$n$之间。
:::

读法：最可能的成功次数就在$(n+1)p$旁边。从那里往左走、往右走，机会都一路变小。两处一样大时，从这两处往外走也是这样。

### 几何分布

一次次地做成功概率为$p$的:term[伯努利试验]{id="math.probability.bernoulli-trial"}，各次:term[独立]{id="math.probability.independent-events"}，直到第一次成功为止。恰好做了$k$次，就是前$k-1$次都失败，最后一次成功，概率是$(1-p)^{k-1}p$。

::anchor{id="def-geometric-distribution"}
设${0<p<1}$。把成功概率为$p$的伯努利试验独立地重复做下去，直到第一次成功为止，做的次数$X$取$1,2,3,\dots$，${P(X=k)=(1-p)^{k-1}p}$；这个分布叫作参数为$p$的:term[几何分布]{id="math.probability.geometric-distribution"}（geometric distribution），分布和它相同的随机变量都说服从它。

读法：等到第一次成功，一共要做几次，各有多大机会。

为什么单独起名：这样的等待很常见，分布又只由$p$决定。

这些概率是首项为$p$、公比为$1-p$的几何级数（geometric series），名字由此而来。由[无穷级数与收敛](lesson:math.calculus.series#thm-geometric-series)，和是${\frac p{1-(1-p)}=1}$。总和已经是$1$，所以一直不成功的概率是$0$。

边界情况：有的书数的是第一次成功以前失败的次数，比$X$少$1$。

${X>k}$就是前$k$次都失败。所以对$k=0,1,2,\dots$，都有${P(X>k)=(1-p)^k}$。

::anchor{id="thm-memoryless"}
**定理（:term[无记忆性]{id="math.probability.memorylessness"}，memorylessness）**　设$X$服从参数为$p$的几何分布，$m$、$k$是非负整数，则${P(X>m+k\mid X>m)=P(X>k)}$。

:::proof
**证明**：${P(X>m)=(1-p)^m>0}$，:term[条件概率]{id="math.probability.conditional-probability"}有定义。${\{X>m+k\}\subseteq\{X>m\}}$，两者的交就是${\{X>m+k\}}$，所以左边是

$$
\frac{(1-p)^{m+k}}{(1-p)^m}=(1-p)^k ,
$$

正是右边。
:::

读法：已经失败了$m$次，再做$k$次还不成功的概率，和刚开始时一样。白等的不算数。

只有几何分布这样吗？看取正整数值、每个${P(X>m)}$都大于$0$的随机变量。这里面具有无记忆性的，只有服从几何分布的，证明见第 5 题。

热学[平均自由程](lesson:physics.thermal-physics.mean-free-path)一节第 6 题里，没撞的比例逐段连乘。那正是这样的$(1-p)^k$，在段分得越来越细时的极限。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-1, 31], y: [0, 0.55] }
sequences:
  - expr: "prod(j, 1, n, (N - j + 1)/j)*p^n*(1 - p)^(N - n)"
    n: [0, 30]
    label: |
      二项分布$B(n,p)$：$P(X=k)$
  - expr: "(1 - p)^(n - 1)*p"
    n: [1, 30]
    label: |
      几何分布：$P(X=k)$
sliders:
  - name: N
    min: 6
    max: 30
    step: 1
    default: 20
    label: |
      次数$n$
  - name: p
    min: 0.1
    max: 0.5
    step: 0.05
    default: 0.3
    label: |
      成功的概率$p$
:::

横轴是$k$（图上写作 n），两个滑块调次数$n$和成功的概率$p$。蓝点是:term[二项分布]{id="math.probability.binomial-distribution"}$B(n,p)$的${P(X=k)}$。橙点是参数为$p$的:term[几何分布]{id="math.probability.geometric-distribution"}的${P(X=k)}$。

蓝点的峰顶在$(n+1)p$附近，${k>n}$的蓝点高度都是$0$。把$n$往大拖，峰顶渐渐往右挪，高度只降不升，点也铺得更开。

橙点从${k=1}$起一路下降，每一个的高都是前一个的$1-p$倍。$p$越小，起点越低，降得也越慢。

## 例题

### 例 1　全靠猜

十道四选一的选择题全靠猜，各道猜对与否:term[相互独立]{id="math.probability.independent-events"}。求：

- (1) 恰好猜对 4 道的概率。
- (2) 至少猜对 6 道的概率。
- (3) 最可能猜对几道。

**为什么想到这么做**：每道题是成功概率为$\frac14$的:term[伯努利试验]{id="math.probability.bernoulli-trial"}，猜对的道数${X\sim B\bigl(10,\frac14\bigr)}$。(2) 把 6 到 10 道的概率加起来，(3) 用[上面的定理](lesson:math.probability.discrete-distributions#thm-binomial-mode)。

**推导**：(1) 恰好猜对 4 道的概率是

$$
P(X=4)=\binom{10}4\Bigl(\frac14\Bigr)^4\Bigl(\frac34\Bigr)^6=\frac{210\times3^6}{4^{10}}\approx0.146 .
$$

(2) 一般地，${P(X=k)=\binom{10}k\frac{3^{10-k}}{4^{10}}}$。$k$从 6 到 10，分子依次是

$$
17010,\quad3240,\quad405,\quad30,\quad1 .
$$

所以${P(X\ge6)=\frac{20686}{4^{10}}\approx0.0197}$，不到 2%。对六道才及格的话，全靠猜，大约五十回里才蒙及格一回。

(3) ${(n+1)p=11\times\frac14=2.75}$，不是整数，所以最可能猜对 2 道。

### 例 2　等第一个 6 点

:term[独立]{id="math.probability.independent-events"}地一次次掷一颗均匀的骰子，掷到 6 点为止，$X$是掷的次数。

- (1) 求${P(X=3)}$和${P(X>3)}$。
- (2) 已经连掷 10 次都没有 6 点，求至少还要再掷 4 次的概率。

**为什么想到这么做**：$X$服从参数为$\frac16$的:term[几何分布]{id="math.probability.geometric-distribution"}。(2) 是:term[条件概率]{id="math.probability.conditional-probability"}，用:term[无记忆性]{id="math.probability.memorylessness"}。

**推导**：(1) 由几何分布的定义和${P(X>k)=(1-p)^k}$，

$$
\begin{aligned}
P(X=3)&=\Bigl(\frac56\Bigr)^2\times\frac16=\frac{25}{216}\approx0.116,\\
P(X>3)&=\Bigl(\frac56\Bigr)^3=\frac{125}{216}\approx0.579 .
\end{aligned}
$$

(2) 至少还要再掷 4 次，就是第 11 到 13 次都不是 6 点，即${X>13}$。由无记忆性，

$$
P(X>13\mid X>10)=P(X>3)\approx0.579 .
$$

和 (1) 的第二个数一样。所以开头的第二问，答案是并不会快。骰子不记得前面掷过什么，等过十次以后，还要等多久，机会和刚开始时一模一样。

## 常见误区

- 「做$n$次，成功$k$次的概率是$p^k(1-p)^{n-k}$。」那只是某一种指定的结果的概率，哪几次成功都定了。哪$k$次成功有$\binom nk$种取法，还要乘上去。
- 「从$N$件产品里不放回地任取$n$件（${n\ge2}$），次品数服从:term[二项分布]{id="math.probability.binomial-distribution"}。」不对：不放回时各次不:term[独立]{id="math.probability.independent-events"}，要按[古典概型](lesson:math.probability.classical-probability#thm-sampling)里抽样的定理 (1) 算。

  例如 4 件里有 2 件次品，不放回地取 2 件。都是次品的概率是$\frac16$，按$B\bigl(2,\frac12\bigr)$算却是$\frac14$。

  它也不服从别的二项分布。次品数取 0、1、2 的概率都大于$0$，要服从二项分布，只能是某个$B(2,q)$。可恰有一件次品的概率是$\frac23$。$B(2,q)$取 1 的概率是$2q(1-q)$，总不超过$\frac12$。
- 「成功次数最可能是最接近$np$的整数。」不一定，要看$(n+1)p$。

  例如${X\sim B(3,0.8)}$，${np=2.4}$，最接近的整数是 2。可${P(X=3)=0.512}$，比${P(X=2)=0.384}$大。这里${(n+1)p=3.2}$，最可能的是 3。
- 「$X$服从:term[几何分布]{id="math.probability.geometric-distribution"}时，${P(X\ge k)=(1-p)^k}$。」差了一位。

  设$k$是正整数。${X\ge k}$是前$k-1$次都失败，概率是$(1-p)^{k-1}$。$(1-p)^k$是${P(X>k)}$。
