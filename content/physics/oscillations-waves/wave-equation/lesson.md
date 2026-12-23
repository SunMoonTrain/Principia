---
id: physics.oscillations-waves.wave-equation
title: |
  弦的波动方程
goal: |
  会由弦元的受力推出波动方程，并说明$f(x-vt)$是向右传播的行波。
prerequisites: [physics.oscillations-waves.beaded-string]
minutes: 30
summary: |
  弦满足$\mu y_{tt}=Ty_{xx}$，$v=\sqrt{T/\mu}$；$f(x-vt)$是向右传播的行波。
status: reviewed
---

## 这一节要回答的问题

抖一下绷紧的长绳的一端，一个鼓包沿着绳跑过去，形状几乎不变。绳上每一点只是上下动，向前跑的是什么？跑得多快由什么决定？

再让两个鼓包迎面相遇，它们左右对称，形状、大小都一样，一个向上，一个向下。有一瞬间，绳子完全是直的，两个鼓包都不见了。可是过一会儿，它们又原样冒出来，各走各的。绳子已经直了，它怎么还记得有过两个鼓包？

## 讲解

### 弦的运动方程

[一维链与连续极限](lesson:physics.oscillations-waves.beaded-string#thm-continuum-limit)从一串小球取极限，得到了弦的方程。这里直接由一小段弦的受力推出它。

设弦均匀而柔软：各处的线密度（linear density）都是$\mu$，弯曲时弦自己不反抗。张力是$T$，静止时弦沿$x$轴拉直。$y(x,t)$是$x$处在$t$时刻的横向位移，偏导数（partial derivative）记作$y_t$、$y_{xx}$这样。

::anchor{id="thm-string-equation"}
定理：均匀、柔软的弦在一个平面里做横向振动，斜率处处很小（${|y_x|\ll1}$），重力和阻尼可以不计。这时横向位移近似满足${\mu y_{tt}=Ty_{xx}}$。

:::proof
**证明思路**：取$x$到$x+\Delta x$的一小段弦，质量是$\mu\Delta x$。两端的张力沿弦的切线。切线和$x$轴的夹角$\alpha$很小，所以

$$
T\cos\alpha\approx T,\qquad T\sin\alpha\approx T\tan\alpha=Ty_x .
$$

左边是沿$x$轴的分量。弦只有横向的运动，这个分量在两端就得一样大，所以各处的张力都是$T$。

右边是横向的分量。横向的合力，就是两端的$Ty_x$之差。由牛顿第二定律（Newton's second law），

$$
\mu\Delta x\,y_{tt}=T\bigl(y_x(x+\Delta x,t)-y_x(x,t)\bigr) .
$$

两边除以$\Delta x$，再令${\Delta x\to0}$，就得到要证的方程。
:::

读法：弦上一点的加速度，和弦在那里弯得多厉害成正比。弯成碗形的地方（${y_{xx}>0}$）往上加速，弯成拱形的地方往下加速。弦总被拉向变直的方向。

::anchor{id="def-wave-equation"}
方程${y_{tt}=v^2y_{xx}}$（${v>0}$是常数）叫作一维的:term[波动方程]{id="physics.oscillations-waves.wave-equation"}（wave equation）。对弦，${v=\sqrt{T/\mu}}$，叫作弦上的:term[波速]{id="physics.oscillations-waves.wave-speed"}（wave speed）。

为什么这样定义：$\sqrt{T/\mu}$的单位是

$$
\sqrt{\frac{\mathrm N}{\mathrm{kg/m}}}=\mathrm{m/s} ,
$$

正是速度的单位。下面会看到，它就是形状移动的速度。

边界情况：弦有抗弯的硬度、有阻尼，或者重力不能不计时，方程要多出别的项。斜率不小时，张力也随弦的形状改变，方程就复杂得多。

### 行波

::anchor{id="thm-traveling-wave"}
定理：对任何二阶可导的函数$f$、$g$，${y=f(x-vt)}$和${y=g(x+vt)}$都满足:term[波动方程]{id="physics.oscillations-waves.wave-equation"}。前者的形状以:term[波速]{id="physics.oscillations-waves.wave-speed"}$v$沿$x$轴正方向平移，后者沿负方向平移。

:::proof
**证明思路**：由链式法则（chain rule），对$t$求一次导数，就多出一个因子$-v$：

$$
\frac{\partial}{\partial t}f(x-vt)=-vf'(x-vt),\qquad\frac{\partial^2}{\partial t^2}f(x-vt)=v^2f''(x-vt) .
$$

对$x$求两次导数，得到$f''(x-vt)$，所以${y_{tt}=v^2y_{xx}}$。$g(x+vt)$同理，只是因子换成$v$。

再看平移。开始时$x_0$处的位移是$f(x_0)$。到了$t$时刻，$x_0+vt$处的位移是${f(x_0+vt-vt)=f(x_0)}$，和它一样。所以整个形状向右挪了$vt$。
:::

读法：不论什么形状，只要斜率处处很小，都能原样沿着弦跑，速度都是$v$。

::anchor{id="def-traveling-wave"}
形状不变、以一定的速度沿弦平移的波，例如$f(x-vt)$或$g(x+vt)$，叫作:term[行波]{id="physics.oscillations-waves.traveling-wave"}（traveling wave）。

为什么这样定义：向前走的不是弦上的物质，而是「哪里鼓起来」这个形状。弦上每一点只在$y$方向动，速度是${y_t=-vf'(x-vt)}$。它和波速$v$是两回事。

边界情况：$\sin kx\cos kvt$（$k$是正的常数）也满足波动方程，形状却不平移，只在原地起伏，不是行波。不过它可以拆成两列反向行波之和：

$$
\sin kx\cos kvt=\frac12\sin k(x-vt)+\frac12\sin k(x+vt) .
$$

方程是线性的，两个解之和也是解。所以${y=f(x-vt)+g(x+vt)}$也满足它，里面的两个形状各以$v$反向而行。两个脉冲相遇时，位移相加。分开以后，它们完全复原，就像穿过了对方。

无限长的弦上，波动方程的每个解都能写成这种形式。这要到[一维波动方程与达朗贝尔公式](lesson:math.pde.wave-dalembert)才证明。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-8, 8], y: [-1, 1.3] }
functions:
  - expr: "exp(-(x + 4 - s)^2)"
    label: |
      向右的脉冲$f(x-vt)$
  - expr: "-0.6*exp(-((x - 4 + s)/0.7)^2)"
    label: |
      向左的脉冲$g(x+vt)$
  - expr: "exp(-(x + 4 - s)^2) - 0.6*exp(-((x - 4 + s)/0.7)^2)"
    label: |
      弦的位移$y$
