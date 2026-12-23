---
id: physics.general-relativity.geodesic-deviation
title: |
  潮汐力与测地偏离
goal: |
  会用测地偏离方程把潮汐力和黎曼曲率张量联系起来，并说明怎样判断一处有没有真正的引力。
prerequisites: [physics.general-relativity.newtonian-limit, math.differential-geometry.riemann-curvature]
minutes: 111
summary: |
  潮汐力来自曲率：黎曼张量处处为零，恰是没有真正的引力。
status: reviewed
---

## 这一节要回答的问题

2009 年 3 月，欧洲空间局（European Space Agency）的 GOCE 卫星升空，在约$255$千米高处绕地球转。它几乎一直在自由下落，舱里的东西都失重。它不给地面拍照，也不朝地面发雷达，却画出了地下哪里密、哪里疏。

舱里连重量都感觉不到，又怎样量出地球的引力？

## 讲解

### 舱里的两个小球

先照牛顿引力算。一间小舱自由下落，不转动。舱心飘着一个小球，另一个小球离它$\boldsymbol{\xi}$。它们都只受天体的引力，彼此的引力不计。

每个小球的加速度都是$-\nabla\Phi$，$\Phi$是:term[引力势]{id="physics.general-relativity.gravitational-potential"}（gravitational potential），各在自己的位置取值。舱心在$\vb x$处。两个加速度相减，就是第二个球相对舱心的加速度：

$$
\ddot\xi^i=-\partial_i\Phi(\vb x+\boldsymbol{\xi})+\partial_i\Phi(\vb x)\approx-(\partial_i\partial_j\Phi)\,\xi^j .
$$

