---
id: math.differential-geometry.gauss-map
title: |
  高斯映射与形状算子
goal: |
  会求曲面的高斯映射，用形状算子描述单位法向量怎样随位置转动，并说明形状算子是自伴的。
prerequisites: [math.differential-geometry.second-fundamental-form, math.vector-calculus.surface-integrals]
minutes: 29
summary: |
  形状算子$W_p$是法向量的变化率取负；$\vb n$取同侧时$W_p\vb v\cdot\vb w=\mathrm{II}(\vb v,\vb w)$，它自伴。
status: reviewed
---

## 这一节要回答的问题

手机定位显示你在北纬$30^\circ$。这个$30^\circ$，是你和地心的连线与赤道面的夹角吗？

沿经线往北走，纬度每变$1^\circ$，要走一百一十多千米。在极地附近，比在赤道附近多走一千多米。地球在两极扁一些，为什么那里的$1^\circ$反而更长？

## 讲解

### 纬度量的是法线

[正则曲面与切平面](lesson:math.differential-geometry.regular-surfaces)例 1 说过，铅垂线近似 WGS 84 椭球面（ellipsoid）的法线，一般不指向地心。卫星定位给出的纬度，量的就是法线的方向。

设$\vb n(p)$是$p$点朝外的单位法向量。椭球面绕地轴对称，$\vb n(p)$落在过$p$的经线平面里。纬度$\lambda$是它和赤道面的夹角，经度$\varphi$是这个平面转过的角，所以

$$
\vb n(p)=(\cos\lambda\cos\varphi,\ \cos\lambda\sin\varphi,\ \sin\lambda).
$$

把$\vb n(p)$的起点挪到原点，经纬度就是终点在单位球面上的经纬度。只在赤道和两极，法线才过地心。北纬$30^\circ$处差多少，见第 3 题。

### 高斯映射

::anchor{id="def-gauss-map"}
设:term[正则曲面]{id="math.differential-geometry.regular-surface"}（regular surface）$S$是有向曲面（oriented surface）：$S$上处处选定了单位法向量$\vb n$，并且它随点连续变化。把$p$送到$\vb n(p)$的映射${\vb n:S\to S^2}$叫作$S$的:term[高斯映射]{id="math.differential-geometry.gauss-map"}（Gauss map），$S^2$是以原点为球心的单位球面。像$\vb n(S)$叫作$S$的球面像（spherical image）。

读法：高斯映射记下曲面上每一点朝着哪个方向。

为什么这样定义：曲面怎样弯，看它的朝向怎样变。法向量平移到同一个球面上，朝向就能直接比较。高斯 1827 年的《关于曲面的一般研究》就是这样做的。平面的球面像只是一个点。

边界情况：:term[莫比乌斯带]{id="math.topology.mobius-strip"}（Möbius strip）选不出处处连续的$\vb n$（[曲面积分与通量](lesson:math.vector-calculus.surface-integrals)第 7 题），没有整个的高斯映射。可每个:term[局部参数化]{id="math.differential-geometry.local-parametrization"}（local parametrization）都自带一个$\vb n$，在它铺满的那一块上总有高斯映射。

### 法向量转得多快

沿经线往北走，$\vb n$转过的角就是纬度的变化。半径为$a$的球面取朝外的$\vb n$，${\vb n=\frac{\vb r}a}$。沿经线走过弧长（arc length）$s$，它就转过$\frac sa$弧度。曲面越弯，法向量转得越快。

一般地，用:term[局部参数化]{id="math.differential-geometry.local-parametrization"}$\vb r(u,v)$把$\vb n$写成$\vb n(u,v)$。${\vb n\cdot\vb n=1}$求偏导数（partial derivative），可知$\vb n_u$、$\vb n_v$都和它垂直。它们都在切平面（tangent plane）$T_pS$里。

::anchor{id="def-shape-operator"}
设$\vb r(u,v)$是:term[正则曲面]{id="math.differential-geometry.regular-surface"}$S$的局部参数化，$\vb n$是它自带的单位法向量，${p=\vb r(u_0,v_0)}$。$T_pS$上的线性映射（linear map）${W_p(\xi\vb r_u+\eta\vb r_v)=-(\xi\vb n_u+\eta\vb n_v)}$叫作$p$处的:term[形状算子]{id="math.differential-geometry.shape-operator"}（shape operator），也叫魏因加滕映射（Weingarten map），偏导数都在$(u_0,v_0)$处取值。

