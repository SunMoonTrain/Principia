---
id: math.vector-calculus.inverse-implicit
title: |
  反函数定理与隐函数定理
goal: |
  会用雅可比行列式判断映射是否局部可逆，并用隐函数定理求隐函数的偏导数。
prerequisites: [math.vector-calculus.jacobian, math.linear-algebra.determinant-properties]
minutes: 25
summary: |
  偏导数连续、雅可比矩阵可逆，映射就局部可逆；$F_y\ne0$时能解出$y(x)$。
status: reviewed
---

## 这一节要回答的问题

1638 年，笛卡儿（René Descartes）拿一条曲线考费马（Pierre de Fermat），要他求出它的切线。曲线的方程可以写成${x^3+y^3=3xy}$。今天的做法是把$y$看成$x$的函数，对方程两边求导。可从这个方程里很难解出$y$，凭什么说有这样一个函数？

平面到平面的:term[映射]{id="math.logic-sets.map"}（map）也有类似的问题。${(u,v)\mapsto(e^u\cos v,e^u\sin v)}$把起点$(u,v)$送到终点$(x,y)$。终点挪动一点，能不能倒推出起点该挪动多少？

两个问题都要先知道：附近有没有解，是不是只有一个。能不能不去解方程，只算一个数就知道答案？

## 讲解

### 反函数定理

::anchor{id="thm-inverse-function"}
**:term[反函数定理]{id="math.vector-calculus.inverse-function-theorem"}（inverse function theorem）**　设$\vb f$把$\R^n$里的一块区域映到$\R^n$，各分量有:term[连续]{id="math.vector-calculus.continuous"}（continuous）的:term[偏导数]{id="math.vector-calculus.partial-derivative"}（partial derivative），并且$\vb f$在$\vb a$处的:term[雅可比矩阵]{id="math.vector-calculus.jacobian-matrix"}（Jacobian matrix）的行列式不为$0$。则$\vb a$附近和$\vb f(\vb a)$附近各有一小块区域，$\vb f$在这两块之间一一对应，反过来的:term[映射]{id="math.logic-sets.map"}$\vb f^{-1}$也有连续的偏导数，并且${J_{\vb f^{-1}}\bigl(\vb f(\vb x)\bigr)=\bigl(J_{\vb f}(\vb x)\bigr)^{-1}}$。在两小块区域之间这样一一对应，叫作$\vb f$在$\vb a$附近局部可逆（locally invertible）。

读法：在一点算出行列式不为零，就知道附近倒得回去。倒回去的映射，雅可比矩阵就是原来的逆矩阵。

