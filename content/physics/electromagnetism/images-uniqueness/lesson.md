---
id: physics.electromagnetism.images-uniqueness
title: |
  唯一性定理与镜像法
goal: |
  会用唯一性定理论证一个解就是要找的解，并用镜像法求点电荷在接地导体平面附近的电势。
prerequisites: [physics.electromagnetism.poisson-equation, math.pde.laplace-equation]
minutes: 50
summary: |
  边界条件定了，解就唯一；用镜像电荷凑出满足边界条件的解。
status: reviewed
---

## 这一节要回答的问题

给暖气片、车轮毂上漆，常用静电喷粉（electrostatic powder coating）：让干的漆粉带上:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge），喷向接地的金属件。金属件原来不带电，漆粉却牢牢贴上去，朝下的那一面也不掉，一直等到送进炉子里烤化。

是什么把漆粉拉住的？拉力有多大？

金属是:term[导体]{id="physics.electromagnetism.conductor"}（conductor），上面会出现:term[感应电荷]{id="physics.electromagnetism.induced-charge"}（induced charge）。可是它怎样分布，事先不知道，:term[库仑定律]{id="physics.electromagnetism.coulomb-law"}（Coulomb's law）没法直接用。能不能先猜一个满足所有条件的:term[电势]{id="physics.electromagnetism.electric-potential"}（electric potential），再证明它就是要找的那一个？

## 讲解

### 唯一性定理

一个静电问题通常这样给出。在某个区域$V$里，:term[电荷]{id="physics.electromagnetism.electric-charge"}怎样分布是知道的。在$V$的边界上，:term[电势]{id="physics.electromagnetism.electric-potential"}是知道的，例如边界是接地的:term[导体]{id="physics.electromagnetism.conductor"}，电势为零。

要求的是$V$里的电势，它满足:term[泊松方程]{id="physics.electromagnetism.poisson-equation"}（Poisson's equation）${\nabla^2\varphi=-\frac{\rho}{\varepsilon_0}}$。

::anchor{id="thm-uniqueness"}
定理（:term[唯一性定理]{id="physics.electromagnetism.uniqueness-theorem"}，uniqueness theorem）：区域$V$里的电荷分布已知，$V$的边界上各点的电势也已知，电势一直到边界都连续。区域伸到无穷远时，还要求电势在无穷远处趋于零。那么$V$里满足泊松方程的电势只有一个。

:::proof
**证明思路**：设$\varphi_1$、$\varphi_2$都满足要求，看它们的差${\varphi_3=\varphi_1-\varphi_2}$。两者的电荷分布一样，所以$\varphi_3$在$V$里满足:term[拉普拉斯方程]{id="physics.electromagnetism.laplace-equation"}（Laplace's equation）。它在边界上为零。区域伸到无穷远时，它在无穷远处也趋于零。

