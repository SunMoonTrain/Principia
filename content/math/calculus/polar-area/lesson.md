---
id: math.calculus.polar-area
title: |
  极坐标与极坐标下的面积
goal: |
  会在极坐标和直角坐标之间换算，并求极坐标曲线围成的面积。
prerequisites: [math.calculus.area-between-curves]
minutes: 19
summary: |
  $x=r\cos\theta$，$y=r\sin\theta$；极坐标下的面积微元是细扇形$\frac12r^2\,\dd\theta$。
status: reviewed
---

## 这一节要回答的问题

设想一种草坪喷头。它朝正前方喷得最远，越往后喷得越近，正后方一点也喷不到。和正前方成角$\theta$的方向上，它喷到$4(1+\cos\theta)$米。另一种喷头朝各个方向都喷 4 米。

把各个方向平均起来，第一种也是喷 4 米远。两种喷头浇湿的草坪一样大吗？

第一种喷头浇湿的那一片，边界用「距离和角度」描述，一个式子就够了。用直角坐标写，就麻烦得多。这样描述的曲线，围成的面积怎么求？竖着切成窄条已经不顺手，换成从喷头出发，切成细扇形呢？

## 讲解

### 极坐标

::anchor{id="def-polar-coordinates"}
在平面上取一点$O$，叫作极点（pole），从$O$引一条射线，叫作极轴（polar axis）。平面上异于$O$的点$P$，由距离$r=|OP|$和从极轴逆时针转到$OP$的角$\theta$确定，$(r,\theta)$叫作$P$的:term[极坐标]{id="math.calculus.polar-coordinates"}（polar coordinates），$r$叫作极径（radial coordinate），$\theta$叫作极角（polar angle）。

读法：报一个点的位置，先说有多远，再说朝哪个方向。

为什么这样定义：绕着一点的曲线，用极坐标写往往更简单。以极点为圆心的圆是${r=a}$，从极点出发的射线是${\theta=\alpha}$。绕着极点转的曲线，写成${r=r(\theta)}$。

把极点放在原点，极轴沿$x$轴正方向，两种坐标的关系是${x=r\cos\theta}$，${y=r\sin\theta}$。反过来，${r=\sqrt{x^2+y^2}}$。只要不是极点，极角就由${\cos\theta=\frac xr}$和${\sin\theta=\frac yr}$一起定出，只差$2\pi$的整数倍。物理里极角常写成$\varphi$。

边界情况：极坐标不唯一，$(r,\theta)$和$(r,\theta+2\pi)$是同一个点。极点的${r=0}$，$\theta$取什么都行。这里约定${r\ge0}$。

### 极坐标方程

下面三条曲线里，$a$都是正数。

${r=2a\cos\theta}$是一个圆。两边乘以$r$，得${r^2=2ar\cos\theta}$，也就是

$$
x^2+y^2=2ax,\qquad(x-a)^2+y^2=a^2 .
$$

圆心在$(a,0)$，圆过极点。要${r\ge0}$，$\theta$取在$\bigl[-\frac\pi2,\frac\pi2\bigr]$上，正好把圆走一遍。

${r=a\theta}$（${\theta\ge0}$）是阿基米德螺线（Archimedean spiral）。每转一圈，到极点的距离增加$2\pi a$。

${r=a(1+\cos\theta)}$（${0\le\theta\le2\pi}$）是心形线（cardioid）。${\theta=0}$时离极点最远，是$2a$。${\theta=\pi}$时${r=0}$，曲线在极点处凹进去一个尖。开头第一种喷头浇湿的草坪，边界就是${a=4}$的心形线。

边界情况：同一条曲线，$\theta$的范围取得不同，可能只画出一部分，也可能把一段画两遍。

### 极坐标下的面积

::anchor{id="thm-polar-area"}
**定理**　设$r(\theta)$在$[\alpha,\beta]$上:term[连续]{id="math.calculus.continuous"}（continuous）、$r\ge0$，$0<\beta-\alpha\le2\pi$，则曲线$r=r(\theta)$和射线$\theta=\alpha$、$\theta=\beta$围成的图形，面积是$A=\frac12\int_\alpha^\beta r(\theta)^2\,\dd\theta$。

读法：从极点出发，把图形切成许多细扇形。每一片的面积是半径的平方乘圆心角，再取一半。加起来就是整个面积。

道理：用:term[微元法]{id="math.calculus.element-method"}（method of differential elements），这回以$\theta$为:term[积分变量]{id="math.calculus.integration-variable"}（variable of integration）。$[\theta,\theta+\dd\theta]$上的那一片，近似是一个扇形，半径是$r(\theta)$，圆心角是$\dd\theta$。

角用弧度量时，扇形的面积是半径的平方乘圆心角的一半。所以面积的:term[微元]{id="math.calculus.differential-element"}（differential element）是

$$
\dd A=\frac12r(\theta)^2\,\dd\theta .
$$

$r$在这一小段上是变的，微元把它当成了不变的。$r$连续，所以误差和$\dd\theta$相比趋于$0$，理由见第 8 题。

