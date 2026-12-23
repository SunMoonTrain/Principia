---
id: physics.newtonian-mechanics.newtons-laws
title: |
  牛顿运动定律
goal: |
  会用惯性系、力和质量说清牛顿三定律，并写出质点的运动方程。
prerequisites: [physics.newtonian-mechanics.relative-motion]
minutes: 38
summary: |
  惯性系里加速度等于合力除以质量；作用与反作用等大反向。
status: reviewed
---

## 这一节要回答的问题

推着购物车走，一松手，它很快就停了。旅行者一号（Voyager 1）是 1977 年发射的探测器，1980 年飞过土星以后，再没有靠发动机赶路。几十年过去，它每秒仍然跑大约 17 千米。没有谁在推它，它为什么不停？

如果保持运动用不着:term[力]{id="physics.newtonian-mechanics.force"}（force），力管的又是什么？

## 讲解

### 惯性系与第一定律

公交车转弯时，地板上的皮球没有被谁推，却滚向外侧。在车厢这样的:term[参考系]{id="physics.newtonian-mechanics.reference-frame"}（reference frame）里，运动的变化不全来自别的物体。

::anchor{id="def-inertial-frame"}
如果在某个参考系里，凡是离其他物体都足够远、不受它们作用的质点，都保持静止或做匀速直线运动，这个参考系叫作:term[惯性系]{id="physics.newtonian-mechanics.inertial-frame"}（inertial frame）。

读法：在惯性系里，没有谁去动它，它的:term[速度]{id="physics.newtonian-mechanics.velocity"}（velocity）就不变。

为什么这样定义：在这样的参考系里，「不受作用，运动就不变」才成立，规律最简单。

说「凡是」，因为只看一个质点不够。在匀速转动的转盘上看，正好停在转轴上的质点也是静止的。别处不受作用的质点，却在走弯路。

相对惯性系做匀速直线运动的参考系，也是惯性系。因为由:term[伽利略变换]{id="physics.newtonian-mechanics.galilean-transformation"}（Galilean transformation），两边的:term[加速度]{id="physics.newtonian-mechanics.acceleration"}（acceleration）相同。相对惯性系加速、转动的参考系不是。

边界情况：地面随地球自转，只是近似的惯性系，平常的实验里足够好。

::anchor{id="thm-first-law"}
:term[牛顿第一定律]{id="physics.newtonian-mechanics.newtons-first-law"}（Newton's first law）：惯性系存在；在惯性系里，不受其他物体作用的质点保持静止或匀速直线运动。物体保持原有速度的这种性质叫作:term[惯性]{id="physics.newtonian-mechanics.inertia"}（inertia）。

读法：保持运动不用谁来帮忙，改变运动才要。

旅行者一号离别的天体都很远，几乎不受作用。太阳还在轻轻地拉它，过一年也只让它慢几米每秒。购物车会停，是因为地面和车轴在阻碍它。

### 质量与力

空的购物车一推就走，装满了货就难推得多。难多少，要用一个数来说。

两辆小车夹着一根压缩的轻弹簧，放在光滑的水平轨道上。放开后它们向两边加速，:term[加速度]{id="physics.newtonian-mechanics.acceleration"}大小之比总是同一个数，换一根弹簧也不变。

::anchor{id="def-mass"}
两个质点只相互作用时，在:term[惯性系]{id="physics.newtonian-mechanics.inertial-frame"}里它们的加速度方向相反，大小之比不随作用的方式和强弱改变。规定$\frac{m_1}{m_2}=\frac{a_2}{a_1}$，再取一个标准物体为$1\,\mathrm{kg}$，就给每个物体定出一个数$m$，叫作它的:term[质量]{id="physics.newtonian-mechanics.mass"}（mass）。

读法：两个物体互相推开，加速度小的那个质量大。

为什么这样定义：速度越难改变，质量越大，质量量的正是:term[惯性]{id="physics.newtonian-mechanics.inertia"}的大小。实验还发现，这样的比值可以传递。${m_1=2m_2}$、${m_2=3m_3}$时，拿 1 和 3 直接比较，正好${m_1=6m_3}$。所以每个物体一个数就够了。

边界情况：在牛顿力学里，质量和物体在哪里、怎样运动都无关。

