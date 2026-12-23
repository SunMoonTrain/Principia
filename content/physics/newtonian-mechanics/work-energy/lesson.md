---
id: physics.newtonian-mechanics.work-energy
title: |
  功与动能定理
goal: |
  会计算变力做的功，并用动能定理求速度。
prerequisites: [physics.newtonian-mechanics.common-forces, math.calculus.fundamental-theorem, math.linear-algebra.dot-product]
minutes: 35
summary: |
  合力做的功等于动能$\frac12mv^2$的改变，合力的功率等于动能的变化率。
status: reviewed
---

## 这一节要回答的问题

提着一桶水，沿水平的路匀速走一百米，手又酸又累。可照物理学的算法，手对水桶一点:term[功]{id="physics.newtonian-mechanics.work"}（work）也没有做。功到底在量什么？

压缩的弹簧把木块弹出去。弹簧越来越松，推木块的:term[力]{id="physics.newtonian-mechanics.force"}（force）一路在变小。这样的力，又怎么算它让木块得到多大的:term[速度]{id="physics.newtonian-mechanics.velocity"}（velocity）？

## 讲解

### 功

在光滑的地面上，把静止的箱子推动。顺着地面推，:term[力]{id="physics.newtonian-mechanics.force"}全用来让箱子变快。斜着往下推，有一部分力只是把箱子压向地面。同样大的力推同样远，斜着推的箱子慢一些。

::anchor{id="def-work"}
大小、方向都不变的力$\vb F$作用在沿直线运动的质点上，质点的:term[位移]{id="physics.newtonian-mechanics.displacement"}（displacement）是$\Delta\vb r$，点积（dot product）$W=\vb F\cdot\Delta\vb r=F|\Delta\vb r|\cos\theta$叫作这个力做的:term[功]{id="physics.newtonian-mechanics.work"}，$\theta$是力和位移的夹角。功的单位是焦耳，$1\,\mathrm J=1\,\mathrm{N\cdot m}$。

读法：功是力沿着位移的那一份，乘上位移的大小。

为什么这样定义：沿位移的分力$F\cos\theta$让质点变快或变慢，垂直于位移的分力不会，理由见后面的定理。所以功只算沿位移的那一份。

开头的水桶就是这样。匀速走时，手对水桶的力竖直向上，位移是水平的，两者垂直，功是零。手会累，是因为肌肉绷着就要不停地消耗养料。那是身体里的事，水桶没有因此变快。

边界情况：${\theta>90^\circ}$时功是负的。竖直上抛的物体上升时，:term[重力]{id="physics.newtonian-mechanics.weight"}（weight）朝下，位移朝上，重力做负功。

### 功率与变力的功

::anchor{id="def-power"}
:term[力]{id="physics.newtonian-mechanics.force"}$\vb F$作用在:term[速度]{id="physics.newtonian-mechanics.velocity"}为$\vb v$的质点上，$P=\vb F\cdot\vb v$叫作这个力的:term[功率]{id="physics.newtonian-mechanics.power"}（power），单位是瓦特，$1\,\mathrm W=1\,\mathrm{J/s}$。

读法：功率是做功的快慢，每秒做多少焦耳。

为什么这样定义：在很短的时间$\Delta t$里，力近似不变，质点的:term[位移]{id="physics.newtonian-mechanics.displacement"}约为$\vb v\Delta t$。做的:term[功]{id="physics.newtonian-mechanics.work"}约为$\vb F\cdot\vb v\Delta t$，除以$\Delta t$就是$P$。

边界情况：力和速度的夹角大于$90^\circ$时，功率是负的。要是质点只受这一个力，它就在变慢。用手接住飞来的球时，手对球的力就是这样。

::anchor{id="def-work-general"}
力和速度都随时间变化、质点沿曲线运动时，力从$t_1$到$t_2$做的功规定为功率对时间的积分：$W=\int_{t_1}^{t_2}\vb F\cdot\vb v\,\dd t$。

读法：把每一小段时间里做的功，一点一点加起来。

为什么这样规定：把这段时间分成许多小段，每一小段里的功近似是$\vb F\cdot\vb v\Delta t$。加起来，再越分越细，就是这个积分。力不变、质点沿直线运动时，${\int\vb v\,\dd t=\Delta\vb r}$，又回到上面的$\vb F\cdot\Delta\vb r$。

有一种情形最常用：质点沿$x$轴运动，力$F(x)$连续，只随位置变化。这时

$$
W=\int_{x_1}^{x_2}F(x)\,\dd x .
$$

${x_1<x_2}$时，它就是$F$随$x$变化的曲线下面的面积，在轴下方的部分算负的。

