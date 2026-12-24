---
id: math.pde.associated-legendre
title: |
  连带勒让德函数
goal: |
  会对拉普拉斯方程在球坐标下完全分离变量，并由勒让德多项式求出连带勒让德函数$P_l^m$。
prerequisites: [math.pde.legendre-polynomials]
minutes: 35
summary: |
  $\Delta u=0$在球坐标下分离、两极有界的解由$r^l$、$r^{-(l+1)}$乘$P_l^m(\cos\theta)e^{\pm im\varphi}$（$0\le m\le l$）组成，$P_l^m=(1-x^2)^{m/2}P_l^{(m)}$。
status: reviewed
---

## 这一节要回答的问题

一块圆板，边上的温度绕一圈一热一冷，照余弦变。过很久，从边上往圆心走到一半，冷热之差正好剩一半，见[矩形与圆盘上的拉普拉斯方程](lesson:math.pde.laplace-separation#thm-disk)。

换成石球。表面的温度沿着纬线绕一圈，也是一热一冷，照余弦变。从表面往球心走到一半，冷热之差也剩一半吗？

[球坐标下的分离变量与勒让德多项式](lesson:math.pde.legendre-polynomials)只管绕$z$轴对称的情形。把经度也算进来，$P_l(\cos\theta)$要换成什么？

## 讲解

### 完全分离变量

$x$和$xy$都满足:term[拉普拉斯方程]{id="math.pde.laplace-equation"}（Laplace's equation）${\Delta u=0}$。$\Delta$就是[拉普拉斯算子](lesson:math.vector-calculus.vector-identities#def-laplacian)（Laplacian）$\nabla^2$。用球坐标（spherical coordinates）$(r,\theta,\varphi)$写，它们是

$$
r\cdot\sin\theta\cdot\cos\varphi,\qquad r^2\cdot\sin^2\theta\cdot\frac12\sin2\varphi .
$$

三个因子各管一个变量，方位角（azimuthal angle）$\varphi$也在内。还有哪些这样的解？

::anchor{id="def-spherical-laplacian"}
球坐标下$\Delta u=\frac1{r^2}\pdv{}r\bigl(r^2\pdv ur\bigr)+\frac1{r^2}\Delta_Su$，其中$\Delta_Su=\frac1{\sin\theta}\pdv{}\theta\bigl(\sin\theta\,\pdv u\theta\bigr)+\frac1{\sin^2\theta}\pdv{^2u}{\varphi^2}$只对$\theta$、$\varphi$求导，$\Delta_S$叫作:term[球面拉普拉斯算子]{id="math.pde.spherical-laplacian"}（spherical Laplacian）。

读法：$\Delta$拆成两份，一份管离球心的远近，一份管方向。$\Delta_S$是管方向的那一份。

为什么这样定义：平面极坐标（polar coordinates）里，角向的$\frac1{r^2}\pdv{^2u}{\theta^2}$是沿圆周求两次导。球坐标里含$\theta$、$\varphi$的两项也都带着$\frac1{r^2}$，见[柱坐标与球坐标下的梯度、散度和旋度](lesson:math.vector-calculus.curvilinear-coordinates#thm-curvilinear-laplacian)。合在一起，就是它在球面上的对应，和$r$分开了。

边界情况：两极${\sin\theta=0}$，式子没有意义，这是坐标的毛病。$u$光滑时，在两极取极限。例如${\Delta_S\cos\theta=-2\cos\theta}$，在两极也成立。

照:term[分离变量法]{id="math.pde.separation-of-variables"}（separation of variables），先设${u=R(r)Y(\theta,\varphi)}$，代入后乘$\frac{r^2}{RY}$：

$$
\frac{(r^2R')'}R=-\frac{\Delta_SY}Y=\lambda .
$$

径向的方程和绕$z$轴对称时一样，见[球坐标下的分离变量与勒让德多项式](lesson:math.pde.legendre-polynomials)。角向是${\Delta_SY+\lambda Y=0}$。再把$Y$设成两个因子之积，$\Theta(\theta)$只管$\theta$，另一个只管经度。乘$\frac{\sin^2\theta}Y$，又分成两边。

先看$\varphi$的函数。绕一圈回到同一点，和[矩形与圆盘上的拉普拉斯方程](lesson:math.pde.laplace-separation)的圆盘一样。那里的角写$\theta$，起伏的次数写$n$。

所以它是$\cos m\varphi$、$\sin m\varphi$的组合（$m=0,1,2,\dots$）。由欧拉公式（Euler's formula），也就是$e^{im\varphi}$、$e^{-im\varphi}$的组合。它们对$\varphi$求两次导，都是乘$-m^2$。剩下

$$
\frac1{\sin\theta}(\sin\theta\,\Theta')'+\Bigl(\lambda-\frac{m^2}{\sin^2\theta}\Bigr)\Theta=0 .
$$

换成${x=\cos\theta}$（不是直角坐标），记${\Theta(\theta)=y(x)}$。照[球坐标下的分离变量与勒让德多项式](lesson:math.pde.legendre-polynomials#def-legendre-equation)那样换，第一项就是$\bigl((1-x^2)y'\bigr)'$。

::anchor{id="def-associated-legendre-equation"}
方程$\bigl((1-x^2)y'\bigr)'+\bigl(\lambda-\frac{m^2}{1-x^2}\bigr)y=0$（$-1<x<1$，$\lambda$是常数，$m$是非负整数）叫作连带勒让德方程（associated Legendre equation）。

读法：温度沿经度起伏$m$次时，只随纬度变的那个因子满足的方程。

为什么这样定义：多出的$-\frac{m^2}{1-x^2}y$来自$\varphi$方向。纬线圈的半径和$\sin\theta$成正比，绕一圈起伏$m$次，离两极越近挤得越密。${m=0}$时就是:term[勒让德方程]{id="math.pde.legendre-equation"}（Legendre's equation）。

$u$在$z$轴上至少得有界。所以要的仍是在${x=\pm1}$附近都有界、不恒为零的解。

边界情况：${m\ge1}$时，绕$z$轴走一小圈，$e^{im\varphi}$取遍单位圆。$u$要在轴上连续，$\Theta$在两极只能是$0$。

### 连带勒让德函数

开头两个例子，$m$是 1 和 2，$\Theta$是$\sqrt{1-x^2}$和它的平方。写成一个式子，都是$(1-x^2)^{m/2}$。所以一般的也先提出它。

先看${m=1}$。设${y=\sqrt{1-x^2}\,v}$，求一次导，

$$
(1-x^2)y'=(1-x^2)^{3/2}v'-x\sqrt{1-x^2}\,v .
$$

再求导、整理，得

$$
\bigl((1-x^2)y'\bigr)'-\frac y{1-x^2}=\sqrt{1-x^2}\,\bigl[(1-x^2)v''-4xv'-2v\bigr] .
$$

所以$y$满足${m=1}$的方程，就是

$$
(1-x^2)v''-4xv'+(\lambda-2)v=0 .
$$

把$P_l$满足的:term[勒让德方程]{id="math.pde.legendre-equation"}${(1-x^2)P_l''-2xP_l'+l(l+1)P_l=0}$求一次导。${\lambda=l(l+1)}$、${v=P_l'}$正好满足上面的方程，$\sqrt{1-x^2}\,P_l'$就是解。

一般的$m$，设${y=(1-x^2)^{m/2}v}$，$v$要满足（第 5 题）

$$
(1-x^2)v''-2(m+1)xv'+\bigl(\lambda-m(m+1)\bigr)v=0 .
$$

勒让德方程求$m$次导，用莱布尼茨公式（Leibniz rule，见[高阶导数](lesson:math.calculus.higher-derivatives#thm-leibniz)）。$1-x^2$至多求两次导，$x$至多求一次导，再求就是$0$。$P_l^{(m)}$记$m$阶导数，前两项给出

$$
\begin{aligned}
&(1-x^2)P_l^{(m+2)}-2mxP_l^{(m+1)}-m(m-1)P_l^{(m)}\\
&\qquad-2xP_l^{(m+1)}-2mP_l^{(m)} .
\end{aligned}
$$

合并起来，${v=P_l^{(m)}}$满足的，正是${\lambda=l(l+1)}$的这个方程。所以$(1-x^2)^{m/2}P_l^{(m)}$是解。

::anchor{id="def-associated-legendre-function"}
设$P_l$是:term[勒让德多项式]{id="math.pde.legendre-polynomial"}（Legendre polynomial），整数$m$满足$0\le m\le l$，$-1\le x\le1$。$P_l^m(x)={(1-x^2)^{m/2}}\dv{^m}{x^m}P_l(x)$叫作:term[连带勒让德函数]{id="math.pde.associated-legendre-function"}（associated Legendre function）。

读法：先把$P_l$求$m$次导，再乘上$\sin^m\theta$。左边的上标$m$不是乘方。

为什么这样定义：$P_l^{(m)}$是多项式，$P_l^m$在两极就有界。${(1-x^2)^{m/2}=\sin^m\theta}$又让它在${m\ge1}$时到两极变成$0$。

边界情况：

- ${m=0}$就是$P_l$。
- ${m=l}$时，$l$次多项式求$l$次导是常数。所以$P_l^l$是$\sin^l\theta$的倍数。
- ${m>l}$时，求$m$次导得$0$，给不出新的函数。
- 方程只含$m^2$，所以$e^{-im\varphi}$配同一个$P_l^m$。

有的书给$P_l^m$另乘$(-1)^m$，这里不乘。

::anchor{id="thm-associated-solution"}
**定理 1**　设$m$是非负整数，$\lambda$是实数。连带勒让德方程有在$x=\pm1$附近都有界、不恒为零的解，当且仅当$\lambda=l(l+1)$，$l=m,m+1,m+2,\dots$；这时这样的解都是$P_l^m$的非零常数倍。

读法：特征值还是$l(l+1)$那一串，只是$l$从$m$开始。沿经度起伏得越多，最小的$l$越大。

:::proof
**证明思路**：$P_l^m$是解，上面已经得到，它有界。${m=0}$就是[球坐标下的分离变量与勒让德多项式](lesson:math.pde.legendre-polynomials#thm-legendre-bounded)的定理 1。

反过来，设${m\ge1}$，照那里把偶次、奇次部分分开。设$v$是只含偶次或奇次项的幂级数（power series）$\sum a_kx^k$。递推公式（recurrence relation）是

$$
a_{k+2}=\frac{(k+m)(k+m+1)-\lambda}{(k+1)(k+2)}a_k .
$$

在$k$次截断，就要${\lambda=l(l+1)}$，${l=k+m\ge m}$。得到的是$P_l^{(m)}$的倍数，两部分至多截断一个。

不截断时，$k$很大以后，$\frac{a_{k+2}}{a_k}$约是$\frac{k+2m}{k+2}$。它和${(1-x^2)^{-m}}$的系数增长得一样快。${x\to1}$时$v$像$(1-x)^{-m}$。再乘上$(1-x^2)^{m/2}$，$y$仍无界。

第 5 题换一个办法，给出完整的证明。
:::

### 分离变量得到的解

于是${\Delta u=0}$的解有下面两种，${m=0,1,\dots,l}$：

$$
r^lP_l^m(\cos\theta)e^{\pm im\varphi},\qquad\frac1{r^{l+1}}P_l^m(\cos\theta)e^{\pm im\varphi} .
$$

取实部、虚部，就换成$\cos m\varphi$、$\sin m\varphi$。

它们在$z$轴上和球心处好不好？让$x$、$y$、$z$又表示直角坐标。${r^m\sin^m\theta\,e^{im\varphi}=(x+iy)^m}$，所以

$$
r^lP_l^m(\cos\theta)\,e^{im\varphi}=(x+iy)^m\,r^{l-m}P_l^{(m)}\Bigl(\frac zr\Bigr) .
$$

$P_l^{(m)}$只含和${l-m}$同奇偶的幂。所以右边是直角坐标的$l$次齐次多项式（homogeneous polynomial，每一项都是$l$次）。由连续性，它在$z$轴上、球心处也调和（harmonic）。除以$r^{2l+1}$就是球外的解，在球心以外调和。

角向的${Y=P_l^m(\cos\theta)e^{\pm im\varphi}}$满足${\Delta_SY=-l(l+1)Y}$，和$m$无关。每个$l$有$2l+1$个这样的函数：

- ${m=0}$有一个。
- ${m=1,\dots,l}$各有两个，含$e^{im\varphi}$、$e^{-im\varphi}$。也可以换成含$\cos m\varphi$、$\sin m\varphi$的两个。

电磁学[分离变量法解静电问题](lesson:physics.electromagnetism.electrostatic-separation)只用到${m=0}$的。[多极展开](lesson:physics.electromagnetism.multipole-expansion)里，:term[电四极矩]{id="physics.electromagnetism.quadrupole-moment"}（electric quadrupole moment）只有 5 个独立的数，对应的就是${l=2}$的这 5 个。

设球面${r=a}$上的值是这些角向函数的有限和。由:term[叠加原理]{id="math.pde.superposition-principle"}（superposition principle），把每一项乘上$r$的一个函数就是解：

- 球内乘$\bigl(\frac ra\bigr)^l$。
- 球外、远处趋于零时，乘$\bigl(\frac ar\bigr)^{l+1}$。
- 两个同心球面之间，乘$r^l$、$\frac1{r^{l+1}}$的一个组合。

径向的幂只看$l$，不看$m$。

### 正交性

::anchor{id="thm-associated-orthogonality"}
**定理 2**　设$m$是非负整数，$l$、$k$是不小于$m$的整数。$l\ne k$时$\int_{-1}^1P_l^m(x)P_k^m(x)\,\dd x=0$；$\int_{-1}^1P_l^m(x)^2\,\dd x=\frac2{2l+1}\,\frac{(l+m)!}{(l-m)!}$。

读法：$m$相同、$l$不同的，互不相干。$m$不同的，这条定理不管。

:::proof
**证明**：记${f=P_l^m}$、${g=P_k^m}$。两个方程交叉相乘、相减，含$\frac{m^2}{1-x^2}$的项抵消：

$$
\bigl[(1-x^2)(f'g-fg')\bigr]'=\bigl(k(k+1)-l(l+1)\bigr)fg .
$$

$f$、$g$各是$(1-x^2)^{m/2}$乘多项式。方括号里就是$(1-x^2)^{m+1}$乘多项式，在两端为零。从$-1$到$1$积分，左边就是$0$。而${k(k+1)\ne l(l+1)}$，所以右边的积分是$0$。

第二个式子见第 6 题。
:::

所以$m$固定、${h=\sum c_lP_l^m}$是有限和时，

$$
c_l=\frac{2l+1}2\,\frac{(l-m)!}{(l+m)!}\int_{-1}^1h(x)P_l^m(x)\,\dd x .
$$

$m$不同的，靠$e^{im\varphi}$在一圈上的正交（orthogonal）分开。球面上一般的函数怎样展开，见[球谐函数](lesson:math.pde.spherical-harmonics)。

### 低阶的表

${l\le2}$的列在下面。最后一列乘了$r^l$和$\cos m\varphi$、$\sin m\varphi$，写成直角坐标。它们都是$l$次齐次多项式，都调和。

| $l$ | $m$ | ${P_l^m(\cos\theta)}$ | 乘${r^l\cos m\varphi}$、${r^l\sin m\varphi}$ |
| --- | --- | --- | --- |
| $0$ | $0$ | $1$ | $1$ |
| $1$ | $0$ | ${\cos\theta}$ | $z$ |
| $1$ | $1$ | ${\sin\theta}$ | $x$、$y$ |
| $2$ | $0$ | ${\frac{3\cos^2\theta-1}2}$ | ${\frac{2z^2-x^2-y^2}2}$ |
| $2$ | $1$ | ${3\sin\theta\cos\theta}$ | $3xz$、$3yz$ |
| $2$ | $2$ | ${3\sin^2\theta}$ | ${3(x^2-y^2)}$、$6xy$ |

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 3.1416], y: [-1.7, 2.7] }
functions:
  - expr: "sqrt(6.5*prod(j, 1, 6 - m, j)*prod(j, 1, 6 + m, j))/720*sum(k, 0, 11, (cos(x)^2 + (sin(x)*cos(pi*(k + 0.5)/12))^2)^3*cos(6*atan2(sin(x)*cos(pi*(k + 0.5)/12), cos(x)) - m*pi/2)*cos(m*pi*(k + 0.5)/12))/12"
    label: |
      $P_6^m(\cos\theta)$，乘了一个常数
sliders:
  - name: m
    min: 0
    max: 7
    step: 1
    default: 2
    label: |
      $m$
:::

横轴图上写作 x，是$\theta$，左端是北极，正中是赤道，右端是南极。纵轴写作 y。

曲线是:term[连带勒让德函数]{id="math.pde.associated-legendre-function"}$P_6^m(\cos\theta)$乘一个常数。常数取得使它的平方对$\cos\theta$积分是$1$（从南极到北极），用定理 2 算。这样不同的$m$才好比高矮。

${m=0}$时在两极不为零，${m\ge1}$时在两极都是零。从${m=0}$拖到${m=6}$，每加 1，两极之间的零点就少一个，从六个减到没有（第 6 题）。${m=7}$时，$P_6$求 7 次导得$0$，曲线贴在横轴上。

![例 1 的球过 z 轴、x 轴的竖直截面，按比例画。粗圆是球面 r = a。竖直的线是 z 轴，水平的线是 x 轴，两条线旁边都标着 u = 0。四块各有四圈套在一起的等值线：右上、左下两块是蓝色实线，标着 u > 0；左上、右下两块是绿色虚线，标着 u < 0。每一圈跨过球面，球里的一段是双曲线的弧，球外的一段向外鼓出去，在球面上连成尖角；最里面的一圈贴着球面，最外面的一圈在球外伸到离球心约 1.7a 处。](quadrant-ball.svg)

这是例 1 球内、球外的解在${y=0}$的竖直截面上的等值线（level curve）。从外到里四圈是${|u|=0.1,0.2,0.3,0.4}$。蓝圈上$u$是正的，绿圈上是负的。

右边${\varphi=0}$，左边${\varphi=\pi}$，$\cos\varphi$变号，所以左右相反。上下对调，$\cos\theta$变号，也相反。$z$轴和$xy$平面上${u=0}$。

## 例题

### 例 1　球面上是$\sin\theta\cos\theta\cos\varphi$

开头的石球，设表面的温度是$\sin\theta\cos\theta\cos\varphi$，以平均温度为零度。沿纬线绕一圈，正好一热一冷。北半球热的一边，在南半球是冷的。

球${r<a}$里${\Delta u=0}$，$u$在球连同球面上连续。求$u$。球外${r>a}$、远处趋于零的解呢？

**为什么想到这么做**：${\sin\theta\cos\theta=\frac13P_2^1(\cos\theta)}$。边界值只有${l=2}$、${m=1}$这一项，不用展开。

**推导**：球内乘$\bigl(\frac ra\bigr)^2$，写成直角坐标就是

$$
u=\Bigl(\frac ra\Bigr)^2\sin\theta\cos\theta\cos\varphi=\frac{xz}{a^2} .
$$

它调和，球面上的值也对。由[拉普拉斯方程与调和函数](lesson:math.pde.laplace-equation#thm-dirichlet-unique)的定理 4，解只有它。球外乘$\bigl(\frac ar\bigr)^3$，

$$
u=\Bigl(\frac ar\Bigr)^3\sin\theta\cos\theta\cos\varphi=\frac{a^3xz}{r^5} .
$$

开头的问题：往球心走到一半，${r=\frac a2}$，这里的冷热之差只剩$\frac14$，不是一半。原因是温度沿经线还要变号，北边热的地方，南边正好冷。热沿两个方向抄近路，抹平得更快。

要是表面的温度是$\sin\theta\cos\varphi$，它就是$\frac xa$在球面上的值，${l=1}$。那时就和圆板一样，剩一半。

### 例 2　求$P_3^1$

例 1 的温度从北极到南极变号一次。沿纬线照样一热一冷、从北极到南极变号两次的，$l$最小的用$P_3^1$。求$P_3^1$，再把$r^3P_3^1(\cos\theta)\cos\varphi$写成直角坐标，验证它调和。

**为什么想到这么做**：照定义，$P_3$求一次导，再乘$\sqrt{1-x^2}$。

**推导**：${P_3=\frac{5x^3-3x}2}$，${P_3'=\frac{15x^2-3}2}$，所以

$$
P_3^1=\frac32\sqrt{1-x^2}\,(5x^2-1),\qquad P_3^1(\cos\theta)=\frac32\sin\theta\,(5\cos^2\theta-1) .
$$

${r\sin\theta\cos\varphi=x}$，${r\cos\theta=z}$，

$$
r^3P_3^1(\cos\theta)\cos\varphi=\frac32x(5z^2-r^2)=\frac32x\bigl(4z^2-x^2-y^2\bigr) .
$$

把$x(4z^2-x^2-y^2)$对三个坐标各求两次导，依次是${-6x,\,-2x,\,8x}$，相加为$0$。

括号${5\cos^2\theta-1}$在南北各有一圈纬线为零。球面上是这样的温度时，热和冷分得更细，往里走按$r^3$变小。

## 常见误区

- 「$P_l^m(x)$是$x$的多项式。」$m$是奇数时含$\sqrt{1-x^2}$，不是。乘上$r^l$和$\cos m\varphi$、$\sin m\varphi$，才成了直角坐标的多项式。
- 「$\cos m\varphi$配$r^m$，和圆盘一样。」圆盘只有一个角。球里配的是$r^l$，$l$要看另一个因子是哪个$P_l^m$。例 1 里${m=1}$，配的是$r^2$。
