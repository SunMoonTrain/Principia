---
id: math.calculus.ratio-root-tests
title: |
  比值判别法与根值判别法
goal: |
  会用比值判别法和根值判别法判断正项级数是否收敛。
prerequisites: [math.calculus.comparison-tests]
minutes: 19
summary: |
  相邻项之比或$n$次根趋于$\rho$：$\rho<1$收敛，$\rho>1$发散。
status: reviewed
---

## 这一节要回答的问题

看这个:term[级数]{id="math.calculus.series"}（series）：

$$
10+\frac{10^2}{2!}+\frac{10^3}{3!}+\cdots+\frac{10^n}{n!}+\cdots
$$

头几项约是 10、50、167、417，一项比一项大。第 9、10 两项都涨到了约 2756。这样的级数也能收敛吗？

$\sum\frac{n^2}{2^n}$、$\sum\frac{n!}{n^n}$也让人为难。通项里有指数、阶乘，和$\frac1{n^p}$比，很难找出合适的不等式。

:term[几何级数]{id="math.calculus.geometric-series"}（geometric series）$\sum q^n$的每一项都是前一项的$q$倍，收不收敛，看$q$就知道。一个级数的相邻两项之比，如果最终接近某个小于$1$的数，它是不是也像几何级数那样收敛？

## 讲解

### 比值判别法

::anchor{id="thm-ratio-test"}
**定理（:term[比值判别法]{id="math.calculus.ratio-test"}，ratio test）**　设$a_n>0$，${\frac{a_{n+1}}{a_n}\to\rho}$（$\rho$可以是$+\infty$）。${\rho<1}$时$\sum a_n$收敛；${\rho>1}$时$\sum a_n$发散；${\rho=1}$时这个判别法不能下结论。

读法：看每一项是前一项的多少倍。这个倍数到后来稳定在一个小于$1$的数，级数就收敛。稳定在一个大于$1$的数，或者趋于$+\infty$，项就越来越大，级数发散。

道理：先看${\rho<1}$。在$\rho$和$1$之间取一个数$q$。从某一项$N$起${\frac{a_{n+1}}{a_n}\le q}$，也就是

$$
a_{n+1}\le q\,a_n .
$$

从第$N$项一项一项推下去，${n\ge N}$时

$$
a_n\le a_Nq^{n-N}.
$$

右边是公比为$q$的:term[几何级数]{id="math.calculus.geometric-series"}的通项。由:term[比较判别法]{id="math.calculus.comparison-test"}（comparison test），$\sum a_n$收敛。

再看${\rho>1}$。从某一项起${a_{n+1}>a_n}$，通项越来越大，不趋于$0$，:term[级数]{id="math.calculus.series"}发散。

为什么有用：通项里有阶乘、指数时，相邻两项一比，往往能约掉一大片。

- $\sum\frac{n^2}{2^n}$的比值是${\frac{(n+1)^2}{2n^2}\to\frac12}$，收敛。
- $\sum\frac{n!}{10^n}$的比值是${\frac{n+1}{10}\to+\infty}$，发散。

边界情况：${\rho=1}$时，收敛、发散都可能。$\sum\frac1n$和$\sum\frac1{n^2}$的比值都趋于$1$，前者发散，后者收敛。

### 根值判别法

::anchor{id="thm-root-test"}
**定理（:term[根值判别法]{id="math.calculus.root-test"}，root test）**　设$a_n\ge0$，${\sqrt[n]{a_n}\to\rho}$（$\rho$可以是$+\infty$）。${\rho<1}$时$\sum a_n$收敛；${\rho>1}$时$\sum a_n$发散；${\rho=1}$时这个判别法不能下结论。

读法：每一项$a_n$都是某个数的$n$次方，这个数就是$\sqrt[n]{a_n}$。它到后来稳定在一个小于$1$的数，级数就收敛。稳定在一个大于$1$的数，或者趋于$+\infty$，级数就发散。

道理：先看${\rho<1}$。在$\rho$和$1$之间取一个数$q$。从某一项起${\sqrt[n]{a_n}\le q}$，即${a_n\le q^n}$，和:term[几何级数]{id="math.calculus.geometric-series"}$\sum q^n$比较就行。

