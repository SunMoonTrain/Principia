---
id: math.analysis.parseval
title: |
  贝塞尔不等式与帕塞瓦尔等式
goal: |
  会把傅里叶系数看成正交展开的坐标，并用帕塞瓦尔等式求级数的和。
prerequisites: [math.analysis.fourier-convergence, math.linear-algebra.gram-schmidt]
minutes: 30
summary: |
  部分和是最佳平方逼近；系数平方和不超过$\frac1\pi\int f^2$，常常相等。
status: reviewed
---

## 这一节要回答的问题

把正整数的四次方的倒数全部加起来：

$$
1+\frac{1}{2^4}+\frac{1}{3^4}+\frac{1}{4^4}+\cdots\approx1.0823 .
$$

这个:term[级数]{id="math.analysis.series"}（series）的准确值，是$\pi^4$除以一个整数。这个整数是多少？整数的四次方，怎么会和$\pi$扯上关系？

线索在勾股定理里。[傅里叶级数](lesson:math.analysis.fourier-series)第 8 题把:term[三角函数系]{id="math.analysis.trig-system"}（trigonometric system）比作一组两两垂直的坐标轴，:term[傅里叶系数]{id="math.analysis.fourier-coefficients"}（Fourier coefficients）比作坐标。

有限维空间里，向量长度的平方等于坐标的平方和。坐标还给出子空间里离它最近的点。对函数，这些还成立吗？

## 讲解

### 正交投影

