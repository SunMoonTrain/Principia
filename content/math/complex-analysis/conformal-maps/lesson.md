---
id: math.complex-analysis.conformal-maps
title: |
  共形映射
goal: |
  知道全纯函数在导数不为零的点保持角度，并会求简单区域在常见函数下的像。
prerequisites: [math.complex-analysis.holomorphic, math.complex-analysis.contour-integrals]
minutes: 32
summary: |
  全纯函数在$f'(z_0)\ne0$处转$\arg f'(z_0)$、伸缩$|f'(z_0)|$倍，夹角不变。
status: reviewed
---

## 这一节要回答的问题

[复变函数与映射](lesson:math.complex-analysis.complex-functions)一节的图里，$z^2$、$\frac1z$、$e^z$把方格变成两族曲线。直线大多弯了，交出的角看上去却还都是直角。这是巧合，还是:term[全纯]{id="math.complex-analysis.holomorphic-function"}（holomorphic）函数的共性？

同一个$z^2$，在原点处却把$45^\circ$的角撑成$90^\circ$。差别在哪里？再给一个:term[区域]{id="math.complex-analysis.domain"}（domain），比如扇形、带形，怎样求它在这些函数下的像（image）？

## 讲解

### 曲线在一点的夹角

::anchor{id="def-curve-angle"}
设两条曲线$z_1(t)$、$z_2(t)$在${t=0}$时都经过$z_0$，在${t=0}$处可导，并且${z_1'(0)\ne0}$、${z_2'(0)\ne0}$。从$z_1'(0)$逆时针转到$z_2'(0)$的角，也就是$\arg\frac{z_2'(0)}{z_1'(0)}$，叫作第一条曲线到第二条曲线在$z_0$处的夹角。

读法：两条曲线从$z_0$出发，各有一个方向。夹角就是从第一个方向转到第二个方向的角，带正负号。

为什么这样定义：$z'(0)$是曲线在$z_0$处的切向量（tangent vector），指出曲线从$z_0$出发的方向。所以两条曲线的夹角，就是两个切向量的夹角。两个数相除，:term[辐角]{id="math.complex-analysis.argument"}（argument）相减，商的辐角正好就是这个角。

它既记下角的大小，也记下转向。逆时针为正，两条曲线交换次序，夹角就变号。

边界情况：

