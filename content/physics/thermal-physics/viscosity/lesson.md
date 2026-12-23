---
id: physics.thermal-physics.viscosity
title: |
  气体的黏性
goal: |
  会由分子在流层之间输运动量推出气体的黏度，并说明它为什么和压强无关。
prerequisites: [physics.thermal-physics.mean-free-path]
minutes: 39
summary: |
  分子在流层间输运动量，$\eta\approx\frac13\rho v_{\mathrm{rms}}\lambda$，在常压附近和压强无关。
status: reviewed
---

## 这一节要回答的问题

两块平行的大平板夹着一层空气。拖着上板平移，下板也会被往前拖。1860 年，麦克斯韦（James Clerk Maxwell）由分子的运动算出，把空气抽掉一半，这个拖拽几乎不变。

他自己也觉得意外，几年以后亲手做实验，结果真是这样。运送拖拽的分子明明少了一半，力为什么不减半？蜂蜜加热以后变稀，空气加热以后拖拽反而变大，又是为什么？

## 讲解

### 黏度

两块很大的平板水平放置，相距$h$，中间是空气（几何图像的左图）。下板不动，上板沿$x$方向以$u_0$匀速平移。$z$轴竖直向上，从下板量起。

紧贴两板的空气跟着板走，中间的一层层流层（fluid layer）相对滑动。高度$z$处的流速记作$u(z)$。稳定以后，它从下往上由$0$均匀地增大到$u_0$，证明见第 5 题。

实验发现，维持上板匀速的拉力$F$和板的面积$A$、上板的速度成正比，和两板的间距成反比。

::anchor{id="def-viscosity"}
流体（fluid）里相邻两层相对滑动时互相拖拽，这种性质叫作黏性（viscosity）。实验表明，空气、水这样的流体一层层地平稳流动时，相邻两层之间单位面积上的拖拽力，和流速沿垂直方向的变化率成正比：${\frac FA=\eta\dv uz}$。这叫作牛顿黏性定律（Newton's law of viscosity）。比例系数$\eta$叫作:term[黏度]{id="physics.thermal-physics.viscosity"}（coefficient of viscosity），也叫黏滞系数，单位是$\mathrm{Pa\cdot s}$。

读法：相邻两层的流速差得越多，互相拖得越厉害。快的一层把慢的往前拖，慢的一层把快的往后拉。流速处处相同时，谁也不拖谁。

为什么这样定义：两板之间${\dv uz=\frac{u_0}h}$，这条定律概括了上面的实验。写成变化率以后，它只说相邻两层之间的事。流速不均匀变化时，也能一层层地用。

本节的$\eta$专指黏度，$u$专指流速。

边界情况有三种：

- 番茄酱、血液的$\frac FA$和$\dv uz$不成正比。
- 乱成漩涡的湍流（turbulence）不是一层层地流，不能这样算。
- 气体抽得极稀时，情形又不同（第 6 题）。

### 输运现象

::anchor{id="def-transport"}
气体里各处的流速、:term[温度]{id="physics.thermal-physics.temperature"}（temperature）或某种分子的密度（density）不均匀时，分子的:term[热运动]{id="physics.thermal-physics.thermal-motion"}（thermal motion）把动量（momentum）、能量或这种分子本身带到别处，使不均匀渐渐消失。这类现象统称:term[输运现象]{id="physics.thermal-physics.transport-phenomena"}（transport phenomena）。黏性、:term[热传导]{id="physics.thermal-physics.heat-conduction"}（heat conduction）、:term[扩散]{id="physics.thermal-physics.diffusion"}（diffusion）分别输运动量、能量和分子本身。

读法：哪里多，分子就从哪里往外带。气体不必整团地流过去。

为什么这样定义：三者道理相同。下面推:term[黏度]{id="physics.thermal-physics.viscosity"}的办法稍加改动，就能用到另两种上，见[热传导与扩散](lesson:physics.thermal-physics.heat-conduction-diffusion)。

边界情况：风把热空气整团吹过来，是整体的流动，不算输运现象。

### 黏度的分子图像

在两板之间高度$z_0$处取一个水平面，看分子怎样穿过它（几何图像的右图）。

分子的速度，是所在那一层的流速加上杂乱的:term[热运动]{id="physics.thermal-physics.thermal-motion"}速度。后者平均为零。记分子的质量是$m$。高度$z$处的分子，平均每个带着沿$x$方向的动量$mu(z)$。

设流速远小于分子的:term[方均根速率]{id="physics.thermal-physics.rms-speed"}（root-mean-square speed）$v_{\mathrm{rms}}$。这时流动几乎不影响分子上下乱跑。

