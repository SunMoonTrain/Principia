---
id: physics.analytical-mechanics.charged-particle-lagrangian
title: |
  电磁场中带电粒子的拉格朗日量
goal: |
  会写出带电粒子在电磁场中的拉格朗日量，并由它推出洛伦兹力。
prerequisites: [physics.analytical-mechanics.hamiltons-equations, physics.electromagnetism.gauge-potentials]
minutes: 40
summary: |
  $L=\frac12mv^2-q\varphi+q\vb{v}\cdot\vb{A}$给出洛伦兹力；正则动量是$m\vb{v}+q\vb{A}$。
status: reviewed
---

## 这一节要回答的问题

电子射进匀强磁场，在垂直于磁场的平面里绕着圈子转。磁场处处一样，把整个实验往东挪一米，什么也不会变。

[广义动量与循环坐标](lesson:physics.analytical-mechanics.cyclic-coordinates)讲过，坐标挪一挪，:term[拉格朗日量]{id="physics.analytical-mechanics.lagrangian"}（Lagrangian）没有变化，对应的动量就守恒。照这样想，电子沿东西方向的动量该守恒。可是它在转圈，动量一直在变。

那么守恒的到底是什么？要回答它，得先写出拉格朗日量。以前的拉格朗日量都是$T-V$。磁场的力和速度有关，写不成任何势能的负梯度（gradient），它该放在哪里？

## 讲解

### 拉格朗日量与洛伦兹力

