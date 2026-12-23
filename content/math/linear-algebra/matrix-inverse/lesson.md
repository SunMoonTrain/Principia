---
id: math.linear-algebra.matrix-inverse
title: |
  逆矩阵与转置
goal: |
  会判断方阵是否可逆并用初等行变换求逆矩阵，知道转置、求逆和乘积之间的运算规律。
prerequisites: [math.linear-algebra.matrices]
minutes: 33
summary: |
  $AA^{-1}=I$；用$(A\mid I)\to(I\mid A^{-1})$求逆；乘积的逆和转置都要倒序。
status: reviewed
---

## 这一节要回答的问题

一千多年前的《孙子算经》里有一道题。鸡和兔关在一个笼子里，共有$35$个头、$94$只脚，鸡、兔各几只？

书里的算法快得出奇。脚数取一半，得$47$，减去头数$35$，得兔$12$只。再用头数减去兔数，得鸡$23$只。

换一个笼子，头数、脚数都变了，这两步照样管用，不用重新解方程。为什么一套算法管得了所有的笼子？要是笼子里关的是鸡和鸭，还有没有这样的算法？

## 讲解

### 逆矩阵

设笼子里有$x_1$只鸡、$x_2$只兔。每只动物都有$1$个头，鸡有$2$只脚，兔有$4$只脚。由只数算头数、脚数，是乘一个矩阵：

$$
\begin{pmatrix}1&1\\2&4\end{pmatrix}\begin{pmatrix}x_1\\x_2\end{pmatrix}=\begin{pmatrix}x_1+x_2\\2x_1+4x_2\end{pmatrix}.
$$

孙子的算法倒过来，由头数、脚数算只数。兔数是脚数的一半减去头数，鸡数是头数减去兔数，也就是头数的$2$倍减去脚数的一半。这也是乘一个矩阵：

$$
\begin{pmatrix}2&-\frac12\\-1&\frac12\end{pmatrix}\begin{pmatrix}35\\94\end{pmatrix}=\begin{pmatrix}70-47\\-35+47\end{pmatrix}=\begin{pmatrix}23\\12\end{pmatrix}.
$$

先乘前一个矩阵，再乘后一个，又回到原来的只数。后一个矩阵撤销了前一个的作用。

::anchor{id="def-inverse"}
设$A$是$n$阶:term[方阵]{id="math.linear-algebra.square-matrix"}（square matrix）。如果有$n$阶方阵$B$使${AB=BA=I}$，就说$A$:term[可逆]{id="math.linear-algebra.invertible"}（invertible），$B$叫作$A$的:term[逆矩阵]{id="math.linear-algebra.inverse-matrix"}（inverse matrix），记作$A^{-1}$。不可逆的方阵也叫奇异矩阵（singular matrix）。

读法：乘了$A$以后，再乘$A^{-1}$，就回到原样。

为什么这样定义：$A^{-1}(A\vb x)=(A^{-1}A)\vb x=I\vb x=\vb x$。一个不为零的数$a$也是这样，先乘$a$、再乘$a^{-1}$，又回到原来的数。

逆矩阵若存在就只有一个。设$B$、$C$都满足条件，则

$$
B=BI=B(AC)=(BA)C=IC=C .
$$

边界情况：$A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$不可逆。它把$\vb e_2$变成:term[零向量]{id="math.linear-algebra.zero-vector"}（zero vector），也把$\vb 0$变成$\vb 0$。两个不同的向量变成了同一个，再也分不出原来是哪一个。写成式子：若有逆矩阵$B$，就得${\vb e_2=B(A\vb e_2)=B\vb 0=\vb 0}$，矛盾。

