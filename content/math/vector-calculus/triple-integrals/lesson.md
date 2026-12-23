---
id: math.vector-calculus.triple-integrals
title: |
  三重积分
goal: |
  会在直角坐标下把三重积分化成累次积分，求立体的体积和质量。
prerequisites: [math.vector-calculus.double-integrals]
minutes: 28
summary: |
  三重积分把立体切成小块求和取极限，可以先穿线、也可以先切片。
status: reviewed
---

## 这一节要回答的问题

一块正方体的果冻，边长 1 分米。一刀切下底下的一个角，切口正好经过这个角上三条棱的另一端。切下来的这一角，占整块的几分之几？

再看里面的果粒。底面上一粒也没有，越往上越密，单位体积里的果粒和高度成正比。这一角分到的果粒，占全部的几分之几？和体积占的比例一样吗？

这一角不是长方体，里面又疏密不同。长乘宽乘高再乘密度，在这里用不上。

## 讲解

### 三重积分

:term[二重积分]{id="math.vector-calculus.double-integral"}（double integral）把平面区域切成小矩形，求和再取极限。空间的立体照样做，只是把小矩形换成小长方体。

::anchor{id="def-triple-integral"}
设$f$在长方体$B=[a,b]\times[c,d]\times[p,q]$上有定义。把三条边各分成小段，$B$就被分成许多小长方体，第$k$块的体积记作$\Delta V_k$，在里面任取一点$(x_k^*,y_k^*,z_k^*)$，作黎曼和（Riemann sum）$\sum_kf(x_k^*,y_k^*,z_k^*)\Delta V_k$。小长方体的最大边长趋于$0$时，如果不论怎样分、怎样取点，黎曼和都趋于同一个数，这个数就叫作$f$在$B$上的:term[三重积分]{id="math.vector-calculus.triple-integral"}（triple integral），记作$\iiint_Bf\,\dd V$，$\dd V$叫作:term[体积元]{id="math.vector-calculus.volume-element"}（volume element）。$f$在有界的立体$\Omega$上有定义时，在$\Omega$外补成$0$，再在包含$\Omega$的长方体上积，记作$\iiint_\Omega f\,\dd V$。

读法：每一小块的体积，乘上那里的函数值，全部加起来，再让小块越分越细。

为什么这样定义：

- $f$是密度时，$f(x_k^*,y_k^*,z_k^*)\Delta V_k$约是一小块的质量，三重积分就是总质量。
- ${f\equiv1}$时，它是$\Omega$的体积。

物理书里常只写一个积分号，例如总电荷$\int_V\rho\,\dd V$。下标$V$表示在立体上积，它仍是三重积分。

什么时候一定存在？下面三条都满足就行（这里不证）：

- $\Omega$有界，边界上的点也算在内。
- 边界由有限张曲面拼成。每一张都是图像${z=\varphi(x,y)}$，三个坐标的角色也可以对调。这里的$\varphi$在一块有界闭区域（bounded closed region）上:term[连续]{id="math.vector-calculus.continuous"}（continuous）。
- $f$在$\Omega$上连续。

边界情况：$f$可以取负值，例如负电荷的密度。这些地方算进积分里的数是负的。

### 化成累次积分

照定义取极限很难算。实际算的时候，还是一层一层地积。先沿竖线积，或者先在水平的截面上积，是两种不同的拆法。

::anchor{id="thm-triple-iterated"}
**先穿线、再投影**　设$D$是平面上夹在两条:term[连续]{id="math.vector-calculus.continuous"}曲线之间的有界闭区域，也可以由有限块这样的区域拼成。设立体${\Omega=\{(x,y,z):(x,y)\in D,\ \varphi_1(x,y)\le z\le\varphi_2(x,y)\}}$，$\varphi_1$、$\varphi_2$在$D$上连续，并且处处${\varphi_1\le\varphi_2}$，$f$在$\Omega$上连续。则$\iiint_\Omega f\,\dd V=\iint_D\Bigl(\int_{\varphi_1(x,y)}^{\varphi_2(x,y)}f(x,y,z)\dd z\Bigr)\dd A$。

