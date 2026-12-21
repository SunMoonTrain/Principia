---
id: math.pde.spherical-harmonics
title: |
  球谐函数
goal: |
  会写出低阶的球谐函数，并用它们展开球面上的函数。
prerequisites: [math.pde.associated-legendre]
minutes: 29
summary: |
  $Y_l^m$（$|m|\le l$）满足$\Delta_SY_l^m=-l(l+1)Y_l^m$，在单位球面上正交规范，光滑函数可按它们展开。
status: reviewed
---

## 这一节要回答的问题

圆周上的函数能拆成傅里叶级数（Fourier series）：每个正整数$n$有$\cos n\varphi$、$\sin n\varphi$两种起伏，系数靠正交（orthogonal）一个一个求出来。地面上各处的气温、重力是球面上的函数，能不能也这样拆？该用哪些起伏，一共有多少种？

## 讲解

### 球谐函数

[连带勒让德函数](lesson:math.pde.associated-legendre)一节里，$l=1$的角向函数是$\cos\theta$、$\sin\theta\,e^{\pm i\varphi}$，在单位球面$r=1$上就是$z$、$x\pm iy$。球面的面积是$4\pi$，由对称，$x^2$、$y^2$、$z^2$的平均值（average value）都是$\frac13$，所以$z^2$、$|x\pm iy|^2=x^2+y^2$在球面上的积分是$\frac{4\pi}3$、$\frac{8\pi}3$。$z$、$x\pm iy$各乘上$\sqrt{\frac3{4\pi}}$、$\sqrt{\frac3{8\pi}}$，这样的积分就都是$1$。

::anchor{id="def-spherical-harmonic"}
设整数$l$、$m$满足$0\le m\le l$，$P_l^m$是:term[连带勒让德函数]{id="math.pde.associated-legendre-function"}（associated Legendre function）。$Y_l^m(\theta,\varphi)=(-1)^m\sqrt{\frac{2l+1}{4\pi}\,\frac{(l-m)!}{(l+m)!}}\;P_l^m(\cos\theta)\,e^{im\varphi}$和$Y_l^{-m}=(-1)^m\overline{Y_l^m}$叫作:term[球谐函数]{id="math.pde.spherical-harmonic"}（spherical harmonic），横线是共轭（complex conjugate）。$(-1)^m$的这种取法叫作康登-肖特利相位（Condon–Shortley phase）。

为什么这样定义：根号里的数使$|Y_l^m|^2$在单位球面上的积分是$1$（定理 2）。$(-1)^m$只是约定，照量子力学的习惯；有的书（如 DLMF、Jackson）把它放进$P_l^m$，得到的$Y_l^m$一样，量子力学里共轭写成$Y^*$。用$e^{im\varphi}$，不用$\cos m\varphi$、$\sin m\varphi$，对$\varphi$求导就只是乘一个数。边界情况：${m=0}$时$Y_l^0=\sqrt{\frac{2l+1}{4\pi}}\,P_l(\cos\theta)$（$P_l$是:term[勒让德多项式]{id="math.pde.legendre-polynomial"}，Legendre polynomial）是实的，和$\varphi$无关；$m\ne0$时，$Y_l^m$在两极是$0$。

每个$l$有$2l+1$个，$m=-l,\dots,l$。$l\le2$的列在下面，最后一列是$r^lY_l^m$写成直角坐标。

