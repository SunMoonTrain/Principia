---
id: physics.analytical-mechanics.hamiltons-principle
title: |
  哈密顿原理
goal: |
  会把拉格朗日方程看成作用量取极值时的欧拉-拉格朗日方程。
prerequisites: [physics.analytical-mechanics.lagrange-equations, math.calculus-of-variations.several-functions, physics.oscillations-waves.simple-harmonic-motion]
minutes: 47
summary: |
  真实运动让作用量$S=\int L\,\dd t$取驻值，驻值条件就是拉格朗日方程。
status: reviewed
---

## 这一节要回答的问题

把一个半公斤的球竖直往上抛，2 秒后在原来的高度接住。空气阻力不计。

这 2 秒里，可以设想各种走法。球可以匀速升到某个高度，再匀速落回来。它甚至可以一直待在原处。真实的球只走其中一条：先减速上升，再加速下落。

能不能给每一种走法算一个数，光比这些数，不解运动方程，就把真实的那条认出来？

## 讲解

### 作用量

:term[拉格朗日方程]{id="physics.analytical-mechanics.lagrange-equations"}（Lagrange's equations）说的是每一时刻：知道此刻的位置和速度，就知道此刻的加速度。现在换个角度，把整段运动一次看完。

先看最简单的例子。冰球在光滑的冰面上沿直线滑，水平方向不受力，做匀速运动。设它${t=0}$时从原点出发，用时间$T$滑到${x=d}$。真实的运动就是${x=\frac dTt}$。

起点、终点和用的时间都不变，换一种先慢后快的走法${x=\frac d{T^2}t^2}$。对两种走法各算一次$\int_0^T\frac12m\dot x^2\,\dd t$：

- 匀速走，得$\frac{md^2}{2T}$。
- 先慢后快，得$\int_0^T\frac12m\bigl(\frac{2dt}{T^2}\bigr)^2\dd t=\frac{2md^2}{3T}$。

匀速的那个更小。看起来，真实的走法让这个积分最小。

::anchor{id="def-action"}
系统在:term[位形空间]{id="physics.analytical-mechanics.configuration-space"}（configuration space）里沿路径$q(t)$从$t_1$走到$t_2$，:term[拉格朗日量]{id="physics.analytical-mechanics.lagrangian"}（Lagrangian）沿这条路径的积分$S[q]=\int_{t_1}^{t_2}L\bigl(q(t),\dot q(t),t\bigr)\,\dd t$叫作这条路径的:term[作用量]{id="physics.analytical-mechanics.action"}（action）。

读法：给每条路径打一个分。分数不看某一时刻，要从头加到尾。

为什么这样定义：$L$只描述某一时刻，$S$把整条路径汇总成一个数。它的自变量是整条路径，所以它是泛函（functional）。它的量纲是能量乘时间。

边界情况：$S$还依赖路径的端点和起止时间。匀速滑的冰球，路程越短、时间越长，作用量就越小，这样比大小没有意义。所以只在端点和起止时间都相同的路径之间比，也就是说，${q(t_1)=q^{(1)}}$和${q(t_2)=q^{(2)}}$都固定。

### 哈密顿原理

设:term[约束]{id="physics.analytical-mechanics.constraint"}（constraint）都是:term[完整约束]{id="physics.analytical-mechanics.holonomic-constraint"}（holonomic constraint），而且是:term[理想约束]{id="physics.analytical-mechanics.ideal-constraint"}（ideal constraint）。再设:term[主动力]{id="physics.analytical-mechanics.applied-force"}（applied force）都是保守力（conservative force）。:term[拉格朗日方程]{id="physics.analytical-mechanics.lagrange-equations"}就是在这些条件下推出来的。

::anchor{id="def-hamiltons-principle"}
:term[哈密顿原理]{id="physics.analytical-mechanics.hamiltons-principle"}（Hamilton's principle）：受完整的理想约束、主动力都是保守力的系统，在$t_1$时刻处于位形$q^{(1)}$、$t_2$时刻处于位形$q^{(2)}$。在两端这样固定的所有路径里，真实运动让:term[作用量]{id="physics.analytical-mechanics.action"}取驻值：对任何有连续导数、在两端为零的$\eta(t)$，$\dv{}{\varepsilon}S[q+\varepsilon\eta]\big|_{\varepsilon=0}=0$，记作$\delta S=0$。

读法：把真实路径朝任何一个方向稍稍推一点，作用量几乎不变。推的幅度是$\varepsilon$，作用量的变化是比$\varepsilon$高阶的小量。

