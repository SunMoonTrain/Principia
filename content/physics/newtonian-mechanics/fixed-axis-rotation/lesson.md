---
id: physics.newtonian-mechanics.fixed-axis-rotation
title: |
  刚体的定轴转动与转动惯量
goal: |
  会写出定轴转动刚体的角动量，并用微元法计算转动惯量。
prerequisites: [physics.newtonian-mechanics.angular-momentum-systems, math.calculus.area-between-curves]
minutes: 39
summary: |
  定轴转动时$L_z=I\omega$，转动惯量$I=\sum m_id_i^2$。
status: reviewed
---

## 这一节要回答的问题

一根扫帚柄平放在光滑的桌面上。捏住正中间把它拧得飞快，不怎么费劲。改成捏住一端，让整根棍子绕这一端转得一样快，就费劲多了。

棍子还是那一根，一克也没有加重。差别从哪里来？要在同样的时间里转到同样快，捏住一端得用几倍的:term[力矩]{id="physics.newtonian-mechanics.torque"}（torque）？

## 讲解

### 刚体与定轴转动

::anchor{id="def-rigid-body"}
各个质点之间的距离始终保持不变的:term[质点系]{id="physics.newtonian-mechanics.system-of-particles"}（system of particles），叫作:term[刚体]{id="physics.newtonian-mechanics.rigid-body"}（rigid body）。

读法：刚体不弯，也不伸缩，各部分的相对位置都定死了。

为什么这样定义：石块、车轮、门在:term[力]{id="physics.newtonian-mechanics.force"}（force）的作用下，形状几乎不变。把它们当作刚体，整个物体的运动就只要几个量来描述，不用一个一个质点去追。

边界情况：绳子、水、正在收拢手臂的溜冰者都不是刚体，各部分之间的距离会变。

::anchor{id="def-fixed-axis-rotation"}
有一条直线始终不动，刚体上各点都绕它做圆周运动，或者停在它上面。这样的运动叫作:term[定轴转动]{id="physics.newtonian-mechanics.fixed-axis-rotation"}（rotation about a fixed axis），这条直线叫作转轴。

读法：转轴钉死了，别的点各画各的圆，圆心都在转轴上。

为什么这样定义：门、砂轮、风扇的叶片都这样转。先把转轴固定住，要说的事情就少得多。

边界情况：

- 转轴可以不穿过刚体的物质。圆环绕过圆心、垂直于环面的轴转动时，轴上没有一点属于圆环。
- 在路上滚动的车轮，没有一条始终不动的直线，不是定轴转动。

刚体定轴转动时，各点在同样的时间里转过同样大的角$\theta$，道理见第 8 题。所以各点的:term[角速度]{id="physics.newtonian-mechanics.angular-velocity"}（angular velocity）都是$\omega=\dv\theta t$，:term[角加速度]{id="physics.newtonian-mechanics.angular-acceleration"}（angular acceleration）都是$\alpha=\dv\omega t$。离转轴$d$处的点，:term[速率]{id="physics.newtonian-mechanics.speed"}（speed）是$d|\omega|$，越靠外跑得越快。

转动有两个方向，要用正负号分开。在转轴上取定正方向，记作$z$轴，再用右手定则（right-hand rule）。右手四指顺着转动的方向弯曲，拇指指向$z$轴正方向时${\omega>0}$，反过来${\omega<0}$。

