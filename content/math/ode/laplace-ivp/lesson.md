---
id: math.ode.laplace-ivp
title: |
  用拉普拉斯变换解初值问题
goal: |
  会用拉普拉斯变换把常系数线性方程的初值问题化成代数问题来求解。
prerequisites: [math.ode.laplace-transform, math.ode.constant-coefficients, math.calculus.partial-fractions]
minutes: 19
summary: |
  两边取变换，初值自动带入；解出$Y(s)$，拆成部分分式再变回去。
status: reviewed
---

## 这一节要回答的问题

19 世纪末，当过电报员的亥维赛（Oliver Heaviside）解电路的:term[微分方程]{id="math.ode.differential-equation"}（differential equation），用了一个大胆的办法。他把「求导」当成一个普通的数，在方程里照样乘、除、移项，常常真的得到正确的答案。当时有些数学家不肯承认，因为他说不清道理。

拿一个具体的方程来说：${y''+3y'+2y=e^{-3t}}$，初值是${y(0)=1}$、${y'(0)=0}$。按以前的办法，要先求齐次方程（homogeneous equation）的:term[通解]{id="math.ode.general-solution"}（general solution），再找一个:term[特解]{id="math.ode.particular-solution"}（particular solution），最后列方程组定常数。

能不能不写通解，不猜特解，也不解定常数的方程组，只对一个分式做代数运算，就得到同一个答案？求导凭什么可以当成一个数？初值又到哪里去了？

## 讲解

### 变换、求解、变回

