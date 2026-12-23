---
id: math.calculus.taylor-series
title: |
  泰勒级数
goal: |
  会把$e^x$、$\sin x$、$\ln(1+x)$等函数展开成幂级数，并说明展开式在什么范围内成立。
prerequisites: [math.calculus.power-series, math.calculus.taylor-remainder]
minutes: 27
summary: |
  余项趋于$0$时泰勒级数收敛到$f$；$e^x$、$\sin x$处处成立，$\ln(1+x)$在$-1<x\le1$。
status: reviewed
---

## 这一节要回答的问题

[泰勒公式](lesson:math.calculus.taylor-polynomial)里有$\sin x$的展开式。取$x$为$100$弧度，一项一项加下去：

$$
100-\frac{100^3}{3!}+\frac{100^5}{5!}-\frac{100^7}{7!}+\cdots
$$

第二项约是$-17$万，第三项约是$8300$万，最大的一项约有$10^{42}$。可${\sin100}$只有约$-0.51$。这样一串大得离谱的数，正负相加，真的会得到它吗？

换成$\ln(1+x)$的展开式，$x$才到$2$就不行了，见[泰勒公式的余项与误差估计](lesson:math.calculus.taylor-remainder)第 8 题。一个展开式在哪些$x$处成立，该怎么判断？

## 讲解

### 泰勒级数

先看$e^x$。它在$0$处的$n$阶:term[泰勒多项式]{id="math.calculus.taylor-polynomial"}（Taylor polynomial）是$1+x+\frac{x^2}{2!}+\cdots+\frac{x^n}{n!}$。阶数一直加大，不停下来，就写成了一个:term[幂级数]{id="math.calculus.power-series"}（power series）。别的函数也可以这样做。

::anchor{id="def-taylor-series"}
设$f$在$a$附近任意阶:term[可导]{id="math.calculus.differentiable"}（differentiable），以$\frac{f^{(n)}(a)}{n!}$为系数的幂级数${\sum_{n=0}^\infty\frac{f^{(n)}(a)}{n!}(x-a)^n}$叫作$f$在$a$处的:term[泰勒级数]{id="math.calculus.taylor-series"}（Taylor series），$a=0$时也叫:term[麦克劳林级数]{id="math.calculus.maclaurin-series"}（Maclaurin series）。

读法：把泰勒多项式一直写下去，写成无穷多项的和。

为什么这样定义：它的前$n+1$项之和，正是$n$阶泰勒多项式$T_n(x)$。所以它的:term[部分和]{id="math.calculus.partial-sum"}（partial sum）就是阶数越来越高的泰勒多项式。它收敛不收敛，就看${n\to\infty}$时$T_n(x)$有没有:term[极限]{id="math.calculus.sequence-limit"}（limit of a sequence）。

由:term[泰勒公式]{id="math.calculus.taylor-formula"}（Taylor's formula），${f(x)=T_n(x)+R_n(x)}$。下面的定理随即可得。

::anchor{id="thm-taylor-series-sum"}
**定理**　设$f$在$a$附近任意阶可导，在$x$处有定义。$f$的泰勒级数在$x$处收敛到$f(x)$，当且仅当:term[余项]{id="math.calculus.remainder"}（remainder）${R_n(x)=f(x)-T_n(x)}$在$n\to\infty$时趋于$0$。

读法：加出来的是不是$f(x)$，只看误差趋不趋于$0$。

道理：前$n+1$项的和是$T_n(x)$，也就是$f(x)-R_n(x)$。它趋于$f(x)$，和${R_n(x)\to0}$是一回事。

为什么有用：要证展开式成立，就去估计余项。只算出:term[收敛半径]{id="math.calculus.radius-of-convergence"}（radius of convergence）是不够的。它说明:term[级数]{id="math.calculus.series"}（series）收敛，不说明和就是$f(x)$。

边界情况：级数处处收敛，和也可以不是$f(x)$。设${x\ne0}$时${f(x)=e^{-1/x^2}}$，另外规定${f(0)=0}$。它在$0$处的各阶:term[导数]{id="math.calculus.derivative"}（derivative）都是$0$，这里不证，[泰勒公式](lesson:math.calculus.taylor-polynomial)第 8 题用过这件事。

所以它的麦克劳林级数各项都是$0$，处处收敛，和处处是$0$。可${x\ne0}$时${f(x)>0}$。两者只在${x=0}$处相等。

### $e^x$、$\sin x$、$\cos x$

::anchor{id="thm-exp-sin-cos-series"}
**定理**　对一切实数$x$，$e^x$、$\sin x$、$\cos x$都等于它们的:term[麦克劳林级数]{id="math.calculus.maclaurin-series"}。

$$
\begin{aligned}
e^x&=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\cdots,\\
\sin x&=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots,\\
\cos x&=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots.
\end{aligned}
$$

读法：$x$取多大都行。只要加的项够多，和就离真正的值要多近有多近。

道理：先看系数$\frac{f^{(n)}(0)}{n!}$。从${n=0}$起，各阶:term[导数]{id="math.calculus.derivative"}在$0$处的值依次是：