读法：设曲线${\vb r\bigl(u(t),v(t)\bigr)}$过$p$，速度是${\vb w=\xi\vb r_u+\eta\vb r_v}$。由链式法则（chain rule），$\vb n$沿它的变化率是${\xi\vb n_u+\eta\vb n_v}$，正是$-W_p(\vb w)$。

曲面上过$p$的可导曲线都能这样写（[正则曲面与切平面](lesson:math.differential-geometry.regular-surfaces)第 6 题）。所以换一个自带同一个$\vb n$的局部参数化，$W_p$不变。

为什么取负号：和:term[第二基本形式]{id="math.differential-geometry.second-fundamental-form"}（second fundamental form）的符号对上，见下面的定理。球面取朝里的$\vb n$，$W_p$把每个:term[切向量]{id="math.differential-geometry.tangent-vector"}（tangent vector）乘以$\frac1a$，球越小，数越大。取朝外的，就是乘以$-\frac1a$。

边界情况：平面上${W_p=0}$。$\vb n$换成反方向，$W_p$整个变号。

### 形状算子和第二基本形式

::anchor{id="thm-shape-operator"}
**定理**　设$\vb r$是:term[正则曲面]{id="math.differential-geometry.regular-surface"}$S$的:term[局部参数化]{id="math.differential-geometry.local-parametrization"}，$W_p$按$\vb r$自带的$\vb n$定。对$T_pS$里的${\vb w_1=\xi_1\vb r_u+\eta_1\vb r_v}$、${\vb w_2=\xi_2\vb r_u+\eta_2\vb r_v}$，记${\mathrm{II}(\vb w_1,\vb w_2)=L\xi_1\xi_2+M(\xi_1\eta_2+\xi_2\eta_1)+N\eta_1\eta_2}$，则${W_p(\vb w_1)\cdot\vb w_2=\mathrm{II}(\vb w_1,\vb w_2)}$。特别地，${W_p(\vb w)\cdot\vb w=\mathrm{II}(\vb w)}$，并且${W_p(\vb w_1)\cdot\vb w_2=\vb w_1\cdot W_p(\vb w_2)}$。

读法：$\vb w$是单位向量时，${W_p(\vb w)\cdot\vb w}$就是沿$\vb w$的:term[法曲率]{id="math.differential-geometry.normal-curvature"}（normal curvature）。

:::proof
**证明思路**：${\vb n\cdot\vb r_u=0}$对$u$求偏导数，得${\vb n_u\cdot\vb r_u+\vb n\cdot\vb r_{uu}=0}$。这就是${W_p(\vb r_u)\cdot\vb r_u=L}$。

同一个式子对$v$求偏导数，得${W_p(\vb r_v)\cdot\vb r_u=\vb r_{uv}\cdot\vb n}$。${\vb n\cdot\vb r_v=0}$对$u$求偏导数，得${W_p(\vb r_u)\cdot\vb r_v=\vb r_{vu}\cdot\vb n}$。由施瓦茨定理（Schwarz's theorem），两个都是$M$。

$N$同理。两边对$\vb w_1$、$\vb w_2$都是线性的，展开就得到定理。完整的证明见第 5 题。
:::

::anchor{id="def-self-adjoint"}
设$A$是$T_pS$上的线性算子（linear operator）。若对$T_pS$里任意的$\vb v$、$\vb w$，都有${A(\vb v)\cdot\vb w=\vb v\cdot A(\vb w)}$，就说$A$是:term[自伴]{id="math.differential-geometry.self-adjoint"}的（self-adjoint）。

为什么这样定义：[实对称矩阵的谱定理](lesson:math.linear-algebra.spectral-theorem)一节说过，对称矩阵（symmetric matrix）满足${A\vb x\cdot\vb y=\vb x\cdot A\vb y}$。自伴把这个性质交给算子本身，不提坐标。推理同那一节，自伴的算子在正交规范基（orthonormal basis）下的矩阵是对称的。

反例：在正交规范基下矩阵是$\begin{pmatrix}0&1\\0&0\end{pmatrix}$的算子，矩阵不对称，所以不自伴。由上面的定理，:term[形状算子]{id="math.differential-geometry.shape-operator"}是自伴的。

