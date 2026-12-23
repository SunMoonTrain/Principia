---
id: physics.newtonian-mechanics.earth-rotation
title: |
  地球自转的效应
goal: |
  会用离心力和科里奥利力分析地球自转的效应，解释傅科摆和信风的方向。
prerequisites: [physics.newtonian-mechanics.rotating-frames]
minutes: 38
summary: |
  地球自转使重力随纬度变；北半球水平运动向右偏，南半球向左偏。
status: reviewed
---

## 这一节要回答的问题

1851 年，傅科（Léon Foucault）在巴黎挂起一个摆长$67\,\mathrm m$的大摆。它来回摆动，摆动的平面却一点点地顺时针转过去，没有谁推它。

这是地球在自转的证据。可是地球一天就转一圈，巴黎的这个平面转一圈，却要一天多。为什么对不上？

北半球低纬度的海面上，常年吹着东北风。风不从正北吹来，偏要斜着，和这个大摆的转动竟是同一个缘故。

## 讲解

### 重力随纬度的变化

地球相对恒星自转一周约$86164\,\mathrm s$。它的:term[角速度矢量]{id="physics.newtonian-mechanics.angular-velocity-vector"}（angular velocity vector）$\boldsymbol\omega$沿地轴指向北极，大小是${\omega\approx7.29\times10^{-5}\,\mathrm{rad/s}}$。

所以地面是一个:term[转动参考系]{id="physics.newtonian-mechanics.rotating-frame"}（rotating frame）。站在地面上量东西，要算进:term[离心力]{id="physics.newtonian-mechanics.centrifugal-force"}（centrifugal force）。纬度记作$\lambda$，北纬取正，南纬取负。

::anchor{id="thm-effective-gravity"}
定理：把地球当作半径为$R$、:term[质量]{id="physics.newtonian-mechanics.mass"}（mass）球对称分布的球，它对物体的吸引指向地心，大小是$mg_0$。在纬度$\lambda$处相对地面静止的物体，我们量到的:term[重力]{id="physics.newtonian-mechanics.weight"}（weight）是这个吸引和离心力的:term[合力]{id="physics.newtonian-mechanics.net-force"}（net force），离心力的大小是$m\omega^2R\cos\lambda$。赤道上量到的重力比$mg_0$小$m\omega^2R$，两极等于$mg_0$。其余纬度上，铅垂线（plumb line）和指向地心的方向成一个小角，约为$\frac{\omega^2R}{g_0}|\sin\lambda|\cos\lambda$。

:::proof
**证明思路**：物体到地轴的距离是$R\cos\lambda$，离心力的大小就是$m\omega^2R\cos\lambda$。它背离地轴，和指向天顶的半径方向成$|\lambda|$角。把它分成两份：

- 沿半径向外的一份是$m\omega^2R\cos^2\lambda$，抵消一小部分吸引。
- 沿地面指向赤道的一份是$m\omega^2R\cos\lambda|\sin\lambda|$，使合力偏离半径方向。

$\omega^2R$只有$g_0$的千分之几，所以偏角约等于后一份和$mg_0$之比。
:::

读法：秤和铅锤量到的，是地球的吸引被离心力抵掉一点、扳歪一点以后的结果。

赤道上，${\omega^2R\approx0.034\,\mathrm{m/s^2}}$，约为$g$的$0.35\%$（见[圆周运动](lesson:physics.newtonian-mechanics.circular-motion)例 1）。地球又因为自转而鼓成扁球，赤道离地心更远。两者合起来，赤道上的:term[重力加速度]{id="physics.newtonian-mechanics.gravitational-acceleration"}（gravitational acceleration）比两极小约$0.5\%$。