::anchor{id="def-force"}
其他物体对质点的作用叫作:term[力]{id="physics.newtonian-mechanics.force"}（force）。一个作用单独作用在质量为$m$的质点上，使它在惯性系里产生加速度$\vb a$，这个作用的力就是矢量$\vb F=m\vb a$。力的单位是牛顿，$1\,\mathrm N=1\,\mathrm{kg\cdot m/s^2}$。

读法：力有多大、朝哪边，就看它单独作用时让物体怎样加速。

为什么这样定义：用拉长同样长度的同一根弹簧，去拉不同的物体。实验发现，加速度和质量成反比。所以$m\vb a$只由弹簧和它拉长了多少决定，和拉的是哪个物体无关。它正好刻画了弹簧用了多大的劲。

边界情况：这个定义只在惯性系里用。在加速的车厢里量到的加速度，不全来自别的物体。

### 第二定律和第三定律

::anchor{id="thm-second-law"}
:term[牛顿第二定律]{id="physics.newtonian-mechanics.newtons-second-law"}（Newton's second law）：在:term[惯性系]{id="physics.newtonian-mechanics.inertial-frame"}里，几个物体同时作用于质点时，各个:term[力]{id="physics.newtonian-mechanics.force"}按矢量相加，它们的和$\vb F$叫作:term[合力]{id="physics.newtonian-mechanics.net-force"}（net force），质点的:term[加速度]{id="physics.newtonian-mechanics.acceleration"}满足$m\vb a=\vb F$。

读法：把物体受的力一个个找齐，按矢量加起来，再除以:term[质量]{id="physics.newtonian-mechanics.mass"}，就是加速度。

开头问力管什么，这里有了答案。力管的是速度怎样变，不是速度本身。合力是零，速度就保持原样。

第二定律看上去和力的定义是同一个式子，其实说出了新的东西，见第 7 题。

::anchor{id="thm-third-law"}
:term[牛顿第三定律]{id="physics.newtonian-mechanics.newtons-third-law"}（Newton's third law）：两个质点相互作用时，甲对乙的力和乙对甲的力大小相等、方向相反，在同一条直线上：$\vb F_{\text{甲对乙}}=-\vb F_{\text{乙对甲}}$。

读法：力总是成对的，你推墙多大力，墙就推你多大力。

它和质量的定义互相印证：两个质点只相互作用时，正好有${m_1\vb a_1=-m_2\vb a_2}$。

边界情况：两个运动的:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）之间，力一般不满足这一条，见[电磁场的动量](lesson:physics.electromagnetism.field-momentum)。

### 运动方程

::anchor{id="def-equation-of-motion"}
把作用于质点的:term[合力]{id="physics.newtonian-mechanics.net-force"}写成位置、:term[速度]{id="physics.newtonian-mechanics.velocity"}和时间的函数，第二定律就成了$m\frac{\dd^2\vb r}{\dd t^2}=\vb F\bigl(\vb r,\dv{\vb r}t,t\bigr)$，这个方程叫作质点的:term[运动方程]{id="physics.newtonian-mechanics.equation-of-motion"}（equation of motion）。

读法：物体此刻在哪里、有多快，定出它受的:term[力]{id="physics.newtonian-mechanics.force"}，力又定出它下一刻怎样动。

为什么这样定义：先要知道力怎样依赖位置和速度，[常见的力](lesson:physics.newtonian-mechanics.common-forces)讲各种力。再给出某一时刻的位置和速度，也就是:term[初始条件]{id="physics.newtonian-mechanics.initial-conditions"}（initial conditions），运动一般就唯一确定了。

边界情况：合力只随时间变化时，求两次原函数就够了（例 1）。

## 几何图像

![牛顿定律的两个图：左边是两辆小车夹着压缩的弹簧，放开后向两边加速，质量 m2 是 m1 的两倍，加速度 a1 的长度是 a2 的两倍，方向相反。右边是光滑水平面上并排的两个木块，推力 F 作用在木块 1 上；木块 1 推木块 2 的力 N 向右，作用在木块 2 上；木块 2 推木块 1 的力 N′ 向左，作用在木块 1 上，两者大小相等、方向相反，作用在不同的物体上](newton.svg)

