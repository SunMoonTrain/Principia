---
id: math.representation-theory.matrix-lie-groups
title: |
  矩阵李群
goal: |
  会识别$\GL(n)$、$\SO(n)$、$\SU(n)$等矩阵李群，说出它们的维数，并判断它们紧不紧、连不连通。
prerequisites: [math.linear-algebra.hermitian-unitary, math.abstract-algebra.isomorphism-theorems, math.topology.heine-borel, math.topology.path-connectedness]
minutes: 118
summary: |
  $\SO(n)$有$\frac{n(n-1)}2$维，紧而连通；$\SU(2)$就是球面$S^3$。
status: reviewed
---

## 这一节要回答的问题

在平面上转一下，说清转了多少，只要一个数。在空间里转一下，要三个数：两个说转轴朝哪边，一个说转了多少。

设想一个四维的世界。那里的一次转动，要几个数才说得清？照着一、三猜下去，多半猜四或者五。

## 讲解

### 数一数转动

空间里绕原点的转动，写成矩阵是三阶正交矩阵（orthogonal matrix），行列式（determinant）为$1$。见[正交矩阵与正交变换](lesson:math.linear-algebra.orthogonal-matrices)。九个数排成三行三列，却不能随便填。它们要满足${R\T R=I}$，说的是每一列长度是$1$，不同的两列互相垂直。

先不管行列式，数一数条件。三列各要一条长度，共 3 条。三列两两垂直，又是 3 条。9 个数去掉 6 条，还剩 3 个，正好是空间里的三个数。

$n$维里照样数。$n$列各有一条长度，两列两列地挑，有$\frac{n(n-1)}2$对要垂直。

| 维数$n$ | 矩阵里的数 | 长度的条件 | 垂直的条件 | 还剩 |
| --- | --- | --- | --- | --- |
| 2 | 4 | 2 | 1 | 1 |
| 3 | 9 | 3 | 3 | 3 |
| 4 | 16 | 4 | 6 | 6 |

所以四维的转动要六个数，不是四个，也不是五个。

六从哪里来？最简单的转动，只在一个平面里转：$xy$平面里转一下，动的只有这两个坐标。四根轴两两配对，配得出 6 个坐标平面，每个平面里各能转一个角。四维里，几个平面里的转动还可以合起来做。

空间里的三根轴，配得出 3 个坐标平面。每个平面恰好剩下一根轴不动，于是我们习惯说「绕着$z$轴转」。平面的个数和轴的根数，只在三维里凑巧相等。

这样数有一个漏洞：一条条件，不一定正好抵掉一个数。条件重复了，就抵不够。式子特别了，又会抵过头：平面上的${x^2+y^2=0}$只有一条，照这样数该剩 1 个数，其实只剩原点一个点。所以上面的 3 和 6 还要另外坐实，后面用凯莱的参数式来做。

### 矩阵李群

转动能一点一点连续地变。把这样的群单独挑出来研究，要先说清挑哪些。

全体$n$阶可逆复矩阵对乘法组成群（group），叫作一般线性群（general linear group），记作$\GL(n,\C)$。元素都是实数的那些组成它的子群（subgroup）$\GL(n,\R)$。

来看平面转动的一部分：转角是有理数度的那些。两个有理数之和、相反数还是有理数，所以它们组成$\GL(2,\R)$的子群。可是转 1.4 度、1.41 度、1.414 度……都在里面，一步步凑近的$\sqrt2$度却不在。这个群处处是洞。

::anchor{id="def-matrix-lie-group"}
设$G$是$\GL(n,\C)$的子群。如果$G$里的一列矩阵不论怎样取，只要逐个元素收敛（convergence）到一个可逆矩阵$A$，就有${A\in G}$，那么$G$叫作:term[矩阵李群]{id="math.representation-theory.matrix-lie-group"}（matrix Lie group）。

逐个元素收敛，是说每个位置上的数列都收敛到$A$在那个位置上的数。读法：凑得到任意近的可逆矩阵，自己也在里面。

为什么要第二条：从转$0$度连续地转到转$1$度，中途一定经过无理数度。只许转有理数度时，一步也迈不出去。以后要研究的，正是从$I$出发能往哪些方向走，所以不能处处是洞。

边界情况：

- 极限不可逆时，定义不管。$\begin{pmatrix}1&0\\0&\frac1k\end{pmatrix}$在$k$变大时收敛到$\begin{pmatrix}1&0\\0&0\end{pmatrix}$。它已经不在$\GL(2,\C)$里，不妨碍$\GL(2,\C)$自己是矩阵李群。
- 只有有限个元素的矩阵群也算，例如$\{I,-I\}$。有限个矩阵里取一列，收敛的话，极限就是其中一个。

李（Sophus Lie）是 19 世纪的挪威数学家。一般的李群（Lie group）是:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}（smooth manifold），带着光滑的乘法。这里只讲由矩阵组成的，用不到流形。

### 一张名单

常见的几个，除了一般线性群自己，都是用等式从可逆矩阵里挑出来的。$U\HT$是$U$的共轭转置（conjugate transpose）。