这样，定轴转动的角速度就可以看成沿转轴的量，大小是$|\omega|$。它的方向和:term[力矩]{id="physics.newtonian-mechanics.torque"}的方向用的是[同一个约定](lesson:physics.newtonian-mechanics.angular-momentum#def-torque)。

### 角动量与转动惯量

::anchor{id="thm-axial-angular-momentum"}
定理：:term[刚体]{id="physics.newtonian-mechanics.rigid-body"}绕$z$轴:term[定轴转动]{id="physics.newtonian-mechanics.fixed-axis-rotation"}，:term[角速度]{id="physics.newtonian-mechanics.angular-velocity"}为$\omega$时，它对转轴上任一点的:term[角动量]{id="physics.newtonian-mechanics.angular-momentum"}（angular momentum）沿转轴的分量是$L_z=\Bigl(\sum_im_id_i^2\Bigr)\omega$，$d_i$是第$i$个质点到转轴的距离。

读法：$\omega$对各个质点都一样，可以提出来。括号里剩下的，只看:term[质量]{id="physics.newtonian-mechanics.mass"}（mass）怎样分布，离转轴有多远。

:::proof
**证明思路**：第$i$个质点绕转轴做圆周运动。在垂直于转轴的平面里，它的位置和:term[速度]{id="physics.newtonian-mechanics.velocity"}（velocity）是（见[圆周运动](lesson:physics.newtonian-mechanics.circular-motion#thm-tangential)）

$$
(x_i,y_i)=d_i(\cos\theta_i,\sin\theta_i),\qquad(v_{ix},v_{iy})=d_i\omega(-\sin\theta_i,\cos\theta_i) .
$$

它的角动量的$z$分量是

$$
m_i(x_iv_{iy}-y_iv_{ix})=m_id_i^2\omega ,
$$

和质点的$z$坐标无关，所以对转轴上哪一点算都一样。把各个质点加起来即得。
:::

为什么是距离的平方？两个$d$各有来历：

- 离转轴越远，跑得越快，:term[速率]{id="physics.newtonian-mechanics.speed"}是$d|\omega|$。
- 同样的:term[动量]{id="physics.newtonian-mechanics.momentum"}（momentum），离转轴越远，角动量越大。

::anchor{id="def-moment-of-inertia"}
$I=\sum_im_id_i^2$叫作刚体对这条转轴的:term[转动惯量]{id="physics.newtonian-mechanics.moment-of-inertia"}（moment of inertia），单位是$\mathrm{kg\cdot m^2}$。这样$L_z=I\omega$。

读法：转动惯量说的是，要转得一样快，得给刚体多少角动量。

为什么这样定义：拿$L_z=I\omega$和动量$p=mv$对照，$I$在转动里的地位，就像质量。[质点系的角动量守恒](lesson:physics.newtonian-mechanics.angular-momentum-systems)例 2 里，哑铃绕:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}（center of mass）转动，乘在$\omega$前面的那个括号就是$I$。

边界情况：

- 同一个刚体，对不同的转轴，$I$一般不同。它不像质量那样，只由刚体自己决定。
- $L_z=I\omega$说的只是沿转轴的分量。圆盘、飞轮绕自己的轴转动时，刚体关于转轴对称，垂直于转轴的分量互相抵消，整个角动量就沿着转轴。不对称时怎样，见第 7 题。

### 用微元法求转动惯量

质量连续分布的:term[刚体]{id="physics.newtonian-mechanics.rigid-body"}，用[微元法](lesson:math.calculus.area-between-curves#def-element-method)（method of differential elements）来算。把它分成许多小块，每一小块的:term[质量]{id="physics.newtonian-mechanics.mass"}是$\dd m$，离转轴$d$，加起来就是

$$
I=\int d^2\,\dd m .
$$

::anchor{id="thm-rod-disc"}
定理：质量为$M$、长为$l$的均匀细杆，对过中点并垂直于杆的轴，:term[转动惯量]{id="physics.newtonian-mechanics.moment-of-inertia"}是$\frac1{12}Ml^2$，对过一端并垂直于杆的轴是$\frac13Ml^2$。质量为$M$、半径为$R$的均匀细圆环和均匀圆盘，对过圆心并垂直于环面、盘面的轴，分别是$MR^2$和$\frac12MR^2$。

:::proof
**证明思路**：先看细杆。每单位长度的质量是$\frac Ml$。原点放在转轴上，$x$到$x+\dd x$那一小段，${\dd I=x^2\frac Ml\,\dd x}$。转轴过中点和过一端时，分别是

$$
\int_{-l/2}^{l/2}x^2\frac Ml\,\dd x=\frac1{12}Ml^2,\qquad\int_0^lx^2\frac Ml\,\dd x=\frac13Ml^2 .
$$

细圆环上的质量都离圆心$R$，所以是$MR^2$。

圆盘每单位面积的质量是$\frac M{\pi R^2}$。把它分成许多细圆环，半径$r$到$r+\dd r$的那一圈，面积约为$2\pi r\,\dd r$。所以

$$
I=\int_0^Rr^2\cdot\frac M{\pi R^2}\cdot2\pi r\,\dd r=\frac{2M}{R^2}\cdot\frac{R^4}4=\frac12MR^2 .
$$
:::

圆盘的质量从圆心到边缘都有，细圆环的全在边缘上。所以质量、半径都相同时，圆盘的转动惯量只有圆环的一半。

再看细杆，对一端的转动惯量是对中点的$4$倍。开头的扫帚柄当作均匀细杆，就是这样。捏住一端时，棍子的大部分离转轴更远。

从静止转到同样快，捏住一端就要$4$倍的:term[角动量]{id="physics.newtonian-mechanics.angular-momentum"}。由[质点系的角动量定理](lesson:physics.newtonian-mechanics.angular-momentum-systems#thm-system-angular-momentum)，:term[力矩]{id="physics.newtonian-mechanics.torque"}不变时，角动量的增加等于力矩乘时间。所以用的时间一样，就得用$4$倍的力矩去拧。

## 几何图像

![用微元法求转动惯量：左边，细杆长 l，竖直的转轴过杆的中点 O；离 O 为 x 处取长 dx 的一小段，它到转轴的距离是 x。右边，圆盘半径 R，转轴过圆心 O、垂直于纸面；取半径为 r、宽为 dr 的一个细圆环，环上各处到转轴的距离都是 r](elements.svg)

- 左图：细杆上离转轴$x$处取一小段，长$\dd x$，:term[质量]{id="physics.newtonian-mechanics.mass"}是$\frac Ml\dd x$。它对:term[转动惯量]{id="physics.newtonian-mechanics.moment-of-inertia"}的贡献是$x^2\frac Ml\dd x$。
- 右图：圆盘上取一个细圆环，半径$r$，宽$\dd r$。面积约为周长乘宽度，就是$2\pi r\,\dd r$。环上各处离转轴一样远，贡献是$r^2\dd m$。

同样多的质量，越靠外，贡献越大。

## 例题

### 例 1　飞轮

飞轮可以看成:term[质量]{id="physics.newtonian-mechanics.mass"}$20\,\mathrm{kg}$、半径$0.30\,\mathrm m$的均匀圆盘，绕过圆心、垂直于盘面的轴每分钟转$600$圈。它的:term[转动惯量]{id="physics.newtonian-mechanics.moment-of-inertia"}和对转轴的:term[角动量]{id="physics.newtonian-mechanics.angular-momentum"}各是多少？

把同样多的材料全都做成边缘上的一圈，转得一样快，角动量又是多少？

**为什么想到这么做**：圆盘的${I=\frac12MR^2}$，细圆环的${I=MR^2}$。:term[角速度]{id="physics.newtonian-mechanics.angular-velocity"}先换成$\mathrm{rad/s}$，再用${L_z=I\omega}$。

**推导**：做成圆盘时，

$$
I=\frac12\times20\times0.30^2=0.90\,\mathrm{kg\cdot m^2},\qquad\omega=\frac{600\times2\pi}{60}\approx62.8\,\mathrm{rad/s} .
$$

所以${L_z=I\omega\approx56.5\,\mathrm{kg\cdot m^2/s}}$。

做成圆环时，${I=1.8\,\mathrm{kg\cdot m^2}}$，角动量加倍，约$113\,\mathrm{kg\cdot m^2/s}$。

飞轮的用处，就是转起来以后不容易变快、变慢。材料一点没有多用，只是挪到了边缘上。用同样大的:term[力矩]{id="physics.newtonian-mechanics.torque"}让它停下来，却要两倍的时间。所以飞轮常常把质量集中在边缘。

### 例 2　转台上的孩子

水平的转台是:term[质量]{id="physics.newtonian-mechanics.mass"}$100\,\mathrm{kg}$、半径$2.0\,\mathrm m$的均匀圆盘，可以绕竖直的中心轴自由转动，转轴光滑。$50\,\mathrm{kg}$的孩子站在转台边上，随转台以$0.50\,\mathrm{rad/s}$转动。孩子当作质点。

后来他走到转台中心。这时转台的:term[角速度]{id="physics.newtonian-mechanics.angular-velocity"}是多少？

**为什么想到这么做**：把孩子和转台合起来看，他们之间的:term[力]{id="physics.newtonian-mechanics.force"}是:term[内力]{id="physics.newtonian-mechanics.internal-force"}（internal force）。再看:term[外力]{id="physics.newtonian-mechanics.external-force"}（external force）对转轴上一点的:term[力矩]{id="physics.newtonian-mechanics.torque"}：

- :term[重力]{id="physics.newtonian-mechanics.weight"}（weight）沿竖直方向，平行于转轴，力矩没有沿转轴的分量。
- 转轴光滑，它对转台的力通过转轴，力矩也没有沿转轴的分量。

所以由[质点系的角动量守恒](lesson:physics.newtonian-mechanics.angular-momentum-systems#thm-system-angular-momentum)里的定理，$L_z$不变。

**推导**：转台的${I=\frac12\times100\times2.0^2=200\,\mathrm{kg\cdot m^2}}$。孩子在边上时，他的${md^2=50\times2.0^2=200\,\mathrm{kg\cdot m^2}}$。开始时

$$
L_z=(200+200)\times0.50=200\,\mathrm{kg\cdot m^2/s} .
$$

走到中心以后，孩子的$md^2$是零，只剩转台的$200\,\mathrm{kg\cdot m^2}$。所以${\omega'=1.0\,\mathrm{rad/s}}$，是原来的两倍。

没有谁在外面推，转台却快了一倍。孩子往里走，等于把一半的:term[转动惯量]{id="physics.newtonian-mechanics.moment-of-inertia"}拿掉了。

## 常见误区

- 「:term[刚体]{id="physics.newtonian-mechanics.rigid-body"}上离转轴越远的点，:term[角速度]{id="physics.newtonian-mechanics.angular-velocity"}越大。」各点的角速度都一样，离转轴越远的点:term[速率]{id="physics.newtonian-mechanics.speed"}越大。
- 「算:term[转动惯量]{id="physics.newtonian-mechanics.moment-of-inertia"}时，把全部:term[质量]{id="physics.newtonian-mechanics.mass"}当作集中在:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}就行。」圆盘绕自己的轴转动，质心正好在轴上。照这个办法算，转动惯量是零，实际上是$\frac12MR^2$。要看的是每一处质量离转轴多远，不是质心离转轴多远。
