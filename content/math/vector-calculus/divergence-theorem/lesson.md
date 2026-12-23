---
id: math.vector-calculus.divergence-theorem
title: |
  高斯公式（散度定理）
goal: |
  会用散度定理把闭曲面上的通量化成散度的体积分，并解释它的物理意义。
prerequisites: [math.vector-calculus.surface-integrals, math.vector-calculus.curl-divergence]
minutes: 32
summary: |
  闭曲面上向外的通量，等于里面各处散度的体积分。
status: reviewed
---

## 这一节要回答的问题

一块石头浸没在水里，四周都碰得到水。水从四面八方压着它的表面。把表面上的压力全加起来，就是水托着石头的:term[浮力]{id="physics.newtonian-mechanics.buoyant-force"}（buoyant force）。

奇怪的是，浮力只看石头的体积，等于同样体积的水受的重力。石头是方是圆，表面有没有坑洼，都不要紧。水只碰到表面，只在表面上做的加法，怎么会加出里面的体积来？

## 讲解

### 散度定理

先在流动的水里划出一块空间，只是想象中的盒子。水几乎压不动，盒子里装得下的水总是那么多。所以每秒从盒子表面净流出去的水，只能是里面的泉眼冒出来的。

::anchor{id="thm-divergence"}
**:term[散度定理]{id="math.vector-calculus.divergence-theorem"}（divergence theorem）**　设$V$是空间里的有界区域，边界$\partial V$由有限张:term[分片光滑]{id="math.vector-calculus.piecewise-smooth-surface"}（piecewise smooth）的:term[闭曲面]{id="math.vector-calculus.closed-surface"}（closed surface）组成，法向量取:term[外法向]{id="math.vector-calculus.outward-normal"}（outward normal），处处指向$V$的外面。$\vb F$在$V$和它的边界上有:term[连续]{id="math.vector-calculus.continuous"}（continuous）的:term[偏导数]{id="math.vector-calculus.partial-derivative"}（partial derivative），则${\oint_{\partial V}\vb F\cdot\dd\vb a=\iiint_V\divg\vb F\,\dd V}$。它也叫高斯公式（Gauss's theorem）。

读法：左边是穿过整个表面、往外的:term[通量]{id="math.vector-calculus.flux"}（flux）。右边把里面各处的:term[散度]{id="math.vector-calculus.divergence"}（divergence）加起来。两边总相等。

$V$里面有空腔时，空腔的壁也是边界。那里的外法向离开$V$，指进空腔里。

:::proof
**证明思路**：先看长方体${[a_1,b_1]\times[a_2,b_2]\times[a_3,b_3]}$和${\vb F=(0,0,R)}$。先对$z$积分，

$$
\iiint_VR_z\,\dd V=\iint\bigl[R(x,y,b_3)-R(x,y,a_3)\bigr]\dd x\dd y .
$$

顶面的外法向朝上，底面的外法向朝下。所以右边正好是穿过顶面和底面的通量。四个侧面上，$\vb F$和外法向垂直，没有贡献。

$P$、$Q$两个分量同理。三部分相加，就是长方体的情形（第 5 题）。

一般的区域，切成很多小长方体。相邻两块共用的面上，两块的外法向正好相反，通量抵消。加起来，只剩$V$的边界。边界是弯的时候，靠边的碎块不是长方体，要另外处理，这里不证。
:::

