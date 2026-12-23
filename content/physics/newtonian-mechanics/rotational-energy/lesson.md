---
id: physics.newtonian-mechanics.rotational-energy
title: |
  转动动能与平行轴定理
goal: |
  会用平行轴定理求转动惯量，并用能量方法分析转动。
prerequisites: [physics.newtonian-mechanics.fixed-axis-rotation, physics.newtonian-mechanics.potential-energy]
minutes: 38
summary: |
  转动动能是$\frac12I\omega^2$；平行轴定理$I=I_{\mathrm C}+Md^2$。
status: reviewed
---

## 这一节要回答的问题

一根 10 米高的旗杆从根部断了，绕着断口直直地倒下。另有一块石头，从旗杆顶那么高的地方自由落下。

算一算就会发现，杆顶砸到地面时，跑得比落地的石头还快。拉它们往下的都只是:term[重力]{id="physics.newtonian-mechanics.weight"}（weight）。杆顶凭什么更快？

## 讲解

### 转动动能

旗杆倒下时，靠近断口的地方慢，杆顶快。要算整根杆的:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}（kinetic energy），$\frac12mv^2$里的$v$该填哪一个？

::anchor{id="thm-rotational-ke"}
定理：:term[刚体]{id="physics.newtonian-mechanics.rigid-body"}（rigid body）:term[定轴转动]{id="physics.newtonian-mechanics.fixed-axis-rotation"}（rotation about a fixed axis）、:term[角速度]{id="physics.newtonian-mechanics.angular-velocity"}（angular velocity）为$\omega$时，总动能是$K=\frac12I\omega^2$，叫作:term[转动动能]{id="physics.newtonian-mechanics.rotational-kinetic-energy"}（rotational kinetic energy）。$I$是刚体对转轴的:term[转动惯量]{id="physics.newtonian-mechanics.moment-of-inertia"}（moment of inertia）。

读法：各点快慢不同，角速度却是同一个，所以一个式子就把所有的点都算进去了。

:::proof
**证明思路**：离转轴$d_i$的质点，:term[速率]{id="physics.newtonian-mechanics.speed"}（speed）是$d_i|\omega|$。把各质点的动能加起来：

$$
\sum_i\frac12m_id_i^2\omega^2=\frac12\Bigl(\sum_im_id_i^2\Bigr)\omega^2=\frac12I\omega^2 .
$$
:::

$\frac12I\omega^2$和$\frac12mv^2$一一对应，转动惯量又一次扮演了:term[质量]{id="physics.newtonian-mechanics.mass"}（mass）的角色。

飞轮整体哪里也没去，却存着能量。角速度一样时，转动惯量越大，存得越多，所以许多飞轮把质量集中在边缘。

边界情况：刚体一边转动，一边整体移动，例如[滚动](lesson:physics.newtonian-mechanics.rolling)的轮子。这时动能还要算上整体移动的那一份。

### 平行轴定理

均匀细杆长$l$，转轴垂直于杆。[算过](lesson:physics.newtonian-mechanics.fixed-axis-rotation#thm-rod-disc)它对过中点的轴的:term[转动惯量]{id="physics.newtonian-mechanics.moment-of-inertia"}是$\frac1{12}Ml^2$，对过一端的轴是$\frac13Ml^2$。两者相差$\frac14Ml^2$，正好是$M\Bigl(\frac l2\Bigr)^2$，$\frac l2$就是两条轴的距离。这不是巧合。

::anchor{id="thm-parallel-axis"}
定理（:term[平行轴定理]{id="physics.newtonian-mechanics.parallel-axis-theorem"}，parallel axis theorem）：:term[刚体]{id="physics.newtonian-mechanics.rigid-body"}对任一转轴的转动惯量$I$，等于它对过:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}（center of mass）、和这条轴平行的轴的转动惯量$I_{\mathrm C}$，加上总:term[质量]{id="physics.newtonian-mechanics.mass"}$M$乘两轴距离$d$的平方：$I=I_{\mathrm C}+Md^2$。

读法：转动惯量分成两份。一份好像全部质量都集中在质心，离转轴$d$。另一份是刚体绕自己的质心转的那一份。

:::proof
**证明思路**：两条轴都沿$z$方向。过质心的轴取作$z$轴，另一条轴过$(a,b)$，${a^2+b^2=d^2}$。第$i$个质点到另一条轴的距离的平方是

$$
(x_i-a)^2+(y_i-b)^2=(x_i^2+y_i^2)-2ax_i-2by_i+d^2 .
$$

乘$m_i$，再对各个质点相加：

$$
I=I_{\mathrm C}-2a\sum_im_ix_i-2b\sum_im_iy_i+Md^2 .
$$

质心在$z$轴上，由质心的定义，${\sum_im_ix_i=0}$，${\sum_im_iy_i=0}$。中间两项是零，即得。
:::

为什么有用：知道了$I_{\mathrm C}$，和它平行的轴就全都有了，不必重新积分。$Md^2$不会是负的，所以在一族平行的轴里，过质心的那一条转动惯量最小。

