---
id: physics.newtonian-mechanics.accelerating-frames
title: |
  平动加速参考系与惯性力
goal: |
  会在做加速平动的参考系里引入惯性力，并用它解题。
prerequisites: [physics.newtonian-mechanics.free-body-diagrams]
minutes: 37
summary: |
  平动参考系的加速度为$\vb a_0$时，加上惯性力$-m\vb a_0$，牛顿第二定律照用。
status: reviewed
---

## 这一节要回答的问题

公交车急刹车时，乘客向前倾，好像被什么推了一把，回头却找不到推他的人。

再看水平加速的车厢。吊在车顶的小球向后偏，相对车厢静止。它只受绳子的:term[拉力]{id="physics.newtonian-mechanics.tension"}（tension）和:term[重力]{id="physics.newtonian-mechanics.weight"}（weight），两个:term[力]{id="physics.newtonian-mechanics.force"}（force）一斜一竖，明明不平衡，在车厢里看它却不动。在车厢里，还能不能用牛顿定律？

## 讲解

### 平动加速的参考系

::anchor{id="def-noninertial-frame"}
相对:term[惯性系]{id="physics.newtonian-mechanics.inertial-frame"}（inertial frame）做加速运动（包括转动）的:term[参考系]{id="physics.newtonian-mechanics.reference-frame"}（reference frame），叫作:term[非惯性系]{id="physics.newtonian-mechanics.noninertial-frame"}（non-inertial frame）。

读法：在惯性系里看，这个参考系自己在加速或转动。起动、刹车、转弯的车厢都是。

为什么这样定义：在非惯性系里，不受:term[力]{id="physics.newtonian-mechanics.force"}的质点也会有:term[加速度]{id="physics.newtonian-mechanics.acceleration"}（acceleration）。:term[牛顿第一定律]{id="physics.newtonian-mechanics.newtons-first-law"}（Newton's first law）不成立，所以要单独对待。刹车的公交车就是这样：没有谁往前推乘客，乘客相对车厢却向前加速。

边界情况：相对惯性系做匀速直线运动的参考系，仍是惯性系（见[参考系与相对运动](lesson:physics.newtonian-mechanics.relative-motion)）。

这一节只讲平动的非惯性系：坐标轴始终和惯性系的平行，整体一起加速。转动的见[转动参考系：离心力与科里奥利力](lesson:physics.newtonian-mechanics.rotating-frames)。

::anchor{id="thm-translating-frame"}
定理：参考系$S'$相对惯性系$S$平动，$S'$的原点相对$S$的加速度是$\vb a_0$（可以随时间变化），则同一个质点在两个参考系里的加速度满足${\vb a=\vb a_0+\vb a'}$。

:::proof
**证明思路**：$S'$的原点在$S$里的位置是$\vb r_0(t)$。两个参考系的坐标轴平行，质点的位置满足${\vb r=\vb r_0+\vb r'}$。对$t$求两次导数，就得到结论。
:::

读法：地面上看到的加速度，等于车厢的加速度，加上物体相对车厢的加速度。

