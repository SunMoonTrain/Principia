---
id: math.pde.fourier-transform
title: |
  傅里叶变换
goal: |
  会求常见函数的傅里叶变换，并使用平移、伸缩和求导的性质。
prerequisites: [math.analysis.fourier-series, math.complex-analysis.complex-exponential]
minutes: 40
summary: |
  $\hat f(\xi)=\int fe^{-i\xi x}\dd x$；平移改相位，伸缩宽窄相反；$f$连续、$f'$绝对可积时求导乘$i\xi$。
status: reviewed
---

## 这一节要回答的问题

开着收音机听中波，按一下旁边的电灯开关，喇叭里常会「咔」一声。换一个台再按，往往还是「咔」一声。

开关断开时跳过一个极短的火花。它不是哪个电台发的，也没有固定的频率。为什么各个台都收得到它？

[傅里叶级数](lesson:math.analysis.fourier-series)（Fourier series）把周期函数拆成频率分立的正弦和余弦。火花这样的脉冲没有周期，它能不能也拆成各种频率的成分？每种频率各有多少？把脉冲平移、拉宽或者求导，这些成分又怎样变？

## 讲解

### 复数形式的傅里叶级数

由欧拉公式（Euler's formula），

$$
\cos\theta=\frac{e^{i\theta}+e^{-i\theta}}2,\qquad\sin\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}.
$$