边界情况：

- 转轴可以不穿过刚体。圆环的质心在环中央的空处。过这一点、垂直于环面的轴碰不到圆环，定理照样成立。
- 定理里的两条轴，有一条过质心。两条都不过质心时会怎样，见第 7 题。

### 力矩的功

推门时，手的:term[力]{id="physics.newtonian-mechanics.force"}（force）沿着一段圆弧做:term[功]{id="physics.newtonian-mechanics.work"}（work）。换成:term[力矩]{id="physics.newtonian-mechanics.torque"}（torque）和转角来算，更省事。

::anchor{id="thm-rotational-work"}
定理：在:term[惯性系]{id="physics.newtonian-mechanics.inertial-frame"}（inertial frame）里，:term[刚体]{id="physics.newtonian-mechanics.rigid-body"}:term[定轴转动]{id="physics.newtonian-mechanics.fixed-axis-rotation"}，:term[内力]{id="physics.newtonian-mechanics.internal-force"}（internal force）都满足:term[牛顿第三定律]{id="physics.newtonian-mechanics.newtons-third-law"}（Newton's third law）。:term[外力]{id="physics.newtonian-mechanics.external-force"}（external force）$\vb F$的:term[功率]{id="physics.newtonian-mechanics.power"}（power）是$\tau_z\omega$，$\tau_z$是它对转轴上一点的力矩沿转轴的分量。转角从$\theta_1$变到$\theta_2$，它做的功是$W=\int_{\theta_1}^{\theta_2}\tau_z\,\dd\theta$。各个外力做功之和等于:term[转动动能]{id="physics.newtonian-mechanics.rotational-kinetic-energy"}的改变。

读法：力矩乘转过的角度，就是功，和力乘:term[位移]{id="physics.newtonian-mechanics.displacement"}（displacement）相对应。力矩顺着转动的方向时做正功，反着时做负功。

:::proof
**证明思路**：外力作用在离转轴$d$的点上，这一点沿圆的切线（tangent line）运动。取$\theta$增加的方向为正，它的:term[速度]{id="physics.newtonian-mechanics.velocity"}（velocity）是$d\omega$，力沿这个方向的分量记作$F_{\mathrm t}$。所以

$$
\vb F\cdot\vb v=F_{\mathrm t}\,d\,\omega=\tau_z\omega .
$$

对时间积分，${\omega\,\dd t=\dd\theta}$，就得到$W$。

再看内力。第$i$、$j$两个质点之间的一对内力等大反向，都在两点的连线上。它们的功率之和是${\vb f\cdot(\vb v_i-\vb v_j)}$，$\vb f$是质点$i$受的那一个。两点的距离不变，$|\vb r_i-\vb r_j|^2$对时间的导数是零，所以

$$
(\vb r_i-\vb r_j)\cdot(\vb v_i-\vb v_j)=0 .
$$

$\vb f$平行于$\vb r_i-\vb r_j$，这一对内力的功率之和就是零。

最后，对每个质点用:term[动能定理]{id="physics.newtonian-mechanics.work-energy-theorem"}（work-energy theorem），再加起来。内力的功两两抵消，外力做功之和就等于$\frac12I\omega^2$的改变。
:::

边界情况：

- 平行于转轴的力，作用线通过转轴的力，$\tau_z$都是零，不做功。光滑的转轴对刚体的力就是这样。
- 一对内力做功之和是零，单看其中一个却可以做功。一个做正功，另一个就做同样多的负功，能量从刚体的一处搬到另一处。

### 能量方法

:term[刚体]{id="physics.newtonian-mechanics.rigid-body"}各处高低不同，:term[重力势能]{id="physics.newtonian-mechanics.gravitational-potential-energy"}（gravitational potential energy）怎么算？第$i$个质点的高度记作$h_i$，加起来，由:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}的定义，

$$
\sum_im_igh_i=Mgh_{\mathrm C} ,
$$

$h_{\mathrm C}$是质心的高度。好像全部:term[质量]{id="physics.newtonian-mechanics.mass"}都集中在质心。

设转轴光滑，除了:term[重力]{id="physics.newtonian-mechanics.weight"}，别的:term[外力]{id="physics.newtonian-mechanics.external-force"}都不做:term[功]{id="physics.newtonian-mechanics.work"}。重力做的功等于重力势能的减少，又等于:term[转动动能]{id="physics.newtonian-mechanics.rotational-kinetic-energy"}的增加。所以

$$
\frac12I\omega^2+Mgh_{\mathrm C}
$$

保持不变。这就是:term[机械能守恒]{id="physics.newtonian-mechanics.conservation-of-mechanical-energy"}（conservation of mechanical energy）用在绕固定轴转动的刚体上。它只看始末两个状态，不用管中途转得多快。

边界情况：转轴有摩擦时，摩擦做负功，这个和就越来越小。

## 几何图像