假如$\varphi_3$在$V$里某处大于零，它就会在$V$内部的某一点取到最大值。按[平均值性质](lesson:physics.electromagnetism.poisson-equation#thm-mean-value)（mean value property），没有电荷的地方不会有极大值点，除非它在那一点附近处处相等。

附近的点既然也都取到最大值，对它们又可以用同一条。这样一圈一圈推到边界或者无穷远处，$\varphi_3$都等于这个正数。可它在那里是零，矛盾。

小于零的情形同理。所以$\varphi_3$处处为零，两个解是同一个。数学上的说法见[拉普拉斯方程与调和函数](lesson:math.pde.laplace-equation)。
:::

读法：里面的电荷和边界上的电势一定下来，里面的电势就没有别的可能了。

所以解静电问题可以「猜」。不管用什么办法，只要找到一个电势，它在区域里满足泊松方程，在边界上取给定的值，它就是唯一的答案。

区域外面有导体，却不知道导体的电势，只知道各自带多少电荷，这时也有类似的结论。

::anchor{id="thm-uniqueness-conductors"}
定理（给定导体电荷时的唯一性）：几个大小有限的导体处在:term[静电平衡]{id="physics.electromagnetism.electrostatic-equilibrium"}（electrostatic equilibrium），各自的总电荷已知。导体以外的电荷都在有限的范围里，分布也已知。无穷远处电势为零。那么导体以外的:term[电场]{id="physics.electromagnetism.electric-field"}（electric field）只有一个。

:::proof
**证明思路**：设两个解的电势之差是$\varphi_3$，电场之差是${\vb E_3=-\nabla\varphi_3}$。导体以外没有多出来的电荷，${\divg\vb E_3=0}$。在第$k$个导体上，$\varphi_3$是常数$c_k$，它对应的总电荷是零。于是

$$
\divg(\varphi_3\vb E_3)=\varphi_3\divg\vb E_3+\vb E_3\cdot\nabla\varphi_3=-E_3^2 .
$$

对导体以外的空间积分，用散度定理（divergence theorem）把左边化成面积分。

- 第$k$个导体的表面上，积分是$c_k$乘以穿过这个表面的:term[电通量]{id="physics.electromagnetism.electric-flux"}（electric flux），差一个符号。电通量等于总电荷除以$\varepsilon_0$，所以是零。
- 很远的球面上，$\varphi_3\vb E_3$至少按$\frac{1}{r^3}$减小，面积只按$r^2$增大，积分趋于零。

所以${\int E_3^2\,\dd V=0}$，$\vb E_3$处处为零。
:::

读法：每个导体上有多少电荷一定下来，电荷怎样排开、周围的电场什么样，也就定了。

[电容器](lesson:physics.electromagnetism.capacitors)和[导体与静电平衡](lesson:physics.electromagnetism.conductors)里都用到过这个说法，根据就在这里。

### 镜像法

先看最简单的情形。接地的无穷大:term[导体]{id="physics.electromagnetism.conductor"}平面是${z=0}$，它上方$d$处有一个:term[点电荷]{id="physics.electromagnetism.point-charge"}（point charge）$q$。要求的是平面以上的:term[电势]{id="physics.electromagnetism.electric-potential"}。

试着把导体拿走，换成一个$-q$，放在平面下方$d$处。逐条核对：

- 平面上任一点到$q$和$-q$一样远。两者的电势大小相等、符号相反，加起来处处是零。
- 无穷远处的电势也是零。
- $-q$在平面以下，平面以上的:term[电荷]{id="physics.electromagnetism.electric-charge"}还是原来那些。

条件全满足了。按:term[唯一性定理]{id="physics.electromagnetism.uniqueness-theorem"}，平面以上的电势就是$q$和$-q$的电势之和。

::anchor{id="def-method-of-images"}
在求解区域以外放上一些假想的电荷，让它们和区域里的电荷一起，在边界上满足给定的条件。这些假想的电荷叫作:term[镜像电荷]{id="physics.electromagnetism.image-charge"}（image charge），用它们求区域里的电势的办法，叫作:term[镜像法]{id="physics.electromagnetism.method-of-images"}（method of images）。

读法：把难办的边界换成几个想象中的电荷，只要在求解的那一片里看不出差别就行。

为什么这样定义：满足条件的解只有一个，凑出来了就是答案。镜像电荷代替的是导体上真实的:term[感应电荷]{id="physics.electromagnetism.induced-charge"}。在求解区域里，两者产生的:term[电场]{id="physics.electromagnetism.electric-field"}一模一样。

边界情况：这种代替只在求解区域里管用。出了区域，例如到了平面下方，就不能再用镜像电荷算电场（第 7 题）。

这个办法是威廉·汤姆孙（William Thomson，后来的开尔文勋爵）在 1848 年发表的。

::anchor{id="thm-plane-image"}
定理（接地导体平面前的点电荷）：接地的无穷大导体平面是${z=0}$，点电荷$q$在它上方$d$处，平面以上没有别的电荷。平面以上的电势是${\varphi=\frac{q}{4\pi\varepsilon_0}\Bigl(\frac{1}{|\vb r-d\uv z|}-\frac{1}{|\vb r+d\uv z|}\Bigr)}$。平面上离垂足$s$处的感应电荷面密度是${\sigma=-\frac{qd}{2\pi(s^2+d^2)^{3/2}}}$，总共是$-q$。$q$受到平面的吸引力，大小是$\frac{1}{4\pi\varepsilon_0}\frac{q^2}{(2d)^2}$。

:::proof
**证明思路**：电势已经由上面的核对给出。

紧贴平面上方，电场垂直于平面。$q$和$-q$各出一半，合起来是

$$
E_z=-\frac{1}{4\pi\varepsilon_0}\frac{2qd}{(s^2+d^2)^{3/2}} .
$$

导体表面的:term[面电荷密度]{id="physics.electromagnetism.charge-density"}（surface charge density）是$\varepsilon_0E_z$，就是定理里的$\sigma$。对整个平面积分，${\int_0^\infty\sigma\cdot2\pi s\,\dd s=-q}$。

$q$受的力由平面上的感应电荷产生。在平面以上，它们的电场和$-q$的一样。所以力就是相距$2d$的$q$和$-q$之间的吸引力。
:::

读法：平面拉$q$的力，和平面背后同样远处的一个$-q$的拉力一样大。不管$q$是正是负，都是吸引。

现在可以回答开头的问题了。拉住漆粉的，是它自己在金属上感应出来的异号电荷。金属件不用另外加电，只要接地，让电荷能从大地流过来。

漆粉是绝缘的小颗粒。取一颗直径 40 微米、密度是水的 1.5 倍的，它约带$5\times10^{-14}\,\mathrm C$。电荷均匀铺在颗粒上时，它在外面的电场和点电荷的一样。颗粒贴着金属面，球心离面${d=20\,\mu\mathrm m}$，所以吸引力是

$$
F=\frac{8.988\times10^9\times(5\times10^{-14})^2}{(4\times10^{-5})^2}\,\mathrm N\approx1.4\times10^{-8}\,\mathrm N .
$$

颗粒的重量约$4.9\times10^{-10}\,\mathrm N$，吸引力是它的近三十倍。所以朝下的那一面，漆粉也掉不下来。

真实的漆粉和金属挨得这么近，分子之间还有别的吸引，这里没有算。

## 几何图像

![左：点电荷在接地导体平面上方，电场线都终止在平面上，并和平面垂直；右：把导体换成平面下方的镜像电荷，上半部分的电场线完全一样](plane-image.svg)

左图的:term[电场线]{id="physics.electromagnetism.field-line"}（electric field line）从$q$出发，都终止在:term[导体]{id="physics.electromagnetism.conductor"}平面上，在那里和平面垂直。这是因为平面是:term[等势面]{id="physics.electromagnetism.equipotential-surface"}（equipotential surface）。往上走的电场线绕得很远，落在框外远处的平面上，左图只画了框里的部分。

右图把导体去掉，在平面下方$d$处放上:term[镜像电荷]{id="physics.electromagnetism.image-charge"}$-q$。上半部分的电场线和左图一模一样，下半部分（虚线）只在想象中存在。

## 例题

### 例 1　直角墙角里的点电荷

两块接地的无穷大:term[导体]{id="physics.electromagnetism.conductor"}平面互相垂直，组成一个墙角。要求的区域是${x\ge0}$、${y\ge0}$，$z$方向无限长。:term[点电荷]{id="physics.electromagnetism.point-charge"}$q$在$(a,b,0)$，两个坐标都大于零。用:term[镜像法]{id="physics.electromagnetism.method-of-images"}求区域里的:term[电势]{id="physics.electromagnetism.electric-potential"}。

**为什么想到这么做**：先只管${x=0}$这个面，在$(-a,b,0)$放$-q$就行。可是这样一来，${y=0}$的面上电势不为零。再对${y=0}$取镜像，$q$和$-q$这两个:term[电荷]{id="physics.electromagnetism.electric-charge"}就各要配一个像。要让两个面上的电势同时为零，:term[镜像电荷]{id="physics.electromagnetism.image-charge"}得关于两个面都对称。

**推导**：一共放三个镜像电荷。

- $(-a,b,0)$处放$-q$。
- $(a,-b,0)$处放$-q$。
- $(-a,-b,0)$处放$+q$。

先看${x=0}$的面。$q$和$(-a,b,0)$处的$-q$，到面上任一点一样远，两者的电势抵消。另外两个也异号、一样远，同样抵消。所以这个面上电势为零，${y=0}$的面同理。

无穷远处的电势也是零，三个镜像电荷又都在区域以外。按:term[唯一性定理]{id="physics.electromagnetism.uniqueness-theorem"}，区域里的电势就是四个点电荷的电势之和：

$$
\varphi=\frac{q}{4\pi\varepsilon_0}\Bigl(\frac{1}{r_1}-\frac{1}{r_2}-\frac{1}{r_3}+\frac{1}{r_4}\Bigr),
$$

$r_1$是到$q$的距离，其余三个依次是到三个镜像电荷的距离。

两面镜子拼成直角，站在中间能看到三个自己，像正是这样排的。

### 例 2　接地导体球外的点电荷

半径为$R$的接地:term[导体]{id="physics.electromagnetism.conductor"}球，球心在原点。球外有一个:term[点电荷]{id="physics.electromagnetism.point-charge"}$q$，在$z$轴上${z=a}$处。求球外的:term[电势]{id="physics.electromagnetism.electric-potential"}和球上的:term[感应电荷]{id="physics.electromagnetism.induced-charge"}总量。

**为什么想到这么做**：平面的镜像在对称的位置上。球面不是平面，但仍可以试一试：在球里$z$轴上某处${z=b}$放一个$q'$。选好$q'$和$b$，看能不能让球面上的电势处处为零。

**推导**：球面上的一点，方向和$z$轴的夹角是$\theta$。它到$q$、到$q'$的距离分别是

$$
\sqrt{R^2+a^2-2Ra\cos\theta},\qquad \sqrt{R^2+b^2-2Rb\cos\theta} .
$$

取${b=\frac{R^2}{a}}$，后一个就等于前一个乘以$\frac Ra$，对所有的$\theta$都成立。再取${q'=-\frac Raq}$，两个:term[电荷]{id="physics.electromagnetism.electric-charge"}在球面上的电势就处处抵消。

$q'$在球里，也就是在求解区域以外。按:term[唯一性定理]{id="physics.electromagnetism.uniqueness-theorem"}，球外的电势是

$$
\varphi=\frac{q}{4\pi\varepsilon_0}\Bigl(\frac{1}{|\vb r-a\uv z|}-\frac{R/a}{|\vb r-b\uv z|}\Bigr),\qquad b=\frac{R^2}{a} .
$$

再求感应电荷。取一个包住导体球、又不包住$q$的闭合曲面，用:term[高斯定律]{id="physics.electromagnetism.gauss-law"}（Gauss's law）。面上的:term[电场]{id="physics.electromagnetism.electric-field"}和$q$、$q'$这两个电荷的一样，所以面内的电荷，也就是球上的感应电荷，总共是${q'=-\frac Raq}$。

它的数值比$q$小。$q$离球越远，感应出的电荷越少。$q$贴近球面时，$\frac Ra$接近 1，又回到了平面的情形。

## 常见误区

- 「:term[镜像电荷]{id="physics.electromagnetism.image-charge"}真的在:term[导体]{id="physics.electromagnetism.conductor"}里面。」它是假想的，只在求解区域里代替:term[感应电荷]{id="physics.electromagnetism.induced-charge"}的效果。真实的感应电荷都在导体表面上。
- 「平面上感应的:term[电荷]{id="physics.electromagnetism.electric-charge"}均匀分布。」正对着$q$的地方最密，越远越稀，按$\frac{d}{(s^2+d^2)^{3/2}}$减小。
- 「接地导体上感应的电荷总是$-q$。」无穷大平面上是这样。接地的导体球上只有$-\frac Raq$，因为$q$发出的:term[电场线]{id="physics.electromagnetism.field-line"}有一部分跑到无穷远去了。
- 「两个:term[电势]{id="physics.electromagnetism.electric-potential"}都满足:term[拉普拉斯方程]{id="physics.electromagnetism.laplace-equation"}，就是同一个解。」还要在边界上取同样的值，:term[唯一性定理]{id="physics.electromagnetism.uniqueness-theorem"}才保证它们相同。
