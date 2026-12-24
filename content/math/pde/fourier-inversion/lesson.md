---
id: math.pde.fourier-inversion
title: |
  傅里叶反演公式
goal: |
  会求高斯函数的傅里叶变换，并用反演公式由傅里叶变换求回原来的函数。
prerequisites: [math.pde.fourier-transform, math.analysis.parameter-integrals, math.analysis.fourier-convergence]
minutes: 36
summary: |
  分段光滑的绝对可积函数，反演公式在每点给出左右极限的平均。
status: reviewed
---

## 这一节要回答的问题

核磁共振成像（magnetic resonance imaging）的机器，从头到尾没有给身体拍过照。它记录下来的，近似就是身体一个截面的:term[傅里叶变换]{id="math.pde.fourier-transform"}（Fourier transform）。屏幕上的图像，是由这些数据算出来的。

凭什么相信这张图？会不会两个不同的截面，给出的数据却一模一样？在两种组织交界的地方，亮度突然一跳，算出来的又是什么？

只看一条线，把亮度记作$f(x)$。问题就成了：由$\hat f$能不能变回$f$？[傅里叶变换](lesson:math.pde.fourier-transform)一节写出了:term[逆变换]{id="math.pde.inverse-fourier-transform"}（inverse Fourier transform），没有证明它真能做到。

要试一试，先得有一个函数，它的变换和逆变换都算得出来。钟形的$e^{-x^2}$就是。

## 讲解

### 高斯函数的变换

