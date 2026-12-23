---
id: physics.newtonian-mechanics.drag
title: |
  与速度有关的阻力
goal: |
  会求物体在线性阻力和平方阻力作用下的运动，并求出终端速度。
prerequisites: [physics.newtonian-mechanics.common-forces, math.ode.separable, math.calculus.hyperbolic-functions]
minutes: 30
summary: |
  阻力随速率增大，下落物体的速度趋于阻力等于重力时的终端速度。
status: reviewed
---

## 这一节要回答的问题

雨滴从两千米高的云里落下。如果只受:term[重力]{id="physics.newtonian-mechanics.weight"}（weight），落地时:term[速度]{id="physics.newtonian-mechanics.velocity"}（velocity）约有$200\,\mathrm{m/s}$，即$720\,\mathrm{km/h}$，是高铁的两倍。真是这样，下雨天谁也不敢出门。

实际上，大雨滴落地时只有约$9\,\mathrm{m/s}$。空气是怎样拦住它的？下落的物体为什么不会一直加速？

## 讲解

### 阻力

没有风的日子骑车，也觉得有风迎面吹来，骑得越快，风推得越猛。那是你自己冲进空气里，空气在把你往回推。

::anchor{id="def-drag"}
物体在空气、水这类流体（fluid）里运动时，流体对它有一个:term[力]{id="physics.newtonian-mechanics.force"}（force），方向和它相对流体的:term[速度]{id="physics.newtonian-mechanics.velocity"}相反，叫作:term[阻力]{id="physics.newtonian-mechanics.drag"}（drag）。设$v$是物体相对流体的:term[速率]{id="physics.newtonian-mechanics.speed"}（speed）。大小和$v$成正比的${F=bv}$，叫作:term[线性阻力]{id="physics.newtonian-mechanics.linear-drag"}（linear drag）。大小和$v^2$成正比的${F=cv^2}$，叫作:term[平方阻力]{id="physics.newtonian-mechanics.quadratic-drag"}（quadratic drag）。

读法：速率加倍，线性阻力也加倍，平方阻力却变成四倍。

为什么会有平方：物体快一倍，每秒撞上的空气就多一倍。每一份空气又被推得快一倍，合起来就是四倍。

两种各在什么时候用：

- 线性阻力：很小、很慢的物体在黏稠的流体里。例如在蜂蜜里下沉的小珠子。空气里的灰尘很小、很慢，也近似是这样。
- 平方阻力：大一些、快一些的物体在空气里。例如雨滴、棒球、跳伞的人。$c$和物体的横截面积、空气的密度有关。

边界情况：真实的阻力往往介于两者之间，两种模型只是两头的近似。物体相对流体不动时，阻力是零。有风的时候，$v$要用相对空气的速率。

### 终端速度

雨滴刚开始落时很慢，:term[阻力]{id="physics.newtonian-mechanics.drag"}小，几乎以$g$加速。越落越快，阻力也越来越大，慢慢赶上:term[重力]{id="physics.newtonian-mechanics.weight"}。

::anchor{id="def-terminal-velocity"}
只受重力和阻力而下落的物体，:term[速度]{id="physics.newtonian-mechanics.velocity"}为某一个值时，阻力正好和重力一样大，:term[合力]{id="physics.newtonian-mechanics.net-force"}（net force）为零。以这个速度下落的物体，就一直保持这个速度。它叫作:term[终端速度]{id="physics.newtonian-mechanics.terminal-velocity"}（terminal velocity），记作$v_T$。:term[线性阻力]{id="physics.newtonian-mechanics.linear-drag"}时${v_T=\frac{mg}b}$，:term[平方阻力]{id="physics.newtonian-mechanics.quadratic-drag"}时${v_T=\sqrt{\frac{mg}c}}$。

读法：阻力长到和重力一样大，就不再加速了，这时的速度就是终端速度。

为什么有用：由阻力等于$mg$就能算出来，不用解:term[运动方程]{id="physics.newtonian-mechanics.equation-of-motion"}（equation of motion）。从静止开始下落的物体，速度越来越接近$v_T$，不会超过它。

形状、大小都相同时，$b$、$c$也相同，重的物体终端速度大。所以在空气里，铁球比同样大的木球落得快。