sliders:
  - name: s
    min: 0
    max: 8
    step: 0.1
    default: 0
    label: |
      两个脉冲各走过的距离$vt$
:::

横轴是弦上的位置$x$，纵轴是横向位移，画得比真实的夸张。蓝线、橙线是两个:term[行波]{id="physics.oscillations-waves.traveling-wave"}脉冲各自的位移。绿线是它们相加，也就是弦的实际位移。两个脉冲分开时，绿线和它们重合。

拖动滑块：两个脉冲相向而行。重叠时位移相加，一正一负，互相抵掉一部分。然后它们各自原样穿过去。

## 例题

### 例 1　吉他弦上的波速

一根吉他弦的线密度是$5.0\times10^{-3}\,\mathrm{kg/m}$，张力是$80\,\mathrm N$。求弦上的:term[波速]{id="physics.oscillations-waves.wave-speed"}，以及一个脉冲跑完$0.65\,\mathrm m$长的弦要多久。

**为什么想到这么做**：波速只由张力和线密度决定。脉冲形状不变、匀速前进，用时就是长度除以波速。

**推导**：

$$
v=\sqrt{\frac{80}{5.0\times10^{-3}}}\,\mathrm{m/s}\approx126.5\,\mathrm{m/s} .
$$

跑完全长要${\frac{0.65}{126.5}\,\mathrm s\approx5.1\,\mathrm{ms}}$。

不到百分之一秒，脉冲就从弦的一端到了另一端。所以拨弦时，眼睛只看见弦糊成一片，看不见有东西在上面跑。

### 例 2　一正一反两个脉冲相遇

$f$是一个左右对称的鼓包，也就是偶函数，${f(-u)=f(u)}$。${y=f(x-vt)-f(x+vt)}$就是开头说的那两个鼓包，大小一样，一上一下，相向而行。${t=0}$时弦是什么样子？各点的速度呢？

**为什么想到这么做**：两个:term[行波]{id="physics.oscillations-waves.traveling-wave"}的位移直接相加。速度对$t$求偏导数就能得到。

**推导**：${t=0}$时，${y=f(x)-f(x)=0}$，弦完全拉直。再看速度：

$$
y_t=-vf'(x-vt)-vf'(x+vt) .
$$

${t=0}$时它是$-2vf'(x)$，在$f'(x)$不为零的地方都不为零。

所以这一刻弦虽然是直的，各点却在动，速度还是一个鼓包单独经过时的 2 倍。弦记得那两个鼓包，靠的就是各点的速度。照片只拍得到形状，拍不到速度，才会觉得它们不见了。过一会儿，两个脉冲又各自出现，接着向前走。

## 常见误区

- 「波向前传，弦上的物质也跟着向前跑。」向前走的是形状，弦上每一点只在横向动。在绳上系一根红布条，鼓包经过时，它跳一下，又回到原处。
- 「抖得越快、越用力，脉冲跑得越快。」方程里的$v$只由张力和线密度决定，手怎样抖不在里面。手抖出来的只是形状$f$。这条在什么时候不算数，见第 7 题。
- 「两个脉冲相遇会互相反弹。」:term[波动方程]{id="physics.oscillations-waves.wave-equation"}是线性的，位移直接相加。两个脉冲穿过对方继续前进，形状不变（例 2）。
