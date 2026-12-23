---
id: math.vector-calculus.double-integrals
title: |
  二重积分
goal: |
  会把二重积分化成累次积分，在矩形和一般区域上计算二重积分。
prerequisites: [math.vector-calculus.multivariable-limits, math.calculus.fundamental-theorem]
minutes: 27
summary: |
  二重积分是黎曼和的极限，连续时可以一层一层地积成累次积分。
status: reviewed
---

## 这一节要回答的问题

靠墙角搭一间小棚，地面是宽 1 米、长 2 米的矩形。平的屋顶朝两个方向都倾斜，四个角的高度分别是 4、3、2、1 米。各处的高度都不同，底面积乘高用不上。棚里的空间有多大？

可以用竖直的平面把它切成薄片，再把每片的体积加起来。可是顺着宽切，还是顺着长切？两种切法得到的数一定一样吗？

选哪种切法，有时差别很大。$\int_0^1\int_y^1e^{x^2}\dd x\dd y$里层的积分，没有初等的原函数可用，一步也算不下去。换个方向切，两步就能算完。凭什么可以换，换的时候积分限又怎么变？

## 讲解

### 二重积分

一元的定积分（definite integral）把曲线下的面积切成细长条，用黎曼和（Riemann sum）逼近，再取极限。平面上照样做，只是把小段换成小矩形。

::anchor{id="def-double-integral"}
设$f$在闭矩形（closed rectangle）$R=[a,b]\times[c,d]$上有定义。把$[a,b]$、$[c,d]$各分成小段，$R$就被分成许多小矩形，第$k$块的面积记作$\Delta A_k$，在里面任取一点$(x_k^*,y_k^*)$，作黎曼和$\sum_kf(x_k^*,y_k^*)\Delta A_k$。如果小矩形的最大边长趋于$0$时，不论怎样分、怎样取点，黎曼和都趋于同一个数，这个数就叫作$f$在$R$上的:term[二重积分]{id="math.vector-calculus.double-integral"}（double integral），记作$\iint_Rf\,\dd A$或$\iint_Rf(x,y)\,\dd x\dd y$，$\dd A$叫作:term[面积元]{id="math.vector-calculus.area-element"}（area element）。

读法：每一小块的面积，乘上那里的函数值，全部加起来，再让小块越分越细。

为什么这样定义：这样的和在很多地方都用得上。

- $f\ge0$时，$f(x_k^*,y_k^*)\Delta A_k$是以小矩形为底的细柱体的体积。极限就是曲面下的体积。
- $f$是一块薄板每单位面积的质量时，二重积分是薄板的质量。
- $f\equiv1$时，它是$R$的面积。

$f$在$R$上:term[连续]{id="math.vector-calculus.continuous"}（continuous）时，二重积分一定存在（这里不证）。边界情况：曲面在$xy$平面下方的部分，算出来的体积是负的。

### 累次积分

::anchor{id="def-iterated-integral"}
固定$x$，先把$f(x,y)$当作$y$的函数从$c$积到$d$，得到$x$的函数$A(x)=\int_c^df(x,y)\dd y$；再把$A(x)$从$a$积到$b$，得到的$\int_a^b\Bigl(\int_c^df(x,y)\dd y\Bigr)\dd x$叫作:term[累次积分]{id="math.vector-calculus.iterated-integral"}（iterated integral），省掉括号写成$\int_a^b\int_c^df(x,y)\dd y\dd x$。里层的积分号和最靠里的$\dd y$配对。先对$x$、再对$y$积，就是另一种次序的$\int_c^d\int_a^bf(x,y)\dd x\dd y$。

读法：一次只让一个变量动，先算里层，再算外层。

为什么这样定义：$f\ge0$时，拿平面$x=$常数去截屋顶下的空间，截面的面积就是$A(x)$。把$A(x)$沿$x$方向积起来，就是一片片薄片的体积之和。这样，一个二元的问题拆成了两次一元的定积分。每一次都可以试着用牛顿-莱布尼茨公式（Newton-Leibniz formula）。

::anchor{id="thm-fubini"}
**:term[富比尼定理]{id="math.vector-calculus.fubini-theorem"}（Fubini's theorem）**　设$f$在闭矩形$R=[a,b]\times[c,d]$上:term[连续]{id="math.vector-calculus.continuous"}，则$\iint_Rf\,\dd A=\int_a^b\int_c^df(x,y)\dd y\dd x=\int_c^d\int_a^bf(x,y)\dd x\dd y$。