::anchor{id="thm-invertible"}
**可逆与方程组**　对$n$阶方阵$A$，下面几条等价：(1) $A$可逆；(2) 对每个${\vb b\in\R^n}$，${A\vb x=\vb b}$都有唯一解；(3) ${A\vb x=\vb 0}$只有零解（trivial solution）；(4) $A$的:term[简化行阶梯形]{id="math.linear-algebra.reduced-row-echelon-form"}（reduced row echelon form）是$I$。$A$可逆时，${A\vb x=\vb b}$的唯一解是${\vb x=A^{-1}\vb b}$。

读法：能倒推回去，就是每个结果恰好来自一个$\vb x$。要查这件事，只看$\vb 0$是不是只从$\vb 0$来就够了。

:::proof
**证明思路**：先由 (1) 推 (2)。$A(A^{-1}\vb b)=\vb b$，所以$A^{-1}\vb b$是解。设$\vb x$是任何一个解，则${\vb x=A^{-1}(A\vb x)=A^{-1}\vb b}$，所以解只有这一个。

(2)、(3)、(4) 等价，由[方程个数等于未知数个数时](lesson:math.linear-algebra.linear-systems#thm-square)的定理得到。它们说的都是$A$的$n$列都有:term[主元]{id="math.linear-algebra.pivot"}（pivot）。

由 (4) 推 (1)，见下面求逆的方法。那里只用到 (2)、(3) 等价，没有绕圈子。
:::

::anchor{id="thm-one-sided"}
**一边成立就够**　设$A$、$B$都是$n$阶方阵，${AB=I}$，那么${BA=I}$，即${B=A^{-1}}$。

读法：检验一个方阵是不是$A$的逆，只要乘一边。

:::proof
**证明思路**：先看$B$。若${B\vb x=\vb 0}$，则${\vb x=(AB)\vb x=A(B\vb x)=\vb 0}$。所以${B\vb x=\vb 0}$只有零解，$B$满足上面定理的 (3)，也就满足 (2)。

于是对每个$j$，方程组${B\vb c_j=\vb e_j}$都有解。以$\vb c_1,\dots,\vb c_n$为各列的矩阵$C$，满足${BC=I}$。

再说明$C$就是$A$：${A=A(BC)=(AB)C=C}$。所以${BA=BC=I}$。
:::

### 用初等行变换求逆

::anchor{id="thm-gauss-jordan"}
**求:term[逆矩阵]{id="math.linear-algebra.inverse-matrix"}**　设$A$是$n$阶:term[方阵]{id="math.linear-algebra.square-matrix"}，对$n\times2n$矩阵${(A\mid I)}$做:term[初等行变换]{id="math.linear-algebra.elementary-row-operation"}（elementary row operations）。如果左半边能化成$I$，右半边就化成了$A^{-1}$。如果左半边的:term[简化行阶梯形]{id="math.linear-algebra.reduced-row-echelon-form"}不是$I$，$A$不:term[可逆]{id="math.linear-algebra.invertible"}。

读法：把$A$和$I$并排放，一起做同样的行变换。左边变成$I$的时候，右边就是答案。

:::proof
**证明思路**：求$A^{-1}$的第$j$列，就是解方程组${A\vb x=\vb e_j}$。这$n$个方程组系数相同，消元的步骤也相同，可以把$n$个常数项列并排放在右边一起算。

左半边化成$I$时，右边第$j$列就是${A\vb x=\vb e_j}$的解。所以右半边$X$满足${AX=I}$。由「一边成立就够」，${X=A^{-1}}$。

左半边化不成$I$时，有一列没有:term[主元]{id="math.linear-algebra.pivot"}，${A\vb x=\vb 0}$有非零解。可逆的矩阵不会这样，所以$A$不可逆。
:::

二阶矩阵可以直接写出逆矩阵。

::anchor{id="thm-two-by-two"}
**二阶矩阵的逆**　设$A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$。${ad-bc\ne0}$时$A$可逆，$A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$。${ad-bc=0}$时$A$不可逆。

读法：主对角线（main diagonal）上的两个数对调，另外两个数变号，再除以$ad-bc$。

:::proof
**证明思路**：直接相乘，

$$
\begin{pmatrix}a&b\\c&d\end{pmatrix}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}=(ad-bc)I .
$$

