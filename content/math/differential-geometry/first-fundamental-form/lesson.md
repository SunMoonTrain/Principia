---
id: math.differential-geometry.first-fundamental-form
title: |
  第一基本形式
goal: |
  会求曲面的第一基本形式，用它计算曲面上曲线的长度、夹角和区域的面积，并判断两张曲面能否局部等距地对应。
prerequisites: [math.differential-geometry.regular-surfaces, math.linear-algebra.quadratic-forms]
minutes: 29
summary: |
  曲面上的长度、角度、面积都只由第一基本形式的$E$、$F$、$G$算出。
status: reviewed
---

## 这一节要回答的问题

照罗盘上一个斜的方向（如东北）一直开船，航线在墨卡托投影（Mercator projection）的航海图上是直线。画在地球仪上，它却绕着北极转个不停。船上只记着经度、纬度，怎样算出航线和经线的夹角、航程有多长？

一张纸能卷成圆筒，纸上画的图形边长、角度都不变。两张曲面什么时候能这样对应起来？

## 讲解

### 从经纬度算航程

把地球看成半径为$a$的球，用余纬（colatitude）$\theta$（到北极的角）和经度$\varphi$写成

$$
\vb r(\theta,\varphi)=(a\sin\theta\cos\varphi,\ a\sin\theta\sin\varphi,\ a\cos\theta),
$$

同[参数曲面与曲面面积](lesson:math.vector-calculus.parametric-surfaces)例 1。两极以外，它在每一点附近都是:term[局部参数化]{id="math.differential-geometry.local-parametrization"}（local parametrization）。

航线是$\vb r\bigl(\theta(t),\varphi(t)\bigr)$，由链式法则（chain rule），速度是$\theta'\vb r_\theta+\varphi'\vb r_\varphi$。${\vb r_\theta\perp\vb r_\varphi}$，长度是$a$和$a\sin\theta$，所以速率的平方是

$$
a^2\theta'^2+a^2\sin^2\theta\,\varphi'^2.
$$

北纬$60^\circ$的纬线上${\theta=\frac\pi6}$，绕一圈长${2\pi a\sin\frac\pi6=\pi a}$，只有赤道的一半。

### 第一基本形式

::anchor{id="def-first-fundamental-form"}
设$\vb r(u,v)$是:term[正则曲面]{id="math.differential-geometry.regular-surface"}（regular surface）$S$的:term[局部参数化]{id="math.differential-geometry.local-parametrization"}，${E=\vb r_u\cdot\vb r_u}$，${F=\vb r_u\cdot\vb r_v}$，${G=\vb r_v\cdot\vb r_v}$。切平面（tangent plane）$T_pS$上的向量${\vb w=\xi\vb r_u+\eta\vb r_v}$，长度的平方${\mathrm I(\vb w)=E\xi^2+2F\xi\eta+G\eta^2}$叫作$S$的:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}（first fundamental form），常写成${\mathrm I=E\,\dd u^2+2F\,\dd u\,\dd v+G\,\dd v^2}$，$E$、$F$、$G$是它的系数。

读法：第一基本形式就是:term[切向量]{id="math.differential-geometry.tangent-vector"}（tangent vector）长度的平方，用坐标$\xi$、$\eta$写出来。

为什么这样定义：长度、角度、面积都只由它算出（见下面的定理）。它是$\xi$、$\eta$的二次型（quadratic form），矩阵是$\begin{pmatrix}E&F\\F&G\end{pmatrix}$。$\vb r_u$、$\vb r_v$线性无关（linearly independent）。所以${(\xi,\eta)\ne(0,0)}$时${\mathrm I(\vb w)=|\vb w|^2>0}$，它正定（positive definite）。

边界情况：球面的经纬参数在北极有${\vb r_\varphi=\vb 0}$，不再线性无关。这时${G=a^2\sin^2\theta=0}$，$\mathrm I$只是半正定（positive semidefinite）的。

换参数，系数会变：平面的直角坐标给出${\mathrm I=\dd x^2+\dd y^2}$，极坐标（polar coordinates）给出${\mathrm I=\dd\rho^2+\rho^2\,\dd\psi^2}$。可$\mathrm I(\vb w)$总是$\vb w\cdot\vb w$，量出的长度不变。