### 坐标下的矩阵

$W_p$在基$(\vb r_u,\vb r_v)$下的矩阵记作$[W_p]$，写法同[线性算子的矩阵与相似](lesson:math.linear-algebra.similarity)。两个基向量的像各点乘两个基向量，由定理得四个式子，合起来是

$$
\begin{pmatrix}E&F\\F&G\end{pmatrix}[W_p]=\begin{pmatrix}L&M\\M&N\end{pmatrix}.
$$

把两个系数矩阵仍记作$\mathrm I$、$\mathrm{II}$。:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}（first fundamental form）正定（positive definite），$\mathrm I$可逆（invertible），所以${[W_p]=\mathrm I^{-1}\mathrm{II}}$。

$\mathrm I^{-1}\mathrm{II}$一般不对称。$\vb r_u$、$\vb r_v$正交规范时，$\mathrm I$是单位矩阵。这时${[W_p]=\mathrm{II}}$，是对称的。

:term[自伴]{id="math.differential-geometry.self-adjoint"}说的是对点积（dot product）对称，写成坐标是$\mathrm I\,[W_p]$对称，不是$[W_p]$对称。

换一组基，矩阵和原来的相似（similar），迹（trace）和行列式都不变，见[对角化](lesson:math.linear-algebra.diagonalization#thm-similar-charpoly)。所以说$\det W_p$、$\operatorname{tr}W_p$不用指明基。设${\det W_p\ne0}$，一小块曲面缩向$p$时，球面像和它的面积之比趋于$|\det W_p|$（第 6 题）。

## 几何图像

![左右两幅图。左图是一个扁得很夸张的椭圆的上半部分，代表地球的一条经线，中心的圆点标着「地心」，过中心的水平线标着「赤道面」，椭圆右端标着「赤道」，顶端标着「北极」。椭圆右上四分之一上有五个圆点，从赤道到北极，每点画一个强调色的箭头，是那里朝外的单位法向量，方向依次和赤道面成 0°、22.5°、45°、67.5°、90°；45° 那个箭头旁标着粗体的 n。一条虚线从地心连到 45° 那一点，标着「连地心」，它和那里的箭头方向不同。赤道到 22.5° 那一段弧、67.5° 到北极那一段弧加粗画出，前一段很短，后一段长得多。右图是一个圆的上半部分，代表单位球面过地轴的截面，圆心是一个圆点；同样五个强调色箭头从圆心出发，终点在圆上等距排开，0°、45°、90° 三处标了角度；和左图对应的两段弧也加粗，一样长。两幅图下方分别写着：椭球面的经线（扁得很夸张）；平移到单位圆上的法向量。](normals.svg)

左图是椭球面过地轴的截面，扁的程度夸张了很多倍。五个箭头是:term[高斯映射]{id="math.differential-geometry.gauss-map"}在这条经线上取的值。只有赤道和北极的两个箭头沿着连地心的方向，$45^\circ$那一点的箭头和虚线明显不同。

右图把它们平移到单位圆上，相邻终点的间隔都相同。加粗的两段弧上，法向量都转过$22.5^\circ$。在左图里，赤道附近那一段很短，北极附近那一段长得多。

## 例题

### 例 1　卫生纸卷芯的接缝

卫生纸卷芯由纸条斜着绕成，表面有一条螺旋形的接缝。把卷芯看成半径为$a$的圆柱面，接缝是螺旋线（helix）${(a\cos u,\ a\sin u,\ bu)}$，${b\ne0}$。取朝外的单位法向量，用下面两组参数分别求:term[形状算子]{id="math.differential-geometry.shape-operator"}的矩阵：

$$
\vb r(\varphi,z)=(a\cos\varphi,\ a\sin\varphi,\ z),\qquad\tilde{\vb r}(u,v)=(a\cos u,\ a\sin u,\ bu+v).
$$

**为什么想到这么做**：两组参数自带同一个$\vb n$，按定义求它的偏导数。

**推导**：$\vb r_\varphi\times\vb r_z$朝外，${\vb n=(\cos\varphi,\ \sin\varphi,\ 0)}$。又${\vb n_\varphi=\frac{\vb r_\varphi}a}$，${\vb n_z=\vb 0}$，所以

$$
[W_p]=\begin{pmatrix}-\frac1a&0\\0&0\end{pmatrix}.
$$

绕着轴走，$\vb n$转得和半径为$a$的圆一样快。沿轴走，$\vb n$不变。

第二组里，$u$曲线是接缝，$v$曲线是母线（generatrix）。${\tilde{\vb r}_u=(-a\sin u,\ a\cos u,\ b)}$，${\tilde{\vb r}_v=(0,0,1)}$，自带的$\vb n$和上面一样。于是

$$
\vb n_u=(-\sin u,\ \cos u,\ 0)=\frac1a\bigl(\tilde{\vb r}_u-b\,\tilde{\vb r}_v\bigr),\qquad\vb n_v=\vb 0.
$$

所以${W_p(\tilde{\vb r}_u)=-\frac1a\tilde{\vb r}_u+\frac ba\tilde{\vb r}_v}$，${W_p(\tilde{\vb r}_v)=\vb 0}$，矩阵是

$$
[W_p]=\begin{pmatrix}-\frac1a&0\\\frac ba&0\end{pmatrix}.
$$

算子是同一个，斜着的基让矩阵不对称。核对:term[自伴]{id="math.differential-geometry.self-adjoint"}：${W_p(\tilde{\vb r}_u)\cdot\tilde{\vb r}_v=-\frac ba+\frac ba=0}$，正等于${\tilde{\vb r}_u\cdot W_p(\tilde{\vb r}_v)}$。

### 例 2　$1^\circ$纬度有多长

18 世纪 30 年代，法国科学院派人到赤道附近和北极圈附近，量$1^\circ$纬度的长。莫佩尔蒂（Pierre Louis Maupertuis）带领的拉普兰队，1736—1737 年在北极圈附近量出的比法国本土的长。按 WGS 84 的椭球面，求赤道上和北极处$1^\circ$纬度的长。

**为什么想到这么做**：纬度就是$\vb n$的方向。$1^\circ$多长，看$\vb n$沿经线转得多快。

**推导**：经线是平面曲线，以弧长为参数。$\vb n$在经线平面里，和单位切向量（unit tangent vector）$\vb T$垂直。在这个平面里把$\vb T$逆时针转直角，记作$J\vb T$，则${\vb n=\pm J\vb T}$。由[曲线的曲率](lesson:math.differential-geometry.curvature)里有向曲率（signed curvature）的定义${\vb T'=kJ\vb T}$，

$$
\vb n'=\pm J\vb T'=\pm kJ^2\vb T=\mp k\,\vb T.
$$

所以$\vb n$每走单位长度转过的弧度，是经线的:term[曲率]{id="math.differential-geometry.curvature"}（curvature）$\kappa$。转$1^\circ$要走的，是:term[曲率半径]{id="math.differential-geometry.radius-of-curvature"}（radius of curvature）乘$\frac\pi{180}$。

经线是椭圆${(a\cos t,\ b\sin t)}$，$a$、$b$同[正则曲面与切平面](lesson:math.differential-geometry.regular-surfaces)例 1。由曲率的公式，

$$
\kappa=\frac{ab}{(a^2\sin^2t+b^2\cos^2t)^{3/2}}.
$$

赤道上${t=0}$，北极处${t=\frac\pi2}$，曲率半径分别是

$$
\frac{b^2}a\approx6335\,\mathrm{km},\qquad\frac{a^2}b\approx6400\,\mathrm{km}.
$$

乘上$\frac\pi{180}$，赤道上约$110.6\,\mathrm{km}$，北极处约$111.7\,\mathrm{km}$。两极扁，地面平一些，法线转得慢，同样转$1^\circ$就要多走一千多米。

## 常见误区

- 「:term[形状算子]{id="math.differential-geometry.shape-operator"}:term[自伴]{id="math.differential-geometry.self-adjoint"}，所以它在基$(\vb r_u,\vb r_v)$下的矩阵对称。」自伴是对点积说的。基正交规范时，矩阵一定对称。例 1 沿接缝取的基是斜的，矩阵就不对称。
- 「沿一个方向走，$\vb n$总是往这个方向倒，$W_p(\vb w)$和$\vb w$平行。」例 1 沿接缝走，$W_p(\tilde{\vb r}_u)$是水平的，$\tilde{\vb r}_u$却斜着往上。$\vb n$倒向哪边，一般和走的方向不同。