[参考系与相对运动](lesson:physics.newtonian-mechanics.relative-motion#thm-galilean)里，$S'$匀速运动，${\vb a_0=\vb 0}$，是这里的特例。和那里一样，两个参考系的时间、长度当作量得一样，这在:term[速度]{id="physics.newtonian-mechanics.velocity"}（velocity）远小于光速时才准。

### 惯性力

::anchor{id="def-inertial-force"}
在:term[非惯性系]{id="physics.newtonian-mechanics.noninertial-frame"}里，为了照用:term[牛顿第二定律]{id="physics.newtonian-mechanics.newtons-second-law"}（Newton's second law）而给质点加上的:term[力]{id="physics.newtonian-mechanics.force"}，叫作:term[惯性力]{id="physics.newtonian-mechanics.inertial-force"}（inertial force）。在平动的$S'$里，它是${\vb F_{\text{惯}}=-m\vb a_0}$，$m$是质点的:term[质量]{id="physics.newtonian-mechanics.mass"}（mass）。这样${m\vb a'=\vb F+\vb F_{\text{惯}}}$，$\vb F$是质点受的真实的力的:term[合力]{id="physics.newtonian-mechanics.net-force"}（net force）。

读法：车厢往哪边加速，就给每个物体加一个往反方向的力，然后照平常的办法算。

为什么这样定义：由上面两个:term[参考系]{id="physics.newtonian-mechanics.reference-frame"}里:term[加速度]{id="physics.newtonian-mechanics.acceleration"}的关系，

$$
m\vb a'=m\vb a-m\vb a_0=\vb F-m\vb a_0 .
$$

把$-m\vb a_0$看成一个力，就能在车厢里照常画:term[受力图]{id="physics.newtonian-mechanics.free-body-diagram"}（free-body diagram）、列方程，不必换到地面上去。

开头的问题有了答案：在车厢里照样能用牛顿定律，只要加上惯性力。公交车急刹车，加速度向后，惯性力就向前。「推」了乘客一把的就是它。

平动的$S'$里，惯性力处处朝同一个方向，就像多了一份均匀的:term[重力]{id="physics.newtonian-mechanics.weight"}。它为什么装得这么像，见第 7 题。

边界情况有两种：

- 惯性力不是别的物体施加的，没有反作用力，:term[牛顿第三定律]{id="physics.newtonian-mechanics.newtons-third-law"}（Newton's third law）对它不适用。
- 在:term[惯性系]{id="physics.newtonian-mechanics.inertial-frame"}里分析时，不能再加惯性力。

再说两处以后会遇到的惯性力。一处是:term[质心系]{id="physics.newtonian-mechanics.center-of-mass-frame"}（center-of-mass frame）。它的原点有加速度时，就是这样一个平动的非惯性系（见[质心系](lesson:physics.newtonian-mechanics.center-of-mass-frame)）。

另一处在分析力学里。[虚功原理与达朗贝尔原理](lesson:physics.analytical-mechanics.virtual-work#def-inertial-force)把每个质点的$-m_i\vb a_i$叫作达朗贝尔惯性力，也简称惯性力。设想一个跟着这个质点一起平动的参考系，那就是其中的惯性力。在那个参考系里，质点静止，真实的力和它平衡。

### 超重和失重

地面附近，在平动的:term[参考系]{id="physics.newtonian-mechanics.reference-frame"}里，质点受:term[重力]{id="physics.newtonian-mechanics.weight"}$m\vb g$和:term[惯性力]{id="physics.newtonian-mechanics.inertial-force"}$-m\vb a_0$，合起来是$m(\vb g-\vb a_0)$。这就像在一个:term[重力加速度]{id="physics.newtonian-mechanics.gravitational-acceleration"}（gravitational acceleration）为$\vb g-\vb a_0$的地方。

::anchor{id="def-weightlessness"}
支持物或悬挂物给物体的:term[力]{id="physics.newtonian-mechanics.force"}，合起来的大小超过物体受的重力，叫作超重（overweight）；比重力小，叫作失重（weightlessness）；等于零，叫作完全失重。

读法：看托着、吊着物体的那些东西一共出了多大的力，拿它和重力比。

为什么这样定义：人感到自己有多重，靠的是脚下的地板顶得有多用力。体重秤量的是人对秤的压力，由:term[牛顿第三定律]{id="physics.newtonian-mechanics.newtons-third-law"}，它和秤对人的:term[支持力]{id="physics.newtonian-mechanics.normal-force"}（normal force）一样大。电梯里有三种情形：

- 加速上升时，$\vb g-\vb a_0$的大小是$g+a_0$，读数变大，人觉得变重了。
- 加速下降、${a_0<g}$时，$\vb g-\vb a_0$的大小是$g-a_0$，读数变小。
- 自由下落时，${\vb a_0=\vb g}$，人对秤没有压力。

边界情况有两种：

- 超重、失重时，重力并没有变，变的只是支持力或:term[拉力]{id="physics.newtonian-mechanics.tension"}。空间站里的人也是完全失重，为什么，见第 8 题。
- 静止在斜面上的箱子，支持力比重力小，却不算失重。斜面还给它一个沿斜面的:term[摩擦力]{id="physics.newtonian-mechanics.friction"}（friction），两者合起来正好等于重力（见[摩擦力](lesson:physics.newtonian-mechanics.friction)）。

## 几何图像

![向右加速的车厢里，车顶吊着的小球相对车厢静止，绳子向后偏。左图在地面上看：拉力 T 和重力 mg 的合力水平向右，大小是 ma₀。右图在车厢里看：再加上水平向左、大小为 ma₀ 的惯性力 F惯，三个力平衡。箭头的长短按同一比例画](car-pendulum.svg)

同一个情景有两种看法。

地面上看，小球和车厢一起以$\vb a_0$向右加速。:term[拉力]{id="physics.newtonian-mechanics.tension"}$\vb T$和:term[重力]{id="physics.newtonian-mechanics.weight"}$m\vb g$的:term[合力]{id="physics.newtonian-mechanics.net-force"}水平向右，大小是$ma_0$。

车厢里看，小球静止。要再加上向左的:term[惯性力]{id="physics.newtonian-mechanics.inertial-force"}${\vb F_{\text{惯}}=-m\vb a_0}$，三个:term[力]{id="physics.newtonian-mechanics.force"}才平衡。绳子沿着$\vb g-\vb a_0$的方向，就像重力斜过来了。

为了看得清，图里车厢的:term[加速度]{id="physics.newtonian-mechanics.acceleration"}取得很大，平常的车加速没有这么快。

## 例题

### 例 1　车厢里的单摆

车厢在水平路面上以$2.0\,\mathrm{m/s^2}$的:term[加速度]{id="physics.newtonian-mechanics.acceleration"}加速。车顶用细绳吊着一个:term[质量]{id="physics.newtonian-mechanics.mass"}$0.50\,\mathrm{kg}$的小球，小球相对车厢静止。$g$取$9.8\,\mathrm{m/s^2}$。

绳子和竖直方向成多大的角？绳子的:term[拉力]{id="physics.newtonian-mechanics.tension"}多大？

**为什么想到这么做**：在车厢里小球静止。它受:term[重力]{id="physics.newtonian-mechanics.weight"}、拉力，再加上:term[惯性力]{id="physics.newtonian-mechanics.inertial-force"}，三个:term[力]{id="physics.newtonian-mechanics.force"}平衡。

**推导**：惯性力水平向后，大小是$ma_0$。记绳子和竖直方向的夹角为$\theta$，水平、竖直两个方向依次是

$$
T\sin\theta=ma_0,\qquad T\cos\theta=mg .
$$

两式相除，

$$
\tan\theta=\frac{a_0}g=\frac{2.0}{9.8},\qquad \theta\approx11.5^\circ .
$$

两式平方相加，

$$
T=m\sqrt{g^2+a_0^2}=0.50\times\sqrt{9.8^2+2.0^2}\,\mathrm N\approx5.00\,\mathrm N .
$$

绳子向后偏了十来度，拉力只比重力$4.9\,\mathrm N$大一点。偏多少只看加速度，和球的质量无关，所以吊一个小球就能当加速度计用。

在地面上看，$T\sin\theta$是小球加速需要的:term[合力]{id="physics.newtonian-mechanics.net-force"}。方程完全一样，只是解释不同。

### 例 2　电梯里的体重秤

:term[质量]{id="physics.newtonian-mechanics.mass"}$60\,\mathrm{kg}$的人站在电梯里的体重秤上。秤按${g=9.8\,\mathrm{m/s^2}}$，把:term[压力]{id="physics.newtonian-mechanics.force"}换算成「千克」显示。电梯以$1.5\,\mathrm{m/s^2}$的:term[加速度]{id="physics.newtonian-mechanics.acceleration"}加速上升时，秤显示多少？以同样大小的加速度加速下降时呢？

**为什么想到这么做**：在电梯里人静止，受:term[重力]{id="physics.newtonian-mechanics.weight"}、秤的:term[支持力]{id="physics.newtonian-mechanics.normal-force"}和:term[惯性力]{id="physics.newtonian-mechanics.inertial-force"}。秤显示的是人对秤的压力，由:term[牛顿第三定律]{id="physics.newtonian-mechanics.newtons-third-law"}，它等于支持力。

**推导**：加速上升时，惯性力向下，大小是$ma_0$：

$$
N=m(g+a_0)=60\times11.3\,\mathrm N=678\,\mathrm N .
$$

秤显示${\frac{678}{9.8}\approx69.2}$千克，人超重。

加速下降时，惯性力向上：

$$
N=m(g-a_0)=60\times8.3\,\mathrm N=498\,\mathrm N .
$$

秤显示约$50.8$千克，人失重。

秤上差了将近 20 千克，人的质量和重力却都没有变。变的只是地板顶得有多用力。

## 常见误区

- 「:term[惯性力]{id="physics.newtonian-mechanics.inertial-force"}是物体的:term[惯性]{id="physics.newtonian-mechanics.inertia"}（inertia）产生的一种真实的:term[力]{id="physics.newtonian-mechanics.force"}。」它找不到施加它的物体，只是为了在:term[非惯性系]{id="physics.newtonian-mechanics.noninertial-frame"}里照用:term[牛顿第二定律]{id="physics.newtonian-mechanics.newtons-second-law"}而加上的。换到:term[惯性系]{id="physics.newtonian-mechanics.inertial-frame"}里看，它就不存在了。
- 「失重时物体受的:term[重力]{id="physics.newtonian-mechanics.weight"}变小了。」重力没有变，变小的是支持物托着它的力。
- 「电梯向上运动时，人总是超重。」超重、失重看:term[加速度]{id="physics.newtonian-mechanics.acceleration"}的方向，不看:term[速度]{id="physics.newtonian-mechanics.velocity"}的方向。电梯向上运动、正在减速时，加速度向下，人是失重的。
