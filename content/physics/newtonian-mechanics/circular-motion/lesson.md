---
id: physics.newtonian-mechanics.circular-motion
title: |
  圆周运动
goal: |
  会求匀速和变速圆周运动的角速度、向心加速度和切向加速度。
prerequisites: [physics.newtonian-mechanics.kinematics-vectors]
minutes: 28
summary: |
  匀速圆周运动的加速度指向圆心，大小$\frac{v^2}r$；变速时再加切向分量。
status: reviewed
---

## 这一节要回答的问题

赤道上的人坐着不动，其实每秒要随地球转过四百多米，比客机还快。他走的又是圆圈，:term[速度]{id="physics.newtonian-mechanics.velocity"}（velocity）的方向一直在变。可谁也不觉得自己在被甩，为什么？

速度的方向在变，:term[加速度]{id="physics.newtonian-mechanics.acceleration"}（acceleration）就不是零。它指向哪里、有多大？转盘加速或减速时，它又是什么样子？

## 讲解

### 角速度

质点在半径为$r$的圆上运动。以圆心为原点，它的位置由从$x$轴转过的角$\theta(t)$确定：

$$
\vb r=r(\cos\theta,\sin\theta) .
$$

角以弧度计，沿圆周量出的弧长就是${s=r\theta}$。逆时针转过的角算正，顺时针的算负，$s$的正负也跟着变。

::anchor{id="def-angular-velocity"}
角$\theta$对时间的导数（derivative）$\omega=\dv\theta t$叫作:term[角速度]{id="physics.newtonian-mechanics.angular-velocity"}（angular velocity），单位是$\mathrm{rad/s}$。$\omega$不变、又不为零的圆周运动叫作:term[匀速圆周运动]{id="physics.newtonian-mechanics.uniform-circular-motion"}（uniform circular motion），转一圈用的时间是周期$T=\frac{2\pi}{|\omega|}$。

读法：角速度说的是每秒转过多大的角，正负号说往哪边转。

为什么这样定义：转盘上各点转过的角度相同，一个$\omega$就说清了整个转盘转得多快。各点的:term[速率]{id="physics.newtonian-mechanics.speed"}（speed）却不同，离圆心$r$处是

$$
v=\left|\dv st\right|=r|\omega| ,
$$

越靠外越快。

边界情况：「匀速」说的只是速率不变。:term[速度]{id="physics.newtonian-mechanics.velocity"}的方向一直在变，所以匀速圆周运动并不是匀速运动。

### 向心加速度

::anchor{id="thm-centripetal"}
定理（:term[匀速圆周运动]{id="physics.newtonian-mechanics.uniform-circular-motion"}的:term[加速度]{id="physics.newtonian-mechanics.acceleration"}）：匀速圆周运动的加速度指向圆心，大小是${a=\omega^2r=\frac{v^2}r}$。这个加速度叫作:term[向心加速度]{id="physics.newtonian-mechanics.centripetal-acceleration"}（centripetal acceleration）。

:::proof
**证明思路**：取${\theta=\omega t}$，对$\vb r=r(\cos\omega t,\sin\omega t)$求导。由链式法则（chain rule），

$$
\vb v=r\omega(-\sin\omega t,\cos\omega t) .
$$

它和$\vb r$垂直，沿着圆的切线（tangent line）。再求一次导数，

$$
\vb a=-r\omega^2(\cos\omega t,\sin\omega t)=-\omega^2\vb r .
$$

$\vb a$的方向和$\vb r$相反，也就是指向圆心。
:::

读法：:term[速度]{id="physics.newtonian-mechanics.velocity"}这个箭头长短不变，只是不停地转方向。向心加速度说的，就是它转方向转得多急。

不求导也看得出来。箭头和半径一起转，$\Delta t$里转过的角是$\omega\Delta t$（取逆时针转）。箭头长$v$，所以改变量约为$v\omega\Delta t$，方向垂直于速度、指向圆心。除以$\Delta t$，就是${a=v\omega=\frac{v^2}r}$。

边界情况：顺时针转动时$\omega$是负的，加速度照样指向圆心，因为${\vb a=-\omega^2\vb r}$里只有$\omega^2$。

### 变速圆周运动

::anchor{id="thm-tangential"}
定理（变速圆周运动的:term[加速度]{id="physics.newtonian-mechanics.acceleration"}）：质点逆时针转动、$\omega$随时间变化时，加速度分成两部分。沿切线、指向前进方向的分量$a_{\mathrm t}=\dv vt=r\alpha$叫作:term[切向加速度]{id="physics.newtonian-mechanics.tangential-acceleration"}（tangential acceleration），其中$\alpha=\dv\omega t$叫作:term[角加速度]{id="physics.newtonian-mechanics.angular-acceleration"}（angular acceleration）。指向圆心的分量$a_{\mathrm n}=\frac{v^2}r$仍是:term[向心加速度]{id="physics.newtonian-mechanics.centripetal-acceleration"}。合加速度的大小是$\sqrt{a_{\mathrm t}^2+a_{\mathrm n}^2}$。

:::proof
**证明思路**：$\theta$是$t$的函数，由链式法则，$\vb v=r\omega(-\sin\theta,\cos\theta)$。再求导，用乘积法则（product rule），

$$
\vb a=r\alpha(-\sin\theta,\cos\theta)+r\omega^2(-\cos\theta,-\sin\theta) .
$$

前一项沿切线，后一项指向圆心。
:::

读法：切向加速度改变:term[速率]{id="physics.newtonian-mechanics.speed"}，向心加速度改变方向，两者互相垂直。向心加速度沿圆的法线，所以也叫法向加速度（normal acceleration）。

