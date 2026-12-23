---
id: math.differential-geometry.regular-surfaces
title: |
  正则曲面与切平面
goal: |
  会判断参数曲面或等值面是否正则，并求它在一点的切平面。
prerequisites: [math.vector-calculus.parametric-surfaces, math.vector-calculus.inverse-implicit, math.vector-calculus.gradient]
minutes: 29
summary: |
  每点附近由局部参数化铺满的点集是正则曲面，切平面和参数无关。
status: reviewed
---

## 这一节要回答的问题

地球仪上，所有经线都在北极挤成一点。用经纬度写球面，两极处$\vb r_\theta\times\vb r_\varphi=\vb 0$，不满足光滑曲面（smooth surface）的条件。可球面明明处处一样圆。毛病出在球面上，还是出在经纬网上？

再看两个圆锥尖对尖接成的双圆锥，和自己穿过自己的管子。哪些算处处光滑的曲面？只看一个参数化（parametrization），说不清这件事。

## 讲解

### 三个例子

球面的毛病，[参数曲面与曲面面积](lesson:math.vector-calculus.parametric-surfaces)里说过：是参数取得不好。把北半球看成$z=\sqrt{a^2-x^2-y^2}$的图像，用$(x,y)$作参数，北极就不再特殊。

圆锥面$\vb r(s,\varphi)=(s\cos\varphi,\ s\sin\varphi,\ s)$在尖上也有$\vb r_s\times\vb r_\varphi=\vb 0$。换参数救不救得回来，见例 2。

玻璃吹制的:term[克莱因瓶]{id="math.topology.klein-bottle"}（Klein bottle），瓶颈穿过了瓶壁。穿过处附近，像这根「8」字截面的管子：

$$
\vb r(u,v)=(v,\ \sin u\cos u,\ \sin u).
$$

$(\sin u\cos u,\sin u)$在$yz$平面上画出「8」字。$v$让它沿$x$轴平移。处处$\vb r_u\times\vb r_v=(0,\ \cos u,\ -\cos2u)\ne\vb 0$，它是光滑曲面。可$u=0$和$u=\pi$都落在$x$轴上，管子在那里自己穿过自己。

### 正则曲面

::anchor{id="def-regular-surface"}
设$S\subseteq\R^3$。若对$S$的每一点$p$，都有以$p$为球心、不含球面的小球$B$，使$S$落在$B$里的部分恰好是某个$\vb r:U\to\R^3$（$U\subseteq\R^2$）的像，并且 (1) $U$的每一点周围都有小圆盘整个落在$U$里；(2) $\vb r$的各阶偏导数（partial derivative）都连续；(3) 处处$\vb r_u\times\vb r_v\ne\vb 0$；(4) $\vb r$是一一对应，把点送回参数的$\vb r^{-1}$也连续，就说$S$是:term[正则曲面]{id="math.differential-geometry.regular-surface"}（regular surface），$\vb r$是$S$在$p$附近的:term[局部参数化]{id="math.differential-geometry.local-parametrization"}（local parametrization）。

白话说：$S$的每一点附近，都能用平面上的一块不折、不撕、不粘地铺满。就像地图集，一页只画一块地方，几页拼起来才是整个地球。

为什么要这四条：

- (1) 让$p$在它那一块的里面，往各个方向都能走。
- (2) 以后算弯曲，要二阶以上的导数。
- (3) 保证$\vb r_u$、$\vb r_v$张成平面。
- (4) 保证$p$附近只有一片，挨得近的点参数也挨得近。

反例：「8」字管子是光滑曲面，可$x$轴附近有两片，它不是正则曲面，理由在讲解末尾。光滑曲面说的是一个参数化，正则曲面说的是一个点集。球面的经纬参数化在两极不光滑，球面本身却是正则曲面。

旁白：$U$这样的集合，拓扑里叫:term[开集]{id="math.topology.open-set"}（open set）。$\vb r$和$\vb r^{-1}$都连续的一一对应，拓扑里叫:term[同胚]{id="math.topology.homeomorphism"}（homeomorphism）。定义用不到这两个词。

### 两条判别法

::anchor{id="thm-regular-criteria"}
**定理（两条判别法）**　(1) 设$U\subseteq\R^2$的每一点周围都有小圆盘整个落在$U$里，$h$在$U$上各阶偏导数连续，则图像$z=h(x,y)$是:term[正则曲面]{id="math.differential-geometry.regular-surface"}。(2) 设$V\subseteq\R^3$的每一点周围都有小球整个落在$V$里，$f$在$V$上各阶偏导数连续。若等值面（level surface）$S$：$f=c$（$V$里的点）不是空集，且$S$上处处$\nabla f\ne\vb 0$，则$S$是正则曲面。