道理在:term[拉普拉斯变换]{id="math.ode.laplace-transform"}（Laplace transform）里。记${Y=\mathcal L\{y\}}$，${y_0=y(0)}$，${y_1=y'(0)}$。由[导数的变换](lesson:math.ode.laplace-transform#thm-laplace-derivative)，

$$
\mathcal L\{y'\}=sY-y_0,\qquad\mathcal L\{y''\}=s^2Y-sy_0-y_1 .
$$

求导变成了乘以$s$，再减去初值。现在看方程${y''+ay'+by=g(t)}$，$a$、$b$是常数。记${G=\mathcal L\{g\}}$，两边取变换，得

$$
(s^2+as+b)Y-(s+a)y_0-y_1=G .
$$

未知的$Y$只以一次的形式出现，移项、相除就解出来了。

::anchor{id="thm-laplace-ivp"}
**用变换求解**　设$a$、$b$是常数，$g$分段连续（piecewise continuous）、是:term[指数阶]{id="math.ode.exponential-order"}（exponential order）的。设$y$是:term[初值问题]{id="math.ode.initial-value-problem"}（initial value problem）${y''+ay'+by=g}$、${y(0)=y_0}$、${y'(0)=y_1}$的解，即$y$、$y'$连续，在$g$的间断点以外满足方程。则$s$足够大时${Y(s)=\frac{G(s)+(s+a)y_0+y_1}{s^2+as+b}}$，并且${y=\mathcal L^{-1}\{Y\}}$。

读法：外力和初值都放进分子，方程自己的系数放进分母。算出这个分式，再变回去，就是答案。

:::proof
**证明思路**：可以证明，这时$y$、$y'$也都是指数阶的，这里不证。${y''=g-ay'-by}$是分段连续的。所以导数的变换用得上，能对方程两边取变换。左边是${(s^2+as+b)Y-(s+a)y_0-y_1}$，解出$Y$即可。

$y$连续。由逆变换的唯一性，在连续函数里，变换是$Y$的只有它一个。它就是$Y$的:term[拉普拉斯逆变换]{id="math.ode.inverse-laplace-transform"}（inverse Laplace transform）。
:::

这就替亥维赛补上了道理。初值都是零时，${\mathcal L\{y'\}=sY}$，求导真的就是乘以$s$。初值不为零时，它们也没有丢，都在分子的${(s+a)y_0+y_1}$里。

::anchor{id="def-transfer-function"}
设$a$、$b$是常数。${H(s)=\frac{1}{s^2+as+b}}$叫作方程${y''+ay'+by=g}$的:term[传递函数]{id="math.ode.transfer-function"}（transfer function）：初值都为零时，${Y(s)=H(s)G(s)}$。

读法：把输入$g$的变换乘上$H$，就得到输出$y$的变换。

为什么这样定义：$H$只由方程本身决定，和输入、初值都无关。它的分母正是:term[特征方程]{id="math.ode.characteristic-equation"}（characteristic equation）的左边。使分母为零的$s$，就是特征根（characteristic root）。

边界情况：$g$恒为零时，只剩初值那一项$\frac{(s+a)y_0+y_1}{s^2+as+b}$。它的逆变换，就是齐次方程满足这组初值的解。

### 拆成部分分式

剩下的事，是把$Y(s)$变回去。$g$是多项式、指数函数、正弦、余弦，或者它们相加、相乘得到的函数时，$Y$是真分式：分子、分母都是多项式，分子的次数比分母低。

先把分母分解成一次因式和不可约（irreducible）的二次因式。再按[有理函数的积分](lesson:math.calculus.partial-fractions#def-partial-fractions)里的办法拆成部分分式（partial fractions），逐项变回：

| 部分分式 | 逆变换 |
| --- | --- |
| $\frac{A}{s-r}$ | $Ae^{rt}$ |
| $\frac{A}{(s-r)^2}$ | $Ate^{rt}$ |
| $\frac{B(s-\alpha)+C\beta}{(s-\alpha)^2+\beta^2}$ | $e^{\alpha t}(B\cos\beta t+C\sin\beta t)$ |

三行都来自[常用的变换和平移](lesson:math.ode.laplace-transform#thm-laplace-shift)。第一行平移$\frac1s$，第二行平移${\mathcal L\{t\}=\frac1{s^2}}$，第三行平移余弦和正弦的变换。

一次因式$s-r$在分母里只出现一次时，它上面的$A$可以直接算：去掉这个因式，把${s=r}$代进剩下的式子。道理是这样的。两边乘以$s-r$，再让${s\to r}$，别的项都趋于零，只留下$A$。

边界情况：

- 一次因式重复三次以上时，还要用到更高次的${\frac{A}{(s-r)^k}}$（${k\ge3}$）。它变回$\frac{A}{(k-1)!}t^{k-1}e^{rt}$。
- 二次因式重复时，这张表不够用，这里不讲。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 20], y: [0, 2] }
functions:
  - expr: "1 - exp(-c*x/2) * (cos(sqrt(1 - c^2/4)*x) + c/(2*sqrt(1 - c^2/4)) * sin(sqrt(1 - c^2/4)*x))"
    label: |
      $y''+cy'+y=1$的解
  - expr: "1"
    label: |
      $y=1$
sliders:
  - name: c
    min: 0.2
    max: 1.8
    step: 0.2
    default: 0.6
    label: |
      阻尼系数$c$
:::

横轴是$t$（图上写作 x）。这是${y''+cy'+y=1}$在初值都为零时的解。一个静止的振子，忽然受到一个常力，以后力一直不变。

它的变换是${Y(s)=\frac{1}{s(s^2+cs+1)}}$，拆成部分分式就变得回来，例 2 是${c=1}$的情形。

- 滑块上不论$c$取多少，解最后都趋于新的平衡位置${y=1}$。
- $c$越小，解冲过$1$越多，来回振荡越久。
- $c$接近$2$时，几乎不冲过$1$。

## 例题

### 例 1　三个不同的实根

解开头的方程：${y''+3y'+2y=e^{-3t}}$，${y(0)=1}$，${y'(0)=0}$。

**为什么想到这么做**：方程的系数是常数，初值又给在${t=0}$处，正适合用变换。初值直接带进$Y(s)$，最后只要拆部分分式。

**推导**：两边取变换，得

$$
(s^2+3s+2)Y-s-3=\frac{1}{s+3} .
$$

移项，相除，再把分母分解：

$$
Y=\frac{1+(s+3)^2}{(s+1)(s+2)(s+3)}=\frac{s^2+6s+10}{(s+1)(s+2)(s+3)} .
$$

分母是三个不同的一次因式，三个系数都可以直接算。比如把${s=-1}$代进$\frac{s^2+6s+10}{(s+2)(s+3)}$，得$\frac52$。另外两个同样算，依次是$-2$和$\frac12$。所以

$$
Y=\frac{5/2}{s+1}-\frac{2}{s+2}+\frac{1/2}{s+3},
$$

逐项变回，得

$$
y=\frac52e^{-t}-2e^{-2t}+\frac12e^{-3t} .
$$

验算初值：${y(0)=\frac52-2+\frac12=1}$，${y'(0)=-\frac52+4-\frac32=0}$。

开头的问题就有了回答。从头到尾没有写:term[通解]{id="math.ode.general-solution"}，没有猜:term[特解]{id="math.ode.particular-solution"}，也没有解定常数的方程组，只把一个分式拆成了三个。前两项的指数$-1$、$-2$是特征根，第三项的$-3$来自外力。

### 例 2　突然加上的常力

解${y''+y'+y=1}$，${y(0)=y'(0)=0}$。

**为什么想到这么做**：初值都为零，${Y=H(s)G(s)}$，${G=\mathcal L\{1\}=\frac1s}$。分母里有不可约的二次因式，变回来是衰减的正弦、余弦。

**推导**：把$Y$拆成部分分式，设

$$
Y=\frac{1}{s(s^2+s+1)}=\frac As+\frac{Bs+C}{s^2+s+1} .
$$

通分后比较系数，得${A=1}$，${B=C=-1}$。所以${Y=\frac1s-\frac{s+1}{s^2+s+1}}$。

第二项的分母配方，凑成表里第三行的样子：

$$
\frac{s+1}{s^2+s+1}=\frac{(s+\frac12)+\frac12}{(s+\frac12)^2+\frac34} .
$$

这里${\alpha=-\frac12}$，${\beta=\frac{\sqrt3}{2}}$。余弦的系数是$1$。正弦的系数乘以$\beta$等于$\frac12$，所以它是$\frac1{\sqrt3}$。于是

$$
y=1-e^{-t/2}\Bigl(\cos\frac{\sqrt3}{2}t+\frac{1}{\sqrt3}\sin\frac{\sqrt3}{2}t\Bigr) .
$$

${t\to+\infty}$时括号前的因子趋于零，$y$趋于$1$。常力把振子推到新的平衡位置，中间来回晃几下，越晃越小。

## 常见误区

- 「取了变换，初值就用不上了。」初值在$\mathcal L\{y'\}$、$\mathcal L\{y''\}$里自动出现，正是这个方法省事的地方。
- 「$Y(s)$可以直接查表变回去。」通常要先拆成部分分式。
- 「重根时只写$\frac{A}{s-r}$一项。」要写${\frac{A}{s-r}+\frac{B}{(s-r)^2}}$，后一项变回$Bte^{rt}$。
- 「:term[拉普拉斯变换]{id="math.ode.laplace-transform"}能把任何线性方程变成代数方程。」这要方程的系数是常数。系数里有$t$的幂时，变换以后通常是$Y$满足的一个:term[微分方程]{id="math.ode.differential-equation"}（differential equation）。
