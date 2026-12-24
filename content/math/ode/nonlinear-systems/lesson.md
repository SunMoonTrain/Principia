---
id: math.ode.nonlinear-systems
title: |
  非线性系统与线性化
goal: |
  会求非线性系统的平衡点，并用雅可比矩阵线性化，判断平衡点附近的相图。
prerequisites: [math.ode.phase-plane-linear, math.vector-calculus.jacobian, math.calculus.polar-area]
minutes: 44
summary: |
  在平衡点用雅可比矩阵线性化；双曲时可信，中心要另想办法。
status: reviewed
---

## 这一节要回答的问题

加拿大的猞猁主要吃雪兔。从哈得孙湾公司（Hudson's Bay Company）近百年的毛皮收购记录看，两种动物的数量大约每十年起落一次。并没有谁按十年的周期去干预它们。

这样的起落，能不能是两种动物自己弄出来的？写成方程，它是非线性的，一般写不出解的公式。在数量不变的那个状态附近，它很像一个线性方程组，解绕着这个状态转圈。可是舍掉的那些小项，会不会让圈子慢慢缩回去，或者越转越大？

## 讲解

### 平衡点与线性化

设$x$、$y$是雪兔和猞猁的数量，单位适当选取。猞猁越多，雪兔增长得越慢。雪兔越多，猞猁增长得越快。最简单的写法是

$$
x'=x(1-y),\qquad y'=y(x-1) .
$$

${x=y=1}$时右边都是零，两种数量都不变，$(1,1)$是一个:term[平衡点]{id="math.ode.equilibrium-point"}（equilibrium point）。令${x=1+u}$、${y=1+w}$，看偏离它一点以后怎样：

$$
u'=-w-uw,\qquad w'=u+uw .
$$

$u$、$w$都很小时，$uw$比它们小得多。舍掉它，剩下${u'=-w}$、${w'=u}$，就是线性的了。