读法：顺着哪个方向切片都行，加起来得到的是同一个数。

:::proof
**证明思路**：把两条边上的区间分别等分成$n$段、$m$段。在每个小矩形里都取左下角，黎曼和可以先按列加起来：

$$
\sum_i\Bigl(\sum_jf(x_i,y_j)\Delta y\Bigr)\Delta x .
$$

括号里是$\int_c^df(x_i,y)\dd y$的黎曼和，$m\to\infty$时趋于$A(x_i)$。外面再对$i$求和，是$\int_a^bA(x)\dd x$的黎曼和。严格的证明还要说明这两步极限能合成一步取，这里不给。

先按行加起来，就得到另一种次序。两种次序相等的证明见[含参变量积分](lesson:math.analysis.parameter-integrals#thm-fubini-rectangle)。
:::

特别地，设$g$、$h$连续，$f(x,y)=g(x)h(y)$。里层积分时$g(x)$是常数，可以提出来，所以

$$
\iint_Rf\,\dd A=\int_a^bg(x)\dd x\cdot\int_c^dh(y)\dd y .
$$

边界情况：$f$不连续时，两个累次积分可能都存在却不相等，见[含参变量积分](lesson:math.analysis.parameter-integrals)第 4 题。

### 一般区域

::anchor{id="def-integration-region"}
设$D$是平面上的有界区域，$f$在$D$上有定义。取一个包含$D$的闭矩形$R$，令$\tilde f$在$D$里等于$f$、在$D$外等于$0$。右边的积分存在时，规定$\iint_Df\,\dd A=\iint_R\tilde f\,\dd A$，$D$叫作积分区域（region of integration）。

读法：$D$外面补上$0$，不增加任何东西，就回到了矩形上的情形。$R$取大取小，结果都一样（这里不证）。

::anchor{id="thm-general-region"}
**一般区域上化成:term[累次积分]{id="math.vector-calculus.iterated-integral"}**　设$D=\{(x,y):a\le x\le b,\ \varphi_1(x)\le y\le\varphi_2(x)\}$，$\varphi_1$、$\varphi_2$在$[a,b]$上:term[连续]{id="math.vector-calculus.continuous"}，并且处处$\varphi_1\le\varphi_2$，$f$在$D$上连续，则$\iint_Df\,\dd A=\int_a^b\int_{\varphi_1(x)}^{\varphi_2(x)}f(x,y)\dd y\dd x$。${D=\{(x,y):c\le y\le d,\ \psi_1(y)\le x\le\psi_2(y)\}}$，$\psi_1$、$\psi_2$连续并且$\psi_1\le\psi_2$时，同样有$\iint_Df\,\dd A=\int_c^d\int_{\psi_1(y)}^{\psi_2(y)}f(x,y)\dd x\dd y$。

读法：外层的变量走遍整个范围，里层的变量从区域的一条边界走到另一条边界。

:::proof
**证明思路**：矩形$R$的左右两边也取在$x=a$、$x=b$。对$\tilde f$用:term[富比尼定理]{id="math.vector-calculus.fubini-theorem"}。$\tilde f$可能不连续，但不连续的点只在两条边界曲线上，结论照样成立（这里不证）。

固定$x$时，$\tilde f(x,y)$只在$\varphi_1(x)\le y\le\varphi_2(x)$上可能不为零。所以里层只需从$\varphi_1(x)$积到$\varphi_2(x)$。
:::

边界情况：$\varphi_1\le\varphi_2$不能少。例如满足$0\le x\le1$、$x\le y\le1-x$的点，横坐标只到$\frac12$为止。求这块区域的面积时，要是照样积到$x=1$，后一半会算进负的面积，正好和前一半抵消成$0$。

为什么要会两种写法：同一个区域常常两种方式都能描述。换一种次序时，积分限要重新从区域读出来。有时换过来，里层才积得出来（例 2）。

$f\equiv1$时得到$D$的面积$\int_a^b\bigl(\varphi_2(x)-\varphi_1(x)\bigr)\dd x$，就是一元时两条曲线之间的面积。有的区域既不能写成上下两条曲线之间，也不能写成左右两条曲线之间。这时把它切成几块能这样写的，分别积再相加。

## 几何图像

![两幅图。左图是斜视图，x 轴朝前下方、y 轴向右、z 轴向上：地面矩形 0 ≤ x ≤ 1、0 ≤ y ≤ 2，上面是平面屋顶 z = 4 − x − y，画出顶面的轮廓和竖棱；平面 x = 0.5 截出的梯形截面涂成蓝色，里面写着 A(0.5)。右图是 xy 平面上的三角形区域 0 ≤ y ≤ x ≤ 1，涂成浅绿色；蓝色竖条在 x = 0.6 处，从 y = 0 到 y = 0.6，旁边写着「竖条：y 从 0 到 x」；棕色横条在 y = 0.3 处，从 x = 0.3 到 x = 1，旁边写着「横条：x 从 y 到 1」。下方两行字：左：平面 x = 0.5 截出的截面面积是 A(0.5)，先对 y 积出 A(x)，再对 x 积；右：同一个三角形，竖着切读出一组积分限，横着切读出另一组。](slices.svg)

左图是例 1 的屋顶。平面$x=0.5$截出的梯形截面，面积是$A(0.5)=\int_0^2(3.5-y)\dd y$。让截面从$x=0$移到$x=1$，把截面面积积起来，就是体积。

右图是例 2 的积分区域。竖着切，每一条细条上$y$从$0$到$x$。横着切，每一条细条上$x$从$y$到$1$。同一个区域，两种切法读出两组积分限。

## 例题

### 例 1　屋顶下的体积

开头的小棚，地面是矩形$0\le x\le1$、$0\le y\le2$，屋顶是平面$z=4-x-y$，长度都以米计。求屋顶和地面之间的体积，两种次序各算一次。

**为什么想到这么做**：屋顶在矩形上处处为正，体积就是:term[二重积分]{id="math.vector-calculus.double-integral"}$\iint_R(4-x-y)\,\dd A$。被积函数:term[连续]{id="math.vector-calculus.continuous"}，由:term[富比尼定理]{id="math.vector-calculus.fubini-theorem"}，两种次序都行，结果应当一样。

**推导**：先对$y$积，截面面积是$A(x)=\int_0^2(4-x-y)\dd y=2(4-x)-2=6-2x$，体积是

$$
\int_0^1(6-2x)\dd x=6-1=5 .
$$

先对$x$积，截面面积是$\int_0^1(4-x-y)\dd x=3.5-y$，体积是

$$
\int_0^2(3.5-y)\dd y=7-2=5 .
$$

两种次序都是$5$立方米。中间的截面不一样，加起来却是同一个空间。地面是 2 平方米，所以平均高度是 2.5 米。屋顶是平的，这正是地面中心处的高度。

### 例 2　换一种次序才积得出来

求$\int_0^1\int_y^1e^{x^2}\dd x\dd y$。

**为什么想到这么做**：$e^{x^2}$的原函数不能用初等函数表示，里层对$x$积不出来。把积分区域画出来、换成先对$y$积，被积函数和$y$无关，里层就容易了。

**推导**：积分区域是$0\le y\le1$、$y\le x\le1$，也就是三角形$0\le y\le x\le1$。它也可以写成$0\le x\le1$、$0\le y\le x$，所以

$$
\text{原式}=\int_0^1\int_0^xe^{x^2}\dd y\dd x=\int_0^1xe^{x^2}\dd x .
$$

里层积分多给出一个因子$x$，正好凑成$\frac12e^{x^2}$的导数。所以原式$=\frac12(e-1)\approx0.859$。

积分的值没有变，变的只是切片的方向。横着切，截面面积是$y$的函数，却写不成初等函数。竖着切，截面面积就是$xe^{x^2}$。

## 常见误区

- 「$\int_a^b\int_c^df\,\dd y\dd x$先积的是$x$。」里层的积分号和最靠里的$\dd y$配对，先积的是$y$，范围是$[c,d]$。
- 「换次序，把两组积分限对调就行。」矩形区域可以这样。别的区域，里层积分限常含有外层的变量，不能照搬。要把区域画出来，重新读出新次序下的积分限（例 2）。
- 「:term[二重积分]{id="math.vector-calculus.double-integral"}就是体积。」$f\ge0$时才是这样。被积函数有负值时，曲面在$xy$平面下方的部分算负的。
- 「两个:term[累次积分]{id="math.vector-calculus.iterated-integral"}都存在，就一定相等。」要有$f$:term[连续]{id="math.vector-calculus.continuous"}这类条件。不连续时可能不相等，见[含参变量积分](lesson:math.analysis.parameter-integrals)第 4 题。
