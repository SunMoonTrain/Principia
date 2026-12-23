---
id: math.calculus-of-variations.holonomic-constraints
title: |
  约束在曲面上的变分问题
goal: |
  会处理约束在曲面上的变分问题，写出曲面上两点间最短路径满足的方程。
prerequisites: [math.calculus-of-variations.several-functions, math.calculus-of-variations.isoperimetric-problems, math.linear-algebra.cross-product]
minutes: 27
summary: |
  约束在曲面上时乘子是一个函数，测地线的$\mathbf r''$沿曲面法向。
status: reviewed
---

## 这一节要回答的问题

在地球仪上，用一根线把北京和纽约绷紧连起来。两座城市都在北纬$40^\circ$附近，线却不沿着北纬$40^\circ$走。它一路往北，从北极旁边擦过去。

放到真的地球上，这条路约$1.1$万千米，沿北纬$40^\circ$走要约$1.44$万千米。绷紧的线，为什么偏要绕到北极附近去？

线总想变短，又离不开球面。这样的:term[变分问题]{id="math.calculus-of-variations.variational-problem"}（variational problem），在曲线的每一点都多了一个约束（constraint）。:term[等周问题]{id="math.calculus-of-variations.isoperimetric-problem"}（isoperimetric problem）里的积分约束（integral constraint），整条曲线却只有一个。每一点都有约束时，该怎样处理？

## 讲解

### 完整约束

空间曲线写成${\mathbf r(t)=\bigl(x(t),y(t),z(t)\bigr)}$，${t\in[0,1]}$，两端固定。长度是$\int_0^1|\mathbf r'|\,\dd t$，未知的是三个函数（见[多个未知函数与高阶导数](lesson:math.calculus-of-variations.several-functions)）。

曲线要落在曲面${G(x,y,z)=0}$上，就是要求对每个$t$都有${G\bigl(\mathbf r(t)\bigr)=0}$。这不是一个条件，而是每一点一个。

::anchor{id="def-holonomic-constraint"}
未知函数在每一点都必须满足的、不含导数的方程${G(t,y_1,\dots,y_n)=0}$，叫作:term[完整约束]{id="math.calculus-of-variations.holonomic-constraint"}（holonomic constraint）。

读法：它直接规定的是「能待在哪里」。「往哪边走、走多快」不写在方程里。

为什么这样定义：几何上「曲线落在曲面上」，力学上「珠子穿在铁丝上」，都是这种限制位置的条件。它们只涉及函数值，不涉及导数。它和积分约束不同：积分约束管整条曲线，只有一个，完整约束在每一点各有一个。

边界情况：如果能从${G=0}$解出一个变量，例如${z=g(x,y)}$，代进去就少了一个未知函数，约束也没有了。但这样的公式不一定能一次写出整张曲面，球面的上半和下半就要分开写。下面的乘子法则（multiplier rule）不需要这样做。

### 函数作乘子

