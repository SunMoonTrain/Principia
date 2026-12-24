---
id: math.probability.probability-axioms
title: |
  概率的公理
goal: |
  会由概率的三条公理推出对立事件和并事件的概率公式（容斥原理）。
prerequisites: [math.probability.sample-spaces, math.logic-sets.indexed-families, math.calculus.series]
minutes: 42
summary: |
  概率非负、总量是$1$、对一列两两互斥的事件可加，公式由此推出。
status: reviewed
---

## 这一节要回答的问题

掷一次均匀的骰子，出六点的机会是$\frac16$。掷六次，至少出一次六点的机会，是不是六个$\frac16$加起来，正好是$1$？可是掷六次一次六点也没有，是常有的事。掷七次就更怪了，加起来是$\frac76$，机会比必然发生的事还大。

几件事里「至少有一件发生」的机会，什么时候能直接相加？不能直接加的时候，又该怎样算？

## 讲解

### 频率

一枚硬币抛很多次，数一数正面占了多少。抛的次数越来越多，这个比值会稳定在某个数附近。这里只把它当作事实，确切的意思见[大数定律](lesson:math.probability.law-of-large-numbers)。

::anchor{id="def-relative-frequency"}
在相同的条件下把一个:term[随机试验]{id="math.probability.random-experiment"}（random experiment）做$n$次，事件（event）$A$发生了$n_A$次。比值$\frac{n_A}n$叫作$A$在这$n$次试验中的:term[频率]{id="math.probability.relative-frequency"}（relative frequency）。

读法：频率就是「发生了的」占「做过的」几分之几。

为什么这样定义：做的次数不同，发生的次数没法直接比，占的比例才好比。它和物理里振动的频率（frequency）不是一回事。

边界情况：一次也没发生时频率是$0$，这不说明$A$不可能发生。

频率有三个特点：

- 它总不小于$0$。
- 必然发生的事，频率是$1$。
- 不能同时发生的两件事，合在一起的频率，是两个频率之和。

要拿一个数表示机会的大小，就照这三个特点提要求。

### 三条公理

抛均匀的硬币，抛到出现正面为止，记下抛了几次。:term[样本空间]{id="math.probability.sample-space"}（sample space）是$\{1,2,3,\dots\}$。

