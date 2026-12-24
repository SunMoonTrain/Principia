---
id: physics.special-relativity.four-vectors
title: |
  四维矢量与闵可夫斯基度规
goal: |
  会用指标记号写出四维矢量和闵可夫斯基度规，并计算洛伦兹不变的内积。
prerequisites: [physics.special-relativity.spacetime-interval, math.linear-algebra.quadratic-forms]
minutes: 58
summary: |
  四维矢量像坐标差一样变换；用度规算出的内积在各惯性系相同。
status: reviewed
---

## 这一节要回答的问题

一座空间站停着不动，它的速度的三个分量全是零。飞船从旁边飞过，在飞船上看，空间站在倒退，速度不是零。

平面上的箭头不会这样。箭头的两个分量要是全为零，坐标轴随便怎么转，它们还是零。可见换一个:term[惯性系]{id="physics.special-relativity.inertial-frame"}（inertial frame）时，速度的三个分量不像箭头的分量那样变。

能不能再添一个数，凑成四个，让它们也有一套像样的变法？该添什么？

## 讲解

### 指标记号

先换一种写坐标的办法。把:term[事件]{id="physics.special-relativity.event"}（event）的四个坐标写成$x^\mu$，$\mu$取 0、1、2、3：

$$
x^0=ct,\quad x^1=x,\quad x^2=y,\quad x^3=z .
$$

上标是编号，不是乘方。$x^2$指$y$坐标，要写平方时加括号，如$(x^1)^2$。

作指标用的字母有分工：

- 希腊字母，如$\mu$、$\nu$、$\rho$，取 0 到 3。
- 拉丁字母，如$i$、$j$，只取空间的 1 到 3。

:term[标准位形]{id="physics.special-relativity.standard-configuration"}（standard configuration）下，$y$、$z$不变。:term[洛伦兹变换]{id="physics.special-relativity.lorentz-transformation"}（Lorentz transformation）写成一个$4\times4$的矩阵：

$$
\Lambda(\beta)=\begin{pmatrix}\gamma&-\gamma\beta&0&0\\-\gamma\beta&\gamma&0&0\\0&0&1&0\\0&0&0&1\end{pmatrix} .
$$

第$\mu$行、第$\nu$列的元素记作$\Lambda^\mu{}_\nu$，行、列都从 0 数起。变换就是

$$
x'^\mu=\sum_{\nu=0}^{3}\Lambda^\mu{}_\nu x^\nu .
$$

