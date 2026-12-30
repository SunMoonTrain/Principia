---
id: math.calculus-of-variations.multivariable-functionals
title: |
  多元函数的变分问题
goal: |
  会对二元函数的泛函写出欧拉-拉格朗日方程，并推出极小曲面方程和拉普拉斯方程。
prerequisites: [math.calculus-of-variations.euler-lagrange, math.vector-calculus.greens-theorem, math.vector-calculus.parametric-surfaces]
minutes: 35
summary: |
  二重积分型泛函的极值满足偏微分方程，如拉普拉斯方程。
status: reviewed
---

## 这一节要回答的问题

铁丝弯成一个高低不平的框，蘸上肥皂水，就绷出一张肥皂膜（soap film）。膜停下来的形状，面积比旁边的形状都小。

要在电脑上画出这张膜，有个省事的办法。画上细密的方格，边上照铁丝的高度，中间每个格点的高度取成上下左右四个邻点的平均。这样得到的曲面光滑匀称，没有一处鼓包。它就是那张肥皂膜吗？

设两张曲面都是二元函数$u(x,y)$的图像。肥皂膜让面积最小，面积是区域上的二重积分。这样的:term[泛函]{id="math.calculus-of-variations.functional"}（functional），:term[欧拉-拉格朗日方程]{id="math.calculus-of-variations.euler-lagrange-equation"}（Euler–Lagrange equation）是什么样？取平均得到的那一张，又在让什么最小？

## 讲解

### 二重积分型的泛函

设$D$是平面上的有界区域，边界$\partial D$是分段光滑的闭曲线。考虑

$$
J[u]=\iint_DF(x,y,u,u_x,u_y)\,\dd x\,\dd y .
$$

$u$在$D$及其边界上有连续的二阶偏导数（partial derivative），在边界上取给定的值。拿来和$u$比较的函数放宽一些，只要求一阶偏导数连续、边界值相同。局部极值的意思和一元时一样，只是比较两个函数的远近时，$u$、$u_x$、$u_y$都要算上。

例如肥皂膜${z=u(x,y)}$的面积。写成参数曲面（parametric surface）${\mathbf r=(x,y,u(x,y))}$，由面积公式，${|\mathbf r_x\times\mathbf r_y|=\sqrt{1+u_x^2+u_y^2}}$。所以${F=\sqrt{1+u_x^2+u_y^2}}$。

把$u$换成$u+\varepsilon\eta$。$\eta$有连续的一阶偏导数，在边界上为零。和一元时一样，

$$
\delta J=\iint_D\bigl(F_u\eta+F_{u_x}\eta_x+F_{u_y}\eta_y\bigr)\dd x\,\dd y .
$$