抛$k$次，正反排出来有$2^k$种，机会相等。「前面都是反面，第$k$次才是正面」只是其中一种，所以$\{k\}$应当分到$\frac1{2^k}$。这些数排成几何级数（geometric series），由[它的求和公式](lesson:math.calculus.series#thm-geometric-series)，全部加起来正好是$1$：

$$
\frac12+\frac14+\frac18+\cdots=1 .
$$

「次数是偶数」由一列:term[基本事件]{id="math.probability.elementary-event"}（elementary event）并成，应当分到

$$
\frac14+\frac1{16}+\frac1{64}+\cdots=\frac13 .
$$

这里要加的数有无穷多个。只会把有限个数相加，还不够用。

::anchor{id="def-pairwise-exclusive"}
有限个或者一列事件，如果其中任意两个都:term[互斥]{id="math.probability.mutually-exclusive"}（mutually exclusive），即作为集合[两两不相交](lesson:math.logic-sets.indexed-families#def-pairwise-disjoint)（pairwise disjoint），就说它们:term[两两互斥]{id="math.probability.pairwise-exclusive"}（pairwise mutually exclusive）。

读法：随便挑出两个事件，都不会同时发生。

为什么要任意两个：这样每个:term[样本点]{id="math.probability.sample-point"}（sample point）至多属于其中一个，相加才不会算重。

边界情况：光有${A\cap B\cap C=\varnothing}$不够，$A$、$B$照样可以有公共的样本点。

::anchor{id="def-probability-axioms"}
设$\Omega$是样本空间，给每个事件$A$规定一个实数$P(A)$。如果满足：(1) :term[非负性]{id="math.probability.nonnegativity"}（nonnegativity），${P(A)\ge0}$；(2) :term[规范性]{id="math.probability.normalization"}（normalization），${P(\Omega)=1}$；(3) :term[可数可加性]{id="math.probability.countable-additivity"}（countable additivity，也叫可列可加性），一列事件$A_1,A_2,A_3,\dots$两两互斥时，${P\bigl(\bigcup_{n=1}^{\infty}A_n\bigr)=\sum_{n=1}^{\infty}P(A_n)}$，就说$P$是$\Omega$上的概率（probability），$P(A)$叫作$A$的概率。这三条叫作:term[概率的公理]{id="math.probability.probability-axioms"}（axioms of probability），也叫柯尔莫哥洛夫公理（Kolmogorov axioms）。

读法：

- (1) 机会不会是负数。
- (2) 全部可能合起来，总量是$1$。
- (3) 任意两个都不会同时发生时，至少有一个发生的机会，就是各自的机会全加起来。

为什么这样定义：试验做$n$次，各个事件的:term[频率]{id="math.probability.relative-frequency"}就满足这三条。两两互斥的一列事件里，发生过的至多$n$个，(3) 只是有限个数相加。公理拿这三条当出发点。每个数是由对称性假定的，还是由频率估计的，公理不管。

(3) 管到一列事件，「次数是偶数」就可以逐项相加。这样的并叫可数并（countable union，见[集族的并与交](lesson:math.logic-sets.indexed-families#def-family-union-intersection)）。等式里也说了右边的级数收敛。

边界情况：公理不说每个数是多少。抛一枚不均匀的硬币，正面记$1$，反面记$0$。取${P(\{0\})=0.4}$、${P(\{1\})=0.6}$，也满足。

哪些子集（subset）算事件？样本点只有有限个，或能排成一列时，每个子集都算。

像区间那样排不成一列时，不一定能都要。例如${\Omega=[0,1)}$，把事件平移一段，超出的从另一头接上，要求概率像长度那样不变。这时没法给每个子集都规定概率（这是定理，这里不证，见[维塔利集](lesson:math.probability.vitali-set)）。

这时只取我们关心的那些子集当事件。它们的补集（complement）、可数并、可数交（countable intersection）也在其中。确切的说法是:term[$\sigma$代数]{id="math.probability.sigma-algebra"}（σ-algebra，见[σ 代数与概率空间](lesson:math.probability.sigma-algebras)）。

### 由公理推出的公式

::anchor{id="thm-empty-event"}
**定理 1**　:term[不可能事件]{id="math.probability.impossible-event"}（impossible event）的概率是$0$，即${P(\varnothing)=0}$。

:::proof
**证明**：取${A_1=A_2=\cdots=\varnothing}$。它们:term[两两互斥]{id="math.probability.pairwise-exclusive"}，并起来还是$\varnothing$，所以${P(\varnothing)=\sum_{n=1}^{\infty}P(\varnothing)}$。

级数收敛，通项趋于$0$（见[无穷级数与收敛](lesson:math.calculus.series#thm-term-test)）。这里的通项又是常数，只能是$0$。
:::

读法：不可能发生的事，机会是$0$。

::anchor{id="thm-finite-additivity"}
**定理 2（:term[有限可加性]{id="math.probability.finite-additivity"}，finite additivity）**　事件$A_1,A_2,\dots,A_n$两两互斥时，${P(A_1\cup A_2\cup\cdots\cup A_n)=P(A_1)+P(A_2)+\cdots+P(A_n)}$。

:::proof
**证明**：在后面接上$\varnothing,\varnothing,\dots$，并起来不变，也仍然两两互斥。再用:term[可数可加性]{id="math.probability.countable-additivity"}和定理 1。
:::

读法：有限个事件也能这样相加，条件还是任意两个都不能同时发生。

::anchor{id="thm-complement"}
**定理 3**　事件$A$的:term[对立事件]{id="math.probability.complementary-event"}（complementary event）的概率是${P(A^{\mathrm c})=1-P(A)}$。

:::proof
**证明**：$A$与$A^{\mathrm c}$:term[互斥]{id="math.probability.mutually-exclusive"}，并起来是$\Omega$。所以${P(A)+P(A^{\mathrm c})=P(\Omega)=1}$。
:::

读法：发生和不发生的机会，合起来是$1$。直接求$P(A)$麻烦时，可以先求它不发生的概率。

::anchor{id="thm-monotonicity"}
**定理 4（:term[概率的单调性]{id="math.probability.monotonicity-of-probability"}，monotonicity of probability）**　事件$A$、$B$满足${A\subseteq B}$时，${P(B)=P(A)+P(B\setminus A)}$，从而${P(A)\le P(B)}$。特别地，每个事件的概率都不超过$1$。

:::proof
**证明**：$A$与${B\setminus A}$互斥，并起来是$B$，用有限可加性得到等式。又${P(B\setminus A)\ge0}$，所以${P(A)\le P(B)}$。最后一句取${B=\Omega}$。
:::

读法：给一件事再添一个要求，它发生的机会不会变大。

任取两个事件，把定理 4 里的$A$换成${A\cap B}$。它含于$B$，而且${B\setminus(A\cap B)=B\setminus A}$，所以

$$
P(B\setminus A)=P(B)-P(A\cap B).
$$

从$B$里去掉$A$，去掉的只是两者公共的部分。

::anchor{id="thm-union"}
**定理 5**　对任意两个事件$A$、$B$，${P(A\cup B)=P(A)+P(B)-P(A\cap B)}$。

:::proof
**证明**：${A\cup B}$由互斥的$A$和${B\setminus A}$并成。所以${P(A\cup B)=P(A)+P(B\setminus A)}$，再代入上面的式子。
:::

为什么要减：${A\cap B}$这一部分在$P(A)$、$P(B)$里各算了一次。这和[集合的运算](lesson:math.logic-sets.set-operations)第 1 题数元素个数时一样。几个事件也先加、再减、再加，凑成每一部分恰好算一次。

::anchor{id="thm-inclusion-exclusion"}
**:term[容斥原理]{id="math.probability.inclusion-exclusion-principle"}（inclusion–exclusion principle）**　设$A$、$B$、$C$是事件，记${S_1=P(A)+P(B)+P(C)}$，${S_2=P(A\cap B)+P(B\cap C)+P(C\cap A)}$，则${P(A\cup B\cup C)=S_1-S_2+P(A\cap B\cap C)}$。$n$个事件的并也一样：加上各个事件的概率，减去任取两个的交的概率，加上任取三个的交的概率，加减交替，直到$n$个的交。

读法：先全加上，两两公共的部分算重了，就减掉。三个公共的部分又减过了头，再补回来。

两个事件时就是定理 5。三个和$n$个的证明见第 5 题。

::anchor{id="thm-finite-sample-space"}
**定理 6**　设:term[样本空间]{id="math.probability.sample-space"}$\Omega$是有限集（finite set），$P$是$\Omega$上的概率，则对每个事件$A$，${P(A)=\sum_{\omega\in A}P(\{\omega\})}$（${A=\varnothing}$时和是$0$）。反过来，给每个:term[样本点]{id="math.probability.sample-point"}$\omega$一个数${p_\omega\ge0}$，总和是$1$，令${P(A)=\sum_{\omega\in A}p_\omega}$，就得到$\Omega$上的一个概率。样本点能排成一列时，把和换成级数，也都成立。

:::proof
**证明**：$A$由它的样本点的:term[基本事件]{id="math.probability.elementary-event"}并成，它们两两互斥，用有限可加性，就是前一句。

再看反过来的一句。公理 (1) 由${p_\omega\ge0}$得到，公理 (2) 由总和是$1$得到。有限集里两两互斥的一列事件，只有有限个不是$\varnothing$，所以 (3) 就是把一些$p_\omega$分组相加。

样本点排成一列时，前一句改用可数可加性，后一句的证明见第 6 题。
:::

读法：样本点有限或能排成一列时，只要定出各样本点的概率，每个事件的概率就都定下来了。定的时候要守两条：每个数都不小于$0$，总和是$1$。抛硬币的$\frac1{2^k}$就是例子。

### 回到掷骰子

先看掷两次，第一次的点数写在前，规定 36 个有序对的概率都是$\frac1{36}$。「第一次是六点」和「第二次是六点」各含 6 个有序对，把它们记作$A$、$B$，则${P(A)=P(B)=\frac16}$。两次都是六点的只有$(6,6)$，${P(A\cap B)=\frac1{36}}$。由定理 5，

$$
P(A\cup B)=\frac16+\frac16-\frac1{36}=\frac{11}{36} .
$$

直接相加得$\frac{12}{36}$，多出来的$\frac1{36}$，就是把「两次都是六点」算了两遍。

掷六次也是这样。各次出六点的事件不:term[互斥]{id="math.probability.mutually-exclusive"}，出了不止一次六点的情形都被重复计算，所以六个$\frac16$相加偏大。真正的机会约是$0.665$，算法见[事件的独立性](lesson:math.probability.independence#def-independent-repetition)。大约三回里有一回，掷六次一次六点也没有。

## 几何图像

![矩形 Ω 里有三个两两相交的圆 A、B、C，把矩形分成 8 块，每块里写着它的说法：只在一个圆里的三块写只有 A、只有 B、只有 C，只在两个圆里的三块写只有 A、B，只有 B、C，只有 C、A，三个圆公共的一块涂了强调色，写都发生，三个圆外面的一块写都不发生](venn-three.svg)

韦恩图（Venn diagram）里，矩形是:term[样本空间]{id="math.probability.sample-space"}，三个圆是事件$A$、$B$、$C$。圆周把$\Omega$分成 8 块，任意两块都:term[互斥]{id="math.probability.mutually-exclusive"}，每个圆由其中 4 块并成。

知道了每一块的概率，三个事件怎样并、怎样交，概率都是几块相加，用的是:term[有限可加性]{id="math.probability.finite-additivity"}。:term[容斥原理]{id="math.probability.inclusion-exclusion-principle"}也可以这样一块一块地核对。

有的块可以是空集（empty set）。例如$A$、$B$互斥时，它们公共的两块都是空集。

## 例题

### 例 1　两地下雨

明天甲地下雨的概率是$0.55$，乙地下雨的是$0.25$，两地都下雨的是$0.15$。求下列事件的概率：

- (1) 至少一地下雨；
- (2) 两地都不下雨；
- (3) 只有甲地下雨；
- (4) 恰有一地下雨。

**为什么想到这么做**：已知的是$P(A)$、$P(B)$和${P(A\cap B)}$，别的都能由定理 3、4、5 算出来。画两个相交的圆，求出四块就清楚了。

**推导**：记$A$为「甲地下雨」，$B$为「乙地下雨」。

(1) 由定理 5，${P(A\cup B)=0.55+0.25-0.15=0.65}$。

(2) 是 (1) 的:term[对立事件]{id="math.probability.complementary-event"}，概率是${1-0.65=0.35}$。

(3) 是${A\setminus B}$，概率是${0.55-0.15=0.4}$。

(4) 只有乙地下雨的概率，同样是${0.25-0.15=0.1}$。这个事件和 (3) :term[互斥]{id="math.probability.mutually-exclusive"}，所以恰有一地下雨的概率是${0.4+0.1=0.5}$。

把四块的概率加一遍：

$$
0.4+0.1+0.15+0.35=1 .
$$

它们依次是只有甲地、只有乙地、两地都下、两地都不下。加起来不是$1$，就一定算错了。

### 例 2　不均匀的骰子

一颗骰子掷出$k$点的概率和$k$成正比（$k=1,2,\dots,6$）。求掷出偶数点的概率。

**为什么想到这么做**：:term[样本空间]{id="math.probability.sample-space"}有限，可以用定理 6。先由总和是$1$定出每个:term[样本点]{id="math.probability.sample-point"}的概率，再相加。

**推导**：设${P(\{k\})=ck}$。总和是${c(1+2+\cdots+6)=21c=1}$，所以${c=\frac1{21}}$。偶数点的概率是

$$
\frac{2+4+6}{21}=\frac47 .
$$

它比$\frac12$大，因为二、四、六点各比前面的一、三、五点机会大些。公理并不要求各点的概率相等。

## 常见误区

- 「$P(A\cup B)=P(A)+P(B)$。」不一定：一般要减去${P(A\cap B)}$。它等于$0$时等式才成立，:term[互斥]{id="math.probability.mutually-exclusive"}时就是这样。
- 「$P(B\setminus A)=P(B)-P(A)$。」不一定：要减的是${P(A\cap B)}$。${A\subseteq B}$时它就是$P(A)$，一般可以比$P(A)$小。${P(A)>P(B)}$时，右边甚至是负数。
- 「概率是$0$的事件就是:term[不可能事件]{id="math.probability.impossible-event"}。」不对：${P(\varnothing)=0}$，反过来不一定。抛硬币抛到正面为止，把「一直没有正面」也添作一个:term[样本点]{id="math.probability.sample-point"}。别的样本点的概率加起来已经是$1$，它的:term[基本事件]{id="math.probability.elementary-event"}概率只能是$0$，却不是$\varnothing$。
- 「抛 10 次出现 7 次正面，正面的概率就是$0.7$。」不对：$0.7$是这 10 次的:term[频率]{id="math.probability.relative-frequency"}，再抛 10 次，多半又是另一个数。概率是模型里规定好的一个数，频率只能用来估计它。