![平行轴定理：一块形状不规则的薄板，质心 C 处有一条垂直于纸面的转轴，P 处有另一条和它平行的转轴，两轴相距 d。板上取一个质点，它到过 C 的轴的距离是 ri，到过 P 的轴的距离是 ri′](parallel-axis.svg)

两条转轴都垂直于纸面，相距$d$。

单看一个质点，$r_i'^2$可以比$r_i^2+d^2$大，也可以比它小。图上的质点和$P$分在$C$的两侧，就偏大。把各质点的$m_ir_i'^2$加起来，因为$C$是:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}，偏大的和偏小的正好抵消，只剩$I_{\mathrm C}+Md^2$。

## 例题

### 例 1　摆下的杆

长$l$、:term[质量]{id="physics.newtonian-mechanics.mass"}$M$的均匀细杆，一端装在光滑的水平转轴上，转轴垂直于杆。杆从水平位置由静止放开，空气的影响不计。

杆转到竖直位置时，:term[角速度]{id="physics.newtonian-mechanics.angular-velocity"}是多少？另一端的:term[速率]{id="physics.newtonian-mechanics.speed"}是多少？

**为什么想到这么做**：转轴光滑，只有:term[重力]{id="physics.newtonian-mechanics.weight"}做:term[功]{id="physics.newtonian-mechanics.work"}，:term[机械能守恒]{id="physics.newtonian-mechanics.conservation-of-mechanical-energy"}。:term[重力势能]{id="physics.newtonian-mechanics.gravitational-potential-energy"}减少多少，看:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}下降了多少。

**推导**：质心下降$\frac l2$，对一端的:term[转动惯量]{id="physics.newtonian-mechanics.moment-of-inertia"}是$\frac13Ml^2$，所以

$$
Mg\frac l2=\frac12\cdot\frac13Ml^2\omega^2,\qquad\omega=\sqrt{\frac{3g}l} .
$$

另一端的速率是${l\omega=\sqrt{3gl}}$。从$l$高处自由落下，速率只有$\sqrt{2gl}$。

再看开头的旗杆，把它看成均匀细杆，断口看成光滑的转轴。它从竖直倒到水平，开始时几乎不动，质心也下降$\frac l2$，算式一模一样。杆高 10 米，杆顶落地时约$17\,\mathrm{m/s}$，石头约$14\,\mathrm{m/s}$。

杆顶快，不是重力多给了它什么。靠近断口的各段，比从同样高处自由落下慢，放出的重力势能没有全变成自己的:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}。剩下的由杆里的:term[内力]{id="physics.newtonian-mechanics.internal-force"}搬到了杆顶那一头。整根杆合起来，动能正好等于放出的重力势能，一点也没有多。

### 例 2　用能量算滑轮和重物

:term[质量]{id="physics.newtonian-mechanics.mass"}$M$、半径$R$的均匀圆盘，装在过圆心、垂直于盘面的光滑水平固定轴上。盘边绕着:term[轻绳]{id="physics.newtonian-mechanics.light-string"}（light string），绳下挂着质量为$m$的重物，绳子不打滑。重物从静止开始下落$h$时，:term[速率]{id="physics.newtonian-mechanics.speed"}是多少？

**为什么想到这么做**：把圆盘、绳子和重物看成一个整体，逐个看哪些:term[力]{id="physics.newtonian-mechanics.force"}做:term[功]{id="physics.newtonian-mechanics.work"}：

- 转轴的力不做功。
- 轻绳不伸长，对重物做的负功和对圆盘做的正功相加为零。
- 只有:term[重力]{id="physics.newtonian-mechanics.weight"}做功。

所以:term[机械能守恒]{id="physics.newtonian-mechanics.conservation-of-mechanical-energy"}。绳子不打滑，${v=R\omega}$。

**推导**：重物减少的:term[重力势能]{id="physics.newtonian-mechanics.gravitational-potential-energy"}，变成重物和圆盘的:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}：

$$
mgh=\frac12mv^2+\frac12\cdot\frac12MR^2\cdot\frac{v^2}{R^2},\qquad v=\sqrt{\frac{2mgh}{m+\frac12M}} .
$$

和自由下落的$\sqrt{2gh}$比，重物好像多了$\frac12M$的质量，重力却没有多。一部分重力势能给了圆盘，成了它的:term[转动动能]{id="physics.newtonian-mechanics.rotational-kinetic-energy"}。

## 常见误区

- 「原地转动的物体没有移动，就没有:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}。」飞轮原地转动，轴上以外的各质点都在动，动能是$\frac12I\omega^2$。
- 「:term[刚体]{id="physics.newtonian-mechanics.rigid-body"}的动能等于$\frac12Mv_{\mathrm C}^2$。」绕过:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}的固定轴转动时，质心不动，动能却不是零。
- 「杆绕一端摆下时，杆上各点都像从各自的高度自由落下那样运动。」各点的:term[速率]{id="physics.newtonian-mechanics.speed"}由同一个$\omega$决定。例 1 里，远端比自由落体快，靠近转轴的地方比自由落体慢。
