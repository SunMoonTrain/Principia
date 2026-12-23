---
id: physics.oscillations-waves.simple-harmonic-motion
title: |
  简谐运动
goal: |
  会由线性回复力写出简谐运动的方程，由初始条件求振幅和初相，并用参考圆理解相位。
prerequisites: [physics.newtonian-mechanics.potential-energy, math.calculus.taylor-polynomial, physics.newtonian-mechanics.circular-motion, math.calculus.implicit-differentiation]
minutes: 37
summary: |
  只受$F=-kx$时$x=A\cos(\omega_0t+\varphi)$，$\omega_0=\sqrt{k/m}$，周期和振幅无关。
status: reviewed
---

## 这一节要回答的问题

空间站里用不了体重秤，人飘着，压不住秤。1973 年，天空实验室（Skylab）里的宇航员换了一个办法。他坐进一把连着弹簧的椅子，拉开一点，松手，来回晃几下。仪器只量晃一次要多久，就算出他有多少千克。

拉开得多，要走的路就长，晃一次的时间难道不会变长吗？每次拉开的距离总有些出入，这样算出来的数凭什么信得过？

## 讲解

### 回复力

先把椅子简化。光滑水平面上放着质量为$m$的物块。一根劲度系数（spring constant）为$k$的轻弹簧，一端固定，另一端连着它。这一节里，弹簧的形变都不太大。

以弹簧原长时物块的位置为原点。由胡克定律（Hooke's law），物块受的力是${F=-kx}$。偏到哪一边，力就指向另一边，物块于是来回运动。

::anchor{id="def-restoring-force"}
质点沿直线运动。它离开平衡位置（合力为零的位置）时，受到的、指向平衡位置的合力叫作:term[回复力]{id="physics.oscillations-waves.restoring-force"}（restoring force）。以平衡位置为原点，回复力和位移成正比、写成${F=-kx}$（$k$是正的常量）时，说回复力是线性的。

读法：一离开平衡位置，就有力往回拉。线性的意思是，偏离加倍，力也加倍。

为什么这样定义：回复力是按作用起的名。弹力、重力的分力、几个力的合力，都可以充当。

线性的回复力最常见。设$F(x)$在$0$处可导，${F(0)=0}$。由泰勒公式（Taylor's formula，见[泰勒公式](lesson:math.calculus.taylor-polynomial#thm-peano)），

$$
F(x)=F'(0)x+o(x) .
$$

${F'(0)<0}$时，平衡位置附近的力就近似是线性回复力，${k=-F'(0)}$。