边界情况：上面说的「不会超过」，是从静止出发的。要是一开始就比$v_T$还快，会怎样？见第 8 题。

### 线性阻力下的下落

::anchor{id="thm-linear-drag"}
定理：:term[质量]{id="physics.newtonian-mechanics.mass"}（mass）为$m$的物体从静止开始下落，只受:term[重力]{id="physics.newtonian-mechanics.weight"}和:term[线性阻力]{id="physics.newtonian-mechanics.linear-drag"}$bv$。它的:term[速度]{id="physics.newtonian-mechanics.velocity"}是${v(t)=v_T\bigl(1-e^{-t/\tau}\bigr)}$，其中${\tau=\frac mb=\frac{v_T}g}$叫作时间常数（time constant）。

:::proof
**证明思路**：取向下为正，:term[运动方程]{id="physics.newtonian-mechanics.equation-of-motion"}是

$$
m\dv vt=mg-bv,\qquad\text{即}\quad \dv vt=\frac1\tau(v_T-v) .
$$

这是可分离变量的方程（separable equation）。分离变量，再两边积分：

$$
\frac{1}{v_T-v}\dv vt=\frac1\tau,\qquad -\ln(v_T-v)=\frac t\tau+C .
$$

由${v(0)=0}$，定出${C=-\ln v_T}$，解出$v$就是定理里的式子。代回方程可以验证。
:::

读法：速度和$v_T$的差按指数衰减，每过一个$\tau$，缩小到原来的$\frac1e$。过了$3\tau$，速度就达到$v_T$的$95\%$。照这个式子，它永远只是越来越接近$v_T$。

$\tau$也有个直观的意思。没有:term[阻力]{id="physics.newtonian-mechanics.drag"}时，物体以$g$加速，从静止到$v_T$正好要$\frac{v_T}g$这么久。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 10], y: [0, 36] }
functions:
  - expr: "9.8*x"
    label: |
      没有阻力
  - expr: "(9.8/k)*(1 - exp(-k*x))"
    label: |
      线性阻力
  - expr: "(9.8/k)*tanh(k*x)"
    label: |
      平方阻力
  - expr: "9.8/k"
    label: |
      终端速度$v_T$
sliders:
  - name: k
    min: 0.3
    max: 1.2
    step: 0.05
    default: 0.5
    label: |
      阻力系数$k=\frac g{v_T}$（$\mathrm{s^{-1}}$）
:::

三个物体从静止开始下落，$g$取$9.8\,\mathrm{m/s^2}$。横轴是时间，单位是$\mathrm s$（图上写作$x$）。纵轴是:term[速度]{id="physics.newtonian-mechanics.velocity"}，单位是$\mathrm{m/s}$。

- 蓝线没有:term[阻力]{id="physics.newtonian-mechanics.drag"}，速度一直线性增大。
- 橙线受:term[线性阻力]{id="physics.newtonian-mechanics.linear-drag"}，绿线受:term[平方阻力]{id="physics.newtonian-mechanics.quadratic-drag"}。
- 紫色的水平线是这两者共同的:term[终端速度]{id="physics.newtonian-mechanics.terminal-velocity"}，${v_T=\frac gk}$。

开始时阻力很小，三条线几乎重合。以后有阻力的两条渐渐弯平，平方阻力的那条更早接近$v_T$。拖动$k$可以看到，阻力越大，终端速度越小，接近它也越快。

## 例题

### 例 1　雨滴的下落

雨滴受:term[平方阻力]{id="physics.newtonian-mechanics.quadratic-drag"}，:term[终端速度]{id="physics.newtonian-mechanics.terminal-velocity"}是$9.0\,\mathrm{m/s}$，从静止开始下落，$g$取$9.8\,\mathrm{m/s^2}$。写出:term[速度]{id="physics.newtonian-mechanics.velocity"}随时间的变化，并求它达到终端速度的$90\%$要多长时间。

**为什么想到这么做**：先列:term[运动方程]{id="physics.newtonian-mechanics.equation-of-motion"}。它和:term[线性阻力]{id="physics.newtonian-mechanics.linear-drag"}时一样，是可分离变量的方程，只是要用部分分式（partial fractions）积分。

