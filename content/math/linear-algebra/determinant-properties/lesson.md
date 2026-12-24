---
id: math.linear-algebra.determinant-properties
title: |
  行列式的计算与性质
goal: |
  会用行变换和按行展开计算行列式，并使用$\det(AB)=\det A\det B$和「可逆当且仅当行列式不为零」。
prerequisites: [math.linear-algebra.determinant, math.linear-algebra.matrix-inverse]
minutes: 44
summary: |
  行变换化成三角形算行列式；行列式可乘，不为零当且仅当可逆。
status: reviewed
---

## 这一节要回答的问题

照定义展开，一个 20 阶的:term[行列式]{id="math.linear-algebra.determinant"}（determinant）有$20!$项，约$2.4\times10^{18}$项。每秒做十亿次乘法的计算机，要算约 1500 年。

可是同一台计算机，用不了十万分之一秒就能算出它来。项数一点没变，时间省在哪里？

再问两件事。行列式是体积的放大倍数，两个变换先后作用，倍数怎样合起来？行列式和[逆矩阵与转置](lesson:math.linear-algebra.matrix-inverse)里的:term[可逆]{id="math.linear-algebra.invertible"}（invertible）、:term[转置]{id="math.linear-algebra.transpose"}（transpose）又有什么关系？

## 讲解

[行列式：有向面积与体积](lesson:math.linear-algebra.determinant)里，:term[行列式]{id="math.linear-algebra.determinant"}由三条性质确定：

- 它对每一列都是线性的，即:term[多重线性]{id="math.linear-algebra.multilinear"}（multilinear）。
- 有两列相同时为零，即:term[交错]{id="math.linear-algebra.alternating"}（alternating）。
- ${\det I=1}$。

下面的计算方法和性质，都从这三条来。

### 三角矩阵

三阶:term[行列式]{id="math.linear-algebra.determinant"}有六项。可是看这一个：

$$
\det\begin{pmatrix}2&5&7\\0&3&1\\0&0&4\end{pmatrix}.
$$

六项里有五项都乘了$0$，只剩${2\cdot3\cdot4=24}$。零的位置好，行列式就好算。

::anchor{id="def-triangular"}
主对角线（main diagonal）以下的数都是$0$的:term[方阵]{id="math.linear-algebra.square-matrix"}（square matrix）叫作:term[上三角矩阵]{id="math.linear-algebra.upper-triangular-matrix"}（upper triangular matrix），主对角线以上的数都是$0$的叫作下三角矩阵（lower triangular matrix），两者合称三角矩阵（triangular matrix）。

读法：不为零的数，都在主对角线上和它的同一侧。

为什么这样定义：对方阵消元，得到的:term[行阶梯形]{id="math.linear-algebra.row-echelon-form"}（row echelon form）就是上三角矩阵。三角矩阵的行列式又一眼就能看出来，见下面的定理。

边界情况：主对角线上可以有$0$。:term[对角矩阵]{id="math.linear-algebra.diagonal-matrix"}（diagonal matrix）既是上三角矩阵，也是下三角矩阵。

::anchor{id="thm-triangular"}
**三角矩阵的行列式**　三角矩阵的行列式等于主对角线上各数的乘积。

读法：只要还是三角矩阵，主对角线外面的数是多少，都不影响结果。