### 长度、夹角和面积

::anchor{id="thm-length-angle-area"}
**定理**　设${\vb r:U\to\R^3}$是:term[正则曲面]{id="math.differential-geometry.regular-surface"}的:term[局部参数化]{id="math.differential-geometry.local-parametrization"}，:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}的系数是$E$、$F$、$G$。(1) $u(t)$、$v(t)$导数连续时，曲线$\vb r\bigl(u(t),v(t)\bigr)$（${t_0\le t\le t_1}$）的长度是$\int_{t_0}^{t_1}\sqrt{Eu'^2+2Fu'v'+Gv'^2}\,\dd t$。(2) 非零:term[切向量]{id="math.differential-geometry.tangent-vector"}$\vb w_1$、$\vb w_2$的坐标是$(\xi_1,\eta_1)$、$(\xi_2,\eta_2)$，记${\mathrm I(\vb w_1,\vb w_2)=E\xi_1\xi_2+F(\xi_1\eta_2+\xi_2\eta_1)+G\eta_1\eta_2}$，它就是$\vb w_1\cdot\vb w_2$，两者的夹角$\beta$满足${\cos\beta=\frac{\mathrm I(\vb w_1,\vb w_2)}{\sqrt{\mathrm I(\vb w_1)\,\mathrm I(\vb w_2)}}}$。(3) 区域${D\subseteq U}$的像$\vb r(D)$，面积是$\iint_D\sqrt{EG-F^2}\,\dd u\,\dd v$。

读法：知道$E$、$F$、$G$，长度、角度、面积就都算得出。

:::proof
**证明思路**：(1) 速度$u'\vb r_u+v'\vb r_v$的长度是$\sqrt{\mathrm I}$，再用弧长（arc length）公式。(2) 展开$\vb w_1\cdot\vb w_2$，再用点积（dot product）求夹角。(3) 由叉积（cross product）的几何意义，

$$
|\vb r_u\times\vb r_v|^2=|\vb r_u|^2|\vb r_v|^2-(\vb r_u\cdot\vb r_v)^2=EG-F^2,
$$

代进[参数曲面与曲面面积](lesson:math.vector-calculus.parametric-surfaces#thm-surface-area)的面积公式。
:::

::anchor{id="def-rhumb-line"}
球面上（两极除外）和每条经线都交成同一个角$\alpha$的曲线，叫作:term[恒向线]{id="math.differential-geometry.rhumb-line"}（rhumb line），也叫斜航线（loxodrome）。

为什么起名：照罗盘的一个方向开船，走的就是它，不用计算。边界情况：${\alpha=0}$是经线，${\alpha=\frac\pi2}$是纬线。

旁白：连接两点的曲线长度的:term[下确界]{id="math.analysis.infimum"}（infimum）叫两点在曲面上的距离。曲面连成一片时，它满足拓扑里:term[度量]{id="math.topology.metric"}（metric）的条件，这里不证。

### 局部等距

把纸卷成半径为$a$的圆筒，纸上的点$(x,y)$卷到

$$
\tilde{\vb r}(x,y)=\Bigl(a\cos\frac xa,\ a\sin\frac xa,\ y\Bigr).
$$

$\tilde{\vb r}_x$、$\tilde{\vb r}_y$是互相垂直的单位向量。所以这组参数下，圆柱面的:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}也是$\dd x^2+\dd y^2$，和平面一样。