::anchor{id="def-summation-convention"}
同一项里，一个指标作为上标、下标各出现一次时，就表示对它从 0 到 3 求和，求和号省去不写。这个约定叫作:term[爱因斯坦求和约定]{id="physics.special-relativity.summation-convention"}（Einstein summation convention）。例如${x'^\mu=\Lambda^\mu{}_\nu x^\nu}$就是上面那个求和。

读法：看见一上一下两个相同的字母，就让它取遍 0 到 3，把四项加起来。

为什么这样约定：相对论的式子里，这样的求和到处都是。省掉求和号，式子短得多。求和总是一上一下配对，写错了也容易看出来。

被求和的指标换个字母，意思不变：${\Lambda^\mu{}_\nu x^\nu=\Lambda^\mu{}_\rho x^\rho}$。没有被求和的指标，等式两边要一致。上式两边都只剩$\mu$，它其实是四个等式，$\mu$取一个数就是一个。

边界情况：约定只管「一上一下」。$A^\mu B^\mu$这样两个都在上面的，按约定不求和。在本领域的式子里见到这样的写法，通常是写错了。

### 洛伦兹变换的一般形式

:term[标准位形]{id="physics.special-relativity.standard-configuration"}只是一种摆法。两个:term[惯性系]{id="physics.special-relativity.inertial-frame"}的坐标轴可以不平行，相对速度也可以不沿$x$轴。

设${t=t'=0}$时两个原点重合。任意两个惯性系之间的换算，都可以分成三步：

- 先转动空间坐标轴，让$x$轴沿着相对速度的方向。
- 再沿$x$轴作一次$\Lambda(\beta)$。
- 最后又转动一次，和新惯性系的坐标轴对齐。

每一步都保持:term[时空间隔]{id="physics.special-relativity.spacetime-interval"}（spacetime interval）不变。

::anchor{id="def-lorentz-general"}
保持任意两个:term[事件]{id="physics.special-relativity.event"}之间的时空间隔不变的线性坐标变换${x'^\mu=\Lambda^\mu{}_\nu x^\nu}$，统称:term[洛伦兹变换]{id="physics.special-relativity.lorentz-transformation"}。$\Lambda(\beta)$叫作沿$x$轴的推进（boost）。空间转动也是洛伦兹变换，它不改变$t$和$|\vb r|$。

读法：一种换坐标的办法，只要是线性的，又不改动任何一个间隔，就算洛伦兹变换。

为什么这样定义：两个惯性系之间的换算，必须保持间隔不变。时空又是均匀的，没有哪个地点、哪个时刻特殊。由此可以推出，换算是一个线性变换，再加一个平移，见[洛伦兹变换](lesson:physics.special-relativity.lorentz-transformation)第 7 题。原点重合时没有平移，换算就在这个定义里。

边界情况：

- 平移${x'^\mu=x^\mu+a^\mu}$也保持间隔。只要$a^\mu$不全为零，它就不是线性的，不算在内。
- 只把$x$变号，或者只把$t$变号，都合定义。可是惯性系都用右手坐标轴，钟都往前走，它们之间用不到这两种。下面说「换惯性系」，指的都是转动和推进。

### 四维矢量

::anchor{id="def-four-vector"}
四个量${A^\mu=(A^0,A^1,A^2,A^3)}$，如果换:term[惯性系]{id="physics.special-relativity.inertial-frame"}时总按${A'^\mu=\Lambda^\mu{}_\nu A^\nu}$变换，就叫作一个:term[四维矢量]{id="physics.special-relativity.four-vector"}（four-vector）。也就是说，它和两个:term[事件]{id="physics.special-relativity.event"}的坐标差$\Delta x^\mu$变得一样。$A^0$叫它的时间分量，$(A^1,A^2,A^3)$叫它的空间分量。

读法：平面上的矢量，是转动坐标轴时按同一套办法变的两个数。四维矢量，是换惯性系时按同一套办法变的四个数。

为什么这样定义：设两个四维矢量在一个惯性系里相等，${A^\mu=B^\mu}$。换到别的惯性系，两边乘的是同一个$\Lambda$，仍然相等。

所以，把物理定律写成四维矢量之间的等式，它自动在所有惯性系里形式相同。这正是:term[相对性原理]{id="physics.special-relativity.principle-of-relativity"}（principle of relativity）的要求。

坐标差$\Delta x^\mu$是最基本的四维矢量。只转动空间坐标轴时，四维矢量的空间分量像三维矢量那样转，时间分量不变。

边界情况：四个分量全是零的，换到哪个惯性系都全是零。随便四个量排在一起，却不一定是四维矢量。用质点的速度凑成的$(c,u_x,u_y,u_z)$合不合要求，例 2 来查。

### 闵可夫斯基度规与内积

平面上的点积（dot product）不随坐标轴转动而变。:term[四维矢量]{id="physics.special-relativity.four-vector"}也有这样的东西，线索在:term[时空间隔]{id="physics.special-relativity.spacetime-interval"}里：

$$
\Delta s^2=(\Delta x^0)^2-(\Delta x^1)^2-(\Delta x^2)^2-(\Delta x^3)^2 .
$$

把各项的系数排成一个对角矩阵，间隔就是坐标差的一个二次型（quadratic form）。

::anchor{id="def-minkowski-metric"}
对角矩阵${\eta=\mathrm{diag}(1,-1,-1,-1)}$，即${\eta_{00}=1}$、${\eta_{11}=\eta_{22}=\eta_{33}=-1}$、其余${\eta_{\mu\nu}=0}$，叫作:term[闵可夫斯基度规]{id="physics.special-relativity.minkowski-metric"}（Minkowski metric）。两个四维矢量的内积规定为${A\cdot B=\eta_{\mu\nu}A^\mu B^\nu=A^0B^0-A^1B^1-A^2B^2-A^3B^3}$。

读法：时间分量相乘取正号，三个空间分量相乘都取负号，再加起来。

为什么这样定义：照这个规定，坐标差和自己的内积正好是间隔。平面上，位移和自己的点积是距离的平方，这里是同一个样子：

$$
\Delta x\cdot\Delta x=\eta_{\mu\nu}\Delta x^\mu\Delta x^\nu=\Delta s^2 .
$$

这个二次型有一个正项、三个负项。把正负号写成一排，$(+,-,-,-)$，叫作它的:term[号差]{id="math.differential-geometry.metric-signature"}（signature）。由[惯性定理](lesson:math.linear-algebra.quadratic-forms#thm-inertia)（Sylvester's law of inertia），无论怎样作可逆的线性换元，正项、负项的个数都不变。所以时间和空间的差别，不是坐标取法造成的。

边界情况：$A\cdot A$可以是负数，也可以是零，所以「长度的平方」不一定是正的。$\eta$不是正定的，平面上的有些不等式，在时空里要反过来，见第 6 题。

::anchor{id="thm-metric-preserved"}
定理（:term[洛伦兹变换]{id="physics.special-relativity.lorentz-transformation"}保持度规）：线性变换$\Lambda$保持时空间隔，当且仅当${\Lambda\T\eta\Lambda=\eta}$，用指标写是${\Lambda^\rho{}_\mu\,\eta_{\rho\sigma}\Lambda^\sigma{}_\nu=\eta_{\mu\nu}}$。

读法：转动矩阵$R$满足${R\T R=I}$，长度因此不变。把中间的单位矩阵换成$\eta$，就是洛伦兹变换的条件。

:::proof
**证明**：把坐标差写成列向量$x$，间隔就是$x\T\eta x$。换了坐标，它成为

$$
(\Lambda x)\T\eta(\Lambda x)=x\T(\Lambda\T\eta\Lambda)x .
$$

如果${\Lambda\T\eta\Lambda=\eta}$，右边就是$x\T\eta x$，间隔不变。

反过来，设间隔不变。记${M=\Lambda\T\eta\Lambda-\eta}$，它是对称矩阵，对所有$x$都有${x\T Mx=0}$。对称矩阵由它的二次型[决定](lesson:math.linear-algebra.quadratic-forms#thm-polarization)，对所有$x$、$y$，

$$
x\T My=\frac14\bigl[(x+y)\T M(x+y)-(x-y)\T M(x-y)\bigr]=0 .
$$

让$x$、$y$取遍单位坐标向量，就知道$M$的每个元素都是零。
:::

拿$\Lambda(\beta)$验证一下。它是对称矩阵，$y$、$z$那两行不变，只需看左上角的一块：

$$
\begin{aligned}
&\begin{pmatrix}\gamma&-\gamma\beta\\-\gamma\beta&\gamma\end{pmatrix}\begin{pmatrix}1&0\\0&-1\end{pmatrix}\begin{pmatrix}\gamma&-\gamma\beta\\-\gamma\beta&\gamma\end{pmatrix}\\
&\quad=\begin{pmatrix}\gamma^2(1-\beta^2)&0\\0&-\gamma^2(1-\beta^2)\end{pmatrix}=\begin{pmatrix}1&0\\0&-1\end{pmatrix} .
\end{aligned}
$$

::anchor{id="thm-inner-product-invariant"}
定理（内积不变）：对任意两个四维矢量$A$、$B$，内积$A\cdot B$在所有:term[惯性系]{id="physics.special-relativity.inertial-frame"}里相同。

读法：各人量到的分量不同，照上面的办法合起来，得到的数却一样。

:::proof
**证明**：换到另一个惯性系，${A'=\Lambda A}$，${B'=\Lambda B}$，所以

$$
A'\cdot B'=(\Lambda A)\T\eta(\Lambda B)=A\T(\Lambda\T\eta\Lambda)B=A\T\eta B=A\cdot B .
$$
:::

$A$、$B$都取坐标差$\Delta x$，就回到间隔不变。

::anchor{id="def-lorentz-scalar"}
在所有惯性系里取同一个值的量，叫作:term[洛伦兹标量]{id="physics.special-relativity.lorentz-scalar"}（Lorentz scalar）。例如两个四维矢量的内积，两个:term[事件]{id="physics.special-relativity.event"}之间的时空间隔，一只钟沿自己的:term[世界线]{id="physics.special-relativity.worldline"}（world line）走过的:term[固有时]{id="physics.special-relativity.proper-time"}（proper time）。

读法：不必说明是谁量的，说出来大家都同意的数。

为什么起这个名字：三维里的标量（scalar），如长度、点积，在转动坐标轴时不变。这里把「转动」换成了洛伦兹变换。

边界情况：四维矢量的单个分量，例如时间分量$A^0$，一般不是洛伦兹标量，换了惯性系就变。

::anchor{id="def-four-vector-types"}
四维矢量$A$按$A\cdot A$的符号分成三类：${A\cdot A>0}$的叫作:term[类时]{id="physics.special-relativity.timelike"}（timelike）的，${A\cdot A<0}$的叫作:term[类空]{id="physics.special-relativity.spacelike"}（spacelike）的，${A\cdot A=0}$的叫作:term[类光]{id="physics.special-relativity.lightlike"}（lightlike）的。

读法：不管正负，比一比时间分量和空间部分，哪个更大。时间分量大的是类时，空间部分大的是类空，一样大的是类光。

为什么这样分类：$A\cdot A$是洛伦兹标量，所以在哪个惯性系里看都是同一类。取$A$为坐标差，就是[间隔的分类](lesson:physics.special-relativity.spacetime-interval#def-interval-types)。

边界情况：类光的四维矢量不一定是零，$(1,1,0,0)$就是类光的。零矢量也满足${A\cdot A=0}$，一般不单独讨论。

### 上标和下标

::anchor{id="def-lower-index"}
对:term[四维矢量]{id="physics.special-relativity.four-vector"}$A^\mu$，规定${A_\mu=\eta_{\mu\nu}A^\nu}$，即${A_0=A^0}$，${A_i=-A^i}$（$i$取 1、2、3）。这一步叫作降指标（lowering an index）。$A_\mu$叫$A$的下标分量（covariant components，也叫协变分量），$A^\mu$叫上标分量（contravariant components，也叫逆变分量）。

读法：把指标从上面搬到下面，时间分量照旧，空间分量变号。

为什么这样规定：有了下标分量，内积就写成一上一下的求和，度规里的负号都藏进了$A_\mu$：

$$
A\cdot B=A_\mu B^\mu=A^\mu B_\mu .
$$

$\eta$的逆矩阵记作$\eta^{\mu\nu}$，它的元素和$\eta_{\mu\nu}$一样。用它把指标升回去：${A^\mu=\eta^{\mu\nu}A_\nu}$。

边界情况：$A_\mu$和$A^\mu$描述的是同一个四维矢量，只是分量的写法不同。换:term[惯性系]{id="physics.special-relativity.inertial-frame"}时，下标分量不是乘$\Lambda$，而是乘$\Lambda$的逆矩阵，见第 5 题。

## 几何图像

![两个 45 度的圆锥顶点在 O，向上的是未来光锥，向下的是过去光锥，竖直轴是 ct，另有 x 轴和 y 轴。从 O 画出三个箭头：标着类时的在上面的锥里，标着类光的贴着锥面，标着类空的在锥外](light-cone-vectors.svg)

图上只画了两个空间方向，过原点 O 的:term[光锥]{id="physics.special-relativity.light-cone"}（light cone）是一个圆锥面：

$$
(x^0)^2=(x^1)^2+(x^2)^2 .
$$

从 O 出发画一个:term[四维矢量]{id="physics.special-relativity.four-vector"}，看箭头落在哪里：

- 落在锥内，是:term[类时]{id="physics.special-relativity.timelike"}的。
- 落在锥面上，是:term[类光]{id="physics.special-relativity.lightlike"}的。图上这个箭头贴在朝着我们的那一面，所以看上去在两条轮廓线之间。
- 落在锥外，是:term[类空]{id="physics.special-relativity.spacelike"}的。

:term[洛伦兹变换]{id="physics.special-relativity.lorentz-transformation"}会让箭头挪动，却不会让它越过锥面。因为$A\cdot A$是:term[洛伦兹标量]{id="physics.special-relativity.lorentz-scalar"}，它的符号变不了。

## 例题

### 例 1　在两个惯性系里算内积

在$S$里有两个:term[四维矢量]{id="physics.special-relativity.four-vector"}，各分量的单位相同：

$$
A=(5,4,0,0),\qquad B=(3,1,2,0) .
$$

$S'$相对$S$处于:term[标准位形]{id="physics.special-relativity.standard-configuration"}，${\beta=0.8}$。分别在两个:term[惯性系]{id="physics.special-relativity.inertial-frame"}里算$A\cdot B$、$A\cdot A$、$B\cdot B$。

**为什么想到这么做**：内积直接按$\eta$算。换到$S'$，只要用$\Lambda(0.8)$变换两个矢量。$A$的空间分量和时间分量之比恰好是$0.8$，到了$S'$里它只剩时间分量，算起来最省事。

**推导**：在$S$里，

$$
\begin{aligned}
A\cdot B&=5\times3-4\times1=11 ,\\
A\cdot A&=25-16=9 ,\\
B\cdot B&=9-1-4=4 .
\end{aligned}
$$

换到$S'$，${\gamma=\frac53}$。先算$A$：

$$
A'^0=\tfrac53(5-0.8\times4)=3,\qquad A'^1=\tfrac53(4-0.8\times5)=0 .
$$

再算$B$：

$$
B'^0=\tfrac53(3-0.8\times1)=\tfrac{11}3,\qquad B'^1=\tfrac53(1-0.8\times3)=-\tfrac73 .
$$

所以${A'=(3,0,0,0)}$，${B'=\bigl(\frac{11}3,-\frac73,2,0\bigr)}$。三个内积是

$$
\begin{aligned}
A'\cdot B'&=3\times\tfrac{11}3=11 ,\\
A'\cdot A'&=9 ,\\
B'\cdot B'&=\tfrac{121}9-\tfrac{49}9-4=4 .
\end{aligned}
$$

两个矢量的时间分量和$x$分量都变了，三个内积却和$S$里一样。所以算内积时，挑哪个惯性系都行，不妨挑一个让分量最简单的。

### 例 2　用速度凑成的四个量

质点在:term[惯性系]{id="physics.special-relativity.inertial-frame"}里的速度是$\vb u$。四个量$(c,u_x,u_y,u_z)$是不是:term[四维矢量]{id="physics.special-relativity.four-vector"}？

**为什么想到这么做**：开头想给速度添一个数。$\Delta x^\mu$除以$\Delta t$，得到的正是这四个量，添的是$c$。要说明它不合格，只要找到一个例子：它在另一个惯性系里的值，和按$\Lambda$算出的不一样。

**推导**：取一个在$S$里静止的质点，例如开头的空间站。它在$S$里的四个量是$(c,0,0,0)$。

到了$S'$里，它沿$x$轴以$-v$运动。所以四个量是$(c,-v,0,0)$。

可是，要是四维矢量，$(c,0,0,0)$照$\Lambda(\beta)$变换，应该变成$(\gamma c,-\gamma v,0,0)$。两者只在${v=0}$时相同，所以$(c,\vb u)$不是四维矢量。

毛病出在那个除数上。$\Delta x^\mu$是四维矢量，$\Delta t$却随惯性系变，一除就走了样。

不过两者只差一个倍数$\gamma$，它正是空间站在$S'$里的:term[洛伦兹因子]{id="physics.special-relativity.lorentz-factor"}（Lorentz factor）。把四个量都乘上质点自己的洛伦兹因子，这个例子就对上了：在$S$里因子是 1，在$S'$里因子是$\gamma$。质点怎样运动都是如此，见[四维速度与四维动量](lesson:physics.special-relativity.four-momentum)。

开头的问题就有了答案：添一个$c$，还要整个乘上洛伦兹因子。空间站静止时，这四个量是$(c,0,0,0)$，不是零矢量。所以换到飞船上，它的空间分量不再是零，也就不奇怪了。

## 常见误区

- 「$x^2$是$x$的平方。」在指标记号里，上标是编号，$x^2$是$y$坐标。平方要写成$(x^1)^2$。
- 「$A\cdot A$是长度的平方，不会是负数。」:term[闵可夫斯基度规]{id="physics.special-relativity.minkowski-metric"}不是正定的。:term[类空]{id="physics.special-relativity.spacelike"}的:term[四维矢量]{id="physics.special-relativity.four-vector"}，${A\cdot A<0}$。:term[类光]{id="physics.special-relativity.lightlike"}的，不是零矢量也有${A\cdot A=0}$。
- 「换了:term[惯性系]{id="physics.special-relativity.inertial-frame"}，四维矢量的分量不变。」分量一般会变，不变的是内积这类:term[洛伦兹标量]{id="physics.special-relativity.lorentz-scalar"}。
- 「随便四个物理量排在一起就是四维矢量。」要看换惯性系时，它们是不是按$\Lambda$变换。例 2 的$(c,\vb u)$就不是。
- 「$A_\mu$和$A^\mu$是两个不同的矢量。」它们是同一个四维矢量的两种分量写法，空间分量差一个负号。