:::proof
**证明思路**：按[行列式由三条性质确定](lesson:math.linear-algebra.determinant#thm-det-unique)展开，每一项从每一列、每一行各取一个数。先看上三角：

- 第一列只有第$1$行的数可能不为零，只能取$a_{11}$。
- 第二列不能再取第$1$行，剩下的只有第$2$行可能不为零，只能取$a_{22}$。
- 一列一列看下去，每一列都只能取主对角线上的数。

所以可能不为零的只有$a_{11}a_{22}\cdots a_{nn}$这一项。它的行号就是$1,2,\dots,n$，不用交换，符号为正。

下三角时从最后一列倒着取，道理一样。
:::

### 转置与行变换

::anchor{id="thm-det-transpose"}
**:term[转置]{id="math.linear-algebra.transpose"}不变**　$\det A\T=\det A$。

读法：把数表沿主对角线翻过来，:term[行列式]{id="math.linear-algebra.determinant"}不变。

:::proof
**证明思路**：展开式的每一项，是从每一行、每一列各取一个数相乘。转置只是把「行」「列」两个字对调，乘积还是那些乘积。要说明的是符号也不变。

先看三阶的一项$a_{21}a_{32}a_{13}$，它的列号已经是$1,2,3$，行号是$2,3,1$。符号由行号交换几次能排好来定，这里要两次。交换的时候，把因子整个地换位置，列号就跟着动。行号排好以后，这一项成了$a_{13}a_{21}a_{32}$，列号是$3,1,2$。

转置以后看的，正是这个列号的排列。把刚才的两次交换倒着做，列号就又排好了，用的也是两次。所以两边的符号都是正号。

别的项、别的阶数也是这样。同一串交换，正着做排好行号，倒着做排好列号。次数相同，符号就相同。
:::

由这个定理，行列式对每一行也是线性的，有两行相同时也为零。对列说的每一条性质，对行都成立。

::anchor{id="thm-row-ops-det"}
**行变换怎样改变行列式**　交换两行，行列式变号；某一行乘以数$c$，行列式乘以$c$；把一行的倍数加到另一行上，行列式不变。

读法：第三种变换可以随便做。前两种做了要记账，最后把变号和倍数补回去。

:::proof
**证明思路**：对列，这三条在[行列式：有向面积与体积](lesson:math.linear-algebra.determinant)里已经有了。乘以$c$就是:term[多重线性]{id="math.linear-algebra.multilinear"}，另外两条由多重线性和:term[交错]{id="math.linear-algebra.alternating"}推出。

转置以后，行变成列，行列式不变。所以对行也成立。
:::

于是算行列式有了一套固定的做法（例 1）：

- 用:term[初等行变换]{id="math.linear-algebra.elementary-row-operation"}（elementary row operations）把:term[方阵]{id="math.linear-algebra.square-matrix"}化成:term[上三角矩阵]{id="math.linear-algebra.upper-triangular-matrix"}。
- 一边化，一边记下交换了几次行、哪些行乘过什么数。
- 乘出主对角线，再照记下的账改回来：变过几次号就补几次，乘过的数要除掉。

边界情况：化的过程中，某一列找不到:term[主元]{id="math.linear-algebra.pivot"}（pivot）。这时得到的三角矩阵主对角线上有$0$，行列式就是$0$。

现在算开头那笔账。20 阶时消第一列，下面有 19 行，每行做 1 次除法、19 次乘法，共${19\times20}$次。消第二列是${18\times19}$次，这样一列一列做下去，总共

$$
19\times20+18\times19+\dots+1\times2=2660
$$

次。再加上主对角线的 19 次乘法，也不到三千次。每秒十亿次的计算机，约百万分之三秒就做完了。

$20!$项一项也没有漏。消元每造出一个$0$，含这个位置的项就全成了零，行列式却没有变。化成三角形以后，可能不为零的只剩一项。

### 乘积与可逆

::anchor{id="thm-det-product"}
**乘积的:term[行列式]{id="math.linear-algebra.determinant"}**　同阶:term[方阵]{id="math.linear-algebra.square-matrix"}$A$、$B$满足$\det(AB)=\det A\det B$。

读法：两个变换先后作用，体积的放大倍数相乘，正负号也相乘。先作用$B$，体积乘以$|\det B|$。再作用$A$，又乘以$|\det A|$。朝向翻两次，等于没有翻。

:::proof
**证明思路**：固定$A$，把${f(B)=\det(AB)}$看成$B$的各列的函数。由[矩阵乘法的定义](lesson:math.linear-algebra.matrices#def-matrix-product)，$AB$的第$j$列是$A\vb b_j$。于是：

- $A\vb b_j$对$\vb b_j$是线性的，所以$f$满足:term[多重线性]{id="math.linear-algebra.multilinear"}。
- $B$有两列相同时，$AB$也有两列相同，所以$f$满足:term[交错]{id="math.linear-algebra.alternating"}。

把[行列式由三条性质确定](lesson:math.linear-algebra.determinant#thm-det-unique)的展开照搬一遍。唯一的不同是，那里最后用${\det I=1}$，这里要用${f(I)=\det(AI)=\det A}$。所以每一项都多了一个因子$\det A$：

$$
f(B)=f(I)\det B=\det A\det B .
$$
:::

::anchor{id="thm-det-invertible"}
**:term[可逆]{id="math.linear-algebra.invertible"}当且仅当行列式不为零**　方阵$A$可逆，当且仅当$\det A\ne0$；可逆时$\det A^{-1}=\frac1{\det A}$。

读法：算出一个数，就知道一个方阵能不能求逆。这个数只要不是零，大小正负都不要紧。

:::proof
**证明思路**：先设$A$可逆。由乘积的行列式，${\det A\det A^{-1}=\det I=1}$。所以${\det A\ne0}$，两边除以它，就得到$\det A^{-1}$。

再设$A$不可逆。由[可逆与方程组](lesson:math.linear-algebra.matrix-inverse#thm-invertible)，${A\vb x=\vb 0}$有非零解$\vb x$。取一个${x_j\ne0}$，移项再除以$x_j$，第$j$列就写成了其余各列的组合：

$$
\vb a_j=-\frac1{x_j}\sum_{i\ne j}x_i\vb a_i .
$$

由[行列式：有向面积与体积](lesson:math.linear-algebra.determinant)第 5 题，这时${\det A=0}$。
:::

二阶时，这正是[二阶矩阵的逆](lesson:math.linear-algebra.matrix-inverse#thm-two-by-two)里${ad-bc\ne0}$的条件。

### 按行展开

有时候不必化成三角形。某一行只有一两个数不为零时，可以拆成几个低一阶的来算。

::anchor{id="def-cofactor"}
设$n\ge2$。在$n$阶:term[方阵]{id="math.linear-algebra.square-matrix"}$A$里划去第$i$行和第$j$列，剩下的$n-1$阶方阵的:term[行列式]{id="math.linear-algebra.determinant"}叫作$a_{ij}$的:term[余子式]{id="math.linear-algebra.minor"}（minor），记作$M_{ij}$；$C_{ij}=(-1)^{i+j}M_{ij}$叫作$a_{ij}$的:term[代数余子式]{id="math.linear-algebra.cofactor"}（cofactor）。

读法：余子式是划掉一行一列以后剩下的小行列式。代数余子式再照位置配上正负号。

为什么这样定义：下面的定理把$n$阶行列式化成若干个$n-1$阶的，余子式就是那些小行列式。符号$(-1)^{i+j}$按位置排成棋盘，左上角是正号，相邻的位置正负相间：

$$
\begin{pmatrix}+&-&+\\-&+&-\\+&-&+\end{pmatrix}.
$$

边界情况：二阶时划去一行一列，只剩一个数，例如${M_{11}=a_{22}}$，${C_{12}=-a_{21}}$。

::anchor{id="thm-cofactor-expansion"}
**按行展开**　对任何一行$i$，$\det A=a_{i1}C_{i1}+a_{i2}C_{i2}+\dots+a_{in}C_{in}$；按任何一列展开也一样。

读法：挑一行，每个数乘上自己的代数余子式，再加起来。挑哪一行、哪一列，结果都相同。

:::proof
**证明思路**：第$i$行可以拆成

$$
a_{i1}(1,0,\dots,0)+a_{i2}(0,1,\dots,0)+\dots+a_{in}(0,\dots,0,1).
$$

由对行的线性，$\det A$也照样拆成$n$项。第$j$项是$a_{ij}$乘以一个行列式。这个行列式里，第$i$行换成了第$j$个数是 1、别的数都是 0 的一行。下面说明它就等于$C_{ij}$。

把第$i$行逐次和上面相邻的行交换，换到第一行，共$i-1$次。再把第$j$列逐次和左边相邻的列交换，换到第一列，共$j-1$次。每次变一次号，合起来的符号是$(-1)^{i+j}$。别的行、别的列，先后次序没有变。

这时第一行是$(1,0,\dots,0)$。把它的倍数从下面各行减去，第一列除了左上角都变成$0$，别的数不变。再按定义展开，第一列只能取左上角的$1$，剩下的正是$M_{ij}$的展开式。

按列展开，把上面的话用在:term[转置]{id="math.linear-algebra.transpose"}上就行。
:::

按有许多$0$的行或列展开最省事（例 2）。三阶时按第一行展开，得到的正是[行列式：有向面积与体积](lesson:math.linear-algebra.determinant)里的六项公式。

## 几何图像

:::anim{component="linear-map-2d"}
steps:
  - matrix: [[2, 1], [0, 1]]
    label: |
      先作用$B$，$\det B=2$
  - matrix: [[1, 0], [0, -1.5]]
    label: |
      再作用$A$，$\det A=-1.5$
range: { x: [-1.5, 4.5], y: [-2.5, 2.5] }
show: [grid, square, basis, det]
:::

动画分两步，角上显示当前矩阵的:term[行列式]{id="math.linear-algebra.determinant"}。

第一步作用$B=\begin{pmatrix}2&1\\0&1\end{pmatrix}$，单位正方形变成面积为$2$的平行四边形。第二步作用$A=\begin{pmatrix}1&0\\0&-1.5\end{pmatrix}$，把它上下翻过来，再沿上下方向拉长到$1.5$倍。终点的行列式是$-3$，正是${\det A\det B}$。

第二步途中有一刻行列式为零，平面被压成一条线。行列式从正数连续地变到负数，中途一定经过零，所以朝向翻过来以前躲不开这一刻。

## 例题

### 例 1　用行变换算四阶行列式

求下面矩阵的:term[行列式]{id="math.linear-algebra.determinant"}：

$$
\begin{pmatrix}1&2&1&0\\2&5&3&1\\1&3&4&2\\0&1&2&4\end{pmatrix}.
$$

**为什么想到这么做**：按定义展开有${4!=24}$项，太多。把一行的倍数加到另一行上，行列式不变。所以只用这一种变换化成:term[上三角矩阵]{id="math.linear-algebra.upper-triangular-matrix"}，再乘出主对角线。

**推导**：先做$R_2-2R_1$、$R_3-R_1$，消第一列。再做$R_3-R_2$、$R_4-R_2$，消第二列。最后做$R_4-\frac12R_3$：

$$
\begin{aligned}
\begin{pmatrix}1&2&1&0\\2&5&3&1\\1&3&4&2\\0&1&2&4\end{pmatrix}
&\to\begin{pmatrix}1&2&1&0\\0&1&1&1\\0&1&3&2\\0&1&2&4\end{pmatrix}\\
&\to\begin{pmatrix}1&2&1&0\\0&1&1&1\\0&0&2&1\\0&0&1&3\end{pmatrix}
\to\begin{pmatrix}1&2&1&0\\0&1&1&1\\0&0&2&1\\0&0&0&\frac52\end{pmatrix}.
\end{aligned}
$$

行列式一直没有变，等于${1\cdot1\cdot2\cdot\frac52=5}$。

24 项一项也没有写，做五次行变换就算了出来。结果不是零，所以这个矩阵还是:term[可逆]{id="math.linear-algebra.invertible"}的。

### 例 2　按有许多零的行展开

求下面矩阵$A$的:term[行列式]{id="math.linear-algebra.determinant"}：

$$
A=\begin{pmatrix}2&0&1&0\\1&3&0&2\\0&0&4&0\\1&1&0&1\end{pmatrix}.
$$

**为什么想到这么做**：第三行只有一个数不为零，按这一行展开只剩一项。再算一个三阶行列式就行。

**推导**：第三行不为零的是第三列的$4$，它的位置配的符号是${(-1)^{3+3}=1}$。划去第三行、第三列，得

$$
\det A=4M_{33}=4\det\begin{pmatrix}2&0&0\\1&3&2\\1&1&1\end{pmatrix}.
$$

这个三阶的第一行只有$2$不为零，再按第一行展开：

$$
M_{33}=2\det\begin{pmatrix}3&2\\1&1\end{pmatrix}=2(3\cdot1-2\cdot1)=2 .
$$

所以${\det A=4\cdot2=8}$。

四阶的行列式，两步就缩成了一个二阶的。第三列里除了$4$，别的数都被划掉了，它们是多少不影响结果。把那一列的$1$换成$100$，答案还是$8$。

## 常见误区

- 「做:term[初等行变换]{id="math.linear-algebra.elementary-row-operation"}不改变:term[行列式]{id="math.linear-algebra.determinant"}。」三种里只有「一行的倍数加到另一行」保证不变。交换两行要变号，一行乘以$c$要把行列式乘以$c$。
- 「${\det(A+B)=\det A+\det B}$。」行列式对乘法友好，对加法不是。例如二阶时，$I$和$-I$的行列式都是 1，加起来是 2。可是${I+(-I)}$是:term[零矩阵]{id="math.linear-algebra.zero-matrix"}（zero matrix），行列式是$0$。
- 「${\det(cA)=c\det A}$。」$A$有不止一列时，$c$不只提出来一次。该乘几，见[行列式：有向面积与体积](lesson:math.linear-algebra.determinant)第 5 题。
- 「${AB\ne BA}$，所以$\det(AB)$和$\det(BA)$也可能不同。」两者一定相同，都等于${\det A\det B}$。矩阵相乘不能换次序，数相乘可以。
- 「按行展开时，:term[代数余子式]{id="math.linear-algebra.cofactor"}就是:term[余子式]{id="math.linear-algebra.minor"}。」还要乘$(-1)^{i+j}$，例如$a_{12}$的代数余子式是$-M_{12}$。