${ad-bc\ne0}$时两边除以它就得到结论，乘一边就够。

${ad-bc=0}$时，这个乘积是:term[零矩阵]{id="math.linear-algebra.zero-matrix"}（zero matrix）$O$。若$A$可逆，左乘$A^{-1}$，得$\begin{pmatrix}d&-b\\-c&a\end{pmatrix}=O$。于是四个数都是$0$，$A$也是$O$。可是$O$不可逆，矛盾。
:::

以后[行列式：有向面积与体积](lesson:math.linear-algebra.determinant)里讲的:term[行列式]{id="math.linear-algebra.determinant"}（determinant），对二阶矩阵正是这个$ad-bc$。

现在回答开头的问题。鸡兔同笼的矩阵是$\begin{pmatrix}1&1\\2&4\end{pmatrix}$，$ad-bc$是$2$。公式给出的逆矩阵，正是孙子算法的那一个。

它只看每只动物有几个头、几只脚，不看笼子里有多少只。所以一套算法管得了所有的笼子。

换成鸡和鸭，矩阵是$\begin{pmatrix}1&1\\2&2\end{pmatrix}$，${ad-bc=0}$，不可逆。这样的算法没有了。道理也直观：鸡和鸭都是一个头、两只脚，数头数脚分不出它们。

::anchor{id="thm-inverse-laws"}
**逆矩阵的运算律**　设$A$、$B$是同阶的可逆矩阵，${c\ne0}$：(1) $(A^{-1})^{-1}=A$；(2) $AB$可逆，$(AB)^{-1}=B^{-1}A^{-1}$；(3) $(cA)^{-1}=c^{-1}A^{-1}$。

读法：撤销先后两步，次序要倒过来。先穿袜子再穿鞋，脱的时候先脱鞋再脱袜子。

:::proof
**证明思路**：每一条都只要乘一边验证。例如 (2)：

