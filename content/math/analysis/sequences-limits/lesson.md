---
id: math.analysis.sequences-limits
title: |
  数列的极限
goal: |
  会用$\varepsilon$-$N$语言说清「数列趋于一个数」，并据此判断简单数列是否收敛。
prerequisites: [math.logic-sets.proof-methods, math.calculus.limits-at-infinity]
minutes: 31
summary: |
  $a_n\to L$：任给$\varepsilon>0$，从某一项起所有项都落在$L$的$\varepsilon$邻域里。
status: reviewed
---

## 这一节要回答的问题

数列$1,\frac12,\frac13,\dots$越来越接近$0$，微积分里说它趋于$0$。可它也越来越接近$-1$：到$-1$的距离依次是$2,\frac32,\frac43,\dots$，一路变小。为什么不说它趋于$-1$？

再看$1,2,1,\frac32,1,\frac43,\dots$。它离$1$时远时近，并不是越来越近。它算不算趋于$1$？

「趋于」到底是什么意思？能不能把它写成一句既能拿来证明、又能拿来否定的话？

## 讲解

### 「越来越接近」说不清

先看${a_n=\frac1n}$。它到$0$的距离是$\frac1n$。它到$-1$的距离是$1+\frac1n$。两个距离都越来越小，所以「越来越接近」分不出它趋向哪个数。

两者真正的区别是：到$0$的距离能小于你指定的任何正数，到$-1$的距离却总大于$1$。

再看${d_n=1+\frac{1+(-1)^n}{n}}$，它就是开头的第二个数列。它到$1$的距离依次是

$$
0,\ 1,\ 0,\ \frac12,\ 0,\ \frac13,\ \dots
$$

这并不是越来越小。可这个距离总不超过$\frac2n$。要它小于$0.01$，只要${n>200}$。要它小于$0.0001$，只要${n>20000}$。

两个例子合起来看，「趋于$L$」该说的是：不管要求多近，从某一项起，后面所有的项都离$L$那么近。要求越高，这个「某一项」可以越靠后，但总找得到。

### 数列极限的定义

::anchor{id="def-limit"}
设$\{a_n\}$是一个数列，$L$是一个实数。如果任给$\varepsilon>0$，都存在正整数$N$，使得当$n>N$时都有$|a_n-L|<\varepsilon$，就说$L$是数列$\{a_n\}$的:term[极限]{id="math.analysis.sequence-limit"}（limit of a sequence，lim），记作$\lim_{n\to\infty}a_n=L$，或$a_n\to L\ (n\to\infty)$。有极限的数列叫作:term[收敛数列]{id="math.analysis.convergent-sequence"}（convergent sequence），也说$\{a_n\}$收敛于$L$。

用量词（quantifier）写出来，就是[多重量词](lesson:math.logic-sets.nested-quantifiers)开头的那句话：

$$
\forall\varepsilon>0,\ \exists N\in\N^+,\ \forall n>N,\quad |a_n-L|<\varepsilon .
$$

读法：不管要求误差多小，总能找到一个位置，它后面的每一项都达到要求。

为什么这样定义：$\varepsilon$是对「多近」的要求，可以任意小。$N$是对这个要求的回应，可以随$\varepsilon$变。$\varepsilon$越小，$N$往往越大。定义只要求$N$存在，不要求它最小，所以证明时找到一个够用的就行。

「当${n>N}$时都有」说的是从第$N+1$项起无一例外，前面有限项怎样都无所谓。改动、删去或添上有限项，不影响数列收不收敛。数列收敛时，极限是多少也不受影响。

::anchor{id="def-neighborhood"}
设$\varepsilon>0$。不等式$|a_n-L|<\varepsilon$就是$L-\varepsilon<a_n<L+\varepsilon$。开区间$(L-\varepsilon,L+\varepsilon)$叫作$L$的$\varepsilon$:term[邻域]{id="math.analysis.neighborhood"}（neighborhood）。所以$a_n\to L$的意思是：$L$的每一个$\varepsilon$邻域，都装得下数列从某一项起的全部项。

读法：离$L$不到$\varepsilon$的那些数，合起来就是这个邻域。数列收敛于$L$时，落在邻域外面的最多只有有限项。

两个边界情况：

- 常数数列$c,c,c,\dots$收敛于$c$。每一项离$c$的距离都是$0$。所以不管要求多高，取${N=1}$就行。
- 数列$\{(-1)^n\}$有无穷多项等于$1$，$1$的每个邻域里都有它的项。可它并不收敛于$1$。其余的无穷多项等于$-1$，它们都落在$1$的$\frac12$邻域外面。

### 用定义证明极限

按定义证明${\lim_{n\to\infty}a_n=L}$，套路是三步：

1. 任给${\varepsilon>0}$。
2. 找出$N$。
3. 验证${n>N}$时${|a_n-L|<\varepsilon}$。

