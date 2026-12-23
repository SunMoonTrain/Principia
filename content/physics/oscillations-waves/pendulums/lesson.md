---
id: physics.oscillations-waves.pendulums
title: |
  单摆与复摆
goal: |
  会在小角度近似下求单摆和复摆的周期，并估计大振幅时周期的修正。
prerequisites: [physics.oscillations-waves.simple-harmonic-motion, physics.newtonian-mechanics.rotation-law, physics.newtonian-mechanics.rotational-energy, math.calculus.improper-unbounded]
minutes: 36
summary: |
  小角度时单摆$T=2\pi\sqrt{l/g}$，复摆$T=2\pi\sqrt{I/(mgd)}$；振幅大了周期变长。
status: reviewed
---

## 这一节要回答的问题

把一个铁环挂在墙上的钉子上，轻轻一推，它就来回摆。记下来回一次的时间。

现在把环剪开，去掉下面的一半，只留上半个圆弧，让弧的中点仍旧挂在钉子上。它轻了一半，重心（center of gravity）也离钉子近多了。再轻轻推一下，它摆得比整个环快，还是慢？

答案是一样快。剪得只剩一小段弧，也还是一样快。为什么？

## 讲解

### 单摆

铁环的形状太复杂。先看最简单的摆，全部质量都集中在一个点上。

::anchor{id="def-simple-pendulum"}
一根不能伸长、质量不计的细线（或硬杆），上端挂在固定的悬点上，能自由转动，下端连着一个可以看成质点的小球，小球在竖直平面里摆动，这样的装置叫作:term[单摆]{id="physics.oscillations-waves.simple-pendulum"}（simple pendulum）。线（杆）长$l$叫作摆长，线（杆）和竖直方向的夹角$\theta$叫作摆角。

读法：一个质点，沿着半径为$l$的圆弧来回走。

为什么这样定义：真实的摆，摆球有大小，线有质量，还受空气的阻碍。把这些都略去，决定它怎样运动的，就只剩下$l$、$g$和开始时的状态。

边界情况有两种：

- 摆球不够小，或者杆的质量不能忽略，要当作下面的:term[复摆]{id="physics.oscillations-waves.compound-pendulum"}（compound pendulum）处理。
- 细线只能拉，不能推。从摆角超过$90^\circ$的地方由静止放开，线马上就松了，小球不再沿圆弧走。这样大的摆角要用硬杆，下面的方程不变。

::anchor{id="thm-simple-pendulum"}
定理：空气的影响和悬点的摩擦都不计，线始终绷紧，单摆的摆角满足${\ddot\theta=-\frac gl\sin\theta}$。摆角始终很小时，${\ddot\theta\approx-\frac gl\theta}$，单摆近似做:term[简谐运动]{id="physics.oscillations-waves.simple-harmonic-motion"}（simple harmonic motion），:term[周期]{id="physics.oscillations-waves.period"}（period）近似是${T_0=2\pi\sqrt{\frac lg}}$，和摆球的质量无关，也几乎不随:term[振幅]{id="physics.oscillations-waves.amplitude"}（amplitude）变。

读法：摆得小的时候，来回一次要多久，只看摆多长、重力加速度多大。