- $e^x$的都是$1$。
- $\sin x$的是$0,1,0,-1$，再循环。
- $\cos x$的是$1,0,-1,0$，再循环。

再看:term[余项]{id="math.calculus.remainder"}。${x=0}$时余项是$0$，不用证，下面设${x\ne0}$。

$e^x$的各阶导数都是它自己。$\sin x$、$\cos x$的各阶导数仍是这两个函数之一，最多差一个负号。在$0$和$x$之间，这些导数的绝对值都不超过$e^{|x|}$。由:term[拉格朗日余项]{id="math.calculus.lagrange-remainder"}（Lagrange remainder），

$$
|R_n(x)|\le e^{|x|}\frac{|x|^{n+1}}{(n+1)!}.
$$

$x$取定以后，$e^{|x|}$是一个固定的数。由[比值判别法与根值判别法](lesson:math.calculus.ratio-root-tests)的例 2，${\frac{|x|^{n+1}}{(n+1)!}\to0}$。所以${R_n(x)\to0}$，展开式成立。

这就回答了开头的第一个问题：那一串数加起来，确实是$\sin100$。前面的项虽然大，到第 50 项就到了顶，往后一项比一项小。加到第 137 项，误差已经不到$0.001$。分母上的阶乘，最后总会把分子上$100$的幂远远甩开。

为什么有用：三个:term[级数]{id="math.calculus.series"}的:term[收敛半径]{id="math.calculus.radius-of-convergence"}都是$+\infty$，展开式处处成立。许多地方直接拿它们来算这三个函数，甚至拿它们作定义。

边界情况：处处收敛，不等于处处好算。$e^{-20}$的级数，各项先变大，最大的约有$4.3\times10^7$。它们再正负相消，最后只剩约$2\times10^{-9}$。

计算机做小数运算，常用的格式只保留十六位左右的数字。照着级数直接相加，每一步的舍入误差就把这么小的结果淹没了。先算$e^{20}$再取倒数，就好得多。

### $\ln(1+x)$

::anchor{id="thm-log-series"}
**定理**　$-1<x\le1$时，$\ln(1+x)=\sum_{n=1}^\infty\frac{(-1)^{n+1}x^n}n$，即$x-\frac{x^2}2+\frac{x^3}3-\cdots$。特别地，$\ln2=1-\frac12+\frac13-\cdots$。

读法：从$-1$的右边一直到$1$，展开式都成立。右端点$1$算在内，左端点$-1$不算。

道理：${t\ne-1}$时，由等比数列的前$n$项和，

$$
\frac1{1+t}=1-t+t^2-\cdots+(-1)^{n-1}t^{n-1}+\frac{(-1)^nt^n}{1+t}.
$$

设${x>-1}$，两边从$0$到$x$积分，

$$
\ln(1+x)=x-\frac{x^2}2+\cdots+\frac{(-1)^{n-1}x^n}n+(-1)^n\int_0^x\frac{t^n}{1+t}\,\dd t.
$$

前面$n$项正是$T_n(x)$，最后一项就是:term[余项]{id="math.calculus.remainder"}$R_n(x)$。分两种情形估计它。

先设${0\le x\le1}$。:term[被积函数]{id="math.calculus.integrand"}（integrand）$\frac{t^n}{1+t}$在$0$和$t^n$之间。由:term[保序性]{id="math.calculus.integral-monotonicity"}（monotonicity），

$$
|R_n(x)|\le\int_0^xt^n\,\dd t=\frac{x^{n+1}}{n+1}\le\frac1{n+1}.
$$

再设${-1<x<0}$。这时${x\le t\le0}$，所以${1+t\ge1+x>0}$，

$$
|R_n(x)|\le\frac{|x|^{n+1}}{(n+1)(1+x)}.
$$

$x$是取定的，右边也趋于$0$。两种情形下都有${R_n(x)\to0}$。

为什么这样证：换成:term[拉格朗日余项]{id="math.calculus.lagrange-remainder"}，有一段$x$证不出来。$\ln(1+x)$的拉格朗日余项是

$$
R_n(x)=\frac{(-1)^n}{n+1}\Bigl(\frac x{1+\xi}\Bigr)^{n+1}.
$$

难处在${-1<x<-\frac12}$这一段。$\xi$要是离$x$很近，括号里的绝对值就大于$1$。这样就估计不出余项趋于$0$。把余项写成积分，里面没有位置不明的$\xi$，就绕开了这个困难。

在${x=1}$处，两种写法给出同样的上限$\frac1{n+1}$。:term[交错调和级数]{id="math.calculus.alternating-harmonic-series"}（alternating harmonic series）的和是$\ln2$，就由此得到。

边界情况：

- ${x=-1}$时，:term[级数]{id="math.calculus.series"}是:term[调和级数]{id="math.calculus.harmonic-series"}（harmonic series）的相反数，发散。$\ln(1+x)$在那里也没有定义。
- ${x>1}$时，$\ln(1+x)$有定义，级数却发散。道理见第 7 题。