一元的情形是熟悉的。设$f'$连续，${f'(a)\ne0}$。那么$f'$在$a$附近不变号，$f$在那里严格单调。所以附近有反函数（inverse function），并且${(f^{-1})'=\frac1{f'}}$，两边在对应的点取值。

多元时，导数换成雅可比矩阵，「不为零」换成行列式不为零，倒数换成逆矩阵。

:::proof
**证明思路**：由:term[局部线性近似]{id="math.vector-calculus.local-linear-approximation"}（local linear approximation），${\vb f(\vb a+\vb h)\approx\vb f(\vb a)+J\vb h}$。所以解${\vb f(\vb x)=\vb y}$，近似于解线性方程组（system of linear equations）${J\vb h=\vb y-\vb f(\vb a)}$。$J$可逆，它有唯一解。再说明误差足够小，用逐次逼近（successive approximation）修正出真正的解，严格的证明这里不写。

导数的公式由:term[链式法则]{id="math.vector-calculus.chain-rule"}（chain rule）得到。${\vb f^{-1}\circ\vb f}$是:term[恒等映射]{id="math.logic-sets.identity-map"}（identity map），它的雅可比矩阵是单位矩阵（identity matrix）。所以${J_{\vb f^{-1}}J_{\vb f}=I}$（见[雅可比矩阵](lesson:math.vector-calculus.jacobian)第 5 题）。
:::

为什么看行列式：$J$可逆当且仅当${\det J\ne0}$（见[行列式的计算与性质](lesson:math.linear-algebra.determinant-properties#thm-det-invertible)）。这个行列式以后在[重积分的换元](lesson:math.vector-calculus.change-of-variables)里叫作:term[雅可比行列式]{id="math.vector-calculus.jacobian-determinant"}（Jacobian determinant）。

边界情况：结论只管一点附近。就算每一点附近都倒得回去，整体上也可能倒不回去（例 1）。

### 隐函数定理

先看单位圆${x^2+y^2=1}$。在$(0.6,0.8)$附近，它是函数${y=\sqrt{1-x^2}}$的图像。在$(1,0)$附近就不行：横坐标比$1$小一点时，上下各有一个点。

差别在哪里？令${F=x^2+y^2-1}$，则${F_y=2y}$。它在前一点不为零，在后一点是零。

::anchor{id="thm-implicit-function"}
**:term[隐函数定理]{id="math.vector-calculus.implicit-function-theorem"}（implicit function theorem）**　设$F(x,y)$在$(a,b)$附近有:term[连续]{id="math.vector-calculus.continuous"}的:term[偏导数]{id="math.vector-calculus.partial-derivative"}，${F(a,b)=0}$，${F_y(a,b)\ne0}$。则在$(a,b)$附近的一小块区域里，满足${F(x,y)=0}$的点恰好组成$a$附近的一个函数${y=\varphi(x)}$的图像。这个$\varphi$是唯一的，有连续的导数，满足${\varphi(a)=b}$，并且${\varphi'(x)=-\frac{F_x}{F_y}}$（在$\bigl(x,\varphi(x)\bigr)$处取值）。三个变量时，把条件换成${F(a,b,c)=0}$、${F_z(a,b,c)\ne0}$，附近就能解出${z=\varphi(x,y)}$，${\varphi_x=-\frac{F_x}{F_z}}$，${\varphi_y=-\frac{F_y}{F_z}}$。

读法：在曲线上的一点，只要$F$沿竖直方向的变化率不为零，附近就是某个函数的图像。不用解出这个函数，也求得了它的导数。

:::proof
**证明思路**：令${G(x,y)=\bigl(x,F(x,y)\bigr)}$。它的:term[雅可比矩阵]{id="math.vector-calculus.jacobian-matrix"}（Jacobian matrix）$\begin{pmatrix}1&0\\F_x&F_y\end{pmatrix}$的行列式是$F_y$，在$(a,b)$处不为零。由:term[反函数定理]{id="math.vector-calculus.inverse-function-theorem"}，$G$在$(a,b)$附近可逆。

曲线${F=0}$上的点$(x,y)$被映成$(x,0)$。倒过来，$G^{-1}(x,0)$就是曲线上横坐标为$x$的那一点，附近只有这一个。它的第二个坐标就是$\varphi(x)$。

对${F\bigl(x,\varphi(x)\bigr)=0}$求导，由:term[链式法则]{id="math.vector-calculus.chain-rule"}得${F_x+F_y\varphi'=0}$，解出$\varphi'$。
:::

为什么要${F_y\ne0}$：假如附近的曲线是可导函数$y(x)$的图像，求导得${F_x+F_yy'=0}$。${F_y=0}$而${F_x\ne0}$时，这个式子不可能成立。所以在这样的点，$y$写不成$x$的可导函数（differentiable function）。圆${x^2+y^2=1}$在$(\pm1,0)$处就是这样，那里的切线是竖直的。

边界情况：${F_y=0}$的点，定理什么也没有说，要一个一个另外看（第 7 题）。

由它还得到一个常用的结论。设$F$的偏导数连续，${F(a,b)=c}$，在这一点$(F_x,F_y)$不是零向量。那么:term[等值线]{id="math.vector-calculus.level-curve"}（level curve）${F=c}$在$(a,b)$附近是一条:term[光滑曲线]{id="math.vector-calculus.smooth-curve"}（smooth curve），证明见第 5 题。这正是[方向导数与梯度](lesson:math.vector-calculus.gradient#thm-gradient-direction)里留下没证的那一步。

## 几何图像

![单位圆 x² + y² = 1 画成蓝色。点 A(0.6, 0.8) 处画一个绿色的小方框，方框里的那一段圆弧是函数 y = √(1 − x²) 的图像，旁边写着 F_y = 1.6 ≠ 0。点 B(1, 0) 处画一个棕色的小方框，方框里同一个 x 对应上下两个 y，旁边写着 F_y = 0，切线竖直。两点处的切线画成虚线，A 处斜着，B 处竖直。下方两行字：F_y ≠ 0：附近的圆弧是某个函数 y(x) 的图像；F_y = 0：切线竖直，附近的圆弧写不成 y(x)，但能写成 x(y)。](implicit.svg)

图里${F(x,y)=x^2+y^2-1}$。在$A$点，${F_y=2y=1.6}$，不为零。方框里的圆弧是${y=\sqrt{1-x^2}}$的图像，斜率是${-\frac{F_x}{F_y}=-\frac{1.2}{1.6}=-0.75}$。

在$B$点，${F_y=0}$。不管方框取多小，比$1$小一点的$x$都对应上下两个点，写不成$y(x)$。可那里${F_x=2\ne0}$。交换$x$、$y$的地位再看，它能写成${x=\sqrt{1-y^2}}$。

## 例题

### 例 1　局部可逆、整体不可逆

${\vb f(u,v)=(e^u\cos v,e^u\sin v)}$。说明它在每一点附近都可逆，并求它的反过来的:term[映射]{id="math.logic-sets.map"}在点$(0,1)$处的:term[雅可比矩阵]{id="math.vector-calculus.jacobian-matrix"}。

**为什么想到这么做**：先算雅可比矩阵的行列式，看它是不是处处不为零。求反过来的映射的雅可比矩阵，不必解出反函数，用:term[反函数定理]{id="math.vector-calculus.inverse-function-theorem"}里的公式就行。$(0,1)$是起点$\bigl(0,\frac\pi2\bigr)$的终点。

**推导**：雅可比矩阵是

$$
J_{\vb f}=\begin{pmatrix}e^u\cos v&-e^u\sin v\\e^u\sin v&e^u\cos v\end{pmatrix},
$$

行列式是${e^{2u}(\cos^2v+\sin^2v)=e^{2u}}$，处处不为零，所以每一点附近都可逆。

在$\bigl(0,\frac\pi2\bigr)$处，${J_{\vb f}=\begin{pmatrix}0&-1\\1&0\end{pmatrix}}$。$\vb f^{-1}$在$(0,1)$处的雅可比矩阵，就是它的逆矩阵（inverse matrix）：

$$
\begin{pmatrix}\pdv ux&\pdv uy\\\pdv vx&\pdv vy\end{pmatrix}=\begin{pmatrix}0&1\\-1&0\end{pmatrix}.
$$

验算：由${u=\ln\sqrt{x^2+y^2}}$得${\pdv uy=\frac y{x^2+y^2}}$。它在$(0,1)$处是$1$，一致。

这就回答了开头的第二个问题。终点从$(0,1)$往右挪一点点，$v$就减少差不多同样多，$u$几乎不变。终点往上挪一点点，$u$增加差不多同样多，$v$几乎不变。

不过整体上倒不回去：${\vb f(u,v)=\vb f(u,v+2\pi)}$，不同的起点到了同一个终点。

### 例 2　笛卡儿叶形线上的切线

曲线${x^3+y^3-3xy=0}$（笛卡儿叶形线，folium of Descartes）过点$\bigl(\frac32,\frac32\bigr)$。说明它在这一点附近是某个函数$y(x)$的图像，并求$y'$。原点也在曲线上，那里能用:term[隐函数定理]{id="math.vector-calculus.implicit-function-theorem"}吗？

**为什么想到这么做**：令${F=x^3+y^3-3xy}$，检查$F_y$在这一点是否为零。不为零，就用${y'=-\frac{F_x}{F_y}}$，不必解出$y(x)$。

**推导**：${F_x=3x^2-3y}$，${F_y=3y^2-3x}$。在$\bigl(\frac32,\frac32\bigr)$处，两个都是${\frac{27}4-\frac92=\frac94}$。${F_y\ne0}$，所以附近的曲线是某个$y(x)$的图像，${y'=-\frac{9/4}{9/4}=-1}$。

原点处${F_x=F_y=0}$，定理用不上。曲线在原点自己和自己相交，附近写不成一个函数。

开头的问题也有了答案。只算出${F_y=\frac94}$这一个数，就知道附近真有这样一个函数，斜率也一步就得到。这一点处的切线是${x+y=3}$，三次方程始终没有去解。

## 常见误区

- 「:term[雅可比矩阵]{id="math.vector-calculus.jacobian-matrix"}的行列式处处不为零，:term[映射]{id="math.logic-sets.map"}就整体可逆。」:term[反函数定理]{id="math.vector-calculus.inverse-function-theorem"}只说每一点附近可逆。例 1 的映射处处满足条件，整体却不是一一对应。
- 「定理给出的$y(x)$，在整条曲线上都能用。」它只管一点附近。单位圆在$(0.6,0.8)$附近是${y=\sqrt{1-x^2}}$，下半圆就不在这个函数的图像上。
- 「求:term[隐函数]{id="math.calculus.implicit-function"}（implicit function）的导数，要先把$y$解出来。」不用，直接用${y'=-\frac{F_x}{F_y}}$。例 2 的叶形线要解三次方程才写得出$y(x)$，斜率却不必等它。
- 「反函数的:term[偏导数]{id="math.vector-calculus.partial-derivative"}是原来偏导数的倒数。」要把整个雅可比矩阵求逆，不是每个元素取倒数。例 1 在$(0,1)$处${\pdv ux=0}$。对应的点$\bigl(0,\frac\pi2\bigr)$处，${\pdv xu=e^u\cos v}$也是$0$，没有倒数。