左图：弹簧推开两辆小车，${m_2=2m_1}$。:term[加速度]{id="physics.newtonian-mechanics.acceleration"}$a_1$是$a_2$的两倍，方向相反。:term[质量]{id="physics.newtonian-mechanics.mass"}就是照这个比值定的。

右图：木块 1 推木块 2 的:term[力]{id="physics.newtonian-mechanics.force"}是$\vb N$，木块 2 推木块 1 的力是$\vb N'$。两者大小相等、方向相反，分别作用在两个木块上（例 2）。

## 例题

### 例 1　随时间变化的力

一个:term[质量]{id="physics.newtonian-mechanics.mass"}$2.0\,\mathrm{kg}$的质点静止在原点。从${t=0}$起，它只受到沿$x$轴的:term[力]{id="physics.newtonian-mechanics.force"}${F=F_0\cos\omega t}$。其中${F_0=8.0\,\mathrm N}$，${\omega=2.0\,\mathrm{rad/s}}$。求质点的运动，它会跑到原点的另一侧吗？

**为什么想到这么做**：力只随时间变化，:term[运动方程]{id="physics.newtonian-mechanics.equation-of-motion"}是$\frac{\dd^2x}{\dd t^2}=\frac{F_0}m\cos\omega t$，按:term[初始条件]{id="physics.newtonian-mechanics.initial-conditions"}求两次原函数。

**推导**：开始时速度是零，位置也是零，所以

$$
v=\frac{F_0}{m\omega}\sin\omega t,\qquad x=\frac{F_0}{m\omega^2}(1-\cos\omega t).
$$

代入数，$\frac{F_0}{m\omega^2}=1.0\,\mathrm m$。所以$x$在$0$到$2.0\,\mathrm m$之间来回。质点每隔$\frac{2\pi}\omega\approx3.1\,\mathrm s$回到原点一次，却从不跑到另一侧。

力反过来以后，质点不会马上掉头。力要先把已经有的:term[速度]{id="physics.newtonian-mechanics.velocity"}减到零，才能把它往回带。

再看${\omega t=\frac\pi2}$的时刻：力是零，速度却最大。力决定的是:term[加速度]{id="physics.newtonian-mechanics.acceleration"}，不是速度。

### 例 2　推并排的两个木块

光滑水平面上，两个木块并排靠着，:term[质量]{id="physics.newtonian-mechanics.mass"}是${m_1=1.0\,\mathrm{kg}}$和${m_2=3.0\,\mathrm{kg}}$。用$8.0\,\mathrm N$的水平:term[力]{id="physics.newtonian-mechanics.force"}推木块 1。只看水平方向，两个木块之间的作用力多大？

**为什么想到这么做**：两个木块一起加速，:term[加速度]{id="physics.newtonian-mechanics.acceleration"}相同。木块 2 在水平方向只受木块 1 推它的力，可以对它用:term[牛顿第二定律]{id="physics.newtonian-mechanics.newtons-second-law"}。木块 2 反过来推木块 1 的力，由:term[牛顿第三定律]{id="physics.newtonian-mechanics.newtons-third-law"}给出。

**推导**：两块之间的一对力相加为零，所以两块合起来只受$F$：

$$
a=\frac{F}{m_1+m_2}=2.0\,\mathrm{m/s^2} .
$$

对木块 2，${N=m_2a=6.0\,\mathrm N}$。核对木块 1：它被木块 2 反过来推$6.0\,\mathrm N$，:term[合力]{id="physics.newtonian-mechanics.net-force"}是$8.0-6.0=2.0\,\mathrm N$，正好等于$m_1a$。

$8.0\,\mathrm N$里有$6.0\,\mathrm N$传给了木块 2，因为它重，要用更大的力才能跟上。改推重的那块，两块之间的力只有$m_1a=2.0\,\mathrm N$。

## 常见误区

- 「甲对乙的:term[力]{id="physics.newtonian-mechanics.force"}和乙对甲的力大小相等、方向相反，所以互相抵消。」它们作用在两个不同的物体上（例 2）。
- 「物体运动要靠力来维持。」不受作用的物体保持静止或匀速直线运动。车会慢慢停下，是因为受到了阻碍。
- 「力越大，:term[速度]{id="physics.newtonian-mechanics.velocity"}越大。」力决定的是:term[加速度]{id="physics.newtonian-mechanics.acceleration"}，例 1 里力为零的时刻速度反而最大。