- 夹角只确定到$2\pi$的整数倍。
- ${z'(0)=0}$时切向量是$0$，从它读不出方向，这样的曲线不在定义里。${z(t)=t^3(1+i)}$就是这样，尽管它走的是一条直线。
- 定义只用到${t=0}$这一点的导数，不要求曲线是光滑曲线（smooth curve）。

### 全纯函数保角

::anchor{id="thm-conformal"}
**定理**　设$f$在$z_0$附近:term[全纯]{id="math.complex-analysis.holomorphic-function"}，${f'(z_0)\ne0}$。经过$z_0$的曲线$z(t)$（${z(0)=z_0}$，${z'(0)\ne0}$）的像${w(t)=f(z(t))}$在${t=0}$处可导，${w'(0)=f'(z_0)z'(0)}$：切向量转了$\arg f'(z_0)$，长度乘$|f'(z_0)|$。所以任意两条这样的曲线，它们的像在$f(z_0)$处的夹角和原来的夹角相等，大小和转向都不变。

读法：在$z_0$处，每个方向都转同一个角，每个切向量都伸缩同一个倍数。方向一起转，它们之间的夹角就不变。

:::proof
**证明**：由沿曲线的[求导法则](lesson:math.complex-analysis.complex-derivative#thm-derivative-rules)，${w'(0)=f'(z_0)z'(0)}$。两个因子都不为$0$，所以它也不为$0$，像在$f(z_0)$处有方向。

乘以:term[复数]{id="math.complex-analysis.complex-number"}（complex number）$f'(z_0)$，就是转$\arg f'(z_0)$角、伸缩为$|f'(z_0)|$倍（见[乘法是旋转加伸缩](lesson:math.complex-analysis.complex-numbers#thm-multiplication)）。

再看两条曲线。它们的像在${t=0}$处的切向量之比是

$$
\frac{f'(z_0)z_2'(0)}{f'(z_0)z_1'(0)}=\frac{z_2'(0)}{z_1'(0)}.
$$

比没有变，:term[辐角]{id="math.complex-analysis.argument"}也就不变，所以夹角不变。
:::

为什么有用：它说明开头图里的直角不是巧合。方格的两族线在每个交点处成直角。那三个函数在图里的交点处，导数都不为$0$，所以像也交成直角。

它也是[局部线性近似](lesson:math.complex-analysis.complex-derivative#thm-local-linear)的另一种说法。在$z_0$附近，$f$像是先转一个角、再伸缩，所以很小的图形，形状大致不变。

边界情况：$\bar z$保持夹角的大小，却把转向反过来。切向量都取:term[共轭]{id="math.complex-analysis.conjugate"}（complex conjugate），商的辐角就变号。它也不全纯，定理本来就管不到它。

::anchor{id="def-conformal"}
设$f$在:term[区域]{id="math.complex-analysis.domain"}$G$上全纯，并且处处${f'(z)\ne0}$，就说$f$是$G$上的:term[共形映射]{id="math.complex-analysis.conformal-map"}（conformal map），也叫保角映射。

读法：在区域里处处全纯，又没有一点导数为零，就是共形映射。

为什么这样定义：由保角的定理，这样的$f$在$G$的每一点都保持夹角的大小和转向。「共形」说的正是小处的形状不变。很多书还要求$f$是一一的。这里不要求，需要时另外说明。

边界情况：

- $e^z$在整个:term[复平面]{id="math.complex-analysis.complex-plane"}（complex plane）上是共形映射，因为${(e^z)'=e^z\ne0}$。可它不是一一的。
- $z^2$在去掉原点的平面上是共形映射，在含原点的区域上不是。

### 导数为零的点

${f'(z_0)=0}$时保角的定理不管用。看${f(z)=z^n}$（${n\ge2}$）在原点处的样子。从原点出发、:term[辐角]{id="math.complex-analysis.argument"}为$\alpha$的射线是${z(t)=te^{i\alpha}}$（${t\ge0}$），它映成

$$
w(t)=t^ne^{in\alpha},
$$

是辐角为$n\alpha$的射线。所以两条射线的夹角变成$n$倍，差$2\pi$的整数倍不计。这时${w'(0)=0}$，从它读不出方向，像的方向要看${\frac{w(t)}{|w(t)|}=e^{in\alpha}}$。

一般的:term[全纯]{id="math.complex-analysis.holomorphic-function"}函数，只要在$z_0$附近不是常数，也是这样。以后在[全纯函数的幂级数展开](lesson:math.complex-analysis.power-series#thm-local-form)一节会看到，${f'(z_0)=0}$时，$f(z)-f(z_0)$在这一点附近像$c(z-z_0)^n$。这里$c$不为零，$n$至少是$2$。所以夹角同样变成$n$倍。

### 求区域的像

::anchor{id="thm-sector-strip"}
**定理**　（1）设$n$是正整数，${0<\beta\le\frac{2\pi}n}$，${R>0}$，则$z^n$把扇形${\{re^{i\theta}:0<r<R,\ 0<\theta<\beta\}}$一一地映成扇形$\{\rho e^{i\varphi}:0<\rho<R^n,\ 0<\varphi<n\beta\}$。（2）设${a<b\le a+2\pi}$，则$e^z$把带形$\{z:a<\Im z<b\}$一一地映成扇形$\{\rho e^{i\varphi}:\rho>0,\ a<\varphi<b\}$。两者都是:term[共形映射]{id="math.complex-analysis.conformal-map"}。

读法：$z^n$把扇形的张角变成$n$倍，$e^z$把一条水平的带子变成一个无限大的扇形。

:::proof
**证明**：（1）$re^{i\theta}$映成$r^ne^{in\theta}$。:term[模]{id="math.complex-analysis.modulus"}（modulus）$r^n$取遍$(0,R^n)$。角$n\theta$取遍$(0,n\beta)$。所以像是右边的整个扇形。

再看是不是一一的。设扇形里两点的像相同，那么它们的模相同，角$n\theta$相差$2\pi$的整数倍。这两个角都在开区间$(0,n\beta)$里，区间的长度不超过$2\pi$，所以差的绝对值小于$2\pi$。于是两个角相同，原来就是同一点。

（2）$x+iy$映成$e^xe^{iy}$。$e^x$取遍一切正数，$y$取遍$(a,b)$，所以像是右边的整个扇形。区间$(a,b)$的长度不超过$2\pi$，和（1）一样得到一一。

最后，导数$nz^{n-1}$、$e^z$在这两个:term[区域]{id="math.complex-analysis.domain"}里都不为$0$，所以两者都是共形映射。
:::

为什么有用：扇形和带形是最常用的标准区域。[复变函数与映射](lesson:math.complex-analysis.complex-functions)一节的例 1，就是（2）取${a=0}$、${b=\pi}$。

别的区域的像，可以先猜再核对。先看边界的每一段映成什么，再看一个内点落在哪一边，猜出像。然后照上面的证明核对两件事：像是不是正好取遍猜的区域，映射是不是一一的。

边界情况：${\beta>\frac{2\pi}n}$时$z^n$不再一一。比如$z^2$把扇形$\{0<\theta<\frac{3\pi}2\}$映成整个平面去掉原点，上半平面里的点都盖了两层。

## 几何图像

![四格图，两行两列，中间的箭头上都写着 w = z²。上一行：左边一条蓝色水平直线和一条绿色斜线交于圆点 z₀，夹角标着 45°；右边是它们的像，两条曲线交于圆点 z₀²，夹角仍标着 45°。下一行：左边是从原点出发的两条射线，蓝色沿正实轴、绿色斜 45°，夹角标着 45°；右边的像是沿正实轴的蓝色射线和沿正虚轴的绿色射线，夹角标着 90°。](angles.svg)

两行都是${w=z^2}$，圆点是$z_0$、原点和它们的像。

上一行：经过${z_0=1+0.5i}$的两条直线，蓝色的水平，绿色的斜$45^\circ$。它们映成两条曲线，两条切线都转了${\arg(2z_0)\approx26.6^\circ}$，所以在$z_0^2$处的夹角仍是$45^\circ$。

下一行：两条射线从原点出发，夹角是$45^\circ$，像的夹角变成了$90^\circ$。$z^2$在原点的导数是$0$，保角的定理在那里不管用。

## 例题

### 例 1　$e^z$把半带形映成什么

求$e^z$把半带形$\{z:\Re z<0,\ 0<\Im z<\pi\}$映成的:term[区域]{id="math.complex-analysis.domain"}。

**为什么想到这么做**：$e^{x+iy}$的:term[模]{id="math.complex-analysis.modulus"}由$x$决定，:term[辐角]{id="math.complex-analysis.argument"}由$y$决定。限制${x<0}$，就是限制模小于$1$。

**推导**：$x+iy$映成$e^xe^{iy}$。${x<0}$时，模$e^x$取遍$(0,1)$。辐角$y$取遍$(0,\pi)$。所以像是上半单位圆盘$\{w:|w|<1,\ \Im w>0\}$。

半带形是带形${0<\Im z<\pi}$的一部分，由定理的（2），这是一一的:term[共形映射]{id="math.complex-analysis.conformal-map"}。

再看边界的三段：

- 竖线段（${x=0}$）映成上半单位圆周。
- 下面的射线（${y=0}$）映成线段$(0,1)$。
- 上面的射线（${y=\pi}$）映成线段$(-1,0)$。

一条向左伸到无穷远的带子，被压进了半个圆盘。越往左走，像离圆心越近，却总也到不了圆心。

### 例 2　$z^2$在三个角上的作用

扇形$\{re^{i\theta}:0<r<2,\ 0<\theta<\frac\pi4\}$在$z^2$下映成什么？它的三个角上的夹角怎样变？

**为什么想到这么做**：用定理的（1）求像。每个角上的夹角变不变，看那里的导数是不是$0$。

**推导**：在定理的（1）里取${n=2}$、${\beta=\frac\pi4}$、${R=2}$。像是$\{\rho e^{i\varphi}:0<\rho<4,\ 0<\varphi<\frac\pi2\}$，即四分之一圆盘。三个角分别看：

- 原点处，两条边的夹角从$\frac\pi4$变成$\frac\pi2$。${(z^2)'=2z}$在这里是$0$。
- 在$2$处，圆弧和射线成直角。这里${2z\ne0}$，所以像在$4$处仍成直角。
- 在$2e^{i\pi/4}$处也是直角，导数也不为$0$，所以像在$4i$处仍成直角。

同一个函数，在一个角上把夹角变成两倍，在另外两个角上原样保留。差别就在那里的导数是不是$0$。

## 常见误区

- 「:term[全纯]{id="math.complex-analysis.holomorphic-function"}函数处处保角。」只在导数不为$0$的点才有保证。$z^2$在原点把夹角变成两倍（例 2）。
- 「:term[共形映射]{id="math.complex-analysis.conformal-map"}把直线映成直线。」它保的是夹角，不保证直线仍是直线。$z^2$把不过原点的竖线映成抛物线，$e^z$把竖线映成圆。
- 「$\bar z$也保角，因为它保持夹角的大小。」$\bar z$把每个夹角变成相反的转向，不是共形映射，它也不全纯。
