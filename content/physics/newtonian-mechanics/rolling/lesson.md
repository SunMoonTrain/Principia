---
id: physics.newtonian-mechanics.rolling
title: |
  滚动
goal: |
  会写出纯滚动的约束条件，并求物体沿斜面滚下的加速度。
prerequisites: [physics.newtonian-mechanics.rotational-energy, physics.newtonian-mechanics.rotation-law, physics.newtonian-mechanics.friction, physics.newtonian-mechanics.center-of-mass-frame]
minutes: 33
summary: |
  纯滚动时$v_{\mathrm C}=R\omega$；滚下斜面的加速度是$\frac{g\sin\theta}{1+I_{\mathrm C}/(MR^2)}$。
status: reviewed
---

## 这一节要回答的问题

坡顶并排放着一颗玻璃弹珠和一个大铁环，同时松手。铁环重几百倍，个头也大得多，先到坡底的却是弹珠。换一个更重、更大的铁环再试，只要都不打滑，赢的还是弹珠。:term[质量]{id="physics.newtonian-mechanics.mass"}（mass）和个头都帮不上忙，输赢由什么定？

还有一件事。弹珠要靠坡面的:term[摩擦力]{id="physics.newtonian-mechanics.friction"}（friction）才转得起来，摩擦力有没有从它身上拿走能量？

## 讲解

### 纯滚动

自行车从湿泥地上骑过，车辙里印着清清楚楚的胎纹，没有拖痕。车在往前跑，轮胎贴着地的那一点，却没有在地上蹭。

::anchor{id="def-rolling"}
:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}（center of mass）在圆心上的圆形物体（轮子、圆柱、球），沿直线在静止的平面上滚动，转轴平行于平面，和前进的方向垂直。和平面接触的那一点相对平面的:term[速度]{id="physics.newtonian-mechanics.velocity"}（velocity）为零时，这样的滚动叫作:term[纯滚动]{id="physics.newtonian-mechanics.rolling-without-slipping"}（rolling without slipping）。这时质心的:term[速率]{id="physics.newtonian-mechanics.speed"}（speed）$v_{\mathrm C}=R\omega$，质心的:term[加速度]{id="physics.newtonian-mechanics.acceleration"}（acceleration）$a_{\mathrm C}=R\alpha$。$R$是半径，$\omega$、$\alpha$是绕质心转动的:term[角速度]{id="physics.newtonian-mechanics.angular-velocity"}（angular velocity）和:term[角加速度]{id="physics.newtonian-mechanics.angular-acceleration"}（angular acceleration），以朝前滚为正。

读法：滚过多长的弧，质心就前进多远。转一圈，正好前进一个周长。

为什么有${v_{\mathrm C}=R\omega}$：:term[刚体]{id="physics.newtonian-mechanics.rigid-body"}（rigid body）上一点的速度，是质心的速度加上它绕质心转动的速度。边缘上的点绕质心转动的速度，大小都是$R\omega$。

- 最低点：转动的速度朝后，合起来是$v_{\mathrm C}-R\omega$。它要是零，就得${v_{\mathrm C}=R\omega}$。两边对时间求导，得${a_{\mathrm C}=R\alpha}$。
- 最高点：转动的速度朝前，合起来是${v_{\mathrm C}+R\omega=2v_{\mathrm C}}$，是车速的两倍。

纯滚动时，接触面之间没有相对滑动。所以接触点要是受:term[摩擦力]{id="physics.newtonian-mechanics.friction"}，就是:term[静摩擦力]{id="physics.newtonian-mechanics.static-friction"}（static friction）。

边界情况，下面三种都不能用${v_{\mathrm C}=R\omega}$：

- 急刹车时车轮抱死，${\omega=0}$而${v_{\mathrm C}\ne0}$，车轮在地上滑。
- 冰面上车轮空转，${R\omega>v_{\mathrm C}}$，接触点朝后滑。
- 质心不在圆心上，例如一侧粘着重物的轮子。它可以不打滑，这时速率等于$R\omega$的是圆心，不是质心。

### 滚动的动能

::anchor{id="thm-rolling-ke"}
定理：:term[纯滚动]{id="physics.newtonian-mechanics.rolling-without-slipping"}的:term[刚体]{id="physics.newtonian-mechanics.rigid-body"}的:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}（kinetic energy）是$K=\frac12Mv_{\mathrm C}^2+\frac12I_{\mathrm C}\omega^2=\frac12\Bigl(M+\frac{I_{\mathrm C}}{R^2}\Bigr)v_{\mathrm C}^2$，$I_{\mathrm C}$是对过:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}的转轴的:term[转动惯量]{id="physics.newtonian-mechanics.moment-of-inertia"}（moment of inertia）。

读法：动能分成两份，一份用来往前走，一份用来转。