| $l$ | $m$ | $Y_l^m$ | $r^lY_l^m$ |
| --- | --- | --- | --- |
| $0$ | $0$ | ${\frac1{\sqrt{4\pi}}}$ | ${\frac1{\sqrt{4\pi}}}$ |
| $1$ | $0$ | ${\sqrt{\frac3{4\pi}}\,\cos\theta}$ | ${\sqrt{\frac3{4\pi}}\,z}$ |
| $1$ | ${\pm1}$ | ${\mp\sqrt{\frac3{8\pi}}\,\sin\theta\,e^{\pm i\varphi}}$ | ${\mp\sqrt{\frac3{8\pi}}\,(x\pm iy)}$ |
| $2$ | $0$ | ${\sqrt{\frac5{16\pi}}\,(3\cos^2\theta-1)}$ | ${\sqrt{\frac5{16\pi}}\,(2z^2-x^2-y^2)}$ |
| $2$ | ${\pm1}$ | ${\mp\sqrt{\frac{15}{8\pi}}\,\sin\theta\cos\theta\,e^{\pm i\varphi}}$ | ${\mp\sqrt{\frac{15}{8\pi}}\,z(x\pm iy)}$ |
| $2$ | ${\pm2}$ | ${\sqrt{\frac{15}{32\pi}}\,\sin^2\theta\,e^{\pm2i\varphi}}$ | ${\sqrt{\frac{15}{32\pi}}\,(x\pm iy)^2}$ |

### 正交规范

::anchor{id="thm-sh-eigen"}
**定理 1**　$\Delta_SY_l^m=-l(l+1)\,Y_l^m$，$\pdv{}\varphi Y_l^m=im\,Y_l^m$，其中$\Delta_S$是:term[球面拉普拉斯算子]{id="math.pde.spherical-laplacian"}（spherical Laplacian）。

:term[球谐函数]{id="math.pde.spherical-harmonic"}$Y_l^m$是$P_l^{|m|}(\cos\theta)\,e^{im\varphi}$的常数倍，第一式见[连带勒让德函数](lesson:math.pde.associated-legendre)，第二式直接求导。圆周上$e^{in\varphi}$求两次导是乘$-n^2$，球面上$\Delta_S$是乘$-l(l+1)$，$l$越大，起伏越密；$l$相同的$2l+1$个，由$m$区分。

::anchor{id="thm-sh-orthonormal"}
**定理 2**　$\int_0^{2\pi}\!\int_0^\pi Y_l^m\,\overline{Y_{l'}^{m'}}\,\sin\theta\,\dd\theta\,\dd\varphi$在$l=l'$并且$m=m'$时是$1$，别的时候是$0$；这样的一族函数叫作在单位球面上正交规范（orthonormal）的。

这个积分的值常写成$\delta_{ll'}\delta_{mm'}$，$\delta_{ij}$在$i=j$时是$1$，否则是$0$；$\sin\theta\,\dd\theta\,\dd\varphi$就是单位球面的面积元（area element）。为什么要带共轭：$l$、$m$都相同时，它才是$|Y_l^m|^2$的积分；不带的话，$(Y_1^1)^2$含$e^{2i\varphi}$，积分是$0$。

:::proof
**证明**：先对$\varphi$积分，$m\ne m'$时$\int_0^{2\pi}e^{i(m-m')\varphi}\,\dd\varphi=0$，$m=m'$时是$2\pi$。再对$\theta$积分，照[球坐标下的分离变量与勒让德多项式](lesson:math.pde.legendre-polynomials#thm-legendre-orthogonality)定理 4 前面那样，换成对$s=\cos\theta$从$-1$到$1$的积分，由[连带勒让德函数](lesson:math.pde.associated-legendre#thm-associated-orthogonality)的定理 2，$l\ne l'$时是$0$，$l=l'$时（$m<0$就把$m$换成$|m|$）是

$$
2\pi\cdot\frac{2l+1}{4\pi}\,\frac{(l-m)!}{(l+m)!}\cdot\frac2{2l+1}\,\frac{(l+m)!}{(l-m)!}=1 .
$$
:::

### 调和多项式

表的最后一列都满足:term[拉普拉斯方程]{id="math.pde.laplace-equation"}（Laplace's equation）$\Delta u=0$，$\Delta$就是[拉普拉斯算子](lesson:math.vector-calculus.vector-identities#def-laplacian)（Laplacian）$\nabla^2$。一般的$r^lY_l^m$也是$x$、$y$、$z$的$l$次齐次多项式（homogeneous polynomial），处处调和（harmonic，见[连带勒让德函数](lesson:math.pde.associated-legendre)）。反过来也对：