先后的次序就是定义里量词的次序，见[反证法与证明方法的选择](lesson:math.logic-sets.proof-methods)。

找$N$时常要用到一条你早就熟悉的事实：对任意实数$x$，都有正整数大于$x$。它叫作:term[阿基米德性质]{id="math.analysis.archimedean-property"}（Archimedean property）。这里先承认它，[实数的完备性](lesson:math.analysis.completeness#def-archimedean)那一节会证明它。

先证${\lim_{n\to\infty}\frac1n=0}$。[多重量词](lesson:math.logic-sets.nested-quantifiers)里只对两个具体的要求给出了$N$，现在要对付所有的$\varepsilon$。往回推：要${\frac1n<\varepsilon}$，只要${n>\frac1\varepsilon}$。

:::proof
**证明**：任给${\varepsilon>0}$，由阿基米德性质，取正整数${N>\frac1\varepsilon}$。当${n>N}$时，

$$
\Bigl|\frac1n-0\Bigr|=\frac1n<\frac1N<\varepsilon .
$$
:::

开头的第一个数列趋于$0$，到这里才算证明了。证明里的$N$随$\varepsilon$变，它要大于$\frac1\varepsilon$。误差要求缩到十分之一，这个界就变为十倍。

再证${d_n\to1}$。

:::proof
**证明**：$n$是奇数时${|d_n-1|=0}$，是偶数时${|d_n-1|=\frac2n}$。所以总有${|d_n-1|\le\frac2n}$。任给${\varepsilon>0}$，取正整数${N>\frac2\varepsilon}$。当${n>N}$时，

$$
|d_n-1|\le\frac2n<\frac2N<\varepsilon .
$$
:::

所以开头的第二个数列真的趋于$1$。时远时近没有关系，要紧的是最后都近。

这里没有去解不等式${|d_n-1|<\varepsilon}$。先把左边放大成简单的$\frac2n$，再让$\frac2n$小于$\varepsilon$。这种「放大」是找$N$最常用的办法。只要放大后的式子仍趋于$0$，由它找到的$N$就够用。

### 不收敛是什么意思

照[否定多重量词的定理](lesson:math.logic-sets.nested-quantifiers#thm-nested-negation)，把定义里的量词逐个否定（negation）。任意变存在，存在变任意，最后的不等式取反。这就得到「$\{a_n\}$不:term[收敛]{id="math.analysis.convergent-sequence"}于$L$」：

$$
\exists\varepsilon_0>0,\ \forall N\in\N^+,\ \exists n>N,\quad |a_n-L|\ge\varepsilon_0 .
$$

读法：有一个固定的距离$\varepsilon_0$，无论从多靠后的地方看起，后面总还有离$L$至少这么远的项。

现在可以回答开头的问题了。$\frac1n$到$-1$的距离总大于$1$。取${\varepsilon_0=1}$，每一项都离$-1$至少这么远。所以它不收敛于$-1$，尽管一直在靠近。

::anchor{id="def-divergent"}
如果没有任何实数$L$能让$\{a_n\}$收敛于$L$，就说$\{a_n\}$是:term[发散数列]{id="math.analysis.divergent-sequence"}（divergent sequence），也说它发散。

读法：发散就是不收敛，不管拿哪个数来试，都不是它的极限。要证明数列发散，就要对每一个实数$L$都找出上面那样的$\varepsilon_0$。不同的$L$可以用不同的$\varepsilon_0$。

例如$\{(-1)^n\}$发散。任取实数$L$，取${\varepsilon_0=1}$。由绝对值不等式，

$$
|1-L|+|-1-L|\ge|(1-L)-(-1-L)|=2 ,
$$

所以左边两个数里至少有一个不小于$1$。偶数项都是$1$，奇数项都是$-1$。所以至少有一种项，到$L$的距离不小于$1$。

无论从多靠后的地方看起，后面两种项都有。所以对每个$N$，总有${n>N}$使${|(-1)^n-L|\ge1}$。

数列${a_n=n}$也发散。任取$L$，仍取${\varepsilon_0=1}$。由:term[阿基米德性质]{id="math.analysis.archimedean-property"}，对每个正整数$N$，都有正整数${n>\max\{N,L+1\}}$，这时${|n-L|>1}$。它「趋于无穷」，可$\infty$不是实数，按这里的定义它没有:term[极限]{id="math.analysis.sequence-limit"}。

## 几何图像

![数列的项和 L 的 ε 邻域：从第 N+1 项起全在横带里](epsilon-band.svg)

横轴是项的序号$n$，纵轴是项的值，阴影横带是$L$的$\varepsilon$:term[邻域]{id="math.analysis.neighborhood"}。前$N$项落在哪儿都行，从第$N+1$项起，所有的点都在带子里。把$\varepsilon$调小，带子变窄，$N$往往就要往右挪。

:::anim{component="function-plot"}
range: { x: [0, 61], y: [-0.2, 1.7] }
functions:
  - expr: "1 + eps"
    label: |
      $y=1+\varepsilon$
  - expr: "1 - eps"
    label: |
      $y=1-\varepsilon$
sequences:
  - expr: "1 + (-1)^n / n"
    n: [1, 60]
    label: |
      $a_n=1+\frac{(-1)^n}{n}$
points:
  - { x: "floor(1 / eps)", y: "1" }
sliders:
  - name: eps
    min: 0.02
    max: 0.5
    step: 0.01
    default: 0.2
    label: |
      $\varepsilon$
:::

这里${|a_n-1|=\frac1n}$。图上有一个单独标出的点，高度是$1$，横坐标是不超过$\frac1\varepsilon$的最大整数。这个横坐标就是能取的最小的$N$。

拖动滑块把$\varepsilon$调小，两条横线夹成的带子变窄，这个点逐步往右移。它右边的项始终全在带子里。

## 例题

### 例 1　$\lim_{n\to\infty}\frac{n^2+n}{2n^2-1}=\frac12$

**为什么想到这么做**：直接解不等式${\bigl|\frac{n^2+n}{2n^2-1}-\frac12\bigr|<\varepsilon}$，要解一个二次不等式，很麻烦。可定义只要求找到某个$N$，不要求最小的。所以先把差放大成$\frac Cn$这样的简单式子（$C$是常数），再让它小于$\varepsilon$。放大时，分子往大里放，分母往小里放。

**推导**：通分得

$$
\left|\frac{n^2+n}{2n^2-1}-\frac12\right|=\frac{2n+1}{2(2n^2-1)} .
$$

当${n\ge1}$时，分子${2n+1\le3n}$，分母

$$
2(2n^2-1)=2n^2+2(n^2-1)\ge2n^2 ,
$$

所以这个差不超过${\frac{3n}{2n^2}=\frac3{2n}}$。任给${\varepsilon>0}$，取正整数${N>\frac3{2\varepsilon}}$，当${n>N}$时

$$
\left|\frac{n^2+n}{2n^2-1}-\frac12\right|\le\frac3{2n}<\frac3{2N}<\varepsilon ,
$$

所以这个数列的:term[极限]{id="math.analysis.sequence-limit"}是$\frac12$。

照这个放大，要误差小于$0.01$，从第$151$项起有保证。逐项算的话，从第$51$项起就够了。放得粗，$N$就取得大一些，证明照样成立。

### 例 2　$|q|<1$时$\lim_{n\to\infty}q^n=0$

**为什么想到这么做**：要让${|q|^n<\varepsilon}$，直接解得用对数，而且每一步都要小心不等号的方向。更顺手的是像例 1 那样，把$|q|^n$放大成$\frac Cn$的形式。

${0<|q|<1}$时，$\frac1{|q|}$大于$1$。把它写成$1+h$，其中${h>0}$。由二项式定理，$(1+h)^n$至少有${1+nh}$那么大。这就把乘方换成了乘积。

**推导**：${q=0}$时每一项都是$0$，结论显然。设${0<|q|<1}$，令${h=\frac1{|q|}-1}$，它是正数，并且${|q|=\frac1{1+h}}$。二项式展开的每一项都是正数，只留前两项，得

$$
(1+h)^n\ge1+nh>nh ,
$$

所以

$$
|q^n-0|=\frac1{(1+h)^n}<\frac1{nh} .
$$

任给${\varepsilon>0}$，取正整数${N>\frac1{h\varepsilon}}$。当${n>N}$时，

$$
|q^n-0|<\frac1{nh}<\frac1{Nh}<\varepsilon .
$$

所以$\{q^n\}$:term[收敛]{id="math.analysis.convergent-sequence"}于$0$。

例如${q=\frac12}$时${h=1}$，得到${\frac1{2^n}<\frac1n}$。又如${q=0.9}$，每次只去掉一成，看上去减得很慢。可${h=\frac19}$，${0.9^n<\frac9n}$，乘的次数够多，照样要多小有多小。

## 常见误区

- 「$a_n$越来越接近$L$，所以$a_n\to L$。」不对：$\frac1n$越来越接近$-1$，却:term[收敛]{id="math.analysis.convergent-sequence"}于$0$。反过来，收敛也不要求越来越近，讲解里的$d_n$就是例子。
- 「$N$要取满足条件的最小的那个。」不必：定义只要求$N$存在，比够用的$N$更大的数也都够用。所以放大不等式时可以放得很粗，只要放大后仍趋于$0$。
- 「$N$取得够大，就能应付所有的要求。」不对：$N$要随$\varepsilon$变。对$\frac1n$，${N=10}$应付得了误差小于$0.1$。要求换成小于$0.01$，它就不够了，第$50$项是$\frac1{50}$，还差得远。