一元时靠分部积分（integration by parts）把$\eta'$挪走，这里靠格林公式（Green's theorem）的[通量形式](lesson:math.vector-calculus.greens-theorem#thm-green-flux)：

$$
\iint_D(P_x+Q_y)\,\dd x\,\dd y=\oint_{\partial D}(P\,\dd y-Q\,\dd x) .
$$

取${P=F_{u_x}\eta}$、${Q=F_{u_y}\eta}$，右边因${\eta=0}$而为零。左边按乘积的求导法则展开，得

$$
\delta J=\iint_D\Bigl(F_u-\frac{\partial}{\partial x}F_{u_x}-\frac{\partial}{\partial y}F_{u_y}\Bigr)\eta\,\dd x\,\dd y .
$$

这里$\frac{\partial}{\partial x}F_{u_x}$要分两步。先代入$u(x,y)$和它的偏导数，再固定$y$对$x$求导。求导时$u$、$u_x$、$u_y$都跟着变。

::anchor{id="thm-fundamental-lemma-2d"}
**引理（二维的:term[变分法基本引理]{id="math.calculus-of-variations.fundamental-lemma"}，fundamental lemma of the calculus of variations）**　设$g$在$D$及其边界上连续。如果对所有有连续一阶偏导数、在边界上为零的$\eta$，都有$\iint_Dg\,\eta\,\dd x\,\dd y=0$，那么$g$在$D$内恒为零。

读法：不管拿哪个$\eta$去试，积分都是零，$g$就只能是零。

:::proof
**证明思路**：假如某点${P_0\in D}$处${g(P_0)>0}$。由连续性，$g$在以$P_0$为圆心的某个小圆盘里都是正的。记$\rho$是小圆盘的半径，$r$是到$P_0$的距离。

在圆盘里取${\eta=(\rho^2-r^2)^2}$，圆盘外取$0$。它有连续的一阶偏导数，在边界上为零，可是${\iint_Dg\,\eta\,\dd x\,\dd y>0}$，矛盾。完整的证明见 p5。
:::

::anchor{id="thm-el-2d"}
**定理（二元函数的:term[欧拉-拉格朗日方程]{id="math.calculus-of-variations.euler-lagrange-equation"}）**　设$F$有连续的二阶偏导数。如果$J[u]$在$u$处取局部极值，那么在$D$内$F_u-\frac{\partial}{\partial x}F_{u_x}-\frac{\partial}{\partial y}F_{u_y}=0$。

读法：和一元的方程比，只是每个自变量各出一项。

:::proof
**证明思路**：局部极值处${\delta J=0}$对所有$\eta$成立。由上面的式子和二维的基本引理，括号里处处为零。
:::

这个方程一般是:term[二阶偏微分方程]{id="math.pde.pde"}（partial differential equation），边界上的值就是它的边界条件。把$y$换成时间$t$，就是分析力学里场的运动方程，见[场的拉格朗日表述](lesson:physics.analytical-mechanics.field-lagrangian)。

### 狄利克雷积分与拉普拉斯方程

::anchor{id="def-dirichlet-integral"}
$D[u]=\frac12\iint_D\bigl(u_x^2+u_y^2\bigr)\dd x\,\dd y$叫作$u$的:term[狄利克雷积分]{id="math.calculus-of-variations.dirichlet-integral"}（Dirichlet integral）。

读法：各处坡度的平方加起来，再取一半。单写的$D$是区域，$D[u]$是积分。

为什么这样定义：它衡量$u$在区域里起伏得有多厉害，常函数的狄利克雷积分为零。一块绷紧的薄膜（membrane），偏离平面的位移是$u$，坡度很小时，弹性势能近似正比于它。它还是最简单的二次:term[泛函]{id="math.calculus-of-variations.functional"}：只依赖梯度（gradient）的大小，在旋转下不变。

边界情况：给定的边界值不是常数时，满足边界条件的函数，$D[u]$都大于零。边界值只是连续、又很「粗糙」时，还会出别的麻烦（p7）。

这时${F=\frac12(u_x^2+u_y^2)}$，$F_u$是零。${F_{u_x}=u_x}$，${F_{u_y}=u_y}$，所以方程是

$$
u_{xx}+u_{yy}=0 .
$$

开头取平均的办法，解的正是它。方格的边长$h$很小时，右边一格的坡度减去左边一格的坡度，约是$hu_{xx}$，也就是

$$
u(x+h,y)+u(x-h,y)-2u(x,y)\approx h^2u_{xx} .
$$

$y$方向同样。两式相加，左边是四个邻点之和减去$4u(x,y)$。每一点都等于四个邻点的平均时，左边就是零。所以方格越细，得到的曲面越接近${u_{xx}+u_{yy}=0}$的解。

反过来，满足这个方程的函数确实使狄利克雷积分最小：

::anchor{id="thm-dirichlet-principle"}
**定理（:term[狄利克雷原理]{id="math.calculus-of-variations.dirichlet-principle"}，Dirichlet principle）**　设$u$在$D$内满足:term[拉普拉斯方程]{id="math.pde.laplace-equation"}（Laplace's equation）$u_{xx}+u_{yy}=0$，并取给定的边界值。那么对每个取同样边界值的:term[容许函数]{id="math.calculus-of-variations.admissible-function"}（admissible function）$v$，都有$D[v]\ge D[u]$，等号只在$v=u$时成立。

读法：边界钉住不动，满足拉普拉斯方程的那一张起伏最小。别的函数都比它多出一点起伏。

:::proof
**证明**：记${v=u+\eta}$，$\eta$在边界上为零。展开平方，得

$$
D[v]=D[u]+\iint_D(u_x\eta_x+u_y\eta_y)\,\dd x\,\dd y+D[\eta] .
$$

中间一项照上面用格林公式的办法，化成

$$
-\iint_D(u_{xx}+u_{yy})\eta\,\dd x\,\dd y=0 .
$$

所以${D[v]=D[u]+D[\eta]\ge D[u]}$。等号要求${\eta_x=\eta_y=0}$，$\eta$就是常数。它在边界上为零，所以${\eta\equiv0}$。
:::

拉普拉斯方程在偏微分方程里会专门讲，见[拉普拉斯方程与调和函数](lesson:math.pde.laplace-equation)。

### 极小曲面方程

面积是${A[u]=\iint_D\sqrt{1+u_x^2+u_y^2}\,\dd x\,\dd y}$。记${W=\sqrt{1+u_x^2+u_y^2}}$，则${F_{u_x}=\frac{u_x}{W}}$，${F_{u_y}=\frac{u_y}{W}}$。$F$里没有单独的$u$，所以方程是

$$
\frac{\partial}{\partial x}\frac{u_x}{W}+\frac{\partial}{\partial y}\frac{u_y}{W}=0 .
$$

展开再乘$W^3$（p6），就是下面定义里的方程。

::anchor{id="def-minimal-surface"}
满足方程${\bigl(1+u_y^2\bigr)u_{xx}-2u_xu_yu_{xy}+\bigl(1+u_x^2\bigr)u_{yy}=0}$的函数$u$的图像叫作:term[极小曲面]{id="math.calculus-of-variations.minimal-surface"}（minimal surface），这个方程叫作极小曲面方程（minimal surface equation）。

读法：边框不动，把曲面稍微推一推，面积在一阶上不变。

为什么这样定义：它是面积的:term[第一变分]{id="math.calculus-of-variations.first-variation"}（first variation）为零的条件。铁丝框上的肥皂膜在:term[表面张力]{id="physics.continuum-mechanics.surface-tension"}（surface tension）作用下，就停在这样的曲面上。

边界情况：平面${u=ax+by+c}$的二阶导数全为零，是极小曲面。坡度很小时${W\approx1}$，方程近似为:term[拉普拉斯方程]{id="math.pde.laplace-equation"}，绷得很平的肥皂膜和薄膜满足同一个方程。

名字是历史沿用的，方程只说面积取驻值（stationary value）。面积是不是最小，分两种情形看：

- 整张曲面写成${z=u(x,y)}$。可以证明（这里不证），在同一区域上、边界值相同的图像里，它的面积确实最小。
- 整张写不成一个图像，只能一块一块地写（可以换坐标轴的方向），每块都满足这个方程。它也叫极小曲面，面积却不一定最小。较细的那个:term[悬链面]{id="math.calculus-of-variations.catenoid"}（catenoid）就是例子。它的面积比较粗的那个大，连局部极小都不是，见[雅可比条件与共轭点](lesson:math.calculus-of-variations.jacobi-condition)例 2。

## 几何图像

![舍尔克曲面的一块](scherk-surface.svg)

这是${z=\ln\cos y-\ln\cos x}$在${|x|,|y|\le1.2}$上的一块，十九世纪舍尔克（Heinrich Scherk）找到了它。例 2 验证它是:term[极小曲面]{id="math.calculus-of-variations.minimal-surface"}。

蓝线沿$x$方向向上弯，灰线沿$y$方向向下弯。两个方向的弯曲在极小曲面方程里正好相消，例 2 的计算说的就是这件事。粗线是边界，像一个弯曲的铁丝框，中间的曲面就是框上的肥皂膜。

## 例题

### 例 1　狄利克雷原理的一次验证

在单位正方形${D=[0,1]^2}$上，${u=xy}$满足:term[拉普拉斯方程]{id="math.pde.laplace-equation"}。${v=xy+x(1-x)y(1-y)}$和$u$的边界值相同。比较$D[u]$和$D[v]$。

**为什么想到这么做**：按:term[狄利克雷原理]{id="math.calculus-of-variations.dirichlet-principle"}的证明，交叉项为零，${D[v]=D[u]+D[\eta]}$，${\eta=x(1-x)y(1-y)}$。只要分别算$D[u]$和$D[\eta]$，再直接算一遍$D[v]$核对。

**推导**：先算$D[u]$：

$$
D[u]=\frac12\iint_D(y^2+x^2)\,\dd x\,\dd y=\frac12\Bigl(\frac13+\frac13\Bigr)=\frac13 .
$$

再算$D[\eta]$。${\eta_x=(1-2x)\,y(1-y)}$，所以

$$
\iint_D\eta_x^2\,\dd x\,\dd y=\int_0^1(1-2x)^2\,\dd x\int_0^1y^2(1-y)^2\,\dd y=\frac13\cdot\frac1{30}=\frac1{90} .
$$

$\eta_y$同样，所以${D[\eta]=\frac1{90}}$，${D[v]=\frac13+\frac1{90}=\frac{31}{90}}$。

直接核对：${v_x=y+(1-2x)y(1-y)}$，平方以后积分，交叉项含${\int_0^1(1-2x)\,\dd x=0}$。所以

$$
\frac12\iint_Dv_x^2\,\dd x\,\dd y=\frac16+0+\frac1{180} .
$$

$v_y$同样，合起来也是$\frac{31}{90}$。

边界不动，中间鼓起一点，:term[狄利克雷积分]{id="math.calculus-of-variations.dirichlet-integral"}就大了约$3\%$。往下凹同样的一点，$\eta$变号，$D[\eta]$不变，也大这么多。

### 例 2　舍尔克曲面

验证${u=\ln\cos y-\ln\cos x}$（${|x|,|y|<\frac\pi2}$）的图像是:term[极小曲面]{id="math.calculus-of-variations.minimal-surface"}。从中剪下一块，照它的边框取平均，得到的是不是同一张曲面？

**为什么想到这么做**：两项各只含一个自变量，所以混合偏导数$u_{xy}$是零。方程的中间一项消失，只需检查剩下两项。

**推导**：${u_x=\tan x}$，${u_y=-\tan y}$。再求一次，${u_{xx}=\frac{1}{\cos^2x}}$，${u_{yy}=-\frac{1}{\cos^2y}}$。于是

$$
\bigl(1+\tan^2y\bigr)\frac{1}{\cos^2x}-\bigl(1+\tan^2x\bigr)\frac{1}{\cos^2y}=\frac{1}{\cos^2y\cos^2x}-\frac{1}{\cos^2x\cos^2y}=0 .
$$

再看开头的问题。取平均得到的曲面满足:term[拉普拉斯方程]{id="math.pde.laplace-equation"}，而这里

$$
u_{xx}+u_{yy}=\frac1{\cos^2x}-\frac1{\cos^2y} ,
$$

只在${|x|=|y|}$处为零。所以两张不是同一张：一张让面积最小，另一张让:term[狄利克雷积分]{id="math.calculus-of-variations.dirichlet-integral"}最小。

差得多不多？取图里${|x|,|y|\le1.2}$的那个边框，数值算下来，两张的高度最多差约$0.10$，而整个框的高低差约是$2.0$。取平均的那张面积约$9.99$，肥皂膜约$9.95$，大了约$0.4\%$。框弯得很平缓时，两张差得更少，粗略画个样子，取平均就够用了。

反过来，也可以问哪些极小曲面形如${u=f(x)+g(y)}$。这时方程化成

$$
\frac{f''}{1+f'^2}=-\frac{g''}{1+g'^2} .
$$

两边分别只依赖$x$和$y$，只能等于同一个常数。舍尔克曲面就是这样找到的，它是常数为$1$的情形。

## 常见误区

- 「求$\frac{\partial}{\partial x}F_{u_x}$时把$u$看成不动，只对显含的$x$求偏导。」$u$和它的偏导数都随$x$变，要按链式法则（chain rule）全部算进去。对:term[狄利克雷积分]{id="math.calculus-of-variations.dirichlet-integral"}，它给出的是$u_{xx}$，不是零。
- 「:term[极小曲面]{id="math.calculus-of-variations.minimal-surface"}就是同一个边框上面积最小的曲面。」整张能写成${z=u(x,y)}$时，在这样的图像里它确实最小。写不成时不一定，较细的:term[悬链面]{id="math.calculus-of-variations.catenoid"}就不是。
- 「满足:term[拉普拉斯方程]{id="math.pde.laplace-equation"}的函数使狄利克雷积分最小。所以任给边界值，先找使它最小的函数，就一定得到方程的解。」后半句把:term[狄利克雷原理]{id="math.calculus-of-variations.dirichlet-principle"}反过来用，历史上真有人这样推，里面有漏洞，见 p7。
- 「边界上${\eta=0}$，所以格林公式里的边界积分总会消失。」那是因为边界值给定了。边界值不给定的部分会留下边界积分，给出二维的:term[自然边界条件]{id="math.calculus-of-variations.natural-boundary-condition"}（natural boundary condition，p8）。
