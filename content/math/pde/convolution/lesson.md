---
id: math.pde.convolution
title: |
  卷积与卷积定理
goal: |
  会计算两个函数的卷积，并用卷积定理把卷积的傅里叶变换化成两个变换的乘积。
prerequisites: [math.pde.fourier-inversion, math.calculus.dirac-delta]
minutes: 34
summary: |
  $f*g$是平移的$f$按$g$加权叠加；两者绝对可积、一个有界时，$\widehat{f*g}=\hat f\hat g$。
status: reviewed
---

## 这一节要回答的问题

相机没有对准焦，照片就糊了：每一点的亮度变成了它周围一小片亮度的加权平均。这样把一个函数「抹开」，怎样用式子写？抹开以后，它的:term[傅里叶变换]{id="math.pde.fourier-transform"}（Fourier transform）和原来的有什么关系？

## 讲解

### 卷积

最简单的抹开是取平均。取一个正数$h$，把$f(x)$换成函数在$[x-h,x+h]$上的平均值。令${s=x-y}$换元，

$$
\frac1{2h}\int_{x-h}^{x+h}f(s)\dd s=\int_{-h}^{h}f(x-y)\,\frac{\dd y}{2h}.
$$

记$g$为宽$2h$、高$\frac1{2h}$的矩形，中心在原点。右边就是$\int_{-\infty}^{+\infty}f(x-y)g(y)\dd y$。它把平移到各处的$f$，按权重$g(y)\dd y$加起来。

照片糊了也是这样。没有对准焦时，一个亮点被抹成一小片光斑。光斑里的亮度怎样分布，$g$就是什么样子。光只是散开了，没有变多变少，所以权重之和仍是$1$。

::anchor{id="def-convolution"}
设$f$、$g$中一个有界、在每个有限区间上可积（integrable），另一个:term[绝对可积]{id="math.pde.absolutely-integrable"}（absolutely integrable）。函数$(f*g)(x)=\int_{-\infty}^{+\infty}f(x-y)g(y)\dd y$叫作$f$和$g$的:term[卷积]{id="math.pde.convolution"}（convolution）。

读法：把平移到各处的$f$，按$g$加权叠加。

为什么这样定义：$f(x-y)$是向右平移了$y$的$f$。$g(y)\dd y$是这一份的权重。前面的条件，管的是积分收敛。设${|f|\le M}$，则

$$
|f(x-y)g(y)|\le M|g(y)| .
$$