**推导**：取向下为正，$m\dv vt=mg-cv^2$。用${v_T^2=\frac{mg}c}$换掉$c$，得

$$
\dv vt=g\Bigl(1-\frac{v^2}{v_T^2}\Bigr) .
$$

令${u=\frac v{v_T}}$，分离变量，再拆成部分分式：

$$
\frac1{1-u^2}\dv ut=\frac g{v_T},\qquad \frac1{1-u^2}=\frac12\Bigl(\frac1{1-u}+\frac1{1+u}\Bigr) .
$$

两边求原函数。${t=0}$时${u=0}$，所以常数是零：

$$
\frac12\ln\frac{1+u}{1-u}=\frac{gt}{v_T},\qquad\text{即}\quad v=v_T\tanh\frac{gt}{v_T} .
$$

达到$90\%$，就是${u=0.90}$：

$$
\frac{gt}{v_T}=\frac12\ln\frac{1.90}{0.10}=\frac12\ln19\approx1.47,\qquad t\approx1.47\times\frac{9.0}{9.8}\approx1.35\,\mathrm s .
$$

现在可以回答开头的问题。不到一秒半，雨滴就到了九成的终端速度，这段时间里最多落下十来米。剩下的将近两千米，它几乎是匀速走完的，:term[阻力]{id="physics.newtonian-mechanics.drag"}和:term[重力]{id="physics.newtonian-mechanics.weight"}差不多一样大。所以云再高一倍，雨滴落地时也还是约$9\,\mathrm{m/s}$。

### 例 2　小船靠惯性滑行

:term[质量]{id="physics.newtonian-mechanics.mass"}$200\,\mathrm{kg}$的小船开到$4.0\,\mathrm{m/s}$时关掉发动机，靠:term[惯性]{id="physics.newtonian-mechanics.inertia"}（inertia）在静水里滑行。水的:term[阻力]{id="physics.newtonian-mechanics.drag"}近似是$bv$，${b=50\,\mathrm{kg/s}}$。$10\,\mathrm s$后船速多大？船最多能滑出多远？

**为什么想到这么做**：水平方向只有:term[线性阻力]{id="physics.newtonian-mechanics.linear-drag"}，:term[运动方程]{id="physics.newtonian-mechanics.equation-of-motion"}是$m\dv vt=-bv$，可以分离变量。求出:term[速度]{id="physics.newtonian-mechanics.velocity"}以后，位置就是它的原函数。

**推导**：${\tau=\frac mb=4.0\,\mathrm s}$，速度按指数衰减：

$$
v=4.0\,e^{-t/4.0}\ \mathrm{m/s} .
$$

$10\,\mathrm s$后，$v=4.0\,e^{-2.5}\approx0.33\,\mathrm{m/s}$，不到原来的十分之一。

从关掉发动机的地方算起，位置$x$是速度的原函数。由${x(0)=0}$定出常数：

$$
x=-16\,e^{-t/4.0}+16=16\bigl(1-e^{-t/4.0}\bigr)\ \mathrm m .
$$

$10\,\mathrm s$时约是$14.7\,\mathrm m$。以后$x$越来越接近$16\,\mathrm m$，却到不了。

照这个模型，船永远停不下来，可是滑出的距离怎么也不超过${v_0\tau=16\,\mathrm m}$。一直在走，也可以走不远，因为它慢得足够快。

## 常见误区

- 「以:term[终端速度]{id="physics.newtonian-mechanics.terminal-velocity"}下落的物体不受:term[力]{id="physics.newtonian-mechanics.force"}。」它受:term[重力]{id="physics.newtonian-mechanics.weight"}和:term[阻力]{id="physics.newtonian-mechanics.drag"}，两者平衡，:term[合力]{id="physics.newtonian-mechanics.net-force"}为零。
- 「在空气里，轻的物体和重的物体落得一样快。」空气的影响可以忽略时才是这样。形状、大小相同的两个球，从高处落下，重的更快。
- 「有阻力时，下落的物体越落越慢。」从静止开始下落时，:term[速度]{id="physics.newtonian-mechanics.velocity"}一直在增大，越来越小的是:term[加速度]{id="physics.newtonian-mechanics.acceleration"}（acceleration）。