读法：各阶偏导数连续的函数，图像总是正则曲面。这样的$f$的等值面，只要非空、梯度（gradient）处处不为零，也是。

:::proof
**证明思路**：(1) 用$\vb r(x,y)=\bigl(x,y,h(x,y)\bigr)$。$\vb r_x\times\vb r_y=(-h_x,-h_y,1)\ne\vb 0$，${\vb r^{-1}(x,y,z)=(x,y)}$连续。

(2) 设$p\in S$，不妨设$f_z(p)\ne0$。由三元的隐函数定理（implicit function theorem），$p$附近的$S$是某个$z=\varphi(x,y)$的图像。再用 (1)，完整的证明见第 5 题。
:::

::anchor{id="def-regular-value"}
设$V\subseteq\R^3$的每一点周围都有小球整个落在$V$里，$f$在$V$上各阶偏导数连续。若等值面$f=c$上处处$\nabla f\ne\vb 0$，就说$c$是$f$的:term[正则值]{id="math.differential-geometry.regular-value"}（regular value）。

为什么起名：有了它，判别法 (2) 就是一句话：正则值的非空等值面是正则曲面。只有$\nabla f=\vb 0$处的函数值不是正则值。边界情况：等值面是空集时，条件自动成立，$c$也算正则值。

球面一步判完。$f=x^2+y^2+z^2$的梯度只在原点为零，那里$f=0$。所以$a^2$是正则值，半径为$a$的球面是正则曲面。毛病只出在经纬网上。

### 切平面

::anchor{id="thm-tangent-plane"}
**定理（切平面）**　设$p$在:term[正则曲面]{id="math.differential-geometry.regular-surface"}$S$上，$\vb r$是$p$附近的:term[局部参数化]{id="math.differential-geometry.local-parametrization"}，$\vb r(u_0,v_0)=p$。$S$上过$p$的可导曲线$\boldsymbol\gamma(t)$（$\boldsymbol\gamma(0)=p$），速度$\boldsymbol\gamma'(0)$的全体恰好是$\vb r_u$、$\vb r_v$在$(u_0,v_0)$处张成的平面，记作$T_pS$，所以它和局部参数化的取法无关。$T_pS$平移到$p$点，就是$S$在$p$处的切平面（tangent plane）。$S$是判别法 (2) 的等值面时，$T_pS$垂直于$\nabla f(p)$。

读法：从$p$点沿曲面往各个方向出发，起步的速度都落在同一个平面里，和参数网无关。

:::proof
**证明思路**：$a\vb r_u+b\vb r_v$是曲线$\vb r(u_0+at,\ v_0+bt)$的速度，由链式法则（chain rule）可得。反过来，过$p$的曲线写成$\vb r\bigl(u(t),v(t)\bigr)$，速度$u'\vb r_u+v'\vb r_v$在平面里。难在说明$u(t)$、$v(t)$可导，要用反函数定理（inverse function theorem）和$\vb r^{-1}$连续，见第 6 题。

等值面上$f\bigl(\boldsymbol\gamma(t)\bigr)=c$，求导得$\nabla f(p)\cdot\boldsymbol\gamma'(0)=0$。所以$T_pS$在$\nabla f(p)$的垂面里，两个平面只能相等。
:::

边界情况：「8」字管子$x$轴上的点，从$u=0$那一片出发，速度铺满法向量为$(0,1,-1)$的平面。从$u=\pi$那一片出发，铺满法向量为$(0,-1,-1)$的平面。速度全体不是一个平面，所以这根管子不是正则曲面。

## 几何图像

![三幅并排的线框图，z 轴向上。左图是球面：细线画的经线在北极挤成一点，标着「北极」；北极周围另画一块强调色的方格网，是把北半球看成函数图像时的参数网，方格在北极处整整齐齐。中图是两个圆锥尖对尖接成的双圆锥，上下各有一个圆口，尖上画一个强调色的圆点，标着「尖」。右图是「8」字截面的管子，前后两端各画一个「8」字，中间用几条纵线连起来；两个「8」字的交叉点连成的直线用强调色画出，标着「交线」，管子沿这条线自己穿过自己。三幅图下方依次写着：球面、双圆锥、「8」字截面的管子。](shapes.svg)

左图的细线是经纬网，经线在北极挤成一点。强调色的方格是北半球作为图像的参数网，北极在它中间，和别处一样。中图是例 2 的双圆锥，毛病在尖上。右图强调色的线是「8」字管子自己穿过自己的地方，那里有两片曲面。