所以这个展开式只在$-1<x\le1$成立。开头的第二个问题也有了答案。写出余项，看它在哪些$x$处趋于$0$，展开式就在那里成立。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-6, 6], y: [-3, 3] }
functions:
  - expr: "sin(x)"
    label: |
      $y=\sin x$
  - expr: "sum(k, 0, m, (-1)^k*x^(2*k + 1)/prod(j, 1, 2*k + 1, j))"
    label: |
      $\sin x$的麦克劳林多项式，到$x^{2m+1}$项
  - expr: "ln(1 + x)"
    label: |
      $y=\ln(1+x)$
  - expr: "sum(k, 1, m, (-1)^(k + 1)*x^k/k)"
    label: |
      $\ln(1+x)$的麦克劳林多项式，到$x^m$项
sliders:
  - name: m
    min: 1
    max: 15
    step: 1
    default: 3
    label: |
      $m$
:::

蓝线是$\sin x$，橙线是它的:term[麦克劳林多项式]{id="math.calculus.maclaurin-polynomial"}（Maclaurin polynomial）。绿线是$\ln(1+x)$，紫线是它的麦克劳林多项式。增大$m$，比一比这两对曲线。

- 橙线贴住蓝线的范围越来越宽。$m$一直加大，要多宽有多宽，因为$\sin x$的展开式对一切$x$成立。
- 紫线只在$-1<x\le1$上贴近绿线。往左越靠近${x=-1}$，贴近得越慢。过了${x=1}$，$m$大了以后，紫线甩得越来越远。

## 例题

### 例 1　算$\ln1.5$

用$\ln(1+x)$的展开式算$\ln1.5$。按讲解里对:term[余项]{id="math.calculus.remainder"}的估计，取几项就能保证误差不超过$0.0005$？

**为什么想到这么做**：取${x=0.5}$，展开式在这里成立。${0\le x\le1}$时，余项的绝对值不超过$\frac{x^{n+1}}{n+1}$。看$n$取到几，这个上限才够小。

**推导**：${x=0.5}$时${|R_n|\le\frac{0.5^{n+1}}{n+1}}$。

- ${n=6}$时，上限约是$0.0011$，不够。
- ${n=7}$时，上限约是$0.00049$，够了。

所以取前$7$项。算出来${T_7(0.5)\approx0.40580}$，而${\ln1.5\approx0.40547}$。实际误差约$0.00034$，在上限以内。

只用加减乘除，七项就把一个对数算到只差万分之三左右。算$\ln2$就要用${x=1}$，这时上限是$\frac1{n+1}$。同样的要求，得取$1999$项才能保证。

### 例 2　算$e^{-1}$

用$e^x$的:term[级数]{id="math.calculus.series"}算$e^{-1}$，要误差不超过$0.0005$，加到哪一项为止？

**为什么想到这么做**：取${x=-1}$，级数是$1-1+\frac1{2!}-\frac1{3!}+\cdots$，正负相间。从第二项起，各项的绝对值$\frac1{n!}$单调递减趋于$0$。所以可以用:term[交错级数判别法]{id="math.calculus.alternating-series-test"}（alternating series test）的误差估计：误差不超过第一个丢掉的项。

**推导**：要$\frac1{n!}$不超过$0.0005$，就要${n!\ge2000}$。${6!=720}$不够，${7!=5040}$够了。所以第一个丢掉的是$\frac1{7!}$，加到$\frac1{6!}$为止：

$$
1-1+\frac12-\frac16+\frac1{24}-\frac1{120}+\frac1{720}\approx0.36806 .
$$

误差不超过${\frac1{5040}\approx0.0002}$。实际上${e^{-1}\approx0.36788}$，只差约$0.00018$。

:term[拉格朗日余项]{id="math.calculus.lagrange-remainder"}给出同样的上限。这时${-1<\xi<0}$，所以${e^\xi<1}$，

$$
|R_6(-1)|=\frac{e^\xi}{7!}<\frac1{5040}.
$$

分母上的阶乘长得快，所以只加到$\frac1{6!}$，保留三位小数就已经是对的$0.368$。

## 常见误区

- 「$f$任意阶:term[可导]{id="math.calculus.differentiable"}，它的:term[泰勒级数]{id="math.calculus.taylor-series"}就收敛到$f$。」$e^{-1/x^2}$（在$0$处规定为$0$）就不是这样。它的:term[麦克劳林级数]{id="math.calculus.maclaurin-series"}处处收敛，和处处是$0$。要证:term[余项]{id="math.calculus.remainder"}趋于$0$。
- 「$\ln(1+x)$的展开式对一切${x>-1}$成立。」只在$-1<x\le1$成立。${x=2}$时:term[级数]{id="math.calculus.series"}发散，虽然$\ln3$有定义。
- 「$\sin x$的展开式只在$0$附近好用。」它对一切$x$都成立。$x$很大时要的项多，可以先减去$2\pi$的整数倍，挪到$[-\pi,\pi]$里再算。例如${100-32\pi\approx-0.531}$，代进去只取三项，误差就不到$10^{-5}$。