读法：$D$是$\Omega$在$xy$平面上的投影。在$D$里取一点，沿竖线从下面的曲面积到上面的曲面。积出来的是$x$、$y$的函数，再把它在$D$上积。

$D$上的那一步，照[二重积分](lesson:math.vector-calculus.double-integrals#thm-general-region)的办法化成:term[累次积分]{id="math.vector-calculus.iterated-integral"}（iterated integral），合起来就是三层。最里层的积分限可以含外面两个变量，中间一层只能含最外层的变量。最外层的积分限是常数。

:::proof
**证明思路**：$\Omega$是长方体时，黎曼和可以先把同一根竖柱里的小长方体加起来：

$$
\sum_{i,j}\Bigl(\sum_kf(x_i,y_j,z_k)\Delta z\Bigr)\Delta x\Delta y .
$$

括号里是沿竖线$\int f\,\dd z$的黎曼和，外面是$D$上的:term[二重积分]{id="math.vector-calculus.double-integral"}的黎曼和。这就是三维的:term[富比尼定理]{id="math.vector-calculus.fubini-theorem"}（Fubini's theorem），六种积分次序都对。

一般的$\Omega$在外面补$0$。补过的函数可能在边界曲面上不连续，结论照样成立（这里不证）。
:::

边界情况：${\varphi_1\le\varphi_2}$不能少。看例 1 的四面体，那里${0\le z\le1-x-y}$，投影是三角形${x+y\le1}$。求体积时，要是把$D$误取成整个正方形$[0,1]\times[0,1]$，多出来的一半里${1-x-y<0}$，上限比下限还低。那一半算进去的是负数，正好把前一半抵消成$0$。

竖线也可能穿进穿出好几次。例如空心的球壳，靠近中间的竖线要穿过上下两层皮。这时要把立体切成几块能写成定理那样的，分别积再相加。

::anchor{id="thm-slicing"}
**先切片、再积**　设立体$\Omega$夹在平面${z=p}$和${z=q}$之间，$f$在$\Omega$上的三重积分存在。用高度为$z$的水平平面截$\Omega$，截面记作$\Omega_z$。如果$f$在每个截面上的二重积分也都存在，则$\iiint_\Omega f\,\dd V=\int_p^q\Bigl(\iint_{\Omega_z}f(x,y,z)\,\dd A\Bigr)\dd z$。

读法：先在一片截面上积，再乘上厚度$\dd z$，沿高度把一片片加起来。这里也不证，道理和穿线一样，只是换成先加同一层里的小长方体。切片的方向可以换，拿垂直于$x$轴或$y$轴的平面去截也行。

为什么要有两种拆法：

- 上下两张曲面都好写时，穿线方便。
- 截面简单，或者$f$只和$z$有关时，切片方便。

${f\equiv1}$时，切片给出${V=\int_p^qA(z)\dd z}$，$A(z)$是截面面积。这就是一元时由截面面积求体积的办法，见[立体的体积](lesson:math.calculus.volumes#thm-volume-by-slices)。

## 几何图像

![斜视图，x 轴朝前下方、y 轴向右、z 轴向上。第一卦限里的四面体，顶点是 O(0, 0, 0)、(1, 0, 0)、(0, 1, 0)、(0, 0, 1)，斜面 x + y + z = 1 涂成浅蓝色；它在 xy 平面上的投影是三角形 D：x + y ≤ 1，涂成浅绿色。D 里的一点 (0.3, 0.2) 竖起一根蓝色线段，从 z = 0 到斜面上 z = 0.5。高度 z = 0.6 处画了一个棕色的截面三角形。下方两行字：穿线：在 D 里取一点，z 从 0 积到 1 − x − y；切片：高度 z 处的截面是三角形 x + y ≤ 1 − z。](tetrahedron.svg)

这就是从果冻上切下来的那一角，也是例 1、例 2 的四面体。

蓝线是「先穿线」。$D$里每一点上方，立体从${z=0}$延伸到斜面${z=1-x-y}$。先沿这根线对$z$积，再在$D$上积。

棕色三角形是「先切片」。高度$z$处的截面是等腰直角三角形，直角边长$1-z$，面积是$\frac{(1-z)^2}2$。先在截面上积，再对$z$积。

## 例题

### 例 1　四面体的体积

求第一卦限（first octant）里由坐标平面和平面${x+y+z=1}$围成的四面体的体积。

**为什么想到这么做**：体积是$\iiint_\Omega1\,\dd V$。四面体在$xy$平面上的投影$D$，是两条坐标轴和直线${x+y=1}$围成的三角形。每一点上方$z$从$0$到$1-x-y$，上下两张面都好写，用先穿线的办法。

**推导**：里层对$z$积出$1-x-y$，剩下$D$上的:term[二重积分]{id="math.vector-calculus.double-integral"}：

$$
\begin{aligned}
V&=\iint_D(1-x-y)\,\dd A=\int_0^1\int_0^{1-x}(1-x-y)\dd y\dd x\\
&=\int_0^1\frac{(1-x)^2}2\dd x=\frac16 .
\end{aligned}
$$

边长 1 的正方体，体积是 1。开头切下来的那一角，只占整块的$\frac16$。从直角顶点伸出的三条棱，都和正方体的棱一样长。可是它越往上越尖，装不下多少。

### 例 2　密度随高度变化的四面体

例 1 的四面体密度是${\rho=z}$（越高越密）。求它的质量。

**为什么想到这么做**：被积函数只和$z$有关，在同一片截面上是常数。高度$z$处的截面是三角形${x+y\le1-z}$，面积$\frac{(1-z)^2}2$已经知道。用先切片的办法，里层的:term[二重积分]{id="math.vector-calculus.double-integral"}不用真的去积。

**推导**：高度$z$处，截面上的积分是$z$乘截面面积，所以

$$
\begin{aligned}
m&=\iiint_\Omega z\,\dd V=\int_0^1z\cdot\frac{(1-z)^2}2\dd z\\
&=\frac12\int_0^1(z-2z^2+z^3)\dd z=\frac12\Bigl(\frac12-\frac23+\frac14\Bigr)=\frac1{24} .
\end{aligned}
$$

把$\rho$看成单位体积里的果粒，这就是那一角分到的果粒。整块果冻每片截面的面积都是$1$，果粒一共是${\int_0^1z\,\dd z=\frac12}$。所以这一角只分到$\frac1{12}$。果粒密度要是$z$的别的倍数，两个数按同样的倍数变，比例不变。

体积占$\frac16$，果粒却只占$\frac1{12}$，正好是前一个比例的一半。果粒多在上面，这一角偏偏越往上越尖。

## 常见误区

- 「:term[三重积分]{id="math.vector-calculus.triple-integral"}的积分限都是常数。」各面平行于坐标平面的长方体才这样。一般的立体，里层的积分限依赖外层的变量。例如例 1 里$z$的上限是$1-x-y$。
- 「三重积分就是体积。」被积函数是$1$时才是体积。被积函数是密度时，它是质量（例 2）。
- 「物理里的$\int_V\rho\,\dd V$只有一个积分号，是一元积分。」下标$V$说明是在立体上积，$\dd V$是:term[体积元]{id="math.vector-calculus.volume-element"}。它就是三重积分。
- 「换一种积分次序，积分限照抄就行。」积分限全是常数时，每个变量带着自己的上下限换位置就行。别的立体要先弄清形状，再按新的次序重新写出每一层的上下限。
