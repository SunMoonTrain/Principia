---
id: math.calculus.taylor-remainder
title: |
  泰勒公式的余项与误差估计
goal: |
  会用拉格朗日余项估计用泰勒多项式近似函数时的误差。
prerequisites: [math.calculus.taylor-polynomial]
minutes: 21
summary: |
  余项是$\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-a)^{n+1}$，$|f^{(n+1)}|\le M$时误差不超过$\frac{M|x-a|^{n+1}}{(n+1)!}$。
status: reviewed
---

## 这一节要回答的问题

想算$e$，手边却没有现成的值可以对照。只用加法和除法算${1+1+\frac1{2!}+\cdots+\frac1{n!}}$，加到哪一项，就敢说它和$e$相差不到百万分之一？$e$的值都不知道，怎么会知道差了多少？

带:term[佩亚诺余项]{id="math.calculus.peano-remainder"}（Peano remainder）的:term[泰勒公式]{id="math.calculus.taylor-formula"}（Taylor's formula）答不了这个问题。它只说误差是$o\bigl((x-a)^n\bigr)$，即${x\to a}$时比$(x-a)^n$小得多。在一个具体的$x$处误差有多大，它没有说。

[微分与线性近似](lesson:math.calculus.differentials)第 6 题估计过${\sqrt{1+x}\approx1+\frac x2}$的误差，靠的是比较平方。一般的函数怎样估计？

## 讲解

### 拉格朗日余项