由[无穷区间上的反常积分](lesson:math.calculus.improper-integrals#thm-improper-comparison)的比较判别法（comparison test），积分对每个$x$都绝对收敛（absolutely convergent）。$g$有界时同理。那一节设被积函数连续，有跳跃时判别法照样成立，见[傅里叶变换](lesson:math.pde.fourier-transform#def-absolutely-integrable)一节。

两个函数的地位是一样的。先在有限区间上换元，把$y$换成$x-y$，再取极限，得${f*g=g*f}$。函数有跳跃时，这样的换元也成立，见[傅里叶变换](lesson:math.pde.fourier-transform#thm-fourier-properties)一节定理 1 的证明。所以哪一个有界都一样。

边界情况：设$f$、$g$在负半轴上都为$0$。这时$f(x-y)g(y)$只在${0\le y\le x}$上可能不为$0$。所以${x>0}$时

$$
(f*g)(x)=\int_0^xf(x-y)g(y)\dd y ,
$$

${x\le0}$时${(f*g)(x)=0}$。

常微分方程[阶跃函数、冲激与卷积](lesson:math.ode.convolution-impulse#def-convolution)一节的卷积，也是从$0$积到$t$的这个式子。两处管的函数却不一样：

- 那里的积分区间是有限的，两个函数在$[0,+\infty)$上分段连续就行。它们可以无界，也可以不绝对可积。
- 这里的积分从$-\infty$到$+\infty$，所以要一个有界，另一个绝对可积。

$g$越窄，抹得越轻。取[狄拉克 δ 函数](lesson:math.calculus.dirac-delta#def-dirac-delta)一节的矩形尖峰$\delta_\varepsilon$，它高$\frac1\varepsilon$，宽$\varepsilon$。设$f$和它照定义能做卷积，并且$f$在包含$x$的一个开区间上连续。把$f(x-y)$看成$y$的函数，由筛选性质（sifting property），${\varepsilon\to0^+}$时

$$
(f*\delta_\varepsilon)(x)=\int_{-\infty}^{+\infty}f(x-y)\delta_\varepsilon(y)\dd y\to f(x) .
$$

面积为$1$的窄尖峰，几乎不把$f$抹开。$\delta$在卷积里的作用，就像乘法里的$1$。换成那一节第 6 题的三角形尖峰，结论也一样。

### 卷积定理

例 1 会算出，两个宽为$2$、高为$1$的矩形，:term[卷积]{id="math.pde.convolution"}是一个三角形。矩形的:term[傅里叶变换]{id="math.pde.fourier-transform"}是$\frac{2\sin\xi}\xi$，$\xi$是:term[频率变量]{id="math.pde.frequency-variable"}（frequency variable）。三角形的变换，正好是它的平方。这不是巧合。

$f*g$是许多平移过的$f$，按权重$g(y)\dd y$叠加起来的。平移$y$只让变换乘上$e^{-i\xi y}$，见[傅里叶变换](lesson:math.pde.fourier-transform#thm-fourier-properties)一节定理 1（1）。加起来，正是

$$
\hat f(\xi)\int_{-\infty}^{+\infty}g(y)e^{-i\xi y}\dd y=\hat f(\xi)\hat g(\xi) .
$$

::anchor{id="thm-convolution"}
**定理（:term[卷积定理]{id="math.pde.convolution-theorem"}，convolution theorem）**　设$f$、$g$都:term[绝对可积]{id="math.pde.absolutely-integrable"}，其中一个有界，则$f*g$也绝对可积，并且对一切$\xi$，$\widehat{f*g}(\xi)=\hat f(\xi)\,\hat g(\xi)$。

读法：在$x$这边做卷积，在频率那边只是相乘。

:::proof
**证明思路**：把卷积代进变换，交换两个积分的次序。再把$e^{-i\xi x}$拆成$e^{-i\xi(x-y)}e^{-i\xi y}$，

$$
\widehat{f*g}(\xi)=\int_{-\infty}^{+\infty}g(y)e^{-i\xi y}\Bigl(\int_{-\infty}^{+\infty}f(x-y)e^{-i\xi(x-y)}\dd x\Bigr)\dd y=\hat f(\xi)\,\hat g(\xi) .
$$

里层令${s=x-y}$，就是$\hat f(\xi)$。

为什么可以交换：被积函数的绝对值在整个平面上的积分是$\int|f|\dd x\cdot\int|g|\dd y$，有限。这时可以交换次序，这里不证。闭矩形上的连续函数，见[二重积分](lesson:math.vector-calculus.double-integrals#thm-fubini)的富比尼定理（Fubini's theorem）。

光学[夫琅禾费衍射与傅里叶变换](lesson:physics.optics.fourier-optics#thm-convolution)一节也说「严格的证明要交换两重积分的次序」。指的就是这一步。

再看$f*g$绝对可积。它是连续的，这里不证，所以在每个有限区间上可积。同样地交换次序，得

$$
\int_{-\infty}^{+\infty}|f*g|\dd x\le\int_{-\infty}^{+\infty}|f|\dd x\int_{-\infty}^{+\infty}|g|\dd y .
$$
:::

开头的问题有了答案。照片抹开，是原来的亮度和光斑$g$做卷积。抹开以后的变换，是原来的变换乘上$\hat g$。

为什么有用：

- 卷积在$x$这边是一个积分，到了频率这边只是乘法。
- 取${\xi=0}$，得${\int(f*g)\dd x=\int f\dd x\int g\dd y}$。$g$的积分为$1$时，抹开不改变总量。照片糊了，总的亮度不变。
- 反过来，看出一个变换是两个变换之积，就能认出原来的函数是一个卷积（例 2）。这要用[傅里叶反演公式](lesson:math.pde.fourier-inversion#thm-uniqueness)一节的推论，函数得满足那里的条件。[热核与无界区域上的热方程](lesson:math.pde.heat-kernel)一节就这样把解写成卷积。

边界情况：定理要求两个函数都绝对可积。常数$1$有界，却不绝对可积，它没有变换。$f$绝对可积时，${(f*1)(x)=\int_{-\infty}^{+\infty}f(y)\dd y}$是一个常数。这个常数不为$0$时，$f*1$也没有变换。

常微分方程里也有一条[卷积定理](lesson:math.ode.convolution-impulse#thm-convolution)，说的是:term[拉普拉斯变换]{id="math.ode.laplace-transform"}（Laplace transform）。它的条件不同：两个函数在$[0,+\infty)$上分段连续，$t$足够大时绝对值都不超过$Me^{at}$。结论是对${s>a}$说的。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-4, 4], y: [0, 1.8] }
functions:
  - expr: "1 + 0*sqrt(1 - abs(x))"
    label: |
      $g(y)$
  - expr: "exp(-(p - x)^2)"
    label: |
      $f(x-y)$
  - expr: "exp(-(p - x)^2) + 0*sqrt(1 - abs(x))"
    label: |
      $f(x-y)g(y)$
  - expr: "sum(k, 0, 39, exp(-(x - (-1 + (k + 0.5)/20))^2))/20"
    label: |
      $f*g$
points:
  - { x: "p", y: "sum(k, 0, 39, exp(-(p - (-1 + (k + 0.5)/20))^2))/20" }
sliders:
  - name: p
    min: -3
    max: 3
    step: 0.05
    default: -1.5
    label: |
      卷积的自变量$x$
:::

图上${f(y)=e^{-y^2}}$。$g$是矩形，${|y|<1}$时为$1$，其余为零。横轴图上写作 x，对前三条线，它是积分变量$y$。纵轴图上写作 y，只表示函数值。

- 蓝线是$g$的顶边。
- 橙线是$f(x-y)$：把$f$左右翻转，再平移到$x$处。$f$是偶函数，翻转后不变。
- 绿线是乘积$f(x-y)g(y)$。矩形以外乘积为$0$，没有画。绿线下的面积就是$(f*g)(x)$。
- 紫线是:term[卷积]{id="math.pde.convolution"}$f*g$本身，对它来说横轴就是$x$。

拖动滑块改变$x$。橙线滑过矩形，绿线下的面积先变大、后变小。圆点$\bigl(x,(f*g)(x)\bigr)$沿紫线移动。矩形陡直的两边，被抹成了缓坡。

## 例题

### 例 1　两个矩形的卷积

设${|x|<1}$时${g(x)=1}$，其余为$0$。求$g*g$，并验证:term[卷积定理]{id="math.pde.convolution-theorem"}。

**为什么想到这么做**：${|x-y|<1}$和${|y|<1}$同时成立时，$g(x-y)g(y)$等于一，否则为零。所以$(g*g)(x)$就是两个区间重叠部分的长度，一个是$(x-1,x+1)$，一个是$(-1,1)$。

**推导**：分三种情形。

- ${|x|\ge2}$时，两个区间不重叠，${(g*g)(x)=0}$。
- ${0\le x<2}$时，重叠部分是$(x-1,1)$，长$2-x$。
- ${-2<x<0}$时，重叠部分是$(-1,x+1)$，长$2+x$。

所以

$$
(g*g)(x)=\begin{cases}2-|x|,&|x|\le2,\\0,&|x|>2,\end{cases}
$$

两个矩形卷成了一个三角形。中间重叠得最多，往两边匀速地减少。

再验证定理。由[傅里叶变换](lesson:math.pde.fourier-transform)一节，${\xi\ne0}$时，矩形$g$的:term[傅里叶变换]{id="math.pde.fourier-transform"}是${\hat g(\xi)=\frac{2\sin\xi}\xi}$。三角形是偶函数，它的变换由分部积分（integration by parts）得到，

$$
2\int_0^2(2-x)\cos\xi x\dd x=\frac{2(1-\cos2\xi)}{\xi^2}=\Bigl(\frac{2\sin\xi}\xi\Bigr)^2 ,
$$

正是$\hat g(\xi)^2$。${\xi=0}$时，两边都是$4$。

顺手还能算出一个积分。三角形连续、分段光滑（piecewise smooth），它的变换:term[绝对可积]{id="math.pde.absolutely-integrable"}。由:term[反演公式]{id="math.pde.fourier-inversion-formula"}（Fourier inversion formula），在${x=0}$处

$$
2=\frac1{2\pi}\int_{-\infty}^{+\infty}\frac{4\sin^2\xi}{\xi^2}\dd\xi,\qquad\text{即}\quad\int_0^{+\infty}\frac{\sin^2\xi}{\xi^2}\dd\xi=\frac\pi2 .
$$

复分析[柯西主值与实轴上的极点](lesson:math.complex-analysis.cauchy-principal-value)第 5 题换了一种办法，算的也是它。

### 例 2　两个高斯函数的卷积

设$a$、$b$都是正数。求$e^{-ax^2}*e^{-bx^2}$。

**为什么想到这么做**：直接积分要配方。用:term[傅里叶变换]{id="math.pde.fourier-transform"}可以绕开它：中心在原点的:term[高斯函数]{id="math.pde.gaussian-function"}（Gaussian function），变换还是这样的高斯函数。由:term[卷积定理]{id="math.pde.convolution-theorem"}，:term[卷积]{id="math.pde.convolution"}的变换是两个这样的函数之积，仍是这样的高斯函数。认出它是谁的变换就行。

**推导**：由卷积定理和[傅里叶反演公式](lesson:math.pde.fourier-inversion#thm-gaussian-transform)一节定理 1，$e^{-ax^2}*e^{-bx^2}$的变换是

$$
\sqrt{\frac\pi a}\,e^{-\xi^2/(4a)}\cdot\sqrt{\frac\pi b}\,e^{-\xi^2/(4b)}=\frac\pi{\sqrt{ab}}\,e^{-\xi^2/(4c)},\qquad c=\frac{ab}{a+b},
$$

这里${\frac1{4c}=\frac1{4a}+\frac1{4b}}$。再由那个定理 1，$\sqrt{\frac\pi{a+b}}\,e^{-cx^2}$的变换是

$$
\sqrt{\frac\pi{a+b}}\sqrt{\frac\pi c}\,e^{-\xi^2/(4c)}=\frac\pi{\sqrt{ab}}\,e^{-\xi^2/(4c)} ,
$$

和上式相同。

变换相同，还要两个函数都满足[傅里叶反演公式](lesson:math.pde.fourier-inversion#thm-uniqueness)一节推论的条件，才能说它们相等。两者都连续、:term[绝对可积]{id="math.pde.absolutely-integrable"}，只剩分段光滑要查。$e^{-cx^2}$处处有连续的导数。卷积可以在积分号下求导（differentiation under the integral sign），因为被积函数对$x$的导数有一个和$x$无关的界：

$$
2a|x-y|e^{-a(x-y)^2}e^{-by^2}\le\sqrt{\frac{2a}e}\,e^{-by^2} .
$$

这里用到$2a|t|e^{-at^2}$的最大值是$\sqrt{2a/e}$。右端连续、积分收敛，满足[含参变量积分](lesson:math.analysis.parameter-integrals#thm-leibniz-improper)一节那条求导定理的条件，正、负半轴分开用。

求出的导数，是$-2axe^{-ax^2}$和$e^{-bx^2}$的卷积。两个函数都有界、绝对可积，所以它也连续（见卷积定理的证明思路）。由推论，

$$
e^{-ax^2}*e^{-bx^2}=\sqrt{\frac\pi{a+b}}\,e^{-\frac{ab}{a+b}x^2}.
$$

$e^{-ax^2}$的宽度和$\frac1{\sqrt a}$成正比，而${\frac1c=\frac1a+\frac1b}$。所以卷积以后，宽度的平方是两个宽度的平方之和。抹开两次，比抹开一次宽，却没有宽到两个宽度直接相加。

## 常见误区

- 「乘积$fg$的:term[傅里叶变换]{id="math.pde.fourier-transform"}是$\hat f\hat g$。」两个变换之积对应的是:term[卷积]{id="math.pde.convolution"}，不是乘积。例 1 的矩形满足${g\cdot g=g}$，乘积的变换就是$\frac{2\sin\xi}\xi$，并不是它的平方。
- 「卷积就是把$f$平移一下，再和$g$相乘、积分，也就是$\int_{-\infty}^{+\infty}f(y-x)g(y)\dd y$。」少了一次翻转。$f(x-y)$作为$y$的函数，是先左右翻转、再平移到$x$处。$f$不是偶函数时，结果一般就不同。

  例如取两个一样的矩形，都在$[0,1]$上，高都是$1$。$f*g$在${x=1}$处最大，上面那个积分却在${x=0}$处最大。
