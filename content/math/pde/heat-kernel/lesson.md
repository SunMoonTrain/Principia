---
id: math.pde.heat-kernel
title: |
  热核与无界区域上的热方程
goal: |
  会用傅里叶变换解无界直线上的热方程，并把解写成初值和热核的卷积。
prerequisites: [math.pde.convolution, math.pde.heat-equation]
minutes: 41
summary: |
  初值有界、分段连续时，它和热核的卷积给出直线上热方程的解。
status: reviewed
---

## 这一节要回答的问题

一根很长的铁棒，侧面绝热，处处一样凉。中间很短的一小段忽然被烧热，以后不再加热。离它 10 厘米的地方，温度先升后降，约三分半钟时最热。

离它 20 厘米的地方，要等多久才最热？是七分钟吗？那里最热的时候，又有多热？

[热方程的推导](lesson:math.pde.heat-equation)一节估计过，$t$时间里温度的变化约传开$\sqrt{Dt}$远，$D$是:term[扩散系数]{id="math.pde.diffusion-coefficient"}（diffusion coefficient）。这只是量级。要回答上面的问题，得把热量散开的样子准确地写出来。

## 讲解

### 用傅里叶变换解

杆很长，两端离中间的距离远大于$\sqrt{Dt}$时，端点的影响小得可以不计。这时可以把杆看成整条直线。要解的是:term[热方程]{id="math.pde.heat-equation"}（heat equation）在整条直线上的:term[初值问题]{id="math.pde.initial-value-problem"}（initial value problem）：

$$
u_t=Du_{xx}\quad(-\infty<x<+\infty,\ t>0),\qquad u(x,0)=\varphi(x).
$$

设$\varphi$有界、:term[绝对可积]{id="math.pde.absolutely-integrable"}（absolutely integrable）。把$t$看成参数，对$x$作:term[傅里叶变换]{id="math.pde.fourier-transform"}（Fourier transform）：

$$
\hat u(\xi,t)=\int_{-\infty}^{+\infty}u(x,t)e^{-i\xi x}\dd x .
$$

$\xi$是:term[频率变量]{id="math.pde.frequency-variable"}（frequency variable）。推导时先设解足够好：

- $u,u_t,u_x,u_{xx}$都连续。
- $u,u_x,u_{xx}$作为$x$的函数都绝对可积。
- 取定${0<t_1<t_2}$。${t_1\le t\le t_2}$时，$|u_t|$不超过同一个函数，这个函数只依赖$x$，连续、绝对可积。
- ${t\to0^+}$时，${\hat u(\xi,t)\to\hat\varphi(\xi)}$。

这些假设只用来找出公式。找到以后，再直接验证它是解，见下面的定理。

方程两边都作变换：