:::proof
**证明思路**：由[质心系](lesson:physics.newtonian-mechanics.center-of-mass-frame#thm-koenig)里的:term[柯尼希定理]{id="physics.newtonian-mechanics.koenigs-theorem"}（König's theorem），总动能等于质心的动能，加上在:term[质心系]{id="physics.newtonian-mechanics.center-of-mass-frame"}（center-of-mass frame）里的动能。

在质心系里，刚体绕过质心的轴转动，动能就是:term[转动动能]{id="physics.newtonian-mechanics.rotational-kinetic-energy"}（rotational kinetic energy）$\frac12I_{\mathrm C}\omega^2$。再代入${\omega=\frac{v_{\mathrm C}}R}$即得。
:::

另一种看法：接触点这一瞬间不动，刚体好像正绕它转动。由:term[平行轴定理]{id="physics.newtonian-mechanics.parallel-axis-theorem"}（parallel axis theorem），对过接触点的轴的转动惯量是$I_{\mathrm C}+MR^2$。所以动能是$\frac12(I_{\mathrm C}+MR^2)\omega^2$，和上式相同。

### 沿斜面滚下

::anchor{id="thm-incline"}
定理：:term[质量]{id="physics.newtonian-mechanics.mass"}为$M$、半径为$R$的:term[刚体]{id="physics.newtonian-mechanics.rigid-body"}，沿固定的、倾角为$\theta$的斜面:term[纯滚动]{id="physics.newtonian-mechanics.rolling-without-slipping"}，转轴水平，除了:term[重力]{id="physics.newtonian-mechanics.weight"}（weight）和斜面的作用，不受别的:term[力]{id="physics.newtonian-mechanics.force"}（force）。:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}的:term[加速度]{id="physics.newtonian-mechanics.acceleration"}沿斜面向下，大小是$a_{\mathrm C}=\frac{g\sin\theta}{1+I_{\mathrm C}/(MR^2)}$。需要的:term[静摩擦力]{id="physics.newtonian-mechanics.static-friction"}沿斜面向上，大小是$f=\frac{I_{\mathrm C}/(MR^2)}{1+I_{\mathrm C}/(MR^2)}Mg\sin\theta$。

读法：不转动的物体沿光滑斜面滑下，加速度是$g\sin\theta$。滚下的物体还得让自己转起来，就慢一些。质量越偏向边缘，慢得越多。

:::proof
**证明思路**：沿斜面向下为正。由:term[质心运动定理]{id="physics.newtonian-mechanics.center-of-mass-theorem"}（center-of-mass theorem），

$$
Mg\sin\theta-f=Ma_{\mathrm C} .
$$

再看对过质心的轴的:term[力矩]{id="physics.newtonian-mechanics.torque"}（torque）。重力作用在质心，:term[支持力]{id="physics.newtonian-mechanics.normal-force"}（normal force）的作用线过质心，都没有力矩。有力矩的只有:term[摩擦力]{id="physics.newtonian-mechanics.friction"}。由[转动定律](lesson:physics.newtonian-mechanics.rotation-law#thm-cm-rotation)那一节里绕质心的:term[转动定律]{id="physics.newtonian-mechanics.law-of-rotation"}（law of rotation），

$$
fR=I_{\mathrm C}\alpha=I_{\mathrm C}\frac{a_{\mathrm C}}R .
$$

两式消去$f$即得$a_{\mathrm C}$，再代回去得$f$。
:::

也可以用能量来算。接触点的:term[速度]{id="physics.newtonian-mechanics.velocity"}为零，静摩擦力的:term[功率]{id="physics.newtonian-mechanics.power"}（power）${\vb f\cdot\vb v=0}$，不做:term[功]{id="physics.newtonian-mechanics.work"}（work）。支持力也一样。所以:term[机械能守恒]{id="physics.newtonian-mechanics.conservation-of-mechanical-energy"}（conservation of mechanical energy），由静止下降$h$时，

$$
Mgh=\frac12\Bigl(M+\frac{I_{\mathrm C}}{R^2}\Bigr)v_{\mathrm C}^2 .
$$

对时间求导，得到同样的$a_{\mathrm C}$。

摩擦力没有拿走能量，只是转了一手。它一面拖慢质心，一面让物体转起来。前进少得的:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}，正好等于转动多得的动能。

倾角一定时，谁快谁慢只看$\frac{I_{\mathrm C}}{MR^2}$。它越小，分给转动的越少，滚得越快。它没有单位，说的是质量偏向轴心还是偏向边缘：

- 均匀实心球是$\frac25$，算法见第 5 题。
- 均匀圆盘和实心圆柱是$\frac12$。
- 细圆环是$1$，质量全在边缘。

边界情况：斜面太陡或太滑，静摩擦力给不到定理里的$f$，物体就会打滑，这些式子都不能用（例 2）。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 1.2], y: [0, 1] }
functions:
  - expr: "sin(s*pi/180) / (1 + x)"
    label: |
      纯滚动的加速度和$g$的比$\frac{a_{\mathrm C}}g$
  - expr: "tan(s*pi/180) * x / (1 + x)"
    label: |
      不打滑至少要的静摩擦因数$\mu_{\mathrm s}$
points:
  - { x: "0.4", y: "sin(s*pi/180) / 1.4" }
  - { x: "0.5", y: "sin(s*pi/180) / 1.5" }
  - { x: "1", y: "sin(s*pi/180) / 2" }