再看${\rho>1}$。从某一项起${\sqrt[n]{a_n}>1}$，即${a_n>1}$。通项不趋于$0$，:term[级数]{id="math.calculus.series"}发散。

为什么有用：通项是某个式子的$n$次方时，开$n$次方正好去掉指数。比如$\sum\Bigl(\frac n{2n+1}\Bigr)^n$，

$$
\sqrt[n]{a_n}=\frac n{2n+1}\to\frac12 ,
$$

所以它收敛。

边界情况：${\rho=1}$时同样不能下结论。$\sum\frac1n$和$\sum\frac1{n^2}$的根值都趋于$1$。这是因为$\sqrt[n]n\to1$，下面就证。

### 两个判别法的关系

先看$\sqrt[n]n\to1$。写成${\sqrt[n]n=e^{\frac{\ln n}n}}$，只要看指数趋于几。

由${e^u\ge1+u}$（见[微分中值定理](lesson:math.calculus.mean-value-theorem)第 5 题），取${u=y-1}$，再取对数，得${\ln y\le y-1}$。令${y=\sqrt n}$，得${\ln n\le2\sqrt n}$。所以

$$
0\le\frac{\ln n}n\le\frac2{\sqrt n}\to0 .
$$

指数趋于$0$。由$e^x$的:term[连续性]{id="math.calculus.continuous"}（continuity），${\sqrt[n]n\to e^0=1}$。

再看两个判别法谁管得宽。比值趋于$\rho$时，$\sqrt[n]{a_n}$也趋于$\rho$。

- ${0<\rho<+\infty}$的情形，证明见第 5 题。
- ${\rho=0}$的情形，任取${\varepsilon>0}$。从某一项$N$起${a_n\le a_N\varepsilon^{n-N}}$。右边开$n$次方趋于$\varepsilon$，而$\varepsilon$可以任意小。
- ${\rho=+\infty}$的情形，任取${M>0}$。从某一项$N$起${a_n\ge a_NM^{n-N}}$。右边开$n$次方趋于$M$，而$M$可以任意大。

所以能用:term[比值判别法]{id="math.calculus.ratio-test"}的地方，:term[根值判别法]{id="math.calculus.root-test"}也能用。比值往往好算，通常先试比值。

反过来不成立。取${a_n=2^{(-1)^n-n}}$，各项是

$$
\frac14,\ \frac12,\ \frac1{16},\ \frac18,\ \frac1{64},\ \frac1{32},\ \dots
$$

相邻两项之比在$2$和$\frac18$之间来回跳，不趋于任何数。可是

$$
\sqrt[n]{a_n}=2^{\frac{(-1)^n}n-1}\to\frac12 .
$$

由根值判别法，$\sum a_n$收敛。比值时大时小，开$n$次方却把这种起伏摊平了。

边界情况：:term[极限]{id="math.calculus.sequence-limit"}（limit of a sequence）是$1$时，两个判别法都下不了结论。这时换别的办法，比如[比较判别法与积分判别法](lesson:math.calculus.comparison-tests)里的那些。什么样的级数会落到这一步，见第 7 题。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 41], y: [0, 3.5] }
functions:
  - expr: "1 + 0*x"
    label: |
      $y=1$
  - expr: "r + 0*x"
    label: |
      $y=r$
sequences:
  - expr: "(n + 1)^2*r/n^2"
    n: [2, 40]
    label: |
      比值$\frac{a_{n+1}}{a_n}$
  - expr: "n^(2/n)*r"
    n: [2, 40]
    label: |
      根值$\sqrt[n]{a_n}$
sliders:
  - name: r
    min: 0.3
    max: 1.5
    step: 0.05
    default: 0.6
    label: |
      $a_n=n^2r^n$里的$r$
:::

:term[级数]{id="math.calculus.series"}是$\sum n^2r^n$，横轴是$n$（图上写作 x）。

- 绿色的点是:term[比值判别法]{id="math.calculus.ratio-test"}看的比值，等于$\bigl(1+\frac1n\bigr)^2r$。
- 紫色的点是:term[根值判别法]{id="math.calculus.root-test"}看的根值，等于$n^{2/n}r$。

两串点都趋于橙色横线${y=r}$，比值靠得快，根值靠得慢。

拖动$r$，把橙线和蓝线${y=1}$比一比。