为什么是这个式子：散度是一点处往外冒的强度，一小块每秒冒出的量约是$\divg\vb F\,\Delta V$。小块之间流来流去的，一出一进都抵消了。净流出表面的，只能是里面各处冒出的量之和。平面上类似的结论，是[格林公式](lesson:math.vector-calculus.greens-theorem#thm-green-flux)的通量形式。

边界情况：$\vb F$在$V$里某一点没有定义，公式就可能不成立。例如$\frac{\vb r}{r^3}$在原点以外散度为零（见[散度与旋度](lesson:math.vector-calculus.curl-divergence)第 8 题）。可它穿过以原点为球心的球面，通量是$4\pi$，不是零（见[曲面积分与通量](lesson:math.vector-calculus.surface-integrals)第 6 题）。

以后会用:term[三维$\delta$函数]{id="math.vector-calculus.delta-3d"}（three-dimensional delta function）把原点处的「源」写出来，见[三维 δ 函数与点源](lesson:math.vector-calculus.delta-3d)。

### 浮力为什么只看体积

现在来算开头的:term[浮力]{id="physics.newtonian-mechanics.buoyant-force"}。取$z$轴朝上，水的密度是$\rho$，重力加速度是$g$。静止的水，:term[压强]{id="physics.newtonian-mechanics.pressure"}（pressure）只随深度变（见[静止流体中的压强](lesson:physics.newtonian-mechanics.fluid-statics#thm-depth)）：

$$
p=p_0-\rho gz ,
$$

$p_0$是${z=0}$处的压强。石头占的地方没有水，但这个式子在那里照样算得出数，把它当成一个函数就行。

石头占的区域记作$V$。水垂直地压在表面上，方向朝里，所以一小块$\dd\vb a$受的力是$-p\,\dd\vb a$，向上的分量是$-(0,0,p)\cdot\dd\vb a$。全加起来，用:term[散度定理]{id="math.vector-calculus.divergence-theorem"}，

$$
-\oint_{\partial V}(0,0,p)\cdot\dd\vb a=-\iiint_V\pdv pz\,\dd V=\iiint_V\rho g\,\dd V .
$$

$\rho g$是常数，所以右边是$\rho g$乘石头的体积，正是同样体积的水受的重力。

水平方向也一样算，把$(0,0,p)$换成$(p,0,0)$或者$(0,p,0)$。$p$不随$x$、$y$变，:term[散度]{id="math.vector-calculus.divergence"}是零，所以水平方向的合力是零。

表面上的加法，换成了里面的加法。里面每一小块的贡献都是$\rho g\,\dd V$，和它在哪里无关，加起来就只看体积有多大。这个结论是:term[阿基米德原理]{id="physics.newtonian-mechanics.archimedes-principle"}（Archimedes' principle），见[浮力与阿基米德原理](lesson:physics.newtonian-mechanics.buoyancy#thm-archimedes)。

### 散度是单位体积的通量

以点$\vb p$为球心，取一个半径$\varepsilon$很小的球$B_\varepsilon$。它的体积是$\frac43\pi\varepsilon^3$。设$\vb F$在$\vb p$附近有:term[连续]{id="math.vector-calculus.continuous"}的:term[偏导数]{id="math.vector-calculus.partial-derivative"}，这时:term[散度]{id="math.vector-calculus.divergence"}也连续，在小球里几乎不变。由:term[散度定理]{id="math.vector-calculus.divergence-theorem"}，

$$
\oint_{\partial B_\varepsilon}\vb F\cdot\dd\vb a=\iiint_{B_\varepsilon}\divg\vb F\,\dd V\approx\divg\vb F(\vb p)\cdot\frac43\pi\varepsilon^3 .
$$

除以体积，再让球缩小，得

$$
\divg\vb F(\vb p)=\lim_{\varepsilon\to0}\frac1{\frac43\pi\varepsilon^3}\oint_{\partial B_\varepsilon}\vb F\cdot\dd\vb a .
$$

读法：散度是单位体积往外流出的:term[通量]{id="math.vector-calculus.flux"}。这个极限的证明，还有这样写散度有什么好处，见第 8 题。

### 守恒律与连续性方程

一间大厅里的人数变了多少，不必进去数，在门口数进出就知道。水的质量、电荷也是这样：一块空间里的总量，只会因为有东西穿过边界而变。

::anchor{id="def-continuity-equation"}
设某个量（例如流体的质量）在空间里的密度是$\rho(\vb r,t)$，它的流动用:term[向量场]{id="math.vector-calculus.vector-field"}（vector field）$\vb J$描述：$\vb J\cdot\vb n\,\Delta a$是每秒穿过一小块面积、往$\vb n$方向流过去的量。设这个量既不产生也不消失，$\rho$、$\pdv\rho t$:term[连续]{id="math.vector-calculus.continuous"}，$\vb J$有连续的:term[偏导数]{id="math.vector-calculus.partial-derivative"}。则${\pdv\rho t+\divg\vb J=0}$处处成立，这叫作:term[连续性方程]{id="math.vector-calculus.continuity-equation"}（continuity equation）。

读法：一处的密度减少得多快，东西就以多快从那里往外流。

:::proof
**证明思路**：任取一块固定的区域$V$，里面的总量是$\iiint_V\rho\,\dd V$。它只因穿过边界的流动而变，往外流是减少，所以

$$
\dv{}t\iiint_V\rho\,\dd V=-\oint_{\partial V}\vb J\cdot\dd\vb a .
$$

$V$固定、$\pdv\rho t$连续，左边的求导可以移进积分号。区间上的情形见[含参变量积分](lesson:math.analysis.parameter-integrals#thm-leibniz-rule)，有界区域上同理。右边用:term[散度定理]{id="math.vector-calculus.divergence-theorem"}，移到左边，得

$$
\iiint_V\Bigl(\pdv\rho t+\divg\vb J\Bigr)\dd V=0 .
$$

它对每一块$V$都成立。被积函数要是在某一点为正，由于连续，它在那一点附近的一个小球里也都为正。取$V$为这个小球，积分就是正的，矛盾。为负时同理，所以被积函数处处为零。
:::

为什么重要：「总量的变化只能来自边界上的进出」说的是一整块空间。连续性方程把它写成了每一点的等式，可以拿来列方程。流体的质量、电荷都满足它，第 7 题用同样的办法处理热。

边界情况：这个量会产生或者消失时，右边就不是零。例如化学反应里不断生成的一种物质，右边要换成单位体积里每秒生成的量。

## 几何图像

![两幅图并排。左图：一块区域被切成 2 × 2 的小方块，每个小方块的四条边上都画着朝外的绿色法向量；中间相邻两块共用的边上，两个法向量方向相反，用橙色标出，下面写着「相邻两块共用的面：外法向相反，通量抵消」。右图：一个球形区域 V，边界上画着几个朝外的绿色法向量，里面画着几个小点表示往外冒的源，下面写着「净流出 = 里面冒出的总和」。](divergence.svg)

左图是证明的道理，画的是截面。每一小块的:term[通量]{id="math.vector-calculus.flux"}约是:term[散度]{id="math.vector-calculus.divergence"}乘体积。把它们加起来，内部的面都抵消，只剩外面的边界。

右图是它的意思：:term[闭曲面]{id="math.vector-calculus.closed-surface"}上净流出的量，等于里面各处冒出的量之和。

## 例题

### 例 1　验算散度定理

${\vb F=(x,y,z)}$，$V$是半径为$a$、以原点为球心的球。分别算$\oint_{\partial V}\vb F\cdot\dd\vb a$和$\iiint_V\divg\vb F\,\dd V$。

**为什么想到这么做**：球面上的:term[外法向]{id="math.vector-calculus.outward-normal"}是$\frac{\vb r}a$，左边在[曲面积分与通量](lesson:math.vector-calculus.surface-integrals)里算过。右边的:term[散度]{id="math.vector-calculus.divergence"}是常数。

**推导**：在球面上${\vb F\cdot\vb n=a}$，左边是${a\cdot4\pi a^2=4\pi a^3}$。

${\divg\vb F=1+1+1=3}$，右边是${3\cdot\frac43\pi a^3=4\pi a^3}$，两边相等。

左边只看球面，右边只看球里面。这个场里，每单位体积都冒出同样多的量。所以从球面流出的总量，和球的体积成正比。

### 例 2　用体积分算通量

求${\vb F=(x^3,y^3,z^3)}$穿过半径为$a$、以原点为球心的球面的:term[通量]{id="math.vector-calculus.flux"}，取:term[外法向]{id="math.vector-calculus.outward-normal"}。

**为什么想到这么做**：直接在球面上积分，要算$\sin\theta$、$\cos\varphi$的高次幂，麻烦。${\divg\vb F=3(x^2+y^2+z^2)}$只和到原点的距离有关。用:term[散度定理]{id="math.vector-calculus.divergence-theorem"}化成体积分，再用:term[球坐标]{id="math.vector-calculus.spherical-coordinates"}（spherical coordinates）就很简单。

**推导**：${\divg\vb F=3r^2}$，通量是

$$
\iiint_V3r^2\,\dd V=\int_0^{2\pi}\int_0^\pi\int_0^a3r^2\cdot r^2\sin\theta\,\dd r\dd\theta\dd\varphi=4\pi\cdot\frac{3a^5}5=\frac{12\pi a^5}5 .
$$

除以球的体积$\frac43\pi a^3$，得$\frac95a^2$，这是球里:term[散度]{id="math.vector-calculus.divergence"}的平均值。散度在球心是零，到球面上是$3a^2$。平均值超过了一半，因为球的体积大半在外层，那里冒得多。

## 常见误区

- 「:term[散度定理]{id="math.vector-calculus.divergence-theorem"}对任何曲面都能用。」它说的是包住一块区域的:term[闭曲面]{id="math.vector-calculus.closed-surface"}。开口的曲面要先补上一块盖子，算完再减去盖子上的:term[通量]{id="math.vector-calculus.flux"}（第 4 题）。
- 「场在区域里有一个点没定义，公式照样成立。」$\frac{\vb r}{r^3}$和以原点为球心的球就是反例。左边是$4\pi$，右边按原点以外的:term[散度]{id="math.vector-calculus.divergence"}算是$0$。
- 「散度处处为零，穿过任何曲面的通量都是零。」对闭曲面才能这样断定，而且场在它包住的区域里要处处有:term[连续]{id="math.vector-calculus.continuous"}的:term[偏导数]{id="math.vector-calculus.partial-derivative"}。穿过一张开口的曲面，通量可以不为零，例如均匀的水流穿过一张网。
- 「:term[外法向]{id="math.vector-calculus.outward-normal"}、内法向随便取。」散度定理里一律取外法向。取反了，通量就差一个负号。