为什么只说驻值：一元函数在最低点处导数为零，导数为零的点却不一定是最低点。这里也一样，能保证的只是导数为零。

::anchor{id="thm-stationary-lagrange"}
定理：设$L$有连续的二阶偏导数，路径$q(t)$有连续的二阶导数。那么，$\delta S=0$对每个有连续导数、两端为零的$\eta$成立，当且仅当$q(t)$满足拉格朗日方程$\dv{}{t}\frac{\partial L}{\partial\dot q_j}-\frac{\partial L}{\partial q_j}=0$，$j=1,\dots,n$。

:::proof
**证明**：$q$和$\eta$各有$n$个分量。在积分号下对$\varepsilon$求导：

$$
\dv{}{\varepsilon}S[q+\varepsilon\eta]\Big|_{\varepsilon=0}=\int_{t_1}^{t_2}\sum_j\Bigl(\frac{\partial L}{\partial q_j}\eta_j+\frac{\partial L}{\partial\dot q_j}\dot\eta_j\Bigr)\dd t .
$$

第二项分部积分（integration by parts）：

$$
\int_{t_1}^{t_2}\frac{\partial L}{\partial\dot q_j}\dot\eta_j\,\dd t=\Bigl[\frac{\partial L}{\partial\dot q_j}\eta_j\Bigr]_{t_1}^{t_2}-\int_{t_1}^{t_2}\Bigl(\dv{}{t}\frac{\partial L}{\partial\dot q_j}\Bigr)\eta_j\,\dd t .
$$

$\eta_j$在两端为零，方括号就是零。于是

$$
\delta S=-\int_{t_1}^{t_2}\sum_j\Bigl(\dv{}{t}\frac{\partial L}{\partial\dot q_j}-\frac{\partial L}{\partial q_j}\Bigr)\eta_j\,\dd t .
$$

如果$q(t)$满足拉格朗日方程，被积函数处处为零，${\delta S=0}$。

反过来，设对每个这样的$\eta$都有${\delta S=0}$。取只有第$j$个分量不为零的$\eta$，和式就只剩一项。