现在求心形线${r=a(1+\cos\theta)}$围成的面积。把平方展开，再用${\cos^2\theta=\frac{1+\cos2\theta}2}$。求导可以验证${\bigl(\frac{\sin2\theta}2\bigr)'=\cos2\theta}$。积一整圈，$\cos\theta$和$\cos2\theta$的积分都是$0$，所以

$$
A=\frac{a^2}2\int_0^{2\pi}\bigl(1+2\cos\theta+\cos^2\theta\bigr)\dd\theta=\frac{a^2}2\bigl(2\pi+0+\pi\bigr)=\frac32\pi a^2.
$$

回到开头的两种喷头。第一种的${a=4}$，浇湿$24\pi$平方米，约 75 平方米。第二种浇湿的是半径 4 米的圆，面积$16\pi$平方米，约 50 平方米。平均喷得一样远，前者浇的却是后者的 1.5 倍。

原因在半径的平方。喷得远的方向上多浇的，比喷得近的方向上少浇的多。

行星和太阳的连线扫过的面积，也是这样一片片加起来的。:term[开普勒第二定律]{id="physics.newtonian-mechanics.keplers-second-law"}（Kepler's second law）说，它随时间均匀增加（第 5 题）。

边界情况：条件${\beta-\alpha\le2\pi}$不能丢。螺线转过不止一圈时，靠里的地方被扫过不止一次。积分也把它算了不止一次，得到的就不是图形的面积。$r$出现负值时会怎样，见第 7 题。

## 几何图像

![一条心形线，凹口朝左，凹进去的尖在极点 O 处；从 O 向右画出极轴。从 O 出发画一个很细的扇形，涂成蓝色，它的半径标着 r(θ)，外端旁边标着它的圆心角 dθ；极轴和扇形的一边之间的角标着 θ。图上写着曲线的方程 r = a(1 + cos θ)。](cardioid-sector.svg)

图里是心形线${r=a(1+\cos\theta)}$，从极点出发切成许多细扇形，蓝色的是其中一片。它的圆心角是$\dd\theta$，半径近似是$r(\theta)$，面积约是$\frac12r(\theta)^2\,\dd\theta$。$\theta$从$0$转到$2\pi$，所有细扇形拼成整个图形。

和直角坐标里竖着切的窄条比，这里每一片都从极点出发，越往外越宽。所以同样大的$\dd\theta$，朝右的那些片又长又宽，朝左的那些片很小。

## 例题

### 例 1　过极点的圆

求曲线$r=2a\cos\theta$（$a>0$）围成的面积。

**为什么想到这么做**：讲解里已经知道它是半径为$a$的圆，面积应当是$\pi a^2$，正好用来检验公式。$\theta$取$\bigl[-\frac\pi2,\frac\pi2\bigr]$，这时${r\ge0}$，圆走一遍。$\cos2\theta$的:term[原函数]{id="math.calculus.antiderivative"}（antiderivative）仍用$\frac{\sin2\theta}2$。

**推导**：

$$
\begin{aligned}
A&=\frac12\int_{-\pi/2}^{\pi/2}4a^2\cos^2\theta\,\dd\theta=a^2\int_{-\pi/2}^{\pi/2}\bigl(1+\cos2\theta\bigr)\dd\theta\\
&=a^2\Bigl(\theta+\frac{\sin2\theta}2\Bigr)\Big|_{-\pi/2}^{\pi/2}=\pi a^2.
\end{aligned}
$$

和中学的圆面积一样。极点这回在圆周上，不在圆心，公式照样对。

### 例 2　两条极坐标曲线之间

求在圆$r=3\cos\theta$里面、在心形线$r=1+\cos\theta$外面的那部分面积。

**为什么想到这么做**：和两条曲线之间的面积一样，外面的减里面的。只是:term[微元]{id="math.calculus.differential-element"}换成两个扇形之差$\frac12\bigl(r_1^2-r_2^2\bigr)\dd\theta$。

先求交点。由${3\cos\theta=1+\cos\theta}$得${\cos\theta=\frac12}$，即${\theta=\pm\frac\pi3}$。在这两条射线之间，圆在外面。

**推导**：两个平方之差是

$$
9\cos^2\theta-(1+\cos\theta)^2=8\cos^2\theta-2\cos\theta-1=3+4\cos2\theta-2\cos\theta .
$$

又${(2\sin2\theta)'=4\cos2\theta}$，所以

$$
\begin{aligned}
A&=\frac12\int_{-\pi/3}^{\pi/3}\bigl(3+4\cos2\theta-2\cos\theta\bigr)\dd\theta\\
&=\frac12\Bigl(3\theta+2\sin2\theta-2\sin\theta\Bigr)\Big|_{-\pi/3}^{\pi/3}\\
&=\frac12\Bigl(2\pi+2\sqrt3-2\sqrt3\Bigr)=\pi.
\end{aligned}
$$

圆的半径是$\frac32$，面积是$\frac94\pi$。露在心形线外面的占$\pi$，还不到一半。

## 常见误区

- 「:term[极坐标]{id="math.calculus.polar-coordinates"}下的面积是$\int_\alpha^\beta r(\theta)\,\dd\theta$。」细扇形的面积是$\frac12r^2\,\dd\theta$。看量纲也知道：$r\,\dd\theta$是长度，面积要再乘一个长度。
- 「$\theta$从$0$积到$2\pi$总不会错。」拿例 1 的圆来说，${r=2a\cos\theta}$在${\frac\pi2<\theta<\frac{3\pi}2}$时是负的，定理的条件不满足。照样积一整圈，得到$2\pi a^2$，不是$\pi a^2$。多出来的从哪里来，见第 7 题。
- 「一个点的极坐标是唯一的。」$(1,0)$和$(1,2\pi)$是同一个点，极点的极角更是任意的。从极坐标换到直角坐标，结果只有一个，反过来就不是。