::anchor{id="thm-holonomic-multiplier"}
**定理（:term[完整约束]{id="math.calculus-of-variations.holonomic-constraint"}的乘子法则）**　设$F$、$G$有连续的二阶偏导数，$y_1,\dots,y_n$有连续的二阶导数，两端的值都给定。设${J=\int_a^bF(t,y_1,\dots,y_n,y_1',\dots,y_n')\,\dd t}$在完整约束${G(t,y_1,\dots,y_n)=0}$下，在$(y_1,\dots,y_n)$处取局部极值，并且沿曲线${\nabla G=(G_{y_1},\dots,G_{y_n})}$处处不为零。那么有一个函数$\lambda(t)$，使${F_{y_k}-\dv{}{t}F_{y_k'}+\lambda(t)\,G_{y_k}=0}$，${k=1,\dots,n}$。

读法：没有约束时，每个方程的左边都得是零。有了约束，左边可以不是零，只是它们合成的向量，在每一点都得和$\nabla G$平行。平行的倍数一点一个，合起来就是函数$\lambda(t)$。

:::proof
**证明思路**：记方程左边前两项为$E_k$，${E=(E_1,\dots,E_n)}$。只考虑每一点都和曲面相切的变动$\eta$，即${\nabla G\cdot\eta=0}$。这时

$$
\delta J=\int_a^bE\cdot\eta\,\dd t=0 .
$$

取${\eta=\varphi(t)\,\mathbf v(t)}$。这里$\varphi$是两端为零的函数，向量$\mathbf v(t)$在每一点都和曲面相切。由:term[变分法基本引理]{id="math.calculus-of-variations.fundamental-lemma"}（fundamental lemma of the calculus of variations），${E\cdot\mathbf v=0}$。

这样的$\mathbf v$有很多：任取一个常向量，在每一点减去它沿$\nabla G$的分量就是。所以在每一点，$E$和所有与$\nabla G$垂直的向量都垂直。它只能和$\nabla G$平行，记作${E=-\lambda(t)\nabla G}$。

严格地说，$y+\varepsilon\eta$并不正好落在曲面上，要沿法向（normal direction）挪回去。挪动的量是$\varepsilon^2$量级，不影响一阶的计算，细节这里不展开。
:::

和[等周问题](lesson:math.calculus-of-variations.isoperimetric-problems)比较：那里一个积分约束配一个常数乘子。这里每一点一个约束，乘子就成了随$t$变化的函数。

### 测地线

取${F=|\mathbf r'|}$，约束是${G\bigl(\mathbf r(t)\bigr)=0}$，设${\mathbf r'}$处处不为零。乘子法则给出

$$
\dv{}{t}\frac{\mathbf r'}{|\mathbf r'|}=\lambda(t)\nabla G .
$$

长度和参数的取法无关，可以用弧长（arc length）$s$作参数，这时${|\mathbf r'|=1}$。方程化成

$$
\mathbf r''(s)=\lambda(s)\,\nabla G .
$$

::anchor{id="def-geodesic"}
设曲面${G=0}$上$\nabla G$处处不为零。曲面上以弧长为参数、满足${\mathbf r''=\lambda\nabla G}$的曲线，叫作这张曲面的:term[测地线]{id="math.calculus-of-variations.geodesic"}（geodesic），其中$\lambda$是$s$的函数。

读法：一直往前走，既不左拐也不右拐，走出来的就是测地线。

为什么这样定义：$\nabla G$是曲面的法向量（normal vector）。方程说曲线的「弯曲」全都朝着曲面的法向，是曲面自己弯，在曲面里看没有左右拐弯。它是曲面上的「直线」。

曲面上两点间最短的:term[光滑曲线]{id="math.vector-calculus.smooth-curve"}（smooth curve）一定是测地线，因为它是长度在约束下的局部极值。上面的定理要求二阶导数连续。只假设曲线光滑时结论也对，这里不证。

边界情况：反过来，测地线不一定最短。球面上超过半个大圆（great circle）的弧就不是最短的，见[雅可比条件与共轭点](lesson:math.calculus-of-variations.jacobi-condition)。圆柱面（cylinder）上的例子见几何图像。

微分几何（differential geometry）会从曲面本身的角度再讲测地线，见[测地线](lesson:math.differential-geometry.geodesics)。

## 几何图像

![圆柱面上从 A 到 B 的两条测地线和展开图](cylinder-geodesics.svg)

圆柱面可以剪开展平而不改变长度。展平以后，:term[测地线]{id="math.calculus-of-variations.geodesic"}就是直线段。

从上往下看，绿色的螺旋线（helix）从$A$逆时针转四分之一圈到$B$，展开后是连到$B$的线段。蓝色的顺时针转四分之三圈到$B$，展开后是连到$B$的另一个像$B'$的线段。两条都是测地线，绿色的更短。

## 例题

### 例 1　球面上的最短路径

在球面${x^2+y^2+z^2=R^2}$上，求两点之间长度的:term[极值曲线]{id="math.calculus-of-variations.extremal"}（extremal）。

**为什么想到这么做**：用:term[测地线]{id="math.calculus-of-variations.geodesic"}方程${\mathbf r''=\lambda\nabla G}$。这里${\nabla G=2\mathbf r}$，方程说$\mathbf r''$和$\mathbf r$平行。叉积（cross product）${\mathbf r\times\mathbf r''}$就是零，而它正是${\mathbf r\times\mathbf r'}$的导数。

**推导**：取${G=x^2+y^2+z^2-R^2}$，方程是${\mathbf r''=2\lambda\mathbf r}$。于是

$$
\dv{}{s}(\mathbf r\times\mathbf r')=\mathbf r'\times\mathbf r'+\mathbf r\times\mathbf r''=\mathbf 0 ,
$$

所以${\mathbf r\times\mathbf r'}$是一个常向量，记作$\mathbf n$。它不是零：到球心的距离不变，所以$\mathbf r'$和$\mathbf r$垂直，叉积的长度就是$R$。

$\mathbf n$和$\mathbf r(s)$垂直，所以整条曲线落在过球心、法向量为$\mathbf n$的平面上。极值曲线是大圆的弧。

乘子也能求出。把${\mathbf r\cdot\mathbf r=R^2}$求两次导数，得${\mathbf r'\cdot\mathbf r'+\mathbf r\cdot\mathbf r''=0}$，即${1+2\lambda R^2=0}$。所以${\lambda=-\frac{1}{2R^2}}$，在球面上是常数。

这就回答了开头的问题：绷紧的线走的是大圆。北纬$40^\circ$线不是大圆，它的圆心在地轴上，却不是球心。沿它走，$\mathbf r''$水平指向地轴，不指向球心，这就是一直在拐弯。

大圆却要落在过球心的平面上。北京和纽约的经度相差约$170^\circ$，几乎隔着地轴正对。过两城和球心的平面，和地轴的夹角只有约$6^\circ$，切出的大圆自然从北极旁边经过。

### 例 2　圆柱面上的测地线

在圆柱面${x^2+y^2=R^2}$上，求以弧长为参数的:term[测地线]{id="math.calculus-of-variations.geodesic"}。

**为什么想到这么做**：${\nabla G=(2x,2y,0)}$没有第三个分量，所以方程的第三个分量是${z''=0}$。前两个分量用圆柱的角度$\theta$表示。

**推导**：由${z''=0}$，得${z=ks+z_0}$。再记${x=R\cos\theta(s)}$、${y=R\sin\theta(s)}$，弧长作参数的条件是

$$
R^2\theta'^2+k^2=1 .
$$

所以$\theta'^2$是常数。$\theta'$连续，它也是常数。这时${(x'',y'')=-\theta'^2(x,y)}$，确实和$\nabla G$的前两个分量平行，方程都满足。

可见$\theta$和$z$都是$s$的一次函数，测地线是螺旋线。有两种特殊情形：

- ${k=0}$时，是水平的圆。
- ${\theta'=0}$时，是竖直的母线（generatrix）。

展开以后，横坐标是$R\theta$，纵坐标是$z$，都是$s$的一次函数，正是平面上的直线。把一张画了斜线的纸卷成筒，斜线就成了螺旋线，和几何图像一致。

## 常见误区

- 「:term[完整约束]{id="math.calculus-of-variations.holonomic-constraint"}也只配一个常数乘子。」每一点各有一个约束，乘子是函数$\lambda(t)$。积分约束才是一个约束配一个常数。
- 「:term[测地线]{id="math.calculus-of-variations.geodesic"}就是两点之间最短的路。」最短的:term[光滑曲线]{id="math.vector-calculus.smooth-curve"}是测地线，反过来不一定。球面上超过半个大圆的弧、几何图像里蓝色的那条，都是测地线，却不是最短的。
- 「测地线都像球面的大圆那样，落在一个平面里。」例 2 的螺旋线，只要既不水平也不竖直，就不在任何平面里。球面上能用平面来描述，靠的是例 1 里${\mathbf r\times\mathbf r'}$不变这个特殊的性质。
- 「乘子$\lambda$总是常数。」球面上用弧长作参数时恰好是常数（例 1），一般它随位置变化。例如在圆锥面上斜着走的测地线，离顶点越近弯得越厉害。