钟形曲线${y=e^{-x^2}}$下的面积由高斯积分（Gaussian integral）给出：${\int_{-\infty}^{+\infty}e^{-x^2}\dd x=\sqrt\pi}$，见[极坐标下的二重积分](lesson:math.vector-calculus.polar-double-integrals#thm-gaussian)。:term[正态分布]{id="math.probability.normal-distribution"}（normal distribution）的密度也是这个形状。

::anchor{id="def-gaussian"}
设$a>0$，$A$、$x_0$是实数，$A\ne0$。函数$Ae^{-a(x-x_0)^2}$叫作:term[高斯函数]{id="math.pde.gaussian-function"}（Gaussian function），最简单的是$e^{-ax^2}$。

读法：同一条钟形曲线，可以左右平移，可以拉宽、压窄，可以放大、缩小或者上下翻转。

为什么这样定义：平移、乘非零常数，只改变位置和高低，所以一起算进来。$a$管宽窄，$a$越大越窄。最简单的那个，在${|x|=\frac1{\sqrt a}}$处降到峰高的$\frac1e$。

曲线下的积分是$A\sqrt{\pi/a}$，换元就能得到，见[极坐标下的二重积分](lesson:math.vector-calculus.polar-double-integrals)第 7 题。

边界情况：${a\le0}$时，$e^{-ax^2}$不趋于$0$，也不:term[绝对可积]{id="math.pde.absolutely-integrable"}（absolutely integrable）。它不算高斯函数。

::anchor{id="thm-gaussian-transform"}
**定理 1**　设$a>0$，则$e^{-ax^2}$的:term[傅里叶变换]{id="math.pde.fourier-transform"}是$\sqrt{\frac\pi a}\,e^{-\xi^2/(4a)}$，$\xi$是:term[频率变量]{id="math.pde.frequency-variable"}（frequency variable）。

读法：中心在原点的高斯函数，变换还是中心在原点的高斯函数，只是宽窄反了过来。

:::proof
**证明思路**：${e^{-i\xi x}=\cos\xi x-i\sin\xi x}$。$e^{-ax^2}\sin\xi x$是$x$的奇函数，积分为$0$。余下的是偶函数，所以变换等于

$$
2\int_0^{+\infty}e^{-ax^2}\cos\xi x\dd x .
$$

令${x=\frac s{\sqrt a}}$，先在$[0,R]$上换元，再令${R\to+\infty}$。记${y=\frac\xi{2\sqrt a}}$，它就成了

$$
\frac2{\sqrt a}\int_0^{+\infty}e^{-s^2}\cos(2sy)\dd s=\frac2{\sqrt a}\cdot\frac{\sqrt\pi}2e^{-y^2}=\sqrt{\frac\pi a}\,e^{-\xi^2/(4a)} .
$$

第一个等号用的那个积分，是[含参变量积分](lesson:math.analysis.parameter-integrals)第 6 题证明的。
:::

宽度都量到降为峰高的$\frac1e$处。$e^{-ax^2}$的是$\frac1{\sqrt a}$，变换的是$2\sqrt a$。两者相乘得$2$，不随$a$变。函数越窄，变换越宽，见几何图像。

### 反演公式

先用定理 1 试一试。把定理 1 里的$x$和$\xi$对调。再把$a$换成$\frac1{4a}$，得

$$
\int_{-\infty}^{+\infty}e^{-\xi^2/(4a)}e^{-i\xi x}\dd\xi=\sqrt{4\pi a}\,e^{-ax^2} .
$$

右边是$x$的偶函数，所以左边的$e^{-i\xi x}$换成$e^{i\xi x}$，值也不变。于是把$e^{-ax^2}$的:term[傅里叶变换]{id="math.pde.fourier-transform"}代进:term[逆变换]{id="math.pde.inverse-fourier-transform"}，

$$
\frac1{2\pi}\int_{-\infty}^{+\infty}\sqrt{\frac\pi a}\,e^{-\xi^2/(4a)}e^{i\xi x}\dd\xi=\frac1{2\pi}\sqrt{\frac\pi a}\sqrt{4\pi a}\,e^{-ax^2}=e^{-ax^2},
$$

正好变回原来的函数。

::anchor{id="thm-inversion"}
**定理 2（:term[傅里叶反演公式]{id="math.pde.fourier-inversion-formula"}，Fourier inversion formula）**　设$f$:term[绝对可积]{id="math.pde.absolutely-integrable"}，在每个有限区间上分段光滑（piecewise smooth），则对每个$x$，$\lim_{R\to+\infty}\frac1{2\pi}\int_{-R}^{R}\hat f(\xi)e^{i\xi x}\dd\xi=\frac{f(x^-)+f(x^+)}2$；在$f$连续的点，它就是$f(x)$。这里$f(x^-)$、$f(x^+)$是$f$在$x$处的左、右极限（one-sided limits），左边是按对称的极限理解的逆变换。这个公式也简称反演公式。

读法：把$f$拆成各种频率的成分，再照原样加回去。在连续的点，得到的就是原来的值。在跳跃的地方，得到左右两边的平均。

:::proof
**证明思路**：把$\hat f$的定义代进去，交换两个积分的次序。被积函数的绝对值在$[-R,R]\times\R$上的积分是$2R\int_{-\infty}^{+\infty}|f|\dd y$，有限。这时可以交换，这里不证。闭矩形上的连续函数，见[二重积分](lesson:math.vector-calculus.double-integrals#thm-fubini)的富比尼定理（Fubini's theorem）。

交换以后先对$\xi$积分。${y\ne x}$时

$$
\frac1{2\pi}\int_{-R}^{R}e^{i\xi(x-y)}\dd\xi=\frac{\sin R(x-y)}{\pi(x-y)} .
$$

再令${y=x+u}$，左边的积分成了

$$
\frac1\pi\int_{-\infty}^{+\infty}f(x+u)\,\frac{\sin Ru}u\dd u.
$$

[傅里叶级数的收敛](lesson:math.analysis.fourier-convergence#def-dirichlet-kernel)一节的部分和，也是这个样子：

$$
\frac1\pi\int_{-\pi}^{\pi}f(x+u)D_N(u)\dd u,\qquad D_N(u)=\frac{\sin(N+\frac12)u}{2\sin\frac u2} .
$$

这里的$D_N$是狄利克雷核（Dirichlet kernel）。$u$很小时，它约为$\frac{\sin(N+\frac12)u}u$。$R$就相当于$N+\frac12$。

下面照那里[狄利克雷定理](lesson:math.analysis.fourier-convergence#thm-dirichlet)（Dirichlet's theorem）的证明做。要用到${\int_0^{+\infty}\frac{\sin u}u\dd u=\frac\pi2}$，它也由狄利克雷核得出，见第 5 题。换元以后，${\frac1\pi\int_0^{+\infty}\frac{\sin Ru}u\dd u=\frac12}$。所以从左边的积分里减去$\frac{f(x^-)+f(x^+)}2$，${u>0}$的一半剩下

$$
\frac1\pi\int_0^{+\infty}\bigl[f(x+u)-f(x^+)\bigr]\frac{\sin Ru}u\dd u .
$$

取一个大数$M$，分两段看：

- ${0<u\le M}$的部分。$f$分段光滑，所以$\frac{f(x+u)-f(x^+)}u$有界、可积。由[黎曼-勒贝格引理](lesson:math.analysis.fourier-convergence#thm-riemann-lebesgue)（Riemann-Lebesgue lemma），${R\to+\infty}$时这部分趋于$0$。
- ${u>M}$的部分。含$f(x+u)$的项，模不超过$\frac1{\pi M}\int_{-\infty}^{+\infty}|f|\dd y$，$M$取得大就很小。含$f(x^+)$的项，是收敛的积分$\int\frac{\sin v}v\dd v$的尾巴。${R\to+\infty}$时它也趋于$0$。

${u<0}$的一半同理。
:::

为什么：$f$是各个$e^{i\xi x}$的叠加。频率为$\xi$的那个成分，:term[复振幅]{id="physics.oscillations-waves.complex-amplitude"}（complex amplitude）是$\frac1{2\pi}\hat f(\xi)\dd\xi$。定理 2 说，这样加回去确实得到$f$。在跳跃点得到左右极限的平均，这和傅里叶级数（Fourier series）的狄利克雷定理一样。

对称的极限，就是复分析里积分限为$\pm\infty$时的:term[柯西主值]{id="math.complex-analysis.cauchy-principal-value"}（Cauchy principal value）。证明用到的$\int_0^{+\infty}\frac{\sin u}u\dd u$，复分析里也算过，见[柯西主值与实轴上的极点](lesson:math.complex-analysis.cauchy-principal-value)例 1。[若尔当引理与傅里叶型积分](lesson:math.complex-analysis.jordan-lemma)第 8 题也猜出过它。

边界情况：矩形不连续，它的变换不绝对可积，见[傅里叶变换](lesson:math.pde.fourier-transform#def-inverse-fourier-transform)。定理 2 照样管得住它（例 1）。定理只要求$f$绝对可积、分段光滑，对$\hat f$没有要求。$\hat f$也绝对可积时，左边就是普通的反常积分（improper integral）$\frac1{2\pi}\int_{-\infty}^{+\infty}\hat f(\xi)e^{i\xi x}\dd\xi$。

### 唯一性与普朗歇尔定理

::anchor{id="thm-uniqueness"}
**推论**　设$f$、$g$都连续、:term[绝对可积]{id="math.pde.absolutely-integrable"}，在每个有限区间上分段光滑。如果$\hat f(\xi)=\hat g(\xi)$对一切$\xi$成立，那么$f=g$。

读法：这样的函数，由它的变换完全定下来。

:::proof
**证明**：两个函数都连续，由定理 2，$f(x)$和$g(x)$都等于同一个极限

$$
\lim_{R\to+\infty}\frac1{2\pi}\int_{-R}^{R}\hat f(\xi)e^{i\xi x}\dd\xi .
$$
:::

为什么有用：给了一个:term[傅里叶变换]{id="math.pde.fourier-transform"}，只要认出它是谁的变换，就找回了原来的函数（例 2）。这里两个函数都要满足推论的条件。[卷积与卷积定理](lesson:math.pde.convolution)、[热核与无界区域上的热方程](lesson:math.pde.heat-kernel)两节都这样认出:term[高斯函数]{id="math.pde.gaussian-function"}。

边界情况：去掉「连续」就不对。在一点改动$f$的值，积分不变，$\hat f$也不变。

开头的问题可以回答了。设一条线上的亮度$f$满足定理 2 的条件。在亮度连续的地方，由数据算出来的就是$f(x)$。在两种组织的交界处，算出来的是两边亮度的平均。

所以两条线的数据一模一样时，在两条线的亮度都连续的地方，亮度就相同。剩下的只有孤零零的间断点，图像看上去没有分别。

高斯函数还满足另一个等式。${f=e^{-x^2/2}}$时，${\int_{-\infty}^{+\infty}f^2\dd x=\sqrt\pi}$。由定理 1，${\hat f=\sqrt{2\pi}\,e^{-\xi^2/2}}$。所以${\int_{-\infty}^{+\infty}\hat f^2\dd\xi=2\pi\sqrt\pi}$，正好是前者的$2\pi$倍。

::anchor{id="thm-plancherel"}
**普朗歇尔定理（Plancherel theorem）**　设$f$绝对可积，并且$|f|^2$在整条直线上的积分也收敛，则$|\hat f|^2$的积分也收敛，并且$\int_{-\infty}^{+\infty}|f(x)|^2\dd x=\frac1{2\pi}\int_{-\infty}^{+\infty}|\hat f(\xi)|^2\dd\xi$。这里不证。

读法：模的平方按$x$加起来，和按频率加起来，是同一个量，只差因子$\frac1{2\pi}$。

为什么有用：$|f|^2$的积分常常是能量一类的量。按位置算和按频率算，哪边方便就在哪边算。它是傅里叶级数的:term[帕塞瓦尔等式]{id="math.analysis.parseval-identity"}（Parseval's identity）在积分上的版本。

边界情况：矩形的$\hat f$不绝对可积。$|\hat f|^2$却像$\frac1{\xi^2}$那样衰减，积分收敛，定理照样成立。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-8, 8], y: [0, 3.7] }
functions:
  - expr: "exp(-a*x^2)"
    label: |
      $f(x)=e^{-ax^2}$
  - expr: "sqrt(pi/a)*exp(-x^2/(4*a))"
    label: |
      $\hat f(\xi)=\sqrt{\pi/a}\,e^{-\xi^2/(4a)}$
sliders:
  - name: a
    min: 0.25
    max: 4
    step: 0.05
    default: 1
    label: |
      $a$
:::

蓝线是:term[高斯函数]{id="math.pde.gaussian-function"}${f(x)=e^{-ax^2}}$，橙线是它的:term[傅里叶变换]{id="math.pde.fourier-transform"}$\hat f$。横轴图上写作 x，对蓝线是$x$，对橙线是$\xi$。

拖动$a$，看两件事：

- 两条都是钟形。蓝线变窄时，橙线变宽、变矮。${a=\frac12}$时，橙线正好是蓝线的$\sqrt{2\pi}$倍。
- 不论$a$取多少，橙线下的面积都是$2\pi$。除以$2\pi$是$1$，正是蓝线在${x=0}$处的高度。这就是:term[反演公式]{id="math.pde.fourier-inversion-formula"}在${x=0}$处的样子。

:::anim{component="function-plot"}
range: { x: [-2.5, 2.5], y: [-0.3, 1.3] }
functions:
  - expr: "sum(k, 0, 199, (sin(R*(k + 0.5)/200*(1 + x)) + sin(R*(k + 0.5)/200*(1 - x)))/(k + 0.5))/pi"
    label: |
      $\frac1{2\pi}\int_{-R}^{R}\hat f(\xi)e^{i\xi x}\dd\xi$
  - expr: "1 + 0*sqrt(1 - abs(x))"
    label: |
      矩形$f$的顶边
points:
  - { x: "-1", y: "0.5" }
  - { x: "1", y: "0.5" }
sliders:
  - name: R
    min: 1
    max: 30
    step: 1
    default: 4
    label: |
      积分限$R$
:::

橙线是一个矩形的顶边，${|x|<1}$时${f=1}$，其余为$0$。蓝线是它在$[-R,R]$上截断的:term[逆变换]{id="math.pde.inverse-fourier-transform"}，用数值积分算出。两个圆点在跳跃点上，高$\frac12$。

往大拖$R$，蓝线越来越贴近矩形，在跳跃点${x=\pm1}$处趋于$\frac12$。$R$大了以后，跳跃旁边冲过头约$0.09$。$R$再大，这个尖峰越来越窄、越来越靠近跳跃点，高度却不降。这和[傅里叶级数的收敛](lesson:math.analysis.fourier-convergence#def-gibbs)一节的吉布斯现象（Gibbs phenomenon）一样。

成像的机器只量得到有限的一段频率，等于停在某个$R$上。所以真实的图像里，亮度突变的边缘旁边常会出现几道假的条纹，叫作截断伪影（truncation artifact）。

## 例题

### 例 1　矩形在边缘处的反演

看一个宽为$b$、高为$1$的矩形。${|x|<\frac b2}$时${f(x)=1}$，其余为$0$。宽写成$b$，免得和:term[高斯函数]{id="math.pde.gaussian-function"}的$a$混淆。求

$$
\lim_{R\to+\infty}\frac1{2\pi}\int_{-R}^{R}\hat f(\xi)e^{i\xi b/2}\dd\xi .
$$

**为什么想到这么做**：这正是:term[反演公式]{id="math.pde.fourier-inversion-formula"}在矩形的右边缘${x=\frac b2}$处给出的值。$f$:term[绝对可积]{id="math.pde.absolutely-integrable"}，在每个有限区间上分段光滑，满足定理 2 的条件。它在右边缘从$1$跳到$0$。

**推导**：由定理 2，极限是${\frac{1+0}2=\frac12}$。

也可以直接验算。由[傅里叶变换](lesson:math.pde.fourier-transform)一节，${\hat f(\xi)=\frac{2\sin(\xi b/2)}\xi}$，所以

$$
\hat f(\xi)e^{i\xi b/2}=\frac{\sin b\xi}\xi+i\,\frac{1-\cos b\xi}\xi.
$$

虚部是奇函数，在$[-R,R]$上的积分为$0$。实部令${u=b\xi}$，积分趋于${\int_{-\infty}^{+\infty}\frac{\sin u}u\dd u=\pi}$。乘$\frac1{2\pi}$，也得$\frac12$。

矩形从来没有取过$\frac12$这个值。反演公式不知道边缘上的$f$是多少，只在两边的$1$和$0$之间取了折中。

反过来，由这个例子去求$\int_0^{+\infty}\frac{\sin u}u\dd u$，就绕回去了：定理 2 的证明已经用到它。

### 例 2　由变换求回函数

设$\xi_0$是实数。求连续、:term[绝对可积]{id="math.pde.absolutely-integrable"}、在每个有限区间上分段光滑的函数$f$，使它的:term[傅里叶变换]{id="math.pde.fourier-transform"}是$e^{-(\xi-\xi_0)^2}$。

**为什么想到这么做**：$e^{-\xi^2}$是:term[高斯函数]{id="math.pde.gaussian-function"}，由定理 1 能认出它是哪个函数的变换。平移$\xi_0$，对应乘$e^{i\xi_0x}$，见[傅里叶变换](lesson:math.pde.fourier-transform#thm-fourier-properties)一节定理 1（2）。最后由推论，这样凑出来的连续函数就是要找的$f$。

**推导**：定理 1 取${a=\frac14}$，$e^{-x^2/4}$的变换是$2\sqrt\pi\,e^{-\xi^2}$。所以${g(x)=\frac1{2\sqrt\pi}e^{-x^2/4}}$的变换是$e^{-\xi^2}$。再平移，$e^{i\xi_0x}g(x)$的变换是$e^{-(\xi-\xi_0)^2}$。

$e^{i\xi_0x}g(x)$连续、绝对可积，处处有连续的导数。由推论，

$$
f(x)=\frac1{2\sqrt\pi}\,e^{-x^2/4}\,e^{i\xi_0x}.
$$

$f$是钟形的:term[包络]{id="physics.oscillations-waves.envelope"}（envelope）$\frac1{2\sqrt\pi}e^{-x^2/4}$，乘上振荡的$e^{i\xi_0x}$。它所含的频率集中在$\xi_0$附近。这样的函数，物理里叫作:term[波包]{id="physics.oscillations-waves.wave-packet"}（wave packet）。

## 常见误区

- 「:term[反演公式]{id="math.pde.fourier-inversion-formula"}总给回$f(x)$。」在$f$的跳跃点，给回的是左右极限的平均（例 1）。$f$在一点的值随便改，$\hat f$都不变，反演公式也就不可能知道$f$在跳跃点取什么值。
- 「$\hat f$不:term[绝对可积]{id="math.pde.absolutely-integrable"}，:term[逆变换]{id="math.pde.inverse-fourier-transform"}就没有意义。」$f$满足定理 2 的条件时，按对称的极限理解就有意义。矩形的$\hat f$不绝对可积，它的逆变换照样在每一点收敛到定理 2 说的值（例 1）。
