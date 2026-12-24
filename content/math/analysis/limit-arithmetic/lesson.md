---
id: math.analysis.limit-arithmetic
title: |
  极限的四则运算与夹逼定理
goal: |
  会用$\varepsilon$-$N$语言证明极限的四则运算法则和夹逼定理，并用它们求数列的极限。
prerequisites: [math.analysis.limit-properties]
minutes: 22
summary: |
  都收敛且分母极限非零，极限与四则运算可换；两边同极限可夹逼。
status: reviewed
---

## 这一节要回答的问题

求$\frac{n^2+n}{2n^2-1}$的:term[极限]{id="math.analysis.sequence-limit"}（limit of a sequence，lim），微积分里有个省事的办法。分子、分母同除以$n^2$，里面就只剩常数、$\frac1n$和$\frac1{n^2}$。后两个都换成极限$0$，得$\frac12$，和用定义证出来的一样。

同样的办法用在$n$个$\frac1n$的和上：

$$
\underbrace{\frac1n+\frac1n+\cdots+\frac1n}_{n\text{ 项}} .
$$

每一项都换成极限$0$，得$0$。可不管$n$是多少，这个和都是$1$。

同一个办法，一处对，一处错。把各个部分换成各自的极限，什么时候可以，凭什么可以？

## 讲解

### 四则运算法则

::anchor{id="thm-limit-arithmetic"}
**定理 1**　设$a_n\to a$，$b_n\to b$，则$a_n\pm b_n\to a\pm b$，$a_nb_n\to ab$；若还有$b\ne0$，则$\frac{a_n}{b_n}\to\frac{a}{b}$。这叫作:term[极限的四则运算法则]{id="math.analysis.algebraic-limit-theorem"}（algebraic limit theorem）。

读法：两个数列都有极限时，先加减乘除再取极限，和先取极限再加减乘除，结果一样。做除法时，分母的极限不能是$0$。

商的那一条里，$b_n$可能有有限项等于$0$，那几项的$\frac{a_n}{b_n}$没有定义。不过由[收敛数列的基本性质](lesson:math.analysis.limit-properties)的例 2，从某一项起${|b_n|>\frac{|b|}2>0}$。前面有限项不影响:term[极限]{id="math.analysis.sequence-limit"}，去掉就是。

把$b_n$取成常数数列$c$，乘法那一条给出${ca_n\to ca}$。

下面逐条证明，先看和与差。

:::proof
**证明**：任给${\varepsilon>0}$。把两个数列的条件都用在$\frac\varepsilon2$上，有正整数$N_1$、$N_2$：

- ${n>N_1}$时，${|a_n-a|<\frac\varepsilon2}$。
- ${n>N_2}$时，${|b_n-b|<\frac\varepsilon2}$。

于是${n>\max\{N_1,N_2\}}$时

$$
|(a_n\pm b_n)-(a\pm b)|\le|a_n-a|+|b_n-b|<\frac{\varepsilon}{2}+\frac{\varepsilon}{2}=\varepsilon .
$$
:::

为什么用$\frac\varepsilon2$：总误差不超过两份误差之和。给每一份各分一半的额度，加起来就不会超过$\varepsilon$。$\varepsilon$是任意的，所以可以先拿它的一部分去用。

再看积。关键是把$a_nb_n-ab$拆成两份，每份里都有一个能任意小的因子：

$$
a_nb_n-ab=a_n(b_n-b)+b(a_n-a) .
$$