- 橙线在蓝线下方时，两串点最终都落到蓝线下面，级数收敛。
- 橙线在蓝线上方时，级数发散。
- 两条线重合时，${r=1}$，判别法不能下结论。这时级数是$\sum n^2$，通项不趋于$0$，发散。

判别法只看「最终」。$r$比$1$只小一点时，图上的 40 项还不够，紫点还没有落到蓝线下面，可它迟早会落下去。

## 例题

### 例 1　阶乘和$n$次方

判断$\sum_{n=1}^\infty\frac{n!}{n^n}$和$\sum_{n=2}^\infty\Bigl(1-\frac1n\Bigr)^{n^2}$是否收敛。

**为什么想到这么做**：第一个有阶乘，相邻两项一比，阶乘就约掉了。第二个的指数是$n^2$，开$n$次方，指数降成$n$。两个都会碰到$\bigl(1+\frac1n\bigr)^n$，用:term[第二个重要极限]{id="math.calculus.second-special-limit"}（limit defining $e$）。

**推导**：第一个，

$$
\frac{a_{n+1}}{a_n}=\frac{(n+1)!}{(n+1)^{n+1}}\cdot\frac{n^n}{n!}=\Bigl(\frac n{n+1}\Bigr)^n=\frac1{\bigl(1+\frac1n\bigr)^n}\to\frac1e.
$$

$\frac1e$小于$1$，由:term[比值判别法]{id="math.calculus.ratio-test"}，它收敛。第二个，

$$
\sqrt[n]{a_n}=\Bigl(1-\frac1n\Bigr)^n=\frac1{\bigl(1+\frac1{n-1}\bigr)^{n-1}\bigl(1+\frac1{n-1}\bigr)}\to\frac1e.
$$

由:term[根值判别法]{id="math.calculus.root-test"}，它也收敛。

第二个的底数$1-\frac1n$越来越接近$1$，看上去不会缩得多快。可指数$n^2$长得更快：${n=10}$时，通项已经只有${0.9^{100}\approx0.00003}$。

### 例 2　阶乘比指数长得快

证明对任何实数$x$，$\frac{x^n}{n!}\to0$。

**为什么想到这么做**：直接看$\frac{x^n}{n!}$不好估计。可只要$\sum\frac{|x|^n}{n!}$收敛，它的通项就趋于$0$。这个:term[级数]{id="math.calculus.series"}正适合用:term[比值判别法]{id="math.calculus.ratio-test"}。

**推导**：${x=0}$时显然。${x\ne0}$时，记${a_n=\frac{|x|^n}{n!}}$，则

$$
\frac{a_{n+1}}{a_n}=\frac{|x|}{n+1}\to0 .
$$

0 小于 1，所以$\sum a_n$收敛，通项$a_n\to0$。这就是${\Bigl|\frac{x^n}{n!}\Bigr|\to0}$。

取${x=10}$，就是开头的级数，所以它收敛。相邻两项之比是$\frac{10}{n+1}$。

- ${n\le8}$时，比值大于$1$，项一路变大。
- ${n=9}$时，比值正好是$1$，第 9、10 两项一样大，都约是 2756。
- 往后比值小于$1$，而且越来越小，项很快就缩下去了。

到第 26 项已经不到$0.25$。前 10 项的和约是 12841，全部加起来约是 22025。

## 常见误区

- 「比值小于$1$，:term[级数]{id="math.calculus.series"}就收敛。」要比值的:term[极限]{id="math.calculus.sequence-limit"}小于$1$。$\sum\frac1n$的比值是$\frac n{n+1}$，每一个都小于$1$，级数却发散。
- 「比值的极限是$1$，级数发散。」${\rho=1}$时不能下结论。$\sum\frac1{n^2}$的比值也趋于$1$，却收敛。
- 「:term[比值判别法]{id="math.calculus.ratio-test"}能处理所有的:term[正项级数]{id="math.calculus.nonnegative-series"}（series of nonnegative terms）。」要用它，比值得有极限，或者趋于$+\infty$，而且极限不是$1$。别的级数，要用:term[根值判别法]{id="math.calculus.root-test"}、:term[比较判别法]{id="math.calculus.comparison-test"}或者:term[积分判别法]{id="math.calculus.integral-test"}（integral test）去试。
