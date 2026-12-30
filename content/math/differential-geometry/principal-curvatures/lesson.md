---
id: math.differential-geometry.principal-curvatures
title: |
  主曲率、高斯曲率与平均曲率
goal: |
  会把形状算子对角化求出主曲率，并计算高斯曲率和平均曲率。
prerequisites: [math.differential-geometry.gauss-map]
minutes: 30
summary: |
  主曲率是$W_p$的特征值；高斯曲率是其积，平均曲率是其平均。
status: reviewed
---

## 这一节要回答的问题

配眼镜的验光单上，除了近视多少度，常有「柱镜」和「轴位」两栏。柱镜写着散光多少度，轴位是 0 到 180 度之间的一个角度。散光的眼睛，是哪里弯得不对？这个角度又指着哪个方向？

两个圆环之间拉起的肥皂膜，中间细、两头粗。从侧面看，它的轮廓朝着轴凹进去。绕着轴看，每一圈都朝外鼓。膜里外都是空气，气压一样，它凭什么不塌？

## 讲解

### 薯片上最弯的两个方向

[第二基本形式与法曲率](lesson:math.differential-geometry.second-fundamental-form)例 1 取朝上的法向量，求过品客薯片中心的:term[法曲率]{id="math.differential-geometry.normal-curvature"}（normal curvature）。和$x$轴成角$\alpha$的方向上，它是$\cos2\alpha$。沿$x$轴最大，是$1$。沿$y$轴最小，是$-1$。

向上、向下弯得最厉害的方向正好互相垂直。换一张曲面、换一个点，也总有这样一对方向吗？

### 主曲率与主方向