::anchor{id="thm-harmonic-polynomials"}
**定理 3**　$l$次的齐次调和多项式（系数可以是复数）都是$r^lY_l^m$（$m=-l,\dots,l$）的线性组合（linear combination），并且只有一种写法。

两种写法相减，乘$\overline{Y_l^m}$在单位球面上积分，由定理 2，系数的差是$0$，写法就只有一种；每个都写得成，证明见第 5 题。$l=2$可以直接数：二次齐次多项式$ax^2+by^2+cz^2+\cdots$有六个系数，$\Delta=2(a+b+c)=0$去掉一个，剩下$xy$、$yz$、$xz$、$x^2-y^2$、$2z^2-x^2-y^2$五个。电磁学[多极展开](lesson:physics.electromagnetism.multipole-expansion)里:term[电四极矩]{id="physics.electromagnetism.quadrupole-moment"}（electric quadrupole moment）的$Q_{xx}+Q_{yy}+Q_{zz}=0$就是这个条件。边界情况：不调和的多项式，限制在单位球面上，是$l$不超过多项式次数的几个:term[球谐函数]{id="math.pde.spherical-harmonic"}$Y_l^m$的线性组合（第 5 题（3）），如$x^2+y^2+z^2$在球面上就是$1$。

$\Delta$和多项式的次数都不随坐标轴的取法变（[连带勒让德函数](lesson:math.pde.associated-legendre)第 8 题（3）），所以把$z$轴换个方向，新的$Y_l^m$是旧的同一个$l$的球谐函数的线性组合：$l$和轴无关，$m$和轴有关。

### 展开球面上的函数

::anchor{id="thm-sh-expansion"}
**定理 4**　设$f$是单位球面上的函数，沿半径不变地延到原点以外的空间，二阶偏导数（second-order partial derivative）连续。则$f=\sum_{l=0}^\infty\sum_{m=-l}^lc_{lm}Y_l^m$，级数在球面上一致收敛（uniform convergence），$c_{lm}=\int_0^{2\pi}\!\int_0^\pi f\,\overline{Y_l^m}\,\sin\theta\,\dd\theta\,\dd\varphi$。

