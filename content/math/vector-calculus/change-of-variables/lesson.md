---
id: math.vector-calculus.change-of-variables
title: |
  重积分的换元与雅可比行列式
goal: |
  会用雅可比行列式做一般的重积分换元，并说明它为什么是面积和体积的缩放倍数。
prerequisites: [math.vector-calculus.cylindrical-spherical, math.vector-calculus.jacobian]
minutes: 28
summary: |
  换元要乘雅可比行列式的绝对值，它是局部的面积放大倍数。
status: reviewed
---

## 这一节要回答的问题

让电脑在半径为 1 的圆盘里画几千个点。每个点的半径在 0 和 1 之间均匀地取，角度在一整圈里均匀地取。画出来一看，圆心附近挤成一团，边上稀稀拉拉。

两个量都取得均匀，点为什么不均匀？怎样改一下，点就均匀了？

毛病和积分里的一个因子有关。极坐标（polar coordinates）下:term[面积元]{id="math.vector-calculus.area-element"}（area element）是$r\,\dd r\dd\theta$，:term[球坐标]{id="math.vector-calculus.spherical-coordinates"}（spherical coordinates）下:term[体积元]{id="math.vector-calculus.volume-element"}（volume element）是$r^2\sin\theta\,\dd r\dd\theta\dd\varphi$。两个因子都是画小块、量棱长凑出来的。换成一般的新变量，有没有一个统一的算法？

## 讲解

### 雅可比行列式

::anchor{id="def-jacobian-determinant"}
设${T(u,v)=\bigl(x(u,v),y(u,v)\bigr)}$的各个:term[偏导数]{id="math.vector-calculus.partial-derivative"}（partial derivative）都存在。它的:term[雅可比矩阵]{id="math.vector-calculus.jacobian-matrix"}（Jacobian matrix）的行列式${\frac{\partial(x,y)}{\partial(u,v)}=\det\begin{pmatrix}x_u&x_v\\y_u&y_v\end{pmatrix}=x_uy_v-x_vy_u}$叫作$T$的:term[雅可比行列式]{id="math.vector-calculus.jacobian-determinant"}（Jacobian determinant）。三个变量时同样定义$\frac{\partial(x,y,z)}{\partial(u,v,w)}$，是$3\times3$雅可比矩阵的行列式。

读法：分子上写的是旧变量，分母上写的是新变量。它不是一个分数，是一个行列式的记号。

为什么这样定义：设偏导数:term[连续]{id="math.vector-calculus.continuous"}（continuous）。由:term[局部线性近似]{id="math.vector-calculus.local-linear-approximation"}（local linear approximation），在$(u_0,v_0)$附近，$T$差不多就是一个线性变换（linear transformation）${\vb h\mapsto J_T\vb h}$。边长$\Delta u$、$\Delta v$的小矩形，被变成近似的平行四边形。它的两条边是$T_u\Delta u$和$T_v\Delta v$。