[常见的力](lesson:physics.newtonian-mechanics.common-forces#def-weight)里说，重力就是地面附近地球对物体的吸引。那是不计自转时的近似。照上面的球形模型，这个吸引和量到的重力，大小最多只差$0.35\%$，平常不必区分。

### 地球上的科里奥利力

在纬度$\lambda$处，$\boldsymbol\omega$可以分成两个分量：

- 竖直向上的分量$\omega\sin\lambda$。在南半球它是负的，也就是朝下。
- 水平指向正北的分量$\omega\cos\lambda$。

::anchor{id="thm-earth-coriolis"}
定理：在纬度$\lambda$处以:term[速率]{id="physics.newtonian-mechanics.speed"}（speed）$v'$沿水平方向运动的物体，受的:term[科里奥利力]{id="physics.newtonian-mechanics.coriolis-force"}（Coriolis force）的水平分量大小是$2m\omega v'|\sin\lambda|$，北半球指向它前进方向的右边，南半球指向左边，赤道上为零。以速率$v'$竖直下落的物体，受的科里奥利力指向东，大小是$2m\omega v'\cos\lambda$。

:::proof
**证明思路**：先看水平运动。$\boldsymbol\omega$的水平分量和$\vb v'$的叉积（cross product）沿竖直方向，不影响水平运动。竖直分量给出的力是

$$
-2m\omega\sin\lambda\,\uv u\times\vb v' ,
$$

$\uv u$是竖直向上的单位矢量。从上往下看，$\uv u\times\vb v'$是把$\vb v'$逆时针转$90^\circ$，指向左边。加上负号，就指向右边。在南半球$\sin\lambda$是负的，方向反过来。

再看竖直下落。这时只有$\boldsymbol\omega$的水平分量起作用。指向北的矢量叉乘向下的矢量，得到指向西的矢量。加上负号，就指向东。
:::

读法：在北半球，水平运动的东西往右偏，朝哪个方向走都一样。在南半球往左偏。正在下落的东西，往东偏。

### 傅科摆和信风

::anchor{id="def-foucault-pendulum"}
摆线很长、摆球很重、能朝任何方向摆动的单摆，叫作:term[傅科摆]{id="physics.newtonian-mechanics.foucault-pendulum"}（Foucault pendulum）。

读法：它是一个能摆上很久、朝哪个方向摆都行的摆。

为什么这样定义：摆线长、摆球重，空气的影响相对小，一连能摆上几个小时。摆动平面转得很慢，要摆这么久才看得出来。

边界情况：普通的单摆也受:term[科里奥利力]{id="physics.newtonian-mechanics.coriolis-force"}，可是没摆多久就停了，来不及看出来。

::anchor{id="thm-foucault"}
定理：在纬度$\lambda$处，摆幅不大、不计空气的影响时，傅科摆摆动的平面以:term[角速度]{id="physics.newtonian-mechanics.angular-velocity"}（angular velocity）$\omega|\sin\lambda|$绕竖直方向转动，北半球从上往下看是顺时针，南半球是逆时针，赤道上不转。

:::proof
**证明思路**：摆球几乎在水平面里运动。由地球上的科里奥利力的定理，只有$\boldsymbol\omega$的竖直分量影响它的水平运动。:term[离心力]{id="physics.newtonian-mechanics.centrifugal-force"}已经算进了:term[重力]{id="physics.newtonian-mechanics.weight"}。

所以在北半球，摆球就像在一个以$\omega\sin\lambda$逆时针转动的转盘上，$\omega^2$那么小的项不计。

在转盘外的:term[惯性系]{id="physics.newtonian-mechanics.inertial-frame"}（inertial frame）里看，摆不受侧向的:term[力]{id="physics.newtonian-mechanics.force"}（force），摆动平面不变。在转盘上看，平面就以同样的角速度顺时针转。
:::

读法：脚下的地面在原地打转，摆却不跟着转。地面原地打转的快慢，就是$\boldsymbol\omega$的竖直分量。

最容易想的是北极。在那里地轴就是竖直方向。从惯性系看，摆动平面根本不动，是地球在它下面转。

大范围的风也这样偏转。赤道附近的空气受热上升，两边的空气流过来补充。

- 北半球的空气向南流，向右偏，就从东北吹来。
- 南半球的空气向北流，向左偏，就从东南吹来。

这就是信风（trade winds）的方向。海上的东北风和巴黎的大摆，都是被同一个科里奥利力推歪的。北半球的台风往哪边转，也是这个道理，见第 8 题。

## 几何图像

![左图：地球自转的角速度 ω 沿地轴指向北极，在北纬 λ 处写成首尾相接的两个分量，竖直向上的 ω sin λ 和水平指向正北的 ω cos λ。右图：从赤道上空看，南北纬 30° 附近的空气流向赤道，北半球的向右偏，南半球的向左偏](earth.svg)

左图里，:term[角速度矢量]{id="physics.newtonian-mechanics.angular-velocity-vector"}在北纬$\lambda$处分成竖直的$\omega\sin\lambda$（蓝）和水平的$\omega\cos\lambda$（绿）。水平运动受的侧向:term[科里奥利力]{id="physics.newtonian-mechanics.coriolis-force"}，只来自竖直分量。

右图里，流向赤道的空气都偏向西，成了东北信风和东南信风。

## 例题

### 例 1　落体偏东

在赤道上，从$100\,\mathrm m$高的塔顶由静止释放一个小球，不计空气，$g$取$9.8\,\mathrm{m/s^2}$。小球落在塔顶正下方的哪一侧，偏多远？

**为什么想到这么做**：下落时:term[科里奥利力]{id="physics.newtonian-mechanics.coriolis-force"}指向东，比:term[重力]{id="physics.newtonian-mechanics.weight"}小得多。所以先按自由落体取${v'=gt}$，再算向东的:term[位移]{id="physics.newtonian-mechanics.displacement"}（displacement）。

**推导**：赤道上${\cos\lambda=1}$，向东的:term[加速度]{id="physics.newtonian-mechanics.acceleration"}（acceleration）是$2\omega gt$。从静止开始求两次原函数（antiderivative），向东的:term[速度]{id="physics.newtonian-mechanics.velocity"}（velocity）是$\omega gt^2$，位移是$\frac13\omega gt^3$。

下落的时间是${t=\sqrt{\frac{2h}g}\approx4.52\,\mathrm s}$，所以偏东约

$$
\frac13\times7.29\times10^{-5}\times9.8\times4.52^3\,\mathrm m\approx2.2\times10^{-2}\,\mathrm m .
$$

从三十来层楼那么高落下，只偏两厘米。平时一点微风带来的偏差都比它大，难怪没有人留意。

在:term[惯性系]{id="physics.newtonian-mechanics.inertial-frame"}里看，也该偏东。塔顶离地轴比塔底远，向东的速度比塔底大。小球带着它下落，就落到了塔底的东边。

### 例 2　巴黎的傅科摆

巴黎在北纬$48.9^\circ$。那里的:term[傅科摆]{id="physics.newtonian-mechanics.foucault-pendulum"}，摆动平面转一圈要多少小时？地球自转一周取$86164\,\mathrm s$。

**为什么想到这么做**：平面转动的:term[角速度]{id="physics.newtonian-mechanics.angular-velocity"}是$\omega\sin\lambda$，转一圈的时间就是自转一周的时间除以$\sin\lambda$。

**推导**：转一圈的时间是

$$
\frac{86164\,\mathrm s}{\sin48.9^\circ}\approx1.14\times10^5\,\mathrm s ,
$$

约$31.8$小时，每小时转约$11.3^\circ$。

开头的问题有了答案。巴黎的竖直方向和地轴不平行，斜着一个角。让地面原地打转的，只是$\boldsymbol\omega$的竖直分量。它约是$\omega$的四分之三，所以转一圈要一天多。

## 常见误区

- 「北半球洗手池里的水，总是逆时针流进下水口。」那里:term[科里奥利力]{id="physics.newtonian-mechanics.coriolis-force"}带来的:term[加速度]{id="physics.newtonian-mechanics.acceleration"}，只有:term[重力加速度]{id="physics.newtonian-mechanics.gravitational-acceleration"}的百万分之一左右。池子的形状、水原来的旋转，影响都大得多，所以哪个方向都可能。
- 「赤道上的物体不受科里奥利力。」赤道上水平运动的物体不左右偏，可是下落的物体偏东（例 1）。
- 「:term[傅科摆]{id="physics.newtonian-mechanics.foucault-pendulum"}的摆动平面转动，说明有什么东西在推摆。」科里奥利力是地面在转动才加上的，没有施加它的物体。在北极，从:term[惯性系]{id="physics.newtonian-mechanics.inertial-frame"}看，平面根本不动。