质点中途折返，这个式子也成立。设${G'=F}$。由链式法则（chain rule），$G\bigl(x(t)\bigr)$对$t$的导数是$F\bigl(x(t)\bigr)v(t)$，正好是功率。再由牛顿-莱布尼茨公式（Newton-Leibniz formula），功就是${G(x_2)-G(x_1)}$，只看起点和终点。

### 动能定理

先看最简单的情形。不变的:term[合力]{id="physics.newtonian-mechanics.net-force"}（net force）$F$推着质点沿直线运动，:term[加速度]{id="physics.newtonian-mechanics.acceleration"}（acceleration）是${a=\frac Fm}$。:term[匀变速直线运动]{id="physics.newtonian-mechanics.uniformly-accelerated-motion"}（uniformly accelerated motion）里有[${v^2-v_0^2=2a\Delta x}$](lesson:physics.newtonian-mechanics.kinematics-1d#def-uniform)，两边乘$\frac m2$，就得到

$$
F\Delta x=\frac12mv^2-\frac12mv_0^2 .
$$

左边是合力做的:term[功]{id="physics.newtonian-mechanics.work"}，右边是$\frac12mv^2$的改变。这个量值得起一个名字。

::anchor{id="def-kinetic-energy"}
:term[质量]{id="physics.newtonian-mechanics.mass"}（mass）为$m$、:term[速率]{id="physics.newtonian-mechanics.speed"}（speed）为$v$的质点，$K=\frac12mv^2$叫作它的:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}（kinetic energy）。

读法：物体越重、跑得越快，动能越大。速率变为两倍，动能就变为四倍。

为什么这样定义：合力做的功恰好等于它的改变。下面证明，:term[力]{id="physics.newtonian-mechanics.force"}在变、路在拐弯时，也是这样。

边界情况：动能是标量，不管方向。以原来的速率弹回的球，:term[速度]{id="physics.newtonian-mechanics.velocity"}反了向，动能却没有变。

::anchor{id="thm-work-energy"}
定理（:term[动能定理]{id="physics.newtonian-mechanics.work-energy-theorem"}，work-energy theorem）：在:term[惯性系]{id="physics.newtonian-mechanics.inertial-frame"}（inertial frame）里，质点的动能的变化率等于合力的:term[功率]{id="physics.newtonian-mechanics.power"}，$\dv Kt=\vb F\cdot\vb v$。所以合力在一段时间里做的功等于动能的改变，$W=K_2-K_1$。

:::proof
**证明思路**：${v^2=v_x^2+v_y^2+v_z^2}$，逐个分量求导，

$$
\dv{(v^2)}t=2\Bigl(v_x\dv{v_x}t+v_y\dv{v_y}t+v_z\dv{v_z}t\Bigr)=2\vb v\cdot\vb a .
$$

由:term[牛顿第二定律]{id="physics.newtonian-mechanics.newtons-second-law"}（Newton's second law），

$$
\dv Kt=m\vb v\cdot\vb a=\vb F\cdot\vb v .
$$

把它从$t_1$到$t_2$积分。由牛顿-莱布尼茨公式，左边是${K_2-K_1}$，右边就是合力做的功。合力突然变化时，分成几段，每一段用一次。
:::

读法：合力做了多少功，动能就增加多少。要是这个功是负的，动能就减少。

垂直于速度的力，和$\vb v$的点积是零，不改变动能，最多改变运动的方向。

边界情况：定理说的是一个质点。压缩的弹簧弹开两辆小车，外面没有谁做功，两车的动能却都增加了。几个物体合在一起时，它们互相做的功也要算上。

## 几何图像

![两幅图说明功的算法。左图：水平地面上的木块受一个斜向上的拉力 F，和水平方向成 θ 角；虚线把 F 分成沿地面的分量 F cos θ 和竖直的分量 F sin θ，三个箭头的长短按同一比例画。木块从左边的虚线位置移到右边，位移 Δr 沿地面向右，只有沿位移的分量 F cos θ 做功。右图：横轴是位置 x，纵轴是力 F，一条弯曲的 F(x) 曲线；从 x1 到 x2，曲线下面涂了颜色的面积就是变力做的功，面积里画了几个细长的矩形，表示把位移分成小段，每段的功近似是 F 乘 Δx](work.svg)

左图：只有:term[力]{id="physics.newtonian-mechanics.force"}沿:term[位移]{id="physics.newtonian-mechanics.displacement"}的分量$F\cos\theta$做:term[功]{id="physics.newtonian-mechanics.work"}。竖直的分量$F\sin\theta$和位移垂直，不做功。

右图：力随位置变化时，把位移分成许多小段。每段的功近似是$F(x_i)\Delta x$，也就是一个细长矩形的面积。加起来，越分越细，就是曲线下面的面积$\int_{x_1}^{x_2}F\,\dd x$。

弹簧的:term[弹力]{id="physics.newtonian-mechanics.elastic-force"}（elastic force）是$-kx$，画出来是直线，面积就是三角形（例 1）。

## 例题

### 例 1　弹簧把木块弹出

光滑水平面上，轻弹簧一端固定，另一端顶着静止的木块。弹簧的:term[劲度系数]{id="physics.newtonian-mechanics.spring-constant"}（spring constant）${k=200\,\mathrm{N/m}}$，被压缩了$0.10\,\mathrm m$，木块的:term[质量]{id="physics.newtonian-mechanics.mass"}是$0.50\,\mathrm{kg}$。放手后，木块离开弹簧时的:term[速率]{id="physics.newtonian-mechanics.speed"}多大？

**为什么想到这么做**：弹簧的:term[弹力]{id="physics.newtonian-mechanics.elastic-force"}随位置变化，用$\int F\,\dd x$算它做的:term[功]{id="physics.newtonian-mechanics.work"}，再由:term[动能定理]{id="physics.newtonian-mechanics.work-energy-theorem"}求速率。竖直方向的:term[重力]{id="physics.newtonian-mechanics.weight"}和:term[支持力]{id="physics.newtonian-mechanics.normal-force"}（normal force）都和运动方向垂直，不做功。

**推导**：取弹簧原长时木块的位置为原点，弹力是${F=-kx}$。木块从${x=-0.10\,\mathrm m}$运动到${x=0}$，在那里离开弹簧。弹力做的功是

$$
W=\int_{-0.10}^0(-kx)\,\dd x=\frac12\times200\times0.10^2\,\mathrm J=1.0\,\mathrm J .
$$

由动能定理，${\frac12\times0.50\,v^2=1.0}$，所以${v=2.0\,\mathrm{m/s}}$。

弹力随位置从$20\,\mathrm N$均匀地减到零，平均是$10\,\mathrm N$。推了$0.10\,\mathrm m$，正好是$1.0\,\mathrm J$。每一刻的:term[加速度]{id="physics.newtonian-mechanics.acceleration"}、一共花了多少时间，都不必知道。

### 例 2　拉短绳子，越转越快

[力矩与角动量](lesson:physics.newtonian-mechanics.angular-momentum)的例 2 里，光滑水平桌面上的小球绕小孔做圆周运动，有人在桌下慢慢拉绳。半径从$0.50\,\mathrm m$拉到$0.25\,\mathrm m$。:term[速率]{id="physics.newtonian-mechanics.speed"}从$2.0\,\mathrm{m/s}$增大到$4.0\,\mathrm{m/s}$。

小球的:term[质量]{id="physics.newtonian-mechanics.mass"}是$0.20\,\mathrm{kg}$，拉绳的人对小球做了多少:term[功]{id="physics.newtonian-mechanics.work"}？

**为什么想到这么做**：竖直方向的:term[重力]{id="physics.newtonian-mechanics.weight"}、:term[支持力]{id="physics.newtonian-mechanics.normal-force"}和:term[速度]{id="physics.newtonian-mechanics.velocity"}垂直，不做功，做功的只有绳子的:term[拉力]{id="physics.newtonian-mechanics.tension"}（tension）。拉力怎样随时间变化不容易写出来。用:term[动能定理]{id="physics.newtonian-mechanics.work-energy-theorem"}，只要知道始末的速率。

**推导**：

$$
W=\frac12\times0.20\times(4.0^2-2.0^2)\,\mathrm J=1.2\,\mathrm J .
$$

做:term[匀速圆周运动]{id="physics.newtonian-mechanics.uniform-circular-motion"}（uniform circular motion）时，拉力指向圆心，和速度垂直，不做功。这里为什么做了功？

因为半径在慢慢变短。小球的速度除了沿圆周的分量，还有一个很小的指向小孔的分量。拉力和这个分量同向，:term[功率]{id="physics.newtonian-mechanics.power"}就是正的。

正是这些功让小球越转越快。直接把拉力对半径积分来验证，见第 5 题。

## 常见误区

- 「:term[力]{id="physics.newtonian-mechanics.force"}越大，做的:term[功]{id="physics.newtonian-mechanics.work"}越多。」还要看:term[位移]{id="physics.newtonian-mechanics.displacement"}和夹角。使劲推一面墙，墙不动，位移是零，对墙做的功也是零。
- 「:term[功率]{id="physics.newtonian-mechanics.power"}大的机器做的功多。」功率是做功的快慢，做功的多少还要看做了多久。
- 「力做了负功，就是没有做功。」负功和正功一样实实在在，算总账时要减掉。不计空气，竖直上抛的物体上升时只受:term[重力]{id="physics.newtonian-mechanics.weight"}，正是重力的负功使它慢下来。