能展开，这里不证，大致是因为球面上的连续函数能用多项式一致地逼近，多项式又都是有限个$Y_l^m$的线性组合；四阶偏导数连续时，收敛见第 6 题（2）。系数只能这样取：两边乘$\overline{Y_l^m}$，逐项积分（[一致收敛与极限交换](lesson:math.analysis.uniform-limit-theorems#thm-integral-interchange)，球面上同理），由定理 2 只剩$c_{lm}$。$c_{00}Y_0^0=\frac1{4\pi}\int_0^{2\pi}\!\int_0^\pi f\sin\theta\,\dd\theta\,\dd\varphi$是$f$的平均值。$f$是实的时，$c_{l,-m}=(-1)^m\overline{c_{lm}}$，$m\ge1$时，$m$、$-m$两项互为共轭，加起来是$c_{lm}Y_l^m$的实部的两倍。

边界情况：$\cos\varphi$对$\theta$、$\varphi$求多少次导都连续，可绕北极走一小圈就取遍$-1$到$1$，在两极不连续，不合条件。

### 球内、球外的解

::anchor{id="thm-sh-ball"}
**定理 5**　设$f$在球面$r=a$上连续，$c_{lm}$照定理 4 的式子算。球$r<a$里$\Delta u=0$、连同球面连续、球面上$u=f$的解，球里是$u=\sum_{l=0}^\infty\bigl(\frac ra\bigr)^l\sum_{m=-l}^lc_{lm}Y_l^m$；换成球外$r>a$、${r\to\infty}$时$u\to0$的解，球外是把$\bigl(\frac ra\bigr)^l$换成$\bigl(\frac ar\bigr)^{l+1}$。

:::proof
**证明思路**：每一项调和；$c_{lm}$有界，单位球里$r^lY_l^m$和它的偏导数（partial derivative）只按$l$的幂增长，所以${r\le\rho<a}$时，$l\ge1$的项连同两次以内的偏导数，大小不超过常数乘$l^4\bigl(\frac\rho a\bigr)^l$，可以逐项求导，照[矩形与圆盘上的拉普拉斯方程](lesson:math.pde.laplace-separation#thm-disk)的定理 2。$f$满足定理 4 的条件时，两个部分和之差调和，由:term[极值原理]{id="math.pde.maximum-principle"}（maximum principle），它的绝对值在球里不超过在球面上的最大值，级数就在整个球上一致收敛，和连续到球面；一般的$f$，$r=a$时级数未必收敛，$r\to a$时$u\to f$这里不证。球外同理，唯一见[拉普拉斯方程与调和函数](lesson:math.pde.laplace-equation#thm-dirichlet-unique)的定理 4、第 6 题（1）。
:::

$f$和方位角（azimuthal angle）无关时只剩$m=0$，就是[球坐标下的分离变量与勒让德多项式](lesson:math.pde.legendre-polynomials#thm-axisymmetric)的定理 3，电磁学[分离变量法解静电问题](lesson:physics.electromagnetism.electrostatic-separation)用的是它。球心的值是$c_{00}Y_0^0$，和:term[平均值性质]{id="math.pde.mean-value-property"}（mean value property）一致。

## 几何图像

![三行球，从 x 轴和 y 轴之间、略偏上的方向看，左上角画着 x、y、z 三根轴，x 轴朝左前方，y 轴朝右前方，z 轴朝上。正的部分涂淡蓝色，负的不涂，蓝色细线是零线。最上面一行 l = 0，一个球，整个涂色，标着 1。中间一行 l = 1，三个球，标着 y、z、x，各有一个大圆作零线，依次是 y 轴一侧、上半球、x 轴一侧涂色。下面一行 l = 2，五个球，标着 xy、yz、2z² − x² − y²、xz、x² − y²：中间的一个有两圈纬线作零线，两极周围涂色，中间一带不涂；别的四个各有两个互相垂直的大圆作零线，分成四块，相对的两块涂色。五列的上方依次标着 sin 2φ、sin φ、1、cos φ、cos 2φ。](sign-regions.svg)

$l\le2$的:term[球谐函数]{id="math.pde.spherical-harmonic"}在球面上哪里正、哪里负：从$x$轴和$y$轴之间略偏上看过去，涂色的是正的，细线是零线。每一列画的是$P_l^m(\cos\theta)$乘上方标的因子，$m=0$、$1$、$2$，差一个常数（$m=1$时是负的，正负要对调）就是$Y_l^m$的实部（$\cos m\varphi$）、虚部（$\sin m\varphi$），球的下面是它在直角坐标里的样子（差一个正的常数倍）。零线是$m$个过两极的大圆（great circle）和$l-m$圈纬线，一共$l$条，$l$越大，花样越细。$x$、$y$、$z$是同一个花样换了方向，$xy$、$yz$、$xz$、$x^2-y^2$也是；${2z^2-x^2-y^2}$不是，可它是$(z^2-x^2)+(z^2-y^2)$，两个换了方向的$x^2-y^2$之和。

:::anim{component="function-plot"}
range: { x: [-3.1416, 3.1416], y: [-0.35, 1.2] }
functions:
  - expr: "1/4 + min(L, 1)*cos(x)/2 + sum(k, 1, floor(L/2), (4*k + 1)/16*prod(q, 1, k - 1, -(2*q - 1)/(2*q + 4))*sum(j, 0, 2*k, prod(a, 1, j, (2*a - 1)/(2*a))*prod(b, 1, 2*k - j, (2*b - 1)/(2*b))*cos((2*k - 2*j)*x)))"
    label: |
      $l\le L$的各项之和
  - expr: "max(0, cos(x))"
    label: |
      $\max(0,\cos\varphi)$
sliders:
  - name: L
    min: 0
    max: 8
    step: 1
    default: 2
    label: |
      $L$
:::

例 2 的函数沿赤道的样子：横轴图上写作 x，是$\varphi$，正中朝着太阳；纵轴写作 y。橙线是例 2 的$f$在赤道上的值$\max(0,\cos\varphi)$，蓝线是展开式里$l\le L$的各项之和。$L=0$是平均值，$L=1$添上「一边多、一边少」，$L=2$已经看得出半边亮、半边暗；再往上主要在修折角$\varphi=\pm\frac\pi2$，那里差得最多。把$L$从$2$拖到$3$，蓝线不动（第 7 题）。

## 例题

### 例 1　球面上的$x^2$

$x$是直角坐标，把单位球面上的$x^2$展开成:term[球谐函数]{id="math.pde.spherical-harmonic"}，再求球$r<1$里$\Delta u=0$、球面上$u=x^2$的解（连同球面连续）。

**为什么想到这么做**：$x^2$是二次多项式，减去$r^2$的一个倍数就调和，不用积分。

**推导**：$\Delta(x^2)=2$，$\Delta(r^2)=6$，所以$h=x^2-\frac13r^2$调和。球面上$x^2=\frac13+h$，$\frac13$、$h$是$l=0$、$l=2$的部分，由定理 5，

$$
u=\frac13+h=\frac13+x^2-\frac13(x^2+y^2+z^2) .
$$

$h=\frac12(x^2-y^2)-\frac16(2z^2-x^2-y^2)$，对照表，$x^2-y^2$是$\frac12\sqrt{\frac{32\pi}{15}}\,r^2(Y_2^2+Y_2^{-2})$，$2z^2-x^2-y^2$是$\sqrt{\frac{16\pi}5}\,r^2Y_2^0$，于是$c_{2,\pm2}=\sqrt{\frac{2\pi}{15}}$，$c_{20}=-\frac23\sqrt{\frac\pi5}$，$c_{00}=\frac{\sqrt{4\pi}}3$，别的是$0$。核对：由定理 2，$x^4$在球面上的积分应等于各个$|c_{lm}|^2$之和，两边都是$\frac{4\pi}5$。

### 例 2　太阳晒着的球面

太阳在$x$轴正方向的远处，单位球面上单位面积接到的阳光和$f=\max(0,x)$成正比。求$f$的展开式里$l\le1$的项。

**为什么想到这么做**：$f$不是多项式，用系数的公式；把$z$换成$-z$，$f$不变，$z$变号，所以$c_{10}=0$。

**推导**：绕$x$轴把球面切成带，面积是$2\pi\,\dd x$，$f$的平均值是$\frac1{4\pi}\int_0^1x\cdot2\pi\,\dd x=\frac14$。$|\varphi|<\frac\pi2$时$f=\sin\theta\cos\varphi$，别处是$0$，

$$
c_{11}=-\sqrt{\frac3{8\pi}}\int_0^\pi\sin^3\theta\,\dd\theta\int_{-\pi/2}^{\pi/2}\cos\varphi\,e^{-i\varphi}\,\dd\varphi=-\sqrt{\frac3{8\pi}}\cdot\frac43\cdot\frac\pi2 .
$$

$c_{1,-1}=-\overline{c_{11}}$，两项之和是$2\cdot\frac3{8\pi}\cdot\frac{2\pi}3\sin\theta\cos\varphi=\frac12x$，所以$f=\frac14+\frac12x+\cdots$。平均下来是正对太阳处的$\frac14$。$f$有折角，不满足定理 4 的条件；可它绕$x$轴对称，以$x$轴为轴来看，就是[球坐标下的分离变量与勒让德多项式](lesson:math.pde.legendre-polynomials#thm-legendre-orthogonality)里按$P_l$的展开，$l$和轴无关，同一个$l$的部分相同：$l=2$的是$\frac5{16}P_2(x)$。

## 常见误区

- 「球面上$u=x^2$，球里的解就是$x^2$。」$\Delta(x^2)=2$，不是$0$；例 1 的解只在球面上等于$x^2$。
- 「求$c_{lm}$，把$f$乘$Y_l^m$，对$\theta$、$\varphi$积分就行。」要乘的是共轭$\overline{Y_l^m}$，还要乘$\sin\theta$：积分是在球面上按面积算的。
