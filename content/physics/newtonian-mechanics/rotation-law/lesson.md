---
id: physics.newtonian-mechanics.rotation-law
title: |
  转动定律
goal: |
  会用转动定律求定轴转动的角加速度，并分析滑轮和重物组成的系统。
prerequisites: [physics.newtonian-mechanics.fixed-axis-rotation, physics.newtonian-mechanics.free-body-diagrams]
minutes: 35
summary: |
  定轴转动时，外力对转轴的力矩之和等于$I\alpha$。
status: reviewed
---

## 这一节要回答的问题

一根:term[轻绳]{id="physics.newtonian-mechanics.light-string"}（light string）跨过一个沉甸甸的定滑轮，两头各挂一个重物，一个 3 千克，一个 2 千克。松开手，重的往下落，轻的往上升。

绳子从头到尾是同一根，没有接头。可是量一量两边的:term[拉力]{id="physics.newtonian-mechanics.tension"}（tension），重的那边大，轻的那边小。换一个很轻的滑轮再试，两边又几乎一样大了。

拉力差的那一截，用到哪里去了？

## 讲解

### 转动定律

推门时，推在把手那里很轻松，推在门轴旁边就很费劲。门没有变，手也没有变，变的是推的位置。要让:term[刚体]{id="physics.newtonian-mechanics.rigid-body"}（rigid body）转得越来越快，看的不只是:term[力]{id="physics.newtonian-mechanics.force"}（force）有多大。

::anchor{id="thm-rotation-law"}
定理（:term[转动定律]{id="physics.newtonian-mechanics.law-of-rotation"}，law of rotation）：在:term[惯性系]{id="physics.newtonian-mechanics.inertial-frame"}（inertial frame）里，刚体绕固定的$z$轴:term[定轴转动]{id="physics.newtonian-mechanics.fixed-axis-rotation"}（rotation about a fixed axis）时，:term[外力]{id="physics.newtonian-mechanics.external-force"}（external force）对转轴上一点的:term[力矩]{id="physics.newtonian-mechanics.torque"}（torque）之和沿转轴的分量$\tau_z$，等于刚体对转轴的:term[转动惯量]{id="physics.newtonian-mechanics.moment-of-inertia"}（moment of inertia）乘:term[角加速度]{id="physics.newtonian-mechanics.angular-acceleration"}（angular acceleration）：$\tau_z=I\alpha$。$\tau_z$对转轴上哪一点算都一样，叫作外力对转轴的力矩。

读法：力矩让刚体转得越来越快，或越来越慢。力矩越大，转动的快慢变得越急。转动惯量越大，变得越缓。

:::proof
**证明思路**：对转轴上一个固定点，用[质点系的角动量守恒](lesson:physics.newtonian-mechanics.angular-momentum-systems#thm-system-angular-momentum)里的定理，取沿转轴的分量，得${\dv{L_z}t=\tau_z}$。由[刚体的定轴转动与转动惯量](lesson:physics.newtonian-mechanics.fixed-axis-rotation#def-moment-of-inertia)，${L_z=I\omega}$，而$I$不变，所以

$$
\tau_z=I\dv\omega t=I\alpha .
$$

力$\vb F$作用在$(x,y,z)$处时，${\tau_z=xF_y-yF_x}$，和参考点在转轴上的哪个位置无关。
:::

$\tau_z=I\alpha$和$F=ma$一一对应：力矩对应力，转动惯量对应:term[质量]{id="physics.newtonian-mechanics.mass"}（mass），角加速度对应:term[加速度]{id="physics.newtonian-mechanics.acceleration"}（acceleration）。

各种力对转轴的力矩，常用的有两条：

- 平行于转轴的力，作用线通过转轴的力，$\tau_z$都是零。转轴光滑时，转轴对刚体的力就没有力矩。
- 垂直于转轴的力，$\tau_z$的大小是力乘它的作用线到转轴的距离，这个距离就是:term[力臂]{id="physics.newtonian-mechanics.moment-arm"}（moment arm）。推在门轴旁边费劲，正是因为力臂短。

边界情况：转动惯量会变的物体，例如收拢手臂的溜冰者，不能用$\tau_z=I\alpha$，要回到${\dv{L_z}t=\tau_z}$。

### 绕质心的转动

线轴一边往下掉，一边转。它的转轴自己也在加速下落，不是固定的轴。:term[转动定律]{id="physics.newtonian-mechanics.law-of-rotation"}还能用吗？

::anchor{id="thm-cm-rotation"}
定理：在:term[惯性系]{id="physics.newtonian-mechanics.inertial-frame"}里，:term[刚体]{id="physics.newtonian-mechanics.rigid-body"}一边运动、一边绕过:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}（center of mass）的轴转动，只要这根轴的方向不变（质心可以加速），:term[外力]{id="physics.newtonian-mechanics.external-force"}对这根轴的:term[力矩]{id="physics.newtonian-mechanics.torque"}之和$\tau_{\mathrm C}$就等于$I_{\mathrm C}\alpha$，$I_{\mathrm C}$是刚体对这根轴的:term[转动惯量]{id="physics.newtonian-mechanics.moment-of-inertia"}。质心的运动由:term[质心运动定理]{id="physics.newtonian-mechanics.center-of-mass-theorem"}（center-of-mass theorem）$\vb F_{\text{外}}=M\vb a_{\mathrm C}$决定。

