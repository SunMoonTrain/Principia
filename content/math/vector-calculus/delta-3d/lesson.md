---
id: math.vector-calculus.delta-3d
title: |
  三维 δ 函数与点源
goal: |
  会用三维$\delta$函数描述点源，并证明$\divg\frac{\uv{r}}{r^2}=4\pi\delta^3(\vb{r})$。
prerequisites: [math.vector-calculus.divergence-theorem, math.calculus.dirac-delta]
minutes: 30
summary: |
  点源的密度写成$\delta^3$；$\frac{\uv r}{r^2}$的散度是$4\pi\delta^3(\vb r)$。
status: reviewed
---

## 这一节要回答的问题

一盏小灯，往四面八方均匀地发光。用一个球形的纱罩罩住它，不计纱罩和空气的吸收。每秒穿出纱罩的光能，和纱罩的大小无关：灯每秒发出多少，就穿出多少。

让灯越缩越小，缩成一个点，每秒发出的光能不变。这时纱罩里除了一个点，哪里都不发光。不发光的地方加起来是零，一个点的体积也是零。每秒穿出去的光能，该从哪里加出来？

写成式子，光能的流动是$\frac{\uv r}{r^2}$乘一个常数。它在原点以外:term[散度]{id="math.vector-calculus.divergence"}（divergence）处处为零，穿过包住原点的球面的:term[通量]{id="math.vector-calculus.flux"}（flux）却是$4\pi$。:term[散度定理]{id="math.vector-calculus.divergence-theorem"}（divergence theorem）在这里失效了吗？

## 讲解

### 一维的 δ 函数

一维的狄拉克$\delta$函数（Dirac delta function），可以看成尖峰越来越窄时的极限，尖峰和横轴围成的面积始终是$1$。它在${x\ne0}$处为零，却有

$$
\int_{-\infty}^{\infty}\delta(x)\,\dd x=1 .
$$

它不是普通的函数，意思由积分规定。$f$在$a$附近:term[连续]{id="math.vector-calculus.continuous"}（continuous）时，

$$
\int_{-\infty}^{\infty}f(x)\,\delta(x-a)\,\dd x=f(a) ,
$$

