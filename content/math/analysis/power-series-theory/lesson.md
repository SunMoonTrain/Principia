---
id: math.analysis.power-series-theory
title: |
  幂级数的收敛理论
goal: |
  会用上极限求收敛半径（柯西-阿达马公式），并证明幂级数在收敛区间内可以逐项求导和逐项积分。
prerequisites: [math.analysis.function-series, math.analysis.uniform-limit-theorems, math.analysis.limsup-liminf, math.calculus.power-series-calculus]
minutes: 44
summary: |
  收敛半径用上极限算；收敛区间内的幂级数能逐项求导和积分。
status: reviewed
---

## 这一节要回答的问题

看这个:term[幂级数]{id="math.analysis.power-series"}（power series）：

$$
1+x+4x^2+x^3+16x^4+x^5+64x^6+x^7+\cdots
$$

偶数次项的系数是$2^n$，奇数次项的系数是$1$。它在哪些$x$处:term[收敛]{id="math.analysis.convergent-series"}（convergent series）？微积分里的办法，是看相邻两个系数之比的:term[极限]{id="math.analysis.sequence-limit"}（limit of a sequence，lim）。这里的比值忽大忽小，没有极限，这个办法用不上。

还有一件事更让人不放心。无穷多个光滑的函数加起来，和可能处处不:term[可导]{id="math.analysis.differentiable-function"}（differentiable），[函数项级数与魏尔斯特拉斯判别法](lesson:math.analysis.function-series)开头就是这样的例子。对幂级数，微积分却一直放心地一项一项求导。凭什么？

## 讲解

### 收敛半径

先看三个例子各在哪里:term[收敛]{id="math.analysis.convergent-series"}：

- $\sum x^n$在${|x|<1}$时收敛，在${|x|\ge1}$时:term[发散]{id="math.analysis.divergent-series"}（divergent series）。
- $\sum\frac{x^n}{n!}$对所有$x$收敛。
- $\sum n!\,x^n$只在${x=0}$处收敛。

收敛的点都组成一个以$0$为中心的区间。它可以缩成一点，也可以是整条直线。这不是巧合。

::anchor{id="def-power-series"}
形如$\sum_{n=0}^\infty a_n(x-x_0)^n$的:term[函数项级数]{id="math.analysis.function-series"}（series of functions）叫作以$x_0$为中心的:term[幂级数]{id="math.analysis.power-series"}。换元$t=x-x_0$就化成$x_0=0$的情形，下面只看$\sum_{n=0}^\infty a_nx^n$。

读法：幂级数是「无穷次的多项式」，第$0$项是常数$a_0$。

为什么研究它：泰勒级数（Taylor series）都是幂级数，$e^x$、$\sin x$都等于自己的泰勒级数。

边界情况：$\sum n!\,x^n$这样的幂级数，除了中心，什么也定义不了。

::anchor{id="thm-abel-lemma"}
**引理**　若$x_1\ne0$，并且$\{a_nx_1^n\}$是:term[有界数列]{id="math.analysis.bounded-sequence"}（bounded sequence），比如$\sum a_nx_1^n$收敛，则$|x|<|x_1|$时$\sum a_nx^n$:term[绝对收敛]{id="math.analysis.absolute-convergence"}（absolute convergence）。这叫作阿贝尔引理（Abel's lemma）。

读法：在某一点，各项都不超过一个固定的界。那么离中心更近的地方，处处绝对收敛。

:::proof
**证明**：设${|a_nx_1^n|\le K}$。${|x|<|x_1|}$时记${q=\bigl|\frac{x}{x_1}\bigr|}$，则${0\le q<1}$，并且

$$
|a_nx^n|=|a_nx_1^n|\,q^n\le Kq^n .
$$

等比级数（geometric series）$\sum Kq^n$收敛。由:term[比较判别法]{id="math.analysis.comparison-test"}（comparison test），$\sum a_nx^n$绝对收敛。
:::