::anchor{id="def-classical-groups"}
$n$阶正交矩阵组成:term[正交群]{id="math.representation-theory.orthogonal-group"}（orthogonal group）$\mathrm O(n)$，$n$阶酉矩阵（unitary matrix）组成:term[酉群]{id="math.representation-theory.unitary-group"}（unitary group）$\mathrm U(n)$。两者里行列式为$1$的，分别组成特殊正交群（special orthogonal group）$\SO(n)$和特殊酉群（special unitary group）$\SU(n)$。行列式为$1$的$n$阶矩阵组成:term[特殊线性群]{id="math.representation-theory.special-linear-group"}（special linear group），元素取实数、取复数，分别记作$\SL(n,\R)$、$\SL(n,\C)$。

| 群 | 条件 | 守住了什么 |
| --- | --- | --- |
| $\GL(n,\R)$ | 实的，${\det A\ne0}$ | 不压扁 |
| $\SL(n,\R)$ | 实的，${\det A=1}$ | 体积，不翻成镜像 |
| $\mathrm O(n)$ | 实的，${R\T R=I}$ | 长度 |
| $\SO(n)$ | 再加${\det R=1}$ | 长度，不翻成镜像 |
| $\mathrm U(n)$ | 复的，${U\HT U=I}$ | 复向量的长度 |
| $\SU(n)$ | 再加${\det U=1}$ | 复向量的长度，和行列式 |

它们都是:term[矩阵李群]{id="math.representation-theory.matrix-lie-group"}。