先看最简单的情形，${n=0}$。这时${T_0(x)=f(a)}$，:term[余项]{id="math.calculus.remainder"}（remainder）就是${f(x)-f(a)}$。由:term[中值定理]{id="math.calculus.mean-value-theorem"}（mean value theorem），它等于${f'(\xi)(x-a)}$。这里的$\xi$在$a$和$x$之间。

再看$T_1$，它比$T_0$多出一项${f'(a)(x-a)}$。上面的余项和这一项一个样子，只是:term[导数]{id="math.calculus.derivative"}（derivative）换了地方取值。它不在$a$处，换到了一个不知道在哪里的点$\xi$上。下面的定理说，$n$是几都这样。

::anchor{id="thm-lagrange-remainder"}
**定理**　设$f$在包含$a$的区间$I$上$n+1$阶:term[可导]{id="math.calculus.differentiable"}（differentiable），$x\in I$，$x\ne a$，$T_n$是$f$在$a$处的$n$阶:term[泰勒多项式]{id="math.calculus.taylor-polynomial"}（Taylor polynomial），那么在$a$和$x$之间有一点$\xi$，使$f(x)=T_n(x)+R_n(x)$，其中$R_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-a)^{n+1}$。$R_n(x)$的这种写法叫作:term[拉格朗日余项]{id="math.calculus.lagrange-remainder"}（Lagrange remainder），这个等式叫作带拉格朗日余项的:term[泰勒公式]{id="math.calculus.taylor-formula"}。

读法：误差和没有写进来的下一项一个样子。把下一项里$a$处的导数换成$\xi$处的导数，得到的就正好是误差，一点也不差。

道理：把余项写成$t$的函数，再找一个简单的函数和它比。记

$$
R(t)=f(t)-T_n(t),\qquad g(t)=(t-a)^{n+1}.
$$

- 在$a$处，$T_n$的值和前$n$阶导数都和原来的函数一样。所以$R$的值和前$n$阶导数在那里都是零。
- $g$的值和前$n$阶导数，在$a$处也都是零。
- $T_n$的次数不超过$n$，求$n+1$次导就成了零。所以${R^{(n+1)}=f^{(n+1)}}$。
- $g$的$n+1$阶导数是常数$(n+1)!$。它的值和前$n$阶导数，在$a$以外都不是零。所以下面的分母都不是零。

现在用:term[柯西中值定理]{id="math.calculus.cauchy-mean-value-theorem"}（Cauchy's mean value theorem，见[洛必达法则](lesson:math.calculus.lhopital#thm-cauchy-mean-value)）。两个函数在$a$处都是零。所以在$a$和$x$之间有一点$\xi_1$，使

$$
\frac{R(x)}{g(x)}=\frac{R(x)-R(a)}{g(x)-g(a)}=\frac{R'(\xi_1)}{g'(\xi_1)}.
$$

$R'$、$g'$在$a$处也都是零。在$a$和$\xi_1$之间再用一次，得到$\xi_2$。这样一共用$n+1$次：

$$
\frac{R(x)}{g(x)}=\frac{R'(\xi_1)}{g'(\xi_1)}=\cdots=\frac{R^{(n+1)}(\xi_{n+1})}{g^{(n+1)}(\xi_{n+1})}=\frac{f^{(n+1)}(\xi_{n+1})}{(n+1)!}.
$$

取${\xi=\xi_{n+1}}$，两边乘以${g(x)=(x-a)^{n+1}}$，就是要证的等式。

为什么有用：$\xi$在哪里不知道，这不要紧。只要知道$f^{(n+1)}$在$a$和$x$之间的范围，就能估计误差。用不着知道$f(x)$本身等于多少。

边界情况：

- 它要的条件比:term[佩亚诺余项]{id="math.calculus.peano-remainder"}多。佩亚诺余项只要在$a$处$n$阶可导。它要在整个区间上$n+1$阶可导。
- $\xi$一般随$x$、$n$而变，不是一个固定的数。
- ${x=a}$时误差就是$0$，没有什么要估计的。

### 误差估计

::anchor{id="thm-remainder-bound"}
**推论**　设$f$在包含$a$和$x$的区间上$n+1$阶:term[可导]{id="math.calculus.differentiable"}。如果在$a$和$x$之间处处$\bigl|f^{(n+1)}\bigr|\le M$，那么用$T_n(x)$近似$f(x)$的误差满足$|R_n(x)|\le\frac{M}{(n+1)!}|x-a|^{n+1}$。

读法：不知道$\xi$在哪里，就按最坏的情形算。$n+1$阶:term[导数]{id="math.calculus.derivative"}的绝对值再大也不过$M$，误差再大也不过右边这个数。

这个上限里有两个因素：

- $|x-a|^{n+1}$在分子上。离$a$越远，上限越大。
- $(n+1)!$在分母上。$x$取定以后，$n$足够大时，它比$|x-a|^{n+1}$长得快。

$M$还可能随$n$变大。$e^x$、$\sin x$、$\cos x$没有这个麻烦：在有界的区间上，它们的各阶导数有一个共同的上界。所以不管$x$在哪里，${n\to\infty}$时误差都趋于$0$。

第 6 题证$e^x$的情形。别的函数要另外看，见第 8 题。

有时可以白得一阶。$\sin x$的:term[麦克劳林多项式]{id="math.calculus.maclaurin-polynomial"}（Maclaurin polynomial）里偶次项都是$0$，所以${T_3=T_4}$。拿$T_3$近似时，把它看成$T_4$，用$R_4$估计：

$$
\Bigl|\sin x-\Bigl(x-\frac{x^3}6\Bigr)\Bigr|\le\frac{|x|^5}{120}.
$$

用$R_3$只能得到$\frac{x^4}{24}$。$x$离$0$很近时，前一个上限要小得多，例 2 有具体的数。

:term[拉格朗日余项]{id="math.calculus.lagrange-remainder"}也管得住开头说的${\sqrt{1+x}\approx1+\frac x2}$，不必再比较平方。这时

$$
R_1(x)=-\frac{x^2}{8(1+\xi)^{3/2}}.
$$

${x>0}$时${\xi>0}$，分母大于$8$。所以误差不超过$\frac{x^2}8$，和那道题的结论一样。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-6, 6], y: [-3, 3] }
functions:
  - expr: "sin(x)"
    label: |
      $y=\sin x$
  - expr: "sum(k, 0, (m - 1)/2, (-1)^k * prod(j, 1, 2k + 1, x/j))"
    label: |
      $y=T_m(x)$
  - expr: "sum(k, 0, (m - 1)/2, (-1)^k * prod(j, 1, 2k + 1, x/j)) + prod(j, 1, m + 2, abs(x)/j)"
    label: |
      $y=T_m(x)+\frac{|x|^{m+2}}{(m+2)!}$
  - expr: "sum(k, 0, (m - 1)/2, (-1)^k * prod(j, 1, 2k + 1, x/j)) - prod(j, 1, m + 2, abs(x)/j)"
    label: |
      $y=T_m(x)-\frac{|x|^{m+2}}{(m+2)!}$