合加速度往哪边偏，看速率怎样变：

- ${\dv vt>0}$时，速率在增大，它偏向前方。
- ${\dv vt<0}$时，速率在减小，它偏向后方。
- ${\dv vt=0}$的时刻，切向加速度为零，它才正好指向圆心。

边界情况：速率不是一直不变，也会碰上第三种时刻。人坐着不动、空气的影响又可以忽略时，秋千荡到最低点速率最大，切向加速度正好为零。

质点顺时针转动时，切向加速度仍是$\dv vt$，只是它等于$-r\alpha$。

## 几何图像

![圆周运动的速度和加速度：左边是匀速圆周运动，圆上三个位置的速度 v 都沿切线，加速度 a 都指向圆心 O，大小相同。右边是加速转动的圆周运动，在点 P，速度 v 沿切线；加速度分成沿切线、和速度同向的切向分量 at，以及指向圆心的法向分量 an，合加速度 a 偏向前方，不再指向圆心](circular.svg)

左图是:term[匀速圆周运动]{id="physics.newtonian-mechanics.uniform-circular-motion"}。三个位置上，:term[速度]{id="physics.newtonian-mechanics.velocity"}都沿切线，:term[加速度]{id="physics.newtonian-mechanics.acceleration"}都指向圆心，大小相同。

右图是加速转动，看点$P$。:term[切向加速度]{id="physics.newtonian-mechanics.tangential-acceleration"}$a_{\mathrm t}$和速度同向，:term[向心加速度]{id="physics.newtonian-mechanics.centripetal-acceleration"}$a_{\mathrm n}$指向圆心，合加速度$\vb a$偏向前方。减速时$a_{\mathrm t}$和速度反向，$\vb a$就偏向后方。

## 例题

### 例 1　赤道上一点的向心加速度

地球相对恒星自转一周约$86164\,\mathrm s$，赤道半径约$6.38\times10^6\,\mathrm m$。赤道上一点随地球自转的:term[速率]{id="physics.newtonian-mechanics.speed"}和:term[向心加速度]{id="physics.newtonian-mechanics.centripetal-acceleration"}各是多少？

**为什么想到这么做**：赤道上的点绕地轴做:term[匀速圆周运动]{id="physics.newtonian-mechanics.uniform-circular-motion"}。先求:term[角速度]{id="physics.newtonian-mechanics.angular-velocity"}，再用${v=r\omega}$和${a=\omega^2r}$。

**推导**：角速度是

$$
\omega=\frac{2\pi}{86164\,\mathrm s}\approx7.29\times10^{-5}\,\mathrm{rad/s} .
$$

所以$v=r\omega\approx465\,\mathrm{m/s}$，$a=\omega^2r\approx3.39\times10^{-2}\,\mathrm{m/s^2}$。这个加速度约为$g$的$0.35\%$。

这就回答了开头的问题。拿游乐场的转盘比一比：半径 3 米，4 秒转一圈。它边上的速率只有$4.7\,\mathrm{m/s}$，向心加速度却有$7.4\,\mathrm{m/s^2}$，是赤道上的两百多倍。

让人觉得被甩的，是加速度大，不是速率大。地球转一圈要将近一天，方向拐得太慢了。

不过仪器量得出来。在地面上量:term[重力加速度]{id="physics.newtonian-mechanics.gravitational-acceleration"}（gravitational acceleration），赤道比两极小，这是原因之一。

### 例 2　弯道上加速的汽车

汽车在半径$50\,\mathrm m$的圆弧弯道上行驶。5 秒内，:term[速率]{id="physics.newtonian-mechanics.speed"}从$10\,\mathrm{m/s}$均匀地增大到$20\,\mathrm{m/s}$。速率为$15\,\mathrm{m/s}$时，:term[加速度]{id="physics.newtonian-mechanics.acceleration"}多大，和:term[速度]{id="physics.newtonian-mechanics.velocity"}成多大角？

**为什么想到这么做**：速率均匀增大，:term[切向加速度]{id="physics.newtonian-mechanics.tangential-acceleration"}不变。:term[向心加速度]{id="physics.newtonian-mechanics.centripetal-acceleration"}由当时的速率决定。两者互相垂直，合起来求大小和方向。

**推导**：两个分量是

$$
a_{\mathrm t}=\frac{20-10}5\,\mathrm{m/s^2}=2\,\mathrm{m/s^2},\qquad a_{\mathrm n}=\frac{15^2}{50}\,\mathrm{m/s^2}=4.5\,\mathrm{m/s^2} .
$$

合起来，$a=\sqrt{2^2+4.5^2}\,\mathrm{m/s^2}\approx4.92\,\mathrm{m/s^2}$。它和速度的夹角$\varphi$满足$\tan\varphi=\frac{4.5}2$，$\varphi\approx66^\circ$。

所以加速度偏向弯道内侧，又略微向前。大的一份来自拐弯，踩油门得来的只是小的一份。

## 常见误区

- 「:term[速率]{id="physics.newtonian-mechanics.speed"}越大，:term[向心加速度]{id="physics.newtonian-mechanics.centripetal-acceleration"}一定越大。」还要看拐得急不急。例 1 里，赤道上的人速率约是转盘边上的一百倍，向心加速度却小得多。
- 「圆周运动的:term[加速度]{id="physics.newtonian-mechanics.acceleration"}总指向圆心。」匀速时才总是这样。速率在变时还有切向分量（例 2），只在切向分量为零的时刻才正好指向圆心。
- 「转盘上各点的向心加速度相同。」各点相同的是:term[角速度]{id="physics.newtonian-mechanics.angular-velocity"}，不是向心加速度。哪里大，见第 7 题。
