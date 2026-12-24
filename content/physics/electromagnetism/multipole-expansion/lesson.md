---
id: physics.electromagnetism.multipole-expansion
title: |
  多极展开
goal: |
  会把远处的电势按单极、偶极、四极展开，并求出各阶的系数。
prerequisites: [physics.electromagnetism.electric-dipole, math.pde.legendre-polynomials]
minutes: 38
summary: |
  远处的电势按$\frac1r$的幂展开，系数依次是总电荷、偶极矩、四极矩。
status: reviewed
---

## 这一节要回答的问题

国际空间站里，宇航员呼出的二氧化碳要不断清掉。舱里的空气流过一种多孔的矿物，叫沸石（zeolite）。二氧化碳留在孔里，氮气几乎都放了过去。

这两种分子都不带:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）。它们又都左右对称，:term[电偶极矩]{id="physics.electromagnetism.dipole-moment"}（electric dipole moment）也都是零。沸石凭什么分得出来？

[电偶极子](lesson:physics.electromagnetism.electric-dipole)第 8 题里的$+q$、$-2q$、$+q$也是这样，两个量都是零，远处却还有:term[电势]{id="physics.electromagnetism.electric-potential"}（electric potential）。把远处的电势按$\frac1r$、$\frac{1}{r^2}$、$\frac{1}{r^3}$一项一项展开，每一项由电荷分布的什么性质决定？

## 讲解

### 两点距离的倒数怎样展开

:term[电荷]{id="physics.electromagnetism.electric-charge"}在$\vb r'$处，场点在$\vb r$处，:term[电势]{id="physics.electromagnetism.electric-potential"}里的关键是$\frac{1}{|\vb r-\vb r'|}$。记$\gamma$为$\vb r$和$\vb r'$的夹角。

把$\vb r'$固定，取$z$轴沿$\vb r'$。作为$\vb r$的函数，它就是$\vb r'$处一个:term[点电荷]{id="physics.electromagnetism.point-charge"}（point charge）的电势，只差一个系数。所以它绕$z$轴对称，在${\vb r\ne\vb r'}$处满足:term[拉普拉斯方程]{id="physics.electromagnetism.laplace-equation"}（Laplace's equation）。

