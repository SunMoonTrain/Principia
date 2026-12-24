---
id: math.ode.matrix-exponential
title: |
  矩阵指数
goal: |
  会用矩阵指数$e^{tA}$写出线性方程组的解，并在矩阵不能对角化时用若尔当形计算它。
prerequisites: [math.ode.eigen-solutions, math.linear-algebra.jordan-form, math.calculus.power-series-calculus]
minutes: 28
summary: |
  $e^{tA}=\sum\frac{t^kA^k}{k!}$，$\vb x=e^{tA}\vb x_0$；不能对角化时用若尔当形算。
status: reviewed
---

## 这一节要回答的问题

吃下一片药。药从肠胃进入血液，快慢和肠胃里还剩的量成正比。血液里的药又不断排出体外，快慢和血液里的量成正比。碰巧两处的比例系数一样，都是每小时$0.5$。

血里的药先升后降。可照[用特征值解线性方程组](lesson:math.ode.eigen-solutions)的办法去解，只找得到一个方向的特征向量（eigenvector）。它给出的解，是肠胃里没有药，血里的药一路下降。先升后降的解藏在哪里，血里的药什么时候最多？

## 讲解

### 定义

一个方程${x'=ax}$、${x(0)=x_0}$的解是${x=e^{at}x_0}$。方程组${\vb x'=A\vb x}$能不能也写成${\vb x=e^{tA}\vb x_0}$？先得说清楚，矩阵放在指数上是什么意思。