圆括号里是连续函数。由[变分法基本引理](lesson:math.calculus-of-variations.euler-lagrange#thm-fundamental-lemma)（fundamental lemma of the calculus of variations），它恒为零。这对每个$j$都成立，所以$n$个方程都满足。
:::

读法：「整段路径的作用量取驻值」和「每一时刻都满足运动方程」，说的是同一件事。

真实运动满足拉格朗日方程，所以哈密顿原理成立。反过来，从哈密顿原理出发，也能推出拉格朗日方程。它们正是[欧拉-拉格朗日方程组](lesson:math.calculus-of-variations.several-functions#thm-el-system)（Euler–Lagrange equations）：$L$是被积函数，$q_1,\dots,q_n$是未知函数，时间是自变量。

边界情况有两种：

- 端点也跟着变动时，方括号里的端点项一般不是零。这时就连真实运动，$\delta S$一般也不是零。
- 最后一步要求$\eta_1,\dots,\eta_n$能各自随意取，所以$q_j$必须是彼此独立的:term[广义坐标]{id="physics.analytical-mechanics.generalized-coordinates"}（generalized coordinates）。

多留了坐标、保留约束${f(q,t)=0}$时，只能在满足约束的路径之间比较，$\eta$就不能各自随意取了。这时每个约束要配一个未知的乘子（multiplier），由乘子给出:term[约束力]{id="physics.analytical-mechanics.constraint-force"}（constraint force）。做法见[拉格朗日乘子与约束力](lesson:physics.analytical-mechanics.constraint-forces)。

### 驻值，不一定是极小

:term[哈密顿原理]{id="physics.analytical-mechanics.hamiltons-principle"}常被叫作「最小:term[作用量]{id="physics.analytical-mechanics.action"}原理」（principle of least action）。可是真实路径只保证是驻值。

以谐振子（harmonic oscillator）${L=\frac12m\dot x^2-\frac12m\omega^2x^2}$为例。$L$是二次式，所以对真实路径$x$和两端为零的变动$\eta$，展开是精确的：

$$
S[x+\varepsilon\eta]=S[x]+\varepsilon\,\delta S+\varepsilon^2\int_{t_1}^{t_2}\Bigl(\frac12m\dot\eta^2-\frac12m\omega^2\eta^2\Bigr)\dd t ,
$$

其中${\delta S=0}$。记${T=t_2-t_1}$，取${\eta=\sin\frac{\pi(t-t_1)}{T}}$，最后的积分等于

$$
\frac{mT}{4}\Bigl(\frac{\pi^2}{T^2}-\omega^2\Bigr) .
$$

它的正负看时间间隔$T$有多长：

- ${T<\frac{\pi}{\omega}}$时，它是正的。沿这个$\eta$变动，作用量变大。
- ${T>\frac{\pi}{\omega}}$时，它是负的。变动后的路径作用量更小，真实路径就不是极小了。

它也不是极大。$\eta$来回扭得足够密时，$\dot\eta^2$那一项占上风，作用量照样变大。

时间间隔足够短时，和附近的路径比，真实路径确实是极小。这要用:term[第二变分]{id="math.calculus-of-variations.second-variation"}（second variation）来证，这里不展开。

### 哈密顿原理的好处

第一，它和坐标怎么选无关。:term[作用量]{id="physics.analytical-mechanics.action"}是对整条路径定义的。换一组:term[广义坐标]{id="physics.analytical-mechanics.generalized-coordinates"}，同一条路径的$S$不变。所以由它推出的方程，在任何一组广义坐标里都是:term[拉格朗日方程]{id="physics.analytical-mechanics.lagrange-equations"}的形式。

第二，它说清了:term[拉格朗日量]{id="physics.analytical-mechanics.lagrangian"}为什么不是唯一的。给$L$加上$F(q,t)$对时间的全导数，作用量只多出$F(q^{(2)},t_2)-F(q^{(1)},t_1)$。端点固定时，这是常数，驻值条件不变（例 2）。

第三，它把力学和别的领域连在一起。光走的是时间取驻值的路径，这是:term[费马原理]{id="physics.optics.fermat-principle"}（Fermat's principle）。电磁场、相对论和量子力学，也都能从作用量出发。

## 几何图像

![两端固定的路径。横轴是时间 t，纵轴是广义坐标 q。实线是从 A 到 B 的真实路径，两条虚线是变动后的路径，在 A、B 两点和实线重合，中间一条偏上，一条偏下](varied-paths.svg)

横轴是时间，纵轴是:term[广义坐标]{id="physics.analytical-mechanics.generalized-coordinates"}。实线是真实路径，两条虚线是变动后的路径${q+\varepsilon\eta}$。它们在两端$A$、$B$和真实路径重合，中间偏开$\varepsilon\eta(t)$。

:term[哈密顿原理]{id="physics.analytical-mechanics.hamiltons-principle"}说：偏开的幅度$\varepsilon$很小时，:term[作用量]{id="physics.analytical-mechanics.action"}的变化比$\varepsilon$高阶。

:::anim{component="function-plot"}
range: { x: [-1, 1], y: [-1.2, 2] }
functions:
  - expr: "(T/4)*((pi/T)^2 - 1)*x^2"
    label: |
      谐振子$\omega=1$
  - expr: "(T/4)*(pi/T)^2*x^2"
    label: |
      自由质点$\omega=0$
sliders:
  - name: T
    min: 0.5
    max: 6
    step: 0.05
    default: 2
    label: |
      时间间隔$T$
:::

横轴是$\varepsilon$，纵轴是${S[x+\varepsilon\eta]-S[x]}$。这里取${m=1}$，$\eta$和讲解里的一样，是半个正弦波。

两条曲线在${\varepsilon=0}$处都是平的，这就是驻值。拖动时间间隔$T$：

- 自由质点的抛物线总是开口向上，真实路径是极小。
- 谐振子的抛物线，在$T$超过半个周期时翻转向下。只看这个方向，真实路径变成了极大。

## 例题

### 例 1　竖直上抛：在一族路径里找作用量的驻点

质量$m$的小球从地面（${y=0}$）竖直抛出，经过时间$T$落回地面，从抛出的时刻开始计时。考虑一族路径${y_c(t)=c\,t(T-t)}$，每个常数$c$给出一条。哪一条的:term[作用量]{id="physics.analytical-mechanics.action"}取驻值？

**为什么想到这么做**：这一族路径都满足两端的条件。$S$变成了参数$c$的普通函数，「取驻值」就是${\frac{\dd S}{\dd c}=0}$。如果得到的那一条正好是真实运动，就亲眼看到了:term[哈密顿原理]{id="physics.analytical-mechanics.hamiltons-principle"}在起作用。

**推导**：${L=\frac12m\dot y^2-mgy}$，${\dot y_c=c(T-2t)}$。逐项积分：

$$
\int_0^T\frac12mc^2(T-2t)^2\,\dd t=\frac{mc^2T^3}{6},\qquad \int_0^Tmgc\,t(T-t)\,\dd t=\frac{mgcT^3}{6}.
$$

所以${S(c)=\frac{mT^3}{6}\bigl(c^2-gc\bigr)}$。令导数为零：

$$
\frac{\dd S}{\dd c}=\frac{mT^3}{6}(2c-g)=0,\qquad c=\frac{g}{2} .
$$

这一条是${y=\frac{g}{2}t(T-t)}$，速度是$\frac{g}{2}(T-2t)$，加速度是$-g$。它正是竖直上抛的真实运动。这里的驻值还是最小值，${S_{\min}=-\frac{mg^2T^3}{24}}$。

现在回答开头的问题。要算的那个数就是作用量。取${m=0.50\,\mathrm{kg}}$、${T=2.0\,\mathrm{s}}$、${g=9.8\,\mathrm{m/s^2}}$，比三种走法：

- 一直待在原处，动能、势能都是零，${S=0}$。
- 用 1 秒匀速升到$4.9\,\mathrm{m}$，再用 1 秒匀速落回来，$S$约是$-12\,\mathrm{J\cdot s}$。
- 真实的走法，最高也到$4.9\,\mathrm{m}$，$S$约是$-16\,\mathrm{J\cdot s}$。

真实的走法最小。别的走法也都比不过它。重力势能是$y$的一次式，所以把真实路径变动$\eta$，作用量恰好多出$\int_0^T\frac12m\dot\eta^2\,\dd t$。只要路径真的变了，这就是正数。

升得高，势能大，能让$S$变小。可是升得太高，就得跑得很快，动能又让$S$变大。真实的走法正好取得平衡。

### 例 2　加上全导数，方程不变

设$F(q,t)$的二阶偏导数连续。证明：${L'=L+\dv{}{t}F(q,t)}$和$L$给出同样的运动方程。

再用竖直方向的自由落体验证，取${L=\frac12m\dot y^2-mgy}$和${L'=\frac12m\dot y^2+mgt\dot y}$。

**为什么想到这么做**：直接对$L'$写:term[拉格朗日方程]{id="physics.analytical-mechanics.lagrange-equations"}要算很多项。用:term[作用量]{id="physics.analytical-mechanics.action"}就简单了：全导数的积分只剩端点的值，而端点是固定的。

**推导**：对任何一条参与比较的路径，

$$
S'[q]=S[q]+\int_{t_1}^{t_2}\dv{F}{t}\,\dd t=S[q]+F\bigl(q^{(2)},t_2\bigr)-F\bigl(q^{(1)},t_1\bigr) .
$$

端点固定，所以后两项对每条路径都一样。$S'$和$S$就在同一条路径上取驻值，给出同样的运动方程。

再验证。两者之差是

$$
L'-L=mgy+mgt\dot y=\dv{}{t}(mgty) ,
$$

确实是全导数。对$L'$写方程，要用的偏导数是${\frac{\partial L'}{\partial\dot y}=m\dot y+mgt}$和${\frac{\partial L'}{\partial y}=0}$，所以

$$
\dv{}{t}(m\dot y+mgt)=0,\qquad m\ddot y=-mg .
$$

这和由$L$得到的一样。两个:term[拉格朗日量]{id="physics.analytical-mechanics.lagrangian"}看起来很不一样，$L'$里甚至没有势能项，说的却是同一种运动。

## 常见误区

- 「真实运动让:term[作用量]{id="physics.analytical-mechanics.action"}最小。」只保证是驻值。谐振子的时间间隔超过半个周期时，附近就有作用量更小的路径。
- 「变动后的路径，两端的速度也要和真实路径一样。」固定的只是两端的位置。$\eta$在两端为零，$\dot\eta$却可以不为零。图里的两条虚线，一离开$A$，斜率就和实线不同。
- 「变动后的路径，也是系统会走的运动。」它们只是拿来比较的曲线，一般不满足运动方程。例 1 那一族里，只有${c=\frac g2}$的那条是真的。
- 「作用量里的被积函数可以用能量$T+V$。」用$T+V$得到的方程里，势能给出的力反了号。除非$V$处处一样，不然就是错的，要用${L=T-V}$。