代进[傅里叶级数](lesson:math.analysis.fourier-series#def-fourier-series-2l)一节周期为$2L$的级数，第$n$项变成

$$
a_n\cos\frac{n\pi x}L+b_n\sin\frac{n\pi x}L=\frac{a_n-ib_n}2e^{in\pi x/L}+\frac{a_n+ib_n}2e^{-in\pi x/L}.
$$

一对正弦、余弦换成了频率为$\pm\frac{n\pi}L$的两个复指数函数（complex exponential function）。

::anchor{id="def-complex-fourier-series"}
设$f$在$[-L,L]$上可积（integrable），对每个整数$n$令$c_n=\frac1{2L}\int_{-L}^{L}f(x)e^{-in\pi x/L}\dd x$。级数$\sum_{n=-\infty}^{\infty}c_ne^{in\pi x/L}$叫作$f$的复数形式的傅里叶级数（complex Fourier series），它的和按对称的部分和$\sum_{n=-N}^{N}$在$N\to\infty$时的极限理解。

读法：$c_n$是$f$里$e^{in\pi x/L}$那一份。求它，就拿$e^{-in\pi x/L}$去乘$f$，再在一个周期上取平均。

为什么这样定义：设${f=\sum c_me^{im\pi x/L}}$，并且能逐项积分。两边乘上$e^{-in\pi x/L}$再积分，右边各项里剩下$e^{ik\pi x/L}$，其中${k=m-n}$。${k\ne0}$时，由[欧拉公式与复指数](lesson:math.complex-analysis.complex-exponential#thm-exp-derivative)的积分公式，

$$
\int_{-L}^{L}e^{ik\pi x/L}\dd x=\frac{L}{ik\pi}\bigl(e^{ik\pi}-e^{-ik\pi}\bigr)=0 .
$$

所以右边只剩$2Lc_n$，系数只能这样取。和前面的式子对照，

$$
c_0=\frac{a_0}2,\qquad c_n=\frac{a_n-ib_n}2,\qquad c_{-n}=\frac{a_n+ib_n}2\qquad(n\ge1).
$$

对称的部分和，就是原来的部分和。

边界情况：为什么要用对称的部分和？看[傅里叶级数](lesson:math.analysis.fourier-series)一节例 2 的方波。$n$是正奇数时，

$$
c_n=-\frac{2i}{n\pi},\qquad c_{-n}=\frac{2i}{n\pi},
$$

其余的都是$0$。在${x=0}$处只把${n>0}$的一半加起来，是发散的。对称的部分和却两两相消，等于$0$。

下面从级数走到积分，这是启发，不是证明。设$f$只在有限的范围里不为零，取$L$大到$[-L,L]$包住这个范围。记${\xi_n=\frac{n\pi}L}$，相邻两个相差${\Delta\xi=\frac\pi L}$。于是

$$
\sum_{n=-\infty}^{\infty}c_ne^{i\xi_nx}=\frac1{2\pi}\sum_{n=-\infty}^{\infty}\Bigl(\int_{-\infty}^{+\infty}f(s)e^{-i\xi_ns}\dd s\Bigr)e^{i\xi_nx}\,\Delta\xi.
$$

$L$越大，这些$\xi_n$排得越密。${L\to\infty}$时，右边像一个黎曼和（Riemann sum），趋于对$\xi$的积分。这样看，$f$是各种频率的$e^{i\xi x}$叠加起来的。括号里的积分，说的是每种频率的成分有多少。

### 傅里叶变换

看一个矩形，宽为$a$，高为$1$。${|x|<\frac a2}$时${f(x)=1}$，其余为$0$。${\xi\ne0}$时，括号里的积分是

$$
\int_{-a/2}^{a/2}e^{-i\xi x}\dd x=\frac{e^{-i\xi a/2}-e^{i\xi a/2}}{-i\xi}=a\,\frac{\sin(\xi a/2)}{\xi a/2}.
$$

${\xi=0}$时，它就是矩形的面积$a$。

矩形只在有限的范围里不为零。$f$一直伸到无穷远时，这个积分是反常积分（improper integral），要对每个$\xi$都收敛才有意义。

::anchor{id="def-absolutely-integrable"}
设$f$在每个有限区间上可积，并且反常积分$\int_{-\infty}^{+\infty}|f(x)|\dd x$收敛，就说$f$:term[绝对可积]{id="math.pde.absolutely-integrable"}（absolutely integrable）。

读法：不许正负抵消，曲线和$x$轴之间的总面积也是有限的。$f$也可以取复数值，这时可积、收敛都对实部、虚部分别说。

为什么这样定义：$e^{-i\xi x}$的模是$1$，所以${|f(x)e^{-i\xi x}|=|f(x)|}$。$f$绝对可积时，对每个$\xi$，$\int_{-\infty}^{+\infty}f(x)e^{-i\xi x}\dd x$的实部、虚部都绝对收敛（absolutely convergent），从而收敛，见[无穷区间上的反常积分](lesson:math.calculus.improper-integrals#def-absolute-convergence)。

那一节只对连续函数写，这里的$f$可以有跳跃。反常积分照样先在有限区间上积，再取极限。比较判别法（comparison test）、绝对收敛推出收敛，靠的都是保序性（monotonicity）这类性质。可积的函数也有这些性质，所以结论照样成立。

边界情况：$\frac1{1+x^2}$绝对可积。$\frac1{1+|x|}$也趋于$0$，却不绝对可积。它在远处像$\frac1{|x|}$，降得太慢。

::anchor{id="def-fourier-transform"}
设$f$绝对可积。$\xi$的函数$\hat f(\xi)=\int_{-\infty}^{+\infty}f(x)e^{-i\xi x}\dd x$叫作$f$的:term[傅里叶变换]{id="math.pde.fourier-transform"}（Fourier transform），也记作$\mathcal F\{f\}(\xi)$；$\xi$叫作:term[频率变量]{id="math.pde.frequency-variable"}（frequency variable）。

读法：$\hat f(\xi)$量的是，$f$里按$e^{i\xi x}$变化的成分有多少。

为什么这样定义：它正是启发里括号中的那个积分。矩形的变换就是$a\frac{\sin(\xi a/2)}{\xi a/2}$，${\xi=0}$时取$a$。

边界情况：常数$1$和$\cos x$都不绝对可积。对它们，定义里的积分不收敛，所以在这个意义下没有傅里叶变换。

现在回到开头的火花。这时$x$是时间，$\xi$是角频率。每秒振动$\nu$次，就是${\xi=2\pi\nu}$。把火花设想成宽 0.1 微秒的一个矩形脉冲，实际的波形要复杂得多。

中波段大约从每秒 50 万次到 160 万次，$\frac{\xi a}2$就大约从$0.16$到$0.50$。在这一段上，$\frac{\sin(\xi a/2)}{\xi a/2}$从约$0.996$降到约$0.96$，只差百分之四左右。

所以一个这样短的脉冲，给每个中波台的那一份几乎一样多。它没有自己的频率，却在很宽的一段频率上都有成分。

记号：这里的$\xi$，在别的节里写成别的字母。

- 光学[夫琅禾费衍射与傅里叶变换](lesson:physics.optics.fourier-optics)写作$q$。
- 复分析[若尔当引理与傅里叶型积分](lesson:math.complex-analysis.jordan-lemma)写作$\omega$。
- 物理里的:term[简谐波]{id="physics.oscillations-waves.harmonic-wave"}（harmonic wave）写成$\tilde Ae^{i(\omega t-kx)}$，见[简谐波](lesson:physics.oscillations-waves.harmonic-waves#thm-complex-wave)。空间因子$e^{-ikx}$是${\xi=-k}$的成分，所以那里的:term[波数]{id="physics.oscillations-waves.wave-number"}（wave number）和$\xi$差一个正负号。

::anchor{id="def-inverse-fourier-transform"}
反过来，对$\xi$的函数$g$，$\frac1{2\pi}\int_{-\infty}^{+\infty}g(\xi)e^{i\xi x}\dd\xi$叫作$g$的:term[傅里叶逆变换]{id="math.pde.inverse-fourier-transform"}（inverse Fourier transform），记作$\mathcal F^{-1}\{g\}(x)$；积分不绝对收敛时，按对称的极限$\lim_{R\to+\infty}\int_{-R}^{R}$理解。

读法：把各种频率的$e^{i\xi x}$，按权重$\frac1{2\pi}g(\xi)\dd\xi$加起来。

为什么这样定义：照启发，$f$是各个$e^{i\xi x}$以$\frac1{2\pi}\hat f(\xi)\dd\xi$为权重叠加起来的。逆变换就是把它们加回去。在一定条件下它真的给回$f$，见[傅里叶反演公式](lesson:math.pde.fourier-inversion)。

边界情况：矩形的变换，绝对值是$\frac{2|\sin(\xi a/2)|}{|\xi|}$。$\frac{|\sin x|}x$在$[1,+\infty)$上的积分发散，见[无穷区间上的反常积分](lesson:math.calculus.improper-integrals)第 6 题。所以矩形的变换不绝对可积，要用对称的极限。

### 平移、伸缩与求导

::anchor{id="thm-fourier-properties"}
**定理 1**　设$f$:term[绝对可积]{id="math.pde.absolutely-integrable"}，$x_0$、$\xi_0$、$\alpha$是实数，$\alpha\ne0$。（1）$f(x-x_0)$的:term[傅里叶变换]{id="math.pde.fourier-transform"}是$e^{-i\xi x_0}\hat f(\xi)$；（2）$e^{i\xi_0x}f(x)$的变换是$\hat f(\xi-\xi_0)$；（3）$f(\alpha x)$的变换是$\frac1{|\alpha|}\hat f\bigl(\frac\xi\alpha\bigr)$；（4）$f$取实数值时，$\hat f(-\xi)=\overline{\hat f(\xi)}$。

读法：

- 平移$f$，变换只乘一个模为$1$的因子。各个频率的成分有多大，看$|\hat f|$，它不变。
- 给$f$乘上$e^{i\xi_0x}$，变换就整体平移$\xi_0$。
- 伸缩时，两边的宽窄正好相反。比如${0<\alpha<1}$，这时$f(\alpha x)$是把图像横向拉宽为原来的$\frac1\alpha$倍。变换就缩窄为原来的$\alpha$倍，高度变为$\frac1\alpha$倍。同一个形状，拉得越宽，变换越窄。
- ${\alpha=-1}$时，$f$左右翻转，变换也左右翻转。
- 实函数的变换，只要看${\xi\ge0}$的一半。另一半由共轭得到。

:::proof
**证明思路**：（1）（3）都是换元，先在$[-R,R]$上换元，再令${R\to+\infty}$。[换元积分法](lesson:math.calculus.substitution#thm-substitution-definite)（integration by substitution）只管连续函数，这里的$f$可以有跳跃。不过平移、伸缩把分割（partition）和黎曼和一一对应过去，所以$f$可积就够了。

- （1）令${y=x-x_0}$，则${e^{-i\xi x}=e^{-i\xi x_0}e^{-i\xi y}}$，常数因子提到积分号外。
- （3）令${y=\alpha x}$。${\alpha<0}$时上下限对调，翻回来多一个负号，所以系数是$\frac1{|\alpha|}$。
- （2）直接代，${e^{i\xi_0x}e^{-i\xi x}=e^{-i(\xi-\xi_0)x}}$。
- （4）$f$是实的，共轭可以移进积分号，而${\overline{e^{-i\xi x}}=e^{i\xi x}}$。
:::

::anchor{id="thm-fourier-derivative"}
**定理 2**　设$f$连续，除有限个点外可导、导数连续，并且$f$和$f'$都绝对可积，那么$f'$的变换是$i\xi\hat f(\xi)$。

读法：在$x$这边求一次导，在$\xi$那边只是乘上$i\xi$。

:::proof
**证明思路**：在$[-R,R]$上分部积分（integration by parts）。有不可导的点，就在那里分段。$f$连续，分点处的项互相抵消，

$$
\int_{-R}^{R}f'(x)e^{-i\xi x}\dd x=f(R)e^{-i\xi R}-f(-R)e^{i\xi R}+i\xi\int_{-R}^{R}f(x)e^{-i\xi x}\dd x.
$$

$f$和$f'$都绝对可积，保证${f(\pm R)\to0}$（第 5 题）。令${R\to+\infty}$，边界项消失。
:::

为什么有用：求导变成了乘法，微分方程就变简单了。

- 对$x$的:term[常系数线性常微分方程]{id="math.ode.ode"}（linear ordinary differential equation with constant coefficients）变成代数方程。
- :term[热方程]{id="math.pde.heat-equation"}（heat equation）对$x$作变换，变成对$t$的常微分方程。[热核与无界区域上的热方程](lesson:math.pde.heat-kernel)一节就靠这一条。

和常微分方程的:term[拉普拉斯变换]{id="math.ode.laplace-transform"}（Laplace transform）对照着看。那里也是一边平移、另一边乘指数，见[拉普拉斯变换](lesson:math.ode.laplace-transform#thm-laplace-shift)和[阶跃函数、冲激与卷积](lesson:math.ode.convolution-impulse#thm-second-shift)。

求导的公式却差一项。那里的积分从$0$开始，多出一项$-f(0)$。这里的积分从$-\infty$开始，$f$在两头都趋于$0$，就没有这一项。

边界情况：去掉「$f$连续」就不对。矩形除两个跳跃点外，导数都是$0$，$i\xi\hat f(\xi)$却不恒为$0$。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-8, 8], y: [0, 2.4] }
functions:
  - expr: "exp(-a*abs(x))"
    label: |
      $f(x)=e^{-a|x|}$
  - expr: "2*a/(a^2 + x^2)"
    label: |
      $\hat f(\xi)=\frac{2a}{a^2+\xi^2}$
sliders:
  - name: a
    min: 1
    max: 4
    step: 0.1
    default: 1
    label: |
      衰减的快慢$a$
:::

图上是例 1 的$f$（蓝线）和它的:term[傅里叶变换]{id="math.pde.fourier-transform"}$\hat f$（橙线）。横轴图上写作 x，对蓝线是$x$，对橙线是$\xi$。

把$a$往大拖，看两件事：

- $f$变窄，$\hat f$变矮、变宽。${\hat f(0)=\frac2a}$始终等于蓝线下的面积。
- 降到一半的地方，蓝线在${|x|=\frac{\ln2}a}$，橙线在${|\xi|=a}$。两者的乘积是$\ln2$，不随$a$变。一个越窄，另一个越宽。

## 例题

### 例 1　$e^{-a|x|}$的傅里叶变换

求${f(x)=e^{-a|x|}}$（$a>0$）的:term[傅里叶变换]{id="math.pde.fourier-transform"}。这里的$a$表示衰减的快慢，和讲解里矩形的宽无关。

**为什么想到这么做**：在${x>0}$、${x<0}$两段上，被积函数各是一个复指数，有现成的积分公式。积分限是无穷，先在有限区间上积，再取极限。

**推导**：先看${x>0}$的一半，被积函数是$e^{-(a+i\xi)x}$，

$$
\int_0^{R}e^{-(a+i\xi)x}\dd x=\frac{1-e^{-(a+i\xi)R}}{a+i\xi}.
$$

${R\to+\infty}$时，${\bigl|e^{-(a+i\xi)R}\bigr|=e^{-aR}\to0}$，所以这一半是$\frac1{a+i\xi}$。

${x<0}$的一半，被积函数是$e^{(a-i\xi)x}$，同理得$\frac1{a-i\xi}$。合起来

$$
\hat f(\xi)=\frac1{a+i\xi}+\frac1{a-i\xi}=\frac{2a}{a^2+\xi^2}.
$$

它处处是正的。$e^{-a|x|}$里每一种频率都有，频率越高，成分越少。

$\hat f$是实的偶函数，这不是巧合。$f$是偶函数，由定理 1（3）取${\alpha=-1}$，${\hat f(-\xi)=\hat f(\xi)}$。$f$又取实数值，由定理 1（4），${\hat f(\xi)=\overline{\hat f(\xi)}}$，所以$\hat f$也取实数值。

### 例 2　有限长的波列

设${L>0}$。${|x|<\frac L2}$时${f(x)=e^{i\xi_0x}}$，其余为$0$。这是一段有限长的波列（wave train）。求$\hat f$，并说明波列越长，$\hat f$的峰越窄。

**为什么想到这么做**：$f$就是宽为$L$的矩形乘上$e^{i\xi_0x}$。由定理 1（2），把矩形的:term[傅里叶变换]{id="math.pde.fourier-transform"}平移$\xi_0$就行。

**推导**：矩形的变换取${a=L}$，再把$\xi$换成$\xi-\xi_0$。${\xi\ne\xi_0}$时

$$
\hat f(\xi)=L\,\frac{\sin\bigl((\xi-\xi_0)L/2\bigr)}{(\xi-\xi_0)L/2}.
$$

${\xi=\xi_0}$时它是$L$，峰就在这里。离峰最近的零点在$\xi_0\pm\frac{2\pi}L$。峰到这两个零点的距离乘波列的长度，等于$2\pi$，不随$L$变。

所以波列越长，频率越集中，越短越散开。光学[相干性](lesson:physics.optics.coherence)一节说的「波越短，包含的波长范围越宽」，就是这件事。

## 常见误区

- 「:term[傅里叶变换]{id="math.pde.fourier-transform"}的定义各书都一样。」各家的约定不同。有的把$\frac1{2\pi}$放进变换里，有的正、:term[逆变换]{id="math.pde.inverse-fourier-transform"}各带$\frac1{\sqrt{2\pi}}$，有的把指数的正负号反过来。还有的把指数写成$-2\pi i\xi x$，$x$是时间时，这个$\xi$就是每秒振动的次数。

  约定一换，变换可能差一个常数因子，$\xi$也可能换成$-\xi$或$2\pi\xi$。指数的写法变了，定理 1（1）（2）和定理 2 的式子也要跟着改。读别的书，先看清它的定义。
- 「实函数的傅里叶变换也是实函数。」一般不是。矩形向右平移$x_0$（$x_0\ne0$），变换就乘上$e^{-i\xi x_0}$，不再是实函数。实函数的变换只保证${\hat f(-\xi)=\overline{\hat f(\xi)}}$。