由[高斯映射与形状算子](lesson:math.differential-geometry.gauss-map#thm-shape-operator)里的定理，沿单位切向量$\vb w$的:term[法曲率]{id="math.differential-geometry.normal-curvature"}是${W_p(\vb w)\cdot\vb w}$。两者都按:term[局部参数化]{id="math.differential-geometry.local-parametrization"}（local parametrization）自带的$\vb n$算。法曲率在哪个方向最大、最小，要看:term[形状算子]{id="math.differential-geometry.shape-operator"}（shape operator）$W_p$。

::anchor{id="thm-principal-directions"}
**定理**　设$W_p$是:term[正则曲面]{id="math.differential-geometry.regular-surface"}（regular surface）$S$在$p$处的形状算子。切平面（tangent plane）$T_pS$有一组正交规范基（orthonormal basis）$\vb e_1$、$\vb e_2$，两个都是$W_p$的特征向量（eigenvector）。对应的特征值（eigenvalue）${\kappa_1\le\kappa_2}$都是实数。

读法：沿$\vb e_1$、$\vb e_2$走，$\vb n$只在前后方向上倒，不往旁边歪。

:::proof
**证明思路**：$W_p$的矩阵$\mathrm I^{-1}\mathrm{II}$一般不对称，不能直接用谱定理。先换一组正交规范基：取${\vb e=\frac{\vb r_u}{|\vb r_u|}}$，${\vb e'=\vb n\times\vb e}$。$W_p$:term[自伴]{id="math.differential-geometry.self-adjoint"}（self-adjoint），在这组基下的矩阵对称（见[自伴](lesson:math.differential-geometry.gauss-map#def-self-adjoint)的定义）。

由[谱定理](lesson:math.linear-algebra.spectral-theorem#thm-spectral)（spectral theorem），这个矩阵有由特征向量组成的正交规范基。翻回切平面，就是$\vb e_1$、$\vb e_2$。
:::

::anchor{id="def-principal-curvature"}
设$W_p$是正则曲面在$p$处的形状算子。它的两个实特征值${\kappa_1\le\kappa_2}$（相等时算两次）叫作$p$处的:term[主曲率]{id="math.differential-geometry.principal-curvature"}（principal curvature）。特征向量所在的切方向叫作:term[主方向]{id="math.differential-geometry.principal-direction"}（principal direction）。

为什么这样定义：由下面法曲率的欧拉公式，主曲率是法曲率的最小值和最大值。边界情况：${\kappa_1=\kappa_2}$时，$W_p$把每个:term[切向量]{id="math.differential-geometry.tangent-vector"}（tangent vector）都乘以$\kappa_1$，每个方向都是主方向。球面上处处这样。

计算时不必先换基：相似（similar）的矩阵特征多项式（characteristic polynomial）相同，见[对角化](lesson:math.linear-algebra.diagonalization#thm-similar-charpoly)。在基$(\vb r_u,\vb r_v)$下，$W_p$的矩阵是$\mathrm I^{-1}\mathrm{II}$。它减去$\kappa$倍单位矩阵（identity matrix），等于${\mathrm I^{-1}(\mathrm{II}-\kappa\,\mathrm I)}$。

$\mathrm I$可逆，所以主曲率是下面方程的两个根：

$$
\det(\mathrm{II}-\kappa\,\mathrm I)=0.
$$

主方向的坐标$(\xi,\eta)$满足${(\mathrm{II}-\kappa\,\mathrm I)\binom\xi\eta=\vb 0}$。

### 法曲率的欧拉公式

::anchor{id="thm-euler-normal-curvature"}
**定理（:term[法曲率]{id="math.differential-geometry.normal-curvature"}的欧拉公式，Euler's formula for normal curvature）**　设$\vb e_1$、$\vb e_2$是$p$处的单位:term[主方向]{id="math.differential-geometry.principal-direction"}，互相垂直。对应的:term[主曲率]{id="math.differential-geometry.principal-curvature"}是${\kappa_1\le\kappa_2}$。沿单位切向量${\vb w=\cos\theta\,\vb e_1+\sin\theta\,\vb e_2}$，法曲率是${\kappa_n=\kappa_1\cos^2\theta+\kappa_2\sin^2\theta}$。所以各方向的法曲率里，最小的是$\kappa_1$，最大的是$\kappa_2$。

读法：方向转一圈，法曲率在两个主曲率之间来回变，沿主方向取到两头。

:::proof
**证明思路**：$W_p(\vb w)$等于${\kappa_1\cos\theta\,\vb e_1+\kappa_2\sin\theta\,\vb e_2}$，再点乘$\vb w$。完整的证明见第 5 题。
:::

这条公式是欧拉（Leonhard Euler）在 18 世纪研究曲面的弯曲时得到的。

### 回到验光单

光学里，球面折射面的:term[光焦度]{id="physics.optics.optical-power"}（optical power）和半径成反比，越弯，折光越厉害。角膜（cornea）的两个:term[主曲率]{id="math.differential-geometry.principal-curvature"}不相等时，两个:term[主方向]{id="math.differential-geometry.principal-direction"}上的光聚不到同一点。这是散光（astigmatism）的一个常见来源。

验光单量的是整只眼睛。柱镜是光焦度最大、最小的两个方向上光焦度之差，轴位标出其中一个方向。只看角膜前表面，这两个方向就是它的两个主方向。两者互相垂直，所以一个角度就够了。

### 高斯曲率与平均曲率

::anchor{id="def-gaussian-curvature"}
设$\kappa_1$、$\kappa_2$是:term[正则曲面]{id="math.differential-geometry.regular-surface"}在$p$处的:term[主曲率]{id="math.differential-geometry.principal-curvature"}。${K=\kappa_1\kappa_2}$叫作$p$处的:term[高斯曲率]{id="math.differential-geometry.gaussian-curvature"}（Gaussian curvature），${H=\frac{\kappa_1+\kappa_2}2}$叫作:term[平均曲率]{id="math.differential-geometry.mean-curvature"}（mean curvature）。

读法：$K$看两个:term[主方向]{id="math.differential-geometry.principal-direction"}弯得同号还是异号，$H$看两者合起来往哪一侧弯。

主曲率是:term[形状算子]{id="math.differential-geometry.shape-operator"}$W_p$的特征值，所以$K$是它的行列式，$2H$是它的迹（trace）。由$W_p$的矩阵是$\mathrm I^{-1}\mathrm{II}$，

$$
K=\det W_p=\frac{LN-M^2}{EG-F^2}.
$$

$H$的坐标公式见第 5 题。

为什么要两个：$\vb n$反过来，$W_p$整个变号，两个主曲率都变号。所以$H$变号，$K$不变。

${K>0}$时两个主曲率同号，$\mathrm{II}$正定或负定。由[第二基本形式与法曲率](lesson:math.differential-geometry.second-fundamental-form)第 7 题，曲面在$p$附近落在切平面的一侧。${K<0}$时像薯片中心，切平面两侧都有。

${K\ne0}$时，$|K|$是球面像（spherical image）和曲面的面积之比的极限，见[高斯映射与形状算子](lesson:math.differential-geometry.gauss-map)第 6 题。高斯 1827 年就这样量曲面弯得多厉害，$K$因此以他命名。

边界情况：${K=0}$不说明曲面是平的。圆柱面沿母线（generatrix）不弯，有一个主曲率是$0$，$K$就是$0$。${H=0}$也不说明平，薯片中心两个主曲率是$-1$和$1$。

旁白：物理里的:term[杨-拉普拉斯公式]{id="physics.continuum-mechanics.young-laplace-equation"}（Young–Laplace equation）说，里外气压相同的肥皂膜处处${H=0}$。这是物理的结论，这里只当已知。开头两环之间的膜就是这样：朝轴凹进去多少，绕着轴就朝外鼓多少。${H=0}$的曲面就是变分法里的:term[极小曲面]{id="math.calculus-of-variations.minimal-surface"}（minimal surface），这里不证。

## 几何图像

![从斜上方看的一个环面，像一个甜甜圈。外圈那一半涂成浅的强调色，右边的引线标着「K > 0（外半圈）」；中间的洞周围露出来的内圈部分涂成浅绿色，标着「K < 0（内半圈）」。两块颜色的分界是顶上的一圈，画成粗实线，引线标着「K = 0（顶上一圈）」；底下的一圈在背面，画成虚线，引线标着「K = 0（底下一圈，在背面）」。几条细线是几处绕管子一周的圆，只画看得见的部分。环面正前方、稍高于最外圈的地方有一个圆点，从它画出两支粗箭头：一支沿着绕管子的圆往上，标着「绕管子」；一支水平向右，标着「沿纬线」。](torus-curvature.svg)

:term[环面]{id="math.topology.torus"}（torus）按例 2 算出的$K$涂成两色。外半圈${K>0}$，往两个:term[主方向]{id="math.differential-geometry.principal-direction"}都弯向管子里面，像球面。内半圈${K<0}$，像马鞍。

分界是顶上和底下的两圈，那里${K=0}$，底下那圈在背面。圆点处画出两个主方向，一个绕着管子转，一个沿着纬线，两者互相垂直。

## 例题

### 例 1　薯片边上的一点

品客薯片换一组坐标，可以写成${z=xy}$。它和[第二基本形式与法曲率](lesson:math.differential-geometry.second-fundamental-form)例 1 的曲面只差绕$z$轴转$45^\circ$。取朝上的单位法向量，求$(1,0)$处的:term[主曲率]{id="math.differential-geometry.principal-curvature"}、:term[主方向]{id="math.differential-geometry.principal-direction"}、$K$和$H$。

**为什么想到这么做**：这一点的$\mathrm I$不是单位矩阵，直接解${\det(\mathrm{II}-\kappa\,\mathrm I)=0}$。

**推导**：参数化是${\vb r=(x,\ y,\ xy)}$。在$(1,0)$处，${\vb r_x=(1,0,0)}$，${\vb r_y=(0,1,1)}$。所以${E=1}$，${F=0}$，${G=2}$。

朝上的$\vb n$是$\frac1{\sqrt2}(0,-1,1)$。二阶偏导数只有${\vb r_{xy}=(0,0,1)}$不为零，所以${L=N=0}$，${M=\frac1{\sqrt2}}$。:term[形状算子]{id="math.differential-geometry.shape-operator"}的矩阵是

$$
\mathrm I^{-1}\mathrm{II}=\begin{pmatrix}1&0\\0&\frac12\end{pmatrix}\begin{pmatrix}0&\frac1{\sqrt2}\\\frac1{\sqrt2}&0\end{pmatrix}=\begin{pmatrix}0&\frac1{\sqrt2}\\\frac1{2\sqrt2}&0\end{pmatrix},
$$

不对称。主曲率由下面的方程定出：

$$
\det(\mathrm{II}-\kappa\,\mathrm I)=\det\begin{pmatrix}-\kappa&\frac1{\sqrt2}\\\frac1{\sqrt2}&-2\kappa\end{pmatrix}=2\kappa^2-\frac12=0.
$$

所以${\kappa_1=-\frac12}$，${\kappa_2=\frac12}$。于是${K=-\frac14}$，${H=0}$。矩阵不对称，主曲率照样是实数。离中心一个单位，薯片往两个方向都只弯得有中心处的一半。

${\kappa=\frac12}$时，方程${(\mathrm{II}-\kappa\,\mathrm I)\binom\xi\eta=\vb 0}$给出${\eta=\frac\xi{\sqrt2}}$。取坐标$(\sqrt2,1)$。${\kappa=-\frac12}$时同理，取$(\sqrt2,-1)$。

两组坐标直接点乘得$1$，不是零。可按:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}（first fundamental form）的[夹角公式](lesson:math.differential-geometry.first-fundamental-form#thm-length-angle-area)，算出的是${E\cdot\sqrt2\cdot\sqrt2+G\cdot1\cdot(-1)=0}$。两个主方向确实垂直，只是$\vb r_y$比$\vb r_x$长。

### 例 2　轮胎的外圈和内圈

把自行车的内胎看成:term[环面]{id="math.topology.torus"}：半径为$a$的圆，圆心绕$z$轴走一个半径为$R$的圆。这里${0<a<R}$，参数取

$$
\vb r(\theta,\varphi)=\bigl((R+a\cos\theta)\cos\varphi,\ (R+a\cos\theta)\sin\varphi,\ a\sin\theta\bigr).
$$

求:term[主曲率]{id="math.differential-geometry.principal-curvature"}和$K$。内胎上哪里像球面，哪里像马鞍？

**为什么想到这么做**：先求系数。$F$、$M$都是零时，$\mathrm I^{-1}\mathrm{II}$是对角矩阵（diagonal matrix），对角元就是主曲率。

**推导**：记${\rho=R+a\cos\theta}$，它是这一点到$z$轴的距离。$\vb r_\theta$和$\vb r_\varphi$垂直，所以${F=0}$。又${E=a^2}$，${G=\rho^2}$。

${\vb r_\theta\times\vb r_\varphi}$指向管子的中心线，所以自带的$\vb n$朝管子里面：

$$
\vb n=-(\cos\theta\cos\varphi,\ \cos\theta\sin\varphi,\ \sin\theta).
$$

再求二阶偏导数，点乘$\vb n$，得

$$
L=a,\qquad M=0,\qquad N=\rho\cos\theta.
$$

两个主曲率是${\frac LE=\frac1a}$和${\frac NG=\frac{\cos\theta}\rho}$。:term[主方向]{id="math.differential-geometry.principal-direction"}沿$\vb r_\theta$和$\vb r_\varphi$，一个绕着管子转，一个沿着纬线。于是

$$
K=\frac{\cos\theta}{a(R+a\cos\theta)}.
$$

外圈${\theta=0}$处${K>0}$，绕管子和沿纬线都弯向管子里面。内圈${\theta=\pi}$处${K<0}$，沿纬线却背着管子的中心弯。顶上、底下两圈${\theta=\pm\frac\pi2}$，${K=0}$。打足气的内胎，外圈像球面，贴着轮圈的内圈像马鞍。

## 常见误区

- 「$\mathrm I^{-1}\mathrm{II}$的两个对角元就是两个:term[主曲率]{id="math.differential-geometry.principal-curvature"}。」一般不是。例 1 里对角元都是$0$，主曲率却是$\pm\frac12$。对角元之和倒总是$2H$，因为迹不随基变。
- 「$\vb n$换到另一侧，:term[主方向]{id="math.differential-geometry.principal-direction"}也跟着换。」$W_p$整个变号，特征向量不变，主方向还是那两个。变的是主曲率：两个都变号，大小次序也对调。原来属于较小主曲率的方向，现在属于较大的那个。