[内积空间](lesson:math.linear-algebra.inner-product-spaces#thm-integral-inner-product)里讲过:term[连续函数]{id="math.analysis.continuous-function"}（continuous function）的积分内积（inner product）。对$[-\pi,\pi]$上:term[可积]{id="math.analysis.riemann-integral"}（Riemann integrable）的函数，也照样记

$$
\langle f,g\rangle=\int_{-\pi}^{\pi}f(x)g(x)\dd x,\qquad\|f\|=\sqrt{\langle f,f\rangle} .
$$

差别只有一处。可积的函数不一定连续，${\|f\|=0}$推不出$f$处处是 0：它可以在有限个点上不是 0。勾股定理（Pythagorean theorem）的证明没有用到这一点，照样成立。三角不等式（triangle inequality）也成立，见第 8 题。

由[傅里叶级数](lesson:math.analysis.fourier-series#thm-orthogonality)的定理 1，下面这些函数两两正交，长度都是$1$。它们是一组正交规范（orthonormal）的函数：

$$
\frac{1}{\sqrt{2\pi}},\ \frac{\cos x}{\sqrt\pi},\ \frac{\sin x}{\sqrt\pi},\ \frac{\cos2x}{\sqrt\pi},\ \frac{\sin2x}{\sqrt\pi},\ \dots
$$

前$2N+1$个的线性组合，就是次数不超过$N$的三角多项式（trigonometric polynomial）。它们组成一个$2N+1$维的子空间。

::anchor{id="thm-best-approximation"}
**定理 1**　设$f$在$[-\pi,\pi]$上可积，$S_N$是它的:term[傅里叶级数]{id="math.analysis.fourier-series"}（Fourier series）的第$N$个:term[部分和]{id="math.analysis.partial-sum"}（partial sum）。对每个次数不超过$N$的三角多项式$T$，都有$\|f-T\|\ge\|f-S_N\|$，并且$\int_{-\pi}^{\pi}(f-S_N)^2\dd x=\int_{-\pi}^{\pi}f^2\dd x-\pi\bigl(\frac{a_0^2}{2}+\sum_{n=1}^N(a_n^2+b_n^2)\bigr)$。

读法：在次数不超过$N$的三角多项式里，部分和离$f$最近。它和$f$还差多少，由系数就算得出来。

:::proof
**证明**：设${0\le k\le N}$。由:term[傅里叶系数]{id="math.analysis.fourier-coefficients"}的定义，${\langle f,\cos kx\rangle=\pi a_k}$。由[傅里叶级数](lesson:math.analysis.fourier-series#thm-trig-polynomial)的定理 2，$S_N$自己的系数也是这些数，所以${\langle S_N,\cos kx\rangle=\pi a_k}$。相减得

$$
\langle f-S_N,\cos kx\rangle=0 .
$$

换成$\sin kx$，同理。于是$f-S_N$和每个次数不超过$N$的三角多项式都正交。$S_N-T$和$S_N$都是这样的三角多项式，由勾股定理，

$$
\begin{aligned}
\|f-T\|^2&=\|f-S_N\|^2+\|S_N-T\|^2\ge\|f-S_N\|^2,\\
\|f\|^2&=\|f-S_N\|^2+\|S_N\|^2 .
\end{aligned}
$$

最后算$\|S_N\|^2$。把$S_N$的平方展开再积分，由正交性，只剩各项自己的平方。常数项给出${\frac{a_0^2}{4}\cdot2\pi=\frac{\pi a_0^2}{2}}$，其余各项给出$\pi a_n^2$和$\pi b_n^2$。所以

$$
\|S_N\|^2=\pi\Bigl(\frac{a_0^2}{2}+\sum_{n=1}^N(a_n^2+b_n^2)\Bigr) .
$$

代进第二个式子，移项，就是要证的等式。
:::

第一个不等式里，只有${T=S_N}$时取等号。道理是，取了等号就有${\|S_N-T\|=0}$。像刚才那样展开，它的平方是各个系数之差的平方，乘上正数再相加。和是 0，系数就全都相同。

为什么想到这么做：这正是[正交补与正交投影](lesson:math.linear-algebra.orthogonal-projection)里的正交投影（orthogonal projection）。$S_N$是$f$在这个子空间上的投影，误差$f-S_N$和子空间正交。误差也可以是零函数，$f$自己就是这样的三角多项式时，就是如此。

所以按误差平方的积分来量，傅里叶部分和是最好的三角多项式逼近。系数不用一起调整，每个各算各的。

### 贝塞尔不等式

::anchor{id="thm-bessel"}
**定理 2**　设$f$在$[-\pi,\pi]$上:term[可积]{id="math.analysis.riemann-integral"}，则$\frac{a_0^2}{2}+\sum_{n=1}^\infty(a_n^2+b_n^2)$:term[收敛]{id="math.analysis.convergent-series"}（convergent series），并且$\frac{a_0^2}{2}+\sum_{n=1}^\infty(a_n^2+b_n^2)\le\frac1\pi\int_{-\pi}^{\pi}f(x)^2\dd x$。这叫作:term[贝塞尔不等式]{id="math.analysis.bessel-inequality"}（Bessel's inequality）。

读法：在各条坐标轴上的投影，长度的平方全部加起来，不超过$f$自己长度的平方。

:::proof
**证明**：记这个:term[级数]{id="math.analysis.series"}的:term[部分和]{id="math.analysis.partial-sum"}为

$$
\sigma_N=\frac{a_0^2}{2}+\sum_{n=1}^N(a_n^2+b_n^2) .
$$

由定理 1，${0\le\int_{-\pi}^{\pi}(f-S_N)^2\dd x=\int_{-\pi}^{\pi}f^2\dd x-\pi\sigma_N}$。所以每个$\sigma_N$都不超过$\frac1\pi\int_{-\pi}^{\pi}f^2\dd x$。

级数的项都不小于 0，所以$\sigma_N$单调递增。它又有:term[上界]{id="math.analysis.upper-bound"}（upper bound），由:term[确界原理]{id="math.analysis.supremum-principle"}（least-upper-bound property），$\{\sigma_N\}$有:term[上确界]{id="math.analysis.supremum"}（supremum，sup）。记它为$\sigma$，则${\sigma\le\frac1\pi\int_{-\pi}^{\pi}f^2\dd x}$。

任给${\varepsilon>0}$，有某个${\sigma_M>\sigma-\varepsilon}$。$\sigma_N$单调递增，所以${N\ge M}$时${\sigma-\varepsilon<\sigma_N\le\sigma}$。这说明级数收敛于$\sigma$。
:::

推论：级数收敛，各项就趋于$0$，所以${a_n\to0}$，${b_n\to0}$。频率足够高以后，系数要多小有多小。

[正交补与正交投影](lesson:math.linear-algebra.orthogonal-projection)第 7 题对连续的$f$得到过有限项的式子。这里$f$只要可积，并且把无穷多项一起加了起来。

### 帕塞瓦尔等式

::anchor{id="def-mean-square"}
若$\int_{-\pi}^{\pi}\bigl(f(x)-S_N(x)\bigr)^2\dd x\to0$（$N\to\infty$），就说$f$的:term[傅里叶级数]{id="math.analysis.fourier-series"}:term[平方平均收敛]{id="math.analysis.mean-square-convergence"}（convergence in mean square）于$f$。

读法：把每一点的误差平方，在整个周期上加起来，总量趋于$0$。

为什么这样定义：这是用长度$\|f-S_N\|$来量误差，正是定理 1 里取到最小的那个量。它不在乎个别点。在有限个点上改动$f$的值，$\int_{-\pi}^{\pi}(f-S_N)^2\dd x$不变。

边界情况：所以只凭平方平均收敛，定不出$f$在每一点的值。方波的:term[级数]{id="math.analysis.series"}在跳跃点:term[收敛]{id="math.analysis.convergent-series"}到中点，旁边还有:term[吉布斯现象]{id="math.analysis.gibbs-phenomenon"}（Gibbs phenomenon）。它却仍然平方平均收敛（第 8 题）。

::anchor{id="thm-parseval"}
**定理 3**　设$f$在$[-\pi,\pi]$上:term[可积]{id="math.analysis.riemann-integral"}。(1) $f$的傅里叶级数平方平均收敛于$f$，当且仅当$\frac{a_0^2}{2}+\sum_{n=1}^\infty(a_n^2+b_n^2)=\frac1\pi\int_{-\pi}^{\pi}f(x)^2\dd x$。这个等式叫作:term[帕塞瓦尔等式]{id="math.analysis.parseval-identity"}（Parseval's identity）。

::anchor{id="thm-parseval-continuous"}
(2) 设$f$以$2\pi$为周期、:term[连续]{id="math.analysis.continuous-function"}（continuous），并且在$[-\pi,\pi]$上:term[分段光滑]{id="math.analysis.piecewise-smooth"}（piecewise smooth），则$f$满足帕塞瓦尔等式。

读法：(1) 说的两件事是一回事。一件是:term[部分和]{id="math.analysis.partial-sum"}能把$f$逼近到误差趋于 0，另一件是各个坐标的平方正好凑足$f$长度的平方。(2) 指出一大类函数，对它们凑得足。

:::proof
**证明**：先证 (1)。由定理 1，

$$
\int_{-\pi}^{\pi}(f-S_N)^2\dd x=\int_{-\pi}^{\pi}f^2\dd x-\pi\Bigl(\frac{a_0^2}{2}+\sum_{n=1}^N(a_n^2+b_n^2)\Bigr) .
$$

左边趋于$0$，当且仅当右边括号里的数趋于$\frac1\pi\int_{-\pi}^{\pi}f^2\dd x$。

再证 (2)。由[傅里叶级数的收敛](lesson:math.analysis.fourier-convergence#thm-fourier-uniform)的定理 2，$S_N$:term[一致收敛]{id="math.analysis.uniform-convergence"}（uniform convergence）于$f$。所以任给${\varepsilon>0}$，$N$足够大时，处处都有${|f(x)-S_N(x)|<\varepsilon}$。于是

$$
\int_{-\pi}^{\pi}(f-S_N)^2\dd x\le2\pi\varepsilon^2 .
$$

$\varepsilon$是任给的，所以级数平方平均收敛。由 (1)，等式成立。
:::

为什么想到这么做：(1) 问的是，勾股定理能不能推到无穷维。答案要看坐标轴够不够用，也就是部分和能不能把$f$逼近到误差趋于$0$。(2) 用一致收敛给出平方平均收敛，是最省事的一条路。

事实上，帕塞瓦尔等式对每个可积的函数都成立，证明见第 8 题。坐标轴有无穷多条，去掉其中一条，剩下的还够不够用？见第 7 题。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-3.14159, 3.14159], y: [-1, 10.5] }
functions:
  - expr: "x^2"
    label: |
      $f(x)=x^2$
  - expr: "pi^2/3 + 4 * sum(k, 1, N, (-1)^k * cos(k*x) / k^2)"
    label: |
      部分和$S_N$
  - expr: "(x^2 - pi^2/3 - 4 * sum(k, 1, N, (-1)^k * cos(k*x) / k^2))^2"
    label: |
      误差的平方$(f-S_N)^2$
sliders:
  - name: N
    min: 1
    max: 10
    step: 1
    default: 1
    label: |
      $N$
:::

这是例 1 的${f(x)=x^2}$和它的:term[部分和]{id="math.analysis.partial-sum"}。第三条曲线是误差的平方，它和横轴之间的面积，就是定理 1 里的$\int_{-\pi}^{\pi}(f-S_N)^2\dd x$。

拖动$N$，这块面积越来越小。由定理 3，它趋于$0$，系数的平方和也就凑足了$\frac1\pi\int_{-\pi}^{\pi}f^2\dd x$。

## 例题

### 例 1　$\sum\frac{1}{n^4}$

用$f(x)=x^2$（$-\pi\le x\le\pi$）的:term[帕塞瓦尔等式]{id="math.analysis.parseval-identity"}求$\sum_{n=1}^\infty\frac{1}{n^4}$。

**为什么想到这么做**：$x^2$的:term[傅里叶系数]{id="math.analysis.fourier-coefficients"}是$\frac{1}{n^2}$量级，平方以后正好是$\frac{1}{n^4}$。另一边$\frac1\pi\int_{-\pi}^{\pi}x^4\dd x$又容易算。$x^2$延拓后:term[连续]{id="math.analysis.continuous-function"}、:term[分段光滑]{id="math.analysis.piecewise-smooth"}，定理 3 的 (2) 保证等式成立。

**推导**：$x^2$是偶函数，${b_n=0}$。${a_0=\frac1\pi\int_{-\pi}^{\pi}x^2\dd x=\frac{2\pi^2}{3}}$。${n\ge1}$时分部积分两次，

$$
a_n=\frac2\pi\int_0^\pi x^2\cos nx\dd x=\frac{4(-1)^n}{n^2} .
$$

又${\frac1\pi\int_{-\pi}^{\pi}x^4\dd x=\frac{2\pi^4}{5}}$。由帕塞瓦尔等式，

$$
\frac12\Bigl(\frac{2\pi^2}{3}\Bigr)^2+\sum_{n=1}^\infty\frac{16}{n^4}=\frac{2\pi^4}{5} ,
$$

所以

$$
16\sum_{n=1}^\infty\frac{1}{n^4}=\frac{2\pi^4}{5}-\frac{2\pi^4}{9}=\frac{8\pi^4}{45},\qquad\sum_{n=1}^\infty\frac{1}{n^4}=\frac{\pi^4}{90} .
$$

开头的那个整数是$90$。整数的四次方来自${n\ge1}$的那些坐标。$\pi$来自$x^2$的长度和常数项。勾股定理把它们连在一个等式里。

### 例 2　贝塞尔不等式给出的估计

设$f$在$[-\pi,\pi]$上:term[可积]{id="math.analysis.riemann-integral"}，${|f|\le1}$。证明

$$
\sum_{n=1}^\infty(a_n^2+b_n^2)\le2 ,
$$

并且${n\ge1}$的:term[傅里叶系数]{id="math.analysis.fourier-coefficients"}，绝对值都不超过$\sqrt2$。

**为什么想到这么做**：:term[贝塞尔不等式]{id="math.analysis.bessel-inequality"}把所有系数的平方和压在$\frac1\pi\int_{-\pi}^{\pi}f^2\dd x$下面。${|f|\le1}$时，这个积分很容易估计。

**推导**：${\frac1\pi\int_{-\pi}^{\pi}f^2\dd x\le\frac1\pi\cdot2\pi=2}$。由贝塞尔不等式，

$$
\sum_{n=1}^\infty(a_n^2+b_n^2)\le\frac{a_0^2}{2}+\sum_{n=1}^\infty(a_n^2+b_n^2)\le2 .
$$

左边每一个平方也都不超过$2$，所以${n\ge1}$的系数，绝对值都不超过$\sqrt2$。$a_0$不在内：${f=1}$时${a_0=2}$。

单看一个系数，这个界不算好。直接估计就有${|a_n|\le\frac1\pi\int_{-\pi}^{\pi}|\cos nx|\dd x=\frac4\pi}$，约是$1.27$，比$\sqrt2$还小。

贝塞尔不等式的长处，是一次管住所有的系数。比如，除$a_0$以外，绝对值不小于$\frac12$的系数至多有 8 个，不然平方和就超过 2 了。一个一个地估计，得不出这样的话。

## 常见误区

- 「:term[贝塞尔不等式]{id="math.analysis.bessel-inequality"}和:term[帕塞瓦尔等式]{id="math.analysis.parseval-identity"}是一回事，后者只是把前者写得更准。」不对。贝塞尔不等式从「平方的积分不小于$0$」就推得出来。要取等号，还得证明:term[部分和]{id="math.analysis.partial-sum"}能把$f$逼近到误差趋于$0$，这是定理 3 做的事。
- 「:term[平方平均收敛]{id="math.analysis.mean-square-convergence"}就是:term[逐点收敛]{id="math.analysis.pointwise-convergence"}（pointwise convergence）。」不对，平方平均收敛不管个别点。给方波在跳跃点规定函数值 1，它的:term[级数]{id="math.analysis.series"}在那里仍:term[收敛]{id="math.analysis.convergent-series"}到 0。平方平均收敛却照样成立（第 8 题）。
- 「最佳逼近要把所有系数一起调。」正交性使得每个系数各管各的。多加一项，前面的系数不用改（定理 1）。