带电粒子受的力是洛伦兹力（Lorentz force）$q(\vb{E}+\vb{v}\times\vb{B})$。电磁场用[电磁势](lesson:physics.electromagnetism.gauge-potentials#def-em-potentials)（electromagnetic potentials）表示：

$$
\vb{E}=-\nabla\varphi-\partial_t\vb{A},\qquad \vb{B}=\nabla\times\vb{A} .
$$

$\varphi$是标势（scalar potential），$\vb{A}$是矢势（vector potential）。下面的定理说，在:term[拉格朗日量]{id="physics.analytical-mechanics.lagrangian"}里加上速度的一次项$q\dot{\vb{r}}\cdot\vb{A}$，正好产生磁力。

::anchor{id="thm-charged-lagrangian"}
定理：质量$m$、电荷$q$的粒子在电磁场中运动，速率远小于光速，$\varphi$、$\vb{A}$有连续的偏导数。取拉格朗日量$L=\frac12m|\dot{\vb{r}}|^2-q\varphi(\vb{r},t)+q\dot{\vb{r}}\cdot\vb{A}(\vb{r},t)$，则以直角坐标（Cartesian coordinates）为:term[广义坐标]{id="physics.analytical-mechanics.generalized-coordinates"}（generalized coordinates）的:term[拉格朗日方程]{id="physics.analytical-mechanics.lagrange-equations"}（Lagrange's equations），就是$m\ddot{\vb{r}}=q(\vb{E}+\dot{\vb{r}}\times\vb{B})$。

读法：前两项和以前一样，动能减去电势能。磁场的作用全在第三项里，它看粒子往哪边走、走多快。

:::proof
**证明**：记${\vb{r}=(x_1,x_2,x_3)}$，${\partial_j=\frac{\partial}{\partial x_j}}$。先看${\frac{\partial L}{\partial\dot x_j}=m\dot x_j+qA_j}$。沿运动对时间求导时，$\vb{A}$有两条途径变化，一条是$t$，一条是$\vb{r}(t)$。所以

$$
\dv{}{t}\frac{\partial L}{\partial\dot x_j}=m\ddot x_j+q\,\partial_tA_j+q\sum_k\dot x_k\,\partial_kA_j .
$$

再看对坐标的偏导数：

$$
\frac{\partial L}{\partial x_j}=-q\,\partial_j\varphi+q\sum_k\dot x_k\,\partial_jA_k .
$$

拉格朗日方程说两者相等，移项得

$$
m\ddot x_j=q\bigl(-\partial_j\varphi-\partial_tA_j\bigr)+q\sum_k\dot x_k\bigl(\partial_jA_k-\partial_kA_j\bigr).
$$

第一个括号是$E_j$。第二项用分量公式

$$
\bigl[\vb{v}\times(\nabla\times\vb{A})\bigr]_j=\sum_kv_k(\partial_jA_k-\partial_kA_j) ,
$$

$\vb{v}$在这里看作常矢量。所以第二项是$q(\dot{\vb{r}}\times\vb{B})_j$。
:::

::anchor{id="def-generalized-potential"}
若:term[广义力]{id="physics.analytical-mechanics.generalized-force"}（generalized force）能写成$Q_j=-\frac{\partial U}{\partial q_j}+\frac{\dd}{\dd t}\frac{\partial U}{\partial\dot q_j}$，函数$U(q,\dot q,t)$叫作:term[广义势]{id="physics.analytical-mechanics.generalized-potential"}（generalized potential）。这时$L=T-U$的拉格朗日方程就是系统的运动方程。带电粒子的广义势是$U=q\varphi-q\dot{\vb{r}}\cdot\vb{A}$。

读法：势能只看在哪里。广义势还看怎样动，力也就能跟着速度变。

$L$为什么能写成$T-U$？把$Q_j$代进运动方程

$$
\dv{}{t}\frac{\partial T}{\partial\dot q_j}-\frac{\partial T}{\partial q_j}=Q_j ,
$$

把含$U$的两项移到左边，它就是$T-U$的拉格朗日方程。

为什么这样定义：$U$只依赖位置时，第二项为零，$U$就是势能，回到保守力（conservative force）。允许$U$依赖速度，才能容纳洛伦兹力这样和速度有关的力。

边界情况：不是随便一个和速度有关的力，都一定有广义势。摩擦力有没有，第 8 题来试。

### 正则动量与哈密顿量

::anchor{id="thm-charged-hamiltonian"}
定理：带电粒子对直角坐标的:term[广义动量]{id="physics.analytical-mechanics.generalized-momentum"}（generalized momentum）是$\vb{p}=m\dot{\vb{r}}+q\vb{A}$，通常叫作正则动量（canonical momentum）。:term[哈密顿量]{id="physics.analytical-mechanics.hamiltonian"}（Hamiltonian）是$H(\vb{r},\vb{p},t)=\frac{|\vb{p}-q\vb{A}|^2}{2m}+q\varphi$，它的值等于$\frac12m|\dot{\vb{r}}|^2+q\varphi$。

:::proof
**证明**：$\vb{p}$由${\vb{p}=\frac{\partial L}{\partial\dot{\vb{r}}}}$直接算出。再算

$$
\begin{aligned}
H=\vb{p}\cdot\dot{\vb{r}}-L&=(m\dot{\vb{r}}+q\vb{A})\cdot\dot{\vb{r}}-\frac12m|\dot{\vb{r}}|^2+q\varphi-q\dot{\vb{r}}\cdot\vb{A}\\
&=\frac12m|\dot{\vb{r}}|^2+q\varphi .
\end{aligned}
$$

最后用${\dot{\vb{r}}=\frac{\vb{p}-q\vb{A}}{m}}$，把它换成$\vb{r}$、$\vb{p}$的函数。
:::

读法：磁场让动量多出一份$q\vb{A}$，却没有让能量多出什么。磁力总和速度垂直，不做功。

势能不含速度时，$H$常常[就是动能加势能](lesson:physics.analytical-mechanics.energy-function#thm-energy-function-mechanical-energy)。这里的:term[广义势]{id="physics.analytical-mechanics.generalized-potential"}含速度，$H$就不是$T+U$。$U$里速度的一次项，在上面的计算里正好消掉。

$\varphi$和$\vb{A}$都不显含时间时，$H$也不显含时间，[所以守恒](lesson:physics.analytical-mechanics.hamiltons-equations#thm-hamiltonian-conservation)。

能量的式子里看不见$\vb{A}$。可是写成$\vb{p}$的函数时，它藏在$\vb{p}-q\vb{A}$里。所以:term[哈密顿正则方程]{id="physics.analytical-mechanics.hamiltons-equations"}（Hamilton's canonical equations）给出的，仍是完整的洛伦兹力（第 5 题）。

::anchor{id="def-minimal-coupling"}
$m\dot{\vb{r}}=\vb{p}-q\vb{A}$叫作机械动量（mechanical momentum）。从自由粒子（free particle）的$\frac{|\vb{p}|^2}{2m}$出发，把$\vb{p}$换成$\vb{p}-q\vb{A}$、再加上$q\varphi$，就得到带电粒子的$H$，这种引入电磁场的办法叫作最小耦合（minimal coupling）。

读法：机械动量说粒子跑得多快。正则动量是和坐标配对的那个动量，里面多算了一份场的贡献。

为什么这样定义：电磁场只从两处进来，一处把正则动量换成机械动量，一处是势能$q\varphi$。不另加别的项，这是最简单的办法。量子力学（quantum mechanics）里，也这样把电磁场放进:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}（Schrödinger equation）。

边界情况：粒子本身还有磁矩（magnetic moment）时，磁矩和磁场的相互作用要另加一项，不包含在最小耦合里。

### 规范变换

电磁势不唯一。任取函数$\chi(\vb{r},t)$，二阶偏导数连续，作[规范变换](lesson:physics.electromagnetism.gauge-potentials#thm-gauge-general)（gauge transformation）

$$
\varphi'=\varphi-\partial_t\chi,\qquad \vb{A}'=\vb{A}+\nabla\chi ,
$$

$\vb{E}$和$\vb{B}$都不变。:term[拉格朗日量]{id="physics.analytical-mechanics.lagrangian"}变成

$$
L'=L+q\bigl(\partial_t\chi+\dot{\vb{r}}\cdot\nabla\chi\bigr)=L+q\dv{\chi}{t} ,
$$

多了一个对时间的全导数（total derivative）。

::anchor{id="thm-total-derivative"}
定理：设$F(q,t)$有连续的二阶偏导数（partial derivative），$L'=L+\frac{\dd F}{\dd t}$和$L$给出同样的:term[拉格朗日方程]{id="physics.analytical-mechanics.lagrange-equations"}。

读法：拉格朗日量可以加上一笔全导数，运动察觉不到。

:::proof
**证明**：只要看多出来的那一项，对方程有没有贡献。它是

$$
\dv{F}{t}=\sum_k\frac{\partial F}{\partial q_k}\dot q_k+\frac{\partial F}{\partial t} .
$$

它对$\dot q_j$的偏导数是$\frac{\partial F}{\partial q_j}$。沿运动再对时间求导，得

$$
\dv{}{t}\frac{\partial F}{\partial q_j}=\sum_k\frac{\partial^2F}{\partial q_k\partial q_j}\dot q_k+\frac{\partial^2F}{\partial t\partial q_j} .
$$

它对$q_j$的偏导数是

$$
\sum_k\frac{\partial^2F}{\partial q_j\partial q_k}\dot q_k+\frac{\partial^2F}{\partial q_j\partial t} .
$$

混合偏导数相等，两者相减为零，拉格朗日方程没有变。
:::

所以规范变换不改变运动，这和$\vb{E}$、$\vb{B}$不变相符。

有些量却会变。正则动量变成${\vb{p}'=\vb{p}+q\nabla\chi}$，它依赖规范。机械动量$m\dot{\vb{r}}$才和规范无关。$H$的值也可能变，因为里面有$\varphi$。

哪个坐标是:term[循环坐标]{id="physics.analytical-mechanics.cyclic-coordinate"}（cyclic coordinate），也看规范怎么选，例 2 就是这样。

## 几何图像

![正电荷在交叉的电场和磁场里的三条轨迹，都从原点出发。电场沿 y 轴正方向，磁场垂直纸面向外。蓝线是摆线，一拱接一拱，尖点落在 x 轴上。绿线是沿 x 轴的直线。第三条带着小圈，一边打圈一边向右](crossed-fields.svg)

电场沿$+y$，磁场垂直纸面向外，单位取${\frac{qB}{m}=1}$、${\frac EB=1}$。三条轨迹都从原点出发，初速沿$x$轴。它们平均起来都以$\frac EB$沿$+x$漂移（drift），见例 1，不同的只是叠加在漂移上的回旋（gyration）：

- 从静止出发，走的是摆线（cycloid），速度在尖点处为零。
- 初速恰好等于漂移速度，电力和磁力抵消，走直线。
- 初速和漂移速度大小相等、方向相反，轨迹打圈。

:::anim{component="phase-portrait"}
system: { vx: "w*vy", vy: "w*(u - vx)" }
range: { vx: [-2, 3], vy: [-2.5, 2.5] }
dt: 0.01
initial:
  - [0, 0]
  - [1, 0]
sliders:
  - name: u
    min: 0
    max: 1.5
    step: 0.05
    default: 1
    label: |
      漂移速度${E/B=u}$
  - name: w
    min: 0.5
    max: 2
    step: 0.1
    default: 1
    label: |
      回旋角频率$qB/m=w$
:::

这是速度平面上的相图（phase portrait），横轴是$v_x$，纵轴是$v_y$。速度绕点$(E/B,0)$顺时针转圈，角频率（angular frequency）是$\frac{qB}{m}$。

拖动$u$，圆心跟着移动。粒子的速度，就是漂移速度加上一个匀速转动的部分。改变$w$，只改变转得快慢，圈的大小不变。

## 例题

### 例 1　交叉的电场和磁场

匀强电场${\vb{E}=E\uv{y}}$和匀强磁场${\vb{B}=B\uv{z}}$互相垂直。质量$m$、电荷${q>0}$的粒子从原点由静止出发，速率始终远小于光速。用:term[拉格朗日量]{id="physics.analytical-mechanics.lagrangian"}求它的运动。

**为什么想到这么做**：这个运动，[磁场与洛伦兹力](lesson:physics.electromagnetism.lorentz-force)第 5 题换一个参考系求过。这里换一条路，选一组电磁势，让某个坐标不出现在拉格朗日量里。取

$$
\varphi=-Ey,\qquad \vb{A}=(-By,0,0) .
$$

核对一下，${-\nabla\varphi=E\uv{y}}$，${\nabla\times\vb{A}=B\uv{z}}$。这样$x$只以$\dot x$的形式出现。

**推导**：拉格朗日量是

$$
L=\frac12m(\dot x^2+\dot y^2+\dot z^2)+qEy-qB\dot xy .
$$

$x$是:term[循环坐标]{id="physics.analytical-mechanics.cyclic-coordinate"}，所以${p_x=m\dot x-qBy}$守恒。起初${\dot x=0}$、${y=0}$，所以${p_x=0}$。记${\omega_c=\frac{qB}{m}}$，得${\dot x=\omega_cy}$。

$y$的:term[拉格朗日方程]{id="physics.analytical-mechanics.lagrange-equations"}是${m\ddot y=qE-qB\dot x}$。把$\dot x$代进去，

$$
\ddot y=\omega_c\frac EB-\omega_c^2y .
$$

满足${y(0)=\dot y(0)=0}$的解是

$$
y=\frac{E}{B\omega_c}\bigl(1-\cos\omega_ct\bigr),\qquad x=\frac EB\Bigl(t-\frac{\sin\omega_ct}{\omega_c}\Bigr).
$$

$z$方向不受力，${\dot z=0}$。

粒子沿摆线运动。平均起来，它不往电场的方向走，而是以$\frac EB$的速度沿$\vb{E}\times\vb{B}$的方向横着漂。这个速度和$q$、$m$都无关。

用$p_x$守恒，三个方程里有一个不用解，直接就有了$\dot x$。

### 例 2　两种规范下的循环坐标

匀强磁场${\vb{B}=B\uv{z}}$可以取矢势${\vb{A}_1=(-By,0,0)}$，也可以取对称的${\vb{A}_2=\frac B2(-y,x,0)}$，标势都取零。分别找出一个守恒的正则动量分量，并说明它们为什么不同。

**为什么想到这么做**：哪个坐标是:term[循环坐标]{id="physics.analytical-mechanics.cyclic-coordinate"}，取决于:term[拉格朗日量]{id="physics.analytical-mechanics.lagrangian"}里出现哪些坐标，而拉格朗日量和规范有关。$\vb{A}_2$绕$z$轴转动对称，适合用柱坐标（cylindrical coordinates）$(\rho,\theta,z)$。

**推导**：用$\vb{A}_1$，

$$
L=\frac12m|\dot{\vb{r}}|^2-qB\dot xy .
$$

$x$是循环坐标，${p_x=m\dot x-qBy}$守恒。

用$\vb{A}_2$，它就是$\frac B2\rho\,\uv{\theta}$，所以${\dot{\vb{r}}\cdot\vb{A}_2=\frac B2\rho^2\dot\theta}$，

$$
L=\frac12m(\dot\rho^2+\rho^2\dot\theta^2+\dot z^2)+\frac{qB}{2}\rho^2\dot\theta .
$$

$\theta$是循环坐标，${p_\theta=m\rho^2\dot\theta+\frac{qB}{2}\rho^2}$守恒。

两个矢势只差一个规范变换：

$$
\vb{A}_2-\vb{A}_1=\frac B2(y,x,0)=\nabla\Bigl(\frac B2xy\Bigr) .
$$

所以运动完全一样。$m\dot x-qBy$和$m\rho^2\dot\theta+\frac{qB}2\rho^2$，作为位置和速度的函数，其实都守恒。规范只决定哪一个恰好是某个循环坐标的正则动量。$p_\theta$的几何意义，见第 6 题。

现在回答开头的问题。取$x$轴朝东。沿东西方向挪一挪，用$\vb{A}_1$写的拉格朗日量的确不变。守恒的却不是$m\dot x$，而是正则动量$m\dot x-qBy$。

电子转圈时，$m\dot x$在变，$y$也在变，两份变化正好抵消。以前没有磁场，两种动量是一回事，才看不出差别。

## 常见误区

- 「磁力不做功，所以:term[拉格朗日量]{id="physics.analytical-mechanics.lagrangian"}里用不着$\vb{A}$。」磁力和速度有关，要由$q\dot{\vb{r}}\cdot\vb{A}$产生。不做功体现在能量$\frac12m|\dot{\vb{r}}|^2+q\varphi$里没有$\vb{A}$。
- 「正则动量就是$m\vb{v}$。」正则动量是$m\vb{v}+q\vb{A}$，它依赖规范。:term[循环坐标]{id="physics.analytical-mechanics.cyclic-coordinate"}对应的守恒量，量子力学里的:term[动量算符]{id="physics.quantum-mechanics.momentum-operator"}（momentum operator），说的都是它。
- 「电磁势的选法会改变粒子的运动。」规范变换只给拉格朗日量加上$q\frac{\dd\chi}{\dd t}$，运动方程不变。
- 「带电粒子的能量是$T+U$，也就是$\frac12m|\dot{\vb{r}}|^2+q\varphi-q\dot{\vb{r}}\cdot\vb{A}$。」能量是${H=\vb{p}\cdot\dot{\vb{r}}-L=\frac12m|\dot{\vb{r}}|^2+q\varphi}$。:term[广义势]{id="physics.analytical-mechanics.generalized-potential"}里速度的一次项不进入能量。