$$
(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=AA^{-1}=I .
$$
:::

### 转置

一张成绩表，每行是一个学生，每列是一门课。改成每行是一门课，每列是一个学生，记下的还是同样的数。矩阵也可以这样改写，把行和列对调。

::anchor{id="def-transpose"}
把$m\times n$矩阵$A$的各行依次写成各列，得到的$n\times m$矩阵叫作$A$的:term[转置]{id="math.linear-algebra.transpose"}（transpose），记作$A\T$，即$(A\T)_{ij}=a_{ji}$。满足${A\T=A}$的:term[方阵]{id="math.linear-algebra.square-matrix"}叫作:term[对称矩阵]{id="math.linear-algebra.symmetric-matrix"}（symmetric matrix）。

读法：行变成列，列变成行。对称矩阵沿主对角线翻过来，还是它自己：${a_{ij}=a_{ji}}$。

为什么这样定义：向量写成一列是$n\times1$矩阵，转置以后是一行$\vb x\T$。于是「对应相乘再相加」也能写成矩阵的乘积：

$$
\vb x\T\vb y=x_1y_1+\dots+x_ny_n .
$$

这正是[点积、长度与夹角](lesson:math.linear-algebra.dot-product)里的:term[点积]{id="math.linear-algebra.dot-product"}（dot product）。对称矩阵以后在[二次型与正定矩阵](lesson:math.linear-algebra.quadratic-forms)、[实对称矩阵的谱定理](lesson:math.linear-algebra.spectral-theorem)里常常遇到。

边界情况：转置两次回到原样，$(A\T)\T=A$。方阵转置时，主对角线上的数不动。不是方阵的矩阵，转置以后行数、列数对调，不会是对称矩阵。

::anchor{id="thm-transpose-laws"}
**转置的运算律**　在运算有定义时：(1) $(A+B)\T=A\T+B\T$，$(cA)\T=cA\T$；(2) $(AB)\T=B\T A\T$；(3) $A$:term[可逆]{id="math.linear-algebra.invertible"}时$A\T$也可逆，$(A\T)^{-1}=(A^{-1})\T$。

读法：转置和加法、乘一个数都可以随意换先后。乘积的转置和乘积的逆一样，次序要倒过来。

:::proof
**证明思路**：(1) 逐个位置看。(2) 比较第$i$行第$j$列的数，两边分别是

$$
\begin{aligned}
\bigl((AB)\T\bigr)_{ij}&=(AB)_{ji}=\sum_ka_{jk}b_{ki},\\
(B\T A\T)_{ij}&=\sum_k(B\T)_{ik}(A\T)_{kj}=\sum_kb_{ki}a_{jk}.
\end{aligned}
$$

两者相等。(3) 由 (2)，${A\T(A^{-1})\T=(A^{-1}A)\T=I\T=I}$，再用「一边成立就够」。
:::

## 几何图像

![两幅图。左：从原点出发的两个向量 a₁ = (2, 1)、a₂ = (1, 3) 和较长的 b = (4, 7)，虚线把 a₁ 和 2a₂ 补成平行四边形，b 是它的对角线，下方写着 x = A⁻¹b = (1, 2)。右：上面是增广矩阵 (A | I)，左半边 2、1、1、3 涂了颜色，右半边是单位矩阵；向下的箭头写着初等行变换；下面是 (I | A⁻¹)，左半边是单位矩阵，右半边 3/5、−1/5、−1/5、2/5 涂了颜色](inverse-columns.svg)

左图：$A=\begin{pmatrix}2&1\\1&3\end{pmatrix}$的两列是$\vb a_1$、$\vb a_2$。解${A\vb x=\vb b}$，就是把${\vb b=(4,7)}$写成$x_1\vb a_1+x_2\vb a_2$。解出来是${\vb x=A^{-1}\vb b=(1,2)}$。所以以$\vb a_1$、$2\vb a_2$为邻边作平行四边形，对角线就是$\vb b$。

右图：把$(A\mid I)$的左半边化成$I$，右半边就成了:term[逆矩阵]{id="math.linear-algebra.inverse-matrix"}$A^{-1}=\frac15\begin{pmatrix}3&-1\\-1&2\end{pmatrix}$。

:::anim{component="linear-map-2d"}
steps:
  - matrix: [[2, 1], [1, 3]]
    label: |
      先作用$A$
  - matrix: [["3/5", "-1/5"], ["-1/5", "2/5"]]
    label: |
      再作用$A^{-1}$
range: { x: [-2.5, 6.5], y: [-1, 8] }
show: [grid, square, basis]
vectors:
  - x: 1
    y: 2
    label: |
      $\vb x=(1,2)$
:::

动画分两步。第一步作用$A$：网格、单位正方形和${\vb x=(1,2)}$一起变。这时$\vb x$的:term[像]{id="math.linear-algebra.image"}（image）正是左图的${\vb b=(4,7)}$。第二步作用$A^{-1}$：一切回到原样，$\vb b$回到$\vb x$。

两步合起来是${A^{-1}A=I}$，等于什么都没做。把进度条拖回第一步的终点，可以再看一眼$A$把单位正方形拉成的平行四边形。

## 例题

### 例 1　二阶矩阵求逆

用:term[初等行变换]{id="math.linear-algebra.elementary-row-operation"}求$A=\begin{pmatrix}1&2\\3&5\end{pmatrix}$的:term[逆矩阵]{id="math.linear-algebra.inverse-matrix"}，并用二阶矩阵的公式验算。

**为什么想到这么做**：把$(A\mid I)$的左半边化成$I$，右半边就是$A^{-1}$。

**推导**：做$R_2-3R_1$，再做$-R_2$，最后做$R_1-2R_2$：

$$
\begin{aligned}
\left(\begin{array}{cc|cc}1&2&1&0\\3&5&0&1\end{array}\right)
&\to\left(\begin{array}{cc|cc}1&2&1&0\\0&-1&-3&1\end{array}\right)\\
&\to\left(\begin{array}{cc|cc}1&2&1&0\\0&1&3&-1\end{array}\right)
\to\left(\begin{array}{cc|cc}1&0&-5&2\\0&1&3&-1\end{array}\right).
\end{aligned}
$$

所以$A^{-1}=\begin{pmatrix}-5&2\\3&-1\end{pmatrix}$。用公式验算：${ad-bc=5-6=-1}$，

$$
A^{-1}=\frac1{-1}\begin{pmatrix}5&-2\\-3&1\end{pmatrix}=\begin{pmatrix}-5&2\\3&-1\end{pmatrix},
$$

结果相同。有了它，系数是$A$的方程组不论右边换成什么，乘一次就得到解。消元的办法对任何阶的方阵都能用，这个公式只管二阶的。

### 例 2　不可逆的方阵

判断$A=\begin{pmatrix}1&2&3\\2&3&4\\3&4&5\end{pmatrix}$是否:term[可逆]{id="math.linear-algebra.invertible"}。不可逆的话，找一个使${A\vb x=\vb 0}$的非零向量。

**为什么想到这么做**：$A$可逆当且仅当它的:term[简化行阶梯形]{id="math.linear-algebra.reduced-row-echelon-form"}是$I$。消元时出现全零行，就不可逆。这时有一列没有:term[主元]{id="math.linear-algebra.pivot"}，由它写出非零解。

**推导**：做$R_2-2R_1$、$R_3-3R_1$，再做$R_3-2R_2$：

$$
\begin{pmatrix}1&2&3\\2&3&4\\3&4&5\end{pmatrix}\to\begin{pmatrix}1&2&3\\0&-1&-2\\0&-2&-4\end{pmatrix}\to\begin{pmatrix}1&2&3\\0&-1&-2\\0&0&0\end{pmatrix}.
$$

第三行全是零，$A$不可逆。第三列没有主元，令${x_3=1}$，往上回代：

- 由${-x_2-2x_3=0}$，得${x_2=-2}$。
- 由${x_1+2x_2+3x_3=0}$，得${x_1=1}$。

所以${\vb x=(1,-2,1)}$。验算：$A\vb x$的三个:term[分量]{id="math.linear-algebra.component"}（component）依次是

$$
1-4+3=0,\qquad 2-6+4=0,\qquad 3-8+5=0 .
$$

这说明三列之间有关系：第一列加第三列，正好是第二列的$2$倍。$A$把$(1,-2,1)$和$\vb 0$变成同一个向量，倒推不回去。只看矩阵里的数都不是零，看不出这一点。

## 常见误区

- 「$(AB)^{-1}=A^{-1}B^{-1}$。」次序要倒过来：$(AB)^{-1}=B^{-1}A^{-1}$。:term[转置]{id="math.linear-algebra.transpose"}也一样，$(AB)\T=B\T A\T$。
- 「不是:term[零矩阵]{id="math.linear-algebra.zero-matrix"}的:term[方阵]{id="math.linear-algebra.square-matrix"}都:term[可逆]{id="math.linear-algebra.invertible"}。」$\begin{pmatrix}1&0\\0&0\end{pmatrix}$不是零矩阵，却不可逆。
- 「${A\vb x=\vb b}$的解是$\vb bA^{-1}$。」$A^{-1}$要乘在左边，解是$A^{-1}\vb b$。$\vb b$只有一列，$A^{-1}$的阶数不小于$2$时却不止一行，反过来乘连定义都没有。
- 「检验:term[逆矩阵]{id="math.linear-algebra.inverse-matrix"}，要验证${AB=I}$和${BA=I}$两个等式。」对方阵只要验证一个，另一个自动成立。不是方阵时才要小心（第 6 题）。