一般地，设平面上的:term[自治]{id="math.ode.autonomous-equation"}（autonomous）方程组${\vb x'=\vb f(\vb x)}$，${\vb f=(f_1,f_2)}$的分量有连续的偏导数（partial derivative）。平衡点$\vb x^*$满足${\vb f(\vb x^*)=\vb 0}$。用${\vb u=\vb x-\vb x^*}$表示偏离平衡点的量。由[雅可比矩阵](lesson:math.vector-calculus.jacobian#thm-local-linear)（Jacobian matrix）给出的近似，

$$
\vb u'=\vb f(\vb x^*+\vb u)=J\vb u+\vb r(\vb u),\qquad
J=\begin{pmatrix}\frac{\partial f_1}{\partial x_1}&\frac{\partial f_1}{\partial x_2}\\[4pt]\frac{\partial f_2}{\partial x_1}&\frac{\partial f_2}{\partial x_2}\end{pmatrix}.
$$

$J$的四个元素都在$\vb x^*$处取值。$\vb r(\vb u)$是高阶的小量：${\vb u\to\vb 0}$时，它的长度除以$|\vb u|$趋于零。

::anchor{id="def-linearization"}
线性方程组$\vb u'=J\vb u$叫作$\vb x'=\vb f(\vb x)$在平衡点$\vb x^*$处的:term[线性化]{id="math.ode.linearization"}（linearization），其中$J$是$\vb f$在$\vb x^*$处的雅可比矩阵。

读法：把目光移到平衡点旁边，放大了看，非线性的方程组差不多就是这个线性方程组。

为什么这样定义：$\vb u$很小时，一般说来，舍掉的小量比$J\vb u$小得多。舍掉它，就得到一个可以完全分析的线性方程组。一维的[判别法](lesson:math.ode.autonomous-equations#thm-linearization)看$f'(y^*)$的符号，是同一个想法。那里的$f'(y^*)$就是$1\times1$的雅可比矩阵。

边界情况：$\vb f$本身是线性的$A\vb x$时，${J=A}$，线性化就是原来的方程组。

### 双曲平衡点

::anchor{id="def-hyperbolic"}
雅可比矩阵$J$的特征值（eigenvalue）的实部都不为零时，:term[平衡点]{id="math.ode.equilibrium-point"}$\vb x^*$叫作:term[双曲平衡点]{id="math.ode.hyperbolic-equilibrium"}（hyperbolic equilibrium point）。

读法：线性化的解，每一部分不是按指数缩小，就是按指数放大。没有光转圈的。除了平衡点本身，也没有停着不动的。

为什么这样定义：把$J$稍微改动一点，特征值只移动一点。实部本来不为零时，符号就不变。舍掉的高阶小量，正像这样一点改动。

以迹（trace）$T$、行列式$D$为坐标画平面，不双曲的只有两处：

- 横轴${D=0}$，这时有一个特征值是$0$。
- 纵轴的正半轴（${T=0}$，${D>0}$），这时特征值是一对纯虚数。

所以:term[鞍点]{id="math.ode.saddle-point"}（saddle point）、:term[结点]{id="math.ode.node"}（node）、:term[焦点]{id="math.ode.focus"}（focus）都是双曲的，:term[中心]{id="math.ode.center"}（center）不是。

::anchor{id="thm-hartman-grobman"}
**:term[哈特曼-格罗布曼定理]{id="math.ode.hartman-grobman-theorem"}（Hartman-Grobman theorem）**　设$\vb f$有连续的偏导数，$\vb x^*$是${\vb x'=\vb f(\vb x)}$的双曲平衡点。则在$\vb x^*$附近，这个方程组和它的:term[线性化]{id="math.ode.linearization"}有同样样子的:term[相图]{id="math.ode.phase-portrait"}（phase portrait）：有一个来回都连续的一一对应，把$\vb x^*$附近的:term[轨线]{id="math.ode.trajectory"}（trajectory）变成线性化的轨线，并保持运动的方向。所以稳定性由线性化决定：$J$的特征值的实部都为负时$\vb x^*$:term[渐近稳定]{id="math.ode.asymptotically-stable"}（asymptotically stable），有一个为正时不稳定。

读法：把线性化的相图画在橡皮膜上，揉一揉、不撕破，就是真的相图在平衡点附近的样子。进来的还是进来，出去的还是出去。

:::proof
**证明思路**：这里不证，只说直观的道理。把$\vb u$分成两部分，一部分归实部为负的特征值管，一部分归实部为正的管。线性化让前一部分按指数缩小，让后一部分按指数放大。

选取合适的坐标，这两种变化的快慢都和那一部分的大小成正比。高阶的小量却比$|\vb u|$小得多。离$\vb x^*$越近，它越显得微不足道，只能把轨线推弯一点，改变不了去向。
:::

不过，盘旋着进来的焦点和不盘旋的结点，也能这样互相揉成。只凭这条定理，分不清它们。还有一条更细的结论，这里也不证。

::anchor{id="thm-type-preserved"}
**类型也保留**　设$\vb f$足够光滑（分量由多项式、正弦这类函数组成就够了）。线性化是鞍点、焦点、两个特征值不相等的结点时，原来的方程组在$\vb x^*$附近的样子也分别是鞍点、焦点、结点。

读法：双曲而两个特征值不相等时，线性化说是哪一种，原来的方程组就是哪一种。这些名字对非线性的方程组也照用。附近的轨线都绕着平衡点盘旋进入，或者都盘旋离开，它就叫焦点。附近的轨线都是绕平衡点的闭曲线，它就叫中心。

中心不是双曲的，线性化判断不了。看这个例子：

$$
x'=-y+x(x^2+y^2),\qquad y'=x+y(x^2+y^2) .
$$

它在原点的线性化是${x'=-y}$、${y'=x}$，原点是中心。换成极坐标（polar coordinates），却得到${r'=r^3}$、${\theta'=1}$（第 5 题）。$r$一直在增大，轨线盘旋着离开原点。原点其实是不稳定的焦点。

猞猁和雪兔的线性化也是${u'=-w}$、${w'=u}$，和这个例子的一样。所以单看线性化，还不能说它们的数量会一直转圈。

### 守恒量与中心

::anchor{id="def-conserved"}
设$E(\vb x)$有连续的偏导数。如果它沿着${\vb x'=\vb f(\vb x)}$的每个解都不变，即${\frac{\partial E}{\partial x_1}f_1+\frac{\partial E}{\partial x_2}f_2\equiv0}$，并且在任何一小块区域上都不是常数，就说$E$是这个方程组的:term[守恒量]{id="math.ode.conserved-quantity"}（conserved quantity）。

读法：解走到哪里，$E$的值都和出发时一样。左边那个式子，就是$E(\vb x(t))$对$t$的导数。

为什么这样定义：有守恒量时，每条:term[轨线]{id="math.ode.trajectory"}都待在$E$的一条等值线（level curve）上。画出等值线，不解方程就知道轨线在哪里。不加「在任何一小块区域上都不是常数」，常数函数就成了守恒量，什么也说明不了。

例如没有阻尼的单摆${\theta'=v}$、${v'=-\sin\theta}$，能量${E=\frac12v^2-\cos\theta}$是守恒量：

$$
\frac{\dd E}{\dd t}=v\cdot(-\sin\theta)+\sin\theta\cdot v=0 .
$$

边界情况：有阻尼时能量在减少，它就不再是守恒量。

::anchor{id="thm-conserved-center"}
**守恒量与:term[中心]{id="math.ode.center"}**　设$\vb f$有连续的偏导数，$E$是$\vb x'=\vb f(\vb x)$的守恒量，$\vb x^*$是孤立的:term[平衡点]{id="math.ode.equilibrium-point"}（附近没有别的平衡点），并且$E$在$\vb x^*$处取严格的局部极小值。则$\vb x^*$附近的轨线都是绕$\vb x^*$的闭曲线，$\vb x^*$是中心。

读法：把$E$看成高度，$\vb x^*$就是碗底。轨线只能沿着等高线走，绕碗底一圈，回到原处。

:::proof
**证明思路**：离$\vb x^*$很近的解，被一圈等值线关在里面，跑不远。附近没有别的平衡点，它停不下来，也碰不到$\vb x^*$，那里的$E$更小。它只好绕着$\vb x^*$走，绕一圈回到出发的地方。

还要排除它盘旋着贴向一条闭曲线。要是这样，附近一片轨线上的$E$都等于闭曲线上的那个值。$E$在一小块区域上就成了常数，和守恒量的定义矛盾。这里不细证。
:::

取严格的局部极大值时，把$E$换成$-E$，结论一样。

所以:term[线性化]{id="math.ode.linearization"}是中心时，可以再找一个守恒量来确认。[相空间与刘维尔定理](lesson:physics.analytical-mechanics.phase-space-liouville#def-center-saddle)里，势能的极小点周围是闭曲线，就是这个定理的一个例子。

## 几何图像

:::anim{component="phase-portrait"}
system: { x: "y", y: "-sin(x) - b*y" }
range: { x: [-7, 7], y: [-3.5, 3.5] }
dt: 0.01
initial:
  - [1, 0]
  - [2.5, 0]
  - [-3.1, 0.05]
  - [-7, 2.2]
  - [7, -2.2]
  - [-7, 3]
  - [7, -3]
sliders:
  - name: b
    min: 0
    max: 1
    step: 0.1
    default: 0
    label: |
      阻尼$b$
:::

这是单摆${\theta''=-\sin\theta-b\theta'}$。横轴是角度$\theta$（图上写作 x），纵轴是角速度$\theta'$（图上写作 y）。

${b=0}$时：

- $(0,0)$、$(\pm2\pi,0)$是:term[中心]{id="math.ode.center"}，都是摆垂在最低点。周围的闭曲线是来回摆。
- $(\pm\pi,0)$是:term[鞍点]{id="math.ode.saddle-point"}，是摆倒立在最高点。
- 上面、下面的波浪线是绕着悬点一直转圈。

拖动$b$，${b>0}$时中心变成:term[渐近稳定]{id="math.ode.asymptotically-stable"}的:term[焦点]{id="math.ode.focus"}，摆动越来越小。鞍点仍是鞍点。

看从$(-3.1,0.05)$出发的那一点，它几乎倒立着。没有阻尼时，它倒下来又转上去，越过另一边的最高点。有了阻尼，它再也上不去，最后停向$(0,0)$。

## 例题

### 例 1　有阻尼的单摆

用:term[线性化]{id="math.ode.linearization"}判断${\theta'=v}$、${v'=-\sin\theta-bv}$（${0<b<2}$）的:term[平衡点]{id="math.ode.equilibrium-point"}各是什么类型。

**为什么想到这么做**：先求右边都为零的点。再求雅可比矩阵，在每个平衡点代值，用迹和行列式分类。只要平衡点是双曲的，结论就可靠。

**推导**：右边都为零，就是${v=0}$、${\sin\theta=0}$。平衡点是$(k\pi,0)$，$k$是整数。雅可比矩阵是

$$
J=\begin{pmatrix}0&1\\-\cos\theta&-b\end{pmatrix}.
$$

- $k$为偶数时${\cos\theta=1}$。${T=-b<0}$，${D=1}$，${T^2-4D=b^2-4<0}$。线性化是:term[渐近稳定]{id="math.ode.asymptotically-stable"}的:term[焦点]{id="math.ode.focus"}。
- $k$为奇数时${\cos\theta=-1}$，于是${D=-1<0}$，线性化是:term[鞍点]{id="math.ode.saddle-point"}。

特征值的实部都不为零，平衡点都是双曲的。由:term[哈特曼-格罗布曼定理]{id="math.ode.hartman-grobman-theorem"}和它后面「类型也保留」那条，原来的单摆也是这样。最低点是渐近稳定的焦点，最高点是鞍点。

最低点的摆推一下，来回摆几次，越摆越小。倒立的摆碰一下就倒。除非推得正好，让它慢慢停在顶上，那是进入鞍点的两条:term[轨线]{id="math.ode.trajectory"}。

### 例 2　捕食者和猎物

雪兔和猞猁的数量满足${x'=x(1-y)}$、${y'=y(x-1)}$，都是正数。判断:term[平衡点]{id="math.ode.equilibrium-point"}$(1,1)$的类型。

**为什么想到这么做**：$(1,1)$处的:term[线性化]{id="math.ode.linearization"}是:term[中心]{id="math.ode.center"}，不是双曲的，线性化判断不了。试着找一个:term[守恒量]{id="math.ode.conserved-quantity"}。把两个方程相除，$\frac{\dd y}{\dd x}=\frac{y(x-1)}{x(1-y)}$，可以分离变量。

**推导**：先看线性化。

$$
J=\begin{pmatrix}1-y&-x\\y&x-1\end{pmatrix},\qquad J(1,1)=\begin{pmatrix}0&-1\\1&0\end{pmatrix}.
$$

${T=0}$，${D=1}$，确实是中心。

再找守恒量。分离变量得$\frac{1-y}{y}\dd y=\frac{x-1}{x}\dd x$。两边积分，猜出${E=x-\ln x+y-\ln y}$。验证：

$$
\begin{aligned}
\frac{\dd E}{\dd t}&=\Bigl(1-\frac1x\Bigr)x(1-y)+\Bigl(1-\frac1y\Bigr)y(x-1)\\
&=(x-1)(1-y)+(y-1)(x-1)=0 .
\end{aligned}
$$

$x-\ln x$的导数是$1-\frac1x$，只在${x=1}$处为零。所以$E$在任何一小块区域上都不是常数，它是守恒量。

这个导数在${x=1}$处由负变正。所以$x-\ln x$在那里取严格的最小值，$y-\ln y$在${y=1}$处也一样。于是$E$在$(1,1)$处取严格的极小值。

$x$、$y$都是正数时，平衡点只有$(1,1)$一个，它是孤立的。由守恒量与中心的定理，它是中心。

开头的问题有了答案。在这个模型里，雪兔多了，猞猁跟着多。猞猁多了，雪兔减少，猞猁随后也减少，雪兔又多起来。

不用外界干预，数量自己就会起落。圈子既不缩回去，也不越转越大，给出这个保证的是守恒量，不是线性化。

这个模型叫作洛特卡-沃尔泰拉方程（Lotka–Volterra equations），是很粗略的理想化。雪兔还受食物和别的捕食者影响。方程稍加修改，守恒量就可能没有了。它只说明：这样的起落，可以由两种动物自己产生。

## 常见误区

- 「:term[线性化]{id="math.ode.linearization"}是:term[中心]{id="math.ode.center"}，原来的方程组就是中心。」中心不是双曲的，非线性项可以把它变成:term[焦点]{id="math.ode.focus"}。要用:term[守恒量]{id="math.ode.conserved-quantity"}等别的办法确认（例 2）。
- 「非线性方程组只有一个:term[平衡点]{id="math.ode.equilibrium-point"}，在原点。」可以有好几个，也可以都不在原点。每个平衡点都要分别代值、分别线性化（例 1）。
- 「线性化在整个平面上都近似原来的方程组。」只在平衡点附近可靠。推得够猛，单摆会一直转圈。它在最低点的线性化，:term[轨线]{id="math.ode.trajectory"}却只会绕着原点来回摆。
- 「特征值的实部都为负，从哪里出发的解就都趋于这个平衡点。」这只保证附近出发的解趋于它。有阻尼的单摆有无穷多个:term[渐近稳定]{id="math.ode.asymptotically-stable"}的平衡点，各自吸引自己附近的解。