先数有多少分子穿过平面。粗略地看，分子都以$v_{\mathrm{rms}}$运动，各有六分之一朝上、朝下。取很短的一段时间$\Delta t$，短到分子来不及碰撞。平面上方厚$v_{\mathrm{rms}}\Delta t$的一层里，朝下飞的分子都会穿过平面。

所以每单位面积穿下来约$\frac16\frac NVv_{\mathrm{rms}}\Delta t$个，$\frac NV$是:term[数密度]{id="physics.thermal-physics.number-density"}（number density）。朝上穿过的也这么多。

再看它们各带来多少动量。从上面穿下来的分子，上一次碰撞大约在平面上方一个:term[平均自由程]{id="physics.thermal-physics.mean-free-path"}（mean free path）$\lambda$处。撞的时候，它平均带上了那一层的流速，所以带着$mu(z_0+\lambda)$穿过平面。从下面上来的，带着$mu(z_0-\lambda)$。

于是$\Delta t$里，每单位面积净往下带过去的沿$x$方向的动量是

$$
\frac16\cdot\frac NVv_{\mathrm{rms}}\Delta t\,\bigl[mu(z_0+\lambda)-mu(z_0-\lambda)\bigr] .
$$

$\lambda$远小于两板的间距。由导数（derivative）的定义，方括号里约是$2m\lambda\dv uz$。

除以$\Delta t$，就是下方的气体每单位面积、每单位时间净得到的向前的动量。由动量定理（impulse–momentum theorem），这相当于上方的气体拖着它：

$$
\frac FA=\frac13\cdot\frac NVmv_{\mathrm{rms}}\lambda\dv uz .
$$

两层气体之间没有绳子，也没有摩擦的表面。拖拽就是分子来回串门，把快层的动量捎给了慢层。

::anchor{id="thm-viscosity"}
定理：由同一种分子组成的:term[理想气体]{id="physics.thermal-physics.ideal-gas"}（ideal gas），平均自由程远小于容器的大小，流速远小于方均根速率。按方均根速率粗略估算，它的:term[黏度]{id="physics.thermal-physics.viscosity"}${\eta\approx\frac13\rho v_{\mathrm{rms}}\lambda}$，${\rho=\frac NVm}$是气体的密度。代入平均自由程的估算式，又可以写成${\eta\approx\frac{mv_{\mathrm{rms}}}{3\sqrt2\,\sigma}}$，$\sigma$是:term[碰撞截面]{id="physics.thermal-physics.collision-cross-section"}（collision cross section）。

:::proof
**证明思路**：把上式和牛顿黏性定律${\frac FA=\eta\dv uz}$比较，就得到第一个式子。