::anchor{id="def-wide-parametrization"}
从这一节起，满足:term[正则曲面]{id="math.differential-geometry.regular-surface"}的[定义](lesson:math.differential-geometry.regular-surfaces#def-regular-surface)里 (1)–(4)、像落在正则曲面$S$上的${\vb r:U\to\R^3}$，也叫$S$的:term[局部参数化]{id="math.differential-geometry.local-parametrization"}。放宽的只是一条：像不必恰好是$S$落在某个小球里的部分，例如卷纸用的竖条。像里每一点附近，$S$落在某个小球里的部分仍在像里，这里不证。所以只用到 (1)–(4) 的论证照样成立，如[正则曲面与切平面](lesson:math.differential-geometry.regular-surfaces)第 6 题。

::anchor{id="def-local-isometry"}
设$S$、$\tilde S$是正则曲面，$V$是$S$的某个局部参数化的像，$f$把$V$一一对应到$\tilde S$的一部分上。若$f$把$V$里每条导数连续的曲线，都变成一样长、导数也连续的曲线，就说$f$是:term[局部等距]{id="math.differential-geometry.local-isometry"}（local isometry）。$S$的每一点都在某个这样的$V$里，反过来也一样时，说$S$和$\tilde S$局部等距。

读法：曲面上的生物只会量曲面上的长度，在局部等距的两块上分不出区别。

为什么只要求局部：纸卷成圆筒时两条边粘到了一起，整张平面卷上去不是一一对应。反例：${(x,y)\mapsto(2x,y)}$把平面一一对应到自己，却把横向的线段拉长一倍。

::anchor{id="thm-same-first-form"}
**定理**　设$\vb r$、$\tilde{\vb r}$分别是正则曲面$S$、$\tilde S$的局部参数化，定义在同一个$U$上。若在$U$的每一点都有${E=\tilde E}$、${F=\tilde F}$、${G=\tilde G}$，则$\tilde{\vb r}\circ\vb r^{-1}$是$\vb r(U)$上的局部等距。

读法：同一组参数下第一基本形式相同，长度就处处对得上。

:::proof
**证明思路**：$\vb r(U)$里的曲线$\vb r\bigl(u(t),v(t)\bigr)$被变成$\tilde{\vb r}\bigl(u(t),v(t)\bigr)$。$u(t)$、$v(t)$导数连续，道理同[正则曲面与切平面](lesson:math.differential-geometry.regular-surfaces)第 6 题。长度公式里只有系数和$u'$、$v'$，所以两条曲线一样长。
:::

平面取${(x,y)\mapsto(x,y,0)}$，圆柱面取$\tilde{\vb r}$。参数都限在竖条${x_0<x<x_0+2\pi a}$里，两边都是放宽后的局部参数化，系数一样。挪动$x_0$，每一点都盖得到，所以平面和圆柱面局部等距。

### 等角

::anchor{id="def-conformal"}
若:term[局部参数化]{id="math.differential-geometry.local-parametrization"}的:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}是${\mathrm I=\mu\,(\dd u^2+\dd v^2)}$，$\mu$处处为正，就说这个参数化是等角的（conformal）。

为什么这样定义：夹角公式里的$\mu$消掉了。:term[切向量]{id="math.differential-geometry.tangent-vector"}的夹角，等于坐标在$uv$平面上的夹角。把$(u,v)$画在纸上当地图，量出的角就是真实的角。

反例：记纬度${\lambda=\frac\pi2-\theta}$，球面的${\mathrm I=a^2(\dd\lambda^2+\cos^2\lambda\,\dd\varphi^2)}$。把$(a\varphi,a\lambda)$画成地图，东西方向放大成$\frac1{\cos\lambda}$倍，南北方向不变，不等角。

## 几何图像

![左右两幅图。左图是地球仪的线框图，北极朝上、略微从上方看：细线画出赤道、北纬 20°、40°、60°、80° 的纬线和每隔 30° 一条的经线，背面的画虚线，顶上标着「北极」，赤道左端标着「赤道」。一条强调色的曲线从赤道上标着「出发点」的圆点出发，一路往东北方向，越往北绕得越紧，盘向北极。右图是墨卡托地图：一个矩形，竖线是每隔 30° 一条的经线，横线是 0°、20°、40°、60°、80° 的纬线，越往上间距越大；同一条强调色的线是从左下方「出发点」到右上方的一条直线。两幅图下方分别写着：地球仪；墨卡托地图（纬度只画到 80°）。](rhumb-mercator.svg)

强调色的线是一条:term[恒向线]{id="math.differential-geometry.rhumb-line"}，和每条经线都成$65^\circ$。在地球仪上，它越往北绕得越紧，盘向北极。在墨卡托地图上，它是一条直线。地图只画到北纬$80^\circ$，北极在这张地图上无穷远。

## 例题

### 例 1　绕着北极转的航线

船从赤道出发，沿着和经线成角$\alpha$（${0<\alpha<\frac\pi2}$）的:term[恒向线]{id="math.differential-geometry.rhumb-line"}往东北开。写出它的方程，说明它绕着北极转无数圈。