::anchor{id="thm-generating"}
定理（距离倒数的展开）：${r>r'}$时，${\frac{1}{|\vb r-\vb r'|}=\sum_{l=0}^\infty\frac{r'^l}{r^{l+1}}P_l(\cos\gamma)}$，$\gamma$是$\vb r$和$\vb r'$的夹角，$P_l$是勒让德多项式（Legendre polynomials）。

:::proof
**证明思路**：在${r>r'}$的区域里，它在无穷远处趋于零。按[轴对称的拉普拉斯方程的解](lesson:math.pde.legendre-polynomials#thm-axisymmetric)，它只能是

$$
\sum_{l=0}^\infty\frac{B_l}{r^{l+1}}P_l(\cos\gamma) .
$$

系数在$z$轴上定。那里${\gamma=0}$，${P_l(1)=1}$，它等于

$$
\frac{1}{r-r'}=\frac1r\cdot\frac{1}{1-r'/r}=\sum_{l=0}^\infty\frac{r'^l}{r^{l+1}} ,
$$

所以${B_l=r'^l}$。系数和$\gamma$无关，在轴上定了，对别的方向也成立。
:::

读法：第一项$\frac1r$，是把电荷当作放在原点。后面的各项逐级修正，每一级多一个小因子$\frac{r'}r$。

### 多极展开

连续分布的:term[电荷]{id="physics.electromagnetism.electric-charge"}，取无穷远处为零点，:term[电势]{id="physics.electromagnetism.electric-potential"}是

$$
\varphi(\vb r)=\frac{1}{4\pi\varepsilon_0}\int\frac{\rho(\vb r')}{|\vb r-\vb r'|}\,\dd V' .
$$

设电荷都在离原点$a$以内，场点在${r>a}$处。把上面的展开代进去，逐项积分。第$l$项随$r$按$\frac1{r^{l+1}}$衰减。它的系数只和电荷分布、场点的方向有关，和距离无关。

::anchor{id="thm-multipole"}
定理（:term[多极展开]{id="physics.electromagnetism.multipole-expansion"}，multipole expansion）：真空里，电荷都在离原点$a$以内，取无穷远处电势为零。${r>a}$处的电势是${\varphi(\vb r)=\frac{1}{4\pi\varepsilon_0}\sum_{l=0}^\infty\frac{1}{r^{l+1}}\int r'^lP_l(\cos\gamma)\rho(\vb r')\,\dd V'}$，$\gamma$是$\vb r$和$\vb r'$的夹角。${l=0}$、$1$、$2$的项分别叫作单极项（monopole term）、偶极项（dipole term）、四极项（quadrupole term）。

:::proof
**证明思路**：把距离倒数的展开代进积分，交换求和与积分的次序。${r>a\ge r'}$，而$P_l(\cos\gamma)$的绝对值不超过 1（这里不证），所以各项不超过$\bigl(\frac ar\bigr)^l$的常数倍。它们的和收敛，对每个$\vb r'$收敛得一样快，次序就可以交换。
:::

读法：离得越远，后面的项越不要紧。远处的电势，主要看第一个不为零的那一项。

前两项正是已经认识的。

- ${l=0}$时${P_0=1}$，积分是总电荷$Q$。单极项是$\frac{1}{4\pi\varepsilon_0}\frac Qr$。
- ${l=1}$时${r'P_1(\cos\gamma)=\uv r\cdot\vb r'}$，积分是$\uv r\cdot\vb p$。这里${\vb p=\int\vb r'\rho\,\dd V'}$就是:term[电偶极矩]{id="physics.electromagnetism.dipole-moment"}。偶极项是$\frac{1}{4\pi\varepsilon_0}\frac{\vb p\cdot\uv r}{r^2}$。

### 电四极矩

${l=2}$时，被积函数里的

$$
r'^2P_2(\cos\gamma)=\frac{3(\uv r\cdot\vb r')^2-r'^2}{2} .
$$

把${\uv r\cdot\vb r'=\sum_i\hat r_ix_i'}$代进去展开。积分就拆成一组只和:term[电荷]{id="physics.electromagnetism.electric-charge"}分布有关的数，乘以$\uv r$的分量。

::anchor{id="def-quadrupole"}
电荷分布的:term[电四极矩]{id="physics.electromagnetism.quadrupole-moment"}（electric quadrupole moment）是一组数${Q_{ij}=\int\bigl(3x_i'x_j'-r'^2\delta_{ij}\bigr)\rho(\vb r')\,\dd V'}$，$i$、$j$各取$x$、$y$、$z$，${i=j}$时${\delta_{ij}=1}$，否则为 0。四极项是${\frac{1}{4\pi\varepsilon_0}\frac{1}{2r^3}\sum_{i,j}Q_{ij}\hat r_i\hat r_j}$。

读法：$Q_{zz}$比的是电荷沿$z$轴伸得远，还是朝四周铺得开。正电荷沿$z$轴拉长，$Q_{zz}$是正的。正电荷在$xy$平面上铺开，$Q_{zz}$是负的。

为什么这样定义：三种量各管一件事。

- 总电荷说的是电荷一共有多少。
- 总电荷为零时，:term[电偶极矩]{id="physics.electromagnetism.dipole-moment"}说的是正负电荷的「中心」错开多少。
- 电四极矩说的是电荷沿各个方向拉长或压扁了多少。远处:term[电势]{id="physics.electromagnetism.electric-potential"}里$\frac{1}{r^3}$的那一项，全由它决定。

它写出来有九个数，独立的只有五个。一来${Q_{ij}=Q_{ji}}$，九个里只有六个不同。二来对角的三个加起来是零：

$$
Q_{xx}+Q_{yy}+Q_{zz}=\int(3r'^2-3r'^2)\rho\,\dd V'=0 .
$$

边界情况：分布绕$z$轴对称时，${Q_{xx}=Q_{yy}=-\frac12Q_{zz}}$，其余为零。这时只要一个数$Q_{zz}$，四极项化成

$$
\frac{1}{4\pi\varepsilon_0}\frac{Q_{zz}P_2(\cos\theta)}{2r^3} ,
$$

$\theta$是场点的方向和$z$轴的夹角。

和电偶极矩一样，电四极矩一般和原点的选取有关，说它是多少，要说明对哪一点算。什么时候和原点无关，见第 5 题。

### 沸石怎样认出二氧化碳

回到开头的问题。二氧化碳分子是一条直线，碳在中间，两头是氧。氧略带负电，碳略带正电，就像$-q$、$+2q$、$-q$。

所以它的:term[电四极矩]{id="physics.electromagnetism.quadrupole-moment"}不是零。以碳原子为原点、分子轴为$z$轴，$Q_{zz}$约是$-2.9\times10^{-39}\,\mathrm{C\,m^2}$。氮分子也有，只有它的三分之一左右。

沸石的孔壁上有正离子。分子的一头朝着正离子，离子就在分子轴上，那里${P_2=1}$。离子带:term[电荷]{id="physics.electromagnetism.electric-charge"}$e$，它在分子的:term[电势]{id="physics.electromagnetism.electric-potential"}里的:term[电势能]{id="physics.electromagnetism.potential-energy"}（electric potential energy）是

$$
U=\frac{e}{4\pi\varepsilon_0}\frac{Q_{zz}}{2r^3} .
$$

离子到分子中心约$0.35\,\mathrm{nm}$。代进去，二氧化碳约$-0.30$:term[电子伏特]{id="physics.electromagnetism.electron-volt"}（electron volt，eV），氮约$-0.10\,\mathrm{eV}$。两个都是负的，都是吸引。

室温下热运动的能量约$0.026\,\mathrm{eV}$。二氧化碳被吸住的能量是它的十来倍，氮只有四倍上下。拆开所需的能量每多一点，留在孔里的机会就大得多，所以二氧化碳留下，氮气大多走掉。

这是估算。$0.35\,\mathrm{nm}$和分子的大小差不多，展开式只取一项并不准。离子还会把分子里的电荷拉开一点，这一份吸引也没有算。

可是道理不变。不带电、又没有:term[电偶极矩]{id="physics.electromagnetism.dipole-moment"}的分子，远处仍可以有电势。电四极矩不一样大，就分得开。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 4], y: [0, 3] }
functions:
  - expr: "1/abs(x - 1)"
    label: |
      精确的电势
  - expr: "sum(k, 0, N, 1/x^(k + 1))"
    label: |
      展开到第$N$项
sliders:
  - name: N
    min: 0
    max: 6
    step: 1
    default: 1
    label: |
      展开到$l=N$
:::

:term[点电荷]{id="physics.electromagnetism.point-charge"}$q$放在$z$轴上${z=a}$处。动画画的是它在$z$轴正方向上产生的:term[电势]{id="physics.electromagnetism.electric-potential"}。横轴是场点的$z$坐标，以$a$为单位，图上写作 x。纵轴（图上写作 y）以$\frac{1}{4\pi\varepsilon_0}\frac qa$为单位。

相对原点，这个:term[电荷]{id="physics.electromagnetism.electric-charge"}的各阶项都不为零。展开式在轴上就是$\sum_l\frac{a^l}{z^{l+1}}$乘一个系数。

横坐标大于 1 时，项数越多，越接近精确值。离得越远，前一两项就越够用。横坐标小于 1 时，场点比电荷离原点还近。这时每一项都比前一项大，项数多了以后，越加偏得越远，展开不能用。

## 例题

### 例 1　直线四极子（linear quadrupole）

$z$轴上放三个:term[点电荷]{id="physics.electromagnetism.point-charge"}。两个$+q$在${z=\pm d}$处，一个$-2q$在原点。求它的总:term[电荷]{id="physics.electromagnetism.electric-charge"}、:term[电偶极矩]{id="physics.electromagnetism.dipole-moment"}、:term[电四极矩]{id="physics.electromagnetism.quadrupole-moment"}，和远处的:term[电势]{id="physics.electromagnetism.electric-potential"}。

**为什么想到这么做**：先看总电荷和电偶极矩。要是都为零，远处就由四极项决定。分布绕$z$轴对称，只要算$Q_{zz}$。

**推导**：总电荷是${q-2q+q=0}$，电偶极矩是${qd\uv z+\vb 0-qd\uv z=\vb 0}$。点电荷的积分换成求和，中间的电荷在原点，没有贡献：

$$
Q_{zz}=\sum_kq_k\bigl(3z_k^2-r_k^2\bigr)=q\cdot2d^2+q\cdot2d^2=4qd^2 .
$$

所以远处的电势是

$$
\varphi\approx\frac{1}{4\pi\varepsilon_0}\frac{4qd^2}{2r^3}P_2(\cos\theta)=\frac{1}{4\pi\varepsilon_0}\frac{qd^2(3\cos^2\theta-1)}{r^3} .
$$

在轴上是$\frac{1}{4\pi\varepsilon_0}\frac{2qd^2}{r^3}$，和[电偶极子](lesson:physics.electromagnetism.electric-dipole)第 8 题直接算的一样。

两头的方向上电势是正的，像正电荷。侧面${\theta=90^\circ}$的方向上是负的，像负电荷。哪一种电荷伸得靠近你，你就先感到哪一种。距离加倍，电势只剩八分之一。

### 例 2　均匀带电的细圆环

半径为$R$的细圆环均匀带电$Q$，圆心在原点，环在$xy$平面上。求远处的:term[电势]{id="physics.electromagnetism.electric-potential"}，展开到四极项。

**为什么想到这么做**：圆环绕$z$轴对称，单极项、偶极项、四极项各只要一个数。轴上的电势可以精确算出，正好拿来核对。

**推导**：单极项是$\frac{1}{4\pi\varepsilon_0}\frac Qr$。环关于原点对称，所以${\vb p=\vb 0}$。环上每一点都有${z'=0}$、${r'=R}$，所以

$$
Q_{zz}=\int(0-R^2)\,\dd q=-QR^2 .
$$

展开到四极项，就是

$$
\varphi\approx\frac{1}{4\pi\varepsilon_0}\Bigl[\frac Qr-\frac{QR^2}{2r^3}P_2(\cos\theta)\Bigr] .
$$

在轴上核对。环上每一点到${(0,0,z)}$的距离都是$\sqrt{z^2+R^2}$，${z>R}$时精确的电势是

$$
\frac{1}{4\pi\varepsilon_0}\frac{Q}{\sqrt{z^2+R^2}}=\frac{1}{4\pi\varepsilon_0}\frac Qz\Bigl(1-\frac{R^2}{2z^2}+\cdots\Bigr) ,
$$

前两项正好对上。

离环心十个半径远时，四极项在轴上只有单极项的二百分之一。站得这样远，几乎分不出它是一个环，还是一个:term[点电荷]{id="physics.electromagnetism.point-charge"}。

## 常见误区

- 「总:term[电荷]{id="physics.electromagnetism.electric-charge"}为零，远处就没有:term[电势]{id="physics.electromagnetism.electric-potential"}。」一般还有偶极项、四极项等等，只是衰减得更快。
- 「一个电荷分布的:term[电四极矩]{id="physics.electromagnetism.quadrupole-moment"}就是一组定死的数。」它一般随原点变，要说明是对哪个点算的（第 5 题）。
- 「:term[多极展开]{id="physics.electromagnetism.multipole-expansion"}在哪里都能用。」它要求场点比所有电荷都离原点远。不满足时，级数一般不收敛（几何图像）。
- 「四极项只由电荷离原点的距离决定。」它还和电荷在哪个方向上有关。同样是正电荷，同样的距离，放在轴的两头，$Q_{zz}$是正的。铺在赤道上，$Q_{zz}$是负的（例 1 和例 2）。
