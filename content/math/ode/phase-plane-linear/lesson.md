---
id: math.ode.phase-plane-linear
title: |
  平面线性系统的相图
goal: |
  会按特征值把平面线性系统的平衡点分成结点、鞍点、焦点和中心，并画出相图。
prerequisites: [math.ode.eigen-solutions, math.linear-algebra.complex-eigenvalues, math.ode.autonomous-equations]
minutes: 44
summary: |
  同号实特征值是结点，异号是鞍点，复的是焦点，纯虚的是中心。
status: reviewed
---

## 这一节要回答的问题

把一根细杆做的摆倒过来，让它几乎竖直地立着，只偏开一点点。松手，它就倒下去。往回猛推一把，它冲过最高点，从另一边倒下去。有没有一种推法，让它不快不慢，正好朝最高点停过去？

同一个摆在最低点附近，却只会来回晃。加上一点阻尼，又变成越晃越小。平衡位置附近的运动，一共有几种样子？能不能不解方程，只看几个数就分得出来？

## 讲解

### 相图

摆的状态是角度和角速度两个数，对应平面上的一个点。先不管摆，看一般的平面方程组${\vb x'=A\vb x}$，$A$是$2\times2$的实矩阵。原点总是它的:term[平衡点]{id="math.ode.equilibrium-point"}（equilibrium point）。

::anchor{id="def-phase-portrait"}
在:term[相平面]{id="math.ode.phase-plane"}（phase plane）上画出有代表性的几条:term[轨线]{id="math.ode.trajectory"}（trajectory），标出运动的方向，得到的图叫作方程组的:term[相图]{id="math.ode.phase-portrait"}（phase portrait）。

读法：相图是一张路线图。从哪里出发，就顺着那里的箭头走。

为什么这样定义：一张相图把从各处出发的解的去向画在一起。不用写出公式，就看得出解是趋近还是远离平衡点，会不会转圈。

${\det A\ne0}$时，${A\vb x=\vb 0}$只有零解，原点是唯一的平衡点。相图大致是哪一种样子，看$A$的两个特征值（eigenvalue）。它们是

$$
\lambda^2-(\operatorname{tr}A)\lambda+\det A=0
$$

的根，$\operatorname{tr}A$是$A$的迹（trace），即主对角元之和。

边界情况：${\det A=0}$时，平衡点不止原点一个，下面的分类都不适用。例子见第 7 题。

### 实特征值：结点与鞍点

设$A$的特征值$\lambda_1$、$\lambda_2$是不相等的实数，都不为零。它们的特征向量（eigenvector）依次是$\vb v_1$、$\vb v_2$。由[用特征向量写出全部的解](lesson:math.ode.eigen-solutions#thm-eigen-general)，解是

$$
\vb x=c_1e^{\lambda_1t}\vb v_1+c_2e^{\lambda_2t}\vb v_2 .
$$

$c_1$、$c_2$恰有一个是零时，:term[轨线]{id="math.ode.trajectory"}沿着一个特征向量的方向，是以原点为端点的半直线。原点本身不在上面。都不是零时，是两种指数运动的叠加。

::anchor{id="def-node-saddle"}
两个特征值是同号的实数时，原点叫作:term[结点]{id="math.ode.node"}（node）：都为负时所有轨线都趋于原点，原点是:term[渐近稳定]{id="math.ode.asymptotically-stable"}（asymptotically stable）的；都为正时除原点外的轨线都离开原点，原点不稳定。两个特征值是异号的实数时，原点叫作:term[鞍点]{id="math.ode.saddle-point"}（saddle point）：负特征值的特征向量方向上的两条轨线趋于原点，正特征值方向上的两条离开原点，其余的轨线从远处来，先靠近、再离开。

读法：结点是四面八方一起进，或者一起出。鞍点是一个方向进，另一个方向出，所以也不稳定。

为什么这样定义：先看结点。设${\lambda_1<\lambda_2<0}$，这时$e^{\lambda_1t}$比$e^{\lambda_2t}$衰减得快。只要${c_2\ne0}$，$t$大了以后解就越来越接近$c_2e^{\lambda_2t}\vb v_2$。所以除了$\vb v_1$方向上的两条，轨线都贴着衰减得慢的$\vb v_2$方向进入原点。

再看鞍点。特征向量方向上的四条轨线，把平面分成四块。其余的轨线像双曲线一样，从原点旁边绕过去。一维的${x'=\lambda x}$（${\lambda\ne0}$）没有这种样子：:term[平衡点]{id="math.ode.equilibrium-point"}两侧的箭头，只能都指向它，或都背离它。

边界情况：两个特征值相等，${\lambda_1=\lambda_2=\lambda\ne0}$时，也叫结点。它有两种样子：

- ${A=\lambda I}$：每条轨线都是半直线，从各个方向笔直地进入或离开。
- ${A\ne\lambda I}$：特征向量只有一个方向，轨线都贴着它进入或离开，见[矩阵指数](lesson:math.ode.matrix-exponential)的几何图像。

:term[鞍结分岔]{id="math.ode.saddle-node-bifurcation"}（saddle-node bifurcation）的名字，就来自这两种平衡点。平面上的方程组随参数变化时，一个鞍点和一个结点可以靠近、合并，然后一起消失。见[分岔](lesson:math.ode.bifurcations#def-saddle-node)。

### 复特征值：焦点与中心

实矩阵的特征值不是实数时，两个互为共轭，见[复特征值成对出现](lesson:math.linear-algebra.complex-eigenvalues#thm-conjugate-pairs)。记作${\alpha\pm i\beta}$，${\beta>0}$。$e^{(\alpha+i\beta)t}$乘上特征向量，是一个复的解。可我们要的是实的解。

::anchor{id="thm-complex-solutions"}
**复特征值给出的实解**　设二阶实矩阵$A$有特征值$\alpha+i\beta$（$\beta\ne0$），对应的特征向量是$\vb a+i\vb b$，$\vb a$、$\vb b$是实向量。则$e^{\alpha t}(\vb a\cos\beta t-\vb b\sin\beta t)$和$e^{\alpha t}(\vb a\sin\beta t+\vb b\cos\beta t)$是${\vb x'=A\vb x}$的两个线性无关的实解。

读法：一个复的解，拆成实部和虚部，正好是两个实的解。

:::proof
**证明思路**：和[特征值给出的解](lesson:math.ode.eigen-solutions#thm-eigen-solution)一样代入，${\vb z=e^{(\alpha+i\beta)t}(\vb a+i\vb b)}$满足${\vb z'=A\vb z}$。由欧拉公式（Euler's formula），

$$
\vb z=e^{\alpha t}(\cos\beta t+i\sin\beta t)(\vb a+i\vb b) .
$$

乘开以后，实部和虚部正是上面两个函数。$A$是实矩阵，所以${\vb z'=A\vb z}$的实部、虚部各自成立，它们都是解。

它们在${t=0}$处的值是$\vb a$、$\vb b$。假如它们成比例，$\vb a+i\vb b$就是某个实向量的复数倍。那个实向量也是特征向量，特征值就得是实数，和${\beta\ne0}$矛盾。所以两个解线性无关。
:::

全部的实解就是这两个的线性组合。不恒为零的，都是$e^{\alpha t}$乘上一个绕原点转的向量，转一圈用时$\frac{2\pi}\beta$。

::anchor{id="def-focus-center"}
设$A$的特征值是$\alpha\pm i\beta$（$\beta>0$）。$\alpha\ne0$时，除原点外的:term[轨线]{id="math.ode.trajectory"}绕着原点盘旋，原点叫作:term[焦点]{id="math.ode.focus"}（focus，也叫 spiral point）：$\alpha<0$时盘旋着进入原点，:term[渐近稳定]{id="math.ode.asymptotically-stable"}；$\alpha>0$时盘旋着离开，不稳定。$\alpha=0$时，除原点外的轨线都是绕原点的闭曲线（椭圆），原点叫作:term[中心]{id="math.ode.center"}（center）。

读法：虚部管转得多快，实部管往里还是往外。

为什么这样定义：转一圈以后，解变为原来的$e^{2\pi\alpha/\beta}$倍。${\alpha<0}$时每圈缩小，${\alpha>0}$时每圈放大。${\alpha=0}$时正好回到原处，所以轨线是闭的，周期是$\frac{2\pi}\beta$。

边界情况：中心附近出发的解一直留在附近，却不趋于原点，所以中心不是渐近稳定的。按以后[李雅普诺夫函数与稳定性](lesson:math.ode.lyapunov-stability)里的说法，它是:term[稳定]{id="math.ode.lyapunov-stable"}（stable）而不渐近稳定的。

光看特征值，定不出往哪边转。$\begin{pmatrix}0&-1\\1&0\end{pmatrix}$和$\begin{pmatrix}0&1\\-1&0\end{pmatrix}$的特征值都是$\pm i$，前一个逆时针，后一个顺时针。

转的方向要看$A$的左下角元素$a_{21}$。在$(1,0)$处，速度是$A$的第一列$(a_{11},a_{21})$。${a_{21}>0}$时往上走，是逆时针。${a_{21}<0}$时往下走，是顺时针。

$a_{21}$不会是零，否则$A$是上三角的，特征值就都是实数了。看一个点就够：速度只要在某处正对着原点或背着原点，那里就有实的特征向量。复特征值时没有这样的地方，所以各处都朝同一边转。

### 用迹和行列式分类

::anchor{id="thm-trace-det"}
**用迹和行列式分类**　设$T=\operatorname{tr}A$、$D=\det A\ne0$。(1) $D<0$时原点是:term[鞍点]{id="math.ode.saddle-point"}；(2) $D>0$、$T^2\ge4D$时原点是:term[结点]{id="math.ode.node"}，$T<0$时:term[渐近稳定]{id="math.ode.asymptotically-stable"}，$T>0$时不稳定；(3) $D>0$、$T^2<4D$时，$T\ne0$是:term[焦点]{id="math.ode.focus"}，$T<0$时渐近稳定，$T>0$时不稳定，$T=0$是:term[中心]{id="math.ode.center"}。

读法：不用求特征值。先看$D$的正负，再比较$T^2$和$4D$的大小。最后看$T$的正负。

:::proof
**证明思路**：两个特征值满足${\lambda_1+\lambda_2=T}$、${\lambda_1\lambda_2=D}$，判别式是$T^2-4D$。

- ${D<0}$：判别式为正，特征值是实数。乘积为负，所以异号。
- ${D>0}$、${T^2\ge4D}$：特征值是实数，乘积为正，所以同号。它们的符号和$T$相同。
- ${T^2<4D}$：特征值是一对复数，实部是$\frac T2$。
:::

三种情形合起来看，原点渐近稳定，正是${T<0}$并且${D>0}$的时候（第 6 题）。

### 阻尼振子与单摆

看弹簧振子${y''+cy'+ky=0}$，其中${k>0}$，${c\ge0}$。它化成${y'=v}$、${v'=-ky-cv}$，迹和行列式是

$$
T=-c,\qquad D=k>0,\qquad T^2-4D=c^2-4k .
$$

所以原点不会是:term[鞍点]{id="math.ode.saddle-point"}，$c$从小到大，依次是：

- ${c=0}$：:term[中心]{id="math.ode.center"}。:term[轨线]{id="math.ode.trajectory"}是椭圆，对应简谐振动（simple harmonic motion）。
- ${0<c^2<4k}$：:term[渐近稳定]{id="math.ode.asymptotically-stable"}的:term[焦点]{id="math.ode.focus"}。这正是:term[欠阻尼]{id="math.ode.underdamped"}（underdamped）的振荡衰减。
- ${c^2\ge4k}$：渐近稳定的:term[结点]{id="math.ode.node"}。取等号时是:term[临界阻尼]{id="math.ode.critically-damped"}（critically damped），大于时是:term[过阻尼]{id="math.ode.overdamped"}（overdamped）。

[常系数齐次线性方程](lesson:math.ode.constant-coefficients#def-damping-cases)里说，后两种情形至多越过平衡位置一次。:term[相图]{id="math.ode.phase-portrait"}上，特征方向的直线挡着，轨线转不成一圈，没法一再穿过纵轴。

再看单摆${\theta''=-\frac gl\sin\theta}$。它不是线性的，只在:term[平衡点]{id="math.ode.equilibrium-point"}附近用线性的方程近似它。

**最低点附近**：${\sin\theta\approx\theta}$，得${\theta''=-\frac gl\theta}$。${T=0}$，${D=\frac gl>0}$，是中心。:term[相平面]{id="math.ode.phase-plane"}上的点绕着它转，这就是来回摆。

**最高点附近**：令${\theta=\pi+\varphi}$，${\sin\theta\approx-\varphi}$，得${\varphi''=\frac gl\varphi}$。${T=0}$，${D=-\frac gl<0}$，是鞍点。

开头的推法，就藏在鞍点里。取状态$(\varphi,\varphi')$，矩阵是$\begin{pmatrix}0&1\\g/l&0\end{pmatrix}$，特征值是$\pm\sqrt{g/l}$。负特征值的特征向量是$(1,-\sqrt{g/l})$，只有这个方向上的解趋于原点。

所以偏开$\varphi_0$时，要朝最高点推，让角速度的大小正好是$\sqrt{g/l}\,\varphi_0$。这时${\varphi=\varphi_0e^{-\sqrt{g/l}\,t}}$，它越来越慢地靠近最高点，却永远到不了。推轻一点，它半路倒回来。推重一点，它冲过去。

这条直线两边的轨线都会跑远，角速度差一点就不行，所以实际上办不到。没有阻尼的真实的摆，这个大小只在$\varphi_0$很小时近似成立。

这和分析力学[相空间与刘维尔定理](lesson:physics.analytical-mechanics.phase-space-liouville)的说法一致：势能的极小点是中心，极大点是鞍点。用:term[线性化]{id="math.ode.linearization"}（linearization）的方程判断非线性的单摆靠不靠得住，见[非线性系统与线性化](lesson:math.ode.nonlinear-systems)。

## 几何图像

![迹-行列式平面：横轴是迹 T，纵轴是行列式 D，抛物线 T² = 4D 和两条坐标轴把平面分成几块。D < 0 的下半平面是鞍点；D > 0 时，抛物线上方是焦点，抛物线和横轴之间是结点，左边稳定、右边不稳定；纵轴的正半轴（T = 0）是中心。每一块里有一个小框，画着对应的几条轨线](trace-determinant.svg)

横轴是迹$T$，纵轴是行列式$D$。每个矩阵对应一点。抛物线${T^2=4D}$上方的特征值是复数，抛物线上和下方的是实数。

- 横轴上方、左边：抛物线上方是:term[渐近稳定]{id="math.ode.asymptotically-stable"}的:term[焦点]{id="math.ode.focus"}，抛物线和横轴之间是渐近稳定的:term[结点]{id="math.ode.node"}。
- 横轴上方、右边：和左边对称，都是不稳定的。
- 横轴下方：全是:term[鞍点]{id="math.ode.saddle-point"}。
- 纵轴的正半轴：:term[中心]{id="math.ode.center"}。

:::anim{component="phase-portrait"}
system: { x: "y", y: "-q*x - p*y" }
range: { x: [-3, 3], y: [-3, 3] }
dt: 0.01
initial:
  - [2, 0]
  - [-2, 0]
  - [0, 2]
  - [0, -2]
  - [1.5, 1.5]
  - [-1.5, -1.5]
sliders:
  - name: p
    min: -2
    max: 2
    step: 0.5
    default: 0.5
    label: |
      $p$（迹$T=-p$）
  - name: q
    min: -2
    max: 2
    step: 0.5
    default: 1
    label: |
      $q$（行列式$D=q$）
:::

这是${x'=y}$、${y'=-qx-py}$，也就是${x''+px'+qx=0}$。它的迹是$-p$，行列式是$q$。拖动两个滑块，就是在上面那张图里移动。

- ${q<0}$：鞍点。
- ${q>0}$、${p=0}$：中心。
- ${q>0}$、${0<p<2\sqrt q}$：渐近稳定的焦点。
- ${q>0}$、${p\ge2\sqrt q}$：渐近稳定的结点。
- ${q=0}$：行列式为零，横轴上的点都是:term[平衡点]{id="math.ode.equilibrium-point"}。

${q>0}$时把$p$变号，进就变成出，焦点、结点成了不稳定的。转的方向却不变：左下角的元素是$-q$，是负的，所以焦点和中心一直是顺时针转。

## 例题

### 例 1　鞍点

画出$\vb x'=\begin{pmatrix}1&1\\4&1\end{pmatrix}\vb x$的:term[相图]{id="math.ode.phase-portrait"}。

**为什么想到这么做**：${D=1-4=-3<0}$，由分类定理，原点是:term[鞍点]{id="math.ode.saddle-point"}。画鞍点的相图，先找出两个特征向量方向上的直线。上面有四条:term[轨线]{id="math.ode.trajectory"}，其余的轨线以这两条直线为渐近线。

**推导**：${\det(A-\lambda I)=(1-\lambda)^2-4}$，特征值是$3$和$-1$。

- ${\lambda=3}$时，${(A-3I)\vb v=\vb 0}$给出$(1,2)$。直线${y=2x}$上的两条轨线离开原点。
- ${\lambda=-1}$时，${(A+I)\vb v=\vb 0}$给出$(1,-2)$。直线${y=-2x}$上的两条轨线趋于原点。

其余的轨线从${y=-2x}$附近进来，绕过原点，最后贴着${y=2x}$跑远。$t$很大时，

$$
\vb x\approx c_1e^{3t}(1,2) .
$$

所以随便从哪里出发，除非正好落在${y=-2x}$上，最后第二个分量都约是第一个的$2$倍。

### 例 2　焦点

判断$\vb x'=\begin{pmatrix}-1&-4\\1&-1\end{pmatrix}\vb x$的原点是哪种:term[平衡点]{id="math.ode.equilibrium-point"}，并写出两个实解。

**为什么想到这么做**：${T=-2}$，${D=1+4=5}$，${T^2-4D<0}$。所以特征值是复数，原点是:term[焦点]{id="math.ode.focus"}。实解用复特征向量的实部和虚部来写。

**推导**：${\lambda^2+2\lambda+5=0}$，${\lambda=-1\pm2i}$。实部为负，是:term[渐近稳定]{id="math.ode.asymptotically-stable"}的焦点。${a_{21}=1>0}$，所以逆时针盘旋。

取${\lambda=-1+2i}$。${(A-\lambda I)\vb v=\vb 0}$的第二行是${v_1-2iv_2=0}$，取${v_2=1}$，得

$$
\vb v=(2i,1)=(0,1)+i(2,0) .
$$

即${\vb a=(0,1)}$，${\vb b=(2,0)}$。由[复特征值给出的实解](lesson:math.ode.phase-plane-linear#thm-complex-solutions)，两个实解是

$$
e^{-t}(-2\sin2t,\ \cos2t),\qquad e^{-t}(2\cos2t,\ \sin2t) .
$$

两个解都满足${\frac{x^2}4+y^2=e^{-2t}}$。所以点在一个椭圆上逆时针转，椭圆同时越缩越小。转一圈用时$\pi$，一圈下来只剩原来的$4\%$左右（$e^{-\pi}$）。

## 常见误区

- 「特征值是复数，方程组的解就是复的。」实矩阵的复特征值成对出现，复解的实部和虚部就是两个实解。
- 「:term[中心]{id="math.ode.center"}是:term[渐近稳定]{id="math.ode.asymptotically-stable"}的。」附近出发的:term[轨线]{id="math.ode.trajectory"}绕着它转，一直不趋于它。
- 「:term[结点]{id="math.ode.node"}处的轨线都沿直线进入。」${A=\lambda I}$时才这样。两个特征值不等时，只有特征向量方向上的是直的。其余的弯着进入，贴着衰减得慢的方向。
- 「迹小于零，原点就渐近稳定。」还要行列式大于零。${D<0}$时，不论迹是多少，原点都是:term[鞍点]{id="math.ode.saddle-point"}。