sliders:
  - name: s
    min: 5
    max: 50
    step: 1
    default: 30
    label: |
      斜面的倾角$\theta$（度）
:::

横轴是$\frac{I_{\mathrm C}}{MR^2}$，越往右，:term[质量]{id="physics.newtonian-mechanics.mass"}越偏向边缘。

- 蓝线是:term[纯滚动]{id="physics.newtonian-mechanics.rolling-without-slipping"}时:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}的:term[加速度]{id="physics.newtonian-mechanics.acceleration"}和$g$的比。三个圆点从左到右是实心球、圆盘、圆环。横轴为零处，相当于在光滑斜面上滑下的物块。
- 橙线是不打滑至少要的:term[静摩擦因数]{id="physics.newtonian-mechanics.coefficient-of-static-friction"}（coefficient of static friction）。质量越偏向边缘，越容易打滑。

拖动倾角，三个圆点一起升降，先后次序始终不变。

## 例题

### 例 1　圆环、圆盘和实心球比赛

细圆环、均匀圆盘和均匀实心球，:term[质量]{id="physics.newtonian-mechanics.mass"}、半径都相同。它们从倾角$30^\circ$、长$2.0\,\mathrm m$的斜面顶端同时由静止滚下，一路:term[纯滚动]{id="physics.newtonian-mechanics.rolling-without-slipping"}。$g$取$9.8\,\mathrm{m/s^2}$。各用多长时间滚到底？

**为什么想到这么做**：三者的$\frac{I_{\mathrm C}}{MR^2}$讲解里已经列出，代入:term[加速度]{id="physics.newtonian-mechanics.acceleration"}公式就行。加速度不变，再用匀加速运动的${s=\frac12at^2}$。

**推导**：先算${g\sin30^\circ=4.9\,\mathrm{m/s^2}}$。时间是${t=\sqrt{\frac{2s}a}}$，${2s=4.0\,\mathrm m}$。

- 圆环：${a=\frac{4.9}2=2.45\,\mathrm{m/s^2}}$，${t\approx1.28\,\mathrm s}$。
- 圆盘：${a=\frac{4.9}{1.5}\approx3.27\,\mathrm{m/s^2}}$，${t\approx1.11\,\mathrm s}$。
- 实心球：${a=\frac{4.9}{1.4}=3.5\,\mathrm{m/s^2}}$，${t\approx1.07\,\mathrm s}$。

实心球最先到，圆环最后。圆环的质量全在边缘，转动分走的能量最多。

开头的弹珠和铁环也是这样。算式里没有质量，也没有半径，只有质量怎样分布。弹珠是实心球，铁环是细圆环，铁环再重、再大，$\frac{I_{\mathrm C}}{MR^2}$也还是$1$。所以只要都不打滑，空气的影响也不计，总是弹珠先到。

### 例 2　不打滑的条件

均匀圆盘沿倾角为$\theta$的斜面:term[纯滚动]{id="physics.newtonian-mechanics.rolling-without-slipping"}滚下，斜面的:term[静摩擦因数]{id="physics.newtonian-mechanics.coefficient-of-static-friction"}至少要多大？${\theta=30^\circ}$时呢？

**为什么想到这么做**：需要的:term[静摩擦力]{id="physics.newtonian-mechanics.static-friction"}由讲解里的定理给出。它不能超过:term[最大静摩擦力]{id="physics.newtonian-mechanics.maximum-static-friction"}（maximum static friction）$\mu_{\mathrm s}N$，而${N=Mg\cos\theta}$。

**推导**：圆盘的${\frac{I_{\mathrm C}}{MR^2}=\frac12}$，所以${f=\frac13Mg\sin\theta}$。不打滑要求

$$
\frac13Mg\sin\theta\le\mu_{\mathrm s}Mg\cos\theta,\qquad\mu_{\mathrm s}\ge\frac13\tan\theta .
$$

${\theta=30^\circ}$时约为$0.192$。同样的斜面，木块要停得住，得有${\mu_{\mathrm s}\ge\tan30^\circ\approx0.577}$。圆盘不必停住，只要转得跟上，需要的摩擦力就小得多。

## 常见误区

- 「:term[摩擦力]{id="physics.newtonian-mechanics.friction"}总是阻碍运动、做负:term[功]{id="physics.newtonian-mechanics.work"}。」:term[纯滚动]{id="physics.newtonian-mechanics.rolling-without-slipping"}下坡时，:term[静摩擦力]{id="physics.newtonian-mechanics.static-friction"}让轮子越转越快。接触点不动，它做的功是零，:term[机械能]{id="physics.newtonian-mechanics.mechanical-energy"}（mechanical energy）没有损失。
- 「车在往前开，轮子上和地面接触的那一点也在往前动。」纯滚动时，它这一瞬间是静止的。
- 「:term[质量]{id="physics.newtonian-mechanics.mass"}大的球滚得快。」同一个斜面上，:term[加速度]{id="physics.newtonian-mechanics.acceleration"}只由$\frac{I_{\mathrm C}}{MR^2}$决定。同是均匀实心球，大小、质量都不影响。
