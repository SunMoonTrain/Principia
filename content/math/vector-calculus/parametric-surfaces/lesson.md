---
id: math.vector-calculus.parametric-surfaces
title: |
  参数曲面与曲面面积
goal: |
  会写出常见曲面的参数方程，并用$|\vb{r}_u\times\vb{r}_v|$求曲面的面积。
prerequisites: [math.vector-calculus.change-of-variables, math.vector-calculus.space-curves, math.linear-algebra.cross-product]
minutes: 25
summary: |
  两个参数描出曲面，小块的面积是$|\vb r_u\times\vb r_v|\,\dd u\dd v$。
status: reviewed
---

## 这一节要回答的问题

圆柱、圆锥的侧面，剪开就能铺平，量一个平面图形就知道面积。球面却不行：橘子皮怎样压，都会裂开或者起皱。

可是球面的面积有一个干净的公式$4\pi a^2$。从球心切开，切面是半径为$a$的圆，球面的面积正好是这个圆的$4$倍。铺不平的面，面积怎样算？为什么不多不少，正好是$4$倍？

## 讲解

### 参数曲面

地球上的一点，用纬度和经度两个数就能说清楚。让这两个数各自变化，就走遍整个地球表面。一般的曲面，也可以这样用两个数来描。

::anchor{id="def-parametric-surface"}
两个参数$(u,v)$在平面区域$D$里变化时，${\vb r(u,v)=\bigl(x(u,v),y(u,v),z(u,v)\bigr)}$描出空间的一张曲面，叫作:term[参数曲面]{id="math.vector-calculus.parametric-surface"}（parametric surface），$\vb r$是它的参数方程（parametric equation）。固定$v$、只让$u$变，得到曲面上的一条$u$曲线。固定$u$、只让$v$变，得到$v$曲线。

读法：平面上的坐标网，被$\vb r$搬到空间里，成了铺在曲面上的一张弯曲的网。

三个常见的例子：

- 半径为$a$的球面，用:term[球坐标]{id="math.vector-calculus.spherical-coordinates"}（spherical coordinates）的两个角：${\vb r(\theta,\varphi)=(a\sin\theta\cos\varphi,\ a\sin\theta\sin\varphi,\ a\cos\theta)}$。
- 半径为$a$的圆柱面：${\vb r(\varphi,z)=(a\cos\varphi,\ a\sin\varphi,\ z)}$。
- 函数$f(x,y)$的图像，用两个自变量本身作参数：${\vb r(x,y)=\bigl(x,y,f(x,y)\bigr)}$。

为什么要用参数：很多曲面不是一个函数的图像，例如球面要上下两块才拼得成。参数方程一次写完整张球面，还能说出在曲面上往哪个方向走。

边界情况：两个参数不一定真的描出一张面。${\vb r(u,v)=(u+v,\ u+v,\ 0)}$描出的点都在同一条直线上。下面「光滑」的条件把这种情形排除掉。

### 切向量与法向量

::anchor{id="def-smooth-surface"}
${\vb r_u=\pdv{\vb r}u}$、${\vb r_v=\pdv{\vb r}v}$是$u$曲线、$v$曲线的:term[切向量]{id="math.vector-calculus.tangent-vector"}（tangent vector）。在$D$上$\vb r_u$、$\vb r_v$:term[连续]{id="math.vector-calculus.continuous"}（continuous），并且${\vb r_u\times\vb r_v\ne\vb 0}$（两个切向量不平行）时，说这张曲面是:term[光滑曲面]{id="math.vector-calculus.smooth-surface"}（smooth surface）。由有限块光滑曲面拼成的曲面，叫作:term[分片光滑]{id="math.vector-calculus.piecewise-smooth-surface"}（piecewise smooth）的曲面，例如立方体的表面。

读法：光滑曲面上处处有一张:term[切平面]{id="math.vector-calculus.tangent-plane"}（tangent plane）贴着它，没有尖角和折痕。