- 左边。$\partial_t$表示对$t$求偏导数（partial derivative）。由[含参变量积分](lesson:math.analysis.parameter-integrals#thm-leibniz-improper)的定理 4，求导可以移进积分号，所以$u_t$的变换是$\partial_t\hat u$。那条定理说的是实函数在半直线上的积分，这里实部、虚部分开用，正、负半轴也分开用。
- 右边。由[傅里叶变换](lesson:math.pde.fourier-transform#thm-fourier-derivative)一节的定理 2，对$x$求一次导，变换就乘$i\xi$。用两次，$u_{xx}$的变换是$(i\xi)^2\hat u$。

于是方程变成

$$
\partial_t\hat u(\xi,t)=-D\xi^2\,\hat u(\xi,t).
$$

对每个固定的$\xi$，这是$t$的常微分方程（ordinary differential equation）。由它，

$$
\partial_t\bigl(e^{D\xi^2t}\hat u\bigr)=e^{D\xi^2t}\bigl(\partial_t\hat u+D\xi^2\hat u\bigr)=0 .
$$

所以$e^{D\xi^2t}\hat u$不随时间变。${t\to0^+}$时它趋于$\hat\varphi(\xi)$，所以它一直等于$\hat\varphi(\xi)$：

$$
\hat u(\xi,t)=\hat\varphi(\xi)\,e^{-D\xi^2t}.
$$

频率为$\xi$的成分按$e^{-D\xi^2t}$衰减，$|\xi|$越大衰减得越快。细小的起伏是高频的成分，最先消失。所以温度分布越来越平滑。

剩下的是认出右边是哪个函数的变换。先看因子$e^{-D\xi^2t}$。[傅里叶反演公式](lesson:math.pde.fourier-inversion#thm-gaussian-transform)一节的定理 1 取${a=\frac1{4Dt}}$，$e^{-x^2/(4Dt)}$的变换就是$\sqrt{4\pi Dt}\,e^{-D\xi^2t}$。所以$e^{-D\xi^2t}$是下面这个:term[高斯函数]{id="math.pde.gaussian-function"}（Gaussian function）的变换：

$$
K(x,t)=\frac1{\sqrt{4\pi Dt}}e^{-x^2/(4Dt)} ,
$$

这里$t$固定，$K$看成$x$的函数。

$K$有界、绝对可积。由:term[卷积定理]{id="math.pde.convolution-theorem"}（convolution theorem），$\hat\varphi(\xi)e^{-D\xi^2t}$是$K$和$\varphi$的:term[卷积]{id="math.pde.convolution"}（convolution）的变换。

$u$和这个卷积，变换相同。要说它们相等，还得满足[傅里叶反演公式](lesson:math.pde.fourier-inversion#thm-uniqueness)一节推论的条件：两者都连续、绝对可积，并且分段光滑（piecewise smooth）。

- $u$满足，是假设的。
- 卷积连续、绝对可积，见卷积定理的证明思路。它对$x$的导数是$K_x$和$\varphi$的卷积，道理同下面定理的证明思路。$K_x$也有界、绝对可积，所以这个导数也连续。

于是

$$
u(x,t)=\int_{-\infty}^{+\infty}K(x-y,t)\,\varphi(y)\dd y .
$$

### 热核

::anchor{id="def-heat-kernel"}
设$D>0$。函数$K(x,t)=\frac1{\sqrt{4\pi Dt}}e^{-x^2/(4Dt)}$（$t>0$）叫作:term[热方程]{id="math.pde.heat-equation"}$u_t=Du_{xx}$的热核（heat kernel）。

读法：开始时热量全挤在原点，过了时间$t$，它就摊成这条钟形曲线。

为什么这样定义：上面的$u(x,t)$，是把各处的初温$\varphi(y)$按权重$K(x-y,t)\dd y$加起来的。「核」指的就是积分里的这个权重。[傅里叶级数的收敛](lesson:math.analysis.fourier-convergence#def-dirichlet-kernel)一节的狄利克雷核（Dirichlet kernel），那一节第 7 题提示里的费耶尔核（Fejér kernel），也是这样叫的。

固定$t$，$K$是期望为零、${\sigma=\sqrt{2Dt}}$的:term[正态分布]{id="math.probability.normal-distribution"}（normal distribution）的密度。所以${K>0}$，并且${\int_{-\infty}^{+\infty}K\dd x=1}$，见[极坐标下的二重积分](lesson:math.vector-calculus.polar-double-integrals)第 7 题。权重都是正的，加起来是$1$，所以$u$是初温的加权平均：

$$
\inf\varphi\le u\le\sup\varphi .
$$

例如初温都在$20$度和$80$度之间，以后也都在这之间。

热核有多宽？[极坐标下的二重积分](lesson:math.vector-calculus.polar-double-integrals)第 5 题算过$\int_{-\infty}^{+\infty}x^2e^{-x^2}\dd x=\frac{\sqrt\pi}2$。先在有限区间上换元，再取极限，得

$$
\int_{-\infty}^{+\infty}x^2K(x,t)\dd x=2Dt .
$$

所以拿$\sqrt{2Dt}$来量它的宽度。宽度和$\sqrt t$成正比：散开的距离加倍，时间要变成$4$倍。

香水分子在空气里散开也是这样，${D\approx1.2\times10^{-5}\,\mathrm{m^2/s}}$。宽度长到${L=1\,\mathrm{cm}}$，要${t=\frac{L^2}{2D}\approx4\,\mathrm s}$。热学[热传导与扩散](lesson:physics.thermal-physics.heat-conduction-diffusion)一节说「只要十秒左右」，那里只按${t\approx\frac{L^2}D}$估量级。[平均自由程](lesson:physics.thermal-physics.mean-free-path)一节说它们「离开瓶口的距离增加得极慢」，也是因为和$\sqrt t$成正比。

边界情况：

- ${t\to0^+}$时，$K$越来越窄、越来越高，面积总是$1$。它就像[狄拉克 δ 函数](lesson:math.calculus.dirac-delta#def-dirac-delta)一节的尖峰。
- ${t\to+\infty}$时，它越来越矮、越来越平。

::anchor{id="thm-heat-solution"}
**定理**　设$\varphi$有界，在每个有限区间上分段连续（piecewise continuous），即只有有限个间断点（point of discontinuity），在间断点处左、右极限（left-hand and right-hand limits）都存在。则$u(x,t)=\int_{-\infty}^{+\infty}K(x-y,t)\varphi(y)\dd y$在$t>0$时满足$u_t=Du_{xx}$；$t\to0^+$时，在$\varphi$连续的点$u(x,t)\to\varphi(x)$，在间断点$u(x,t)\to\frac{\varphi(x^-)+\varphi(x^+)}2$。

读法：初温拿热核一抹，就是以后的温度。时间退到开始时，算出来的就趋于初温，只在跳跃的地方趋于两边的平均。

为什么这样要求：左、右极限存在，结论里的平均值才有意义。例如$\sin\frac1x$，在${x=0}$处任补一个值。它有界，只在这一处间断，可那里没有左、右极限，不算分段连续。

:::proof
**证明思路**：$K$满足热方程，直接求导就能验证。对$u$求导时，把导数移进积分号（differentiation under the integral sign）。

为什么可以移：$K$的偏导数是$K$乘一个多项式，$|y|$大时衰减得极快。$\varphi$又有界。所以可以用[含参变量积分](lesson:math.analysis.parameter-integrals#thm-leibniz-improper)的定理 4，只是要在$\varphi$的间断点处分段。于是$u$也满足热方程。

再看${t\to0^+}$。由${\int_{-\infty}^{+\infty}K\dd y=1}$，

$$
u(x,t)-\varphi(x)=\int_{-\infty}^{+\infty}K(x-y,t)\bigl(\varphi(y)-\varphi(x)\bigr)\dd y .
$$

这和[狄拉克 δ 函数](lesson:math.calculus.dirac-delta)一节第 6 题一样。只是$K$处处不为零，不只在一小段上，要多一步。设$\varphi$在$x$处连续，分两部分看：

- 近处：$\varphi(y)$和$\varphi(x)$差得少。
- 远处：$|\varphi(y)-\varphi(x)|$有界。而${t\to0^+}$时，这部分的权重之和趋于$0$。

[魏尔斯特拉斯逼近定理](lesson:math.analysis.weierstrass-approximation)一节的证明，也这样分成两部分。在间断点，$K$左右两半的权重各是$\frac12$，就得到平均值。完整的证明见第 5、6 题。
:::

::anchor{id="def-erf"}
函数$\operatorname{erf}z=\frac2{\sqrt\pi}\int_0^ze^{-s^2}\dd s$叫作:term[误差函数]{id="math.pde.error-function"}（error function）。

读法：从$0$到$z$，钟形曲线$e^{-s^2}$下面攒了多少面积。乘上系数，全部右半边算作$1$。

为什么这样定义：$e^{-s^2}$的原函数不是初等函数（elementary function），这里不证。求热核在一段区间上的面积，却总要用到这个积分（例 1），就给它起个名字。乘$\frac2{\sqrt\pi}$，是为了${z\to+\infty}$时${\operatorname{erf}z\to1}$。

它是奇函数，处处递增，在${z\to-\infty}$时趋于$-1$。

边界情况：${\operatorname{erf}2\approx0.995}$。所以${z\ge2}$时，它和$1$相差不到$0.005$。${z\le-2}$时，它和$-1$相差也这么少。

### 点热源与传播速度

设初温是在$y_0$处、面积为$1$的窄尖峰$\delta_\varepsilon(y-y_0)$。由筛选性质（sifting property），${\varepsilon\to0^+}$时解趋于$K(x-y_0,t)$。所以初值为$\delta(x-y_0)$的解，就是平移到$y_0$处的热核。

一般的初温，是许多尖峰按$\varphi(y)\dd y$叠加起来的。解也就是它们各自的解叠加起来，正是上面的:term[卷积]{id="math.pde.convolution"}。

常微分方程的:term[冲激响应]{id="math.ode.impulse-response"}（impulse response）也这样用。系统从静止开始，输入为$g$，解就是冲激响应和$g$的卷积，见[阶跃函数、冲激与卷积](lesson:math.ode.convolution-impulse#thm-zero-state-response)。

开头的问题现在可以回答了。烧热的那一段很短，看成点热源。离它$x$远的地方，温度比原来高出的度数和$K(x,t)$成正比。固定${x\ne0}$，

$$
\partial_t\ln K=\frac{x^2}{4Dt^2}-\frac1{2t}=\frac{x^2-2Dt}{4Dt^2} .
$$

${t<\frac{x^2}{2D}}$时它是正的，温度在升。过了这一刻它是负的，温度在降。所以最热的时刻是

$$
t=\frac{x^2}{2D}.
$$

铁的${D\approx2.3\times10^{-5}\,\mathrm{m^2/s}}$。10 厘米处约是$217\,\mathrm s$。距离加倍，时间变成$4$倍，所以 20 厘米处约是$870\,\mathrm s$，将近十四分半钟，不是七分钟。

那时有多热？把这个时刻代回$K$，

$$
K=\frac1{\sqrt{2\pi x^2}}\,e^{-1/2} ,
$$

它和距离成反比。所以 20 厘米处最热时高出的度数，只有 10 厘米处最热时的一半。

还有一件怪事。${t>0}$时，$K(x,t)$对一切$x$都大于零。初温集中在一点，过了任意短的时间，每一处都热了一点。扰动瞬间就传到了各处。

:term[波动方程]{id="math.pde.wave-equation"}（wave equation）正相反，它有:term[有限传播速度]{id="math.pde.finite-propagation-speed"}（finite propagation speed）。见[一维波动方程与达朗贝尔公式](lesson:math.pde.wave-dalembert#thm-finite-speed)。

:term[热方程]{id="math.pde.heat-equation"}描述的，是大量微观粒子无规则运动的平均效果。粒子的速度其实有限，瞬间传到是这个模型的缺陷。不过远处分到的那一点热，小得根本测不出来。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-5, 5], y: [0, 1.3] }
functions:
  - expr: "exp(-x^2/(4*s))/sqrt(4*pi*s)"
    label: |
      热核$K(x,t)$
  - expr: "1/2 + x/sqrt(4*pi*s) * sum(k, 0, 59, exp(-((x*(k + 0.5)/60)^2)/(4*s)))/60"
    label: |
      例 1 的$u(x,t)$（$u_1=0$，$u_2=1$）
sliders:
  - name: s
    min: 0.05
    max: 2
    step: 0.05
    default: 0.25
    label: |
      $Dt$
:::

蓝线是热核$K(x,t)$。橙线是例 1 的解$u(x,t)$，左边的初温取$0$，右边的取$1$。滑块是$Dt$。

- 把滑块往小拖，蓝线越来越窄、越来越高。往大拖，它按$\sqrt{2Dt}$变宽，同时变矮。它下面的面积始终是$1$。
- 橙线在$x$处的高度，正是蓝线在$x$左边的面积。所以它在${x=0}$处始终是$\frac12$。陡直的台阶被抹成了缓坡。

## 例题

### 例 1　两根杆接在一起

两根材料相同、侧面绝热的长杆，左边的温度是$u_1$，右边的是$u_2$。${t=0}$时，在${x=0}$处紧贴着接上。求以后的温度，特别是接触面${x=0}$处的温度。

**为什么想到这么做**：初温有界、分段连续，由定理，解是热核和初温的:term[卷积]{id="math.pde.convolution"}。初温在两条半直线上各是常数，积分就是热核在半直线上的面积。换元以后，正是:term[误差函数]{id="math.pde.error-function"}。

**推导**：把积分在${y=0}$处分开，

$$
u(x,t)=u_1\int_{-\infty}^0K(x-y,t)\dd y+u_2\int_0^{+\infty}K(x-y,t)\dd y .
$$

在后一个积分里令${y=x+\sqrt{4Dt}\,s}$。先在有限区间上换元，再取极限，

$$
\int_0^{+\infty}K(x-y,t)\dd y=\frac1{\sqrt\pi}\int_{-x/\sqrt{4Dt}}^{+\infty}e^{-s^2}\dd s=\frac12+\frac12\operatorname{erf}\frac x{\sqrt{4Dt}} .
$$

两个积分加起来是$1$，所以前一个是$1$减去它。代进去，

$$
u(x,t)=\frac{u_1+u_2}2+\frac{u_2-u_1}2\operatorname{erf}\frac x{\sqrt{4Dt}} .
$$

接触面上${\operatorname{erf}0=0}$。温度从${t>0}$起就是$\frac{u_1+u_2}2$，以后一直不变。这正是定理说的，间断点处取左右极限的平均。

$u$只通过$\frac x{\sqrt{4Dt}}$依赖位置和时间。时间变成$4$倍，温度分布就沿$x$方向拉宽为$2$倍，样子不变。

一根$80$度、一根$20$度的铜杆贴在一起，接触面一下子就到$50$度，然后停在那里。变化的是两边：受到影响的那一段，按$\sqrt t$越伸越远。

## 常见误区

- 「公式${u=\int_{-\infty}^{+\infty}K(x-y,t)\varphi(y)\dd y}$只对:term[绝对可积]{id="math.pde.absolutely-integrable"}的初温成立。」用:term[傅里叶变换]{id="math.pde.fourier-transform"}推导时，要$\varphi$绝对可积。定理却只要$\varphi$有界、分段连续。例 1 的阶跃不绝对可积，公式照样给出解。
- 「初温给定以后，:term[热方程]{id="math.pde.heat-equation"}在整条直线上的解只有本节公式给出的这一个。」要看在哪些解里找。$\varphi$有界、分段连续时，在有界的解里它是唯一的，初始条件只要求在$\varphi$连续的点成立。不限制解在${|x|\to+\infty}$时增长的快慢，就还有别的解（都不证）。