**为什么想到这么做**：朝北的经线方向是$-\vb r_\theta$，坐标是$(-1,0)$。航线的速度坐标是$(\theta',\varphi')$，用:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}算夹角。

**推导**：球面上${E=a^2}$，${F=0}$，${G=a^2\sin^2\theta}$。由夹角公式，

$$
\cos\alpha=\frac{-a^2\theta'}{a\cdot a\sqrt{\theta'^2+\sin^2\theta\,\varphi'^2}}=\frac{-\theta'}{\sqrt{\theta'^2+\sin^2\theta\,\varphi'^2}}.
$$

平方再整理，得${\sin^2\theta\,\varphi'^2=\tan^2\alpha\,\theta'^2}$。往东${\varphi'>0}$，往北${\theta'<0}$，所以

$$
\varphi'=-\frac{\tan\alpha}{\sin\theta}\,\theta'.
$$

$\ln\tan\frac\theta2$的导数是$\frac1{\sin\theta}$，两边积分得

$$
\varphi=-\tan\alpha\,\ln\tan\frac\theta2+C.
$$

${\theta\to0}$时，${\ln\tan\frac\theta2\to-\infty}$，所以$\varphi$无限增大。船越来越近北极，却绕着它转无数圈。航程有多长，见第 3 题。

### 例 2　墨卡托地图

1569 年，墨卡托（Gerardus Mercator）为航海画了一幅世界地图。经线是等距的竖线，纬线是横线，越往两极间距越大。这样的间距后来写成了公式，经度$\varphi$、纬度$\lambda$的点画在

$$
x=a\varphi,\qquad y=a\ln\tan\Bigl(\frac\pi4+\frac\lambda2\Bigr).
$$

验证这张地图等角，求面积放大的倍数，并说明:term[恒向线]{id="math.differential-geometry.rhumb-line"}在图上是直线。

**为什么想到这么做**：把球面的:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}换成$x$、$y$来写，看它是不是$\mu\,(\dd x^2+\dd y^2)$。

**推导**：求导可以验证${\dd y=\frac a{\cos\lambda}\,\dd\lambda}$，又${\dd x=a\,\dd\varphi}$。代进${\mathrm I=a^2(\dd\lambda^2+\cos^2\lambda\,\dd\varphi^2)}$，得

$$
\mathrm I=\cos^2\lambda\,(\dd x^2+\dd y^2).
$$

所以地图等角，${\mu=\cos^2\lambda}$。球面上的面积元（area element）是$\cos^2\lambda\,\dd x\,\dd y$，地图上是$\dd x\,\dd y$。所以纬度$\lambda$处的面积，在图上放大成$\frac1{\cos^2\lambda}$倍。北纬$60^\circ$的一块地，画成$4$倍大。

$\frac\theta2$和$\frac\pi4+\frac\lambda2$互余，所以例 1 的方程写成${x-y\tan\alpha=aC}$。它在图上是直线，和竖着的经线成角$\alpha$。水手用直尺连起起点和终点，量出和经线的夹角，照这个方向开就能到。

## 常见误区

- 「$E$、$F$、$G$是曲面本身的量，和参数无关。」换参数，系数就变。平面的直角坐标给出${\mathrm I=\dd x^2+\dd y^2}$，极坐标给出${\mathrm I=\dd\rho^2+\rho^2\,\dd\psi^2}$。不变的是量出的长度、角度和面积。
- 「两张曲面在某两个参数化下的:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}不一样，它们就不:term[局部等距]{id="math.differential-geometry.local-isometry"}。」平面的直角坐标和它自己的极坐标，系数就不一样，可平面当然和自己局部等距。定理只说同一组参数下系数相同就局部等距，没说反过来。
- 「墨卡托地图上用直尺连的线，就是最短的航线。」这条直线是:term[恒向线]{id="math.differential-geometry.rhumb-line"}，按球面算，北京、纽约之间沿它走至少约$1.44$万千米。大圆航线几乎朝正北出发，经过北冰洋上空，只要约$1.10$万千米。哪条路最短，见[测地线](lesson:math.differential-geometry.geodesics)。