读法：这种运动可以拆成两件事，各算各的。质心像一个质点那样，在全部外力作用下运动。绕质心的转动，只看外力对过质心那根轴的力矩。

:::proof
**证明思路**：由[质点系的角动量守恒](lesson:physics.newtonian-mechanics.angular-momentum-systems#thm-cm-torque)里对质心的:term[角动量]{id="physics.newtonian-mechanics.angular-momentum"}（angular momentum）定理，不论质心是否加速，都有

$$
\dv{\vb L'}t=\sum_i\vb r_i'\times\vb F_i .
$$

各质点相对质心的位置$\vb r_i'$绕这根轴转动，和:term[定轴转动]{id="physics.newtonian-mechanics.fixed-axis-rotation"}的计算一样，所以$\vb L'$沿轴的分量是$I_{\mathrm C}\omega$。两边取沿轴的分量即得。
:::

边落边转的线轴（例 2）、滚下斜面的轮子，都可以这样分析。

边界情况：轴的方向在变时，例如歪着转的陀螺，这个简单的式子就不够用了。

### 绳子和有质量的滑轮

绳子绕在滑轮上，不打滑。绳子的:term[加速度]{id="physics.newtonian-mechanics.acceleration"}就等于轮缘上的点的:term[切向加速度]{id="physics.newtonian-mechanics.tangential-acceleration"}（tangential acceleration），${a=R\alpha}$，见[圆周运动](lesson:physics.newtonian-mechanics.circular-motion#thm-tangential)。

把滑轮和贴在上面的那段:term[轻绳]{id="physics.newtonian-mechanics.light-string"}看作一个整体。两边绳子的:term[拉力]{id="physics.newtonian-mechanics.tension"}$T_1$、$T_2$都沿轮缘的切线（tangent line），:term[力臂]{id="physics.newtonian-mechanics.moment-arm"}都是$R$。设转轴光滑，取$T_1$拉动的转向为正，

$$
(T_1-T_2)R=I\alpha .
$$

右边是零，两边的拉力才一样大。有两种情形：

- 滑轮静止，或者匀速转动，${\alpha=0}$。
- 滑轮的:term[质量]{id="physics.newtonian-mechanics.mass"}不计，${I=0}$。[受力分析与连接体](lesson:physics.newtonian-mechanics.free-body-diagrams)里正是这样处理的。

滑轮有质量，又在加速转动，两边就不一样大。拉力差的那一截，用来让滑轮越转越快。

这和「轻绳各处拉力一样大」并不矛盾。那句话[有个条件](lesson:physics.newtonian-mechanics.common-forces#def-tension)，绳子中间不受摩擦。这里贴着滑轮的那一段，正受着滑轮的:term[摩擦力]{id="physics.newtonian-mechanics.friction"}（friction）。

边界情况：转轴不光滑时，匀速转动也要两边的拉力差来抵住转轴的摩擦。

## 几何图像

![按例 1 的数画的三个受力图，箭头的长短和力的大小成正比。左边是 3.0 千克的重物，受向上的拉力 T1 和向下的重力 G1，G1 比 T1 长，重物加速下落。中间是滑轮，左侧轮缘受向下的拉力 T1，右侧轮缘受向下的拉力 T2，T1 比 T2 稍长，滑轮逆时针加速转动。右边是 2.0 千克的重物，受向上的拉力 T2 和向下的重力 G2，T2 比 G2 长，重物加速上升](pulley.svg)

三个:term[受力图]{id="physics.newtonian-mechanics.free-body-diagram"}（free-body diagram）按例 1 的数画，箭头的长短和:term[力]{id="physics.newtonian-mechanics.force"}的大小成正比。

- 左边的重物受的:term[重力]{id="physics.newtonian-mechanics.weight"}（weight）比:term[拉力]{id="physics.newtonian-mechanics.tension"}大，加速下落。
- 右边的重物受的拉力比重力大，加速上升。
- 滑轮左侧受的拉力$T_1$比右侧的$T_2$大。两者的:term[力矩]{id="physics.newtonian-mechanics.torque"}之差，使滑轮逆时针加速转动，左侧轮缘跟着重物往下走。

滑轮受的重力和转轴的力都通过转轴，对转轴没有力矩，图里没有画。

## 例题

### 例 1　有质量的滑轮

:term[质量]{id="physics.newtonian-mechanics.mass"}$3.0\,\mathrm{kg}$和$2.0\,\mathrm{kg}$的两个重物用:term[轻绳]{id="physics.newtonian-mechanics.light-string"}连着，跨过一个定滑轮。滑轮是均匀圆盘，质量$2.0\,\mathrm{kg}$，半径$0.10\,\mathrm m$，转轴光滑，绳子在滑轮上不打滑。$g$取$9.8\,\mathrm{m/s^2}$。

从静止放开，重物的:term[加速度]{id="physics.newtonian-mechanics.acceleration"}和两边绳子的:term[拉力]{id="physics.newtonian-mechanics.tension"}各是多少？

**为什么想到这么做**：两个重物各用:term[牛顿第二定律]{id="physics.newtonian-mechanics.newtons-second-law"}（Newton's second law），滑轮用:term[转动定律]{id="physics.newtonian-mechanics.law-of-rotation"}，一共三个方程。绳子不打滑，把重物的$a$和滑轮的$\alpha$联系起来。

**推导**：左边的重物以向下为正，右边的以向上为正，滑轮以逆时针为正。三个方程是

$$
m_1g-T_1=m_1a,\qquad T_2-m_2g=m_2a,\qquad(T_1-T_2)R=\frac12MR^2\cdot\frac aR .
$$

第三式就是${T_1-T_2=\frac12Ma}$。三式相加，拉力全部消去：

$$
a=\frac{(m_1-m_2)g}{m_1+m_2+\frac12M}=\frac{9.8}{6.0}\approx1.63\,\mathrm{m/s^2} .
$$

于是

$$
T_1=m_1(g-a)\approx24.5\,\mathrm N,\qquad T_2=m_2(g+a)\approx22.9\,\mathrm N .
$$

现在回答开头的问题。两边差的约$1.6\,\mathrm N$，全用来让滑轮越转越快。滑轮的质量不计时，${a=1.96\,\mathrm{m/s^2}}$，两边的拉力都是$23.5\,\mathrm N$，这一截就没有了。

### 例 2　边落边转的线轴

一根:term[轻绳]{id="physics.newtonian-mechanics.light-string"}绕在:term[质量]{id="physics.newtonian-mechanics.mass"}为$M$、半径为$R$的均匀圆柱上，绳的上端固定。圆柱从静止放开，绳子保持竖直，圆柱一边下落一边转动，像刚松手的悠悠球。圆柱:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}的:term[加速度]{id="physics.newtonian-mechanics.acceleration"}和绳子的:term[拉力]{id="physics.newtonian-mechanics.tension"}各是多少？

**为什么想到这么做**：圆柱的运动不是:term[定轴转动]{id="physics.newtonian-mechanics.fixed-axis-rotation"}。质心的下落用:term[质心运动定理]{id="physics.newtonian-mechanics.center-of-mass-theorem"}，转动用绕质心的:term[转动定律]{id="physics.newtonian-mechanics.law-of-rotation"}。

绳子不动，也不打滑，圆柱放出的绳长等于它转过的弧长。所以质心下落的距离是$R\theta$，${a_{\mathrm C}=R\alpha}$。

**推导**：对过质心的轴，只有拉力有:term[力矩]{id="physics.newtonian-mechanics.torque"}。两个方程是

$$
Mg-T=Ma_{\mathrm C},\qquad TR=\frac12MR^2\cdot\frac{a_{\mathrm C}}R .
$$

第二式就是${T=\frac12Ma_{\mathrm C}}$。两式相加，得

$$
a_{\mathrm C}=\frac23g,\qquad T=\frac13Mg .
$$

拉力抵消了三分之一的:term[重力]{id="physics.newtonian-mechanics.weight"}，圆柱就比自由落体慢。慢多少，和圆柱有多重、多粗都没有关系。

## 常见误区

- 「绳子两边的:term[拉力]{id="physics.newtonian-mechanics.tension"}总是一样大。」转轴光滑时，滑轮静止或匀速转动，两边确实一样大。滑轮有:term[质量]{id="physics.newtonian-mechanics.mass"}又要加速转动，就得靠两边拉力之差提供:term[力矩]{id="physics.newtonian-mechanics.torque"}，两边就不一样大。
- 「:term[力]{id="physics.newtonian-mechanics.force"}越大，:term[刚体]{id="physics.newtonian-mechanics.rigid-body"}的:term[角加速度]{id="physics.newtonian-mechanics.angular-acceleration"}越大。」要看力矩。在门轴旁边用大力推，门转得可能还不如在把手那里轻轻一推快。
- 「对任何一点都可以用$\tau=I\alpha$。」可以放心用的是两种轴，一种是固定的转轴，一种是过:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}、方向不变的轴。对别的加速运动的点，一般不成立。
