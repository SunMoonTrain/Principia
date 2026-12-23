---
id: physics.newtonian-mechanics.central-forces
title: |
  有心力与有效势
goal: |
  会用角动量守恒把有心力问题化成一维的有效势问题，并判断轨道的类型。
prerequisites: [physics.newtonian-mechanics.gravitational-potential, physics.newtonian-mechanics.angular-momentum, physics.newtonian-mechanics.energy-diagrams, math.calculus.polar-area]
minutes: 45
summary: |
  角动量守恒把径向运动化成有效势$U+\frac{L^2}{2mr^2}$里的一维运动。
status: reviewed
---

## 这一节要回答的问题

一颗彗星从远处朝太阳落过来。离太阳越近，太阳拉得越狠。可是它多半不会掉进太阳，而是在太阳身边急转一个弯，又飞远了。越近:term[引力]{id="physics.newtonian-mechanics.gravitation"}（gravitation）越强，是什么拦住了它？

转过弯以后，有的彗星几十年后还会回来，有的再也不回来。不解出整条轨道，只知道:term[机械能]{id="physics.newtonian-mechanics.mechanical-energy"}（mechanical energy）和:term[角动量]{id="physics.newtonian-mechanics.angular-momentum"}（angular momentum），能不能判断它会不会回来？能不能算出它离太阳最近、最远各是多少？

## 讲解

### 极坐标里的速度