字母上的点表示对$t$求导。重复的$j$要求和，从$1$到$3$。末一步是[泰勒公式](lesson:math.vector-calculus.taylor-multivariable#thm-taylor)（Taylor's formula），只留$\boldsymbol{\xi}$的一次项。

舱心处的$-\nabla\Phi$两个球都有，自由下落把它整个抵消了。抵消不掉的，是它从一处到另一处的变化。这就是:term[潮汐力]{id="physics.general-relativity.tidal-force"}（tidal force）。

::anchor{id="def-tidal-tensor"}
设$\Phi$是引力势，有连续的二阶偏导数，$x^1$、$x^2$、$x^3$是直角坐标。${\mathcal E_{ij}=\partial_i\partial_j\Phi}$这九个数，叫作那一点处的:term[潮汐张量]{id="physics.general-relativity.tidal-tensor"}（tidal tensor）。在自由下落、不转动的小舱里，两个只受外来引力的小球隔开$\boldsymbol{\xi}$，$|\boldsymbol{\xi}|$远小于:term[引力场]{id="physics.general-relativity.gravitational-field"}（gravitational field）显出变化的距离，它们的相对加速度就是${\ddot\xi^i\approx-\mathcal E_{ij}\,\xi^j}$。

读法：告诉它两个球怎样隔开，它就说出两个球怎样靠拢、怎样分开。

为什么这样定义：$\Phi$的一阶导数，舱一落下去就看不见了。二阶导数是头一样留得下来的东西。

混合偏导数和次序无关，所以${\mathcal E_{ij}=\mathcal E_{ji}}$，九个数里只有六个独立。转动坐标轴时，它们照张量（tensor）的规矩一起变。

边界情况：

- 均匀的引力场里，$\Phi$是坐标的一次函数，潮汐张量全是零。
- 地面上，密度突然变了，$\Phi$的二阶导数在分界处有跳跃。上、下两边各算各的。
- 舱要是转动，舱里的人还会看到离心力（centrifugal force）和科里奥利力（Coriolis force）。这个式子没有算它们。

### 球形天体旁边

在球形天体外面，${\Phi=-\frac{GM}r}$，$r$是到中心的距离。求两次导数：

$$
\mathcal E_{ij}=\frac{GM}{r^3}\Bigl(\delta_{ij}-\frac{3x^ix^j}{r^2}\Bigr) .
$$

让第三根轴竖直，穿过舱心，${x^1=x^2=0}$，${x^3=r}$。不在对角线上的都是零，三个对角元是

$$
\mathcal E_{11}=\mathcal E_{22}=\frac{GM}{r^3},\qquad \mathcal E_{33}=-\frac{2GM}{r^3} .
$$

水平隔开的两球靠拢，竖直隔开的两球分开，分开的加速度是靠拢的两倍。

在天体表面，${r=R}$，重力加速度是$\frac{GM}{R^2}$。水平相距$d$的两球，相对加速度是重力加速度乘$\frac dR$。竖直相距$h$的，乘$\frac{2h}R$。这正是[潮汐力的估计](lesson:physics.general-relativity.einstein-equivalence-principle#thm-tidal-estimate)，两条估计并成了一个式子。

略去的是$\boldsymbol{\xi}$的二次项，和留下的相比，只有$\frac{|\boldsymbol{\xi}|}r$那么大。舱宽几米，$r$是几千千米，差别约百万分之一。

再拿一件已知的事来核。[测地线方程与自由下落](lesson:physics.general-relativity.geodesic-equation)第 8 题里有两颗卫星。它们的圆轨道一样大，轨道面只差一个小角，每过半圈碰一次头。

一颗的轨道取作水平面，另一颗离这个面$\xi$。这个方向和到地心的连线垂直，所以${\ddot\xi=-\frac{GM}{r^3}\,\xi}$。圆轨道的角速度$\Omega$满足${\Omega^2=\frac{GM}{r^3}}$，见[圆轨道的公式](lesson:physics.newtonian-mechanics.gravitation#thm-circular-orbit)。于是${\xi=A\sin\Omega t}$，每过半圈回到零一次，对得上。

两颗卫星谁也没有拉谁，却一再靠拢。

### 地面上的两条路

没有拉力也会靠拢，这种事在地面上见过。

把地球看成半径为$a$的球。赤道上站着两个人，相隔$\xi_0$，都朝正北直走。出发时两条路平行。走过$w$，纬度是$\frac wa$弧度，那里的纬线圈小了，两人相隔

$$
\xi=\xi_0\cos\frac wa,\qquad \dv{^2\xi}{w^2}=-\frac1{a^2}\,\xi=-K\xi .
$$

$K$是球面的高斯曲率（Gaussian curvature）。两人都没有拐弯，也没有谁去推他们。路靠拢，是因为地面是弯的。

舱里的小球也在直走，走的是时空里的测地线（geodesic）。拿${w=ct}$当走过的路，水平隔开的两球满足

$$
\dv{^2\xi}{w^2}=-\frac{GM}{c^2r^3}\,\xi .
$$

式子的样子和地面上的一样，只是现在沿着时间走。竖直隔开的两球，右边是正号，两条路越分越开。

这像是说，:term[潮汐张量]{id="physics.general-relativity.tidal-tensor"}就是时空的曲率。时空有四维，一点处的曲率不止一个数。要把话说准，得有一条在任意维都成立的式子。

### 测地偏离方程

取一族测地线，一条挨着一条。用$s$给它们编号，用固有时（proper time）$\tau$标出每条上走到了哪里。合起来是四个函数$x^\mu(\tau,s)$。记

$$
U^\mu=\pdv{x^\mu}\tau,\qquad \xi^\mu=\pdv{x^\mu}s .
$$

$U$是四维速度（four-velocity）。$\xi$从一条指向旁边的一条。编号差一点点$\Delta s$的两条，在$\tau$相同处隔开的就是${\xi^\mu\,\Delta s}$。

$s$不变，$\tau$变，走的是一条世界线（world line）。照[沿曲线求导](lesson:math.differential-geometry.levi-civita-connection#def-derivative-along-curve)的办法，沿它的协变导数（covariant derivative）写作$\frac D{\dd\tau}$。$\tau$不变，$s$变，也是一条曲线，沿它的写作$\frac D{\dd s}$。

::anchor{id="thm-geodesic-deviation"}
**定理（:term[测地偏离方程]{id="physics.general-relativity.geodesic-deviation-equation"}，geodesic deviation equation）**　设$x^\mu(\tau,s)$是光滑的二元函数，$s$取定时，它是:term[时空度规]{id="physics.general-relativity.spacetime-metric"}（spacetime metric）的类时（timelike）测地线，$\tau$是固有时。记${U^\mu=\pdv{x^\mu}\tau}$，${\xi^\mu=\pdv{x^\mu}s}$。则${\frac{D^2\xi^\rho}{\dd\tau^2}=R^\rho{}_{\sigma\mu\nu}\,U^\sigma U^\mu\xi^\nu}$，$R^\rho{}_{\sigma\mu\nu}$是度规的黎曼曲率张量（Riemann curvature tensor）。

读法：相邻的两条测地线，相对加速度正比于它们隔开多少，比例由曲率定。

指标的次序和正负号，照[黎曼张量的分量式](lesson:math.differential-geometry.riemann-curvature#thm-riemann-components)，指标换成了希腊字母。

:::proof
**证明**：分三步。第一步，换$\xi$和$U$。照沿曲线求导的坐标公式，

$$
\Bigl(\frac{D\xi}{\dd\tau}\Bigr)^\rho=\frac{\partial^2x^\rho}{\partial\tau\,\partial s}+\Gamma^\rho_{\mu\nu}\,U^\mu\xi^\nu,\qquad
\Bigl(\frac{DU}{\dd s}\Bigr)^\rho=\frac{\partial^2x^\rho}{\partial s\,\partial\tau}+\Gamma^\rho_{\mu\nu}\,\xi^\mu U^\nu .
$$

对$\tau$、对$s$的偏导数可以交换，$\Gamma$的两个下标可以对调，后一条就是无挠（torsion-free）。所以${\frac{D\xi}{\dd\tau}=\frac{DU}{\dd s}}$。

第二步，换两个协变导数。设每个$(\tau,s)$处配有一个切向量$V$，光滑地变。要证

$$
\frac D{\dd\tau}\frac{DV}{\dd s}-\frac D{\dd s}\frac{DV}{\dd\tau}=R(U,\xi)V .
$$

任取一个事件$p$，用[局部惯性系的坐标](lesson:physics.general-relativity.geodesic-equation#thm-local-inertial-coordinates)，${\Gamma(p)=0}$。先求$\frac{DV}{\dd s}$，它含$\Gamma^\rho_{\mu\nu}\,\xi^\mu V^\nu$一项。再沿$\tau$求导，在$p$处，只有落在$\Gamma$上的导数留得下来：

$$
\Bigl(\frac D{\dd\tau}\frac{DV}{\dd s}\Bigr)^\rho=\frac{\partial^2V^\rho}{\partial\tau\,\partial s}+\partial_\lambda\Gamma^\rho_{\mu\nu}\,U^\lambda\xi^\mu V^\nu .
$$

另一种次序，把$U$和$\xi$对调。相减，混合偏导数抵消，剩下

$$
\bigl(\partial_\lambda\Gamma^\rho_{\mu\nu}-\partial_\mu\Gamma^\rho_{\lambda\nu}\bigr)\,U^\lambda\xi^\mu V^\nu .
$$

括号里正是$p$处的$R^\rho{}_{\nu\lambda\mu}$，因为那里$\Gamma\Gamma$的两项是零。两边都是切向量，在一套坐标里相等，在每套坐标里都相等。$p$又是任意取的。

第三步，合起来。由第一步，${\frac{D^2\xi}{\dd\tau^2}=\frac D{\dd\tau}\frac{DU}{\dd s}}$。第二步里取${V=U}$，

$$
\frac{D^2\xi}{\dd\tau^2}=\frac D{\dd s}\frac{DU}{\dd\tau}+R(U,\xi)U .
$$

每一条都是测地线，所以处处${\frac{DU}{\dd\tau}=0}$，第一项是零。写成分量，${\bigl(R(U,\xi)U\bigr)^\rho=R^\rho{}_{\sigma\mu\nu}\,U^\sigma U^\mu\xi^\nu}$。
:::

曲率从哪里来，证明里看得清楚。黎曼张量说的就是换个次序求导差多少。先往旁边挪一步再往前走，和先往前走再往旁边挪，两者差的正是它。

拿球面核一遍。证明没有用到号差（signature），正定的度规也成立，$\tau$换成路长$w$。二维时${R^\rho{}_{\sigma\mu\nu}=K(\delta^\rho_\mu\,g_{\sigma\nu}-\delta^\rho_\nu\,g_{\sigma\mu})}$，见[二维的黎曼张量](lesson:math.differential-geometry.riemann-curvature#thm-gauss-curvature-match)。$U$是单位长，$\xi$和它垂直，所以

$$
R^\rho{}_{\sigma\mu\nu}\,U^\sigma U^\mu\xi^\nu=K\bigl(U^\rho\,g(U,\xi)-\xi^\rho\,g(U,U)\bigr)=-K\xi^\rho .
$$

正是地面上那两条路的式子，正负号也对。

边界情况：

- $\xi$是对$s$的导数，对它，方程是精确的。拿来算两个真的小球，是把隔开的距离当作$\xi\,\Delta s$，这是近似。隔开的距离要远小于曲率显出变化的距离，相对速度要远小于$c$。
- 相对速度为什么也要小：它就是$\frac{DU}{\dd s}\,\Delta s$。它大了，旁边那条的四维速度就和$U$差得多，不再是挨着的一条。这时丢掉了什么，见第 5 题。
- 只要有一条不是测地线，例如有一个球被绳子牵着，右边就要添上它的四维加速度的变化。

### 潮汐就是曲率

方程里是协变导数。舱里的人用尺量$\xi$，用钟计时，他量到的是什么？

先把舱的轴说清楚。在世界线的一个事件处，取四支互相正交的切向量。${e_0=\frac Uc}$，和自己的内积是$1$。另外三支记作$e_1$、$e_2$、$e_3$，和自己的内积都是负一。

让它们沿世界线平行移动（parallel transport）。内积不变，$U$沿测地线自己也平行，所以一路上它们仍是这个样子。沿途每个事件处取:term[局部惯性系]{id="physics.general-relativity.local-inertial-frame"}（local inertial frame），三支箭此刻都不转。这就是不转动的舱的三根轴。

再说$\xi$。$g(U,\xi)$沿世界线不变，因为它的导数是${g\bigl(U,\frac{DU}{\dd s}\bigr)=\frac12\,\partial_s(c^2)=0}$。所以$\xi$起初和$U$正交，就一直正交，可以写成${\xi=\xi^1e_1+\xi^2e_2+\xi^3e_3}$。这三个数，就是舱里用尺量出的位移。

::anchor{id="thm-tidal-riemann"}
**定理（潮汐就是曲率）**　设小舱沿类时测地线自由下落，$U$是它的四维速度，沿路取一组互相正交、沿路平行的基，${e_0=\frac Uc}$，另外三支$e_i$和自己的内积都是$-1$。$\xi$从小舱的世界线指向相邻的测地线，和$U$正交，$\xi^i$是$\xi$在这组基里的空间分量，黎曼张量的分量也在这组基里取。(1) ${\ddot\xi^i=-c^2R^i{}_{0j0}\,\xi^j}$，点表示对舱里的固有时求导。(2) 设时空是:term[静态]{id="physics.general-relativity.static-spacetime"}（static）的弱场，取静态坐标，${g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu}}$，${g_{00}\approx1+\frac{2\Phi}{c^2}}$，$\Phi$是:term[引力势]{id="physics.general-relativity.gravitational-potential"}，$h_{ij}$和它的头两阶导数都不比$h_{00}$的大出许多，舱的速率${v\ll c}$，$e_i$和坐标轴同向，则${c^2R^i{}_{0j0}\approx\partial_i\partial_j\Phi}$，略去的项约有$\frac{|\nabla\Phi|^2}{c^2}$那么大，还有$|h_{\mu\nu}|$、$\frac{v^2}{c^2}$乘上$\Phi$的二阶导数那么大。

读法：弱场里，牛顿的:term[潮汐张量]{id="physics.general-relativity.tidal-tensor"}，就是时空曲率的六个数。

:::proof
**证明思路**：(1) $e_i$沿路平行，所以求协变导数时，只有$\xi^i$变，${\frac{D^2\xi}{\dd\tau^2}=\ddot\xi^i\,e_i}$。在这组基里，$U$只有${U^0=c}$。代进:term[测地偏离方程]{id="physics.general-relativity.geodesic-deviation-equation"}，${\ddot\xi^i=c^2R^i{}_{00j}\,\xi^j}$。后两个下标对调，变号，就是要证的式子。

(2) 由${\Gamma^i_{00}\approx\frac12\,\partial_ih_{00}=\frac1{c^2}\,\partial_i\Phi}$，再求一次导。完整的推导见第 6 题。
:::

正负号拿球形天体核一遍。竖直方向${\partial_r^2\Phi=-\frac{2GM}{r^3}}$，所以${R^r{}_{0r0}\approx-\frac{2GM}{c^2r^3}}$是负的。相对加速度和隔开的方向相同，两球分开。水平方向的分量是正的，两球靠拢，和前面一致。

把[牛顿极限](lesson:physics.general-relativity.newtonian-limit)那一节的式子接在一起，牛顿引力的三样东西各有了归宿：

| 牛顿的说法 | 时空里是什么 | 自由下落消得掉吗 |
| --- | --- | --- |
| 引力势$\Phi$ | $g_{00}$和$1$的差 | 一点处消得掉 |
| :term[引力场]{id="physics.general-relativity.gravitational-field"}$-\nabla\Phi$ | $\Gamma^i_{00}$ | 一点处消得掉 |
| 潮汐张量$\partial_i\partial_j\Phi$ | $R^i{}_{0j0}$ | 消不掉 |

所以平常说的「重量」，在时空里不是曲率。舱里量得到的:term[潮汐力]{id="physics.general-relativity.tidal-force"}才是。

边界情况：四维时空的黎曼张量，[一点处有二十个独立的数](lesson:math.differential-geometry.riemann-curvature#thm-riemann-count)。同一间舱里，慢慢动的小球只试得出其中六个。其余的，要动得很快的东西，或者另一间飞快掠过的舱，才试得出来。

### 三个对角元之和

:term[潮汐张量]{id="physics.general-relativity.tidal-tensor"}的三个对角元，在球形天体旁边加起来是零。这不是凑巧。

::anchor{id="thm-tidal-trace"}
**定理（潮汐张量的对角元之和）**　设弱的:term[静态]{id="physics.general-relativity.static-spacetime"}:term[引力场]{id="physics.general-relativity.gravitational-field"}满足:term[牛顿极限]{id="physics.general-relativity.newtonian-limit"}（Newtonian limit）的条件，密度$\rho$连续，:term[引力势]{id="physics.general-relativity.gravitational-potential"}$\Phi$有连续的二阶偏导数，$\mathcal E_{ij}$是潮汐张量。则${\mathcal E_{11}+\mathcal E_{22}+\mathcal E_{33}=\nabla^2\Phi=4\pi G\rho}$。再设「潮汐就是曲率」那条定理 (2) 的条件成立，则${c^2\bigl(R^1{}_{010}+R^2{}_{020}+R^3{}_{030}\bigr)\approx4\pi G\rho}$。特别地，真空里三个对角元之和是零。

前一个等号是$\nabla^2$的定义，后一个是[牛顿引力的场方程](lesson:physics.general-relativity.newtonian-limit#thm-poisson-gravity)。含曲率的那条，把曲率的三个分量换成$\mathcal E_{ij}$的，就得到。

读法：真空里，一个方向拉开多少，另外两个方向合起来就压拢多少。有物质的地方，总账才是往里缩。

用一小团飘着的小球来看。它们起初彼此静止，都只受外来的引力。过一小段时间$t$，

$$
\xi^i(t)\approx\xi^i(0)-\tfrac12t^2\,\mathcal E_{ij}\,\xi^j(0) .
$$

$\mathcal E_{ij}$是实对称矩阵（real symmetric matrix），由[谱定理](lesson:math.linear-algebra.spectral-theorem#thm-spectral)（spectral theorem），可以把轴转到使它对角的方向。每条轴上的长度乘上${1-\frac12t^2\mathcal E_{11}}$这样的因子，三个因子相乘，体积$V$就成了

$$
V(t)\approx V(0)\Bigl(1-\tfrac12t^2\,(\mathcal E_{11}+\mathcal E_{22}+\mathcal E_{33})\Bigr) .
$$

所以在起初那一刻，${\frac{\ddot V}V=-4\pi G\rho}$。真空里${\rho=0}$，圆球变成椭球，体积准到$t^2$这一阶不变。再往后，$t^4$那一阶它会缩小一点。

$\rho$是这团小球所在处的密度，不是小球自己的。可以设想它们飘在一片稀薄的:term[尘埃]{id="physics.special-relativity.dust"}（dust）里，尘埃从中间穿过。远处的天体再重，也只改变这团球的形状，改变不了这一刻的$\frac{\ddot V}V$。

三个曲率分量之和有自己的名字和记号。$R^0{}_{000}$是零，添上它，这个和就写作$R_{00}$。它是:term[里奇张量]{id="math.differential-geometry.ricci-tensor"}（Ricci tensor）的一个分量，见[里奇张量与标量曲率](lesson:math.differential-geometry.ricci-curvature#def-ricci-tensor)。

边界情况：

- 和为零，不是说三个数都是零，也不是说那里不弯。球形天体外面就是例子。
- $4\pi G\rho$只在弱场、静态、物质走得慢时成立。一般情形这个和等于什么，见[爱因斯坦场方程](lesson:physics.general-relativity.einstein-field-equations)。

### 有没有真正的引力

[度规与弯曲时空](lesson:physics.general-relativity.spacetime-metric#def-flat-spacetime)规定过什么叫平直，什么叫弯曲，还欠着一个判断的办法。现在有了。

先给弯曲的时空起一个物理上的名字。

::anchor{id="def-true-gravity"}
取一块时空。如果它是弯曲的，也就是其中有一点，附近不论怎样取坐标，都不能使${g_{\mu\nu}=\eta_{\mu\nu}}$在那一小片上处处成立，就说这块时空里有真正的引力。时空的这种弯，叫作:term[时空弯曲]{id="physics.general-relativity.spacetime-curvature"}（spacetime curvature）。

读法：换一套坐标就能整片消掉的，算在坐标头上。怎样换都消不掉的，才算真正的引力。

为什么这样定义：东西有重量，钟快慢不一，都不足以说明有天体在。远离天体的火箭里，这两样都有。那里的时空却是平直的，关掉发动机，跟着飘就全没有了。

::anchor{id="thm-curvature-criterion"}
**定理（时空弯曲的判据）**　一块时空是平直的，当且仅当它的黎曼曲率张量处处是零。所以这块时空里有真正的引力，当且仅当黎曼张量在其中某个事件处不是零。这时那里至少有一个分量不是零，不论用哪套坐标。

前半句就是[平坦的判据](lesson:math.differential-geometry.riemann-curvature#thm-flat)，那里不要求度规正定。后半句是因为张量在一套坐标里全是零，在每套坐标里就都是零。

读法：不用去试一套又一套坐标。随便拿一套，算出黎曼张量，看它是不是零。

用它看三个例子。

- [转台](lesson:physics.general-relativity.spacetime-metric)的:term[度规]{id="physics.general-relativity.spacetime-metric"}有交叉项，$\Gamma$也不全是零。它是从惯性系换来的，黎曼张量在惯性系里是零，在转台的坐标里也就是零。
- 加速的火箭，度规里只有$(ct,x)$那一块不是常数。把$x$从另一处量起，时间换个单位，那一块就是${x^2\,\dd t^2-\dd x^2}$。[黎曼曲率张量](lesson:math.differential-geometry.riemann-curvature#thm-flat)那一节算过，它的黎曼张量处处是零。
- 地球旁边，${c^2R^r{}_{0r0}\approx-\frac{2GM}{r^3}}$，不是零。怎样换坐标都没有用，那里有真正的引力。

舱里的人也有了办法。舱自由下落，三根轴不转，舱里两个只受外来引力的小球起初相对静止。只要量出它们有相对加速度，黎曼张量在那里就不是零。

GOCE 正是这样做的，它量的是时空弯曲的几个分量，见例 1。

再看一个事件处，能消到哪一阶。度规的值可以化成$\eta_{\mu\nu}$，一阶导数可以全消掉，这在哪里都办得到。二阶导数能不能也全消掉，[恰好看那一点的黎曼张量是不是零](lesson:math.differential-geometry.riemann-curvature#thm-second-derivatives)。:term[爱因斯坦等效原理]{id="physics.general-relativity.einstein-equivalence-principle"}（Einstein equivalence principle）只管得到一阶，道理就在这里。

边界情况：

- 这个说法是对一块时空说的，不是对某个物体、某只钟说的。在地底挖一个洞，洞里有没有真正的引力，见第 8 题。
- 只在一个事件处黎曼张量是零，不能说附近平直。

### 局部惯性系有多大

:term[局部惯性系]{id="physics.general-relativity.local-inertial-frame"}的定义说「足够小的范围、足够短的时间」。多小、多短才算足够？

在舱心处取局部惯性系的坐标，黎曼张量在那里的分量，大小写成$\frac1{L^2}$。$L$是一个长度，可以叫作时空的曲率半径，弯得越厉害它越短。

:term[度规]{id="physics.general-relativity.spacetime-metric"}在舱心等于$\eta_{\mu\nu}$，一阶导数是零。挑得合适时，二阶导数和黎曼张量同量级。所以离舱心$\ell$处，度规和$\eta_{\mu\nu}$的差，至多和$\bigl(\frac\ell L\bigr)^2$同量级。这里设曲率在舱的范围里变化不大。

时间也有限制。由${\ddot\xi^i=-c^2R^i{}_{0j0}\,\xi^j}$，过了时间$T$，两球距离的相对变化约和$\bigl(\frac{cT}L\bigr)^2$同量级。

所以两样都要小：舱的尺寸远小于$L$，$cT$也远小于$L$。仪器能分辨一万亿分之一，$\ell$和$cT$就要小到$L$的百万分之一以下。

$cT$比舱的尺寸大得多，先超过限度的多半是时间。地面附近，舱自由下落$1$秒，上下两球的距离就变了约百万分之一点五。舱宽几米带来的偏差，和这相比小得不值一提。

[牛顿极限](lesson:physics.general-relativity.newtonian-limit)那一节算出过一道弧，半径约$1$光年（light-year）。那个半径不是这里的$L$。那道弧是用地面的坐标画的，换到自由下落的舱里，它就成了直线。

$L$由黎曼张量定，换到哪里都消不掉。地面附近的$L$，比那道弧的半径短得多。它有多长，见第 4 题。

## 几何图像

![左右两幅图。左图标着「地面上：两人都朝正北直走」：一个球，赤道画成前面的半个椭圆，两条强调色的经线从赤道上的两个圆点出发，往上越靠越近，在北极的圆点处碰头。两条经线之间有两段虚线，下面一段标着「赤道，相隔 1」，上面一段在北纬 45 度，标着「相隔 0.71」。右图标着「自由下落的舱里：一圈小球」：左边十二个圆点排成一个圆，标着「起初」；右边十二个强调色的圆点排成竖着的椭圆，标着「过一会儿」，椭圆后面有原来那个圆的虚线，上方标着「伸长 2 份」，里面标着「压扁 1 份」。两者之间有一个朝下的箭头，标着「往地心」。](converge.svg)

左图的两条路，起初平行，谁也没有拐弯，却在北极碰头。上面那段虚线在北纬$45^\circ$，沿纬线量，已经比赤道上的短了三成。

右图是跟着舱落的一圈小球，在过地心的竖直平面里。上下伸长的，是左右压扁的两倍。

图里看不见的第三个方向也压扁 1 份。变形很小时，三个方向合起来，体积不变。图上的变形夸大了很多倍。

![一个圆标着「地球」，圆周上每隔 30 度有一支强调色的箭头，一共十二支。最右和最左的两支最长，都背离圆心，分别标着「近的一面：往外拉，2 份」和「远的一面：往外拉，2 份」。最上和最下的两支朝着圆心，长度只有它们的一半，标着「两侧：往里压，1 份」。中间的几支斜着，从两侧偏向左右。一个横着的虚线椭圆围着圆，标着「虚线：水面（起伏夸大了很多）」。图的右边有一支朝右的箭头，标着「往月亮」。](sea-tide.svg)

月亮的:term[潮汐力]{id="physics.general-relativity.tidal-force"}在地球表面各处是什么样子。箭头的长短照同一比例画，都是相对地心的加速度。左右两面几乎一样，所以水朝两头都鼓。数在例 2 里算。

## 例题

### 例 1　GOCE 怎样在失重时量引力

GOCE 的舱里有三对加速度计（accelerometer），每对相隔约半米，三对互相垂直。每只里面有一小块金属，不碰四壁，由电场的力托在正中。

(1) 卫星离地面$255$千米，地球当作球，半径取$6371$千米，${GM=3.986\times10^{14}\,\mathrm{m^3/s^2}}$。竖直方向的$\mathcal E_{33}$是多少？上下相隔$0.500$米的两小块金属，要是都放开，相对加速度多大？

(2) 设脚下多出一片山，长、宽各$100$千米，平均高$2$千米。岩石的密度是$2670\,\mathrm{kg/m^3}$，$G$取$6.674\times10^{-11}\,\mathrm{N\,m^2/kg^2}$。山使$\mathcal E_{33}$变多少？仪器看得出来吗？

**为什么想到这么做**：每一小块单独看，什么也量不出，因为它跟着舱一起落。两小块之差却落不掉。电场要多用一点力，才能不让它们分开，这点力就是读数。

:term[引力势]{id="physics.general-relativity.gravitational-potential"}可以相加，所以山的一份单独算，再添上去。

**推导**：(1) ${r=6.626\times10^6}$米，

$$
\frac{GM}{r^3}\approx1.370\times10^{-6}\,\mathrm{s^{-2}},\qquad
\mathcal E_{33}=-\frac{2GM}{r^3}\approx-2.74\times10^{-6}\,\mathrm{s^{-2}} .
$$

相对加速度是${2.74\times10^{-6}\times0.500\approx1.37\times10^{-6}\,\mathrm{m/s^2}}$，不到地面重力的千万分之二。

真的仪器还要多做一步。GOCE 总有一面朝着地球，每绕一圈自己转一周，不是不转动的舱。读数里混进了离心力，它的梯度$\Omega^2$恰好也是$1.37\times10^{-6}\,\mathrm{s^{-2}}$。所以要把转动另外量准，再扣掉。

(2) 山的质量是

$$
m=(10^5)^2\times2\times10^3\times2670\,\mathrm{kg}\approx5.34\times10^{16}\,\mathrm{kg} .
$$

先把它当作脚下$255$千米处的一个质点：

$$
\frac{2Gm}{(2.55\times10^5)^3}\approx4\times10^{-10}\,\mathrm{s^{-2}} .
$$

山有$100$千米宽，不是一个点。切成小块再加起来，得数小一些，仍约是$4\times10^{-10}\,\mathrm{s^{-2}}$。山也在正下方，它的一份和地球的同号，所以$\mathcal E_{33}$更负了一点。

这点变化是总数的万分之一点五左右。仪器分得清$10^{-11}$到$10^{-12}\,\mathrm{s^{-2}}$的差别（暂找不到来源），所以看得出来。

真的山，信号要弱一些。大山底下常有较轻的岩石，替它抵掉一部分。

卫星自己落得再干净，也只抹掉:term[引力场]{id="physics.general-relativity.gravitational-field"}在舱心的那一个值。引力场在半米之内的变化还在。把这份变化沿着轨道一处一处记下来，地下的疏密就看出了个大概。它量的不是重量，是时空弯了多少。

### 例 2　月亮和太阳，谁管潮汐

太阳对地球的引力比月亮的强得多，可是涨潮的时刻跟着月亮走。

| | 月亮 | 太阳 |
| --- | --- | --- |
| $GM$（$\mathrm{m^3/s^2}$） | $4.903\times10^{12}$ | $1.327\times10^{20}$ |
| 到地球的距离$d$（米） | $3.844\times10^8$ | $1.496\times10^{11}$ |

(1) 求它们各给地球多大的加速度，各在地面上造成多大的潮汐加速度。

(2) 设海水盖满整个地球，总来得及流到平衡。由月亮引起的水面，最高处和最低处差多少？太阳呢？地球半径$R$取$6371$千米，地面的重力加速度取$9.8\,\mathrm{m/s^2}$。

**为什么想到这么做**：地球连同海水，都在朝月亮自由下落。这份公共的加速度，海水觉察不到。水觉察得到的，是各处和地心的差，也就是:term[潮汐张量]{id="physics.general-relativity.tidal-tensor"}乘上$R$。水流平以后，水面上各处的势相等，否则水还会往低处流。

**推导**：(1) 加速度是$\frac{GM}{d^2}$。潮汐加速度，在正对着和正背着的两面最大，是$\frac{2GM}{d^3}R$，往外。在侧面是它的一半，往里。

| | 月亮 | 太阳 | 太阳和月亮之比 |
| --- | --- | --- | --- |
| 给地球的加速度（$\mathrm{m/s^2}$） | $3.32\times10^{-5}$ | $5.93\times10^{-3}$ | 约$180$ |
| 潮汐加速度，最大处（$\mathrm{m/s^2}$） | $1.10\times10^{-6}$ | $0.505\times10^{-6}$ | 约$0.46$ |

太阳的引力强，可是它远。引力照距离的平方减弱，潮汐照距离的三次方减弱，月亮反而占了上风，约是太阳的$2.2$倍。

(2) 记${k=\frac{GM}{d^3}}$，沿月亮的方向取第三根轴。潮汐加速度$-\mathcal E_{ij}\xi^j$是一个势的负梯度，这个势是

$$
\tfrac12\,\mathcal E_{ij}\,\xi^i\xi^j=\tfrac12k\bigl[(\xi^1)^2+(\xi^2)^2-2(\xi^3)^2\bigr] .
$$

在地面上，正对着月亮处它是$-kR^2$，侧面是$\frac12kR^2$，相差$\frac32kR^2$。水面高出$\Delta h$，每千克水的重力势能多出$9.8\,\Delta h$，两者相等：

$$
\Delta h=\frac{3GMR^2}{2\times9.8\,d^3} .
$$

月亮给$0.54$米，太阳给$0.25$米。

地球在自转，赤道上的一处一天里依次经过高处和低处。初一和十五，太阳、月亮、地球近似在一条线上。潮汐朝两头鼓，所以月亮在太阳的同侧、对侧都一样。两份相加，一天里约差$0.78$米，这是大潮。

初七、八前后，两者成直角，一份的高处落在另一份的低处。两份相减，约差$0.29$米，这是小潮。这里把月亮、太阳都当作在赤道的上空。

真的海岸上，潮差可以是几厘米，也可以是十几米。海水来不及跟上，又要绕过大陆，在海湾里来回晃。地球自己的变形、水的引力，这里也没有算。这个模型管得住的是大小的量级和月相的规律。

还有一件凑巧的事。${\frac{GM}{d^3}}$正比于天体的密度乘上它看上去的宽度的三次方。太阳和月亮在天上看着差不多大，所以它们的潮汐之比，差不多就是密度之比。月亮赢，是因为它是石头，太阳是气体。

## 常见误区

- 「潮汐是月亮把海水往上吸起来的。」正对着月亮处，往上的只有$1.1\times10^{-6}\,\mathrm{m/s^2}$，是重力的千万分之一，提不起水来。背着月亮的一面，水也鼓起来，那里离月亮更远。起作用的主要是斜着的那些箭头，它们沿着海面把水推向两头。
- 「舱里的小球自己散开了，所以时空是弯的。」先要问舱转不转。远离天体的地方，舱要是在转，随舱转的小球一松手就往外飘，时空却是平直的。讲解里的定理用的是不转动的轴，GOCE 要扣掉离心力，也是为了这个。
- 「两个小球靠拢，是因为它们互相吸引。」两个$1$千克的小球，水平相隔$1$米，彼此的引力使它们以约$1.3\times10^{-10}\,\mathrm{m/s^2}$靠拢。地球的:term[潮汐力]{id="physics.general-relativity.tidal-force"}在地面附近给的是$1.5\times10^{-6}\,\mathrm{m/s^2}$，是它的一万多倍。把球换成轻得多的，前一份更小，后一份不变。