边界情况：${F=-cx^3}$（${c>0}$）也是回复力，可是${F'(0)=0}$。偏离再小，它也不近似是线性的。

用点表示对时间求导：$\dot x=\dv xt$，$\ddot x=\frac{\dd^2x}{\dd t^2}$。只受线性回复力时，牛顿第二定律（Newton's second law）是${m\ddot x=-kx}$，也就是

$$
\ddot x=-\omega_0^2x,\qquad \omega_0=\sqrt{\frac km}.
$$

### 简谐运动

::anchor{id="def-shm"}
质点的位移随时间按${x=A\cos(\omega t+\varphi)}$变化（${A>0}$，${\omega>0}$），这样的运动叫作:term[简谐运动]{id="physics.oscillations-waves.simple-harmonic-motion"}（simple harmonic motion），也叫简谐振动。$A$叫作:term[振幅]{id="physics.oscillations-waves.amplitude"}（amplitude），$\omega$叫作:term[角频率]{id="physics.oscillations-waves.angular-frequency"}（angular frequency）。$\omega t+\varphi$叫作:term[相位]{id="physics.oscillations-waves.phase"}（phase），${t=0}$时的相位$\varphi$叫作:term[初相]{id="physics.oscillations-waves.initial-phase"}（initial phase）。运动每隔$T=\frac{2\pi}\omega$重复一次，$T$叫作:term[周期]{id="physics.oscillations-waves.period"}（period），单位时间里重复的次数${f=\frac1T=\frac\omega{2\pi}}$叫作:term[频率]{id="physics.oscillations-waves.frequency"}（frequency），单位是赫兹（Hz）。

读法：振幅说偏得最远时有多远，角频率说振得有多快，相位说振到了一个周期里的哪一步。

为什么这样定义：写成正弦也一样，不必另起名字，两种写法的初相只差$\frac\pi2$：

$$
A\sin(\omega t+\varphi)=A\cos\bigl(\omega t+\varphi-\tfrac\pi2\bigr) .
$$

要求$A$、$\omega$都是正的，是为了让一个运动只有一个振幅、一个角频率。否则$-A$配上$\varphi+\pi$，给出的还是同一个运动。

边界情况有两种：

- 振幅为$0$就是静止在平衡位置，不算简谐运动。
- 初相差$2\pi$的整数倍，是同一个运动。通常把它取在$(-\pi,\pi]$里。

::anchor{id="thm-shm-solution"}
定理：质量为$m$、只受:term[线性回复力]{id="physics.oscillations-waves.restoring-force"}${F=-kx}$的质点，要么静止在平衡位置，要么做角频率为${\omega_0=\sqrt{k/m}}$的简谐运动。周期${T=2\pi\sqrt{m/k}}$只由质量和劲度系数决定，和振幅无关。

:::proof
**证明思路**：求两次导数可以验算，${x=A\cos(\omega_0t+\varphi)}$满足${\ddot x=-\omega_0^2x}$。还要说明没有别的解。

设$x(t)$是任意一个解。用下面由初位置、初速度定振幅和初相的定理，取${y=A\cos(\omega_0t+\varphi)}$，让它在${t=0}$时的位移、速度都和$x$相同。两者都为零时，取$y$恒为零。

差${u=x-y}$也满足方程，开始时的位移、速度都是零。对它的机械能求导：

$$
\dv{}t\Bigl(\frac12m\dot u^2+\frac12ku^2\Bigr)=\dot u\,(m\ddot u+ku)=0 .
$$

这正是[势能与机械能守恒](lesson:physics.newtonian-mechanics.potential-energy#thm-mechanical-energy)里的机械能守恒（conservation of mechanical energy）。它一直等于开始时的$0$，两项又都不是负的。所以$u$恒为零，$x$就是$y$。
:::

读法：振幅加倍，路是长了一倍。可是对应的每一处，力也加倍，速度也就跟着加倍。来回一次的时间不变。

开头的椅子靠的就是这一条。量出周期$T$，椅子和人的总质量是$\frac{kT^2}{4\pi^2}$，减去椅子的，就是人的。拉开多一点、少一点，周期都一样，所以算出来的数信得过。人得绷紧身子，和椅子一起动，才能当作一个质点。

边界情况：弹簧拉得太长，胡克定律不再成立，这条定理也就用不上了。

### 由初位置和初速度定振幅和初相

::anchor{id="thm-initial-conditions"}
定理：角频率为$\omega_0$的:term[简谐运动]{id="physics.oscillations-waves.simple-harmonic-motion"}，${t=0}$时位移为$x_0$、速度为$v_0$（两者不都为零）。它的:term[振幅]{id="physics.oscillations-waves.amplitude"}是${A=\sqrt{x_0^2+(v_0/\omega_0)^2}}$，:term[初相]{id="physics.oscillations-waves.initial-phase"}$\varphi$由${\cos\varphi=\frac{x_0}A}$、${\sin\varphi=-\frac{v_0}{\omega_0A}}$确定。${x_0>0}$时，${\varphi=\arctan\Bigl(-\frac{v_0}{\omega_0x_0}\Bigr)}$。

:::proof
**证明思路**：速度是${\dot x=-A\omega_0\sin(\omega_0t+\varphi)}$。在位移和速度的式子里令${t=0}$：

$$
x_0=A\cos\varphi,\qquad \frac{v_0}{\omega_0}=-A\sin\varphi .
$$

两式平方相加，得到$A$。初相的余弦、正弦都有了，$(-\pi,\pi]$里就只剩一个$\varphi$。

两式相除，得到$\tan\varphi$。反正切函数（arctangent）的值在$\bigl(-\frac\pi2,\frac\pi2\bigr)$里（见[隐函数与反函数的求导](lesson:math.calculus.implicit-differentiation#def-inverse-trig)）。那里的余弦是正的，所以它只管${x_0>0}$。
:::

读法：$x_0$和$\frac{v_0}{\omega_0}$像直角三角形的两条直角边，振幅是斜边。在同一处推一把，不管往哪边推，都比轻轻放手振得远。

$x_0$不是正数时，这样定初相：

- ${x_0<0}$时，把反正切的值加上或减去$\pi$，让它落在$(-\pi,\pi]$里。
- ${x_0=0}$时，${\varphi=\pm\frac\pi2}$，正负号和$v_0$相反。

### 参考圆

::anchor{id="def-reference-circle"}
一个点在以原点为圆心、半径为$A$的圆上，以角速度（angular velocity）$\omega$沿逆时针方向匀速转动。${t=0}$时，它和圆心的连线与$x$轴正方向的夹角是$\varphi$。它在$x$轴上的投影的位置是${x=A\cos(\omega t+\varphi)}$，正好做:term[简谐运动]{id="physics.oscillations-waves.simple-harmonic-motion"}。这个圆叫作这个简谐运动的:term[参考圆]{id="physics.oscillations-waves.reference-circle"}（reference circle）。

读法：简谐运动是匀速圆周运动的影子。点转得一样快，影子却在中间快、两头慢。

为什么这样定义：转动的点和圆心的连线与$x$轴的夹角，就是:term[相位]{id="physics.oscillations-waves.phase"}。相位成了看得见的角，:term[角频率]{id="physics.oscillations-waves.angular-frequency"}就是它转动的角速度。

投影点的加速度也对得上。向心加速度（centripetal acceleration）指向圆心，大小是$A\omega^2$（见[圆周运动](lesson:physics.newtonian-mechanics.circular-motion#thm-centripetal)），它的$x$分量是$-\omega^2x$。所以投影点和只受:term[线性回复力]{id="physics.oscillations-waves.restoring-force"}的质点，满足同一个方程。

圆周运动那一节第 8 题猜过，弹簧上的小球也这样运动。弹簧的形变不太大时，这个猜测成立。钟摆要摆角很小，见[单摆与复摆](lesson:physics.oscillations-waves.pendulums)。

边界情况：点要是顺时针转，投影是$A\cos(\omega t-\varphi)$，:term[初相]{id="physics.oscillations-waves.initial-phase"}差一个负号。所以本领域一律取逆时针。

## 几何图像

![参考圆：P 绕圆心 O 逆时针匀速转动，OP 和 x 轴正方向的夹角是相位 ωt+φ，P 在 x 轴上的投影 Q 做简谐运动。P 的速度 v、加速度 a 沿竖直的虚线投影到 x 轴上，就是 Q 的速度和加速度。速度和加速度各按各的比例画](reference-circle.svg)

$P$的速度$v$（蓝）沿切线，加速度$a$（绿）指向圆心。它们的水平分量，就是投影$Q$的速度和加速度。

此刻$Q$在平衡位置左边，正往左走，加速度却指向平衡位置。所以它越走越慢，到${x=-A}$就折回来。

## 例题

### 例 1　由初位置和初速度写出运动

质量$0.50\,\mathrm{kg}$的物块连在劲度系数$50\,\mathrm{N/m}$的弹簧上，在光滑水平面上振动。${t=0}$时，它在平衡位置右边$0.10\,\mathrm m$处，以$1.0\,\mathrm{m/s}$的速度向左运动。写出$x(t)$，并求它第一次经过平衡位置的时刻。

**为什么想到这么做**：物块只受:term[线性回复力]{id="physics.oscillations-waves.restoring-force"}，运动是${x=A\cos(\omega_0t+\varphi)}$。:term[振幅]{id="physics.oscillations-waves.amplitude"}和:term[初相]{id="physics.oscillations-waves.initial-phase"}由初位置和初速度定。取向右为正，${x_0=0.10\,\mathrm m}$，${v_0=-1.0\,\mathrm{m/s}}$。

**推导**：先求$\omega_0$和$A$。

$$
\omega_0=\sqrt{\frac{50}{0.50}}=10\,\mathrm{rad/s},\qquad \frac{v_0}{\omega_0}=-0.10\,\mathrm m,
$$

$$
A=\sqrt{0.10^2+0.10^2}\,\mathrm m\approx0.141\,\mathrm m .
$$

再求$\varphi$。${\cos\varphi=\frac{x_0}A=\frac{\sqrt2}2}$，${\sin\varphi=-\frac{v_0}{\omega_0A}=\frac{\sqrt2}2}$，所以${\varphi=\frac\pi4}$：

$$
x=0.141\cos\Bigl(10t+\frac\pi4\Bigr)\,\mathrm m .
$$

在:term[参考圆]{id="physics.oscillations-waves.reference-circle"}上，点从$45^\circ$出发，逆时针转。转到$90^\circ$时，投影第一次到达原点，用时

$$
\frac{\pi/4}{10}\,\mathrm s\approx0.0785\,\mathrm s .
$$

这是八分之一个:term[周期]{id="physics.oscillations-waves.period"}。在同一处由静止放开的话，要四分之一个周期才到。向左推的这一把，省去了一半的时间。它也让物块振得更远，振幅不是$0.10\,\mathrm m$，是$0.141\,\mathrm m$。

## 常见误区

- 「:term[振幅]{id="physics.oscillations-waves.amplitude"}越大，路越长，振动就越慢。」只受:term[线性回复力]{id="physics.oscillations-waves.restoring-force"}时，:term[周期]{id="physics.oscillations-waves.period"}$2\pi\sqrt{m/k}$和振幅无关。周期随振幅变化，说明回复力不是线性的，第 7 题的${F=-cx^3}$就是这样。
- 「:term[初相]{id="physics.oscillations-waves.initial-phase"}由开始时的位置决定。」就算知道了振幅，初位置也只定出$\cos\varphi$，还要看初速度的方向。同样从${x_0=\frac A2}$出发，向正方向运动时${\varphi=-\frac\pi3}$，向负方向运动时${\varphi=\frac\pi3}$。