彗星只受太阳的引力，引力总指向太阳，是:term[有心力]{id="physics.newtonian-mechanics.central-force"}（central force）。质点只受有心力时，:term[角动量守恒]{id="physics.newtonian-mechanics.conservation-of-angular-momentum"}（conservation of angular momentum），见[力矩与角动量](lesson:physics.newtonian-mechanics.angular-momentum#thm-conservation)。

所以${\vb L\ne\vb 0}$时，质点始终在过力心$O$、垂直于$\vb L$的平面里运动。${\vb L=\vb 0}$时，它沿过$O$的直线运动，任取一个含这条直线的平面就行。

在这个平面里，以$O$为极点取极坐标（polar coordinates）$(r,\varphi)$。它和直角坐标的关系是${x=r\cos\varphi}$，${y=r\sin\varphi}$。

::anchor{id="thm-polar-velocity"}
定理：质点在平面里运动，${r>0}$。记${v_r=\dv rt}$，${\omega=\dv\varphi t}$，则质点的:term[速率]{id="physics.newtonian-mechanics.speed"}（speed）满足${v^2=v_r^2+r^2\omega^2}$，它对$O$的:term[角动量]{id="physics.newtonian-mechanics.angular-momentum"}的大小是${L=mr^2|\omega|}$。

读法：:term[速度]{id="physics.newtonian-mechanics.velocity"}（velocity）分成两份。$v_r$沿着半径，管离力心的远近。$r\omega$垂直于半径，管绕着力心转。

两份互相垂直，所以平方相加。角动量只来自绕着转的那一份。

:::proof
**证明思路**：对$x$、$y$求导，用乘积法则（product rule）和链式法则（chain rule）：

$$
\dv xt=v_r\cos\varphi-r\omega\sin\varphi,\qquad \dv yt=v_r\sin\varphi+r\omega\cos\varphi .
$$

平方相加，交叉项消掉，就是${v^2=v_r^2+r^2\omega^2}$。角动量$\vb r\times m\vb v$垂直于运动的平面，它在这个方向上的分量是

$$
m\Bigl(x\dv yt-y\dv xt\Bigr)=mr^2\omega .
$$
:::

$\omega$就是位置矢量转动的:term[角速度]{id="physics.newtonian-mechanics.angular-velocity"}（angular velocity）。只受有心力时$L$不变，所以只要${L\ne0}$，离力心越近，就转得越快。

位置矢量扫过面积的快慢${\frac12r^2|\omega|=\frac L{2m}}$也不变。它和极坐标下的面积公式$\frac12\int r^2\,\dd\varphi$正好对上。

### 有效势

下面设质点只受一个:term[有心力]{id="physics.newtonian-mechanics.central-force"}，力的大小和指向只由$r$决定，太阳的引力就是这样。由[引力势能与逃逸速度](lesson:physics.newtonian-mechanics.gravitational-potential#thm-radial-work)里的定理，它是:term[保守力]{id="physics.newtonian-mechanics.conservative-force"}（conservative force）。:term[势能]{id="physics.newtonian-mechanics.potential-energy"}（potential energy）$U(r)$只和$r$有关，:term[机械能]{id="physics.newtonian-mechanics.mechanical-energy"}$E$不变。

由${L=mr^2|\omega|}$，得${\omega^2=\frac{L^2}{m^2r^4}}$。代进机械能，

$$
E=\frac12mv_r^2+\frac{L^2}{2mr^2}+U(r) .
$$

$\varphi$和$\omega$都不见了，只剩下$r$怎样变。

::anchor{id="def-effective-potential"}
:term[质量]{id="physics.newtonian-mechanics.mass"}（mass）为$m$的质点只受有心力，力的大小和指向只由它到力心的距离$r$决定，势能是$U(r)$，角动量的大小是$L$。这时${U_{\text{eff}}(r)=U(r)+\frac{L^2}{2mr^2}}$叫作:term[有效势]{id="physics.newtonian-mechanics.effective-potential"}（effective potential）。于是${E=\frac12mv_r^2+U_{\text{eff}}(r)}$，$r$的变化就像质量为$m$的质点在势能$U_{\text{eff}}$里做一维运动。

读法：把绕着转的那份:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}（kinetic energy）也记在势能的账上。剩下的，就只有靠近和离开。

为什么这样定义：平面里的运动本来有$r$、$\varphi$两个量在变，守恒的角动量消掉了后一个。[势能曲线与平衡](lesson:physics.newtonian-mechanics.energy-diagrams)里看一维运动的办法，就全都用得上了。$r$只能取${U_{\text{eff}}(r)\le E}$的值。

多出来的$\frac{L^2}{2mr^2}$，就是垂直于半径的那份动能$\frac12m(r\omega)^2$。因为$L$不变，它才写得成$r$的函数。

拦住彗星的就是它。${r\to0}$时，这一项急剧增大，像一堵墙。太阳引力的势能按$\frac1r$往下降，墙按$\frac1{r^2}$往上升，到了近处，总是墙升得更快。

换成动能来说。彗星越靠近太阳，绕着转的速度就得越大。近到某个地方，全部动能都用在转圈上，再也分不出一点用来靠近。它就不再靠近，转而离开。

一般地说，只要${L\ne0}$，靠近力心时$U$又比$\frac1{r^2}$降得慢，质点就到不了力心。

边界情况：${L=0}$时没有这堵墙，质点沿过力心的直线运动，可以一直落到力心。

::anchor{id="def-apsides"}
$r$的:term[转折点]{id="physics.newtonian-mechanics.turning-point"}（turning point）满足${U_{\text{eff}}(r)=E}$、${U_{\text{eff}}'(r)\ne0}$，那里${v_r=0}$。轨道上$r$最小的转折点叫作:term[近心点]{id="physics.newtonian-mechanics.pericenter"}（pericenter），$r$最大的叫作:term[远心点]{id="physics.newtonian-mechanics.apocenter"}（apocenter）。绕太阳的天体的近心点、远心点叫近日点、远日点，绕地球的叫近地点、远地点。

读法：在近心点，质点由靠近变成离开。在远心点，由离开变成靠近。

为什么这样定义：离力心最近、最远的地方，定出了轨道占多大的范围。彗星在近日点跑得最快，通常也在那附近最亮。

边界情况有两种：

- ${L\ne0}$时，在近心点、远心点只是${v_r=0}$。质点的:term[速率]{id="physics.newtonian-mechanics.speed"}是$\frac L{mr}$，不是零，:term[速度]{id="physics.newtonian-mechanics.velocity"}和位置矢量垂直。
- 圆轨道上$r$处处相同，谈不上近心点、远心点。这时${U_{\text{eff}}'(r)=0}$，$r$停在平衡位置上，那里不是转折点。

### 轨道的类型

::anchor{id="thm-orbit-types"}
定理：质点只受指向力心、大小为$\frac k{r^2}$（${k>0}$）的:term[力]{id="physics.newtonian-mechanics.force"}（force），:term[势能]{id="physics.newtonian-mechanics.potential-energy"}${U=-\frac kr}$，:term[角动量]{id="physics.newtonian-mechanics.angular-momentum"}${L\ne0}$，则:term[有效势]{id="physics.newtonian-mechanics.effective-potential"}在${r_0=\frac{L^2}{mk}}$处最小，最小值是$-\frac{mk^2}{2L^2}$。$E$等于这个最小值时，$r$保持$r_0$，轨道是圆。$E$比它大、又小于零时，$r$在:term[近心点]{id="physics.newtonian-mechanics.pericenter"}和:term[远心点]{id="physics.newtonian-mechanics.apocenter"}之间来回变化，轨道有界。${E\ge0}$时只有近心点，$r$能增大到无穷，质点一去不回。

读法：:term[机械能]{id="physics.newtonian-mechanics.mechanical-energy"}是负的，质点被力心拴住，跑不掉。机械能是零或正的，它只来一次。

:::proof
**证明思路**：求导，

$$
U_{\text{eff}}'(r)=\frac k{r^2}-\frac{L^2}{mr^3}=\frac k{r^3}(r-r_0) .
$$

${r<r_0}$时它为负，${r>r_0}$时为正。所以$U_{\text{eff}}$先减后增，在$r_0$处最小。

再看两头。${r\to0^+}$时，$U_{\text{eff}}$趋于$+\infty$。${r>\frac{r_0}2}$时${U_{\text{eff}}<0}$，$r$趋于无穷时，它从下面趋于 0。

在图上画高度为$E$的水平线。$E$高于最低点、又小于零时，它和曲线交于两点。${E\ge0}$时，只在左边交于一点。
:::

所以彗星会不会回来，只看$E$的正负。在一处量出它的:term[速率]{id="physics.newtonian-mechanics.speed"}和到太阳的距离，就能算出来，不用等它绕完一圈。

圆轨道稳不稳？${U_{\text{eff}}''(r_0)=\frac k{r_0^3}>0}$。由[势能曲线与平衡](lesson:physics.newtonian-mechanics.energy-diagrams#thm-stability)里的定理，$r_0$是$r$的:term[稳定平衡]{id="physics.newtonian-mechanics.stable-equilibrium"}（stable equilibrium）位置。圆轨道受到小扰动，$r$只在$r_0$附近来回变化，所以圆轨道是稳定的。

拿:term[万有引力]{id="physics.newtonian-mechanics.gravitation"}核对一下。这时${k=GMm}$，圆轨道上${L=mr_0v}$。代进$r_0$的式子，得${v=\sqrt{\frac{GM}{r_0}}}$，有效势的最小值化成$-\frac{GMm}{2r_0}$。以前算出来的圆轨道速率和机械能，正是这两个。

有界的轨道是什么形状，要解出$r$和$\varphi$的关系，见[开普勒定律与轨道方程](lesson:physics.newtonian-mechanics.kepler-orbits)。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 6], y: [-1.6, 1.0] }
functions:
  - expr: "-1/x"
    label: |
      势能$U=-\frac kr$
  - expr: "-1/x + L^2/(2*x^2)"
    label: |
      有效势$U_{\text{eff}}$
  - expr: "s"
    label: |
      机械能$E$
points:
  - { x: "L^2/(1 + sqrt(1 + 2*s*L^2))", y: "s" }
  - { x: "(1 + sqrt(1 + 2*s*L^2))/(-2*s)", y: "s" }
sliders:
  - name: L
    min: 0.6
    max: 1.6
    step: 0.05
    default: 1
    label: |
      角动量$L$
  - name: s
    min: -1.5
    max: 0.5
    step: 0.01
    default: -0.3
    label: |
      机械能$E$
:::

单位取成${m=k=1}$，横轴是$r$，图上写作$x$。蓝线是${U=-\frac kr}$，橙线是:term[有效势]{id="physics.newtonian-mechanics.effective-potential"}，绿线是:term[机械能]{id="physics.newtonian-mechanics.mechanical-energy"}$E$。圆点是绿线和橙线的交点。

拖动$E$：

- $E$低于橙线的最低点时，两条线不相交，这样的运动不存在。
- $E$等于最低点时，两个圆点合成一个，轨道是圆。
- $E$在最低点和 0 之间时，左边的圆点是:term[近心点]{id="physics.newtonian-mechanics.pericenter"}，右边的是:term[远心点]{id="physics.newtonian-mechanics.apocenter"}，$r$在它们之间来回变化。$E$很接近 0 时，远心点太远，跑到图的右边外面去了，但它还在。
- $E$到了 0 或更高，只剩近心点，质点一去不回。

再拖动$L$，看靠近力心的墙和橙线的最低点怎样移动。

## 例题

### 例 1　由速率判断轨道的类型

卫星在离地心$7.0\times10^6\,\mathrm m$处，:term[速度]{id="physics.newtonian-mechanics.velocity"}垂直于半径。:term[速率]{id="physics.newtonian-mechanics.speed"}分别是$7.0\,\mathrm{km/s}$、$9.0\,\mathrm{km/s}$、$11.0\,\mathrm{km/s}$时，轨道各是什么类型？这一点是:term[近地点]{id="physics.newtonian-mechanics.pericenter"}还是:term[远地点]{id="physics.newtonian-mechanics.apocenter"}？

地球的:term[质量]{id="physics.newtonian-mechanics.mass"}取$5.97\times10^{24}\,\mathrm{kg}$，:term[引力常量]{id="physics.newtonian-mechanics.gravitational-constant"}（gravitational constant）取$6.67\times10^{-11}\,\mathrm{N\,m^2/kg^2}$。

**为什么想到这么做**：速度垂直于半径，这一点${v_r=0}$。只要不是圆轨道，它就是$r$的:term[转折点]{id="physics.newtonian-mechanics.turning-point"}。:term[机械能]{id="physics.newtonian-mechanics.mechanical-energy"}的正负决定轨道有没有界。这一点在:term[有效势]{id="physics.newtonian-mechanics.effective-potential"}最低点$r_0$的哪一侧，决定它是近地点还是远地点。

**推导**：${GM\approx3.98\times10^{14}\,\mathrm{m^3/s^2}}$。在这个高度上，先算两个分界的速率：

$$
\sqrt{\frac{GM}r}\approx7.54\,\mathrm{km/s},\qquad \sqrt{\frac{2GM}r}\approx10.7\,\mathrm{km/s} .
$$

前一个是圆轨道的速率，后一个刚好能逃到无穷远。再由${L=mrv}$、${k=GMm}$，

$$
r_0=\frac{L^2}{GMm^2}=r\Bigl(\frac v{7.54\,\mathrm{km/s}}\Bigr)^2 .
$$

三种速率逐个判断：

- $7.0\,\mathrm{km/s}$：${E<0}$，轨道有界。${r_0<r}$，这一点在最低点右侧，是远地点。卫星接着会向地球靠近。
- $9.0\,\mathrm{km/s}$：${E<0}$，轨道有界。${r_0>r}$，这一点在最低点左侧，是近地点。
- $11.0\,\mathrm{km/s}$：${E>0}$，这一点是近地点，卫星一去不回。

同一个地方、同一个方向，速率差了几千米每秒，结局就完全不同。比圆轨道慢的往里落，比它快的往外走，再快就回不来了。

### 例 2　远地点在哪里

例 1 中:term[速率]{id="physics.newtonian-mechanics.speed"}为$9.0\,\mathrm{km/s}$的卫星，:term[远地点]{id="physics.newtonian-mechanics.apocenter"}离地心多远？在那里速率多大？

**为什么想到这么做**：:term[近地点]{id="physics.newtonian-mechanics.pericenter"}、远地点都满足${U_{\text{eff}}(r)=E}$，这是$r$的二次方程。已经知道一个根，用根与系数的关系就能求另一个。再由:term[角动量守恒]{id="physics.newtonian-mechanics.conservation-of-angular-momentum"}求速率。

**推导**：先算每千克的:term[机械能]{id="physics.newtonian-mechanics.mechanical-energy"}：

$$
\frac Em=\frac12v^2-\frac{GM}r\approx(4.05-5.69)\times10^7\,\mathrm{J/kg}=-1.64\times10^7\,\mathrm{J/kg} .
$$

记${k=GMm}$。把${U_{\text{eff}}(r)=E}$两边乘$r^2$，得${Er^2+kr-\frac{L^2}{2m}=0}$。两根之和是

$$
r_{\text{近}}+r_{\text{远}}=-\frac kE=\frac{GM}{-E/m}\approx2.43\times10^7\,\mathrm m .
$$

所以远地点离地心约${2.43\times10^7\,\mathrm m-7.0\times10^6\,\mathrm m\approx1.73\times10^7\,\mathrm m}$。

在这两点，:term[速度]{id="physics.newtonian-mechanics.velocity"}都垂直于半径，角动量守恒就是${r_{\text{近}}v_{\text{近}}=r_{\text{远}}v_{\text{远}}}$。远地点的速率是

$$
v_{\text{远}}\approx\frac{7.0\times10^6}{1.73\times10^7}\times9.0\,\mathrm{km/s}\approx3.64\,\mathrm{km/s} .
$$

远地点的距离约是近地点的 2.5 倍，速率就只剩那里的四成。

$k$给定时，两根之和只和$E$有关，求轨道的大小时还会用到。

用同样的办法看例 1 里$7.0\,\mathrm{km/s}$的卫星。它的近地点离地心只有约$5.3\times10^6\,\mathrm m$，比地球的半径$6.37\times10^6\,\mathrm m$还小。所以它还没走到近地点，就撞上地面了。算式里把地球当作了质点，用的时候要记得地球有大小。

## 常见误区

- 「质点在:term[近心点]{id="physics.newtonian-mechanics.pericenter"}、:term[远心点]{id="physics.newtonian-mechanics.apocenter"}停了一下，:term[速度]{id="physics.newtonian-mechanics.velocity"}为零。」只有${v_r=0}$。:term[角动量]{id="physics.newtonian-mechanics.angular-momentum"}不是零时，它还在绕着力心转，速度垂直于半径。
- 「:term[机械能]{id="physics.newtonian-mechanics.mechanical-energy"}是负的，轨道就是圆。」${E<0}$只说明轨道有界。$E$等于:term[有效势]{id="physics.newtonian-mechanics.effective-potential"}的最小值时才是圆，比它大时，$r$就来回变化。
- 「有效势里的$\frac{L^2}{2mr^2}$是另一种:term[力]{id="physics.newtonian-mechanics.force"}的:term[势能]{id="physics.newtonian-mechanics.potential-energy"}。」它是垂直于半径的那份:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}，只是写成了$r$的函数。在:term[惯性系]{id="physics.newtonian-mechanics.inertial-frame"}（inertial frame）里，并没有一个把质点往外推的力。