线性变换把面积放大$|\det J_T|$倍，见[行列式：有向面积与体积](lesson:math.linear-algebra.determinant#thm-det-volume)。所以这个平行四边形的面积约是

$$
\left|\frac{\partial(x,y)}{\partial(u,v)}\right|\Delta u\Delta v .
$$

也就是说，雅可比行列式的绝对值，就是$T$在这一点附近把面积放大的倍数。倍数小于$1$时，实际上是缩小。

边界情况：它在一点为$0$时，线性近似把小块压扁成线段或一点。极坐标的原点就是这样，${r=0}$时，沿圆周方向的边长是零。

### 换元公式

::anchor{id="thm-change-of-variables"}
**:term[重积分的换元公式]{id="math.vector-calculus.change-of-variables-formula"}（change of variables formula）**　设$E$、$D$是平面上的有界闭区域，边界都由有限段:term[光滑曲线]{id="math.vector-calculus.smooth-curve"}（smooth curve）组成，$f$在$D$上:term[连续]{id="math.vector-calculus.continuous"}。又设$T(u,v)$把$E$变成$D$，$x(u,v)$、$y(u,v)$在$E$上有连续的:term[偏导数]{id="math.vector-calculus.partial-derivative"}，并且在$E$的内部$T$是一对一的，:term[雅可比行列式]{id="math.vector-calculus.jacobian-determinant"}不为$0$。则${\iint_Df(x,y)\,\dd x\dd y=\iint_Ef\bigl(x(u,v),y(u,v)\bigr)\left|\frac{\partial(x,y)}{\partial(u,v)}\right|\dd u\dd v}$。

读法：换元要换三样东西，被积函数、积分区域、:term[面积元]{id="math.vector-calculus.area-element"}。面积元换过来时，要乘上放大的倍数。

边界的条件很宽。线段、圆弧都是光滑曲线，所以矩形、三角形、圆盘都合要求。

一对一、行列式不为零这两条，只要求$E$的内部。在$E$的边界上，可以不一一对应，雅可比行列式也可以为$0$。极坐标就是这样：${r=0}$的整条边变成了原点一个点。

三个变量时，换成有界的立体，边界由有限张:term[光滑曲面]{id="math.vector-calculus.smooth-surface"}（smooth surface）组成。把$\left|\frac{\partial(x,y,z)}{\partial(u,v,w)}\right|$乘在$\dd u\dd v\dd w$上，公式一样。

:::proof
**证明思路**：把$E$分成小矩形。每一块被$T$变成$D$里近似的平行四边形，面积约是$\left|\frac{\partial(x,y)}{\partial(u,v)}\right|\Delta u\Delta v$。这些像拼成$D$，于是

$$
\sum f\bigl(T(u_i,v_j)\bigr)\left|\frac{\partial(x,y)}{\partial(u,v)}\right|\Delta u\Delta v
$$

有两种看法。它是右边的黎曼和（Riemann sum），又近似$D$上的:term[二重积分]{id="math.vector-calculus.double-integral"}（double integral）。要说明「近似平行四边形」带来的误差在取极限时消失，严格的证明这里不给。
:::

为什么取绝对值：雅可比行列式为负，说明$T$把小块翻了个面，也就是朝向（orientation）反了。面积仍然是正的。

验算：极坐标${x=r\cos\theta}$、${y=r\sin\theta}$的雅可比行列式是

$$
\frac{\partial(x,y)}{\partial(r,\theta)}=\cos\theta\cdot r\cos\theta-(-r\sin\theta)\sin\theta=r ,
$$

正是[极坐标下的二重积分](lesson:math.vector-calculus.polar-double-integrals)里的因子$r$。

现在可以回答开头的问题。半径、角度都均匀地取，$(r,\theta)$平面上同样大的小矩形，分到的点就差不多一样多。变到圆盘里，小矩形的面积约乘上$r$。靠近圆心处$r$很小，同样多的点挤在很小的一块里。

怎样改？要让放大倍数处处一样。把$r^2$记作$u$，让$u$在 0 和 1 之间均匀地取，再开方得到半径。这时${x=\sqrt u\cos\theta}$，${y=\sqrt u\sin\theta}$，${u>0}$时

$$
\frac{\partial(x,y)}{\partial(u,\theta)}=\frac{\cos\theta}{2\sqrt u}\cdot\sqrt u\cos\theta-(-\sqrt u\sin\theta)\cdot\frac{\sin\theta}{2\sqrt u}=\frac12 .
$$

处处是$\frac12$。$(u,\theta)$平面上同样大的小块，变到圆盘里仍然一样大，点就均匀了。

边界情况：定理的条件不能丢。丢了一条会怎样，见第 7 题。

### 反过来的变换

::anchor{id="thm-jacobian-inverse"}
**反过来的雅可比行列式**　设$T$是一对一的，反过来的变换是${u=u(x,y)}$、${v=v(x,y)}$，两边都有:term[连续]{id="math.vector-calculus.continuous"}的:term[偏导数]{id="math.vector-calculus.partial-derivative"}。则在对应的点上${\frac{\partial(x,y)}{\partial(u,v)}\cdot\frac{\partial(u,v)}{\partial(x,y)}=1}$。

读法：两个放大倍数互为倒数。过去放大到 3 倍，回来就缩到三分之一。

:::proof
**证明思路**：先用$T$，再用反过来的变换，每一点都回到原处。由[链式法则的矩阵形式](lesson:math.vector-calculus.jacobian#thm-chain-rule-matrix)，两个:term[雅可比矩阵]{id="math.vector-calculus.jacobian-matrix"}相乘是单位矩阵（identity matrix）。

两个线性变换接连作用，带朝向的放大倍数相乘。合起来什么都没动，倍数是$1$，所以两个行列式的乘积是$1$，见[行列式的计算与性质](lesson:math.linear-algebra.determinant-properties#thm-det-product)。
:::

为什么有用：手里常常只有用旧变量表示新变量的式子，倒着解出来很麻烦。这时先算$\frac{\partial(u,v)}{\partial(x,y)}$，再取倒数，最后把结果用$u$、$v$写出来。不必解出$x$、$y$（例 2）。

反过来的变换从哪里来：设$T$的偏导数连续，:term[雅可比行列式]{id="math.vector-calculus.jacobian-determinant"}在一点不为零。[反函数定理](lesson:math.vector-calculus.inverse-implicit#thm-inverse-function)保证，在这一点附近有反过来的变换，它的偏导数也连续。这只管一点附近，整块区域上是不是一对一，要另外看。

## 几何图像

:::anim{component="linear-map-2d"}
matrix: [["cos(th)", "-r*sin(th)"], ["sin(th)", "r*cos(th)"]]
range: { x: [-3, 3], y: [-3, 3] }
show: [grid, square, basis, det]
sliders:
  - name: r
    min: 0.25
    max: 2.5
    step: 0.25
    default: 1.5
    label: |
      极坐标的$r$
  - name: th
    min: 0
    max: 6.25
    step: 0.25
    default: 0.75
    label: |
      极坐标的$\theta$（弧度）
:::

动画作用的是极坐标变换在$(r,\theta)$处的:term[雅可比矩阵]{id="math.vector-calculus.jacobian-matrix"}

$$
\begin{pmatrix}\cos\theta&-r\sin\theta\\\sin\theta&r\cos\theta\end{pmatrix}.
$$

它把单位正方形变成一个矩形，两条边沿着矩阵的两列。沿半径方向的一边长$1$，沿圆周方向的一边长$r$，整个矩形再转过角度$\theta$。

动画结束时，右上角显示的行列式等于$r$，和$\theta$无关。拖动$r$，面积的放大倍数跟着变。$r$越小，沿圆周方向压得越扁。

![两幅图，中间一个箭头。左图是 uv 平面上的矩形 0 ≤ u ≤ 2、0 ≤ v ≤ 1，画着间隔 0.5 的网格，涂成浅蓝色，其中 0.5 ≤ u ≤ 1、0 ≤ v ≤ 0.5 的一小格涂成棕色。右图是 xy 平面上它的像：由 x + y = 0、x + y = 2、x − y = 0、x − y = 1 围成的斜放的长方形，网格线变成和坐标轴成 45° 的两组平行线，涂成浅绿色，三个角标着 (1, 1)、(1.5, 0.5)、(0.5, −0.5)，棕色小格的像是一个小正方形。箭头上方写着 x = (u + v)/2，y = (u − v)/2。下方两行字：左边一个小格的面积是 0.25，变到右边，面积缩小一半；雅可比行列式是 −1/2，取绝对值，面积元 dx dy = (1/2) du dv。](substitution.svg)

这是例 2 的换元。$uv$平面上的矩形被变成斜放的长方形，每一小格都缩成原来面积的一半，所以${\dd x\dd y=\frac12\dd u\dd v}$。:term[雅可比行列式]{id="math.vector-calculus.jacobian-determinant"}是负的，说明图形还翻了个面。

## 例题

### 例 1　球坐标的雅可比行列式

:term[球坐标]{id="math.vector-calculus.spherical-coordinates"}的变换是${x=r\sin\theta\cos\varphi}$，${y=r\sin\theta\sin\varphi}$，${z=r\cos\theta}$。用三阶行列式算出$\frac{\partial(x,y,z)}{\partial(r,\theta,\varphi)}$。

**为什么想到这么做**：[柱坐标与球坐标下的三重积分](lesson:math.vector-calculus.cylindrical-spherical)里量小盒子的三条棱，得到$r^2\sin\theta$。这里用:term[换元公式]{id="math.vector-calculus.change-of-variables-formula"}的统一算法再算一次。先写出$3\times3$的:term[雅可比矩阵]{id="math.vector-calculus.jacobian-matrix"}，再用三阶行列式的六项公式。第三行有一个$0$，只剩四项。

**推导**：雅可比矩阵是

$$
\begin{pmatrix}\sin\theta\cos\varphi&r\cos\theta\cos\varphi&-r\sin\theta\sin\varphi\\\sin\theta\sin\varphi&r\cos\theta\sin\varphi&r\sin\theta\cos\varphi\\\cos\theta&-r\sin\theta&0\end{pmatrix}.
$$

六项里含${a_{33}=0}$的两项为$0$。其余四项两两合并：

$$
\begin{aligned}
r^2\sin\theta\cos^2\theta\,(\cos^2\varphi+\sin^2\varphi)&=r^2\sin\theta\cos^2\theta,\\
r^2\sin^3\theta\,(\sin^2\varphi+\cos^2\varphi)&=r^2\sin^3\theta .
\end{aligned}
$$

相加得${r^2\sin\theta(\cos^2\theta+\sin^2\theta)=r^2\sin\theta}$，和量棱长的结果一致。${0\le\theta\le\pi}$时它不为负，取不取绝对值都一样。

这次没有画图，也没有量棱长，只求了九个:term[偏导数]{id="math.vector-calculus.partial-derivative"}。换成别的新变量，照样这么算。

### 例 2　斜放的长方形

区域$D$由四条直线围成，它们是

$$
x+y=0,\quad x+y=2,\quad x-y=0,\quad x-y=1 .
$$

求$\iint_D(x+y)e^{x-y}\,\dd A$。

**为什么想到这么做**：区域的四条边都是$x+y$或$x-y$等于常数，被积函数也只含这两个组合。令${u=x+y}$、${v=x-y}$，被积函数变成$ue^v$。区域变成矩形${0\le u\le2}$、${0\le v\le1}$。

**推导**：先算容易的那一个，

$$
\frac{\partial(u,v)}{\partial(x,y)}=\det\begin{pmatrix}1&1\\1&-1\end{pmatrix}=-2 .
$$

所以${\frac{\partial(x,y)}{\partial(u,v)}=-\frac12}$，绝对值是$\frac12$。原式是

$$
\int_0^2\int_0^1ue^v\cdot\frac12\dd v\dd u=\frac12\cdot2\cdot(e-1)=e-1\approx1.718 .
$$

验算：也可以先解出${x=\frac{u+v}2}$、${y=\frac{u-v}2}$，直接算

$$
\frac{\partial(x,y)}{\partial(u,v)}=\frac12\cdot\Bigl(-\frac12\Bigr)-\frac12\cdot\frac12=-\frac12 ,
$$

结果一样。

$uv$平面上的矩形面积是 2，缩小一半，$D$的面积就是 1。所以$e-1$也是被积函数在$D$上的平均值。

## 常见误区

- 「换元时把$\dd x\dd y$直接换成$\dd u\dd v$。」要乘$\left|\frac{\partial(x,y)}{\partial(u,v)}\right|$。漏掉它，例 2 会算成$2(e-1)$，是正确值的两倍。
- 「:term[雅可比行列式]{id="math.vector-calculus.jacobian-determinant"}用$\frac{\partial(u,v)}{\partial(x,y)}$就行。」公式里要的是旧变量对新变量的$\frac{\partial(x,y)}{\partial(u,v)}$。手里只有另一个时，要取倒数。例 2 里忘了取倒数，会乘上$2$，算成$4(e-1)$，是正确值的四倍。
- 「雅可比行列式是负的，积分就变号。」公式里取的是绝对值。例 2 的雅可比行列式是$-\frac12$，被积函数在$D$的内部处处为正，积分当然也是正的。
- 「随便一个换元都能用这个公式。」定理对$T$和两块区域都有要求，写积分以前先逐条查一遍。漏查的后果见第 7 题。