见[狄拉克 δ 函数](lesson:math.calculus.dirac-delta#thm-sifting)。空间里集中在一点的源，要的是同样的东西，只是积分换成体积分。

### 三维 δ 函数

::anchor{id="def-delta-3d"}
$\delta^3(\vb r)=\delta(x)\delta(y)\delta(z)$叫作:term[三维$\delta$函数]{id="math.vector-calculus.delta-3d"}（three-dimensional delta function）。它在原点以外处处为零。对空间里的区域$V$，原点在$V$里面时$\iiint_V\delta^3(\vb r)\dd V=1$，原点在$V$外面时积分为零。$f$在点$\vb a$附近:term[连续]{id="math.vector-calculus.continuous"}、积分区域包住$\vb a$时，$\iiint f(\vb r)\,\delta^3(\vb r-\vb a)\dd V=f(\vb a)$，这叫作筛选性质（sifting property）。

读法：把总量为$1$的东西全部集中到一个点。包住这个点就算到$1$，没包住就是$0$。拿它乘一个函数再积分，出来的只是函数在这一点的值。

为什么这样定义：把一单位质量做成均匀的小球，再让小球缩小。半径为$\varepsilon$时，球里的密度是$\frac3{4\pi\varepsilon^3}$，球外是零，总质量始终是$1$。让$\varepsilon$趋于零，密度在原点以外变成零，在包住原点的区域上积分却始终是$1$，正是上面的两条。$f$连续时，筛选性质也这样得到，证明见第 6 题。

边界情况：原点正好落在$V$的边界上时，积分没有说定，要看边界在原点附近的形状。所以积分区域的边界总是避开原点。第 6 题算一个例子。

::anchor{id="def-point-source"}
质量$m$集中在点$\vb a$时，密度写成$\rho=m\,\delta^3(\vb r-\vb a)$：区域$V$里的质量$\iiint_V\rho\,\dd V$，在$V$包住$\vb a$时是$m$，不包住时是$0$。这样集中在一点的源叫作:term[点源]{id="math.vector-calculus.point-source"}（point source）。

读法：$\delta^3$管「在哪里」，前面的系数管「有多少」。点电荷、点状的热源、开头缩成一点的灯，都这样写。

为什么要单起名字：处处连续的密度，描述不了集中在一点的量。有了$\delta^3$，点源和连续分布的源可以写进同一个积分。例如两个点电荷加一团连续分布的电荷，总的电荷密度（charge density）就是三项相加。

边界情况：$\delta^3$带单位。它的体积分是纯数，长度用米时，它的单位是$\mathrm m^{-3}$，$m\,\delta^3$和密度同单位。

### $\frac{\uv r}{r^2}$的散度

::anchor{id="thm-div-point-source"}
$\divg\frac{\uv r}{r^2}=4\pi\delta^3(\vb r)$。意思是：对每一个有界的、边界:term[分片光滑]{id="math.vector-calculus.piecewise-smooth-surface"}（piecewise smooth）而且不经过原点的区域$V$，$\oint_{\partial V}\frac{\uv r}{r^2}\cdot\dd\vb a=4\pi\iiint_V\delta^3(\vb r)\dd V$。原点在$V$里面时两边都是$4\pi$，在外面时都是$0$。

读法：这个场在原点以外既不冒也不吸，全部的源都在原点，总量是$4\pi$。

:::proof
**证明思路**：先看原点在$V$外面。这时$\frac{\uv r}{r^2}$在$V$上有:term[连续]{id="math.vector-calculus.continuous"}的:term[偏导数]{id="math.vector-calculus.partial-derivative"}（partial derivative），:term[散度]{id="math.vector-calculus.divergence"}为零。由:term[散度定理]{id="math.vector-calculus.divergence-theorem"}，:term[通量]{id="math.vector-calculus.flux"}是零。

再看原点在$V$里面。挖掉一个以原点为球心、半径为$\varepsilon$的小球。剩下的区域里散度为零，所以穿过$\partial V$的通量，等于穿过小球面往外的通量。

小球面上，场沿:term[外法向]{id="math.vector-calculus.outward-normal"}（outward normal）的分量是$\frac1{\varepsilon^2}$，面积是$4\pi\varepsilon^2$，通量是$4\pi$。这一步和[高斯公式（散度定理）](lesson:math.vector-calculus.divergence-theorem)第 6 题一样。
:::

现在可以回答开头的问题。散度定理要求场在整个区域里都有连续的偏导数。原点在里面时，$\frac{\uv r}{r^2}$在原点没有定义，这个条件不满足。所以是照搬不了，不是定理错了。

把原点处的:term[点源]{id="math.vector-calculus.point-source"}补进去，写成$4\pi\delta^3(\vb r)$，两边就又对上了。灯缩成一点时，每秒发出的光能全在这个$\delta^3$的系数里。逐点求散度，看不见它。

这个$\delta^3$不是硬凑的。把点源换成一小团，场的散度就是$4\pi$乘那一团的密度。团缩成一点，正好得到$4\pi\delta^3$（例 2）。

物理里，点电荷$q$的电场是$\frac q{4\pi\varepsilon_0}\frac{\uv r}{r^2}$，它的散度是$\frac q{\varepsilon_0}\delta^3(\vb r)$。这正是:term[高斯定律]{id="physics.electromagnetism.gauss-law"}（Gauss's law）写成每一点的式子时，在点电荷上的样子。

### $\frac1r$的梯度的散度

::anchor{id="thm-laplacian-inverse-r"}
$r\ne0$时$\nabla\frac1r=-\frac{\uv r}{r^2}$，所以$\divg\nabla\frac1r=-4\pi\delta^3(\vb r)$。平移以后，$\divg\nabla\frac1{|\vb r-\vb r'|}=-4\pi\delta^3(\vb r-\vb r')$，这里对$\vb r$求导，$\vb r'$固定。$\divg\nabla$就是:term[拉普拉斯算子]{id="math.vector-calculus.laplacian"}（Laplacian）$\lap$，所以这两个式子也写成$\lap\frac1r=-4\pi\delta^3(\vb r)$和$\lap\frac1{|\vb r-\vb r'|}=-4\pi\delta^3(\vb r-\vb r')$。

读法：$\frac1r$的:term[梯度]{id="math.vector-calculus.gradient"}（gradient）处处指着原点，像水从四面流进一个小孔。原点以外不冒也不吸，水全在原点被吸走，所以带负号。

:::proof
**证明思路**：直接求:term[偏导数]{id="math.vector-calculus.partial-derivative"}，

$$
\pdv{}x\frac1r=-\frac1{r^2}\pdv rx=-\frac x{r^3} .
$$

另两个分量同理，所以${\nabla\frac1r=-\frac{\vb r}{r^3}=-\frac{\uv r}{r^2}}$。再由上面$\frac{\uv r}{r^2}$的:term[散度]{id="math.vector-calculus.divergence"}，就得到第一个式子。把原点挪到$\vb r'$，就是第二个式子。
:::

为什么有用：一个:term[点源]{id="math.vector-calculus.point-source"}对应一个$\frac1{|\vb r-\vb r'|}$，许多点源就可以叠加。设密度$\rho$有:term[连续]{id="math.vector-calculus.continuous"}的偏导数，在一个有界区域外为零。把各处的贡献加起来，

$$
f(\vb r)=\frac1{4\pi}\iiint\frac{\rho(\vb r')}{|\vb r-\vb r'|}\,\dd V' ,
$$

它满足${\lap f=-\rho}$。这是定理，严格的证明这里不给，形式上的推导见第 7 题。电磁学就这样从库仑定律得到电势满足的方程。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 3], y: [0, 6] }
functions:
  - expr: "3 * w^2 * x^2 / (x^2 + w^2)^2.5"
    label: |
      $4\pi r^2\delta_\varepsilon(r)$
  - expr: "x^3 / (x^2 + w^2)^1.5"
    label: |
      $M(r)$：半径$r$的球里的总量
sliders:
  - name: w
    min: 0.1
    max: 1
    step: 0.05
    default: 0.5
    label: |
      $\varepsilon$：尖峰的宽度
:::

图上的横轴写作$x$，就是到原点的距离$r$。用的是例 2 里的

$$
\delta_\varepsilon(\vb r)=\frac{3\varepsilon^2}{4\pi(r^2+\varepsilon^2)^{5/2}} ,
$$

它是$\delta^3$的一种近似。

- 蓝色曲线是$4\pi r^2\delta_\varepsilon(r)$，画的是总量在各个半径上怎样分布。它在${r>0}$上和横轴围成的面积始终是$1$。
- 橙色曲线是半径为$r$的球里的总量$M(r)$。

把$\varepsilon$拉小，蓝色的峰变窄变高。橙色曲线在每一个${r>0}$处都趋于$1$：不管球取多小，总量最后几乎全在球里。集中到原点的极限，就是:term[三维$\delta$函数]{id="math.vector-calculus.delta-3d"}。

## 例题

### 例 1　筛选性质

设${\vb a=(1,2,3)}$，求

$$
\iiint_{\R^3}(x^2+yz+1)\,\delta^3(\vb r-\vb a)\,\dd V .
$$

再把积分区域换成以原点为球心、半径为$2$的球，结果是多少？

**为什么想到这么做**：被积函数处处:term[连续]{id="math.vector-calculus.continuous"}，可以用:term[三维$\delta$函数]{id="math.vector-calculus.delta-3d"}的筛选性质。先看$\vb a$在不在积分区域里。在的话，把$\vb a$代进去就行。

**推导**：在全空间上积分，结果是${1^2+2\cdot3+1=8}$。

换成球。${|\vb a|=\sqrt{14}>2}$，所以$\vb a$在球外面。$\delta^3(\vb r-\vb a)$在球里处处为零，积分是$0$。

同一个被积式，只要$\vb a$不在边界上，结果要么是$8$，要么是$0$。积分只问那个点在不在里面，区域在别处伸到哪里都不要紧。

### 例 2　把点源抹开

设${\varepsilon>0}$，把$\frac{\vb r}{r^3}$的分母改一改，记

$$
\vb F_\varepsilon=\frac{\vb r}{(r^2+\varepsilon^2)^{3/2}},\qquad\delta_\varepsilon=\frac{3\varepsilon^2}{4\pi(r^2+\varepsilon^2)^{5/2}} .
$$

- 求${\divg\vb F_\varepsilon}$，说明它是$4\pi\delta_\varepsilon$。
- 说明$\delta_\varepsilon$在全空间上的积分是$1$。
- 说明${\varepsilon\to0}$时，$\vb F_\varepsilon$在原点以外趋于$\frac{\uv r}{r^2}$。

**为什么想到这么做**：$\vb F_\varepsilon$连原点在内处处光滑，可以放心求:term[散度]{id="math.vector-calculus.divergence"}。$\varepsilon$趋于零时，它变回$\frac{\vb r}{r^3}$。看它的散度怎样变，就看得出$4\pi\delta^3$从哪里来。

**推导**：先求散度。记${g=(r^2+\varepsilon^2)^{-3/2}}$，则${\vb F_\varepsilon=g\,\vb r}$。由:term[链式法则]{id="math.vector-calculus.chain-rule"}（chain rule），${\pdv gx=-3x(r^2+\varepsilon^2)^{-5/2}}$。所以第一个分量贡献

$$
\pdv{}x(gx)=\frac1{(r^2+\varepsilon^2)^{3/2}}-\frac{3x^2}{(r^2+\varepsilon^2)^{5/2}} .
$$

另两个分量同理。三项相加，${x^2+y^2+z^2=r^2}$，

$$
\begin{aligned}
\divg\vb F_\varepsilon&=\frac3{(r^2+\varepsilon^2)^{3/2}}-\frac{3r^2}{(r^2+\varepsilon^2)^{5/2}}\\
&=\frac{3\varepsilon^2}{(r^2+\varepsilon^2)^{5/2}}=4\pi\delta_\varepsilon .
\end{aligned}
$$

再求总量。$\vb F_\varepsilon$穿过半径为$R$的球面的:term[通量]{id="math.vector-calculus.flux"}是

$$
4\pi R^2\cdot\frac R{(R^2+\varepsilon^2)^{3/2}} .
$$

由:term[散度定理]{id="math.vector-calculus.divergence-theorem"}，它等于$4\pi$乘$\delta_\varepsilon$在球里的积分。让球越来越大，通量趋于$4\pi$。所以$\delta_\varepsilon$在全空间上的积分是$1$。

最后在原点以外取定一点，让$\varepsilon$趋于零。$\vb F_\varepsilon$趋于${\frac{\vb r}{r^3}=\frac{\uv r}{r^2}}$，$\delta_\varepsilon$趋于零。

散度在原点以外处处消失，总量却始终是$4\pi$。它没有丢，只是全部挤到了原点。逐点取极限的时候，看不见的就是这一份。

## 常见误区

- 「$\divg\frac{\uv r}{r^2}$逐点算出来是零，所以它就是零。」原点处没有定义，逐点算管不到那里。按积分看，它是$4\pi\delta^3(\vb r)$。
- 「$\delta^3(\vb 0)$是无穷大，所以积分也是无穷大。」:term[三维$\delta$函数]{id="math.vector-calculus.delta-3d"}不是普通函数，它的意思由积分规定。在包住原点的区域上，积分是$1$。
- 「$\frac1r$满足${\lap\frac1r=0}$，所以它没有源。」这个式子只在原点以外成立。原点处正好有一个:term[点源]{id="math.vector-calculus.point-source"}。
- 「$\delta^3(2\vb r)$和$\delta^3(\vb r)$一样，反正都只在原点不为零。」尖峰窄了，积分也变小。三个方向都缩到一半，体积只剩$\frac18$，所以${\delta^3(2\vb r)=\frac18\delta^3(\vb r)}$。