为什么这样定义：两个切向量不平行时，它们张成（span）曲面在这一点的切平面。叉积（cross product）$\vb r_u\times\vb r_v$和两者都垂直，所以它是切平面的法向量（normal vector）。上面那条直线的例子里，${\vb r_u=\vb r_v}$，叉积是零，定不出切平面。

函数图像是最常用的情形。${\vb r_x=(1,0,f_x)}$，${\vb r_y=(0,1,f_y)}$，所以

$$
\vb r_x\times\vb r_y=(-f_x,\ -f_y,\ 1) .
$$

它从不为零，正是[全微分与切平面](lesson:math.vector-calculus.differentiability#def-tangent-plane)里那张切平面的法向量。

边界情况：球面在两极处${\vb r_\theta\times\vb r_\varphi=\vb 0}$。这是参数取得不好，所有经线都挤到了一点，不是球面本身有毛病。例如在北极附近改用$x$、$y$作参数，那里就是光滑的。

### 曲面面积

把曲面切成很多小块，每一小块差不多是平的。平的小块，面积就算得出来。

::anchor{id="thm-surface-area"}
**曲面面积**　设$D$是平面上的有界区域，$\vb r(u,v)$在$D$上是:term[光滑曲面]{id="math.vector-calculus.smooth-surface"}，并且把$D$里不同的点变成曲面上不同的点。则曲面的面积是${A=\iint_D|\vb r_u\times\vb r_v|\,\dd u\dd v}$。在$D$的边界上，可以不一一对应，$\vb r_u\times\vb r_v$也可以是$\vb 0$。记${\dd a=|\vb r_u\times\vb r_v|\,\dd u\dd v}$，它是曲面上的:term[面积元]{id="math.vector-calculus.area-element"}（area element）。

读法：$|\vb r_u\times\vb r_v|$是一个倍数。参数平面上的一小块搬到曲面上，面积就乘上这个倍数。

为什么是这个式子：参数平面上取一个小矩形，两边长$\Delta u$、$\Delta v$。它被$\vb r$变成曲面上的一小块，近似是以$\vb r_u\Delta u$、$\vb r_v\Delta v$为边的平行四边形。平行四边形的面积是叉积的长度，即$|\vb r_u\times\vb r_v|\Delta u\Delta v$。把这些小块加起来，越分越细，就得到上面的:term[二重积分]{id="math.vector-calculus.double-integral"}（double integral）。

这和[重积分的换元与雅可比行列式](lesson:math.vector-calculus.change-of-variables)里的道理一样。那里小矩形变成平面上的平行四边形，这里变成空间里的。

边界情况：同一块曲面描了两遍，积分就算两遍。球面的参数里让$\varphi$从$0$走到$4\pi$，算出的面积就成了两倍。换一组同样只描一遍的参数，面积会不会变？留给第 8 题。

函数${z=f(x,y)}$的图像，面积元是

$$
\dd a=\sqrt{1+f_x^2+f_y^2}\,\dd x\dd y .
$$

曲面越陡，同样大的投影上，面积越大（第 2 题）。

## 几何图像

![斜视图，z 轴向上。球面的一部分画成网格：几条经线（φ 为常数）和纬线（θ 为常数）。网格里的一小格涂成浅蓝色，它的一个角上画着两个箭头：蓝色的是沿经线方向的 r_θ Δθ，橙色的是沿纬线方向的 r_φ Δφ，以这两个箭头为边的平行四边形用虚线画出；同一个角上还有一个朝外的绿色箭头，是法向量 r_θ × r_φ。下方的图例说明了三种颜色，并写着：经线是 φ 为常数，纬线是 θ 为常数。](patch.svg)

蓝色的一小格是弯的，虚线画的平行四边形是平的，两者的面积差不多，约是$|\vb r_\theta\times\vb r_\varphi|\Delta\theta\Delta\varphi$。格子分得越细，两者越接近。

绿色的箭头是叉积。它和:term[切平面]{id="math.vector-calculus.tangent-plane"}垂直，在球面上指向外面。

## 例题

### 例 1　球面的面积

求半径为$a$的球面的面积。它为什么正好是大圆面积的$4$倍？

**为什么想到这么做**：球面铺不平，但可以切成小格，每一格的面积用叉积算。用:term[球坐标]{id="math.vector-calculus.spherical-coordinates"}的两个角作参数，${0\le\theta\le\pi}$，${0\le\varphi\le2\pi}$，正好把球面描一遍。

**推导**：两个:term[切向量]{id="math.vector-calculus.tangent-vector"}是

$$
\begin{aligned}
\vb r_\theta&=(a\cos\theta\cos\varphi,\ a\cos\theta\sin\varphi,\ -a\sin\theta),\\
\vb r_\varphi&=(-a\sin\theta\sin\varphi,\ a\sin\theta\cos\varphi,\ 0).
\end{aligned}
$$

叉积是

$$
\vb r_\theta\times\vb r_\varphi=a^2\sin\theta\,(\sin\theta\cos\varphi,\ \sin\theta\sin\varphi,\ \cos\theta)=a\sin\theta\,\vb r .
$$

在球面上${|\vb r|=a}$，而${0\le\theta\le\pi}$时$\sin\theta$不是负的。所以叉积的长度是$a^2\sin\theta$，面积是

$$
\int_0^{2\pi}\int_0^\pi a^2\sin\theta\,\dd\theta\dd\varphi=a^2\cdot2\cdot2\pi=4\pi a^2 .
$$

从球心切开得到的圆，叫作大圆，面积是$\pi a^2$。球面是它的$4$倍，这个$4$来自两个因子。从北极到南极，$\sin\theta$积出一个$2$。绕轴一圈是$2\pi$，又是$\pi$的$2$倍。

阿基米德（Archimedes）在《论球与圆柱》里就用几何方法证明了这个倍数。

这里的$a^2\sin\theta$也见过。它就是[柱坐标与球坐标下的三重积分](lesson:math.vector-calculus.cylindrical-spherical)里，:term[体积元]{id="math.vector-calculus.volume-element"}（volume element）的因子$r^2\sin\theta$在${r=a}$时的值。

### 例 2　抛物面的面积

一只深碗的内壁是抛物面${z=x^2+y^2}$，碗口在${z=1}$处，长度单位是分米。求内壁的面积，也就是抛物面在${z\le1}$的那一部分的面积。

**为什么想到这么做**：它是函数${f=x^2+y^2}$的图像，用图像的:term[面积元]{id="math.vector-calculus.area-element"}。投影是单位圆盘，被积函数只和$x^2+y^2$有关，所以换成极坐标（polar coordinates）。

**推导**：${f_x=2x}$，${f_y=2y}$，所以${\dd a=\sqrt{1+4(x^2+y^2)}\,\dd x\dd y}$。换成极坐标，面积是

$$
\begin{aligned}
\int_0^{2\pi}\int_0^1\sqrt{1+4r^2}\,r\,\dd r\dd\theta
&=2\pi\cdot\frac1{12}(1+4r^2)^{3/2}\Big|_0^1\\
&=\frac\pi6\bigl(5\sqrt5-1\bigr)\approx5.33 .
\end{aligned}
$$

内壁约$5.33$平方分米，碗口的圆面是${\pi\approx3.14}$平方分米。内壁约是碗口的$1.7$倍。碗底接近水平，几乎和投影一样大。越往外碗壁越陡，多出来的面积主要在外圈。

## 常见误区

- 「曲面的面积就是$\iint_D\dd u\dd v$。」那是参数区域$D$的面积。还要乘上$|\vb r_u\times\vb r_v|$，它说的是一小块搬到曲面上以后，面积变成原来的几倍。
- 「:term[面积元]{id="math.vector-calculus.area-element"}是$|\vb r_u|\,|\vb r_v|\,\dd u\dd v$。」两个:term[切向量]{id="math.vector-calculus.tangent-vector"}垂直时才对。一般要用叉积的长度，它等于$|\vb r_u|\,|\vb r_v|$乘夹角的正弦。
- 「${\vb r_u\times\vb r_v=\vb 0}$的点，曲面在那里一定有尖角。」可能只是参数取得不好，例如球面的两极。这样的点只有有限个，或者只占参数区域里的几条线段时，不影响面积。