:::proof
**证明**：$\{a_n\}$是:term[收敛数列]{id="math.analysis.convergent-sequence"}（convergent sequence），由[收敛数列一定有界的定理](lesson:math.analysis.limit-properties#thm-convergent-bounded)，它是:term[有界数列]{id="math.analysis.bounded-sequence"}（bounded sequence）。所以有${M>0}$，使${|a_n|\le M}$对所有$n$成立。

任给${\varepsilon>0}$，有正整数$N_1$、$N_2$：

- ${n>N_1}$时，${|b_n-b|<\frac\varepsilon{2M}}$。
- ${n>N_2}$时，${|a_n-a|<\frac\varepsilon{2(|b|+1)}}$。

于是${n>\max\{N_1,N_2\}}$时

$$
|a_nb_n-ab|\le M|b_n-b|+|b|\,|a_n-a|<\frac{\varepsilon}{2}+\frac{|b|}{|b|+1}\cdot\frac{\varepsilon}{2}<\varepsilon .
$$
:::

分母写$|b|+1$而不是$|b|$，是为了${b=0}$时也不用除以零。

证明里为什么要用到有界：$|b_n-b|$再小，乘上一个可能很大的$a_n$也未必小。有界正好防住了这一点。

最后看商。

:::proof
**证明**：先证${\frac1{b_n}\to\frac1b}$。从某一项起${|b_n|>\frac{|b|}2}$，这时

$$
\left|\frac{1}{b_n}-\frac{1}{b}\right|=\frac{|b-b_n|}{|b_n|\,|b|}\le\frac{2}{|b|^2}\,|b_n-b| .
$$

任给${\varepsilon>0}$，从某一项起又有${|b_n-b|<\frac{|b|^2}2\varepsilon}$。两个条件都满足时，上式就小于$\varepsilon$。

最后${\frac{a_n}{b_n}=a_n\cdot\frac1{b_n}}$，由积的法则，它趋于${a\cdot\frac1b=\frac ab}$。
:::

### 法则管到哪里

现在可以回答开头的问题。先看第一处：

$$
\frac{n^2+n}{2n^2-1}=\frac{1+\frac1n}{2-\frac1{n^2}} .
$$

右边是由$\frac1n$、$\frac1{n^2}$和几个常数，经过固定几次加减乘除得到的。这两个数列都:term[收敛]{id="math.analysis.convergent-sequence"}，分母的:term[极限]{id="math.analysis.sequence-limit"}是$2$，不是$0$。所以每一步都有法则撑腰，把它们换成$0$是对的。

$n$个$\frac1n$的和就不同了。法则管两个数列，逐次使用，能管三个、四个，以至任何固定个数的数列。可这个和的项数随$n$增多，法则管不着。这样的和要另想办法，例如用下面的:term[夹逼定理]{id="math.analysis.squeeze-theorem"}（squeeze theorem）。

另一条界线是：法则的前提是$\lim a_n$、$\lim b_n$都存在，不能反过来用。取${a_n=(-1)^n}$，${b_n=(-1)^{n+1}}$。它们的和总是$0$，当然收敛。两个数列本身却都是:term[发散数列]{id="math.analysis.divergent-sequence"}（divergent sequence）。

所以两部分不都收敛时，不能拆开。例如$\sqrt{n^2+n}-n$里的两项都不收敛，写不成「${\lim\sqrt{n^2+n}-\lim n}$」。例 1 会给出正确的算法。

### 夹逼定理

::anchor{id="thm-squeeze"}
**定理 2**　设从某一项起$b_n\le a_n\le c_n$，并且$b_n\to L$，$c_n\to L$，则$a_n\to L$。这叫作:term[夹逼定理]{id="math.analysis.squeeze-theorem"}（squeeze theorem）。

读法：上下两边都趋于同一个数，夹在中间的也只能趋于这个数。

:::proof
**证明**：设${n>N_0}$时${b_n\le a_n\le c_n}$。任给${\varepsilon>0}$，有正整数$N_1$、$N_2$：

- ${n>N_1}$时，${b_n>L-\varepsilon}$。
- ${n>N_2}$时，${c_n<L+\varepsilon}$。

于是${n>\max\{N_0,N_1,N_2\}}$时

$$
L-\varepsilon<b_n\le a_n\le c_n<L+\varepsilon ,
$$

即${|a_n-L|<\varepsilon}$。
:::

为什么要这条定理：:term[保不等式性]{id="math.analysis.order-limit-theorem"}（order limit theorem）只能在已经知道$\{a_n\}$:term[收敛]{id="math.analysis.convergent-sequence"}时，比较:term[极限]{id="math.analysis.sequence-limit"}的大小。夹逼定理连$\{a_n\}$收敛也一并证出来了。

几何上看，两边的数列进了$L$的$\varepsilon$:term[邻域]{id="math.analysis.neighborhood"}（neighborhood），夹在中间的$a_n$也只好跟着进去。

最常用的是它的特殊情形：若从某一项起${|a_n-L|\le c_n}$，且${c_n\to0}$，则${a_n\to L}$。这是因为${L-c_n\le a_n\le L+c_n}$，而两边都趋于$L$。例如${\bigl|\frac{\sin n}n\bigr|\le\frac1n}$，所以${\frac{\sin n}n\to0}$。

## 几何图像

![两个矩形的面积差拆成两条窄带](product-strips.svg)

积的法则里的拆分，就是两个矩形面积之差。图上画的是${a_n>a>0}$、${b_n>b>0}$的情形。$a_nb_n-ab$等于两条窄带的面积之和：

- 右边那条宽$a_n-a$，高$b$。
- 顶上那条宽$a_n$，高$b_n-b$。

两条窄带的「窄边」都趋于$0$，「长边」:term[有界]{id="math.analysis.bounded-sequence"}，面积就趋于$0$。

:::anim{component="function-plot"}
range: { x: [0, 41], y: [-1.05, 1.05] }
functions:
  - expr: "1 / x"
    label: |
      $y=\frac{1}{x}$
  - expr: "-1 / x"
    label: |
      $y=-\frac{1}{x}$
sequences:
  - expr: "sin(k * n) / n"
    n: [1, 40]
    label: |
      $a_n=\frac{\sin kn}{n}$
sliders:
  - name: k
    min: 0.1
    max: 3
    step: 0.1
    default: 1
    label: |
      $k$
:::

不管$k$取多少，$\frac{\sin kn}n$都被夹在曲线${y=\pm\frac1x}$之间。两条曲线在整数点上的值$\pm\frac1n$都趋于$0$，由:term[夹逼定理]{id="math.analysis.squeeze-theorem"}，中间的数列也趋于$0$。拖动$k$，数列怎么上下跳都逃不出去。

## 例题

### 例 1　$\lim_{n\to\infty}\bigl(\sqrt{n^2+n}-n\bigr)=\frac12$

**为什么想到这么做**：$\sqrt{n^2+n}$和$n$都不:term[收敛]{id="math.analysis.convergent-sequence"}，不能直接用差的法则。两个越来越大的数相减，要先变形，变成能用:term[极限的四则运算法则]{id="math.analysis.algebraic-limit-theorem"}的形式。根式相减，常用的办法是分子有理化。

**推导**：

$$
\begin{aligned}
\sqrt{n^2+n}-n&=\frac{(n^2+n)-n^2}{\sqrt{n^2+n}+n}\\
&=\frac{n}{\sqrt{n^2+n}+n}=\frac{1}{\sqrt{1+\frac1n}+1} .
\end{aligned}
$$

由和的法则，${1+\frac1n\to1}$。由[收敛数列的基本性质](lesson:math.analysis.limit-properties)的例 1，${\sqrt{1+\frac1n}\to\sqrt1=1}$。再用和的法则，分母趋于$2$。分母的:term[极限]{id="math.analysis.sequence-limit"}不为$0$，由商的法则，原式的极限是$\frac12$。

根号里多出的$n$，和$n^2$比起来微不足道。可差并不趋于$0$，而是趋于$\frac12$。拿${n=100}$来看，${\sqrt{10100}-100\approx0.4988}$，已经很接近。

### 例 2　$\lim_{n\to\infty}\sum_{k=1}^{n}\frac{1}{\sqrt{n^2+k}}=1$

**为什么想到这么做**：和里每一项都趋于$0$，可项数也跟着$n$增多，:term[极限的四则运算法则]{id="math.analysis.algebraic-limit-theorem"}用不上。每一项都夹在最小的一项$\frac1{\sqrt{n^2+n}}$和最大的一项$\frac1{\sqrt{n^2+1}}$之间。把$n$项都换成最小项、最大项，就得到两个好算的数列。

[无穷远处的极限与渐近线](lesson:math.calculus.limits-at-infinity)第 6 题就是这样夹的。那里用的法则只讲了道理，这里每一步都有了证明。

**推导**：记这个和为$x_n$。对${k=1,2,\dots,n}$，

$$
\frac{1}{\sqrt{n^2+n}}\le\frac{1}{\sqrt{n^2+k}}\le\frac{1}{\sqrt{n^2+1}} .
$$

把$n$个这样的不等式相加，得

$$
\frac{n}{\sqrt{n^2+n}}\le x_n\le\frac{n}{\sqrt{n^2+1}} .
$$

两边的分子、分母都除以$n$。先由积的法则，${\frac1{n^2}=\frac1n\cdot\frac1n\to0}$。再用[收敛数列的基本性质](lesson:math.analysis.limit-properties)的例 1 和商的法则：

$$
\frac{n}{\sqrt{n^2+n}}=\frac1{\sqrt{1+\frac1n}}\to1,\qquad \frac{n}{\sqrt{n^2+1}}=\frac1{\sqrt{1+\frac1{n^2}}}\to1 .
$$

由:term[夹逼定理]{id="math.analysis.squeeze-theorem"}，${x_n\to1}$。

这$n$项里，每一项都和$\frac1n$差不多大，所以和接近$1$。每一项都趋于$0$，和却不趋于$0$。

## 常见误区

- 「${a_n\to1}$，所以${a_n^n\to1}$。」不对：取${a_n=1+\frac1n}$，由二项式定理，${\bigl(1+\frac1n\bigr)^n\ge1+n\cdot\frac1n=2}$，不会趋于$1$。因子的个数随$n$增多，:term[极限的四则运算法则]{id="math.analysis.algebraic-limit-theorem"}管不着。
- 「$\lim(a_n+b_n)$存在，所以$\lim a_n$、$\lim b_n$都存在。」不对：$(-1)^n+(-1)^{n+1}=0$。法则只能从「分别:term[收敛]{id="math.analysis.convergent-sequence"}」推出「和收敛」，不能倒过来。
- 「$\lim\frac{a_n}{b_n}=\frac{\lim a_n}{\lim b_n}$总能用。」不对：两个极限都要存在，并且$\lim b_n\ne0$。分子分母都趋于$0$时，要先变形，商怎样都可能。${\frac1n\div\frac1{n^2}=n}$，商:term[发散]{id="math.analysis.divergent-sequence"}，${\frac cn\div\frac1n=c}$，商却可以收敛到任何指定的数。
- 「用:term[夹逼定理]{id="math.analysis.squeeze-theorem"}时，两边的数列只要都收敛就行。」两边必须收敛到同一个数。$-1\le(-1)^n\le1$，两边都收敛，中间的数列却发散。
