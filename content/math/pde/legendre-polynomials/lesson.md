---
id: math.pde.legendre-polynomials
title: |
  球坐标下的分离变量与勒让德多项式
goal: |
  会在球坐标下分离变量解轴对称的拉普拉斯方程，并得到勒让德多项式。
prerequisites: [math.pde.laplace-separation, math.ode.series-solutions]
minutes: 38
summary: |
  两极有界得$\lambda=l(l+1)$；轴对称的解，球内由$r^lP_l(\cos\theta)$、球外趋于零时由$r^{-(l+1)}P_l(\cos\theta)$叠加成。
status: reviewed
---

## 这一节要回答的问题

一个实心石球，上半个球面一直保持 100 度，下半个球面一直保持 0 度。过很久，球里的温度不再变化。

由对称，球心是 50 度。从球心笔直走到北极，走到正中间，那里是 75 度吗？

圆盘的问题靠$\cos n\theta$、$\sin n\theta$解出来，见[矩形与圆盘上的拉普拉斯方程](lesson:math.pde.laplace-separation)。换成球，该用什么函数？

## 讲解

### 分离变量

不再变化的温度满足:term[拉普拉斯方程]{id="math.pde.laplace-equation"}（Laplace's equation）${\Delta u=0}$。$\Delta$就是[拉普拉斯算子](lesson:math.vector-calculus.vector-identities#def-laplacian)（Laplacian）$\nabla^2$。

先看两个现成的解，$z$和$2z^2-x^2-y^2$。它们绕$z$轴对称（axisymmetric），也就是和方位角（azimuthal angle）无关。用球坐标（spherical coordinates）$(r,\theta,\varphi)$写，它们是

$$
r\cos\theta,\qquad r^2(3\cos^2\theta-1) .
$$

都是$r$的函数乘$\theta$的函数。还有哪些这样的解？

这里$\theta$是和$z$轴正方向的夹角。它从$0$到$\pi$，和圆盘上的$\theta$不是一回事。方位角$\varphi$，电磁学写成$\psi$。