## 例题

### 例 1　地球的参考椭球面

全球定位系统（Global Positioning System，GPS）的坐标系 WGS 84（World Geodetic System 1984），把地球取成椭球面（ellipsoid）。赤道半径$a=6378137\,\mathrm m$，极半径$b\approx6356752\,\mathrm m$，是真实数据。以地心为原点、$z$轴沿地轴，它是$f=\frac{x^2+y^2}{a^2}+\frac{z^2}{b^2}$的等值面$f=1$。验证$1$是$f$的:term[正则值]{id="math.differential-geometry.regular-value"}，并求$p=(x_0,y_0,z_0)$处的切平面。

**为什么想到这么做**：验证$\nabla f$在等值面上不为零。由切平面定理，$T_pS$垂直于$\nabla f(p)$。

**推导**：$\nabla f=\Bigl(\frac{2x}{a^2},\frac{2y}{a^2},\frac{2z}{b^2}\Bigr)$只在原点为零，那里$f=0\ne1$。所以$1$是正则值，椭球面是:term[正则曲面]{id="math.differential-geometry.regular-surface"}。切平面过$p$、垂直于$\nabla f(p)$：

$$
\frac{x_0(x-x_0)+y_0(y-y_0)}{a^2}+\frac{z_0(z-z_0)}{b^2}=0.
$$

$p$在椭球面上，$\frac{x_0^2+y_0^2}{a^2}+\frac{z_0^2}{b^2}=1$，代进去化简得

$$
\frac{x_0x+y_0y}{a^2}+\frac{z_0z}{b^2}=1.
$$

椭球面贴近平均海平面，这个平面就近似$p$点的水平面，$\nabla f(p)$近似铅垂线。它和$(x_0,y_0,z_0)$只在赤道和两极处平行，所以铅垂线一般不指向地心。偏多少，见[高斯映射与形状算子](lesson:math.differential-geometry.gauss-map)。

### 例 2　光锥的尖

时空中过一点的光线组成:term[光锥]{id="physics.special-relativity.light-cone"}（light cone）：先汇聚到这一点，再散开。只看平面上的光，把时间当作$z$，光速取$1$，光锥就是双圆锥$x^2+y^2=z^2$。它是$f=x^2+y^2-z^2$的等值面$f=0$。

(1) $0$是$f$的:term[正则值]{id="math.differential-geometry.regular-value"}吗？(2) 去掉原点，剩下的是:term[正则曲面]{id="math.differential-geometry.regular-surface"}吗？(3) 带着原点呢？

**为什么想到这么做**：(1) 找$\nabla f=\vb 0$的点。(2) 用判别法 (2)。(3) 判别法只是充分条件，改用切平面定理。

**推导**：(1) $\nabla f=(2x,2y,-2z)$只在原点为零，原点在等值面上，所以$0$不是正则值。

(2) 取$V$为去掉原点的空间，那里$\nabla f\ne\vb 0$。由判别法 (2)，上下两片是正则曲面。

(3) 直线$t(\cos\beta,\sin\beta,1)$在锥面上，过原点。取$\beta=0,\frac\pi2,\pi$，三条直线在原点的速度是

$$
(1,0,1),\quad(0,1,1),\quad(-1,0,1).
$$

它们的行列式是$2\ne0$，不在一个平面里。由切平面定理，带着原点的光锥不是正则曲面。和球面不同，这里换什么参数都没用，毛病在曲面本身。

## 常见误区

- 「$c$不是$f$的:term[正则值]{id="math.differential-geometry.regular-value"}，等值面$f=c$就不是:term[正则曲面]{id="math.differential-geometry.regular-surface"}。」判别法只是充分条件。${f=z^3}$在平面$z=0$上处处$\nabla f=\vb 0$。所以$0$不是正则值，可$f=0$正是这个平面。
- 「参数化处处$\vb r_u\times\vb r_v\ne\vb 0$，它的像就是正则曲面。」这只说明它是光滑曲面。正则曲面要求每一点附近都有一一对应、$\vb r^{-1}$也连续的:term[局部参数化]{id="math.differential-geometry.local-parametrization"}。「8」字管子是光滑曲面，却沿$x$轴自己穿过自己。
- 「换一个局部参数化，切平面会跟着变。」$T_pS$是过$p$的曲线的速度全体，说法里没有参数化。两个参数化算出的$\vb r_u$、$\vb r_v$不同，张成的却是同一个平面。