数的指数函数可以写成级数，见[泰勒级数](lesson:math.calculus.taylor-series#thm-exp-sin-cos-series)：

$$
e^a=1+a+\frac{a^2}{2!}+\frac{a^3}{3!}+\cdots .
$$

右边只用到加法、乘方和数乘，这些方阵都有。

::anchor{id="def-matrix-exponential"}
对$n\times n$的矩阵$A$（实的或复的），级数$I+A+\frac{A^2}{2!}+\frac{A^3}{3!}+\cdots=\sum_{k=0}^{\infty}\frac{A^k}{k!}$叫作$A$的:term[矩阵指数]{id="math.ode.matrix-exponential"}（matrix exponential），记作$e^A$；把$A$换成$tA$，就得到$e^{tA}=\sum_{k=0}^{\infty}\frac{t^kA^k}{k!}$。

读法：把$e^a$的级数里的数换成矩阵，把 1 换成单位矩阵$I$。

为什么这样定义：指数函数最要紧的性质，是求导以后等于自己的常数倍。下面会看到，这样定义的$e^{tA}$求导以后正好等于$Ae^{tA}$。

级数对每个方阵都收敛。设$A$的元素的绝对值都不超过$M$。归纳可知，${k\ge1}$时$A^k$的元素的绝对值都不超过$n^{k-1}M^k$。所以$e^{tA}$的每个元素，各项的绝对值都不超过

$$
\frac{(nM|t|)^k}{k!}\qquad(k=0,1,2,\dots) .
$$

这些数加起来是$e^{nM|t|}$。由比较判别法（comparison test），每个元素的级数都绝对收敛（absolutely convergent）。

边界情况：

- ${A=O}$时，${e^{tA}=I}$。
- ${A=\operatorname{diag}(\lambda_1,\dots,\lambda_n)}$时，$A^k$是主对角元为$\lambda_i^k$的对角矩阵。所以${e^{tA}=\operatorname{diag}(e^{\lambda_1t},\dots,e^{\lambda_nt})}$。

### 性质

::anchor{id="thm-matrix-exponential"}
**:term[矩阵指数]{id="math.ode.matrix-exponential"}的性质**　(1) $\frac{\dd}{\dd t}e^{tA}=Ae^{tA}=e^{tA}A$；(2) 若$AB=BA$，则$e^{A+B}=e^Ae^B$，特别地$e^{(s+t)A}=e^{sA}e^{tA}$，并且$e^{tA}$可逆，逆矩阵是$e^{-tA}$；(3) $P$可逆时$e^{PBP^{-1}}=Pe^BP^{-1}$。

读法：求导和数的指数函数一样。相加变相乘也一样，但要两个矩阵可以交换次序。换一组基，指数也跟着照样换。

:::proof
**证明思路**：(1) $e^{tA}$的每个元素都是$t$的幂级数（power series），处处收敛。所以可以[逐项求导](lesson:math.calculus.power-series-calculus#thm-termwise)（term-by-term differentiation）：

$$
\sum_{k\ge1}\frac{kt^{k-1}A^k}{k!}=A\sum_{k\ge1}\frac{t^{k-1}A^{k-1}}{(k-1)!}=Ae^{tA} .
$$

$A$也可以提到右边，得$e^{tA}A$。

(2) 令${X(t)=e^{t(A+B)}}$，${Y(t)=e^{tA}e^{tB}}$。$B$和每个$A^k$可交换，所以和$e^{tA}$可交换。于是

$$
Y'=Ae^{tA}e^{tB}+e^{tA}Be^{tB}=(A+B)Y .
$$

$X$也满足${X'=(A+B)X}$，并且${X(0)=Y(0)=I}$。对每一列用[解的结构](lesson:math.ode.first-order-systems#thm-linear-system-space)里的唯一性，得${X\equiv Y}$。复矩阵时，把实部和虚部分开写，仍是实的线性方程组，唯一性照样成立。取${t=1}$，就是要证的式子。

$sA$和$tA$可交换，所以${e^{(s+t)A}=e^{sA}e^{tA}}$。再取${s=-t}$，得${e^{-tA}e^{tA}=e^O=I}$，所以$e^{tA}$可逆。

(3) 由${(PBP^{-1})^k=PB^kP^{-1}}$，逐项相加得到。
:::

两个数总能交换，所以数的${e^{a+b}=e^ae^b}$不需要条件。矩阵不可交换时，$e^{A+B}$一般不等于$e^Ae^B$（第 7 题）。

### 方程组的解

::anchor{id="thm-exp-solution"}
**用:term[矩阵指数]{id="math.ode.matrix-exponential"}写出解**　:term[初值问题]{id="math.ode.initial-value-problem"}（initial value problem）$\vb x'=A\vb x$、$\vb x(t_0)=\vb x_0$的唯一解是$\vb x(t)=e^{(t-t_0)A}\vb x_0$；$e^{tA}$是满足$\Phi(0)=I$的:term[基本解矩阵]{id="math.ode.fundamental-matrix"}（fundamental matrix）。

读法：$e^{tA}$把$0$时刻的状态送到$t$时刻的状态。它和一个方程的${x=e^{at}x_0}$样子相同，只是$a$换成了矩阵。

:::proof
**证明思路**：由矩阵指数的性质 (1)，${\vb x'=Ae^{(t-t_0)A}\vb x_0=A\vb x}$。又${\vb x(t_0)=I\vb x_0=\vb x_0}$。由唯一性，它就是那个解。

$e^{tA}$的第$i$列，是从标准基（standard basis）向量$\vb e_i$出发的解。这些解在${t=0}$处的值线性无关，所以$e^{tA}$是基本解矩阵。
:::

$A$是复矩阵时，定义和性质都不变。量子力学就要用复的矩阵指数。有限维、$H$不随时间变时，:term[时间演化算符]{id="physics.quantum-mechanics.time-evolution-operator"}（time evolution operator）是${U(t)=e^{-iHt/\hbar}}$。见以后的[薛定谔绘景与海森伯绘景](lesson:physics.quantum-mechanics.heisenberg-picture)。

### 计算矩阵指数

$A$能对角化（diagonalize）时，${A=PDP^{-1}}$。由性质 (3)，

$$
e^{tA}=Pe^{tD}P^{-1} .
$$

$e^{tD}$的主对角元是$e^{\lambda_it}$。这和[用特征值解线性方程组](lesson:math.ode.eigen-solutions#thm-decoupling)的解耦（decoupling）是一回事。

不能对角化时，用[若尔当标准形](lesson:math.linear-algebra.jordan-form#thm-jordan)（Jordan canonical form）${A=PJP^{-1}}$，必要时用复数。$J$由若尔当块（Jordan block）沿主对角线排成。$J$的乘方是各块分别乘方，所以$e^{tJ}$也是各块分别取指数，照原样排好。

有几块、每块几阶，[算秩就知道](lesson:math.linear-algebra.jordan-form#thm-jordan-block-sizes)。剩下的只是会算一块的指数。

::anchor{id="thm-jordan-exponential"}
**若尔当块的指数**　设$J=\lambda I+N$是$m$阶的若尔当块，$N$的主对角线上方一条斜线上是$1$、其余是$0$，满足$N^m=O$。则$e^{tJ}=e^{\lambda t}\Bigl(I+tN+\frac{t^2N^2}{2!}+\dots+\frac{t^{m-1}N^{m-1}}{(m-1)!}\Bigr)$；例如${m=2}$时$e^{tJ}=e^{\lambda t}\begin{pmatrix}1&t\\0&1\end{pmatrix}$。

读法：除了$e^{\lambda t}$，还多乘上$t$的多项式。块有$m$阶，多项式就到$t^{m-1}$为止。

:::proof
**证明思路**：$\lambda I$和任何矩阵都可交换。由:term[矩阵指数]{id="math.ode.matrix-exponential"}的性质 (2)，

$$
e^{tJ}=e^{\lambda tI}e^{tN}=e^{\lambda t}e^{tN} .
$$

$N$是幂零矩阵（nilpotent matrix），${N^m=O}$。所以$e^{tN}$的级数到$N^{m-1}$那一项就停了，只是有限项之和。
:::

所以在复数范围里特征向量也不够$n$个时，$e^{tA}$里会出现$te^{\lambda t}$这样的项。块有三阶以上时，还会出现$t^2e^{\lambda t}$。这正是[常系数齐次线性方程](lesson:math.ode.constant-coefficients#thm-constant-coefficients)里重根带来的$xe^{rx}$。

边界情况：只在实数范围里不能对角化，不会多出$t$。特征值不是实数、又两两不同时，$e^{tA}$里只有正弦、余弦和指数，例 1 就是这样。

二重的特征值（eigenvalue）$\lambda$只有一个特征向量方向$\vb v$时，也可以不求$P$。取广义特征向量（generalized eigenvector）$\vb w$，使${(A-\lambda I)\vb w=\vb v}$。除了$e^{\lambda t}\vb v$，$e^{\lambda t}(\vb w+t\vb v)$就是另一个解，证明见第 6 题。

### 回到那片药

设肠胃里、血液里的药量是$x_1$、$x_2$，以一片药的量为单位，$t$以小时计。照开头说的，

$$
\vb x'=\begin{pmatrix}-0.5&0\\0.5&-0.5\end{pmatrix}\vb x,\qquad\vb x(0)=\begin{pmatrix}1\\0\end{pmatrix}.
$$

特征值只有$-0.5$，特征向量只有$(0,1)$的倍数，不够两个。把矩阵拆成$-0.5I+N$，$N=\begin{pmatrix}0&0\\0.5&0\end{pmatrix}$。它满足${N^2=O}$，而且和$-0.5I$可交换，所以

$$
e^{tA}=e^{-0.5t}(I+tN)=e^{-0.5t}\begin{pmatrix}1&0\\0.5t&1\end{pmatrix}.
$$

第一列就是要找的解：${x_1=e^{-0.5t}}$，${x_2=0.5t\,e^{-0.5t}}$。先升后降，靠的正是多出来的因子$t$。开始时，因子$t$让它增大。后来$e^{-0.5t}$占了上风。

求导得${x_2'=0.5(1-0.5t)e^{-0.5t}}$，它在${t=2}$时由正变负。所以吃药$2$小时以后，血里的药最多，约是一片药的$37\%$（$e^{-1}$）。那时肠胃里也还剩这么多。这是简化的模型，真实的药两个系数一般不相等。

## 几何图像

:::anim{component="phase-portrait"}
system: { x: "l*x + y", y: "l*y" }
range: { x: [-3, 3], y: [-3, 3] }
dt: 0.01
initial:
  - [2.5, 0]
  - [-2.5, 0]
  - [-2.5, 2]
  - [2.5, -2]
  - [0, 2]
  - [0, -2]
  - [-1, 2]
  - [1, -2]
sliders:
  - name: l
    min: -1
    max: 1
    step: 0.25
    default: -0.5
    label: |
      特征值$\lambda$
:::

这是${\vb x'=J\vb x}$，$J=\begin{pmatrix}\lambda&1\\0&\lambda\end{pmatrix}$只有一个特征向量方向$(1,0)$。从$(x_0,y_0)$出发的解是${e^{\lambda t}(x_0+ty_0,\ y_0)}$。拖动$\lambda$，比较:term[轨线]{id="math.ode.trajectory"}（trajectory）的样子：

- ${\lambda<0}$：所有轨线都进入原点，而且都贴着横轴进入。只有横轴上的两条是直的。
- ${\lambda>0}$：所有轨线都离开原点，从原点出来时也贴着横轴。
- ${\lambda=0}$：$e^{tJ}=\begin{pmatrix}1&t\\0&1\end{pmatrix}$。横轴上的点都不动。其余的点沿水平线匀速移动，上半平面向右，下半平面向左。

## 例题

### 例 1　旋转

求$e^{tA}$，$A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$，并说明${\vb x'=A\vb x}$的解在做什么。

**为什么想到这么做**：$A$的幂有规律。${A^2=-I}$，于是${A^3=-A}$，${A^4=I}$，以后重复。级数可以按偶次项、奇次项分开求和。

**推导**：偶次项和奇次项分别是

$$
\begin{aligned}
\Bigl(1-\frac{t^2}{2!}+\frac{t^4}{4!}-\cdots\Bigr)I&=(\cos t)I,\\
\Bigl(t-\frac{t^3}{3!}+\frac{t^5}{5!}-\cdots\Bigr)A&=(\sin t)A.
\end{aligned}
$$

所以

$$
e^{tA}=(\cos t)I+(\sin t)A=\begin{pmatrix}\cos t&-\sin t\\\sin t&\cos t\end{pmatrix}.
$$

它把向量逆时针旋转$t$弧度。所以${\vb x'=A\vb x}$的解，只要不恒为零，就绕着原点匀速转动。方向是逆时针，每单位时间转$1$弧度。

这和复数里的${e^{it}=\cos t+i\sin t}$是同一件事：$A$作用在平面上，正像乘以$i$。

### 例 2　特征向量不够

设$A=\begin{pmatrix}3&-1\\1&1\end{pmatrix}$。求$e^{tA}$，并解$\vb x'=A\vb x$、$\vb x(0)=(1,0)$。

**为什么想到这么做**：特征多项式（characteristic polynomial）是${(3-\lambda)(1-\lambda)+1=(\lambda-2)^2}$，特征值$2$是二重的。$A-2I=\begin{pmatrix}1&-1\\1&-1\end{pmatrix}$的秩（rank）是$1$，只有一个特征向量方向，不能对角化。把$A$拆成$2I+N$，看$N$是不是幂零的。

**推导**：${N=A-2I}$，直接相乘得${N^2=O}$。$2I$和$N$可交换，所以

$$
e^{tA}=e^{2t}e^{tN}=e^{2t}(I+tN)=e^{2t}\begin{pmatrix}1+t&-t\\t&1-t\end{pmatrix}.
$$

所求的解是它的第一列，

$$
\vb x=e^{tA}(1,0)=e^{2t}(1+t,\ t) .
$$

验算：$\vb x'$是$e^{2t}(3+2t,\ 1+2t)$。$A\vb x$是$e^{2t}(3+3t-t,\ 1+t+t)$，两者相等。

解里除了$e^{2t}$，还多出了$te^{2t}$。从特征向量$(1,1)$上出发就没有它：${e^{tA}(1,1)=e^{2t}(1,1)}$，仍沿直线走。

## 常见误区

- 「$e^A$就是把$A$的每个元素取指数。」对角矩阵也只是主对角元取指数，主对角线外的$0$仍是$0$，不是${e^0=1}$。一般要按级数算，例 1 的$e^{tA}$里就出现了$\cos t$、$\sin t$。
- 「${e^{A+B}=e^Ae^B}$总成立。」${AB=BA}$时才保证成立，不可交换时一般不成立（第 7 题）。
- 「:term[矩阵指数]{id="math.ode.matrix-exponential"}只对能对角化的矩阵有定义。」级数对任何方阵都收敛。不能对角化时，用若尔当形来算。
- 「特征值有重复，解里就一定出现$te^{\lambda t}$。」特征向量够数时，解里只有$e^{\lambda t}$，例如[用特征值解线性方程组](lesson:math.ode.eigen-solutions)例 2。特征向量不够时才会多出$t$。