:::proof
**证明**：正交矩阵、酉矩阵的乘积和逆仍是正交矩阵、酉矩阵，见[正交矩阵](lesson:math.linear-algebra.orthogonal-matrices#def-orthogonal-matrix)和[酉矩阵](lesson:math.linear-algebra.hermitian-unitary#def-unitary)。行列式把乘积变成乘积，所以行列式为$1$的也对乘积和逆封闭。于是它们都是子群。

再看极限。乘积和行列式只用元素的加法、乘法算出来，转置只换位置，取共轭也不影响收敛。所以在${R_k\T R_k=I}$、${U_k\HT U_k=I}$、${\det A_k=1}$两边取极限，等式照样成立。

实数列的极限是实数，所以实矩阵的极限还是实矩阵。$\GL(n,\R)$只要求实数和可逆，而定义里的极限本来就可逆。
:::

读法：用等号写的条件，取极限以后还是等号。

### 维数

圆周上的点，要一个数就说得清。球面上的点要两个，例如经度和纬度。群里的元素也这样数，只看靠近$I$的那些就够。

矩阵的元素排成一列，就是一个点。$n$阶实矩阵是$\R^{n^2}$的点。一个复数算两个实数，所以$n$阶复矩阵是$\R^{2n^2}$的点。矩阵群取子空间拓扑（subspace topology），近、连续、开集（open set）都照这个意思说。

::anchor{id="def-dimension-near-identity"}
设$G$是:term[矩阵李群]{id="math.representation-theory.matrix-lie-group"}。如果$G$有一个含$I$的开集，和$\R^d$里一个含原点的开集同胚（homeomorphic），就说$G$的维数（dimension）是$d$。

读法：靠近$I$的元素，用$d$个能独立变化的实数恰好说清，数变一点，矩阵也只变一点。$\SO(2)$里靠近$I$的转动，用一个小角说清，所以它是 1 维的。

为什么只看$I$附近：取定${A\in G}$，每个元素都左乘$A$。$I$附近就搬到了$A$附近。这个映射和它的逆都连续。所以群里处处一个样，在$I$附近数一次就够。

边界情况：只有有限个元素的群，$I$自己就是一个开集，维数是$0$。每个矩阵李群都有维数，这在[李代数与指数映射](lesson:math.representation-theory.lie-algebras)里说明。同一个群数不出两个不同的$d$，这是拓扑的定理，这里不证。

::anchor{id="thm-count-dimension"}
**定理**　$\GL(n,\R)$是$n^2$维，$\SL(n,\R)$是$n^2-1$维。:term[正交群]{id="math.representation-theory.orthogonal-group"}$\mathrm O(n)$和$\SO(n)$都是$\frac{n(n-1)}2$维。:term[酉群]{id="math.representation-theory.unitary-group"}$\mathrm U(n)$是$n^2$维，$\SU(n)$是$n^2-1$维。维数都按实数算。

:::proof
**证明思路**：$\GL(n,\R)$。靠近$I$的矩阵，行列式靠近$1$，都可逆。$n^2$个数可以各自稍稍变动。

:term[特殊线性群]{id="math.representation-theory.special-linear-group"}$\SL(n,\R)$。除右下角那个数以外，别的数在$I$附近随便取。按最后一行展开，行列式是右下角那个数的一次函数。

这个一次函数的系数，是左上角$n-1$阶的行列式，靠近$1$，不是$0$。所以${\det A=1}$恰好定出右下角的数，剩下$n^2-1$个。

$\mathrm O(n)$。长度有$n$条，垂直有$\frac{n(n-1)}2$条，合起来是$\frac{n(n+1)}2$条。从$n^2$里减去，剩$\frac{n(n-1)}2$。

正交矩阵的行列式不是$1$就是$-1$。靠近$I$时，它只能是$1$。所以在$I$附近，$\SO(n)$和$\mathrm O(n)$是同一批矩阵，维数一样。

$\mathrm U(n)$。一共有$2n^2$个实数。每列长度是$1$，这是$n$条实数等式。两列垂直是一条复数等式，抵两条实数等式，一共$n(n-1)$条。

于是剩下${2n^2-n-n(n-1)=n^2}$个。

$\SU(n)$。对${U\HT U=I}$取行列式，得${\lvert\det U\rvert=1}$。所以$\det U$只能在单位圆上动，由一个角说清。要它等于$1$，再去掉一个。
:::

同样添一条${\det=1}$，$\mathrm U(n)$少了一维，$\mathrm O(n)$一维也没少。因为在$\mathrm O(n)$里，这一条只是从两种可能里挑一种。在$\mathrm U(n)$里，它是从一整圈里挑一点。

$\mathrm O(n)$、$\mathrm U(n)$、$\SU(n)$的数法都用了「减去条件」，还欠着「每条条件正好抵掉一个数」。前两个在凯莱的参数式里补上。$\SU(2)$在讲三维球面时补上，一般的$\SU(n)$归[李代数与指数映射](lesson:math.representation-theory.lie-algebras)。

2015 年，有人做成一块光学芯片，6 路光进，6 路光出。不计损耗时，光穿过它，相当于乘一个六阶酉矩阵。$\mathrm U(6)$是 36 维。每一路出口处的:term[相位]{id="physics.oscillations-waves.phase"}（phase）不去管它，去掉 6 个，还剩 30 个。

芯片上可调的移相器（phase shifter），正好装了 30 个。少一个，就有做不出的矩阵，道理和后面机器人的关节一样。

### 凯莱的参数式

九个数受六条条件牵着，不好随便填。最好换一组没有条件的数，来写出转动。这组数藏在一个菱形里。

转动$R$不改变长度，所以$\vb x$和$R\vb x$是一个菱形的两条边。菱形的两条对角线是${\vb x+R\vb x}$和${\vb x-R\vb x}$，它们互相垂直：

$$
(\vb x+R\vb x)\cdot(\vb x-R\vb x)=\lvert\vb x\rvert^2-\lvert R\vb x\rvert^2=0 .
$$

把第一条对角线记作${\vb y=(I+R)\vb x}$。$I+R$可逆时，$\vb x$由$\vb y$定出，第二条对角线就是

$$
\vb x-R\vb x=(I-R)(I+R)^{-1}\vb y .
$$

把乘在$\vb y$前面的矩阵记作$S$。不论$\vb y$是什么，$S\vb y$总和$\vb y$垂直。

这样的$S$长什么样？取${\vb y=\vb e_i}$，得到对角元$s_{ii}$都是$0$。再取${\vb y=\vb e_i+\vb e_j}$，得到${s_{ij}+s_{ji}=0}$。所以${S\T=-S}$，这叫反对称矩阵（antisymmetric matrix）。

要找的数就在$S$里。对角线以下由以上的定下来，以上的$\frac{n(n-1)}2$个随便填，彼此没有牵连。个数和前面数出来的正好一样。

现在倒过来，由$S$求$R$。把${S(I+R)=I-R}$整理成${(I+S)R=I-S}$。$I+S$可逆的话，两边左乘它的逆，就得到$R$。

在平面里试一遍。取$S=\begin{pmatrix}0&s\\-s&0\end{pmatrix}$，算${(I+S)^{-1}(I-S)}$：

$$
\frac1{1+s^2}\begin{pmatrix}1&-s\\s&1\end{pmatrix}\begin{pmatrix}1&-s\\s&1\end{pmatrix}=\frac1{1+s^2}\begin{pmatrix}1-s^2&-2s\\2s&1-s^2\end{pmatrix}.
$$

两列的长度都是$1$，互相垂直，行列式也是$1$。它是转动，转角$\theta$满足${\tan\frac\theta2=s}$。在菱形上也看得见：第二条对角线和第一条的长度之比，正是半个转角的正切的绝对值。

$s$跑遍全体实数，转角跑遍$-180^\circ$到$180^\circ$之间，只差半圈那一个。

1846 年，凯莱（Arthur Cayley）写出了这个式子，$n$是几都管用。

::anchor{id="thm-cayley-parametrization"}
**定理（凯莱参数式，Cayley parametrization）**　设$S$是$n$阶实反对称矩阵，则$I+S$可逆，${R=(I-S)(I+S)^{-1}}$属于$\SO(n)$，并且$-1$不是$R$的特征值（eigenvalue）。反过来，$\SO(n)$里不以$-1$为特征值的每个$R$，恰好由一个实反对称矩阵这样写出，它是${S=(I-R)(I+R)^{-1}}$。

读法：随便填$\frac{n(n-1)}2$个数，就得到一个转动，填得不同，转动也不同。空间里到底有哪些转动写不出，留给第 6 题。

:::proof
**证明**：先证$I+S$可逆。$\vb x\cdot S\vb x$是一个数，转置以后不变，又因为${S\T=-S}$而变号，所以是$0$。假如${(I+S)\vb x=\vb 0}$，两边和$\vb x$作点积，得${\lvert\vb x\rvert^2=0}$。所以$\vb x$只能是零向量，$I+S$可逆。

再证$R$是正交矩阵。$I-S$和$I+S$可以交换次序相乘，和它们的逆也可以。又因为${S\T=-S}$，所以

$$
R\T=(I+S\T)^{-1}(I-S\T)=(I-S)^{-1}(I+S).
$$

乘起来，次序可以换，

$$
R\T R=(I-S)^{-1}(I+S)(I-S)(I+S)^{-1}=I .
$$

行列式也对：${I-S=(I+S)\T}$，两者的行列式相同，所以${\det R=1}$。再看

$$
R+I=\bigl((I-S)+(I+S)\bigr)(I+S)^{-1}=2(I+S)^{-1}.
$$

它可逆，所以$-1$不是$R$的特征值。

反过来，设${R\in\SO(n)}$，$-1$不是它的特征值，$I+R$就可逆。要${R=(I-S)(I+S)^{-1}}$，就是要${R(I+S)=I-S}$，整理成

$$
(I+R)S=I-R,\qquad S=(I+R)^{-1}(I-R).
$$

所以$S$至多一个。两个因子可以交换，它就是${(I-R)(I+R)^{-1}}$。再验它反对称。用${R\T=R^{-1}}$，

$$
S\T=(I-R^{-1})(I+R^{-1})^{-1}=(R-I)(R+I)^{-1}=-S .
$$

中间一步，两个括号里各提出一个$R^{-1}$，正好消掉。$S$反对称，$I+S$就可逆，上面的整理可以倒着走，$R$确实写得出来。
:::

这就坐实了$\mathrm O(n)$、$\SO(n)$的维数。$I$对应${S=O}$。设$R$是靠近$I$的正交矩阵，它的行列式是$1$。$I+R$靠近$2I$，也可逆，所以一个也没漏。

来回两个式子只用到四则运算，分母不为$0$，都连续。

酉矩阵要改一处：把「反对称」换成反厄米（anti-Hermitian），也就是${S\HT=-S}$。这时$\vb x\HT S\vb x$取共轭就变号，所以它不一定是$0$，但实部是$0$。假如${(I+S)\vb x=\vb 0}$，就有${\lvert\vb x\rvert^2+\vb x\HT S\vb x=0}$，看实部，$\vb x$还是零向量。

其余的计算照搬，给出靠近$I$的全部酉矩阵，只是行列式不一定是$1$。

反厄米矩阵的对角元实部是$0$，各剩一个实数，共$n$个。对角线以上有$\frac{n(n-1)}2$个随便取的复数。合起来是$n^2$个实数，$\mathrm U(n)$的维数也坐实了。

### 其实是同一个群

平面上的转动、单位圆上的复数，看上去是两回事，乘起来却一模一样。

::anchor{id="thm-circle-and-determinant"}
**定理**　(1) ${\SO(2)\cong\mathrm U(1)\cong\R/\Z}$，$\mathrm U(1)$就是圆周群（circle group）$S^1$。(2) ${\GL(n,\R)/\SL(n,\R)}$同构（isomorphism）于非零实数的乘法群。(3) ${\mathrm U(n)/\SU(n)\cong\mathrm U(1)}$。

:::proof
**证明**：(1) 一阶:term[酉群]{id="math.representation-theory.unitary-group"}的元素是满足${\bar uu=1}$的复数$u$，也就是单位圆上的点。转$\theta$的矩阵对应$e^{i\theta}$。接连转两次，角相加，单位圆上的数相乘，角也相加，所以这是同构。${\R/\Z\cong S^1}$见[同态基本定理](lesson:math.abstract-algebra.isomorphism-theorems#thm-r-mod-z)。

(2) 行列式把乘积变成乘积，所以它是从$\GL(n,\R)$到非零实数乘法群的同态（homomorphism）。它的核（kernel）是行列式为$1$的矩阵，正是$\SL(n,\R)$。对角元是$c,1,\dots,1$的对角矩阵（diagonal matrix），行列式是$c$，所以它是满射（surjective）。由[同态基本定理](lesson:math.abstract-algebra.isomorphism-theorems#thm-first-isomorphism)即得。

(3) 酉矩阵的行列式在单位圆上。同样的对角矩阵，把$c$换成$e^{i\theta}$，仍是酉矩阵。所以行列式是${\mathrm U(n)\to\mathrm U(1)}$的满同态，核是$\SU(n)$。
:::

读法：(3) 说，把行列式相同的酉矩阵粘成一个，剩下一个圆。少掉的那一维就是这个圆。

$\SU(2)$的样子更出人意料。

::anchor{id="thm-su2-sphere"}
**定理**　$\SU(2)$的元素恰好是$\begin{pmatrix}a&-\bar b\\b&\bar a\end{pmatrix}$，其中$a$、$b$是满足${\lvert a\rvert^2+\lvert b\rvert^2=1}$的复数。

:::proof
**证明**：设${U\in\SU(2)}$，第一列是$(a,b)$，长度是$1$。第二列和它正交。和$(a,b)$正交的向量满足${\bar av_1+\bar bv_2=0}$，这样的向量组成一维的子空间，$(-\bar b,\bar a)$就在里面。所以第二列是$\lambda(-\bar b,\bar a)$。

这时${\det U=\lambda(\lvert a\rvert^2+\lvert b\rvert^2)=\lambda}$。它要等于$1$，所以${\lambda=1}$。

反过来，写成这样的矩阵，两列长度都是$1$，内积是${-\bar a\bar b+\bar b\bar a=0}$，行列式是$1$。所以它属于$\SU(2)$。
:::

写${a=x_1+ix_2}$，${b=x_3+ix_4}$，条件就是${x_1^2+x_2^2+x_3^2+x_4^2=1}$。这是四维空间里的单位球面，记作$S^3$。矩阵和点的对应来回都只是读坐标，所以$\SU(2)$和$S^3$同胚。

白话：行列式为$1$的二阶酉矩阵，一个一个摆开，正好铺满四维空间里的一个球面。靠近$I$时，$x_2,x_3,x_4$可以随便取很小的数，$x_1$跟着定下来。这就坐实了$\SU(2)$是${2^2-1=3}$维。

### 紧不紧

转动再怎么转，矩阵里的数，绝对值都不超过$1$。$\SL(2,\R)$里却有$\begin{pmatrix}t&0\\0&\frac1t\end{pmatrix}$，$t$想取多大就取多大。前一种群装得进一个盒子，后一种会跑到无穷远。

::anchor{id="def-compact-group"}
设$G$是由$n$阶矩阵组成的:term[矩阵李群]{id="math.representation-theory.matrix-lie-group"}。把矩阵的元素排成一列，实矩阵看成$\R^{n^2}$的点，复矩阵看成$\R^{2n^2}$的点。$G$是紧致集（compact set）时，叫作:term[紧群]{id="math.representation-theory.compact-group"}（compact group）。

由[海涅-博雷尔定理](lesson:math.topology.heine-borel#thm-heine-borel)（Heine–Borel theorem），查两条就够：$G$有界（bounded），并且是闭集（closed set）。

读法：群装得进一个盒子，而且一列元素不论收敛到哪里，极限都还在群里。这里的闭集比矩阵李群的定义要求得多。$\GL(1,\R)$是全体非零实数，$\frac1k$收敛到$0$，跑出去了。它是矩阵李群，却不是闭集。

为什么要挑出它们：有限群里，可以把全体元素加起来求平均。紧的群哪怕有无穷多个元素，也能求平均，办法是积分（integral）。$\SU(2)$怎样求，见[SU(2) 的不可约表示](lesson:math.representation-theory.su2-representations)。眼前就用得上的一处，见第 5 题。

::anchor{id="thm-compact-classical"}
**定理**　$\mathrm O(n)$、$\SO(n)$、$\mathrm U(n)$、$\SU(n)$都是紧群。$\GL(n,\R)$、$\GL(n,\C)$都不是。${n\ge2}$时，$\SL(n,\R)$、$\SL(n,\C)$也不是。

:::proof
**证明**：前四个，每列的长度都是$1$。所有元素的平方和是$n$，这些点离原点都是$\sqrt n$，所以有界。它们由等式${R\T R=I}$、${U\HT U=I}$、${\det=1}$挑出，等式在极限下保持，所以是闭集（见[度量空间中的收敛](lesson:math.topology.metric-convergence#thm-closed-sequences)）。

一般线性群里有$tI$，$t$可以任意大，所以无界。${n\ge2}$时，对角元是$t,\frac1t,1,\dots,1$的对角矩阵行列式是$1$，也无界。
:::

### 连不连通

左手手套在空间里怎么转，也转不成右手的，见[道路连通](lesson:math.topology.path-connectedness)第 8 题。翻译过来就是：$\mathrm O(3)$里从$I$出发的道路（path），走不到行列式为$-1$的地方。走得到的是哪些？

::anchor{id="def-identity-component"}
设$G$是:term[矩阵李群]{id="math.representation-theory.matrix-lie-group"}。$G$里能用$G$中的道路和$I$连起来的元素全体，叫作$G$的:term[单位元分支]{id="math.representation-theory.identity-component"}（identity component），记作$G_0$。

「能用道路连起来」是等价关系（equivalence relation），见[道路连通](lesson:math.topology.path-connectedness#thm-path-equivalence)。它把$G$分成若干块，$G_0$是$I$所在的那一块。只有一块，就是道路连通（path-connected）。

读法：$G_0$由那些能从「不动」开始、一点一点做成的变换组成。

对矩阵李群，连通（connected）和道路连通是一回事，下面只说连通。道路连通总是连通的。反过来靠的是群有维数。

$G$里有一个含$I$的开集，和$\R^d$里的一个开球同胚。它道路连通，左乘就搬到每一点。每一点都含在一个道路连通的开集里时，连通就推出道路连通，见[道路连通](lesson:math.topology.path-connectedness)第 6 题。

::anchor{id="thm-identity-component"}
**定理**　$G_0$是$G$的正规子群（normal subgroup）。$A$所在的那一块就是陪集（coset）$AG_0$。

:::proof
**证明**：设$A$、$B$都在$G_0$里。取道路$A(s)$和$B(s)$，都从$I$出发。前一条走到$A$，后一条走到$B$，都不离开$G$。

相乘、求逆都只用四则运算，除以的行列式不为$0$，所以都连续。于是$A(s)B(s)$也是道路，从$I$走到$AB$。$A(s)^{-1}$从$I$走到$A^{-1}$。$G_0$是子群。

再任取${C\in G}$。$CA(s)C^{-1}$还是从$I$出发的道路，走到$CAC^{-1}$。所以$G_0$是正规子群。

最后看$A$所在的那一块，这时$A$是$G$的任意元素。设道路$X(s)$从$A$走到$B$。每一刻左乘$A^{-1}$，就得到从$I$走到$A^{-1}B$的道路。反过来再左乘$A$，又变回来。

所以两者在同一块，就是${A^{-1}B\in G_0}$，也就是${B\in AG_0}$。
:::

白话：各块都是$G_0$乘上一个矩阵搬过去的，长得一个样。认清了$G_0$，再数一数有几块，整个群的样子就有了。

先看两个。转动怎样慢慢退回到不动：一列一列地转正。可逆矩阵怎样慢慢变成$I$，中途又不压扁：在复数里可以绕路走。

::anchor{id="thm-connected-rotations"}
**定理**　$\SO(n)$和$\GL(n,\C)$都连通。

:::proof
**证明**：先看$\SO(n)$，对$n$归纳。$\SO(1)$只有一个元素。设${n\ge2}$，${A\in\SO(n)}$，第一列是单位向量$\vb v$。

取一个含$\vb v$和$\vb e_1$的平面。在这个平面里慢慢转，和它垂直的方向都不动，把$\vb v$转到$\vb e_1$为止。这是$\SO(n)$里的一条道路，记作$Q(s)$。它从$I$出发，终点满足${Q(1)\vb v=\vb e_1}$。

沿道路$Q(s)A$走到终点，第一列成了$\vb e_1$。别的列和它垂直，第一个数都是$0$。所以终点是$\begin{pmatrix}1&0\\0&A'\end{pmatrix}$，其中${A'\in\SO(n-1)}$。由归纳假设，$A'$能连到低一阶的单位矩阵，于是$A$能连到$I$。

再看$\GL(n,\C)$。设$A$可逆，${p(z)=\det\bigl((1-z)I+zA\bigr)}$是$z$的多项式。${p(0)=1}$，${p(1)=\det A\ne0}$，所以$p$不是零多项式，只有有限个根。两个端点都不是根。

从$0$先走直线到$\frac12+iy$，再走直线到$1$。$y$取不同的实数，这些路线除两端以外互不相交。根只有有限个，总有一条路线一个根也碰不到。

让$z$沿它走，$(1-z)I+zA$一直可逆。这就是从$I$到$A$的道路。
:::

后一半也说清了实和复的差别。在实轴上从$0$走到$1$，碰到根就过不去。复平面上有余地，绕开就是。

别的群，借这两个的结论和办法就够了。

::anchor{id="thm-connected-classical"}
**定理**　$\SO(n)$、$\mathrm U(n)$、$\SU(n)$、$\GL(n,\C)$、$\SL(n,\R)$、$\SL(n,\C)$都连通。$\mathrm O(n)$和$\GL(n,\R)$恰好各有两块，由行列式的正负分开。

:::proof
**证明**：$\SO(n)$和$\GL(n,\C)$已经证过。

$\mathrm U(n)$照$\SO(n)$的办法归纳，只多一步。$\mathrm U(1)$是圆，连通。

设${n\ge2}$，第一列的第一个数是$ce^{i\alpha}$，${c\ge0}$。先左乘对角元是$e^{-is\alpha},1,\dots,1$的对角矩阵。走到${s=1}$，这个数就成了$c$。

这时第一列是${c\vb e_1+k\vb w}$，${k=\sqrt{1-c^2}}$，$\vb w$是和前一个向量正交的单位向量。两个系数都是实数，所以像在实平面里一样，在这两个向量之间慢慢转，就把第一列转到$\vb e_1$。和两者都正交的向量不动。剩下的归到$n-1$阶。

$\GL(n,\R)$。由[QR 分解](lesson:math.linear-algebra.gram-schmidt#thm-qr)，${A=QT}$，$Q$是正交矩阵，$T$是对角元为正的上三角矩阵（upper triangular matrix）。$Q\bigl((1-s)T+sI\bigr)$的第二个因子对角元一直为正，所以它可逆，这是从$A$到$Q$的道路。$Q$和$A$的行列式同号。

${\det A>0}$时，${Q\in\SO(n)}$，能连到$I$。${\det A<0}$时，记$D$是对角元为$-1,1,\dots,1$的对角矩阵。$DA$的行列式为正，能连到$I$。每一刻再左乘$D$，就把$A$连到了$D$，所以至多两块。

这两块连不起来。行列式沿道路连续地变，从正变到负，中途要经过$0$，可$\GL(n,\R)$里没有行列式为$0$的矩阵。$\mathrm O(n)$的说法一样，只是不用分解。

最后是:term[特殊线性群]{id="math.representation-theory.special-linear-group"}和$\SU(n)$。里面的矩阵行列式是$1$，照前面证的，能用道路连到$I$，中途的行列式却不一定是$1$。对$\SL(n,\C)$和$\SL(n,\R)$，道路取在同一种数的一般线性群里。对$\SU(n)$，道路取在$\mathrm U(n)$里。

把每一刻的第一列除以那一刻的行列式，行列式就一直是$1$，两端没有变。除以的数不为$0$，所以这仍是道路。在$\mathrm U(n)$里，除以的数模是$1$，得到的还是酉矩阵。
:::

:term[正交群]{id="math.representation-theory.orthogonal-group"}$\mathrm O(n)$的单位元分支是$\SO(n)$。另一块由${\det=-1}$的矩阵组成，它里面没有$I$，不是子群。

### 刚体运动

转动不挪动原点。一件东西在空间里挪动，既转又移：先转$R$，再平移$\vb d$，${\vb x\mapsto R\vb x+\vb d}$。平移不是线性的，可是添上一个恒为$1$的坐标，它就能写成矩阵：

$$
\begin{pmatrix}R&\vb d\\0&1\end{pmatrix}\begin{pmatrix}\vb x\\1\end{pmatrix}=\begin{pmatrix}R\vb x+\vb d\\1\end{pmatrix}.
$$

::anchor{id="def-euclidean-group"}
矩阵$\begin{pmatrix}R&\vb d\\0&1\end{pmatrix}$（${R\in\SO(n)}$，${\vb d\in\R^n}$）全体组成$n$维空间的刚体运动群（group of rigid motions）。它是$n+1$阶的:term[矩阵李群]{id="math.representation-theory.matrix-lie-group"}，维数是${\frac{n(n-1)}2+n=\frac{n(n+1)}2}$。

它确实是群。两个这样的矩阵相乘，得到$\begin{pmatrix}R_1R_2&R_1\vb d_2+\vb d_1\\0&1\end{pmatrix}$，还是这样的矩阵。逆是$\begin{pmatrix}R^{-1}&-R^{-1}\vb d\\0&1\end{pmatrix}$。极限也不会跑出去：$R$的极限在$\SO(n)$里，最下面一行不变。

为什么这样写：运动接连做，就是矩阵相乘，不必另外记平移。边界情况：$\vb d$可以任意大，所以它不紧，但是连通，$R$和$\vb d$各自能慢慢变。

空间里${n=3}$，刚体运动群是 6 维：三个数说朝向，三个数说位置。机器人的手要在一片范围里到任意位置、摆任意朝向。每个关节只有一个可调的量，所以关节至少要六个。工厂里常见的机械臂，正是六个关节。

这里用到手的位置、朝向随关节光滑地变。$k$个数光滑地变，填不满维数比$k$高的一片，这是定理，这里不证。

## 几何图像

![左图是两个分开的圆。上面一个圆用强调色画，里面写着「det = 1：转动」，圆上有一个标着 I 的圆点，圆外有一段箭头，顺着圆的弯向。下面一个圆里面写着「det = −1：翻折」，圆上有一个标着 D 的圆点。两个圆之间画着一条虚线，写着「中间没有路」。左图下方写着 O(2)：两块，每块一个圆。右图上半是三个点 x、y、z 两两相连，3 条线，写着「三维：3 个坐标平面」。右图下半是四个点 x、y、z、w 两两相连，6 条线，写着「四维：6 个坐标平面」。右图下方写着：点是轴，线是两根轴所在的平面](two-circles.svg)

左边是:term[正交群]{id="math.representation-theory.orthogonal-group"}$\mathrm O(2)$的样子。它是 1 维的，有两块，各是一个圆。从$I$出发，沿上面的圆能走到每一个转动，却到不了下面的翻折。$D$是关于横轴的翻折，它在另一块里。

右边把轴画成点，把两根轴所在的坐标平面画成连线。三个点连 3 条线，四个点连 6 条线。数转动的维数，数的是线，不是点。

## 例题

### 例 1　把照片上的纸拉正

手机斜着拍一张纸，照片上的纸是歪的四边形。纸的大小是知道的，例如 A4。在照片上点出纸的四个角，扫描软件就把它拉成端正的长方形。为什么点四个角正好够，点三个却不够？

**为什么想到这么做**：软件要找的是一个变换，它把纸上的位置变成照片上的位置。先认出这种变换组成什么群，数出它的维数。每个角对上，就给出两个数。

**推导**：在纸上取坐标$(X,Y)$。从镜头看，纸上的这一点位于$X\vb u+Y\vb v+\vb w$。前两个向量沿纸的两条边，$\vb w$指向纸的一个角。把三个向量排成三列，得到三阶矩阵$M$，这个位置就是${M(X,Y,1)\T}$。

照片上的一点，只说得出光从哪个方向来，也就是这个向量不计倍数是什么。镜头不在纸所在的平面里时，这三个向量线性无关（linearly independent），$M$可逆。$M$换成${cM}$，照片一点不变。

所以这种变换是$\GL(3,\R)$的元素，只差一个非零倍数的算同一个。全体$cI$（${c\ne0}$）组成正规子群。商掉它，得到平面的射影变换（projective transformation）组成的群。

三阶矩阵乘上$c$，行列式乘上$c^3$。每个非零实数恰有一个实的立方根，所以每一类里恰有一个行列式为$1$的。这个群就是$\SL(3,\R)$，维数是${9-1=8}$。照片上每个角有两个坐标，对上一个角就给两个条件，四个角给 8 个。

个数对得上，还要看是不是真的定得下来。把纸的四个角写成$\vb p_i=(X_i,Y_i,1)$，照片上对应的方向写成$\vb q_i$。没有三个角在一条直线上，所以$\vb p_1,\vb p_2,\vb p_3$线性无关，$\vb q_1,\vb q_2,\vb q_3$也是。于是

$$
\vb p_4=\alpha_1\vb p_1+\alpha_2\vb p_2+\alpha_3\vb p_3,\qquad\vb q_4=\beta_1\vb q_1+\beta_2\vb q_2+\beta_3\vb q_3 .
$$

六个系数都不是$0$，不然就有三个角在一条直线上。要的是${M\vb p_i=\lambda_i\vb q_i}$，倍数$\lambda_i$不为$0$，也不知道。$M$反正可以整个乘一个数，不妨让${\lambda_4=1}$。把第一个式子两边乘上$M$，再和第二个比较，

$$
\lambda_i\alpha_i=\beta_i,\qquad\lambda_i=\frac{\beta_i}{\alpha_i}\qquad(i=1,2,3).
$$

三个倍数都定了，都不是$0$。$M$在$\vb p_1,\vb p_2,\vb p_3$上做什么已经知道，所以恰好定出一个$M$。它把三个线性无关的向量变成线性无关的向量，是可逆的。

只点三个角时，三个倍数随便取。不计整个乘一个数，还有${8-6=2}$个数没有着落。软件拉出来的纸，会有很多种样子。

这个结果说，照片再歪，歪法也只有 8 个数那么多。四个角一对上，纸上别的每一个字该放到哪里，就全都定了。

### 例 2　四个平方数

1748 年，欧拉（Leonhard Euler）写信告诉哥德巴赫（Christian Goldbach）一件怪事。两个数要是都能写成四个平方数之和，它们的乘积也能。例如

$$
15=1^2+1^2+2^2+3^2,\qquad7=1^2+1^2+1^2+2^2 .
$$

把 105 写成四个平方数之和，再说明为什么总办得到。办法里要用到一种矩阵，其中行列式为$1$的正好组成$\SU(2)$。这个群里，离$I$最远的元素是哪个？距离照$\R^8$里的算。

**为什么想到这么做**：四个平方数之和，就是${\lvert a\rvert^2+\lvert b\rvert^2}$，也就是矩阵$\begin{pmatrix}a&-\bar b\\b&\bar a\end{pmatrix}$的行列式。行列式把乘积变成乘积。只要这种矩阵相乘以后还是这种矩阵，乘积就自己写好了。

**推导**：把这个矩阵记作$M(a,b)$，不要求${\lvert a\rvert^2+\lvert b\rvert^2=1}$。直接相乘，

$$
\begin{pmatrix}a&-\bar b\\b&\bar a\end{pmatrix}\begin{pmatrix}c&-\bar d\\d&\bar c\end{pmatrix}=\begin{pmatrix}ac-\bar bd&-(\overline{bc+\bar ad})\\bc+\bar ad&\overline{ac-\bar bd}\end{pmatrix}.
$$

右边正是${M(ac-\bar bd,\ bc+\bar ad)}$。两边取行列式，

$$
\bigl(\lvert a\rvert^2+\lvert b\rvert^2\bigr)\bigl(\lvert c\rvert^2+\lvert d\rvert^2\bigr)=\lvert ac-\bar bd\rvert^2+\lvert bc+\bar ad\rvert^2 .
$$

四个复数的实部、虚部都是整数时，右边两个复数的实部、虚部也是整数。所以总办得到。

现在取${a=1+i}$，${b=2+3i}$，行列式是 15。取${c=1+i}$，${d=1+2i}$，行列式是 7。算出来，

$$
\begin{aligned}
ac-\bar bd&=2i-(8+i)=-8+i,\\
bc+\bar ad&=(-1+5i)+(3+i)=2+6i .
\end{aligned}
$$

所以${105=8^2+1^2+2^2+6^2}$。

两个行列式都是$1$时，乘积的行列式也是$1$。这就直接看出$\SU(2)$对乘法封闭。四维空间里的单位球面$S^3$，上面的点居然可以相乘。

最后看距离。$M(a,b)-I$的四个元素，两个的模是$\lvert a-1\rvert$，两个的模是$\lvert b\rvert$。写${a=x_1+ix_2}$，用${\lvert a\rvert^2+\lvert b\rvert^2=1}$，距离的平方是

$$
2\lvert a-1\rvert^2+2\lvert b\rvert^2=2(1-2x_1+1)=4(1-x_1).
$$

$x_1$最小是$-1$，这时距离最大，是$2\sqrt2$。别的坐标都是$0$，元素是$-I$。

球面上离一点最远的，是它的正对面。$-I$就在$I$的正对面，从$I$往哪个方向一直走，走半圈都到它那里。

## 常见误区

- 「四维的转动也绕着一根轴。」不对。只在$xy$平面里转 30 度，不动的是整个$zw$平面，不是一根轴。再同时在$zw$平面里转 50 度，除了原点，没有一点不动。
- 「添一条${\det=1}$，总是少一维。」对$\GL(n,\R)$和$\mathrm U(n)$是这样。$\mathrm O(n)$的行列式本来就只有$\pm1$，添上这一条，只是从两块里留下一块。
- 「紧和连通是一回事。」两者互不相干。$\mathrm O(2)$紧，却有两块。$\SL(2,\R)$连通，却不紧。