再代入${\lambda\approx\frac1{\sqrt2\,\sigma N/V}}$（见[平均自由程](lesson:physics.thermal-physics.mean-free-path#thm-mean-free-path)），$\frac NV$约掉，得到第二个。
:::

读法：第一个式子的三个因子，依次说有多少东西可带、带得多快、一次带多远。

$\frac13$只是粗估。把分子当成硬球（hard sphere）细算，黏度约是粗估的 1.4 倍。不过硬球的黏度怎样随:term[温度]{id="physics.thermal-physics.temperature"}变、为什么不随压强（pressure）变，粗估已经说对了。

### 为什么和压强无关

现在可以回答开头的问题了。第二个式子里没有:term[数密度]{id="physics.thermal-physics.number-density"}。

数密度减半，穿过平面的分子少一半。可是挡路的分子也少了一半，$\lambda$变为 2 倍，每个分子带过来的流速差也变为 2 倍。两者正好抵消：

$$
\rho\lambda\approx\frac m{\sqrt2\,\sigma} .
$$

它和压强无关。所以在定理的条件下，同一种气体的:term[黏度]{id="physics.thermal-physics.viscosity"}只由:term[温度]{id="physics.thermal-physics.temperature"}决定。

温度越高，分子跑得越快，动量运送得越快，$\eta$随$\sqrt T$增大。蜂蜜这样的液体，分子一个挨着一个，运送动量靠的不是飞行，所以规律不同（第 7 题）。

气体实测的黏度，增大得比$\sqrt T$还快。这是因为温度越高，分子的:term[有效直径]{id="physics.thermal-physics.effective-diameter"}（effective diameter）越小。

## 几何图像

![左：两块水平的平板之间的空气，下板不动，上板以 u₀ 向右平移，绿色箭头是各层空气的流速，从下板的 0 均匀地增大到上板的 u₀，箭头的尖端连成一条斜的细线；水平的虚线是高度 z₀ 处的水平面。右：把 z₀ 附近放大，三条水平线是 z₀ + λ、z₀、z₀ − λ 三层，绿色箭头是这三层的流速；一个分子（蓝色）从 z₀ + λ 处向下穿过 z₀，带着那一层较大的流速，另一个从 z₀ − λ 处向上穿过，带着较小的流速。示意图，不按比例，λ 实际上远小于两板的间距](momentum-transport.svg)

左图：流速（绿色箭头）从下板的$0$均匀地增大到上板的$u_0$。

右图：从$z_0+\lambda$处下来的分子带着较大的流速，从$z_0-\lambda$处上来的带着较小的。于是$z_0$以下的气体被往前拖，以上的被往后拉。右图的$\lambda$画得太长，其实远小于两板的间距。

## 例题

### 例 1　拖动平板要多大的力

$20\,^\circ\mathrm C$的空气，:term[黏度]{id="physics.thermal-physics.viscosity"}取$1.81\times10^{-5}\,\mathrm{Pa\cdot s}$。两块平行的大平板相距$1.0\,\mathrm{mm}$，下板不动。上板的面积是$0.20\,\mathrm{m^2}$，以$2.0\,\mathrm{m/s}$匀速平移。要用多大的力拉上板？

**为什么想到这么做**：流速均匀地增大，${\dv uz=\frac{u_0}h}$处处相同，直接用牛顿黏性定律。

**推导**：流速的变化率是

$$
\dv uz=\frac{2.0}{1.0\times10^{-3}}\,\mathrm{s^{-1}}=2.0\times10^3\,\mathrm{s^{-1}} .
$$

所以

$$
F=\eta A\dv uz=1.81\times10^{-5}\times0.20\times2.0\times10^3\,\mathrm N\approx7.2\times10^{-3}\,\mathrm N .
$$

这个力还不到一克东西的重量。板浮在一层薄空气上，推起来几乎不费力，气垫导轨和冰球桌用的就是这一点。

### 例 2　由黏度估计分子的大小

$20\,^\circ\mathrm C$时空气的:term[黏度]{id="physics.thermal-physics.viscosity"}是$1.81\times10^{-5}\,\mathrm{Pa\cdot s}$。把空气当成一种分子，:term[摩尔质量]{id="physics.thermal-physics.molar-mass"}（molar mass）取$29\,\mathrm{g/mol}$。按讲解里的估算式，空气分子的:term[碰撞截面]{id="physics.thermal-physics.collision-cross-section"}和:term[有效直径]{id="physics.thermal-physics.effective-diameter"}各约是多少？

**为什么想到这么做**：${\eta\approx\frac{mv_{\mathrm{rms}}}{3\sqrt2\,\sigma}}$里，$\eta$好测。$m$和$v_{\mathrm{rms}}$由摩尔质量和:term[温度]{id="physics.thermal-physics.temperature"}就能算。只剩$\sigma$不知道，也用不着知道压强。

**推导**：先求一个分子的质量，$N_{\mathrm A}$是:term[阿伏伽德罗常量]{id="physics.thermal-physics.avogadro-constant"}（Avogadro constant）：

$$
m=\frac M{N_{\mathrm A}}\approx4.82\times10^{-26}\,\mathrm{kg} .
$$

$T$取$293\,\mathrm K$，:term[方均根速率]{id="physics.thermal-physics.rms-speed"}是

$$
v_{\mathrm{rms}}=\sqrt{\frac{3RT}M}\approx502\,\mathrm{m/s} .
$$

所以

$$
\sigma\approx\frac{mv_{\mathrm{rms}}}{3\sqrt2\,\eta}=\frac{4.82\times10^{-26}\times502}{3\times1.414\times1.81\times10^{-5}}\,\mathrm{m^2}\approx3.15\times10^{-19}\,\mathrm{m^2} .
$$

有效直径${d=\sqrt{\frac\sigma\pi}\approx3.2\times10^{-10}\,\mathrm m}$。

拖一块平板，量一个力，就知道了看不见的分子有多大。常用的有效直径，不少正是这样由黏度反推的。

换用细算的系数（黏度约是粗估的 1.4 倍），$d$约是$3.7\times10^{-10}\,\mathrm m$。[平均自由程](lesson:physics.thermal-physics.mean-free-path)例 1 给氮分子取的就是这个数。

## 常见误区

- 「分子质量和:term[温度]{id="physics.thermal-physics.temperature"}都相同时，分子越大、撞得越勤的气体越黏。」由${\eta\approx\frac{mv_{\mathrm{rms}}}{3\sqrt2\,\sigma}}$，这时:term[碰撞截面]{id="physics.thermal-physics.collision-cross-section"}越大，:term[黏度]{id="physics.thermal-physics.viscosity"}反而越小。运送动量靠的是分子的飞行，碰撞只是限制了动量一次能被带多远。