设$u$不依赖$\varphi$。由[柱坐标与球坐标下的梯度、散度和旋度](lesson:math.vector-calculus.curvilinear-coordinates#thm-curvilinear-laplacian)，${\Delta u=0}$成了

$$
\frac1{r^2}\pdv{}r\Bigl(r^2\pdv ur\Bigr)+\frac1{r^2\sin\theta}\pdv{}\theta\Bigl(\sin\theta\,\pdv u\theta\Bigr)=0 .
$$

含$\theta$的一项不能丢，见那一节例 2。这个式子在$z$轴上失效，见那里的常见误区。

用:term[分离变量法]{id="math.pde.separation-of-variables"}（separation of variables），设${u=R(r)\Theta(\theta)}$。代入后乘$\frac{r^2}{R\Theta}$，两边各只含一个变量，都等于同一个常数，记作$\lambda$：

$$
\frac{(r^2R')'}R=-\frac{(\sin\theta\,\Theta')'}{\sin\theta\,\Theta}=\lambda .
$$

角向的方程里换成${x=\cos\theta}$，它不是直角坐标。记${\Theta(\theta)=y(x)}$，$y'$对$x$求导。由链式法则（chain rule），

$$
\sin\theta\,\Theta'=-(1-x^2)y',\qquad(\sin\theta\,\Theta')'=\sin\theta\,\bigl((1-x^2)y'\bigr)' .
$$

代进去，三角函数就消掉了。

::anchor{id="def-legendre-equation"}
方程$\bigl((1-x^2)y'\bigr)'+\lambda y=0$（$-1<x<1$，$\lambda$是常数），即$(1-x^2)y''-2xy'+\lambda y=0$，叫作:term[勒让德方程]{id="math.pde.legendre-equation"}（Legendre's equation）。

读法：球上只随纬度变的那个因子，换成${x=\cos\theta}$以后满足的方程。

为什么这样定义：系数成了多项式，可以用幂级数（power series）求解。

要的是哪种解？看两极${x=\pm1}$。球坐标在$z$轴上失效，分离出来的方程管不到那里。可$u$在$z$轴上也要满足${\Delta u=0}$，至少得有界。

所以要的是在${x=\pm1}$附近都有界、不恒为零的解。

边界情况：${\lambda=0}$时$(1-x^2)y'$是常数，解是

$$
y=C_1+C_2\ln\frac{1+x}{1-x} .
$$

有界的只有常数。

### 勒让德多项式

${x=0}$是常点（ordinary point）。设${y=\sum a_kx^k}$（${|x|<1}$）。[幂级数解法](lesson:math.ode.series-solutions)例 2、第 5 题得到了递推公式（recurrence relation）。求和的下标，那里写$n$，这里写$k$：

$$
a_{k+2}=\frac{k(k+1)-\lambda}{(k+1)(k+2)}\,a_k .
$$

$a_0$定偶次项，$a_1$定奇次项，各成一个解。开头的两个例子就在里面：

- ${\lambda=2}$时${a_3=0}$，奇次的解就是$x$的倍数。
- ${\lambda=6}$时${a_4=0}$，偶次的解是$1-3x^2$的倍数。

一般地，${\lambda=l(l+1)}$（$l=0,1,2,\dots$）时${a_{l+2}=0}$。这个$l$，那里写$m$。和$l$同奇偶的那个解截断成$l$次多项式。不截断的解到两极会怎样，那里没有证。

::anchor{id="thm-legendre-bounded"}
**定理 1**　设$\lambda$是实数。:term[勒让德方程]{id="math.pde.legendre-equation"}有在$x=\pm1$附近都有界、不恒为零的解，当且仅当$\lambda=l(l+1)$，$l$是非负整数；这时这样的解都是同一个$l$次多项式的非零常数倍。

读法：要在两极都有界，$\lambda$就只能取$0,2,6,12,\dots$。每个值只给一种有界的形状，还一定是多项式。

:::proof
**证明思路**：方程里$x$换成$-x$不变。所以$y(x)$有界时，它的偶次部分$\frac{y(x)+y(-x)}2$、奇次部分$\frac{y(x)-y(-x)}2$也都是有界的解。

设其中一部分不截断。$k$很大以后，$\frac{a_{k+2}}{a_k}$约是$\frac k{k+2}$。所以$a_k$约和$\frac1k$成正比。${x\to1}$时它像$\sum\frac{x^k}k$一样趋于无穷，不是有界的。

所以两部分各自要么是零，要么截断。

$k(k+1)$随$k$增大，至多有一次等于$\lambda$。两部分至多截断一个，另一个就是零。完整的证明见第 5 题。
:::

两极有界代替了两端的边界条件（boundary condition），定出的:term[特征值]{id="math.pde.eigenvalue"}（eigenvalue）就是$l(l+1)$。

::anchor{id="def-legendre-polynomial"}
$\lambda=l(l+1)$（$l=0,1,2,\dots$）时，勒让德方程的$l$次多项式解里在$x=1$处等于$1$的那一个，叫作:term[勒让德多项式]{id="math.pde.legendre-polynomial"}（Legendre polynomial），记作$P_l$，如$P_0=1$，$P_1=x$，$P_2=\frac{3x^2-1}2$，$P_3=\frac{5x^3-3x}2$。

读法：每个$l$一个多项式，大小按「北极处等于$1$」来定。

为什么这样定义：多项式解只差常数倍，用北极（${x=1}$）的值定下来。

这要求多项式解在北极不是零。方程里令${x=1}$，得${2y'(1)=l(l+1)y(1)}$。先求$k$次导再代，$y^{(k+1)}(1)$也是$y^{(k)}(1)$的倍数。假如${y(1)=0}$，各阶导数在$1$处就都是零，多项式恒为零。

边界情况：$P_l$只含和$l$同奇偶的幂，所以${P_l(-x)=(-1)^lP_l(x)}$。南极的值是$(-1)^l$。

::anchor{id="thm-rodrigues"}
**定理 2（罗德里格斯公式，Rodrigues' formula）**　$P_l(x)=\frac1{2^ll!}\dv{^l}{x^l}(x^2-1)^l$。

读法：先取$x^2-1$的$l$次方，再求同样多次导，除以一个数，就是$P_l$。

证明见第 6 题。除以的那个数，是为了让北极的值等于$1$。$(x^2-1)^l$求$l$次导，北极处的值是$2^ll!$，见[高阶导数](lesson:math.calculus.higher-derivatives)第 6 题。那里的$n$是这里的$l$。

### 球内、球外的解

径向的方程${(r^2R')'=l(l+1)R}$，写开就是${r^2R''+2rR'-l(l+1)R=0}$。它又是欧拉方程（Cauchy–Euler equation），见[常系数齐次线性方程](lesson:math.ode.constant-coefficients)第 6 题，取${a=2}$。$r^s$代进去，要${s(s+1)=l(l+1)}$。所以解是$r^l$、$\frac1{r^{l+1}}$的组合。

再看球心和$z$轴。$r^lP_l(\cos\theta)$由形如$z^kr^{l-k}$的项组成，$l-k$是偶数。所以它是直角坐标的多项式。由连续性，它在$z$轴上、球心处也调和（harmonic）。

除以$r^{2l+1}$，就是$\frac{P_l(\cos\theta)}{r^{l+1}}$。它在球心以外调和。头几个是：

| $l$ | ${r^lP_l(\cos\theta)}$ | ${\frac{P_l(\cos\theta)}{r^{l+1}}}$ |
| --- | --- | --- |
| $0$ | $1$ | $\frac1r$ |
| $1$ | $z$ | $\frac z{r^3}$ |
| $2$ | ${\frac{2z^2-x^2-y^2}2}$ | ${\frac{2z^2-x^2-y^2}{2r^5}}$ |

::anchor{id="thm-axisymmetric"}
**定理 3**　设$\Delta u=0$，$u$绕$z$轴对称，$P_l$是:term[勒让德多项式]{id="math.pde.legendre-polynomial"}。（1）在球$r<a$里，$u=\sum_{l=0}^\infty A_lr^lP_l(\cos\theta)$；（2）在球外$r>a$，并且$r\to\infty$时$u\to0$，$u=\sum_{l=0}^\infty\frac{B_l}{r^{l+1}}P_l(\cos\theta)$；（3）在两个同心球面之间$a<r<b$，$u=\sum_{l=0}^\infty\bigl(A_lr^l+\frac{B_l}{r^{l+1}}\bigr)P_l(\cos\theta)$。

读法：绕轴对称的解，都由上面表里的两列拼成。球里只用左边一列，球外、远处趋于零时只用右边一列，夹层里两列都用。

右边每一项都调和，由:term[叠加原理]{id="math.pde.superposition-principle"}（superposition principle），有限和也调和。任何绕$z$轴对称的解都能这样展开，这里不证。

球里有球心，$\frac1{r^{l+1}}$在那里无界，所以没有$B_l$。球外远处要趋于零，所以没有$A_l$。

再看正$z$轴。那里${\theta=0}$、${P_l(1)=1}$，（1）（2）里的$u$就是

$$
\sum_{l=0}^\infty A_lr^l,\qquad\sum_{l=0}^\infty\frac{B_l}{r^{l+1}} .
$$

它们是$r$、$\frac1r$的幂级数，系数由$u$在轴上的值定下来。所以知道轴上的值，就知道处处的值。

电磁学[分离变量法解静电问题](lesson:physics.electromagnetism.electrostatic-separation)、[多极展开](lesson:physics.electromagnetism.multipole-expansion)用的就是定理 3。还随方位角变的解，见[连带勒让德函数](lesson:math.pde.associated-legendre)。

### 正交性

球面上给定${u(a,\theta)=g(\theta)}$，要把$g$写成$P_l(\cos\theta)$的组合。求系数和求傅里叶系数（Fourier coefficients）一样，靠正交（orthogonal）。

先看按什么积分。$\theta$到$\theta+\dd\theta$的一圈球面，面积是$2\pi a^2\sin\theta\,\dd\theta$。${x=\cos\theta}$在这一段上改变的大小，正是$\sin\theta\,\dd\theta$。所以对$x$积分，就是在球面上按面积积分，只差因子$2\pi a^2$。

::anchor{id="thm-legendre-orthogonality"}
**定理 4**　$l\ne k$时$\int_{-1}^1P_l(x)P_k(x)\,\dd x=0$；$\int_{-1}^1P_l(x)^2\,\dd x=\frac2{2l+1}$。所以$f=\sum c_lP_l$是有限和时，$c_l=\frac{2l+1}2\int_{-1}^1f(x)P_l(x)\,\dd x$。

读法：不同的$P_l$互不相干。要知道$f$里含多少$P_l$，乘上$P_l$积分，再乘一个数就行。

:::proof
**证明**：由:term[勒让德方程]{id="math.pde.legendre-equation"}，${\bigl((1-x^2)P_l'\bigr)'=-l(l+1)P_l}$。两边乘$P_k$，再减去下标对调的式子，得

$$
\Bigl[(1-x^2)\bigl(P_l'P_k-P_lP_k'\bigr)\Bigr]'=\bigl(k(k+1)-l(l+1)\bigr)P_lP_k .
$$

从$-1$到$1$积分。$1-x^2$在两端为零，所以左边是$0$。而${k(k+1)\ne l(l+1)}$，所以${\int_{-1}^1P_lP_k\,\dd x=0}$。$\int_{-1}^1P_l^2\,\dd x$的值见第 6 题。
:::

所以两个这样的有限和处处相等时，系数一项一项相等。各个$P_l$是线性无关（linearly independent）的。无穷多项、能逐项积分时也一样。

$f$在$[-1,1]$上分段光滑（piecewise smooth）时，系数也照这个公式算。级数在${-1<x<1}$收敛到左右极限（one-sided limits）的平均，这里不证。

取${f(\cos\theta)=g(\theta)}$，两种解的系数就是：

- 球内${A_l=\frac{c_l}{a^l}}$。
- 球外${B_l=c_la^{l+1}}$。

$c_0$是$g$在球面上的平均值（average value），正是球心的值，和:term[平均值性质]{id="math.pde.mean-value-property"}（mean value property）一致。

这些多项式以前见过。线性代数那边，对${1,x,x^2,x^3}$做过:term[施密特正交化]{id="math.linear-algebra.gram-schmidt"}（Gram-Schmidt process），见[正交规范基与施密特正交化](lesson:math.linear-algebra.gram-schmidt)例 2、第 8 题。得到的后两个，就是$P_2$、$P_3$的常数倍：

$$
x^2-\frac13=\frac23P_2,\qquad x^3-\frac35x=\frac25P_3 .
$$

## 几何图像

:::anim{component="function-plot"}
range: { x: [-1, 1], y: [-1.1, 1.1] }
functions:
  - expr: "x"
    label: |
      $P_1$
  - expr: "(3*x^2-1)/2"
    label: |
      $P_2$
  - expr: "(5*x^3-3*x)/2"
    label: |
      $P_3$
  - expr: "(35*x^4-30*x^2+3)/8"
    label: |
      $P_4$
:::

横轴图上写作 x，就是${x=\cos\theta}$。右端是北极，左端是南极，${x=0}$是赤道。四条曲线在北极都等于$1$，在南极是$1$或$-1$。

两端之间，$P_l$有$l$个零点（第 6 题）。$l$越大，起伏越密。零点在球面上是$l$圈纬线，把球面分成$l+1$条带。$P_l(\cos\theta)$在相邻的两条带上一正一负。

:::anim{component="function-plot"}
range: { x: [0, 3.1416], y: [-2.4, 2.4] }
functions:
  - expr: "sum(k, 1, 200, cos(sqrt(1 + 4*q)*asin(sin(x/2)*sin((k - 0.5)*pi/400)))/sqrt(1 - (sin(x/2)*sin((k - 0.5)*pi/400))^2))/200"
    label: |
      在北极有界的解
sliders:
  - name: q
    min: 0
    max: 13
    step: 0.5
    default: 4
    label: |
      $\lambda$
:::

横轴图上写作 x，这回是$\theta$，左端是北极，右端是南极。纵轴写作 y，是$\Theta$。曲线是角向的方程在北极有界、北极处等于$1$的解，由数值积分画出。每个$\lambda$恰有一个这样的解，这里不证。

拖动$\lambda$。它取${0,2,6,12}$时，曲线平平地走到南极，就是$P_0$到$P_3$。

$\lambda$是别的值时，到了南极总要陡直地冲下去或冲上去。真正的解冲向无穷，图上只算到有限的高度。每越过一个$l(l+1)$，冲的方向就反过来。

![例 2 的球过 z 轴的截面，按比例画。圆的上半弧画粗，标着「上半球面 u = V₀」，下半弧标着「下半球面 u = 0」，竖直的虚线是 z 轴，上下两端标着北极、南极，右端标着赤道。五条蓝色的等值线从上到下标着 0.9、0.7、0.5、0.3、0.1，都从左右两端的赤道出发：0.5 是水平的直径，0.7、0.9 向上拱起，0.3、0.1 向下凹，和上面的对称；离球心越近，线越平。](half-hot-ball.svg)

这是例 2 的球过$z$轴的截面。蓝线是等值线（level curve），线上的数是$\frac u{V_0}$。它们都从赤道出发，边界值在那里跳跃。

离球心近的地方，$\frac ra$的高次项很小，${u\approx V_0\bigl(\frac12+\frac{3z}{4a}\bigr)}$。所以那里的等值线差不多是水平的直线。

## 例题

### 例 1　球面上是$\cos^3\theta$

石球表面的温度两极相反：北极最热，南极最冷，照$\cos^3\theta$变。求球里不再变化的温度$u$。

写成式子：球${r<a}$里${\Delta u=0}$，球面上${u=\cos^3\theta}$。又要$u$在球连同球面上连续。

**为什么想到这么做**：$\cos^3\theta$就是$x^3$，是多项式。它能写成$P_l$的有限和，不用积分。

**推导**：${x^3=\frac25P_3+\frac35P_1}$。每一项乘$\bigl(\frac ra\bigr)^l$，再写成直角坐标：

$$
\begin{aligned}
u&=\frac35\,\frac ra\,P_1(\cos\theta)+\frac25\Bigl(\frac ra\Bigr)^3P_3(\cos\theta)\\
&=\frac{3z}{5a}+\frac{5z^3-3(x^2+y^2+z^2)z}{5a^3} .
\end{aligned}
$$

右边是直角坐标的多项式，球面上正好是$\frac{z^3}{a^3}$。由[拉普拉斯方程与调和函数](lesson:math.pde.laplace-equation#thm-dirichlet-unique)的定理 4，解只有它。

往球心走，$P_3$的一份按$r^3$变小，$P_1$的一份变小得慢。所以越靠里，越像均匀变化的$\frac{3z}{5a}$。

球外、远处趋于零的解也不用重算，把$\bigl(\frac ra\bigr)^l$换成$\bigl(\frac ar\bigr)^{l+1}$就是。

### 例 2　上半球面热，下半球面冷

开头的球，以冷的半个球面为零度。球${r<a}$里${\Delta u=0}$。上半球面（${\theta<\frac\pi2}$）上${u=V_0}$，下半球面上${u=0}$。求$u$的前几项。

**为什么想到这么做**：边界值写成$x$的函数$f$，它在赤道处从零跳到$V_0$，不是有限和。所以用定理 4 的公式求系数。

**推导**：${c_l=\frac{2l+1}2V_0\int_0^1P_l\,\dd x}$，头四个是

$$
\begin{aligned}
c_0&=\frac12V_0,\qquad c_1=\frac34V_0,\\
c_2&=\frac54V_0\int_0^1(3x^2-1)\,\dd x=0,\\
c_3&=\frac74V_0\int_0^1(5x^3-3x)\,\dd x=-\frac7{16}V_0 .
\end{aligned}
$$

所以

$$
u=V_0\Bigl[\frac12+\frac34\,\frac ra\,P_1(\cos\theta)-\frac7{16}\Bigl(\frac ra\Bigr)^3P_3(\cos\theta)+\cdots\Bigr] .
$$

$f-\frac{V_0}2$是奇函数，所以${l\ge2}$的偶次项都是$0$。赤道面上处处是$\frac{V_0}2$。

开头问的是正$z$轴上${r=\frac a2}$处。这三项给出$0.820V_0$，取更多的项是$0.829V_0$。所以那里约是 83 度，不是 75 度。

温度从球心到北极不是均匀地升。北极周围的球面全是热的，离那里还有半个半径，就已经比 75 度高出近 8 度。

边界值在赤道上跳跃，例 1 引的唯一性定理管不到。$u$有界、调和，在边界值连续的点取到边界值，这里不证。

## 常见误区

- 「$\lambda$不是$l(l+1)$时，:term[勒让德方程]{id="math.pde.legendre-equation"}没有解。」每个$\lambda$在${-1<x<1}$里都有两个线性无关的解。$\lambda$不是$l(l+1)$（$l=0,1,2,\dots$）时，不恒为零的解都至少在一极无界。是「$u$在$z$轴上有界」把它们排除掉的。
- 「${l\ne k}$时${\int_0^\pi P_l(\cos\theta)P_k(\cos\theta)\,\dd\theta=0}$。」正交说的是对${x=\cos\theta}$积分，也就是在球面上按面积积分。换回$\theta$，要多一个$\sin\theta$。拿$P_0$和$P_2$来说，上面的积分是$\frac\pi4$，不是零。