sliders:
  - name: m
    min: 1
    max: 11
    step: 2
    default: 3
    label: |
      泰勒多项式的阶数$m$（奇数）
:::

蓝色是$\sin x$，橙色是它的$m$阶:term[麦克劳林多项式]{id="math.calculus.maclaurin-polynomial"}$T_m$。绿色、紫色两条曲线是$T_m$加、减误差的上限$\frac{|x|^{m+2}}{(m+2)!}$。蓝色曲线始终夹在它们中间。

$x$离$0$越远，绿色、紫色两条张得越开。$m$每加$2$，它们贴在一起的范围就更宽。在这个范围里，蓝色曲线被夹得很紧，误差都很小。

## 例题

### 例 1　算$e$到$10^{-6}$

用${T_n(1)=1+1+\frac1{2!}+\cdots+\frac1{n!}}$近似$e$。$n$至少取几，两者的差才小于$10^{-6}$？

**为什么想到这么做**：$T_n$是$e^x$在原点的:term[泰勒多项式]{id="math.calculus.taylor-polynomial"}，这里取${x=1}$。$e^x$的各阶:term[导数]{id="math.calculus.derivative"}都是它自己，从原点到${x=1}$，不超过$e$。[两个重要极限](lesson:math.calculus.special-limits)里已经看到${e\le3}$。所以不必知道$e$是多少，就可以取${M=3}$。

**推导**：${0<\xi<1}$，所以${1<e^\xi<3}$，

$$
\frac1{(n+1)!}<R_n(1)=\frac{e^\xi}{(n+1)!}<\frac3{(n+1)!}.
$$

看右边。要$\frac3{(n+1)!}$小于$10^{-6}$，就要${(n+1)!>3\times10^6}$。${9!=362880}$不够，${10!=3628800}$够了，所以取${n=9}$能保证。

再看左边。${n=8}$时误差大于${\frac1{9!}\approx2.8\times10^{-6}}$，已经超了，$n$更小时误差更大。所以$n$至少取$9$。

算出来${T_9(1)=2.7182815\cdots}$，误差小于${\frac3{10!}\approx8.3\times10^{-7}}$。

这就回答了开头的问题：加到$\frac1{9!}$，就敢说相差不到百万分之一。误差是由:term[余项]{id="math.calculus.remainder"}的式子管住的，从头到尾没有用到$e$的真值。

### 例 2　$\sin x\approx x-\frac{x^3}6$有多准

${|x|\le0.5}$时，估计用${x-\frac{x^3}6}$近似$\sin x$的误差。

**为什么想到这么做**：这个多项式既是$T_3$也是$T_4$，用$R_4$估计更准。$\sin x$的五阶:term[导数]{id="math.calculus.derivative"}是$\cos x$。它的绝对值不超过$1$，取${M=1}$。

**推导**：

$$
|R_4(x)|=\Bigl|\frac{\cos\xi}{5!}x^5\Bigr|\le\frac{|x|^5}{120}\le\frac{0.5^5}{120}\approx2.6\times10^{-4}.
$$

用$R_3$只能得到${\frac{0.5^4}{24}\approx2.6\times10^{-3}}$，是它的十倍。

拿${x=0.5}$试一试。算出来是${0.5-\frac{0.125}6\approx0.47917}$，而${\sin0.5=0.479425\cdots}$。真正的误差约是$2.59\times10^{-4}$，上限只比它大一点点，这个估计很紧。

半个弧度将近$29^\circ$。这么大的角，只用两项，算出的正弦也只差万分之几。

## 常见误区

- 「$\xi$是一个确定的数，和$x$无关。」$\xi$一般随$x$和$n$而变，定理只说它存在。能用的只是它所在的范围。
- 「多取几项，误差一定更小。」拿$e^x$在${x=-3}$处看，真值约是$0.05$。只取一项是$1$，取两项是$-2$，取三项是$2.5$，离得越来越远。要取到很多项以后，误差才小下去。
- 「$M$取$a$处那个:term[导数]{id="math.calculus.derivative"}的绝对值就行。」$M$要管住$a$和$x$之间的每一点。比如用$1+x$近似$e^x$，后者在原点的:term[二阶导数]{id="math.calculus.second-derivative"}（second derivative）是$1$。照它算，${x=1}$处的误差不超过$\frac12$，可真正的误差是${e-2\approx0.718}$。