::anchor{id="def-radius"}
记$E$为使$\sum a_nx^n$收敛的$x$组成的集合，$R=\sup\{|x|:x\in E\}$（$E$里的$|x|$没有:term[上界]{id="math.analysis.upper-bound"}（upper bound）时记$R=+\infty$），$R$叫作幂级数的:term[收敛半径]{id="math.analysis.radius-of-convergence"}（radius of convergence），$(-R,R)$叫作收敛区间（interval of convergence）。

读法：收敛的点能离中心多远，$R$就有多大。

为什么这样定义：由阿贝尔引理，$R$正好把收敛和发散隔开。

- ${|x|<R}$时，有收敛的点比$x$离中心更远，所以幂级数在$x$处绝对收敛。
- ${|x|>R}$时，$x$不在$E$里，:term[级数]{id="math.analysis.series"}（series）发散。

所以收敛的点确实组成以$0$为中心的区间，$R$就是它的半径。${R=0}$时，收敛区间里没有点。

边界情况：端点${x=\pm R}$处什么都可能发生。$\sum\frac{x^n}{n}$的收敛半径是$1$，在两个端点处的情形就不一样（见几何图像）。

### 柯西-阿达马公式

:term[收敛半径]{id="math.analysis.radius-of-convergence"}的定义说清了$R$是什么，没说怎么算。从根值判别法（root test，见[比值判别法与根值判别法](lesson:math.calculus.ratio-root-tests#thm-root-test)）入手，它看的是

$$
\sqrt[n]{|a_nx^n|}=\sqrt[n]{|a_n|}\,|x| .
$$

这个数最终压在某个小于$1$的数以下，:term[级数]{id="math.analysis.series"}就:term[收敛]{id="math.analysis.convergent-series"}。它无穷多次大于$1$，级数就:term[发散]{id="math.analysis.divergent-series"}。

$\sqrt[n]{|a_n|}$不一定有:term[极限]{id="math.analysis.sequence-limit"}。它的:term[上极限]{id="math.analysis.limit-superior"}（limit superior，lim sup）却总有，只是可能是$+\infty$。[上极限与下极限](lesson:math.analysis.limsup-liminf)第 8 题已经见过下面的公式。

::anchor{id="thm-cauchy-hadamard"}
**定理 1**　记$\rho=\limsup_{n\to\infty}\sqrt[n]{|a_n|}$，则收敛半径$R=\frac1\rho$；这里约定$\rho=0$时$R=+\infty$，$\rho=+\infty$时$R=0$。这叫作:term[柯西-阿达马公式]{id="math.analysis.cauchy-hadamard-formula"}（Cauchy-Hadamard formula）。

读法：把系数开$n$次方，看它能无穷多次靠近多高的地方。收敛半径就是这个高度的倒数。

:::proof
**证明**：先设${\rho<+\infty}$，任取${x\ne0}$满足${\rho|x|<1}$。要证级数在$x$处:term[绝对收敛]{id="math.analysis.absolute-convergence"}。上极限有限，数列$\{\sqrt[n]{|a_n|}\}$就有:term[上界]{id="math.analysis.upper-bound"}。它的项又都不是负数，所以它:term[有界]{id="math.analysis.bounded-sequence"}。

取$q$使${\rho|x|<q<1}$。再取${\varepsilon>0}$使${(\rho+\varepsilon)|x|\le q}$。由[上极限与下极限](lesson:math.analysis.limsup-liminf#thm-limsup-subsequence)的定理 1，数列里大于$\rho+\varepsilon$的项只有有限个。所以$n$足够大时

$$
|a_nx^n|\le\bigl((\rho+\varepsilon)|x|\bigr)^n\le q^n .
$$

由:term[比较判别法]{id="math.analysis.comparison-test"}，级数绝对收敛。

再设${\rho|x|>1}$，${\rho=+\infty}$时任取${x\ne0}$。要证级数在$x$处发散。分两种情形：

- ${\rho<+\infty}$。取${\varepsilon>0}$使${(\rho-\varepsilon)|x|>1}$。由同一个定理 1，大于$\rho-\varepsilon$的项有无穷多个。
- ${\rho=+\infty}$。数列没有上界，大于$\frac1{|x|}$的项有无穷多个。

两种情形下，都有无穷多个$n$使${|a_nx^n|>1}$。级数的项不趋于$0$，由[级数收敛的必要条件](lesson:math.analysis.series-cauchy#thm-terms-to-zero)，级数发散。

所以${|x|<\frac1\rho}$时级数绝对收敛，${|x|>\frac1\rho}$时级数发散，即${R=\frac1\rho}$。
:::

为什么想到这么做：要和等比级数比，就把$|a_nx^n|$开$n$次方。它最终能不能压到某个${q<1}$以下，要看$\sqrt[n]{|a_n|}$能无穷多次靠近多高，这正是上极限。

微积分里的比值算法是它的特殊情形。$\bigl|\frac{a_{n+1}}{a_n}\bigr|$趋于一个正数时，$\sqrt[n]{|a_n|}$也趋于同一个数（第 5 题）。

### 逐项求导与逐项积分

:term[幂级数]{id="math.analysis.power-series"}在收敛区间上不一定:term[一致收敛]{id="math.analysis.uniform-convergence"}（uniform convergence）。例如$\sum x^n$在$(-1,1)$上就不一致收敛。可在$(-1,1)$里的每个闭区间上，它都一致收敛。

::anchor{id="def-locally-uniform"}
设:term[函数项级数]{id="math.analysis.function-series"}在区间$I$里的每个闭区间$[c,d]\subset I$上都一致收敛，就说它在$I$上:term[内闭一致收敛]{id="math.analysis.locally-uniform-convergence"}（uniform convergence on compact subsets）。

读法：每个闭区间各有各的$N$，各自管住自己那一段就行。

为什么这样定义：:term[连续]{id="math.analysis.continuous-function"}（continuous）和:term[可导]{id="math.analysis.differentiable-function"}说的都是一点附近的事。开区间$I$里的每一点，都在某个闭区间$[c,d]\subset I$的内部。所以先在闭区间上用定理，结论就能搬到这一点附近，见[逐点收敛与一致收敛](lesson:math.analysis.uniform-convergence)第 8 题。

边界情况：各项连续、内闭一致收敛，推得出和函数连续，推不出和函数可导。要可导，得看逐项求导以后的:term[级数]{id="math.analysis.series"}，见[求导与极限交换的定理](lesson:math.analysis.uniform-limit-theorems#thm-derivative-interchange)。

反例：$\sum x^n$在$(-1,1)$上内闭一致收敛，却不一致收敛。

::anchor{id="thm-power-series-uniform"}
**定理 2**　设$\sum a_nx^n$的:term[收敛半径]{id="math.analysis.radius-of-convergence"}$R>0$，则它在$(-R,R)$上内闭一致收敛，和函数$S$在$(-R,R)$上连续。

读法：只要离端点留出一点距离，:term[部分和]{id="math.analysis.partial-sum"}（partial sum）就整齐地逼近和函数。在收敛区间里面，和函数不会断开。

:::proof
**证明**：任取闭区间$[c,d]\subset(-R,R)$，记${r=\max\{|c|,|d|\}}$，则${r<R}$。$[c,d]$里的$x$都满足

$$
|a_nx^n|\le|a_n|r^n .
$$

右边和$x$无关。${r<R}$，所以$\sum a_nr^n$:term[绝对收敛]{id="math.analysis.absolute-convergence"}。由:term[魏尔斯特拉斯判别法]{id="math.analysis.weierstrass-m-test"}（Weierstrass M-test），级数在$[c,d]$上一致收敛。

部分和都是多项式，都连续。由[一致收敛与极限交换](lesson:math.analysis.uniform-limit-theorems#thm-uniform-limit-continuous)的定理 1，$S$在$[c,d]$上连续。$(-R,R)$里每一点都在某个这样的$[c,d]$的内部，所以$S$处处连续。
:::

::anchor{id="thm-termwise"}
**定理 3**　设$\sum a_nx^n$的收敛半径$R>0$，和函数为$S$。则 (1) 逐项求导得到的$\sum_{n=1}^\infty na_nx^{n-1}$、逐项积分得到的$\sum_{n=0}^\infty\frac{a_n}{n+1}x^{n+1}$，收敛半径都是$R$；(2) $S$在$(-R,R)$上可导，$S'(x)=\sum_{n=1}^\infty na_nx^{n-1}$；(3) $|x|<R$时，$\int_0^xS(t)\dd t=\sum_{n=0}^\infty\frac{a_n}{n+1}x^{n+1}$。

读法：在收敛区间里，可以把幂级数当成多项式。求导、积分都一项一项地做，做完以后收敛半径不变。

:::proof
**证明**：(1) 先看逐项求导得到的级数。设${0<|x|<r<R}$。$\sum a_nr^n$:term[收敛]{id="math.analysis.convergent-series"}，项:term[有界]{id="math.analysis.bounded-sequence"}，设${|a_nr^n|\le K}$。记${s=\frac{|x|}{r}}$，则${0<s<1}$，

$$
|na_nx^{n-1}|=\frac nr\,|a_nr^n|\,s^{n-1}\le\frac Kr\,ns^{n-1} .
$$

由比值判别法（ratio test），$\sum ns^{n-1}$收敛。所以$\sum na_nx^{n-1}$绝对收敛。这说明逐项求导以后，收敛半径不小于$R$。

它也不会大于$R$。假如它更大，就取$|x|$在$R$和它之间，这时逐项求导的级数在$x$处绝对收敛。${n\ge1}$时

$$
|a_nx^n|\le|x|\,|na_nx^{n-1}| ,
$$

于是$\sum a_nx^n$在$x$处也绝对收敛，和${|x|>R}$矛盾。

再看逐项积分得到的级数。它的项满足

$$
\Bigl|\frac{a_n}{n+1}x^{n+1}\Bigr|\le|x|\,|a_nx^n| ,
$$

所以它在$(-R,R)$里绝对收敛，收敛半径是正的。对它用刚才的结论，逐项求导不改变它的收敛半径。而它逐项求导，正好回到$\sum a_nx^n$，所以它的收敛半径也是$R$。

(2) 任取${x_0\in(-R,R)}$，再取$r$使${|x_0|<r<R}$。在$[-r,r]$上，部分和${S_N(x)=\sum_{n=0}^Na_nx^n}$是多项式，导函数连续。它的导函数是

$$
S_N'(x)=\sum_{n=1}^Nna_nx^{n-1} ,
$$

正是逐项求导的级数的部分和。由 (1) 和定理 2，$\{S_N'\}$在$[-r,r]$上一致收敛。$\{S_N(-r)\}$也收敛。

由[一致收敛与极限交换](lesson:math.analysis.uniform-limit-theorems#thm-derivative-interchange)的定理 3，$S$在$[-r,r]$上可导，导数是$\sum na_nx^{n-1}$。$x_0$在这个区间的内部，所以在$x_0$处也是这样。

(3) ${x=0}$时两边都是$0$。设${x\ne0}$。在以$0$和$x$为端点的闭区间上，部分和一致收敛于$S$（定理 2）。由[一致收敛与极限交换](lesson:math.analysis.uniform-limit-theorems#thm-integral-interchange)的定理 2，积分和极限可以交换：

$$
\int_0^xS(t)\dd t=\lim_{N\to\infty}\sum_{n=0}^N\int_0^xa_nt^n\dd t=\sum_{n=0}^\infty\frac{a_n}{n+1}x^{n+1} .
$$

${x<0}$时，按$\int_0^x=-\int_x^0$处理，两边一起变号，式子照样成立。
:::

为什么想到这么做：求导给第$n$项多乘了一个$n$。$n$再大，也压不过等比数列$s^n$，所以收敛半径不变。由定理 2，导函数的级数也内闭一致收敛，求导和极限交换的条件就凑齐了。

这也回答了开头的第二个问题。那个处处不可导的函数，第$n$项是$\frac{\cos(13^n\pi x)}{2^n}$。求一次导，要多乘$13^n\pi$，分母上的$2^n$压不住它。幂级数求导只多乘$n$，没有这个麻烦。

导函数的收敛半径还是$R$，所以 (2) 可以反复用，$S$在$(-R,R)$上任意阶可导。求$n$次导，再代${x=0}$，只剩下常数项$n!\,a_n$。所以

$$
a_n=\frac{S^{(n)}(0)}{n!} .
$$

这就是说，幂级数正是它的和函数的泰勒级数。两个幂级数的和函数在$0$附近相同，它们的系数也就全都相同。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-1, 0.75], y: [-13, 17] }
functions:
  - expr: "1 / (1 - x)^2"
    label: |
      $y=\frac{1}{(1-x)^2}$
  - expr: "(1 - (k + 1) * x^k + k * x^(k + 1)) / (1 - x)^2"
    label: |
      部分和$y=1+2x+\cdots+kx^{k-1}$
sliders:
  - name: k
    min: 1
    max: 24
    step: 1
    default: 6
    label: |
      项数$k$
:::

${|x|<1}$时${\sum_{n=0}^\infty x^n=\frac{1}{1-x}}$。逐项求导得$\sum_{n=1}^\infty nx^{n-1}$，定理 3 说它的和是$\frac{1}{1-x}$的导数$\frac{1}{(1-x)^2}$。图里画的是这个:term[级数]{id="math.analysis.series"}的前$k$项之和与$\frac{1}{(1-x)^2}$。

- 取定${r<1}$，在$[-r,r]$上，$k$大了以后两条曲线就看不出差别。这是:term[内闭一致收敛]{id="math.analysis.locally-uniform-convergence"}。
- 越靠近${x=\pm1}$，要的$k$越大。在${x=-1}$处，:term[部分和]{id="math.analysis.partial-sum"}来回跳，越跳越远，级数:term[发散]{id="math.analysis.divergent-series"}。

![左：例 1 的系数开 n 次方以后在 1 和 2 之间跳，上极限是 2，收敛半径是 1/2；右：Σ xⁿ/n 的收敛半径是 1，|x| 小于 1 时绝对收敛，大于 1 时发散，两个端点情形不同](radius.svg)

左边是例 1 的$\sqrt[n]{|a_n|}$，在$1$和$2$之间跳。它的:term[上极限]{id="math.analysis.limit-superior"}是$2$，所以${R=\frac12}$。

右边是$\sum\frac{x^n}{n}$，:term[收敛半径]{id="math.analysis.radius-of-convergence"}是$1$。${|x|<1}$时:term[绝对收敛]{id="math.analysis.absolute-convergence"}，${|x|>1}$时发散。两个端点要单独判断：

- ${x=-1}$处是交错级数（alternating series），:term[条件收敛]{id="math.analysis.conditional-convergence"}（conditional convergence）。
- ${x=1}$处是调和级数（harmonic series），发散。

## 例题

### 例 1　比值没有极限时求收敛半径

开头的:term[幂级数]{id="math.analysis.power-series"}里，偶数次项的系数${a_n=2^n}$，奇数次项的系数${a_n=1}$。求它的:term[收敛半径]{id="math.analysis.radius-of-convergence"}。

**为什么想到这么做**：$n$为偶数时，比值$\frac{a_{n+1}}{a_n}$是$\frac1{2^n}$。$n$为奇数时，它是$2^{n+1}$。它没有:term[极限]{id="math.analysis.sequence-limit"}，比值算法用不上。开$n$次方以后却只有两个值，正好用:term[柯西-阿达马公式]{id="math.analysis.cauchy-hadamard-formula"}。

**推导**：$n$为偶数时${\sqrt[n]{|a_n|}=2}$，为奇数时它是$1$。没有一项大于$2$，等于$2$的项有无穷多个。所以:term[上极限]{id="math.analysis.limit-superior"}是$2$，${R=\frac12}$。

直接核对：

- ${|x|<\frac12}$时，每一项的绝对值都不超过$|2x|^n$。和公比是$|2x|$的等比级数比较，:term[级数]{id="math.analysis.series"}:term[绝对收敛]{id="math.analysis.absolute-convergence"}。
- ${|x|\ge\frac12}$时，偶数项的绝对值$|2x|^n$不小于$1$。项不趋于$0$，级数:term[发散]{id="math.analysis.divergent-series"}。

开头的第一个问题有了答案：它恰好在$\bigl(-\frac12,\frac12\bigr)$上:term[收敛]{id="math.analysis.convergent-series"}。收敛的范围由大的那些系数说了算，奇数项的系数再小也没有用。

### 例 2　$\sum\frac{x^n}{n}$的和函数

求$\sum_{n=1}^\infty\frac{x^n}{n}$在$(-1,1)$上的和函数。

**为什么想到这么做**：逐项求导以后是$\sum x^{n-1}$，它的和$\frac{1}{1-x}$是已知的。定理 3 保证和函数的导数就是它。再用「导数相同的函数只差一个常数」。

**推导**：${\sqrt[n]{\frac1n}\to1}$（见[数列的极限](lesson:math.analysis.sequences-limits)第 5 题）。由:term[柯西-阿达马公式]{id="math.analysis.cauchy-hadamard-formula"}，:term[收敛半径]{id="math.analysis.radius-of-convergence"}是$1$。记和函数为$S$，由定理 3，${|x|<1}$时

$$
S'(x)=\sum_{n=1}^\infty x^{n-1}=\frac{1}{1-x} .
$$

令${g(x)=S(x)+\ln(1-x)}$，则${g'(x)=\frac{1}{1-x}-\frac{1}{1-x}=0}$，${g(0)=0}$。由[中值定理的证明](lesson:math.analysis.mean-value-proofs)的例 1，$g$在$(-1,1)$上恒为$0$。所以${S(x)=-\ln(1-x)}$。

没有一项一项去加，靠导数就认出了和函数。拿${x=0.9}$核对，公式给出${\ln10\approx2.303}$，前 40 项加起来约是$2.300$。

${x=-1}$处，:term[级数]{id="math.analysis.series"}也:term[收敛]{id="math.analysis.convergent-series"}（交错级数）。它的和是不是$-\ln2$？定理 3 只管开区间，端点要另外证明，见第 7 题。

## 常见误区

- 「:term[收敛半径]{id="math.analysis.radius-of-convergence"}就是$\lim\bigl|\frac{a_n}{a_{n+1}}\bigr|$。」这个:term[极限]{id="math.analysis.sequence-limit"}不一定存在，例 1 就没有。它存在时才等于$R$。
- 「:term[幂级数]{id="math.analysis.power-series"}在收敛区间上:term[一致收敛]{id="math.analysis.uniform-convergence"}。」不一定：$\sum x^n$在$(-1,1)$上只是:term[内闭一致收敛]{id="math.analysis.locally-uniform-convergence"}。
- 「端点处的:term[收敛]{id="math.analysis.convergent-series"}情况和区间里一样。」不对：$\sum\frac{x^n}{n}$在两个端点处的情形就不同（几何图像）。端点要单独判断。
- 「逐项求导不改变收敛的范围。」收敛半径不变，端点处却可能变。$\sum\frac{(-1)^nx^n}{n}$在${x=1}$处收敛。逐项求导以后，那里的各项是$\pm1$，级数:term[发散]{id="math.analysis.divergent-series"}。