:::proof
**证明思路**：对悬点用[转动定律](lesson:physics.newtonian-mechanics.rotation-law#thm-rotation-law)（law of rotation），小球的转动惯量（moment of inertia）是${I=ml^2}$。

线的拉力过悬点，没有力矩（torque）。重力的力矩是$-mgl\sin\theta$，负号表示它总要把小球转回最低点。所以

$$
ml^2\ddot\theta=-mgl\sin\theta .
$$

约去$ml^2$，就是第一个方程。摆角用弧度，很小时${\sin\theta=\theta+o(\theta)}$，略去高阶小量，就是[简谐运动](lesson:physics.oscillations-waves.simple-harmonic-motion#thm-shm-solution)的方程，${\omega_0=\sqrt{g/l}}$。
:::

质量是约掉的：重力和惯性都和$m$成正比。

### 复摆

铁环没有哪一点可以当作摆球，它整个都在动。

::anchor{id="def-compound-pendulum"}
绕水平的固定转轴摆动的刚体（rigid body）叫作:term[复摆]{id="physics.oscillations-waves.compound-pendulum"}（compound pendulum），也叫物理摆（physical pendulum）。记刚体的质量为$m$、对转轴的转动惯量为$I$，转轴到质心（center of mass）的距离为$d$。

读法：任何硬的东西，穿一根横轴挂起来，能来回摆，就是复摆。

为什么这样定义：真实的摆都是有大小的物体。:term[单摆]{id="physics.oscillations-waves.simple-pendulum"}只是${I=ml^2}$、${d=l}$的特例。

边界情况：转轴过质心，${d=0}$。这时重力对转轴没有力矩，刚体停在什么方向都行，不会摆动。

::anchor{id="thm-compound-pendulum"}
定理：转轴光滑，空气的影响不计，${d>0}$。摆角始终很小时，复摆近似做:term[简谐运动]{id="physics.oscillations-waves.simple-harmonic-motion"}，:term[周期]{id="physics.oscillations-waves.period"}近似是${T=2\pi\sqrt{\frac I{mgd}}=2\pi\sqrt{\frac{I_{\mathrm C}+md^2}{mgd}}}$，$I_{\mathrm C}$是对过质心、平行于转轴的轴的转动惯量。它和摆长为$\frac I{md}$的单摆周期相同，$\frac I{md}$叫作等效摆长（equivalent length）。

读法：每个复摆，都有一个和它摆得一样快的单摆。等效摆长就是这个单摆的摆长。

:::proof
**证明思路**：$\theta$是转轴到质心的连线和竖直方向的夹角。重力作用在质心，对转轴的力矩是$-mgd\sin\theta$。由转动定律，

$$
I\ddot\theta=-mgd\sin\theta\approx-mgd\,\theta ,
$$

所以${\omega_0=\sqrt{\frac{mgd}I}}$。再由[平行轴定理](lesson:physics.newtonian-mechanics.rotational-energy#thm-parallel-axis)（parallel axis theorem），${I=I_{\mathrm C}+md^2}$。
:::

把等效摆长拆开看：

$$
\frac I{md}=d+\frac{I_{\mathrm C}}{md} .
$$

只要质量不全在过质心的那条轴上，$I_{\mathrm C}$就是正的，等效摆长比$d$长。所以复摆比摆长为$d$的单摆摆得慢。重力不光要移动质心，还要让刚体转起来。

### 大振幅时的周期

摆角不小时，$\sin\theta$不能再换成$\theta$，来回一次的时间要用积分来写。

::anchor{id="thm-large-amplitude"}
定理：空气的影响和悬点的摩擦都不计。:term[振幅]{id="physics.oscillations-waves.amplitude"}为$\theta_0$（${0<\theta_0<\pi}$，超过$90^\circ$时摆线换成质量不计的硬杆）的:term[单摆]{id="physics.oscillations-waves.simple-pendulum"}，:term[周期]{id="physics.oscillations-waves.period"}是${T=4\sqrt{\frac l{2g}}\int_0^{\theta_0}\frac{\dd\theta}{\sqrt{\cos\theta-\cos\theta_0}}}$。这个反常积分（improper integral）收敛。$\theta_0$不大时，${T\approx T_0\Bigl(1+\frac{\theta_0^2}{16}\Bigr)}$，${T_0=2\pi\sqrt{\frac lg}}$是小角度时的周期。

读法：摆得越开，来回一次越久。振幅不大时，多出的比例约和振幅的平方成正比，几乎看不出来。

:::proof
**证明思路**：分三步。

先求角速度。线的拉力不做功，所以[机械能守恒](lesson:physics.newtonian-mechanics.rotational-energy)（conservation of mechanical energy）。势能零点取在悬点的高度，

$$
\frac12ml^2\dot\theta^2-mgl\cos\theta=-mgl\cos\theta_0 .
$$

从最低点摆到$\theta_0$的这一段，$\dot\theta$是正的：

$$
\dot\theta=\sqrt{\frac{2g}l}\sqrt{\cos\theta-\cos\theta_0} .
$$

再求时间。左右对称，去和回也对称，所以这一段正好用四分之一个周期，${\frac T4=\int_0^{\theta_0}\frac{\dd\theta}{\dot\theta}}$。

最后看收敛。快到$\theta_0$时，摆越走越慢，被积函数无界。那里$\cos\theta-\cos\theta_0$约为$\sin\theta_0\,(\theta_0-\theta)$，所以被积函数和$(\theta_0-\theta)^{-1/2}$同阶。由[无界函数的反常积分](lesson:math.calculus.improper-unbounded#thm-power-unbounded)里幂函数的结论和比较判别法（comparison test），积分收敛。

$\frac1{16}$从哪里来，见第 5 题。
:::

边界情况：$\theta_0$正好是$\pi$时，定理不管，见第 8 题。

周期会随振幅变，所以摆钟要保持小而稳定的振幅，才走得准。

## 几何图像

![左图是单摆摆到最高点、速度为零的时刻：摆线和竖直方向成 θ 角，小球受重力 mg 和线的拉力 T；把重力分解成沿线的 mg cosθ 和沿圆弧切线的 mg sinθ，T 和 mg cosθ 大小相等，切向的 mg sinθ 指向平衡位置。箭头的长短按同一比例画。右图是复摆：刚体绕过 O 点的水平轴摆动，质心 C 到 O 的距离是 d，OC 和竖直方向成 θ 角，重力 mg 作用在 C 上](pendulums.svg)

左图画的是:term[单摆]{id="physics.oscillations-waves.simple-pendulum"}摆到最高点的时刻，速度为零。这时线的拉力正好和重力沿线的分力抵消。剩下的切向分力$mg\sin\theta$把小球拉向平衡位置，它就是这里的:term[回复力]{id="physics.oscillations-waves.restoring-force"}（restoring force）。

右图是:term[复摆]{id="physics.oscillations-waves.compound-pendulum"}。重力对转轴$O$的力臂（moment arm）是$d\sin\theta$。

## 例题

### 例 1　挂在钉子上的圆环

质量为$M$、半径${R=0.25\,\mathrm m}$的均匀细圆环挂在钉子上，钉子穿过环上一点。环在竖直平面里小幅摆动，摩擦不计，$g$取$9.8\,\mathrm{m/s^2}$。求:term[周期]{id="physics.oscillations-waves.period"}。

**为什么想到这么做**：圆环是:term[复摆]{id="physics.oscillations-waves.compound-pendulum"}。钉子是转轴，圆心是质心，所以${d=R}$。对钉子的转动惯量，用平行轴定理求。

**推导**：细圆环对过圆心、垂直于环面的轴，${I_{\mathrm C}=MR^2}$，所以${I=MR^2+MR^2=2MR^2}$。

$$
T=2\pi\sqrt{\frac{2MR^2}{MgR}}=2\pi\sqrt{\frac{2R}g}=2\pi\sqrt{\frac{0.50}{9.8}}\,\mathrm s\approx1.42\,\mathrm s .
$$

它和摆长等于直径的:term[单摆]{id="physics.oscillations-waves.simple-pendulum"}一样，和质量无关。

再看开头剪开的环，剩下的弧以钉子为中点。取弧上的一小段，它和钉子对圆心张的角是$\varphi$。

- 由余弦定理，它到钉子的距离的平方是$2R^2(1-\cos\varphi)$。
- 弧静止下垂时，它比钉子低$R(1-\cos\varphi)$。

不管是哪一小段，前一个数总是后一个数的$2R$倍。各乘上这一小段的质量，再加起来。前一个加成对钉子的转动惯量$I$，后一个加成总质量乘质心比钉子低的距离，也就是$md$。所以

$$
I=2R\cdot md,\qquad \frac I{md}=2R .
$$

弧剪成多长，等效摆长都是直径，周期都是$1.42\,\mathrm s$。剪掉一半，重力的力矩小了，转动惯量也按同样的比例小了，两者正好抵消。

### 例 2　摆角大了，周期变长多少

摆长$1.00\,\mathrm m$的:term[单摆]{id="physics.oscillations-waves.simple-pendulum"}，$g$取$9.80\,\mathrm{m/s^2}$。:term[振幅]{id="physics.oscillations-waves.amplitude"}分别是$30^\circ$和$90^\circ$时，:term[周期]{id="physics.oscillations-waves.period"}各是多少？

**为什么想到这么做**：先算小角度的$T_0$，再用${T\approx T_0\bigl(1+\frac{\theta_0^2}{16}\bigr)}$估计。估计得准不准，拿反常积分的数值来对。

**推导**：${T_0=2\pi\sqrt{\frac{1.00}{9.80}}\,\mathrm s\approx2.007\,\mathrm s}$。

- $30^\circ$就是${\theta_0\approx0.524}$，估计是${2.007\times(1+0.0171)\approx2.041\,\mathrm s}$。数值积分得$2.042\,\mathrm s$。
- $90^\circ$就是${\theta_0\approx1.571}$，估计是$2.317\,\mathrm s$。数值积分得$2.369\,\mathrm s$。

摆到$30^\circ$，周期只长了不到$2\%$，估计式也很准。摆到$90^\circ$，周期长了约$18\%$，估计式就只能看个大概。

## 常见误区

- 「:term[复摆]{id="physics.oscillations-waves.compound-pendulum"}就像摆长为$d$的:term[单摆]{id="physics.oscillations-waves.simple-pendulum"}。」等效摆长是$\frac I{md}$，一般比$d$长，复摆摆得更慢。例 1 的圆环，$d$是半径，等效摆长却是直径。
- 「单摆的:term[周期]{id="physics.oscillations-waves.period"}和:term[振幅]{id="physics.oscillations-waves.amplitude"}完全无关。」这只在摆角很小时近似成立。
